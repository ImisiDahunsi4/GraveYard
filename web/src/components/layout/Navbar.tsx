'use client';

import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { ConnectButton } from '@/components/wallet/ConnectButton';

export function Navbar() {
  const { connected } = useWallet();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center skull-pulse">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C7.58 2 4 5.58 4 10c0 2.03.76 3.87 2 5.28V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-1.72c1.24-1.41 2-3.25 2-5.28 0-4.42-3.58-8-8-8zm-2 15H8v-1h2v-2c0-.55.45-1 1-1s1 .45 1 1v2h2v1zm4-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
              </svg>
            </div>
            <span className="text-xl font-bold gradient-text">GRAVEYARD</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/collections" className="text-text-secondary hover:text-white transition-colors">
              Collections
            </Link>
            <Link href="/leaderboard" className="text-text-secondary hover:text-white transition-colors">
              Leaderboard
            </Link>
            <Link href="/create" className="text-text-secondary hover:text-white transition-colors">
              Add Collection
            </Link>
            <Link href="/docs" className="text-text-secondary hover:text-white transition-colors">
              Docs
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {connected && (
              <Link 
                href="/portfolio" 
                className="px-4 py-2 text-sm text-text-secondary hover:text-white transition-colors"
              >
                Portfolio
              </Link>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
