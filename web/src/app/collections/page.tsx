'use client';

import { useState } from 'react';
import Link from 'next/link';

const MOCK_COLLECTIONS = [
  {
    address: '7xKXtg2LxkJQ3BNj2JJP4JZSXQU4Y1CP9VEG7XK9JqT',
    name: 'DeGens',
    symbol: 'DEGEN',
    totalSupply: 10000,
    burialCount: 4500,
    threshold: 30,
    floorPrice: 12.5,
    floor24hChange: -5.2,
    status: 'active',
  },
  {
    address: '8YKgK3JZSXQU4Y1CP9VEG7XK9JqT2LxkJQ3BNj2',
    name: 'Solana Monkey Business',
    symbol: 'SMB',
    totalSupply: 500,
    burialCount: 160,
    threshold: 25,
    floorPrice: 45.2,
    floor24hChange: 8.2,
    status: 'active',
  },
  {
    address: '9ZKgK3JZSXQU4Y1CP9VEG7XK9JqT2LxkJQ3BNj2',
    name: 'Aurory',
    symbol: 'AURY',
    totalSupply: 10000,
    burialCount: 2800,
    threshold: 35,
    floorPrice: 8.9,
    floor24hChange: -15.1,
    status: 'active',
  },
  {
    address: '1AKgK3JZSXQU4Y1CP9VEG7XK9JqT2LxkJQ3BNj2',
    name: 'Portals',
    symbol: 'PORT',
    totalSupply: 5000,
    burialCount: 1250,
    threshold: 40,
    floorPrice: 3.2,
    floor24hChange: 2.5,
    status: 'triggered',
  },
];

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filteredCollections = MOCK_COLLECTIONS.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              Collections
            </h1>
            <p className="text-text-secondary">
              Explore collections in the graveyard
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 bg-surface border border-border rounded-lg text-white placeholder-text-muted focus:border-primary transition-colors"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-surface border border-border rounded-lg text-white focus:border-primary transition-colors"
            >
              <option value="newest">Newest</option>
              <option value="burials">Most Buried</option>
              <option value="floor">Floor Price</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCollections.map((collection) => {
            const burialPercent = Math.round((collection.burialCount / collection.totalSupply) * 100);
            const isTriggered = collection.status === 'triggered';

            return (
              <Link
                key={collection.address}
                href={`/collections/${collection.address}`}
                className={`p-6 bg-surface border rounded-2xl card-hover ${
                  isTriggered ? 'border-accent/50' : 'border-border'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{collection.name}</h3>
                    <span className="text-text-muted font-mono text-sm">{collection.symbol}</span>
                  </div>
                  {isTriggered && (
                    <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded">
                      TRIGGERED
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-text-muted">Burial Progress</span>
                      <span className="font-medium">
                        {burialPercent}% / {collection.threshold}%
                      </span>
                    </div>
                    <div className="h-3 bg-border rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          burialPercent >= collection.threshold
                            ? 'bg-gradient-to-r from-success to-accent'
                            : 'bg-gradient-to-r from-primary to-accent'
                        }`}
                        style={{ 
                          width: `${Math.min((burialPercent / collection.threshold) * 100, 100)}%` 
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-border">
                    <div>
                      <div className="text-text-muted text-xs">Floor</div>
                      <div className="font-semibold">{collection.floorPrice} SOL</div>
                    </div>
                    <div className="text-right">
                      <div className="text-text-muted text-xs">24h</div>
                      <div className={collection.floor24hChange >= 0 ? 'text-success' : 'text-accent'}>
                        {collection.floor24hChange >= 0 ? '+' : ''}{collection.floor24hChange}%
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between text-sm text-text-muted">
                    <span>Supply: {collection.totalSupply.toLocaleString()}</span>
                    <span>Buried: {collection.burialCount.toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredCollections.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 bg-surface rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">No collections found</h3>
            <p className="text-text-secondary mb-6">
              Be the first to add a collection to the graveyard!
            </p>
            <Link
              href="/create"
              className="inline-block px-6 py-3 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition-colors"
            >
              Add Collection
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
