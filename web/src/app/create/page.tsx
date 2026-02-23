'use client';

import { useState } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { Connection, PublicKey } from '@solana/web3.js';

type Step = 'verify' | 'configure' | 'preview' | 'confirm' | 'success';

export default function CreateCollectionPage() {
  const { connected, publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [step, setStep] = useState<Step>('verify');
  const [collectionAddress, setCollectionAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Configuration
  const [threshold, setThreshold] = useState(20);
  const [burnRatio, setBurnRatio] = useState(50);
  const [duration, setDuration] = useState(30);
  const [resurrectionFee, setResurrectionFee] = useState(10);

  const handleVerify = async () => {
    if (!collectionAddress) {
      setError('Please enter a collection address');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // In real implementation, verify collection exists and caller is creator
      const pubkey = new PublicKey(collectionAddress);
      const accountInfo = await connection.getParsedAccountInfo(pubkey);
      
      if (!accountInfo.value) {
        setError('Collection not found');
        return;
      }

      setStep('configure');
    } catch (err) {
      setError('Invalid address or collection not found');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptIn = async () => {
    if (!connected || !publicKey) {
      setError('Please connect your wallet');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // In real implementation, create and send the transaction
      setStep('success');
    } catch (err) {
      setError('Failed to opt in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!connected) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="w-20 h-20 mx-auto mb-6 bg-surface rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
          <p className="text-text-secondary mb-8">
            You need to connect your wallet to add a collection to the graveyard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8">Add Collection</h1>

        {/* Progress Steps */}
        <div className="flex items-center mb-12">
          {['verify', 'configure', 'preview', 'success'].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                ['verify', 'configure', 'preview', 'success'].indexOf(step) >= i
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-muted'
              }`}>
                {i + 1}
              </div>
              {i < 3 && (
                <div className={`w-16 h-1 mx-2 ${
                  ['verify', 'configure', 'preview', 'success'].indexOf(step) > i
                    ? 'bg-primary'
                    : 'bg-border'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Verify */}
        {step === 'verify' && (
          <div className="p-6 bg-surface border border-border rounded-2xl animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">Verify Collection</h2>
            <p className="text-text-secondary mb-6">
              Enter the collection mint address to verify ownership and opt in.
            </p>
            
            <input
              type="text"
              placeholder="Collection mint address (e.g., 7xKX...)"
              value={collectionAddress}
              onChange={(e) => setCollectionAddress(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-xl text-white placeholder-text-muted focus:border-primary transition-colors mb-4"
            />

            {error && (
              <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-sm mb-4">
                {error}
              </div>
            )}

            <button
              onClick={handleVerify}
              disabled={isLoading}
              className="w-full px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </button>
          </div>
        )}

        {/* Step 2: Configure */}
        {step === 'configure' && (
          <div className="p-6 bg-surface border border-border rounded-2xl animate-fade-in">
            <h2 className="text-xl font-semibold mb-6">Configure Parameters</h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-text-secondary">Threshold</label>
                  <span className="font-medium">{threshold}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>10%</span>
                  <span>50%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-text-secondary">Burn Ratio</label>
                  <span className="font-medium">{burnRatio}%</span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="75"
                  value={burnRatio}
                  onChange={(e) => setBurnRatio(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>25%</span>
                  <span>75%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-text-secondary">Duration</label>
                  <span className="font-medium">{duration} days</span>
                </div>
                <input
                  type="range"
                  min="7"
                  max="90"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>7 days</span>
                  <span>90 days</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-text-secondary">Resurrection Fee</label>
                  <span className="font-medium">{resurrectionFee}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="20"
                  value={resurrectionFee}
                  onChange={(e) => setResurrectionFee(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>5%</span>
                  <span>20%</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-sm mt-4">
                {error}
              </div>
            )}

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setStep('verify')}
                className="flex-1 px-6 py-3 bg-background border border-border text-text-secondary rounded-xl hover:border-text-muted transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep('preview')}
                className="flex-1 px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all"
              >
                Preview
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Preview */}
        {step === 'preview' && (
          <div className="p-6 bg-surface border border-border rounded-2xl animate-fade-in">
            <h2 className="text-xl font-semibold mb-6">Preview & Confirm</h2>
            
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-background rounded-xl">
                <div className="text-text-muted text-sm mb-1">Collection</div>
                <div className="font-mono text-sm">{collectionAddress.slice(0, 16)}...</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-background rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Threshold</div>
                  <div className="text-xl font-bold">{threshold}%</div>
                </div>
                <div className="p-4 bg-background rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Burn Ratio</div>
                  <div className="text-xl font-bold">{burnRatio}%</div>
                </div>
                <div className="p-4 bg-background rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Duration</div>
                  <div className="text-xl font-bold">{duration} days</div>
                </div>
                <div className="p-4 bg-background rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Resurrection Fee</div>
                  <div className="text-xl font-bold">{resurrectionFee}%</div>
                </div>
              </div>

              <div className="p-4 bg-accent/10 border border-accent/30 rounded-xl">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <div className="font-medium text-accent">Warning</div>
                    <div className="text-sm text-text-secondary">
                      This action is irreversible during the active period. Only proceed if you understand the mechanics.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-sm mb-4">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => setStep('configure')}
                className="flex-1 px-6 py-3 bg-background border border-border text-text-secondary rounded-xl hover:border-text-muted transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleOptIn}
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Opt In Collection'}
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 'success' && (
          <div className="p-6 bg-surface border border-border rounded-2xl animate-fade-in text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-success/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4">Collection Opted In!</h2>
            <p className="text-text-secondary mb-8">
              Your collection is now in the graveyard. Holders can now bury their NFTs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/collections/${collectionAddress}`}
                className="px-6 py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all"
              >
                View Collection
              </a>
              <a
                href="/collections"
                className="px-6 py-3 bg-background border border-border text-text-secondary rounded-xl hover:border-text-muted transition-colors"
              >
                Browse Collections
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
