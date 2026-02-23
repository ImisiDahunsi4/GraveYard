# GRAVEYARD - Workflows Documentation

## Table of Contents
1. [User Workflows](#1-user-workflows)
2. [Technical Workflows](#2-technical-workflows)
3. [Admin Workflows](#3-admin-workflows)
4. [Integration Workflows](#4-integration-workflows)

---

## 1. User Workflows

### 1.1 Connect Wallet Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                     CONNECT WALLET FLOW                               │
└──────────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌──────────────────┐
│ User clicks      │
│ "Connect Wallet" │
└──────────────────┘
  │
  ▼
┌──────────────────┐
│ Modal opens with │
│ wallet options   │
└──────────────────┘
  │
  ├─────────────────────────┬─────────────────────────┐
  │                         │                         │
  ▼                         ▼                         ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Select       │    │ Select       │    │ Select       │
│ Phantom      │    │ Solflare     │    │ Backpack     │
└──────────────┘    └──────────────┘    └──────────────┘
  │                  │                  │
  └────────┬─────────┴────────┬────────┘
           │                   │
           ▼                   ▼
  ┌─────────────────────────────────┐
  │ Wallet connection request      │
  │ sent to wallet app              │
  └─────────────────────────────────┘
           │
           ▼
  ┌─────────────────────────────────┐
  │ User approves in wallet         │
  │ (signature)                     │
  └─────────────────────────────────┘
           │
     ┌─────┴─────┐
     │           │
     ▼           ▼
 SUCCESS      ERROR
     │           │
     ▼           ▼
  ┌────────┐  ┌────────────┐
  │ Store  │  │ Show error │
  │ wallet │  │ message    │
  │ address│  │ Retry      │
  └────────┘  └────────────┘
```

**User Story**: "As a user, I want to connect my wallet so that I can interact with GRAVEYARD."

**Steps**:
1. User clicks "Connect Wallet"
2. Modal displays wallet options (Phantom, Solflare, Backpack)
3. User selects preferred wallet
4. Wallet shows connection approval request
5. User approves
6. Wallet address stored in state
7. User redirected to dashboard

---

### 1.2 Opt-In Collection Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                     OPT-IN COLLECTION FLOW                           │
└──────────────────────────────────────────────────────────────────────┘

START (Collection Owner)
  │
  ▼
┌──────────────────────────┐
│ Navigate to /create     │
│ or "Add Collection"     │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Enter collection         │
│ address                 │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ System verifies:        │
│ - Collection exists     │
│ - Caller is creator     │
│ - Not already opted-in  │
└──────────────────────────┘
  │
  ├─────────────┬─────────────┐
  │             │             │
  ▼             ▼             ▼
 SUCCESS    NOT CREATOR   ALREADY OPTED
  │             │             │
  ▼             ▼             ▼
┌──────────────────┐ ┌────────────┐ ┌────────────┐
│ Display config   │ │ Show error │ │ Show error │
│ parameters      │ │ "Not owner"│ │ "Already   │
│ form            │ │            │ │  opted-in" │
└──────────────────┘ └────────────┘ └────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Configure parameters:                            │
│ - Threshold: [20%] (slider 10-50%)             │
│ - Burn Ratio: [50%] (slider 25-75%)            │
│ - Duration: [30 days] (7-90)                   │
│ - Resurrection Fee: [10%] (5-20%)              │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Preview summary                                  │
│ - Total supply                                  │
│ - Threshold count                               │
│ - Potential burn count                          │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ User clicks "Opt-In"                            │
│ → Wallet signature request                      │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ User approves transaction                        │
│ (Creator signs opt-in instruction)               │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Transaction confirmed on Solana                  │
│ - Collection registered in program              │
│ - GraveToken minted to collection               │
│ - Events emitted                                │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Indexer processes transaction                    │
│ - Updates database                              │
│ - Syncs collection data                          │
│ - Updates leaderboard                           │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Redirect to collection page                     │
│ Display success toast                           │
└──────────────────────────────────────────────────┘

END
```

---

### 1.3 Bury NFT Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                         BURY NFT FLOW                               │
└──────────────────────────────────────────────────────────────────────┘

START (NFT Holder)
  │
  ▼
┌──────────────────────────┐
│ Navigate to collection   │
│ detail page              │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Click "Bury NFT"        │
│ button                  │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Modal opens with NFT grid                       │
│ showing holder's NFTs in collection             │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Holder selects NFT(s) to bury                   │
│ (can select multiple)                           │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ System calculates:                              │
│ - Fee: 1% of floor price                        │
│ - GRAVE tokens to receive                       │
│ - Current threshold progress                    │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Holder reviews and confirms                     │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Transaction sent to Solana:                     │
│ 1. Delegate NFT to vault (if needed)            │
│ 2. Call bury() instruction                      │
│ 3. Pay burial fee                               │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ User approves in wallet                         │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Program executes:                               │
│ 1. Transfers NFT to vault PDA                   │
│ 2. Mints GRAVE token to holder                  │
│ 3. Records burial with timestamp                │
│ 4. Updates collection burial count              │
│ 5. Checks if threshold reached                  │
└──────────────────────────────────────────────────┘
  │
  ├─────────────────────────────────────────────────┐
  │                                                 │
  ▼                                                 ▼
  THRESHOLD REACHED                            NOT REACHED
  │                                                 │
  ▼                                                 │
  ┌─────────────────────────────────────────────────┐│
  │ TRIGGER SUPPLY CRUNCH (see 1.4)               ││
  └─────────────────────────────────────────────────┘│
       │
       ▼
  ┌──────────────────────────────────────────────────┐
  │ Display success modal:                          │
  │ "NFT Buried! You're now 1 of X holders."       │
  │                                                  │
  │ If threshold triggered:                         │
  │ "⚠️ SUPPLY CRUNCH TRIGGERED!"                  │
  └──────────────────────────────────────────────────┘
       │
       ▼
  ┌──────────────────────────────────────────────────┐
  │ Update UI:                                       │
  │ - Portfolio page shows buried NFTs              │
  │ - Collection stats updated                       │
  │ - Indexer syncs                                 │
  └──────────────────────────────────────────────────┘

END
```

---

### 1.4 Supply Crunch Trigger Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                  SUPPLY CRUNCH TRIGGER FLOW                          │
└──────────────────────────────────────────────────────────────────────┘

START (Automatic)
  │
  ▼
┌──────────────────────────────────────────────────┐
│ After each burial transaction                    │
│ Program checks:                                  │
│   burial_count >= (total_supply * threshold)    │
└──────────────────────────────────────────────────┘
  │
  ├──────────────────┐
  │                  │
  ▼                  ▼
  YES              NO
  │                  │
  ▼                  END
┌──────────────────────────────────────────────────┐
│ AUTOMATIC TRIGGER (no user action needed)       │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Program executes supply_crunch():                │
│                                                  │
│ 1. Calculate:                                    │
│    - nfts_to_burn = buried_count * burn_ratio  │
│    - nfts_remaining = buried_count - to_burn   │
│                                                  │
│ 2. RNG selects nfts_to_burn from buried pool   │
│    (using verifiable randomness)                │
│                                                  │
│ 3. Burn selected NFTs (permanent)              │
│                                                  │
│ 4. Mint RES tokens to remaining buried holders  │
│    (one RES per remaining buried NFT)           │
│                                                  │
│ 5. Update collection status to "RESURRECTED\"  │
│                                                  │
│ 6. Emit SupplyCrunch event                      │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Indexer processes event                         │
│ - Records burn event                             │
│ - Updates holder rights                          │
│ - Syncs to database                              │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ NOTIFY ALL HOLDERS:                              │
│  - In-app notification                           │
│  - Email (if subscribed)                        │
│  - Discord webhook (if configured)              │
│  - Twitter share button                          │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Collection enters "RESURRECTION PERIOD"          │
│ - Buried holders can claim RES tokens           │
│ - New mints available to RES holders            │
│ - Original collection can do new drop           │
└──────────────────────────────────────────────────┘

END
```

---

### 1.5 Unbury NFT Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                        UNBURY NFT FLOW                              │
└──────────────────────────────────────────────────────────────────────┘

START (Buried NFT Holder)
  │
  ▼
┌──────────────────────────┐
│ Go to Portfolio page    │
│ or Collection page       │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Select buried NFT       │
│ Click "Unbury"          │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Check eligibility:                              │
│ - Collection status ≠ "RESURRECTED"           │
│ - Duration not expired                          │
│ - NFT is in buried pool                        │
└──────────────────────────────────────────────────┘
  │
  ├─────────────┬─────────────┐
  │             │             │
  ▼             ▼             ▼
 ELIGIBLE   EXPIRED     RESURRECTED
  │             │             │
  ▼             ▼             ▼
┌──────────────────┐ ┌────────────┐ ┌────────────┐
│ Show unbury      │ │ Show       │ │ Show       │
│ confirmation     │ │ "Cannot    │ │ "Rights    │
│                  │ │ unbury -   │ │ already    │
│                  │ │ expired"   │ │ claimed"   │
└──────────────────┘ └────────────┘ └────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Confirm unbury                                  │
│ - NFT returns to wallet                         │
│ - GRAVE token burned                            │
│ - No fee (or small fee)                        │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Transaction confirmed                           │
│ - NFT transferred from vault                    │
│ - GRAVE burned                                  │
│ - Collection burial count updated              │
└──────────────────────────────────────────────────┘
  │
  ▼
┌──────────────────────────────────────────────────┐
│ Success modal                                   │
│ "NFT returned to wallet"                        │
└──────────────────────────────────────────────────┘

END
```

---

## 2. Technical Workflows

### 2.1 Transaction Indexing Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                    INDEXING WORKFLOW                                 │
└──────────────────────────────────────────────────────────────────────┘

START (New Block)
  │
  ▼
┌──────────────────────────┐
│ Helius webhook delivers │
│ new block notification  │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Fetch block transactions │
│ from RPC                 │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Filter for GRAVEYARD     │
│ program transactions     │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ For each transaction:    │
│ - Parse instructions     │
│ - Identify event type    │
│ - Extract accounts       │
└──────────────────────────┘
  │
  ├──────────────┬──────────────┬──────────────┐
  │              │              │              │
  ▼              ▼              ▼              ▼
 BURIAL       UNBURY       OPT-IN      SUPPLY_CRUNCH
  │              │              │              │
  ▼              ▼              ▼              ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│Record in │ │Record in │ │Record in │ │Record in │
│DB:       │ │DB:       │ │DB:       │ │DB:       │
│- mint    │ │- mint    │ │- address │ │- event   │
│- holder  │ │- holder  │ │- params  │ │- burned  │
│- price   │ │- status  │ │- creator │ │- rights  │
│- time    │ │- time    │ │- time    │ │- time    │
└──────────┘ └──────────┘ └──────────┘ └──────────┘
  │              │              │              │
  └──────────────┴──────────────┴──────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │ Update       │
                    │ Redis cache  │
                    │ - stats      │
                    │ - leaderboard│
                    └──────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │ Broadcast    │
                    │ WebSocket    │
                    │ event        │
                    └──────────────┘
                           │
                           ▼
                      INDEX COMPLETE

END
```

---

### 2.2 Price Feed Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                    PRICE FEED WORKFLOW                               │
└──────────────────────────────────────────────────────────────────────┘

START (Every 30 seconds)
  │
  ▼
┌──────────────────────────┐
│ Fetch from Magic Eden   │
│ API:                    │
│ - Floor price           │
│ - Last sale price       │
│ - Volume 24h            │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Fetch from Tensor API:  │
│ - Floor price           │
│ - TWAP                  │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Aggregate prices:       │
│ - Take median of all    │
│ - Flag outliers         │
│ - Update if >1% change  │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Update PostgreSQL:      │
│ - collection_prices     │
│ - price_history         │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Update Redis:           │
│ - Current floor         │
│ - 24h change           │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Push to WebSocket:      │
│ - All connected        │
│   clients receive      │
│   price update         │
└──────────────────────────┘

END
```

---

### 2.3 Wallet Transaction Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                 WALLET TRANSACTION WORKFLOW                          │
└──────────────────────────────────────────────────────────────────────┘

START (User initiates action)
  │
  ▼
┌──────────────────────────┐
│ Build transaction       │
│ using @solana/web3.js   │
│ and Anchor IDL          │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Get recent blockhash    │
│ (expires in 150 blocks) │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Request user approval   │
│ via wallet adapter      │
└──────────────────────────┘
  │
  ├─────────────┐
  │             │
  ▼             ▼
 APPROVED    REJECTED
  │             │
  ▼             ▼
┌──────────────────┐ ┌────────────┐
│ Sign transaction│ │ Show user  │
│ with wallet     │ │ "Rejected" │
└──────────────────┘ └────────────┘
  │
  ▼
┌──────────────────────────┐
│ Send to Solana RPC     │
│ (Helius primary)        │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Wait for confirmation  │
│ (via confirmTransaction)│
└──────────────────────────┘
  │
  ├──────────────────┐
  │                  │
  ▼                  ▼
 CONFIRMED        ERROR
  │                  │
  ▼                  ▼
┌──────────────────┐ ┌──────────────────┐
│ Display success  │ │ Show error       │
│ with tx link    │ │ Retry option     │
└──────────────────┘ └──────────────────┘

END
```

---

## 3. Admin Workflows

### 3.1 Emergency Pause Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                    EMERGENCY PAUSE WORKFLOW                         │
└──────────────────────────────────────────────────────────────────────┘

START (Admin detects issue)
  │
  ▼
┌──────────────────────────┐
│ Admin identifies issue:  │
│ - Smart contract bug     │
│ - Economic attack        │
│ - Security threat        │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Multi-sig signers       │
│ review situation        │
│ (3-of-5 required)       │
└──────────────────────────┘
  │
  ├─────────────┐
  │             │
  ▼             ▼
 APPROVE     DENY
  │             │
  ▼             ▼
┌──────────────────┐ ┌────────────┐
│ Execute pause    │ │ Document   │
│ instruction      │ │ denial     │
│                  │ │ End        │
└──────────────────┘ └────────────┘
  │
  ▼
┌──────────────────────────┐
│ Program enters paused    │
│ state:                  │
│ - All burials blocked   │
│ - All unburials blocked │
│ - Reads still allowed   │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Notify community:       │
│ - Website banner        │
│ - Twitter               │
│ - Discord               │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Fix issue               │
│ (if smart contract)     │
│ OR                      │
│ Resume operations       │
│ (if false alarm)        │
└──────────────────────────┘

END
```

---

## 4. Integration Workflows

### 4.1 Marketplace Integration Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                  MARKETPLACE INTEGRATION FLOW                         │
└──────────────────────────────────────────────────────────────────────┘

START (Marketplace wants integration)
  │
  ▼
┌──────────────────────────┐
│ Request API access      │
│ from GRAVEYARD team     │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ GRAVEYARD provides:     │
│ - API key               │
│ - Documentation         │
│ - SDK                   │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Marketplace integrates │
│ burial status into      │
│ listing page:           │
│ - Display "buried"      │
│   badge                 │
│ - Show burial depth     │
│ - Warning for buried    │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Real-time sync via:     │
│ - WebSocket subs        │
│ - Periodic API poll     │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ User sees burial info   │
│ when browsing:          │
│ - "15% of supply buried"│
│ - "Floor: 12.5 SOL"     │
│ - "Trigger in 5 days"   │
└──────────────────────────┘

END
```

---

## 5. Error Handling Workflows

### 5.1 RPC Failure Workflow

```
┌──────────────────────────────────────────────────────────────────────┐
│                       RPC FAILURE WORKFLOW                            │
└──────────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌──────────────────────────┐
│ Primary RPC (Helius)    │
│ request fails           │
└──────────────────────────┘
  │
  ▼
┌──────────────────────────┐
│ Retry with exponential  │
│ backoff (3 attempts)    │
└──────────────────────────┘
  │
  ├─────────────┐
  │             │
  ▼             ▼
 SUCCESS     FAILED
  │             │
  ▼             ▼
 CONTINUE   ┌──────────────────┐
            │ Switch to       │
            │ backup RPC      │
            │ (Alchemy)       │
            └──────────────────┘
                     │
                     ▼
            ┌──────────────────┐
            │ If backup also  │
            │ fails:           │
            │ - Show cached   │
            │   data          │
            │ - Show warning  │
            │ - Disable write │
            │   operations    │
            └──────────────────┘

END
```

---

## 6. Data Flow Diagrams

### 6.1 Complete Data Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Wallet    │────▶│  Frontend   │────▶│   Solana    │
│  (Phantom)  │     │  (Next.js)  │     │  Network    │
└─────────────┘     └─────────────┘     └─────────────┘
                         │                     │
                         │                     │
                         ▼                     ▼
                  ┌─────────────┐     ┌─────────────┐
                  │   Indexer  │◀────│    RPC      │
                  │  Service   │     │  (Helius)   │
                  └─────────────┘     └─────────────┘
                         │
                         ▼
                  ┌─────────────┐     ┌─────────────┐
                  │  PostgreSQL │◀────│  API Server │
                  │  Database   │     │  (Fastify)  │
                  └─────────────┘     └─────────────┘
                         │                     ▲
                         ▼                     │
                  ┌─────────────┐              │
                  │    Redis    │──────────────┘
                  │    Cache    │
                  └─────────────┘
```

---

## Document Control

| Version | Date | Author |
|---------|------|--------|
| 1.0 | Feb 2026 | AI |
