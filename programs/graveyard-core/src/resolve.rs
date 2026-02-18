use anchor_lang::prelude::*;
use anchor_spl::{
    associated_token::AssociatedToken,
    token_interface::{burn, mint_to, transfer, Burn, MintTo, TokenAccount, TokenInterface, Transfer},
};
use crate::{Collection, Burial, GraveyardError, BURIAL_SEED, GRAVITY_SEED, VAULT_SEED};

#[derive(Accounts)]
pub struct ResolveBurial<'info> {
    #[account(
        mut,
        seeds = [GRAVITY_SEED, collection.collection_mint.as_ref()],
        bump = collection.bump,
        constraint = collection.status == 1 @ GraveyardError::CrunchAlreadyTriggered // Wait, it should be == 1, meaning already triggered. Let's fix the error msg internally. We'll reuse it but meaning it IS triggered.
    )]
    pub collection: Box<Account<'info, Collection>>,
    #[account(
        mut,
        seeds = [BURIAL_SEED, collection.collection_mint.as_ref(), nft_mint.key().as_ref()],
        bump = burial.bump,
        constraint = burial.owner == owner.key() @ GraveyardError::Unauthorized,
        constraint = burial.active @ GraveyardError::NotBuried
    )]
    pub burial: Box<Account<'info, Burial>>,
    #[account(mut)]
    pub grave_mint: Box<Account<'info, anchor_spl::token::Mint>>,
    #[account(mut)]
    pub res_mint: Box<Account<'info, anchor_spl::token::Mint>>,
    #[account(
        mut,
        associated_token::mint = nft_mint,
        associated_token::authority = owner
    )]
    pub owner_nft_account: Box<InterfaceAccount<'info, TokenAccount>>,
    #[account(
        mut,
        token::mint = nft_mint,
        token::authority = collection,
        seeds = [VAULT_SEED, collection.collection_mint.as_ref()],
        bump = collection.vault_bump
    )]
    pub vault_nft_account: Box<InterfaceAccount<'info, TokenAccount>>,
    #[account(
        mut,
        associated_token::mint = grave_mint,
        associated_token::authority = owner,
    )]
    pub owner_grave_account: Box<InterfaceAccount<'info, TokenAccount>>,
    #[account(
        init_if_needed,
        payer = owner,
        associated_token::mint = res_mint,
        associated_token::authority = owner,
    )]
    pub owner_res_account: Box<InterfaceAccount<'info, TokenAccount>>,
    
    pub nft_mint: Box<Account<'info, anchor_spl::token::Mint>>,

    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Interface<'info, TokenInterface>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub rent: Sysvar<'info, Rent>,
}

pub fn resolve_burial_handler(ctx: Context<ResolveBurial>) -> Result<()> {
    let collection = &mut ctx.accounts.collection;
    let burial = &mut ctx.accounts.burial;

    require!(burial.active, GraveyardError::NotBuried);

    let seed = collection.trigger_seed;
    // Simple pseudo-randomness using the owner's pubkey, the nft mint, and the trigger seed
    use sha2::{Sha256, Digest};
    let mut hasher = Sha256::new();
    hasher.update(burial.owner.as_ref());
    hasher.update(burial.nft_mint.as_ref());
    hasher.update(&seed.to_le_bytes());
    let hash_bytes = hasher.finalize();
    let random_val = u32::from_le_bytes([hash_bytes[0], hash_bytes[1], hash_bytes[2], hash_bytes[3]]);
    
    // Scale to 10000 bps
    let roll = random_val % 10000;
    let should_burn = roll < collection.burn_ratio_bps as u32;

    // Burn GRAVE token from user
    burn(
        CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            Burn {
                mint: ctx.accounts.grave_mint.to_account_info(),
                from: ctx.accounts.owner_grave_account.to_account_info(),
                authority: ctx.accounts.owner.to_account_info(),
            },
        ),
        burial.grave_amount,
    )?;

    if should_burn {
        let seeds = &[
            GRAVITY_SEED,
            collection.collection_mint.as_ref(),
            &[collection.bump],
        ];
        let signer = [&seeds[..]];

        // Burn the NFT from the vault
        burn(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(),
                Burn {
                    mint: ctx.accounts.nft_mint.to_account_info(),
                    from: ctx.accounts.vault_nft_account.to_account_info(),
                    authority: collection.to_account_info(),
                },
                &signer,
            ),
            1,
        )?;
        msg!("NFT {} burned in supply crunch via resolve_burial!", burial.nft_mint);
    } else {
        let seeds = &[
            GRAVITY_SEED,
            collection.collection_mint.as_ref(),
            &[collection.bump],
        ];
        let signer = [&seeds[..]];

        // Return the NFT
        transfer(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(),
                Transfer {
                    from: ctx.accounts.vault_nft_account.to_account_info(),
                    to: ctx.accounts.owner_nft_account.to_account_info(),
                    authority: collection.to_account_info(),
                },
                &signer,
            ),
            1,
        )?;

        // Mint RES token
        mint_to(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(),
                MintTo {
                    mint: ctx.accounts.res_mint.to_account_info(),
                    to: ctx.accounts.owner_res_account.to_account_info(),
                    authority: collection.to_account_info(),
                },
                &signer,
            ),
            1,
        )?;
        msg!("NFT {} survived crunch. RES token minted.", burial.nft_mint);
    }

    burial.active = false;
    Ok(())
}
