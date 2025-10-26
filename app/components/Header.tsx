'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { MagnifyingGlassIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-white">
              AbsNFT
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link href="/explore" className="text-gray-300 hover:text-white">
                Explore
              </Link>
              <Link href="/collections" className="text-gray-300 hover:text-white">
                Collections
              </Link>
              <Link href="/create" className="text-gray-300 hover:text-white">
                Create
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-gray-800 rounded-lg px-4 py-2">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search NFTs, collections..."
                className="bg-transparent border-none outline-none text-white ml-2 w-64"
              />
            </div>

            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 font-semibold"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/profile" className="text-gray-300 hover:text-white">
                  <UserCircleIcon className="h-8 w-8" />
                </Link>
                <div className="text-white text-sm">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
