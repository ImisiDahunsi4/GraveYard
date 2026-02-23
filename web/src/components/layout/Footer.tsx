import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C7.58 2 4 5.58 4 10c0 2.03.76 3.87 2 5.28V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-1.72c1.24-1.41 2-3.25 2-5.28 0-4.42-3.58-8-8-8zm-2 15H8v-1h2v-2c0-.55.45-1 1-1s1 .45 1 1v2h2v1zm4-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
                </svg>
              </div>
              <span className="text-lg font-bold">GRAVEYARD</span>
            </div>
            <p className="text-text-muted text-sm">
              Resurrect NFT floors through collective action. The graveyard is where dead projects come back to life.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Protocol</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/collections" className="text-text-secondary hover:text-white text-sm">
                Collections
              </Link>
              <Link href="/leaderboard" className="text-text-secondary hover:text-white text-sm">
                Leaderboard
              </Link>
              <Link href="/create" className="text-text-secondary hover:text-white text-sm">
                Add Collection
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/docs" className="text-text-secondary hover:text-white text-sm">
                Documentation
              </Link>
              <a 
                href="https://github.com/graveyard-protocol" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-white text-sm"
              >
                GitHub
              </a>
              <a 
                href="https://discord.gg/graveyard" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-white text-sm"
              >
                Discord
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Tracks</h4>
            <div className="flex flex-col space-y-2 text-sm text-text-secondary">
              <span>NFTs - $2,500 (DRiP)</span>
              <span>Gaming - $5,000 (MagicBlock)</span>
              <span>Art - $5,000 (ExchangeArt)</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm">
            © 2026 GRAVEYARD. Built on Solana.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-text-muted hover:text-white text-sm">
              Terms
            </a>
            <a href="#" className="text-text-muted hover:text-white text-sm">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
