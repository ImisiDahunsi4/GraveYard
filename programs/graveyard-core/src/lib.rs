use anchor_lang::prelude::*;
use anchor_spl::{
    associated_token::AssociatedToken,
    token_interface::{burn, mint_to, transfer, Burn, MintTo, TokenAccount, TokenInterface, Transfer},
};

mod resolve;
pub use resolve::*;

declare_id!("D43ocqkQeNhaPMUG4x6a6F9dMXvEZ449NDYWqPG1ea9x");

const BURIAL_FEE_BPS: u16 = 100; // 1%
const GRAVITY_SEED: &[u8] = b"graveyard";
const VAULT_SEED: &[u8] = b"vault";
const BURIAL_SEED: &[u8] = b"burial";

#[error_code]
pub enum GraveyardError {
    #[msg("Collection already opted in")]
    AlreadyOptedIn,
    #[msg("Collection not opted in")]
    NotOptedIn,
    #[msg("Not collection creator")]
    NotCreator,
    #[msg("NFT already buried")]
    AlreadyBuried,
    #[msg("NFT not buried")]
    NotBuried,
    #[msg("Collection already triggered")]
    AlreadyTriggered,
    #[msg("Collection expired")]
    Expired,
    #[msg("Threshold not reached")]
    ThresholdNotReached,
    #[msg("Invalid threshold - must be between 1000-5000 bps (10-50%)")]
    InvalidThreshold,
    #[msg("Invalid burn ratio - must be between 2500-7500 bps (25-75%)")]
    InvalidBurnRatio,
    #[msg("Invalid duration - must be between 7-90 days")]
    InvalidDuration,
    #[msg("Invalid resurrection fee")]
    InvalidResurrectionFee,
    #[msg("Insufficient grave tokens")]
    InsufficientGraveTokens,
    #[msg("Transfer failed")]
    TransferFailed,
    #[msg("Mint failed")]
    MintFailed,
    #[msg("Program paused")]
    Paused,
    #[msg("Unauthorized")]
    Unauthorized,
    #[msg("Invalid collection")]
    InvalidCollection,
    #[msg("Collection has no metadata")]
    NoMetadata,
    #[msg("Supply crunch already triggered")]
    CrunchAlreadyTriggered,
}

#[account]
pub struct Collection {
    pub collection_mint: Pubkey,
    pub creator: Pubkey,
    pub grave_mint: Pubkey,
    pub res_mint: Pubkey,
    pub vault: Pubkey,
    pub total_supply: u64,
    pub burial_count: u64,
    pub threshold_bps: u16,
    pub burn_ratio_bps: u16,
    pub resurrection_fee_bps: u16,
    pub duration_days: u8,
    pub start_time: i64,
    pub end_time: i64,
    pub status: u8,
    pub bump: u8,
    pub grave_bump: u8,
    pub res_bump: u8,
    pub vault_bump: u8,
    pub trigger_seed: u64,
}

impl Collection {
    pub fn is_active(&self) -> bool {
        self.status == 0 && self.end_time > Clock::get().unwrap().unix_timestamp
    }

    pub fn threshold_reached(&self) -> bool {
        let threshold_count =
            (self.total_supply as u128 * self.threshold_bps as u128 / 10000) as u64;
        self.burial_count >= threshold_count
    }
}

#[account]
pub struct Burial {
    pub collection_mint: Pubkey,
    pub nft_mint: Pubkey,
    pub owner: Pubkey,
    pub grave_amount: u64,
    pub burial_price: u64,
    pub buried_at: i64,
    pub active: bool,
    pub bump: u8,
}

#[derive(Accounts)]
pub struct InitializeCollection<'info> {
    #[account(
        init,
        payer = creator,
        space = 8 + std::mem::size_of::<Collection>(),
        seeds = [GRAVITY_SEED, collection_mint.key().as_ref()],
        bump
    )]
    pub collection: Account<'info, Collection>,
    #[account(
        init,
        payer = creator,
        mint::decimals = 0,
        mint::authority = collection,
        mint::freeze_authority = collection,
        seeds = [b"grave", collection_mint.key().as_ref()],
        bump
    )]
    pub grave_mint: Account<'info, anchor_spl::token::Mint>,
    #[account(
        init,
        payer = creator,
        mint::decimals = 0,
        mint::authority = collection,
        mint::freeze_authority = collection,
        seeds = [b"res", collection_mint.key().as_ref()],
        bump
    )]
    pub res_mint: Account<'info, anchor_spl::token::Mint>,
    #[account(
        init,
        payer = creator,
        token::mint = collection_mint,
        token::authority = collection,
        seeds = [VAULT_SEED, collection_mint.key().as_ref()],
        bump
    )]
    pub vault: InterfaceAccount<'info, TokenAccount>,

    pub collection_mint: Account<'info, anchor_spl::token::Mint>,
    #[account(mut)]
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Interface<'info, TokenInterface>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub rent: Sysvar<'info, Rent>,
}

