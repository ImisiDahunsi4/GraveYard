# GRAVEYARD — Phased Build Plan

> **Philosophy:** Built for speed, precision, and the "wow" factor. We are resurrecting dead NFTs through a verifiable, on-chain supply crunch. Each phase must be fully functional on Devnet before proceeding. Focus on flawless execution of the core loop and a premium user experience to win the hackathon.

---

## Phase 1: Smart Contract Foundation & Testing
**Duration:** 3-4 days | **Risk:** High (Core logic must be secure and functional)

### 1.1 — Program Setup & Refinement
- [ ] Review current Anchor setup in `programs/graveyard-core`
- [ ] Ensure `InitializeCollection` perfectly handles boundary conditions (thresholds, burn ratios, durations)
- [ ] Ensure `BuryNft` correctly transfers NFTs to the vault PDA and mints GRAVE tokens
- [ ] Ensure `UnburyNft` correctly burns GRAVE tokens and returns NFTs
- [ ] Verify `anchor build` compiles cleanly with no warnings

### 1.2 — The Supply Crunch (The Core Mechanic)
- [ ] Implement `trigger_supply_crunch` full logic (currently only a skeleton calculation)
- [ ] Implement pseudo-random or verifiable selection (e.g., blockhash or Switchboard VRF if time permits) to choose *which* buried NFTs to burn
- [ ] Implement actual SPL Token `burn` instruction for the selected NFTs
- [ ] Implement minting of `RES` (Resurrection) tokens to the remaining buried holders
- [ ] Update Collection PDA state to `status = 1` (Triggered/Resurrected)
- [ ] Emit robust custom Anchor Events: `SupplyCrunchTriggered`, `NftBurned`, `RightsClaimed`

### 1.3 — Anchor Contract Testing
- [ ] Create/Update complete test suite in `tests/graveyard-core.ts`
- [ ] Test: `InitializeCollection` -> Verify PDA state and parameter constraints
- [ ] Test: `BuryNft` -> Verify vault transfer and GRAVE minting
- [ ] Test: `UnburyNft` -> Verify time constraints and NFT return
- [ ] Test: `trigger_supply_crunch` -> **CRITICAL**: Verify exact burn ratio execution, RNG distribution, and RES token minting
- [ ] Test: Unauthorized caller reverts, expired collection reverts, early crunch reverts
- [ ] All tests pass: `anchor test`

### 1.4 — Devnet Deployment
- [ ] Ensure Solana CLI is set to Devnet
- [ ] Fund deployer wallet with Devnet SOL
- [ ] Deploy `graveyard-core` program to Devnet: `anchor deploy`
- [ ] Update `declare_id!` in rust and Anchor.toml with the new Devnet program ID
- [ ] Record deployed addresses

### 1.5 — Verify Phase 1
- [ ] Tests pass 100% locally
- [ ] Program successfully deployed and verified on Devnet
- [ ] Can manually interact with the program on Devnet via CLI/tests

**Phase 1 Exit Criteria:** Core smart contract is fully functional, crunch logic works flawlessly, and deployed to Devnet.

---

## Phase 2: Indexer, Backend API & Database
**Duration:** 3 days | **Risk:** Medium (Data consistency is key for the UI)

### 2.1 — Database Setup (PostgreSQL/Supabase)
- [ ] Design and initialize schema:
  - `collections` (address, name, threshold, ratio, status, etc.)
  - `burials` (nft_mint, owner, collection, timestamp, status)
  - `events` (type, signature, blockTime, data)
  - `price_history` (collection, floor_price, timestamp)
- [ ] Set up connection pooling and Prisma/Drizzle ORM for the Fastify backend

### 2.2 — Transaction Indexer (Helius Webhooks)
- [ ] Set up Helius webhook pointing to the Fastify backend (e.g., `/api/v1/webhooks/helius`)
- [ ] Implement parser for `BuryNft` events -> Update `burials` table, increment `collections.burial_count`
- [ ] Implement parser for `UnburyNft` events -> Update `burials` table, decrement `collections.burial_count`
- [ ] Implement parser for `SupplyCrunchTriggered` events -> Mark collection as triggered, log burned NFTs
- [ ] Implement fallback polling mechanism in case webhooks drop

### 2.3 — Fastify API Refactoring
- [ ] Replace `MOCK_COLLECTIONS` in `backend/src/index.ts` with actual Database Queries
- [ ] Implement `GET /api/v1/collections` (with search, pagination, status filters)
- [ ] Implement `GET /api/v1/collections/:address` (with specific real-time burial stats)
- [ ] Implement `GET /api/v1/stats` (Global TVL, Total Buried, etc.)
- [ ] Implement `GET /api/v1/leaderboard` (Sorted by highest burial percentage)

