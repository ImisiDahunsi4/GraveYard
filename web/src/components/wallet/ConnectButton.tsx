'use client';

import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { useState } from 'react';

export function ConnectButton() {
  const { connected, connecting, disconnect, publicKey } = useWallet();
  const { setVisible } = useWalletModal();
  const [isDisconnecting, setIsDisconnecting] = useState(false);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  if (connecting) {
    return (
      <button 
        disabled 
        className="px-4 py-2 bg-primary/20 text-primary rounded-lg flex items-center space-x-2"
      >
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span>Connecting...</span>
      </button>
    );
  }

  if (connected && publicKey) {
    return (
      <div className="flex items-center space-x-2">
        <div className="px-3 py-2 bg-surface border border-border rounded-lg flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full" />
          <span className="text-sm font-mono">{formatAddress(publicKey.toString())}</span>
        </div>
        <button
          onClick={async () => {
            setIsDisconnecting(true);
            try {
              await disconnect();
            } finally {
              setIsDisconnecting(false);
            }
          }}
          disabled={isDisconnecting}
          className="px-4 py-2 bg-surface border border-border hover:border-accent text-text-secondary hover:text-accent rounded-lg transition-colors"
        >
          {isDisconnecting ? 'Disconnecting...' : 'Disconnect'}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setVisible(true)}
      className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium transition-colors btn-glow"
    >
      Connect Wallet
    </button>
  );
}