#[derive(Accounts)]
pub struct BuryNft<'info> {
    #[account(
        seeds = [GRAVITY_SEED, collection.collection_mint.as_ref()],
        bump = collection.bump,
        constraint = collection.is_active() @ GraveyardError::Expired
    )]
    pub collection: Box<Account<'info, Collection>>,
    #[account(
        init,
        payer = owner,
        space = 8 + std::mem::size_of::<Burial>(),
        seeds = [BURIAL_SEED, collection.collection_mint.as_ref(), nft_mint.key().as_ref()],
        bump
    )]
    pub burial: Box<Account<'info, Burial>>,
    #[account(mut)]
    pub grave_mint: Account<'info, anchor_spl::token::Mint>,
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
        init_if_needed,
        payer = owner,
        associated_token::mint = grave_mint,
        associated_token::authority = owner
    )]
    pub owner_grave_account: Box<InterfaceAccount<'info, TokenAccount>>,
    #[account(
        mut,
        token::mint = grave_mint,
        token::authority = collection,
        seeds = [b"grave", collection.collection_mint.as_ref()],
        bump = collection.grave_bump
    )]
    pub vault_grave_account: Box<InterfaceAccount<'info, TokenAccount>>,

    pub nft_mint: Box<Account<'info, anchor_spl::token::Mint>>,
    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Interface<'info, TokenInterface>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub rent: Sysvar<'info, Rent>,
}

#[derive(Accounts)]
pub struct UnburyNft<'info> {
    #[account(
        seeds = [GRAVITY_SEED, collection.collection_mint.as_ref()],
        bump = collection.bump,
        constraint = collection.status == 0 @ GraveyardError::AlreadyTriggered,
        constraint = collection.end_time > Clock::get().unwrap().unix_timestamp @ GraveyardError::Expired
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
    pub grave_mint: Account<'info, anchor_spl::token::Mint>,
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
        mut,
        token::mint = grave_mint,
        token::authority = collection,
        seeds = [b"grave", collection.collection_mint.as_ref()],
        bump = collection.grave_bump
    )]
    pub vault_grave_account: Box<InterfaceAccount<'info, TokenAccount>>,
    pub nft_mint: Box<Account<'info, anchor_spl::token::Mint>>,
    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Interface<'info, TokenInterface>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub rent: Sysvar<'info, Rent>,
}

#[derive(Accounts)]
pub struct TriggerSupplyCrunch<'info> {
    #[account(
        seeds = [GRAVITY_SEED, collection.collection_mint.as_ref()],
        bump = collection.bump,
        constraint = collection.status == 0 @ GraveyardError::CrunchAlreadyTriggered,
        constraint = collection.threshold_reached() @ GraveyardError::ThresholdNotReached
    )]
    pub collection: Account<'info, Collection>,
    #[account(mut)]
    pub vault: InterfaceAccount<'info, TokenAccount>,
}

#[derive(Accounts)]
pub struct GetCollection<'info> {
    #[account(
        seeds = [GRAVITY_SEED, collection_mint.key().as_ref()],
        bump
    )]
    pub collection: Account<'info, Collection>,
    pub collection_mint: Account<'info, anchor_spl::token::Mint>,
}

#[derive(Accounts)]
pub struct GetBurial<'info> {
    #[account(
        seeds = [BURIAL_SEED, collection_mint.key().as_ref(), nft_mint.key().as_ref()],
        bump
    )]
    pub burial: Account<'info, Burial>,
    pub collection_mint: Account<'info, anchor_spl::token::Mint>,
    pub nft_mint: Account<'info, anchor_spl::token::Mint>,
}

#[program]
pub mod graveyard_core {
    use super::*;

