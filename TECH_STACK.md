# GRAVEYARD - Technical Stack Specification

## 1. Overview

This document defines the complete technology stack for building GRAVEYARD—the NFT Supply-Coupling Protocol on Solana.

---

## 2. Blockchain Layer

### Smart Contracts (Solana/Anchor)

```
Language: Rust 1.75+
Framework: Anchor 0.30+
```

#### Core Contracts

| Contract | Purpose | File |
|----------|---------|------|
| `graveyard-core` | Main protocol logic | programs/graveyard-core/ |
| `graveyard-vault` | NFT custody | programs/graveyard-vault/ |
| `grave-token` | GRAVE SPL Token | programs/grave-token/ |
| `resurrection-token` | RES SPL Token | programs/resurrection-token/ |

#### Dependencies

```toml
[dependencies]
anchor-lang = "0.30.0"
spl-token = "3.5.0"
mpl-token-metadata = "2.0"
solana-program = "1.18"
borsh = "0.10"
sha256 = "1.7"
```

#### Deployment

```
Network: Solana Mainnet (Phase 2)
Devnet: For testing
Program ID: TBD
```

---

## 3. Backend Layer

### Indexer Service

```
Language: TypeScript / Node.js
Runtime: Node.js 20 LTS
```

#### Architecture

```
┌─────────────────────────────────────────────┐
│              Indexer Service                 │
├─────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐           │
│  │ RPC Listener│  │  Webhook    │           │
│  │ (Helius)    │  │  Handler    │           │
│  └─────────────┘  └─────────────┘           │
│         │               │                    │
│         └───────┬───────┘                    │
│                 ▼                            │
│  ┌─────────────────────────────────┐        │
│  │     Event Processor             │        │
│  │  (Parses transactions, indexes) │        │
│  └─────────────────────────────────┘        │
│                 │                            │
│                 ▼                            │
│  ┌─────────────────────────────────┐        │
│  │     PostgreSQL Database         │        │
│  └─────────────────────────────────┘        │
└─────────────────────────────────────────────┘
```

#### Dependencies

```json
{
  "dependencies": {
    "@solana/web3.js": "^1.90.0",
    "@solana/spl-token": "^3.5.0",
    "@helius-labs/g rpc-api": "^1.0.0",
    "@solana/actions": "^1.0.0",
    "pg": "^8.11.0",
    "redis": "^5.0.0",
    "zod": "^3.22.0"
  }
}
```

### API Server

```
Language: TypeScript / Node.js
Framework: Fastify
```

#### Dependencies

```json
{
  "dependencies": {
    "fastify": "^4.25.0",
    "@fastify/cors": "^8.5.0",
    "@fastify/redis": "^6.1.0",
    "zod": "^3.22.0",
    "swr": "^2.2.0"
  }
}
```

#### Endpoints

```
GET  /api/v1/collections          - List all collections
GET  /api/v1/collections/:addr   - Collection details
GET  /api/v1/collections/:addr/burials - Burial history
GET  /api/v1/stats               - Protocol statistics
GET  /api/v1/user/:addr/portfolio - User portfolio
POST /api/v1/webhooks/solana    - Webhook for new blocks
```

---

## 4. Frontend Layer

### Web Application

```
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS
State: Zustand + React Query
```

#### Dependencies

```json
{
  "dependencies": {
    "next": "14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@solana/wallet-adapter-react": "^2.1.0",
    "@solana/wallet-adapter-phantom": "^2.1.0",
    "@solana/wallet-adapter-solflare": "^2.1.0",
    "@solana/spl-token": "^3.5.0",
    "@solana/web3.js": "^1.90.0",
    "@tanstack/react-query": "^5.17.0",
    "zustand": "^4.5.0",
    "recharts": "^2.10.0",
    "framer-motion": "^11.0.0",
    "date-fns": "^3.2.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.0",
    "eslint": "^8.56.0",
    "prettier": "^3.2.0"
  }
}
```

#### Build & Dev Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Lint
npm run lint

# Type check
npm run typecheck
```

---

## 5. Infrastructure

### Hosting

| Service | Purpose | Tier |
|---------|---------|------|
| Vercel | Frontend hosting | Pro |
| Railway | Backend services | Pro |
| Supabase | PostgreSQL database | Pro |
| Redis | Caching layer | Pro |

### RPC & Data

| Service | Purpose | Tier |
|---------|---------|------|
| Helius | Primary RPC | Free tier + paid |
| Alchemy | Backup RPC | Free tier |
| QuickNode | Backup RPC | Paid |
| Magic Eden API | Floor prices | Free tier |
| Tensor API | Trading data | Free tier |

### Monitoring

| Service | Purpose |
|---------|---------|
| Sentry | Error tracking |
| Datadog | APM |
| PagerDuty | Alerting |

### Security

| Service | Purpose |
|---------|---------|
| GitHub Secrets | API keys |
| Dependabot | Dependency updates |
| CodeQL | Security scanning |

---

## 6. Data Models

### PostgreSQL Schema

```sql
-- Collections table
CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address VARCHAR(44) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  symbol VARCHAR(20),
  creator_address VARCHAR(44) NOT NULL,
  threshold_bps INTEGER DEFAULT 2000,
  burn_ratio_bps INTEGER DEFAULT 5000,
  resurrection_fee_bps INTEGER DEFAULT 1000,
  duration_days INTEGER DEFAULT 30,
  total_supply INTEGER NOT NULL,
  burial_count INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Burials table
