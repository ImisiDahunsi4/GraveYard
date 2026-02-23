# GRAVEYARD - Product Requirements Document (PRD)

## 1. Executive Summary

### Product Name
**GRAVEYARD** - The NFT Supply-Coupling Protocol

### Product Type
Solana-based DeFi protocol / NFT infrastructure

### Core Feature Summary
A voluntary opt-in system for NFT collections that allows holders to "bury" their NFTs (removing them from tradable supply), triggering supply-crunch events when thresholds are met, which permanently burns portion of buried assets and rewards remaining holders—creating economic coupling between previously independent assets.

### Target Users
1. **Primary**: NFT collection holders seeking floor price protection
2. **Secondary**: NFT collection creators/managers wanting floor stability
3. **Tertiary**: NFT traders seeking new trading signals
4. **Quaternary**: Marketplace aggregators seeking liquidity signals

---

## 2. Problem Statement

### The Structural Problem
NFT collections have zero economic coupling between holders. Each NFT is an independent asset with no relationship to other NFTs in the collection. This creates a structurally guaranteed "race to the bottom" dynamics:

1. **Supply Hyperelasticity**: Anyone can mint unlimited NFTs at near-zero marginal cost
2. **Demand Inelasticity**: Collector base grows slowly, creating permanent supply/demand imbalance
3. **No Price Discovery**: Unlike AMMs, NFTs lack continuous price discovery
4. **The Last Seller Problem**: When price drops, rational holders race to sell first

### Market Evidence
- 95% of Solana NFT collections are down >90% from ATH
- Floor prices collapse within weeks of mint
- No infrastructure exists for collection-level supply management

---

## 3. Product Vision

### Long-Term Vision
Become the standard supply management layer for every Solana NFT collection—equivalent to how Uniswap became the standard for token swaps.

### 18-Month Vision
- 50+ major collections opted in
- $50M+ total value locked in buried positions
- Integrated into Magic Eden and Tensor as native feature
- GRAVEYARD token live with full governance

### Success Metrics
| Metric | Month 3 | Month 6 | Month 12 |
|--------|---------|---------|----------|
| Collections Opted In | 5 | 20 | 50 |
| Total NFTs Buried | 1,000 | 10,000 | 100,000 |
| TVL (SOL equivalent) | 500 | 5,000 | 50,000 |
| Protocol Revenue | $1,000 | $10,000 | $100,000 |

---

## 4. User Personas

### Persona 1: NFT Holder "Floor Protector"
- **Name**: Sarah, 28, DeFi Trader
- **Pain**: "I bought this collection at mint, now I'm down 80%. I don't want to realize the loss, but the floor keeps dropping."
- **Goal**: Stabilize the floor price without selling
- **Behavior**: Active on Discord, follows collection news, uses Phantom wallet

### Persona 2: Collection Creator "Floor Manager"  
- **Name**: Marcus, 32, NFT Artist
- **Pain**: "My collection floor crashed 2 weeks after mint. Holders are angry, community is dying."
- **Goal**: Create sustainable floor mechanics
- **Behavior**: Technical enough to deploy contracts, active in community

### Persona 3: NFT Trader "Signal Seeker"
- **Name**: Alex, 25, Sniper
- **Pain**: "I need edge on which collections will pump. Floor data is noisy."
- **Goal**: Get early signals on collection momentum
- **Behavior**: Uses Tensor, Magic Eden, Dune analytics

### Persona 4: Marketplace "Infrastructure Consumer"
- **Name**: Magic Eden Team
- **Pain**: "Users want floor protection features. We could build, or integrate."
- **Goal**: Offer value-add without rebuilding
- **Behavior**: API-first, partner-focused

---

## 5. Functional Requirements

### FR-01: Collection Opt-In
**Description**: Collection owners can opt their collection into GRAVEYARD

**Requirements**:
- FR-01.1: Owner initiates opt-in via smart contract
- FR-01.2: Owner sets parameters:
  - Minimum bury threshold (default: 20%, range: 10-50%)
  - Burn ratio on trigger (default: 50%, range: 25-75%)
  - Duration (default: 30 days, range: 7-90 days)
  - Resurrection fee (default: 10%, range: 5-20%)
- FR-01.3: Contract verifies ownership via metadata
- FR-01.4: Opt-in is irreversible during duration
- FR-01.5: Collection receives GraveToken (GRAVE) representation

**User Story**: 
> As a collection owner, I want to opt my collection into GRAVEYARD so that holders can protect the floor price by burying their NFTs.

