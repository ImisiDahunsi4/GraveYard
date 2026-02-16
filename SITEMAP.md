# GRAVEYARD - Sitemap & UI Specification

## 1. Sitemap Overview

```
GRAVEYARD
├── Landing Page (Home)
│   ├── Hero Section
│   ├── How It Works
│   ├── Featured Collections
│   ├── Stats Ticker
│   ├── CTA Section
│   └── Footer
│
├── Collections Browser
│   ├── Filter Sidebar
│   │   ├── Category Filter
│   │   ├── Status Filter
│   │   ├── Burial % Range
│   │   └── Sort Options
│   ├── Collection Grid
│   │   └── Collection Card
│   │       ├── Thumbnail
│   │       ├── Name & Symbol
│   │       ├── Floor Price
│   │       ├── Burial Progress Bar
│   │       └── Quick Actions
│   └── Pagination
│
├── Collection Detail Page
│   ├── Collection Header
│   │   ├── Banner Image
│   │   ├── Logo
│   │   ├── Name & Description
│   │   ├── Creator Address
│   │   └── Social Links
│   │
│   ├── Stats Overview
│   │   ├── Total Supply
│   │   ├── Buried Count
│   │   ├── Threshold Progress (Circular)
│   │   ├── Floor Price
│   │   └── Time Remaining
│   │
│   ├── Burial Vault Section
│   │   ├── Vault Visual (NFT grid)
│   │   ├── Buried NFTs List
│   │   └── Recent Burials Timeline
│   │
│   ├── Supply Crunch Events
│   │   ├── Past Events Timeline
│   │   └── Active Status
│   │
│   ├── Actions Panel (Sidebar)
│   │   ├── Bury NFT Button
│   │   ├── Select NFT Modal
│   │   ├── Unbury Button
│   │   └── View Rights Button
│   │
│   └── Holder Analytics
│       ├── Holder Distribution
│       ├── Burial History Chart
│       └── P&L Calculator
│
├── Portfolio Dashboard
│   ├── Portfolio Summary
│   │   ├── Total NFTs
│   │   ├── Buried NFTs
│   │   ├── GRAVE Balance
│   │   ├── Resurrection Rights
│   │   └── Total Value
│   │
│   ├── My Burials Section
│   │   ├── Buried NFTs Grid
│   │   └── Unbury Actions
│   │
│   ├── Active Rights Section
│   │   ├── Available Mints
│   │   └── Claim Buttons
│   │
│   ├── Transaction History
│   │   ├── Filter by Type
│   │   └── Export Button
│   │
│   └── P&L Analysis
│       ├── Profit/Loss Chart
│       └── Tax Report Export
│
├── Leaderboard Page
│   ├── Rankings Table
│   │   ├── Rank
│   │   ├── Collection
│   │   ├── Burial %
│   │   ├── Floor Change
│   │   └── Trend
│   │
│   └── Filters & Time Range
│
├── Documentation Page
│   ├── Getting Started Guide
│   ├── How It Works
│   ├── For Collectors
│   ├── For Creators
│   ├── API Reference
│   └── FAQ
│
├── Create/Opt-In Page (For Creators)
│   ├── Collection Verification
│   │   ├── Input Collection Address
│   │   └── Verify Ownership
│   │
│   ├── Parameter Configuration
│   │   ├── Threshold Slider
│   │   ├── Burn Ratio Slider
│   │   ├── Duration Selector
│   │   └── Fee Configuration
│   │
│   ├── Preview & Confirm
│   │   ├── Summary Card
│   │   └── Terms Acceptance
│   │
│   └── Success State
│
└── Connect Wallet Modal
    ├── Wallet Options
    │   ├── Phantom
    │   ├── Solflare
    │   └── Backpack
    │
    └── Connection Status
```

---

## 2. Page Specifications

### 2.1 Landing Page (Home)

**Route**: `/`

**Sections**:

| Section | Components | Purpose |
|---------|-----------|---------|
| Hero | Headline, Subheadline, CTA Buttons, Animation | First impression, clear value prop |
| How It Works | 3-Step Process Cards | Explain mechanism |
| Featured Collections | Carousel of 6 collections | Social proof |
| Stats Ticker | Live protocol stats | Credibility |
| Footer | Links, Socials, Legal | Navigation |

**Responsive Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

### 2.2 Collections Browser

**Route**: `/collections`

**Components**:

| Component | Description |
|-----------|-------------|
| Search Bar | Search by name, address, symbol |
| Filter Sidebar | Category, Status, Burial %, Sort |
| Collection Grid | Responsive grid of collection cards |
| Pagination | Infinite scroll or numbered pages |

**Filter Options**:
- Category: Art, Gaming, PFP, Utility, Other
- Status: Active, Triggered, Expired
- Burial %: 0-10%, 10-25%, 25-50%, 50%+
- Sort: Newest, Most Buried, Floor Price, Trending

---

### 2.3 Collection Detail Page

**Route**: `/collections/[address]`

**Layout**:

```
┌────────────────────────────────────────────────────────────┐
│                    Collection Header                        │
│  [Logo] Collection Name                    [Social Links]   │
│  by creator_address                          [Verified]     │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐    ┌─────────────────────────────┐ │
│  │   STATS PANEL    │    │      ACTIONS PANEL           │ │
│  │                  │    │                              │ │
│  │ Supply: 10,000   │    │  [BURY NFT]                 │ │
│  │ Buried: 2,500    │    │                              │ │
│  │                  │    │  Select from your wallet:    │ │
│  │ ═══════════○     │    │  [NFT 1] [NFT 2] [NFT 3]    │ │
│  │    25%           │    │                              │ │
│  │                  │    │  [UNBURY] (if buried)       │ │
│  │ Floor: 12.5 SOL  │    │                              │ │
│  │                  │    │  [VIEW RIGHTS]               │ │
│  │ Expires: 15d     │    │                              │ │
│  └──────────────────┘    └─────────────────────────────┘ │
│                                                              │
├────────────────────────────────────────────────────────────┤
│                    Buried NFTs Vault                        │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐              │
│  │NFT1│ │NFT2│ │NFT3│ │NFT4│ │NFT5│ │... │   [Load More]│
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘              │
├────────────────────────────────────────────────────────────┤
│                    Supply Crunch Timeline                   │
│  ● March 1: 25% threshold reached - 1,250 NFTs burned      │
│  ○ February 15: 15% buried                                │
│  ○ February 1: Opt-in complete                            │
└────────────────────────────────────────────────────────────┘
```

---

### 2.4 Portfolio Dashboard

**Route**: `/portfolio`

**Sections**:

| Section | Description |
|---------|-------------|
| Summary Cards | Quick stats overview |
| My Burials | Grid of user's buried NFTs |
| Resurrection Rights | Available mints to claim |
| Transaction History | All burial/unburial events |
| P&L | Profit/loss analysis |

---

### 2.5 Create/Opt-In Page

**Route**: `/create`

**Multi-step Form**:

| Step | Title | Fields |
|------|-------|--------|
| 1 | Verify | Collection address, Verify button |
| 2 | Configure | Threshold %, Burn ratio, Duration, Fees |
| 3 | Preview | Summary of all parameters |
| 4 | Confirm | Sign transaction, Processing |
| 5 | Success | Share links, Dashboard link |

---

## 3. Modal Specifications

### 3.1 Connect Wallet Modal

**Trigger**: Click "Connect Wallet" button

**Content**:
```
┌─────────────────────────────┐
│  Connect Wallet              │
│                              │
│  [🦊 Phantom]               │
│  [🌟 Solflare]             │
│  [🎒 Backpack]             │
│                              │
│  [x]                        │
└─────────────────────────────┘
```

**States**: Idle, Connecting, Error

---

### 3.2 Bury NFT Modal

**Trigger**: Click "Bury" button

**Content**:
```
┌─────────────────────────────────────────────┐
│  Bury NFT                                    │
│                                              │
│  Selected: [NFT Preview]                     │
│                                              │
│  ┌─────────────────────────────────────┐   │
│  │ NFT Grid (from wallet)               │   │
│  │ [□] [□] [□] [□] [□] [□]            │   │
│  └─────────────────────────────────────┘   │
│                                              │
│  Fee: 1% (0.125 SOL)                        │
│  You'll receive: 1 GRAVE token              │
│                                              │
│  [Cancel]              [Bury - 12.5 SOL]    │
│                                              │
│  ⚠️ Warning: This action cannot be undone   │
│     during the collection's active period.   │
└─────────────────────────────────────────────┘
```

---

### 3.3 Unbury Modal

**Trigger**: Click "Unbury" on buried NFT