CREATE TABLE burials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_address VARCHAR(44) REFERENCES collections(address),
  nft_mint VARCHAR(44) NOT NULL,
  holder_address VARCHAR(44) NOT NULL,
  grave_token_mint VARCHAR(44) NOT NULL,
  burial_price_sol DECIMAL(20, 9),
  tx_hash VARCHAR(88) NOT NULL,
  status VARCHAR(20) DEFAULT 'buried',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Supply crunch events
CREATE TABLE supply_crunches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_address VARCHAR(44) REFERENCES collections(address),
  threshold_triggered INTEGER NOT NULL,
  nfts_burned INTEGER NOT NULL,
  nfts_remaining INTEGER NOT NULL,
  resurrection_mints_issued INTEGER NOT NULL,
  tx_hash VARCHAR(88) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Resurrection rights
CREATE TABLE resurrection_rights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_address VARCHAR(44) REFERENCES collections(address),
  holder_address VARCHAR(44) NOT NULL,
  res_token_mint VARCHAR(44) NOT NULL,
  max_mints INTEGER NOT NULL,
  mints_used INTEGER DEFAULT 0,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User portfolios (cached)
CREATE TABLE user_portfolios (
  address VARCHAR(44) PRIMARY KEY,
  burials_count INTEGER DEFAULT 0,
  grave_balance DECIMAL(20, 8) DEFAULT 0,
  total_value_sol DECIMAL(20, 9) DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Redis Schema

```
Key: collection:{address}:stats
Value: JSON { burial_count, threshold_progress, floor_price }

Key: user:{address}:portfolio  
Value: JSON { burials[], grave_balance, res_tokens[] }

Key: global:leaderboard
Value: Sorted Set of collection addresses by burial %
```

---

## 7. Environment Variables

### Frontend (.env.local)

```bash
NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_PROGRAM_ID=YourProgramId
NEXT_PUBLIC_GRAVE_TOKEN_MINT=YourGraveTokenMint
NEXT_PUBLIC_RES_TOKEN_MINT=YourResTokenMint
NEXT_PUBLIC_HELIUS_API_KEY=your-helius-key
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (.env)

```bash
# Database
DATABASE_URL=postgresql://user:pass@host:5432/graveyard

# Redis
REDIS_URL=redis://host:6379

# Solana
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_RPC_URL_BACKUP=https://backup.rpc.com
HELIUS_API_KEY=your-helius-key

# API Keys
MAGIC_EDEN_API_KEY=your-me-key
TENSOR_API_KEY=your-tensor-key

# Security
JWT_SECRET=your-jwt-secret
ADMIN_WALLET=your-admin-address
```

---

## 8. File Structure

```
graveyard/
├── programs/
│   ├── graveyard-core/          # Main protocol program
│   │   ├── src/
│   │   │   ├── lib.rs
│   │   │   ├── instructions/
│   │   │   │   ├── mod.rs
│   │   │   │   ├── opt_in.rs
│   │   │   │   ├── bury.rs
│   │   │   │   ├── unbury.rs
│   │   │   │   └── trigger.rs
│   │   │   └── state/
│   │   │       ├── mod.rs
│   │   │       ├── collection.rs
│   │   │       └── burial.rs
│   │   ├── Cargo.toml
│   │   └── tests/
│   ├── graveyard-vault/         # NFT custody program
│   ├── grave-token/             # GRAVE SPL token
│   └── resurrection-token/      # RES SPL token
│
├── web/                         # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── collections/
│   │   │   ├── portfolio/
│   │   │   └── api/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── wallet/
│   │   │   ├── collection/
│   │   │   └── burial/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── stores/
│   │   └── types/
│   ├── public/
│   ├── tailwind.config.ts
│   ├── next.config.js
│   └── package.json
│
├── backend/                     # Node.js services
│   ├── src/
│   │   ├── indexer/
│   │   ├── api/
│   │   ├── workers/
│   │   └── utils/
│   ├── package.json
│   └── tsconfig.json
│
├── specs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── WORKFLOWS.md
│   └── SECURITY.md
│
├── scripts/
│   ├── deploy.sh
│   ├── migrate.ts
│   └── seed.ts
│
├── tests/
│   ├── programs/
│   └── integration/
│
├── Cargo.toml
├── Anchor.toml
├── package.json
└── README.md
```

---

## 9. Development Workflow

### Local Setup

```bash
# 1. Install dependencies
npm install
cargo install anchor

# 2. Start local validator
solana-test-validator

# 3. Build programs
anchor build

# 4. Run tests
anchor test

# 5. Start frontend
cd web && npm run dev

# 6. Start backend
cd backend && npm run dev
```

### Deployment Pipeline

```
Git Push → GitHub Actions → Build → Test → Deploy to Staging → Manual Review → Deploy to Production
```

---

## 10. Tech Stack Summary

| Layer | Technology | Justification |
|-------|------------|---------------|
| Blockchain | Solana + Anchor | Low fees, fast finality, NFT-native |
| Contracts | Rust + Anchor | Memory safety, formal verification possible |
| Frontend | Next.js + Tailwind | SEO, developer experience, fast iteration |
| State | Zustand + React Query | Lightweight, Solana-wallet compatible |
| Backend | Node.js + Fastify | TypeScript throughout, high performance |
| Database | PostgreSQL | Relational data, complex queries |
| Cache | Redis | Real-time stats, pub/sub |
| Indexer | Custom (Helius) | Full control over indexing logic |
| Hosting | Vercel + Railway | Zero-config deploy, auto-scaling |

---

## Document Control

| Version | Date | Author |
|---------|------|--------|
| 1.0 | Feb 2026 | AI |
