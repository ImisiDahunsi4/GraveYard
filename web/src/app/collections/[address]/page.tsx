'use client';

import { useState } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { Connection, PublicKey, Transaction, SystemProgram } from '@solana/web3.js';

const MOCK_COLLECTION = {
  address: '7xKXtg2LxkJQ3BNj2JJP4JZSXQU4Y1CP9VEG7XK9JqT',
  name: 'DeGens',
  symbol: 'DEGEN',
  description: 'The degens are coming. Join the revolution.',
  creator: '8xKXtg2LxkJQ3BNj2JJP4JZSXQU4Y1CP9',
  totalSupply: 10000,
  burialCount: 4500,
  threshold: 30,
  burnRatio: 50,
  floorPrice: 12.5,
  floor24hChange: -5.2,
  floor7dChange: -15.3,
  volume24h: 150,
  status: 'active',
  startTime: '2026-02-15T00:00:00Z',
  endTime: '2026-03-15T00:00:00Z',
};

const MOCK_NFTS = [
  { mint: '1', name: 'Degen #1', image: 'https://arweave.net/placeholder1', buried: true },
  { mint: '2', name: 'Degen #2', image: 'https://arweave.net/placeholder2', buried: false },
  { mint: '3', name: 'Degen #3', image: 'https://arweave.net/placeholder3', buried: true },
  { mint: '4', name: 'Degen #4', image: 'https://arweave.net/placeholder4', buried: false },
  { mint: '5', name: 'Degen #5', image: 'https://arweave.net/placeholder5', buried: false },
  { mint: '6', name: 'Degen #6', image: 'https://arweave.net/placeholder6', buried: true },
];

