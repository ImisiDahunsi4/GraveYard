# GRAVEYARD - API Specification

## Table of Contents
1. [Overview](#1-overview)
2. [Authentication](#2-authentication)
3. [REST Endpoints](#3-rest-endpoints)
4. [WebSocket](#4-websocket)
5. [Data Models](#5-data-models)
6. [Error Handling](#6-error-handling)
7. [Rate Limiting](#7-rate-limiting)

---

## 1. Overview

### 1.1 Base URL

```
Production: https://api.graveyard.pro/v1
Staging: https://api.staging.graveyard.pro/v1
Development: http://localhost:3001/v1
```

### 1.2 Content Type

All requests and responses use JSON:

```
Content-Type: application/json
```

### 1.3 API Versioning

The API uses URL versioning. The current version is `v1`.

---

## 2. Authentication

### 2.1 Public Endpoints

Most endpoints are public and require no authentication:

- `GET /collections`
- `GET /collections/:address`
- `GET /stats`
- `GET /leaderboard`

### 2.2 Private Endpoints

Endpoints requiring user action need wallet signature:

| Endpoint | Auth Method |
|----------|-------------|
| `POST /portfolio/sync` | Wallet signature |
| `POST /collections/opt-in` | Wallet signature |

### 2.3 API Keys (For Partners)

Marketplace integrators can request API keys:

```
Header: X-API-Key: gv_live_xxxxxxxxxxxxx
```

---

## 3. REST Endpoints

### 3.1 Collections

#### List Collections

```
GET /collections
```

**Query Parameters**:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 20 | Items per page (max 100) |
| `sort` | string | "newest" | Sort: newest, burials, floor |
| `status` | string | all | Filter: all, active, triggered |
| `min_burial` | integer | 0 | Minimum burial % |
| `max_burial` | integer | 100 | Maximum burial % |
| `search` | string | - | Search by name/address |

**Response**:

```json
{
  "success": true,
  "data": {
    "collections": [
      {
        "address": "7xKXtg...",
        "name": "DeGens",
        "symbol": "DEGEN",
        "creator": "8xKXtg...",
        "total_supply": 10000,
        "burial_count": 2500,
        "burial_percent": 25,
        "threshold": 30,
        "floor_price": 12.5,
        "floor_24h_change": -5.2,
        "status": "active",
        "created_at": "2026-02-15T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

#### Get Collection Details

```
GET /collections/:address
```

**Response**:

```json
{
  "success": true,
  "data": {
    "address": "7xKXtg...",
    "name": "DeGens",
    "symbol": "DEGEN",
    "description": "The degens are coming...",
    "image": "https://...",
    "creator": "8xKXtg...",
    "total_supply": 10000,
    "burial_count": 2500,
    "burial_percent": 25,
    "threshold_percent": 30,
    "burn_ratio": 50,
    "threshold_remaining": 500,
    "days_remaining": 15,
    "floor_price": 12.5,
    "floor_24h_change": -5.2,
    "floor_7d_change": -15.3,
    "volume_24h": 150,
    "status": "active",
    "params": {
      "threshold_bps": 3000,
      "burn_ratio_bps": 5000,
      "resurrection_fee_bps": 1000,
      "duration_days": 30
    },
    "stats": {
      "total_burials": 2500,
      "total_unburials": 0,
      "avg_burial_price": 15.2,
      "supply_crunches": 0
    },
    "created_at": "2026-02-15T00:00:00Z",
    "triggered_at": null
  }
}
```

#### Get Collection Burials

```
GET /collections/:address/burials
```

**Query Parameters**:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 50 | Items per page |
| `type` | string | all | Filter: all, recent |

**Response**:

```json
{
  "success": true,
  "data": {
    "burials": [
      {
        "nft_mint": "AbCdEf...",
        "owner": "8xKXtg...",
        "burial_price": 12.5,
        "buried_at": "2026-02-20T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 2500,
      "pages": 50
    }
  }
}
```

---

### 3.2 Stats

#### Global Stats

```
GET /stats
```

**Response**:

```json
{
  "success": true,
  "data": {
    "total_collections": 50,
    "active_collections": 42,
    "triggered_collections": 8,
    "total_nfts_buried": 150000,
    "total_nfts_burned": 25000,
    "total_value_locked": 50000,
    "total_volume_24h": 5000,
    "leaderboard": [
      {
        "rank": 1,
        "address": "7xKXtg...",
        "name": "DeGens",
        "burial_percent": 45,
        "floor_7d_change": 20.5
      }
    ]
  }
}
```

#### Leaderboard

```
GET /leaderboard
```

**Query Parameters**:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `sort` | string | "burial_percent" | Sort by |
| `time_range` | string | "all" | all, 7d, 30d |

**Response**:

```json
{
  "success": true,
  "data": {
    "rankings": [
      {
        "rank": 1,
        "collection": {
          "address": "7xKXtg...",
          "name": "DeGens",
          "symbol": "DEGEN"
        },
        "burial_percent": 45,
        "floor_price": 12.5,
        "floor_7d_change": 20.5,
        "volume_24h": 150
      }
    ]
  }
}
```

---

### 3.3 Portfolio

#### Get User Portfolio

```
GET /portfolio/:wallet_address
```

**Response**:

```json
{
  "success": true,
  "data": {
    "wallet_address": "8xKXtg...",
    "summary": {
      "total_nfts": 50,
      "buried_count": 10,
      "grave_balance": 10,
      "res_balance": 5,
      "total_value_sol": 125.5
    },
    "burials": [
      {
        "collection_address": "7xKXtg...",
        "collection_name": "DeGens",
        "nft_mint": "AbCdEf...",
        "nft_name": "Degen #123",
        "image": "https://...",
        "buried_at": "2026-02-20T10:30:00Z",
        "burial_price": 12.5,
        "current_floor": 12.5,
        "pnl_percent": 0,
        "resurrection_mints_available": 1
      }
    ],
    "resurrection_rights": [
      {
        "collection_address": "7xKXtg...",
        "collection_name": "DeGens",
        "mints_available": 1,
        "expires_at": "2026-03-15T00:00:00Z"
      }
    ]
  }
}
```

#### Sync Portfolio

```
POST /portfolio/sync
```

**Header**: Wallet signature required

**Body**:

```json
{
  "wallet_address": "8xKXtg...",
  "signature": "..."
}
```

**Response**:

```json
{
  "success": true,
  "data": {
    "synced": true,
    "burials_count": 10,
    "resurrection_rights": 5
  }
}
```

---

### 3.4 Supply Crunch Events

#### Get Supply Crunch Events

```
GET /collections/:address/events
```

**Response**:

```json
{
  "success": true,
  "data": {
    "events": [
      {
        "type": "supply_crunch",
        "collection_address": "7xKXtg...",
        "threshold_reached": 3000,
        "nfts_burned": 1500,
        "nfts_remaining": 1500,
        "res_tokens_issued": 1500,
        "created_at": "2026-03-01T00:00:00Z",
        "tx_hash": "..."
      }
    ]
  }
}
```

---

## 4. WebSocket

### 4.1 Connection

```
wss://api.graveyard.pro/ws
```

### 4.2 Subscribe

```json
{
  "type": "subscribe",
  "channel": "collections",
  "filters": {
    "addresses": ["7xKXtg..."]
  }
}
```

### 4.3 Channels

| Channel | Description |
|---------|-------------|
| `collections` | Collection updates |
| `burials` | New burial events |
| `triggers` | Supply crunch triggers |
| `prices` | Floor price updates |

### 4.4 Messages

**Burial Event**:

```json
{
  "type": "burial",
  "data": {
    "collection_address": "7xKXtg...",
    "nft_mint": "AbCdEf...",
    "owner": "8xKXtg...",
    "burial_price": 12.5,
    "burial_count": 2501,
    "threshold_percent": 30,
    "progress": 25.01,
    "timestamp": "2026-02-20T10:30:00Z"
  }
}
```

**Supply Crunch Event**:

```json
{
  "type": "supply_crunch",
  "data": {
    "collection_address": "7xKXtg...",
    "threshold_reached": 3000,
    "nfts_burned": 1500,
    "nfts_remaining": 1500,
    "res_tokens_issued": 1500,
    "timestamp": "2026-03-01T00:00:00Z"
  }
}
```

---

## 5. Data Models

### 5.1 Collection

```typescript
interface Collection {
  address: string;
  name: string;
  symbol: string;
  description?: string;
  image?: string;
  creator: string;
  total_supply: number;
  burial_count: number;
  burial_percent: number;
  threshold_percent: number;
  burn_ratio: number;
  floor_price: number;
  floor_24h_change: number;
  status: 'active' | 'triggered' | 'expired';
  created_at: string;
  triggered_at?: string;
}
```

### 5.2 Burial

```typescript
interface Burial {
  id: string;
  collection_address: string;
  nft_mint: string;
  owner: string;
  grave_amount: number;
  burial_price: number;
  buried_at: string;
  active: boolean;
}
```

### 5.3 Supply Crunch

```typescript
interface SupplyCrunch {
  id: string;
  collection_address: string;
  threshold_reached: number;
  nfts_burned: number;
  nfts_remaining: number;
  res_tokens_issued: number;
  tx_hash: string;
  created_at: string;
}
```

---

## 6. Error Handling

### 6.1 Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Collection not found",
    "details": {}
  }
}
```

### 6.2 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `NOT_FOUND` | 404 | Resource not found |
| `INVALID_PARAMS` | 400 | Invalid parameters |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Access denied |
| `RATE_LIMITED` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal server error |

---

## 7. Rate Limiting

### 7.1 Limits

| Tier | Requests/Minute | Burst |
|------|----------------|-------|
| Public | 60 | 100 |
| Authenticated | 120 | 200 |
| Partner (API Key) | 600 | 1000 |

### 7.2 Headers

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1708000000
```

---

## 8. SDKs

### 8.1 JavaScript/TypeScript

```typescript
import { GraveyardClient } from '@graveyard/sdk';

const client = new GraveyardClient({
  network: 'mainnet',
});

// Get collection
const collection = await client.getCollection('7xKXtg...');

// Get portfolio
const portfolio = await client.getPortfolio('8xKXtg...');

// Subscribe to events
client.subscribe('burials', (event) => {
  console.log('New burial:', event);
});
```

---

## Document Control

| Version | Date | Author |
|---------|------|--------|
| 1.0 | Feb 2026 | AI |
