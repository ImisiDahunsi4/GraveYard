'use client';

import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { ConnectButton } from '@/components/wallet/ConnectButton';

const FEATURED_COLLECTIONS = [
  {
    name: 'DeGens',
    symbol: 'DEGEN',
    burialPercent: 45,
    floorPrice: 12.5,
    trend: '+20.5%',
  },
  {
    name: 'Solana Monkey Business',
    symbol: 'SMB',
    burialPercent: 32,
    floorPrice: 45.2,
    trend: '+8.2%',
  },
  {
    name: 'Aurory',
    symbol: 'AURY',
    burialPercent: 28,
    floorPrice: 8.9,
    trend: '-5.1%',
  },
];

export default function HomePage() {
  const { connected } = useWallet();

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-full mb-8 skull-pulse">
            <svg className="w-12 h-12 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C7.58 2 4 5.58 4 10c0 2.03.76 3.87 2 5.28V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-1.72c1.24-1.41 2-3.25 2-5.28 0-4.42-3.58-8-8-8zm-2 15H8v-1h2v-2c0-.55.45-1 1-1s1 .45 1 1v2h2v1zm4-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
            </svg>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Resurrect</span> NFT Floors
          </h1>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            The graveyard is where dead projects come back to life. Bury your NFTs to remove supply, 
            trigger supply crunch events, and resurrect the floor.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {connected ? (
              <Link 
                href="/collections"
                className="px-8 py-4 bg-primary hover:bg-primary-hover text-white text-lg font-semibold rounded-xl transition-all btn-glow"
              >
                Explore Collections
              </Link>
            ) : (
              <ConnectButton />
            )}
            <Link 
              href="/create"
              className="px-8 py-4 bg-surface border border-border hover:border-primary text-white text-lg font-semibold rounded-xl transition-colors"
            >
              Add Collection
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold gradient-text">$75K+</div>
              <div className="text-text-muted text-sm mt-1">Total Prizes</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">12</div>
              <div className="text-text-muted text-sm mt-1">Tracks</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">∞</div>
              <div className="text-text-muted text-sm mt-1">Possibilities</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            How It <span className="gradient-text">Works</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative p-8 bg-background border border-border rounded-2xl card-hover">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">Bury Your NFT</h3>
              <p className="text-text-secondary">
                Opt your NFT into the graveyard. It gets removed from circulation, and you receive 
                GRAVE tokens representing your buried position.
              </p>
            </div>

            <div className="relative p-8 bg-background border border-border rounded-2xl card-hover">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">Supply Shrinks</h3>
              <p className="text-text-secondary">
                As more holders bury their NFTs, the tradable supply decreases. This creates 
                upward pressure on the floor price.
              </p>
            </div>

            <div className="relative p-8 bg-background border border-border rounded-2xl card-hover">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-success rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-4">Supply Crunch</h3>
              <p className="text-text-secondary">
                When the threshold is reached, a supply crunch triggers. Portion of buried NFTs 
                are burned, and remaining holders get resurrection rights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Featured <span className="gradient-text">Collections</span>
            </h2>
            <Link 
              href="/collections" 
              className="text-primary hover:text-primary-hover transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED_COLLECTIONS.map((collection) => (
              <Link 
                key={collection.symbol}
                href={`/collections/${collection.symbol}`}
                className="p-6 bg-surface border border-border rounded-2xl card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold">{collection.name}</span>
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-mono rounded">
                    {collection.symbol}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-text-muted">Buried</span>
                      <span className="font-medium">{collection.burialPercent}%</span>
                    </div>
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        style={{ width: `${collection.burialPercent}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-text-secondary">Floor: {collection.floorPrice} SOL</span>
                    <span className={collection.trend.startsWith('+') ? 'text-success' : 'text-accent'}>
                      {collection.trend}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Resurrect the Graveyard?
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            Join the revolution. Build the future of NFT supply management.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="https://github.com/graveyard-protocol"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary hover:bg-primary-hover text-white text-lg font-semibold rounded-xl transition-all btn-glow"
            >
              View on GitHub
            </Link>
            <a 
              href="https://discord.gg/graveyard"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-surface border border-border hover:border-primary text-white text-lg font-semibold rounded-xl transition-colors"
            >
              Join Discord
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
