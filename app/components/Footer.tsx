'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">AbsNFT</h3>
            <p className="text-gray-400 text-sm">
              The next-generation NFT marketplace on Abstract Testnet, powered by Account Abstraction.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Marketplace</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/explore" className="text-gray-400 hover:text-white text-sm">
                  Explore
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-gray-400 hover:text-white text-sm">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/create" className="text-gray-400 hover:text-white text-sm">
                  Create
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://docs.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://explorer.testnet.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Block Explorer
                </a>
              </li>
              <li>
                <Link href="/help" className="text-gray-400 hover:text-white text-sm">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Community</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 AbsNFT Marketplace. Built on Abstract Testnet (Chain ID: 11124)
          </p>
        </div>
      </div>
    </footer>
  );
}
