# GRAVEYARD - Smart Contract Architecture

## Table of Contents
1. [Overview](#1-overview)
2. [Program Structure](#2-program-structure)
3. [Account Architecture](#3-account-architecture)
4. [Instructions](#4-instructions)
5. [Security Model](#5-security-model)
6. [Error Codes](#6-error-codes)
7. [Events](#7-events)

---

## 1. Overview

### 1.1 Program ID
```
GraveyardCoreProgramID: TBD (to be deployed)
GraveyardVaultProgramID: TBD
```

### 1.2 Programs

| Program | Purpose | Type |
|---------|---------|------|
| `graveyard-core` | Main protocol logic, collection management | Core |
| `graveyard-vault` | NFT custody and burial storage | PDA |
| `grave-token` | SPL Token for buried positions | Token |
| `resurrection-token` | SPL Token for resurrection rights | Token |

### 1.3 Design Principles

1. **Immutable**: No upgradeable contracts after deployment
2. **Trustless**: All logic executes on-chain, no admin override for user actions
3. **Gasless for reads**: All read operations are free
4. **Deterministic**: Same inputs always produce same outputs

---

## 2. Program Structure

### 2.1 Core Program (`graveyard-core`)

```
programs/graveyard-core/
├── src/
│   ├── lib.rs                 # Entry point, instruction dispatch
│   ├── instructions/
│   │   ├── mod.rs
│   │   ├── opt_in.rs         # Collection registration
│   │   ├── bury.rs           # NFT burial
│   │   ├── unbury.rs         # NFT unburial
│   │   ├── trigger.rs        # Supply crunch trigger
│   │   ├── claim.rs         # Claim resurrection rights
│   │   └── configure.rs      # Update collection params
│   ├── state/
│   │   ├── mod.rs
│   │   ├── collection.rs    # Collection state
│   │   ├── burial.rs        # Burial state
│   │   └── config.rs        # Global config
│   ├── errors.rs            # Custom errors
│   └── events.rs            # Program events
├── Cargo.toml
└── tests/
```

### 2.2 Program Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    MAIN PROGRAM FLOW                             │
└─────────────────────────────────────────────────────────────────┘

User/Client
     │
     ▼
┌─────────────────┐
│  Build TX       │  ← Frontend builds using IDL
└─────────────────┘
     │
     ▼
┌─────────────────┐
│  Sign & Send    │  ← Wallet (Phantom/Solfare)
└─────────────────┘
     │
     ▼
┌─────────────────┐
│  Solana VM      │  ← Validate + Execute
└─────────────────┘
     │
     ├────────────────────────────┐
     │                            │
     ▼                            ▼
┌─────────────┐            ┌─────────────┐
│   SUCCESS   │            │   REVERT    │
│             │            │             │
│  Update     │            │  Return     │
│  State      │            │  Error      │
└─────────────┘            └─────────────┘
     │
     ▼
┌─────────────────┐
│  Emit Event     │  ← Indexer listens
└─────────────────┘
```

---

## 3. Account Architecture

### 3.1 PDA (Program Derived Addresses)

| PDA | Seeds | Purpose |
|-----|-------|---------|
| Collection | `[b"collection", collection_address]` | Collection config |
| Vault | `[b"vault", collection_mint]` | NFT storage |
| Grave Mint | `[b"grave", collection_mint]` | GRAVE token mint |
| Res Mint | `[b"res", collection_mint]` | RES token mint |
| Burial | `[b"burial", collection_mint, nft_mint]` | Burial record |

### 3.2 Account Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    ACCOUNT RELATIONSHIPS                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐
│     Global Config    │
│   (singleton)        │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐     ┌──────────────────────┐
│   Collection #1     │────▶│     Vault #1         │
│   (PDA)             │     │     (PDA)            │
└──────────┬───────────┘     └──────────────────────┘
           │
     ┌─────┴─────┐
     │           │
     ▼           ▼
┌──────────┐ ┌──────────┐
│ Grave    │ │ Res      │
│ Mint     │ │ Mint     │
└──────────┘ └──────────┘
     │
     ▼
┌──────────────────────────────────────────────────┐
│              Burial Records (multiple)           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │Burial #1 │  │Burial #2 │  │Burial #3 │ ... │
│  └──────────┘  └──────────┘  └──────────┘     │
└──────────────────────────────────────────────────┘
```

### 3.3 Collection State

```rust
#[account]
pub struct Collection {
    /// Collection mint address (NFT)
    pub collection_mint: Pubkey,
    
    /// Creator/owner who opted in
    pub creator: Pubkey,
    
    /// Grave token mint for this collection
    pub grave_mint: Pubkey,
    
    /// Resurrection token mint
    pub res_mint: Pubkey,
    
    /// Vault PDA holding NFTs
    pub vault: Pubkey,
    
    /// Total supply of collection
    pub total_supply: u64,
    
    /// Current burial count
    pub burial_count: u64,
    
    /// Threshold in basis points (e.g., 2000 = 20%)
    pub threshold_bps: u16,
    
    /// Burn ratio in basis points (e.g., 5000 = 50%)
    pub burn_ratio_bps: u16,
    
    /// Resurrection fee in basis points
    pub resurrection_fee_bps: u16,
    
    /// Duration in days
    pub duration_days: u8,
    
    /// Start timestamp
    pub start_time: i64,
    
    /// End timestamp
    pub end_time: i64,
    
    /// Status: 0 = Active, 1 = Triggered, 2 = Expired
    pub status: u8,
    
    /// Bump for PDA
    pub bump: u8,
}
```

### 3.4 Burial State

```rust
#[account]
pub struct Burial {
    /// Collection mint
    pub collection_mint: Pubkey,
    
    /// NFT mint being buried
    pub nft_mint: Pubkey,
    
    /// Owner who buried
    pub owner: Pubkey,
    
    /// Grave tokens received
    pub grave_amount: u64,
    
    /// Floor price at time of burial (in lamports)
    pub burial_price: u64,
    
    /// Timestamp of burial
    pub buried_at: i64,
    
    /// Whether still buried (false = unburied)
    pub active: bool,
    
    /// Bump for PDA
    pub bump: u8,
}
```

---

## 4. Instructions

### 4.1 Opt-In Instruction

```rust
/// Initialize a collection for burial
/// 
/// Accounts:
/// 0. [signer] Creator/owner
/// 1. [writable] Collection account (PDA)
/// 2. [writable] Grave token mint (PDA)
/// 3. [writable] Resurrection token mint (PDA)
/// 4. [writable] Vault account (PDA)
/// 5. [] Collection metadata (for verification)
/// 6. [] System program
/// 7. [] Rent sysvar
/// 8. [] Token program
pub fn opt_in(
    ctx: Context<OptIn>,
    total_supply: u64,
    threshold_bps: u16,
    burn_ratio_bps: u16,
    resurrection_fee_bps: u16,
    duration_days: u8,
) -> Result<()>
```

**Validation**:
- Caller must be collection creator
- Collection must not already be opted in
- Parameters within valid ranges
- Collection metadata exists and verified

---

### 4.2 Bury Instruction

```rust
/// Bury an NFT, removing it from circulation
///
/// Accounts:
/// 0. [signer] NFT owner
/// 1. [writable] Burial record (PDA)
/// 2. [writable] NFT mint
/// 3. [writable] NFT metadata
/// 4. [writable] Owner token account (NFT)
/// 5. [writable] Vault token account (receives NFT)
/// 6. [writable] Owner grave token account (receives GRAVE)
/// 7. [writable] Grave token mint
/// 8. [writable] Collection account
/// 9. [] Rent sysvar
/// 10. [] System program
/// 11. [] Token program
/// 12. [] Metadata program
pub fn bury(
    ctx: Context<Bury>,
    nft_mint: Pubkey,
) -> Result<()>
```

**Validation**:
- NFT belongs to collection
- Collection is active (not triggered/expired)
- Owner has NFT in wallet
- NFT not already buried

**Execution**:
1. Transfer NFT from owner to vault
2. Mint GRAVE tokens to owner (1:1)
3. Record burial with timestamp and price
4. Update collection burial count
5. Check if threshold reached → trigger if yes

---

### 4.3 Unbury Instruction

```rust
/// Unbury an NFT, returning it to circulation
///
/// Accounts:
/// 0. [signer] Burial owner
/// 1. [writable] Burial record (PDA)
/// 2. [writable] NFT mint
/// 3. [writable] Owner token account (receives NFT)
/// 4. [writable] Vault token account (sends NFT)
/// 5. [writable] Owner grave token account (burns GRAVE)
/// 6. [writable] Grave token mint
/// 7. [writable] Collection account
/// 8. [] Rent sysvar
/// 9. [] System program
/// 10. [] Token program
pub fn unbury(
    ctx: Context<Unbury>,
    nft_mint: Pubkey,
) -> Result<()>
```

**Validation**:
- Caller is original burial owner
- Collection still active (not triggered)
- Burial still active

**Execution**:
1. Burn GRAVE tokens from owner
2. Transfer NFT from vault to owner
3. Mark burial as inactive
4. Update collection burial count

---

### 4.4 Trigger Supply Crunch

```rust
/// Trigger supply crunch when threshold reached
/// (Called automatically by program, not by user)
///
/// Accounts:
/// 0. [] Collection account
/// 1. [writable] Vault
/// 2. [writable] Res token mint
pub fn trigger_supply_crunch(
    ctx: Context<TriggerCrunch>,
) -> Result<()>
```

**Execution**:
1. Calculate NFTs to burn (burial_count * burn_ratio)
2. Select NFTs to burn (verifiable randomness)
3. Burn selected NFTs (permanent)
4. Mint RES tokens to remaining buried holders
5. Update collection status to "Triggered"

---

### 4.5 Claim Resurrection Rights

```rust
/// Claim mint using resurrection rights
///
/// Accounts:
/// 0. [signer] RES token holder
/// 1. [writable] RES token account
/// 2. [writable] Destination token account
/// 3. [writable] Collection account
/// 4. [] Rent sysvar
/// 5. [] System program
/// 6. [] Token program
pub fn claim_resurrection(
    ctx: Context<ClaimResurrection>,
    amount: u64,
) -> Result<()>
```

---

## 5. Security Model

### 5.1 Authority

| Function | Authority |
|----------|-----------|
| Collection opt-in | Collection creator (verified via metadata) |
| Bury | NFT holder |
| Unbury | Original burial owner |
| Trigger | Automatic (program) |
| Pause | Multi-sig (3-of-5) |

### 5.2 Validation Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION LAYERS                        │
└─────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────┐
│           LAYER 1: Anchor              │
│  - Type validation                     │
│  - Account constraints                 │
│  - Signer verification                 │
└────────────────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────┐
│         LAYER 2: Program               │
│  - Ownership checks                    │
│  - State validation                    │
│  - Threshold checks                    │
└────────────────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────┐
│         LAYER 3: Economic              │
│  - Reentrancy guards                  │
│  - Fee validation                     │
│  - Supply consistency                 │
└────────────────────────────────────────┘
```

### 5.3 Attack Vectors

| Vector | Mitigation |
|--------|------------|
| Front-running | Use recent blockhash, short expiry |
| Reentrancy | Solana's sequential execution prevents this |
| Rug pull | Creator cannot access vault, only opt-in |
| Threshold manipulation | On-chain count, not controllable |
| Randomness attack | Verifiable randomness via blockhash |

---

## 6. Error Codes

```rust
// Graveyard Errors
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
    
    #[msg("Invalid threshold")]
    InvalidThreshold,
    
    #[msg("Invalid burn ratio")]
    InvalidBurnRatio,
    
    #[msg("Invalid duration")]
    InvalidDuration,
    
    #[msg("Invalid amount")]
    InvalidAmount,
    
    #[msg("Insufficient grave tokens")]
    InsufficientGraveTokens,
    
    #[msg("Transfer failed")]
    TransferFailed,
    
    #[msg("Mint failed")]
    MintFailed,
    
    #[msg("Burn failed")]
    BurnFailed,
    
    #[msg("Program paused")]
    Paused,
    
    #[msg("Unauthorized")]
    Unauthorized,
}
```

---

## 7. Events

### 7.1 Program Events

```rust
#[event]
pub struct CollectionOptedIn {
    pub collection_mint: Pubkey,
    pub creator: Pubkey,
    pub grave_mint: Pubkey,
    pub res_mint: Pubkey,
    pub total_supply: u64,
    pub threshold_bps: u16,
    pub burn_ratio_bps: u16,
    pub duration_days: u8,
    pub timestamp: i64,
}

#[event]
pub struct NftBuried {
    pub collection_mint: Pubkey,
    pub nft_mint: Pubkey,
    pub owner: Pubkey,
    pub grave_amount: u64,
    pub burial_price: u64,
    pub burial_count: u64,
    pub threshold_progress: f64,
    pub timestamp: i64,
}

#[event]
pub struct NftUnburied {
    pub collection_mint: Pubkey,
    pub nft_mint: Pubkey,
    pub owner: Pubkey,
    pub burial_count: u64,
    pub timestamp: i64,
}

#[event]
pub struct SupplyCrunchTriggered {
    pub collection_mint: Pubkey,
    pub threshold_reached: u64,
    pub nfts_burned: u64,
    pub nfts_remaining: u64,
    pub res_tokens_issued: u64,
    pub timestamp: i64,
}

#[event]
pub struct ResurrectionClaimed {
    pub collection_mint: Pubkey,
    pub claimer: Pubkey,
    pub amount: u64,
    pub timestamp: i64,
}
```

---

## 8. Testing Strategy

### 8.1 Unit Tests

- Each instruction tested independently
- State transitions verified
- Error cases covered

### 8.2 Integration Tests

- Multi-instruction flows
- Collection lifecycle
- Supply crunch trigger

### 8.3 Security Tests

- Authority checks
- Boundary conditions
- Reentrancy attempts

---

## 9. Deployment

### 9.1 Networks

| Network | Program ID | Status |
|---------|------------|--------|
| Devnet | TBD | Testing |
| Testnet | TBD | Staging |
| Mainnet | TBD | Production |

### 9.2 Deployment Commands

```bash
# Build
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Verify program
anchor verify --provider.cluster devnet

# Upgrade (if needed)
anchor upgrade --provider.cluster mainnet
```

---

## Document Control

| Version | Date | Author |
|---------|------|--------|
| 1.0 | Feb 2026 | AI |