**Acceptance Criteria**:
- [ ] Owner can initiate opt-in with all parameters
- [ ] Contract verifies collection ownership
- [ ] Parameters are immutable after opt-in
- [ ] GraveToken is minted to collection address
- [ ] Event emitted for indexing

---

### FR-02: NFT Burial
**Description**: NFT holders can voluntarily bury their NFTs

**Requirements**:
- FR-02.1: Holder approves NFT for burial (delegate or transfer)
- FR-02.2: Holder calls bury() with NFT mint address
- FR-02.3: Contract transfers NFT to burial vault
- FR-02.4: Holder receives GraveToken (GRAVE) 1:1
- FR-02.5: NFT removed from tradable supply (update index)
- FR-02.6: Burial fee (1%) deducted from burial value
- FR-02.7: Burial recorded with timestamp and price reference

**User Story**:
> As an NFT holder, I want to bury my NFT so that I can remove it from circulation and potentially benefit from supply crunch events.

**Acceptance Criteria**:
- [ ] Holder can approve NFT for burial
- [ ] NFT transferred to vault contract
- [ ] GRAVE token minted 1:1
- [ ] Supply index updated
- [ ] Fee deducted and routed to protocol
- [ ] Event emitted for UI updates

---

### FR-03: Supply Crunch Trigger
**Description**: Automatic trigger when burial threshold reached

**Requirements**:
- FR-03.1: Contract monitors burial count continuously
- FR-03.2: When threshold met, trigger supply crunch
- FR-03.3: Random selection of NFTs to burn (from buried pool)
- FR-03.4: Burned NFTs permanently removed from supply
- FR-03.5: Remaining buried holders receive:
  - Resurrection rights (priority mint for future drops)
  - Share of treasury (if any)
- FR-03.6: All holders notified of event
- FR-03.7: Collection status updated to "Resurrected"

**User Story**:
> As the protocol, I want to automatically trigger supply crunch when threshold is met so that the economic coupling effect activates.

**Acceptance Criteria**:
- [ ] Threshold check runs on every burial
- [ ] Trigger is automatic (no manual activation)
- [ ] Burn selection is provably random
- [ ] Burn is permanent (no unburn)
- [ ] Resurrection rights distributed correctly
- [ ] Events emitted for all state changes

---

### FR-04: Resurrection Rights
**Description**: Holders of buried NFTs get priority access to future mints

**Requirements**:
- FR-04.1: Resurrection rights stored as separate token (RES)
- FR-04.2: Rights are transferable
- FR-04.3: Collection creator can define resurrection terms:
  - Max mint per right
  - Duration of mint window
  - Discount (if any)
- FR-04.4: Rights become active after supply crunch
- FR-04.5: Rights expire after creator-defined period

**User Story**:
> As a buried NFT holder, I want resurrection rights so that I get priority access to future collection drops.

**Acceptance Criteria**:
- [ ] RES tokens minted after crunch
- [ ] Rights are visible in wallet
- [ ] Transfer works via standard SPL
- [ ] Creator can define terms
- [ ] Mint window enforced

---

### FR-05: Dashboard & Analytics
**Description**: Web interface for browsing collections and stats

**Requirements**:
- FR-05.1: Homepage lists all opted-in collections
- FR-05.2: Collection detail page shows:
  - Current burial count / threshold
  - Burial history timeline
  - Floor price chart
  - Supply dynamics
- FR-05.3: User portfolio view shows:
  - All buried NFTs
  - Current GRAVE token balance
  - Resurrection rights
  - P&L (burial price vs current)
- FR-05.4: Leaderboard shows top collections by burial %
- FR-05.5: Search and filter by collection attributes

**User Story**:
> As a user, I want to browse collections and see burial stats so that I can make informed decisions about which collections to bury in.

**Acceptance Criteria**:
- [ ] Homepage loads in <2 seconds
- [ ] Collection detail shows real-time data
- [ ] Portfolio syncs with connected wallet
- [ ] Charts render correctly
- [ ] Mobile responsive

---

### FR-06: Wallet Integration
**Description**: Connect wallet to interact with protocol

**Requirements**:
- FR-06.1: Support Phantom wallet
- FR-06.2: Support Solflare wallet
- FR-06.3: Display buried NFTs in wallet UI
- FR-06.4: One-click burial from wallet
- FR-06.5: Transaction history view

**User Story**:
> As a holder, I want to interact with GRAVEYARD from my wallet so that I can bury NFTs seamlessly.

**Acceptance Criteria**:
- [ ] Phantom connects successfully
- [ ] Solflare connects successfully
- [ ] Burial can be initiated from wallet
- [ ] Transaction confirms properly
- [ ] History displays correctly

