# Graveyard 🪦

**The NFT Supply-Coupling Protocol**

## Table of Contents
- [Overview](#overview)
- [How It Works](#how-it-works)
- [Project Architecture & Key Links](#project-architecture--key-links)
  - [Smart Contracts (Anchor)](#smart-contracts)
  - [Frontend (Next.js)](#frontend)
  - [Backend & Indexer](#backend--indexer)
  - [Build Targets](#build-targets)
- [Features](#features)
- [Run Locally](#run-locally)

## Overview

> "Death is just a lack of imagination."

Graveyard is a voluntary, game-theoretic supply management protocol built to stop the "race to the bottom" in NFT secondary markets. Today, when demand for an NFT collection drops, holders panic-sell because there’s zero economic coupling between individual assets. Graveyard solves this by introducing a new primitive: the "Burial."

Creators can opt their collections into the Graveyard protocol via our Anchor smart contracts. Once opted-in, individual holders can voluntarily transfer their NFTs to non-custodial PDA Vaults, effectively removing them from the circulating supply. Doing so earns the holder our native yield token (GRAVE). 

The core mechanic is the **"Supply Crunch."** If enough holders bury their NFTs—say, 20% of the collection—the contract triggers a coordinated supply shock. We execute a verifiable on-chain randomizer that permanently burns a subset of the buried NFTs, destroying that supply forever. The "surviving" buried NFTs are granted "Resurrection Rights," which mathematically couples their economic incentives by giving them priority access to future drops or protocol revenue shares.

## How It Works
1. **Creator Opt-in:** The NFT Creator explicitly activates Graveyard for their custom collection.
2. **Holder Burial:** Holders looking for floor price stability take their NFTs out of active circulation and transfer them into the protocol.
3. **Threshold Activated:** A real-time indexer tracks the percentage of the original collection supply currently buried.
4. **The Crunch:** Upon reaching the crunch threshold, a calculated percentage of locked NFTs are permanently burned.

## Project Architecture & Key Links

All of our code is open-source and built from the ground up for this hackathon. Below you can jump directly into our repository to view the specific modules.

**Root Repository:** [Graveyard](https://github.com/ImisiDahunsi4/GraveYard/tree/main)

### Smart Contracts 
Our core logic is built strictly entirely on-chain using the Anchor Framework for Solana:
- **Core Program Folder:** [programs/graveyard-core](https://github.com/ImisiDahunsi4/GraveYard/tree/main/programs/graveyard-core)
- **Program Source Code:** [programs/graveyard-core/src](https://github.com/ImisiDahunsi4/GraveYard/tree/main/programs/graveyard-core/src)

### Frontend
Our high-performance Next.js dApp serves as both the creator dashboard and the holder portfolio manager.
- **Web App Root:** [web](https://github.com/ImisiDahunsi4/GraveYard/tree/main/web)
- **Webpack Client Cache (Dev):** [web/.next/cache/webpack/client-development](https://github.com/ImisiDahunsi4/GraveYard/tree/main/web/.next/cache/webpack/client-development)

### Backend & Indexer
We aggregate and parse on-chain data events using Helius Webhooks piped into a Supabase PostgreSQL instance:
- **Backend Infrastructure:** [backend](https://github.com/ImisiDahunsi4/GraveYard/tree/main/backend)
- **Backend Source Code:** [backend/src](https://github.com/ImisiDahunsi4/GraveYard/tree/main/backend/src)

### Build Targets
For judges looking to verify compilation artifacts for our Solana programs:
- **Target Root:** [target](https://github.com/ImisiDahunsi4/GraveYard/tree/main/target)
- **Release Build:** [target/release](https://github.com/ImisiDahunsi4/GraveYard/tree/main/target/release)
- **SBPF Solana Deps:** [target/sbpf-solana-solana/release/deps](https://github.com/ImisiDahunsi4/GraveYard/tree/main/target/sbpf-solana-solana/release/deps)

## Features
- **Non-Custodial Escrow Vaults**: Lock NFTs within derived PDAs rather than externally operated wallets.
- **Algorithmic Deflation**: Provably fair, mathematically sound permanent supply destruction mechanics.
- **Yield Emissions**: Holders earn SPL tokens linearly based on how long their initial assets have been locked away.
- **Instant Synchronization**: Custom API endpoints responding securely to parsed transaction logs from the network in milliseconds.

## Run Locally

### Requirements
Ensure you have the following installed:
- Rust (latest stable)
- Solana CLI (`v1.18+`)
- Anchor Framwork (`v0.30.1+`)
- Node.js (`v20+`)
- pnpm

### Running the Smart Contracts (Devnet)
```bash
# 1. Install dependencies
yarn install

# 2. Build the Solana Programs
anchor build

# 3. Synchronize keys and deploy to Devnet
anchor deploy --provider.cluster devnet
```

### Running the Frontend
The web app expects you to have your environment variables defined mapping to a live Supabase instance and a Devnet RPC.

```bash
# 1. Navigate to the web package
cd web

# 2. Install dependencies
pnpm install

# 3. Spin up the Next.js web server
pnpm run dev
```