### 2.4 — Price Feed Cron Jobs
- [ ] Implement a cron job running every ~5 minutes
- [ ] Fetch floor prices from Magic Eden / Tensor API for all active collections
- [ ] Store historical prices in `price_history` and update current `floor_price` in `collections`
- [ ] Calculate 24h/7d changes for the leaderboard

### 2.5 — Verify Phase 2
- [ ] Fastify API returns 200 OKs with real database data
- [ ] Helius webhook test payload correctly updates the database
- [ ] Cron job successfully fetches and logs price updates

**Phase 2 Exit Criteria:** Backend serves real data derived from on-chain transactions, mock data is completely eliminated.

---

## Phase 3: Frontend Web App Integration
**Duration:** 4 days | **Risk:** Medium (Wallet adapter & Anchor integration can be tricky)

### 3.1 — Setup & Wallet Provider
- [ ] Install `@solana/wallet-adapter-react`, `@solana/wallet-adapter-base`, `@solana/wallet-adapter-wallets`
- [ ] Install `@coral-xyz/anchor` and copy Devnet IDL to `web/src/types/`
- [ ] Wrap Next.js App Router in `WalletProvider` and `ConnectionProvider` (Helius RPC)
- [ ] Implement "Connect Wallet" Modal component with multi-wallet support

### 3.2 — "Opt-In" Flow (For Creators)
- [ ] Build `/create` multi-step form
- [ ] Allow creator to input collection address and configure parameters (Threshold, Burn Ratio, Duration)
- [ ] Build Anchor transaction builder for `initialize_collection`
- [ ] Execute transaction, show loading state, and handle success/error toasts
- [ ] Ping backend to proactively index the new collection

### 3.3 — "Bury NFT" Flow (For Holders)
- [ ] Build Collection Details Page (`/collections/[address]`) fetching real data
- [ ] Implement NFT Fetching (from user wallet for the specific collection)
- [ ] Build "Select NFT" modal grid
- [ ] Build Anchor transaction builder for `bury_nft` (handle SPL token approvals, metadata fetching)
- [ ] Execute transaction, show "Transaction Submitted" modal with a progress bar transitioning to a "Success" state

### 3.4 — "Portfolio" Flow (For Holders)
- [ ] Build `/portfolio` dashboard showing user's currently buried NFTs (fetched from DB or on-chain PDAs)
- [ ] Highlight active collections vs triggered collections
- [ ] Implement `unbury_nft` transaction builder and execute flow
- [ ] Implement display for earned "Resurrection Rights" (RES tokens balance)

### 3.5 — Verify Phase 3
- [ ] Can connect Phantom/Solflare wallet
- [ ] Can successfully opt-in a test collection on Devnet via the UI
- [ ] Can successfully bury and unbury an NFT on Devnet via the UI
- [ ] Backend updates immediately after the UI transaction completes

**Phase 3 Exit Criteria:** Core mechanics are playable end-to-end via the frontend on Devnet.

---

## Phase 4: UI Polish & The "Wow" Factor
**Duration:** 2 days | **Risk:** Low

### 4.1 — Landing Page Polish
- [ ] Implement Hero Section with high-end, smooth animations (Framer Motion)
- [ ] Build the "Stats Ticker" with glowing text/glassmorphism effects
- [ ] Build the "Featured Collections" carousel
- [ ] Ensure perfect responsiveness across mobile and desktop

### 4.2 — Supply Crunch Visualization
- [ ] Build a sleek, animated "Burial Progress Bar" that glows/pulses as it nears the threshold
- [ ] Create a specific, celebratory/dramatic "Supply Crunch Triggered!" modal that pops up when a threshold is met or when viewing a newly triggered collection page. Needs strong visual hierarchy.
- [ ] Implement an animated timeline on the collection page showing Past Events (Opt-in -> Burials -> Crunch).

### 4.3 — Charts & Analytics
- [ ] Implement `recharts` for the Floor Price graph on the Collection details page
- [ ] Implement a smooth, filterable Leaderboard table (`/leaderboard`)
- [ ] Add tooltips and loading skeletons to all data-heavy components

### 4.4 — Verify Phase 4
- [ ] Site looks premium, contrarian, and fits the "graveyard/resurrection" theme perfectly
- [ ] No janky animations, loading states are graceful
- [ ] Zero hydration errors, Next.js terminal runs clean

