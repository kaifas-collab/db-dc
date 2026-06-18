// Type definitions for the FindFace Recognition System
export interface ServerConfig {
  name: string;
  baseURL: string;
  token: string;
  location: string;
}

export interface AppConfig {
  refreshIntervalSeconds: number;
  servers: ServerConfig[];
  apiEndpoints: {
    cards: string;
    faces: string;
    watchlists: string;
  };
  cacheSettings: {
    maxAgeMinutes: number;
    enableLocalStorage: boolean;
    enableMemoryCache: boolean;
  };
}

// API Response Types (FRS API format)
export interface CardResponse {
  id: number;
  name: string;
  watch_lists?: number[];
  created_date?: string;
  modified_date?: string;
  active?: boolean;
  filled?: boolean;
  comment?: string;
  meta?: Record<string, any>;
}

export interface FaceResponse {
  id?: number;
  card?: number;
  thumbnail?: string;
  source_photo?: string;
  created_date?: string;
  modified_date?: string;
}

export interface WatchlistResponse {
  id: string | number;
  name: string;
  description?: string;
  created_at?: string;
}

// Unified Card Data (Final merged format)
export interface UnifiedCardData {
  card_id: string;
  name: string;
  thumbnail_url: string;
  fullframe_url: string;
  watchlist_name: string;
  server_name: string;
  server_url: string; // Server baseURL for unique identification
  server_location: string;
  last_updated: string;
  
  // Optional fields from FRS API
  photo?: string;
  confidence?: number;
  lists?: number[];
  active?: boolean;
  watches?: any[];
  created_date?: string;
  acknowledged?: boolean;
  on_lists?: any[];
  galleries?: any[];
}

// Sync Status
export interface SyncStatus {
  lastSync: Date | null;
  nextSync: Date | null;
  isRefreshing: boolean;
  totalCards: number;
  successfulServers: number;
  failedServers: string[];
  refreshInterval: number; // in seconds
}

// Cache Entry
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

// Server Status
export interface ServerStatus {
  name: string;
  isOnline: boolean;
  lastChecked: Date;
  cardsCount?: number;
  error?: string;
}
