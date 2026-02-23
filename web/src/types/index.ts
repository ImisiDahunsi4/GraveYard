export interface Collection {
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
  floor_7d_change?: number;
  volume_24h?: number;
  status: 'active' | 'triggered' | 'expired';
  created_at: string;
  triggered_at?: string;
}

export interface Burial {
  id: string;
  collection_address: string;
  nft_mint: string;
  owner: string;
  grave_amount: number;
  burial_price: number;
  buried_at: string;
  active: boolean;
}

export interface SupplyCrunch {
  id: string;
  collection_address: string;
  threshold_reached: number;
  nfts_burned: number;
  nfts_remaining: number;
  res_tokens_issued: number;
  tx_hash: string;
  created_at: string;
}

export interface UserPortfolio {
  wallet_address: string;
  summary: {
    total_nfts: number;
    buried_count: number;
    grave_balance: number;
    res_balance: number;
    total_value_sol: number;
  };
  burials: Burial[];
  resurrection_rights: {
    collection_address: string;
    collection_name: string;
    mints_available: number;
    expires_at: string;
  }[];
}

export interface Stats {
  total_collections: number;
  active_collections: number;
  triggered_collections: number;
  total_nfts_buried: number;
  total_nfts_burned: number;
  total_value_locked: number;
  total_volume_24h: number;
  leaderboard: {
    rank: number;
    address: string;
    name: string;
    burial_percent: number;
    floor_7d_change: number;
  }[];
}