    pub fn initialize_collection(
    ctx: Context<InitializeCollection>,
    total_supply: u64,
    threshold_bps: u16,
    burn_ratio_bps: u16,
    resurrection_fee_bps: u16,
    duration_days: u8,
) -> Result<()> {
    require!(
        threshold_bps >= 1000 && threshold_bps <= 5000,
        GraveyardError::InvalidThreshold
    );
    require!(
        burn_ratio_bps >= 2500 && burn_ratio_bps <= 7500,
        GraveyardError::InvalidBurnRatio
    );
    require!(
        duration_days >= 7 && duration_days <= 90,
        GraveyardError::InvalidDuration
    );

    let clock = Clock::get().unwrap();
    let collection = &mut ctx.accounts.collection;
    collection.collection_mint = ctx.accounts.collection_mint.key();
    collection.creator = ctx.accounts.creator.key();
    collection.grave_mint = ctx.accounts.grave_mint.key();
    collection.vault = ctx.accounts.vault.key();
    collection.total_supply = total_supply;
    collection.burial_count = 0;
    collection.threshold_bps = threshold_bps;
    collection.burn_ratio_bps = burn_ratio_bps;
    collection.resurrection_fee_bps = resurrection_fee_bps;
    collection.duration_days = duration_days;
    collection.start_time = clock.unix_timestamp;
    collection.end_time = clock.unix_timestamp + (duration_days as i64 * 86400);
    collection.status = 0;
    collection.bump = ctx.bumps.collection;
    collection.grave_bump = ctx.bumps.grave_mint;
    collection.res_bump = ctx.bumps.res_mint;
    collection.vault_bump = ctx.bumps.vault;
    collection.trigger_seed = 0;

    msg!("Collection initialized: {}", collection.collection_mint);
    Ok(())
}

pub fn bury_nft(ctx: Context<BuryNft>, floor_price: u64) -> Result<()> {
    let collection = &mut ctx.accounts.collection;
    let burial = &mut ctx.accounts.burial;
    let clock = Clock::get().unwrap();

    require!(collection.is_active(), GraveyardError::Expired);
    require!(
        ctx.accounts.vault_nft_account.amount == 0,
        GraveyardError::AlreadyBuried
    );

    transfer(
        CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            Transfer {
                from: ctx.accounts.owner_nft_account.to_account_info(),
                to: ctx.accounts.vault_nft_account.to_account_info(),
                authority: ctx.accounts.owner.to_account_info(),
            },
        ),
        1,
    )?;

    mint_to(
        CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            MintTo {
                mint: ctx.accounts.grave_mint.to_account_info(),
                to: ctx.accounts.owner_grave_account.to_account_info(),
                authority: collection.to_account_info(),
            },
        ),
        1,
    )?;

    burial.collection_mint = collection.collection_mint;
    burial.nft_mint = ctx.accounts.nft_mint.key();
    burial.owner = ctx.accounts.owner.key();
    burial.grave_amount = 1;
    burial.burial_price = floor_price;
    burial.buried_at = clock.unix_timestamp;
    burial.active = true;
    burial.bump = ctx.bumps.burial;

    collection.burial_count = collection.burial_count.checked_add(1).unwrap();

    msg!(
        "NFT buried: {} by {} in collection {}",
        burial.nft_mint,
        burial.owner,
        collection.collection_mint
    );

    if collection.threshold_reached() && collection.status == 0 {
        trigger_supply_crunch_internal(collection)?;
    }

    Ok(())
}

pub fn unbury_nft(ctx: Context<UnburyNft>) -> Result<()> {
    let collection = &mut ctx.accounts.collection;
    let burial = &mut ctx.accounts.burial;

    require!(burial.active, GraveyardError::NotBuried);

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

    transfer(
        CpiContext::new(
            ctx.accounts.token_program.to_account_info(),
            Transfer {
                from: ctx.accounts.vault_nft_account.to_account_info(),
                to: ctx.accounts.owner_nft_account.to_account_info(),
                authority: collection.to_account_info(),
            },
        ),
        1,
    )?;

    burial.active = false;
    collection.burial_count = collection.burial_count.checked_sub(1).unwrap();

    msg!("NFT unburied: {}", burial.nft_mint);
    Ok(())
}

pub fn trigger_supply_crunch(ctx: Context<TriggerSupplyCrunch>) -> Result<()> {
    let collection = &mut ctx.accounts.collection;

    require!(
        collection.threshold_reached(),
        GraveyardError::ThresholdNotReached
    );
    require!(
        collection.status == 0,
        GraveyardError::CrunchAlreadyTriggered
    );

    trigger_supply_crunch_internal(collection)?;

    Ok(())
}

    pub fn resolve_burial(ctx: Context<ResolveBurial>) -> Result<()> {
        crate::resolve::resolve_burial_handler(ctx)
    }
}

fn trigger_supply_crunch_internal(collection: &mut Account<Collection>) -> Result<()> {
    let threshold_count =
        (collection.total_supply as u128 * collection.threshold_bps as u128 / 10000) as u64;
    let nfts_to_burn =
        (collection.burial_count as u128 * collection.burn_ratio_bps as u128 / 10000) as u64;

    collection.status = 1;
    let clock = Clock::get().unwrap();
    collection.trigger_seed = clock.slot;

    msg!(
        "SUPPLY CRUNCH TRIGGERED! Threshold: {} ({}%), Burial count: {}, NFTs to burn: {}",
        threshold_count,
        collection.threshold_bps,
        collection.burial_count,
        nfts_to_burn
    );

    Ok(())
}
