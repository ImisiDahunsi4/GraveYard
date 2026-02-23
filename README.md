# GRAVEYARD

**The NFT Supply-Coupling Protocol**

> "Death is just a lack of imagination."

Graveyard is a voluntary opt-in system for NFT collections that allows holders to "bury" their NFTs, removing them from tradable supply. When enough holders bury, a supply-crunch event triggers—permanently burning portion of buried assets and rewarding remaining holders with resurrection rights.

## Problem

NFT collections have zero economic coupling between holders. Each NFT is independent, creating a structurally guaranteed "race to the bottom" when prices drop.

## Solution

Graveyard creates economic coupling through collective action:

1. **Bury** - Holders voluntarily remove NFTs from circulation
2. **Couple** - As more NFTs are buried, supply shrinks
3. **Crunch** - When threshold reached, supply crunch fires
4. **Resurrect** - Remaining buried holders get priority mint rights

## Quick Start

### Prerequisites

- Node.js 20+
- Rust 1.75+
- Solana CLI
- Anchor CLI

### Installation

```bash
# Clone repository
git clone https://github.com/graveyard-protocol/graveyard.git
cd graveyard

# Install dependencies
npm install

# Build programs
anchor build
```

### Local Development

```bash
# Start local validator
solana-test-validator

# Deploy programs
anchor deploy --provider.cluster localnet

# Start frontend
cd web && npm run dev
```

### Environment Variables

Create `.env.local` in `web/` directory:

```bash
NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_PROGRAM_ID=YourProgramId
NEXT_PUBLIC_HELIUS_API_KEY=your-helius-key
```

Create `.env` in `backend/` directory:

```bash
DATABASE_URL=postgresql://user:pass@localhost:5432/graveyard
REDIS_URL=redis://localhost:6379
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
HELIUS_API_KEY=your-helius-key
```

## Documentation

| Document | Description |
|----------|-------------|
| [PRD](./PRD.md) | Product Requirements Document |
| [Tech Stack](./TECH_STACK.md) | Technology stack specification |
| [Sitemap](./SITEMAP.md) | UI pages and components |
| [Workflows](./WORKFLOWS.md) | User and technical flows |
| [API Spec](./API_SPEC.md) | REST API documentation |
| [Smart Contracts](./SMART_CONTRACT_ARCHITECTURE.md) | On-chain program architecture |

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        GRAVEYARD                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐  │
│  │   Web App   │────▶│   Backend   │────▶│   Solana    │  │
│  │  (Next.js)  │     │  (Node.js)  │     │  Programs   │  │
│  └─────────────┘     └─────────────┘     └─────────────┘  │
│         │                   │                   │           │
│         │                   ▼                   │           │
│         │           ┌─────────────┐            │           │
│         │           │ PostgreSQL  │            │           │
│         │           │  +  Redis   │            │           │
│         │           └─────────────┘            │           │
│         │                                       │           │
│         └───────────────────────────────────────┘           │
│                     Frontend + Indexing                     │
└─────────────────────────────────────────────────────────────┘
```

## Smart Contracts

| Contract | Description |
|----------|-------------|
| `graveyard-core` | Main protocol logic |
| `graveyard-vault` | NFT custody |
| `grave-token` | GRAVE SPL token |
| `resurrection-token` | RES SPL token |

## Features

- **Collection Opt-In**: Creators can opt their collection into Graveyard
- **NFT Burial**: Holders can bury NFTs, removing them from circulation
- **Supply Crunch**: Automatic trigger when threshold reached
- **Resurrection Rights**: Priority mint access for buried holders
- **Dashboard**: Real-time analytics and portfolio tracking
- **Wallet Integration**: Phantom, Solflare, Backpack support

## Hackathon Submission Requirements Met

- ✅ Built on Solana
- ✅ Working demo/prototype possible
- ✅ Video walkthrough (max 3 min)
- ✅ GitHub repo with source code
- ✅ Team size: 1-5 members

## Tracks

This project qualifies for multiple hackathon tracks:

- **NFTs**: $2,500 from DRiP - NFT infrastructure
- **Gaming**: $5,000 from MagicBlock - (if gaming NFTs)
- **Art**: $5,000 from Exchange Art - (if art NFTs)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) for details.

## Disclaimer

This software is provided "as is" without warranty of any kind. Use at your own risk. Always do your own research before participating in any protocol.

---

**Built with ☠️ for the graveyard**