export default function CollectionDetailPage({ params }: { params: { address: string } }) {
  const { connected, publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [selectedNfts, setSelectedNfts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showBuryModal, setShowBuryModal] = useState(false);

  const collection = MOCK_COLLECTION;
  const burialPercent = Math.round((collection.burialCount / collection.totalSupply) * 100);
  const thresholdRemaining = Math.ceil((collection.totalSupply * collection.threshold / 100) - collection.burialCount);

  const handleBury = async () => {
    if (!connected || !publicKey) return;
    
    setIsLoading(true);
    try {
      // In real implementation, this would create the actual transaction
      const transaction = new Transaction();
      // Add actual instructions here
      
      const signature = await sendTransaction(transaction, connection);
      console.log('Transaction sent:', signature);
      
      setShowBuryModal(false);
      setSelectedNfts([]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleNftSelection = (mint: string) => {
    setSelectedNfts((prev) =>
      prev.includes(mint) ? prev.filter((m) => m !== mint) : [...prev, mint]
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl lg:text-4xl font-bold">{collection.name}</h1>
                <span className="px-2 py-1 bg-primary/20 text-primary text-sm font-mono rounded">
                  {collection.symbol}
                </span>
              </div>
              <p className="text-text-secondary mb-4">{collection.description}</p>
              <div className="flex items-center space-x-4 text-sm text-text-muted">
                <span>Creator: {collection.creator.slice(0, 8)}...{collection.creator.slice(-4)}</span>
                <span>•</span>
                <span>Supply: {collection.totalSupply.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {connected && (
                <button
                  onClick={() => setShowBuryModal(true)}
                  className="px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all btn-glow"
                >
                  Bury NFT
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-surface border border-border rounded-xl">
                <div className="text-text-muted text-sm mb-1">Floor Price</div>
                <div className="text-2xl font-bold">{collection.floorPrice} SOL</div>
                <div className={`text-sm ${collection.floor24hChange >= 0 ? 'text-success' : 'text-accent'}`}>
                  {collection.floor24hChange >= 0 ? '+' : ''}{collection.floor24hChange}%
                </div>
              </div>
              <div className="p-4 bg-surface border border-border rounded-xl">
                <div className="text-text-muted text-sm mb-1">Buried</div>
                <div className="text-2xl font-bold">{collection.burialCount.toLocaleString()}</div>
                <div className="text-sm text-text-secondary">{burialPercent}%</div>
              </div>
              <div className="p-4 bg-surface border border-border rounded-xl">
                <div className="text-text-muted text-sm mb-1">Threshold</div>
                <div className="text-2xl font-bold">{collection.threshold}%</div>
                <div className="text-sm text-text-secondary">{thresholdRemaining} to go</div>
              </div>
              <div className="p-4 bg-surface border border-border rounded-xl">
                <div className="text-text-muted text-sm mb-1">Volume 24h</div>
                <div className="text-2xl font-bold">{collection.volume24h} SOL</div>
              </div>
            </div>

            {/* Burial Progress */}
            <div className="p-6 bg-surface border border-border rounded-2xl">
              <h3 className="text-lg font-semibold mb-4">Burial Progress</h3>
              <div className="relative h-6 bg-border rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                  style={{ width: `${Math.min((burialPercent / collection.threshold) * 100, 100)}%` }}
                />
                <div 
                  className="absolute inset-y-0 right-0 bg-border"
                  style={{ left: `${Math.min((burialPercent / collection.threshold) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-text-secondary">
                  {collection.burialCount.toLocaleString()} / {(collection.totalSupply * collection.threshold / 100).toLocaleString()} burials
                </span>
                {burialPercent >= collection.threshold ? (
                  <span className="text-success font-medium">TRIGGER READY!</span>
                ) : (
                  <span className="text-text-muted">
                    {thresholdRemaining} more to trigger
                  </span>
                )}
              </div>
            </div>

            {/* NFT Grid */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Your NFTs</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                {MOCK_NFTS.map((nft) => (
                  <button
                    key={nft.mint}
                    onClick={() => toggleNftSelection(nft.mint)}
                    disabled={nft.buried}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      nft.buried
                        ? 'border-border opacity-50 cursor-not-allowed'
                        : selectedNfts.includes(nft.mint)
                        ? 'border-primary'
                        : 'border-transparent hover:border-primary/50'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                    {selectedNfts.includes(nft.mint) && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                    {nft.buried && (
                      <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                        <span className="text-xs text-text-muted">BURIED</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Collection Info */}
            <div className="p-6 bg-surface border border-border rounded-2xl">
              <h3 className="text-lg font-semibold mb-4">Collection Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-muted">Status</span>
                  <span className={collection.status === 'active' ? 'text-success' : 'text-accent'}>
                    {collection.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Threshold</span>
                  <span>{collection.threshold}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Burn Ratio</span>
                  <span>{collection.burnRatio}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Duration</span>
                  <span>30 days</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            {connected && selectedNfts.length > 0 && (
              <div className="p-6 bg-surface border border-border rounded-2xl">
                <h3 className="text-lg font-semibold mb-4">Selected NFTs</h3>
                <div className="text-2xl font-bold mb-4">{selectedNfts.length} NFT(s)</div>
                <button
                  onClick={() => setShowBuryModal(true)}
                  className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all"
                >
                  Bury {selectedNfts.length} NFT{selectedNfts.length > 1 ? 's' : ''}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bury Modal */}
      {showBuryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowBuryModal(false)} />
          <div className="relative bg-surface border border-border rounded-2xl p-6 max-w-md w-full animate-fade-in">
            <h3 className="text-xl font-bold mb-4">Bury NFT</h3>
            <p className="text-text-secondary mb-6">
              You are about to bury {selectedNfts.length} NFT(s). This will remove them from circulation 
              and you will receive GRAVE tokens representing your buried position.
            </p>
            <div className="p-4 bg-background rounded-xl mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-text-muted">Burial Fee</span>
                <span>1%</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-text-muted">You'll receive</span>
                <span>{selectedNfts.length} GRAVE</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowBuryModal(false)}
                className="flex-1 px-6 py-3 bg-background border border-border text-text-secondary rounded-xl hover:border-text-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleBury}
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all"
              >
                {isLoading ? 'Processing...' : 'Confirm Bury'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
