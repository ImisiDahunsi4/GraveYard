# Graveyard Project Status Report

Based on a comprehensive review of the provided documentation and the current state of the codebase (`backend`, `programs/graveyard-core`, `web`), here is an assessment of the project's progress and the remaining work required for the Solana Graveyard Hackathon submission.

## 1. Hackathon Goal & Strategy Alignment
The project perfectly aligns with the hackathon's "resurrecting dead NFTs" theme. The mechanism of a voluntary supply-coupling protocol (burying NFTs to trigger a supply crunch) is a strong contrarian narrative. To win, the execution needs to be flawless, the demo must be fully functional on Devnet/Testnet, and the pitch video must clearly articulate the economics and the founder's vision.

## 2. Current Codebase State

### Smart Contracts (`programs/graveyard-core`)
**Status: ~60% Complete (Core Logic Scaffolding)**
- **Completed:** 
  - `InitializeCollection` instruction to set up a collection's parameters (threshold, duration, ratios).
  - `BuryNft` instruction to transfer NFTs to the vault PDA and mint GRAVE tokens.
  - `UnburyNft` instruction to burn GRAVE tokens and return the NFT.
  - Basic PDA account structures for `Collection` and `Burial`.
- **Missing/Critical Remaining Work:**
  - **`trigger_supply_crunch` Completion:** The internal function `trigger_supply_crunch_internal` currently only calculates `nfts_to_burn` and updates the collection status to `1`. It completely lacks the logic to actually burn the NFTs, pseudo-randomly select which ones to burn, and mint the Resurrection (RES) tokens to the surviving buried holders.
  - **Oracle / RNG:** Verifiable randomness for selecting which NFTs to burn is missing (e.g., Switchboard VRF or recent blockhashes).
  - **Security:** Needs robust testing and validation checks against edge cases.

### Backend (`backend`)
**Status: ~20% Complete (Mocked API)**
- **Completed:**
  - Fastify server configuration with Redis and CORS.
  - API endpoint routing for collections, stats, and leaderboard.
- **Missing/Critical Remaining Work:**
  - **Real Data Integration:** Currently, all endpoints return hardcoded `MOCK_COLLECTIONS`. The PostgreSQL/Supabase database integration is absent.
  - **Transaction Indexer:** The workflow doc mentions an indexer (via Helius webhooks) to listen for program events and update the DB. This does not exist yet.
  - **Price Feeds:** The cron jobs or workers to fetch floor prices from Magic Eden / Tensor are missing.

### Frontend (`web`)
**Status: ~30% Complete (Scaffolding)**
- **Completed:**
  - Next.js scaffolding with Tailwind CSS.
  - Basic route structure (`app/page.tsx`, `app/collections/`, `app/create/`).
  - Wallet provider scaffolding.
- **Missing/Critical Remaining Work:**
  - **Integration:** Connecting the UI to the Anchor program (using `@coral-xyz/anchor` and Wallet Adapter) to trigger actual transactions (`bury_nft`, `opt_in`).
  - **Dynamic Pages:** Collection detail pages, Portfolio dashboard, and Leaderboards.
  - **Modals & UI Polish:** Bury/Unbury modals, success toasts, and the high-end polished UI required to "wow" the judges.

## 3. Recommended Action Plan (Next 14 Days)

Given the tight timeline, we need to prioritize the critical path for a working demo:

**Phase 1: Smart Contract Completion (Days 1-3)**
- Finish the `trigger_supply_crunch` logic: Implement the burn mechanism and RES token minting.
- Implement pseudo-randomness for the burn selection (even if simplified for the hackathon).
- Write Anchor tests for the full lifecycle (Opt-in -> Bury -> Crunch -> Claim).

**Phase 2: Backend Indexer & DB (Days 4-6)**
- Replace mock data with real database queries.
- Set up Helius webhooks to listen to `graveyard-core` events (Burial, Unburial, Crunch) and sync the database.

**Phase 3: Frontend Integration & UI Polish (Days 7-10)**
- Connect the Next.js app to the Solana Devnet smart contracts.
- Build the "Bury NFT" and "Portfolio" flows, ensuring wallet transactions work flawlessly.
- Apply high-quality CSS/Tailwind styling for a premium feel.

**Phase 4: Testing & Video Pitch Prep (Days 11-14)**
- End-to-end testing on Devnet.
- Record the 3-minute pitch video (crucial for winning).

*The project has a solid architectural foundation, but we need to move from mocked data/scaffolding to real on-chain interactions immediately.*