**Content**:
```
┌─────────────────────────────────────────────┐
│  Unbury NFT                                  │
│                                              │
│  NFT: [Preview]                              │
│  Buried: 15 days ago                        │
│  Burial Price: 10 SOL                        │
│  Current Floor: 8 SOL                        │
│                                              │
│  [Cancel]              [Unbury]             │
│                                              │
│  ℹ️ You will receive your NFT back.         │
│     GRAVE token will be burned.             │
└─────────────────────────────────────────────┘
```

---

### 3.4 Supply Crunch Triggered Modal

**Trigger**: Automatic when threshold reached

**Content**:
```
┌─────────────────────────────────────────────┐
│  🎉 SUPPLY CRUNCH TRIGGERED!                │
│                                              │
│  Collection: DeGens                            │
│  Threshold: 30% reached (3,000/10,000)      │
│                                              │
│  ──────────────────────────────────────     │
│                                              │
│  🔥 BURNED: 1,500 NFTs                       │
│  ✨ REMAINING: 1,500 buried                  │
│  🎁 RIGHTS: 1,500 Resurrection Tokens        │
│                                              │
│  Your rights: 5 Resurrection Mints          │
│  Available until: March 15, 2026             │
│                                              │
│  [View in Wallet]  [Claim Mint]             │
└─────────────────────────────────────────────┘
```

---

### 3.5 Transaction Submitted Modal

**Trigger**: After wallet approval

**Content**:
```
┌─────────────────────────────────────────────┐
│  ⏳ Transaction Submitted                   │
│                                              │
│  Type: Bury NFT                             │
│  Tx: 0x1234...5678                          │
│                                              │
│  [View on Solscan]                          │
│                                              │
│  Waiting for confirmation...                │
│  ████████░░ 80%                             │
└─────────────────────────────────────────────┘
```

---

### 3.6 Error Modal

**Trigger**: On any error state

**Content**:
```
┌─────────────────────────────────────────────┐
│  ❌ Error                                    │
│                                              │
│  [Error Icon]                               │
│                                              │
│  Transaction failed                         │
│  Reason: Insufficient balance               │
│                                              │
│  [Try Again]          [Close]              │
└─────────────────────────────────────────────┘
```

---

## 4. Component Library

### 4.1 Core Components

| Component | Variants | States |
|-----------|----------|--------|
| Button | Primary, Secondary, Ghost, Danger | Default, Hover, Active, Disabled, Loading |
| Input | Text, Number, Address | Default, Focus, Error, Disabled |
| Card | Default, Highlighted, Interactive | Default, Hover, Selected |
| Modal | Centered, Sidebar, Fullscreen | Open, Closing |
| Badge | Success, Warning, Error, Info | - |
| Progress | Linear, Circular | - |
| Tooltip | Top, Bottom, Left, Right | - |
| Toast | Success, Error, Warning, Info | Auto-dismiss |
| Skeleton | Text, Card, Image | - |

### 4.2 NFT Components

| Component | Description |
|-----------|-------------|
| NFTCard | Displays NFT image, name, attributes |
| NFTGrid | Responsive grid of NFT cards |
| NFTSelect | Multi-select grid for burial |
| NFTPreview | Large preview with details |

### 4.3 Chart Components

| Component | Purpose |
|-----------|---------|
| FloorChart | Line chart of floor price over time |
| BurialProgress | Progress bar toward threshold |
| HolderDistribution | Pie chart of holder segments |
| Timeline | Vertical event timeline |

---

## 5. Responsive Breakpoints

### Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
}
```

### Mobile Navigation

```
Mobile: Hamburger menu → Full-screen nav drawer
Tablet: Condensed nav with icons
Desktop: Full nav with labels
```

---

## 6. Animation Specifications

### Page Transitions
- Fade in: 200ms ease-out
- Slide up: 300ms ease-out

### Component Animations
- Button hover: scale(1.02), 150ms
- Card hover: translateY(-4px), shadow increase, 200ms
- Modal: fade + scale from 0.95, 200ms
- Progress bar: width transition, 500ms ease-out

### Loading States
- Skeleton: shimmer animation, 1.5s infinite
- Spinner: rotate 360deg, 1s linear infinite

---

## 7. Accessibility

| Requirement | Implementation |
|-------------|----------------|
| Color contrast | WCAG AA minimum (4.5:1) |
| Keyboard nav | All interactive elements focusable |
| Screen readers | ARIA labels on all components |
| Focus states | Visible focus rings |

---

## Document Control

| Version | Date | Author |
|---------|------|--------|
| 1.0 | Feb 2026 | AI |