---

### FR-07: Graveyard Token & Governance
**Description**: Protocol token for governance and fee distribution

**Requirements**:
- FR-07.1: GRAVE token deployed as SPL token
- FR-07.2: Token holders can propose parameter changes
- FR-07.3: Token holders can vote on proposals
- FR-07.4: Fee distribution to token stakers
- FR-07.5: Emergency pause capability

**User Story**:
> As a GRAVE holder, I want to vote on protocol parameters so that the protocol evolves with community input.

**Acceptance Criteria**:
- [ ] Token can be staked
- [ ] Proposals can be created
- [ ] Voting works correctly
- [ ] Fees distribute to stakers
- [ ] Emergency pause works

---

## 6. Non-Functional Requirements

### Performance
- P-01: Page load time < 2 seconds
- P-02: Contract calls confirm within 400ms (Solana block time)
- P-03: Indexer syncs new blocks within 5 seconds

### Security
- S-01: All contracts audited before mainnet
- S-02: No upgradeable contracts (immutable after deployment)
- S-03: Multi-sig for admin functions
- S-04: Bug bounty program active

### Reliability
- R-01: 99.9% uptime for web interface
- R-02: Graceful degradation if RPC fails
- R-03: Data backup every hour

### Scalability
- SC-01: Support 1000+ collections
- SC-02: Handle 100 burials/second
- SC-03: Database sharding at 1M users

---

## 7. Edge Cases

### EC-01: Threshold Never Reached
- Collection opts in but threshold never reached
- Duration expires without trigger
- Holders can unbury after duration
- No burn occurs

### EC-02: Collection Creator Malicious
- Creator tries to manipulate threshold
- Mitigation: Threshold based on on-chain count, not creator-controlled
- Creator can choose not to honor resurrection rights
- Mitigation: Rights are smart contract enforced

### EC-03: NFT Lost in Vault
- NFT transferred to vault but not recorded
- Mitigation: Indexer reconciliation on startup
- Vault breach
- Mitigation: Multi-sig vault, insurance fund

### EC-04: Extreme Market Conditions
- Flash crash during burial window
- Mitigation: 24-hour grace period before threshold check
- Economic attack (bury, trigger, profit)
- Analyzed in Attack Surface section

---

## 8. Out of Scope (Phase 1)

The following are intentionally excluded from Phase 1:

1. **Cross-collection burial**: Burying across multiple collections
2. **Fractional burial**: Partial NFT ownership
3. **Borrowing against buried NFTs**: Lending integration
4. **Mobile native apps**: Web only for Phase 1
5. **Multi-chain expansion**: Solana only
6. **GRAVE token launch**: Governance in Phase 2

---

## 9. Dependencies

### External Dependencies
| Dependency | Purpose | Criticality |
|------------|---------|-------------|
| Solana RPC | Blockchain queries | Critical |
| Phantom Wallet | User wallet | Critical |
| Solflare Wallet | User wallet | High |
| Magic Eden API | Floor price data | High |
| Tensor API | Trading data | Medium |
| Helius | RPC + Webhooks | Critical |

### Internal Dependencies
- Indexer must be live before dashboard
- Vault must be funded before burial
- Collection verification before opt-in

---

## 10. Success Criteria

### Phase 1 Launch (Hackathon Demo)
- [ ] Smart contracts deployed to Solana devnet
- [ ] Basic web interface functional
- [ ] Can opt-in a test collection
- [ ] Can bury/unbury NFTs
- [ ] Dashboard shows collection stats
- [ ] Video demo recorded

### Phase 2 (Beta)
- [ ] Mainnet deployment
- [ ] 5 collections opted in
- [ ] 100+ users
- [ ] Integration with Magic Eden (via API)
- [ ] Bug bounty active

### Phase 3 (Production)
- [ ] 50+ collections
- [ ] $50k+ TVL
- [ ] GRAVE token launched
- [ ] Full governance
- [ ] Security audit complete

---

## 11. Glossary

| Term | Definition |
|------|------------|
| **Bury** | Action of removing NFT from tradable supply |
| **GraveToken (GRAVE)** | ERC-20 equivalent representing buried position |
| **Supply Crunch** | Event triggered when threshold reached |
| **Resurrection Rights** | Priority mint access for buried holders |
| **Vault** | Smart contract holding buried NFTs |
| **Threshold** | Percentage of supply that must be buried to trigger |
| **Burn Ratio** | Percentage of buried NFTs destroyed on trigger |

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Feb 2026 | AI | Initial PRD |

**Approved By**: ______________________
**Date**: ______________________
