import type { Metadata } from 'next';
import './globals.css';
import { WalletProvider } from '@/components/providers/WalletProvider';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'GRAVEYARD - NFT Supply-Coupling Protocol',
  description: 'Resurrect NFT floors through collective action. Bury your NFTs to remove supply and trigger supply crunch events.',
  keywords: ['NFT', 'Solana', 'DeFi', 'Floor Protection', 'Supply Crunch'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <QueryProvider>
          <WalletProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </WalletProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