**Phase 4 Exit Criteria:** Frontend is visually stunning and ready for the demo video.

---

## Phase 5: Pitch, Demo, & Submission
**Duration:** 1-2 days | **Risk:** High (Presentation is 50% of the grade)

### 5.1 — Full End-To-End Dry Run
- [ ] Test with multiple wallets: 
  - Wallet A opts in a collection.
  - Wallet B, C, D bury NFTs until the threshold is met.
  - Verify Supply Crunch triggers correctly on-chain.
  - Verify UI reflects the crunch, burn, and RES token distribution.
- [ ] Fix any last-minute edge cases.

### 5.2 — Pitch Video Production (Max 3 mins)
- [ ] **Scripting:**
  - 0:00 - 0:30: The Problem - NFT supply hyperelasticity and collapsing floors.
  - 0:30 - 1:00: The Solution - Introducing Graveyard, the supply-coupling protocol.
  - 1:00 - 2:00: Live Demo - Fast-paced, showing Opt-in, Burying, and the spectacular Supply Crunch event.
  - 2:00 - 2:30: The Tech - Solana primitives (Anchor, PDAs, low fees allowing micro-transactions).
  - 2:30 - 3:00: Founder Vision & Closing.
- [ ] **Recording:** Capture high-res screen footage, edit crisply, add a subtle background track.

### 5.3 — GitHub Repo Documentation
- [ ] Update `README.md`:
  - Project Description & The "Contrarian Narrative"
  - Architecture Diagram (Mermaid)
  - Detailed local setup instructions
  - Link to Pitch Video
  - Link to Live Demo (if hosted)
  - Smart Contract Devnet Addresses
- [ ] Clean up code, remove console logs, add succinct comments.

### 5.4 — Submission Requirements Checklist
- [ ] Working Demo on Devnet: ✅
- [ ] Max 3-min video walkthrough: ✅
- [ ] GitHub repo public: ✅
- [ ] Fits Hackathon Theme (Graveyard): ✅
- [ ] Utilizes Solana Primitives: ✅

### 5.5 — Verify Phase 5
- [ ] Video upload is public and watchable
- [ ] GitHub README is immaculate
- [ ] Submission form filled comprehensively with the Founder Story highlighted

**Phase 5 Exit Criteria:** Project submitted successfully before the deadline.

---

## Directory Structure Overview

```
graveyard/
├── README.md                      # Project overview + setup + pitch
├── PRD.md                         # Product Requirements
├── API_SPEC.md                    # Backend API contracts
├── SMART_CONTRACT_ARCHITECTURE.md # Anchor PDA structures
├── SITEMAP.md                     # Frontend routing
├── BUILD_PLAN.md                  # (this file)
│
├── programs/                      # Anchor Workload
│   ├── graveyard-core/
│   │   ├── src/lib.rs             # Core instructions (Bury, Crunch)
│   │   └── Cargo.toml
│   └── Anchor.toml
│
├── backend/                       # Indexer & API Server
│   ├── package.json
│   └── src/
│       ├── index.ts               # Fastify Entrypoint
│       ├── routes/                # Collection, Stats, Leaderboard endpoints
│       ├── indexer/               # Helius webhook listeners
│       └── db/                    # DB Schema & Prisma clients
│
└── web/                           # Next.js Application
    ├── package.json
    ├── tailwind.config.js
    └── src/
        ├── app/                   # App Router Pages
        ├── components/            # UI components (Modals, Cards)
        ├── providers/             # Solana Wallet Adapter mapping
        ├── lib/                   # Anchor program IDL generation & setup
        └── types/                 # Type definitions
```

---

## Risk Mitigation Matrix

| Risk | Impact | Mitigation |
|---|---|---|
| RNG for Supply Crunch manipulation | Medium | Use simple recent blockhash logic for hackathon demo; clearly state path to VRF (like Switchboard) for mainnet in documentation. |
| Time limitations for complex indexer | High | If Helius webhooks prove too complex to deploy quickly, fallback to a simpler polling mechanism on the backend, or rely heavily on direct RPC calls in the frontend. |
| RPC Rate Limits on Devnet | Medium | Use a dedicated Helius API key; implement retry logic in frontend and backend. |
| Magic Eden / Tensor API access | Low | Fallback to returning a static mocked floor price if external APIs block requests or require specific authenticated tiers not available instantly. |
| UI/UX lacking premium feel | High (for judging) | Use established component libraries (shadcn/ui or specialized Tailwind kits) mixed with custom glassmorphism styles to accelerate development while retaining quality. |
