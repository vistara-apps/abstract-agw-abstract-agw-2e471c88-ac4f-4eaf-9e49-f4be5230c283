'use client';

import { useAccount, useConnect } from 'wagmi';
import { SparklesIcon, ShieldCheckIcon, BoltIcon } from '@heroicons/react/24/outline';

export default function Hero() {
  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <section className="bg-gradient-to-b from-black to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The Next-Gen NFT Marketplace
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Trade NFTs with gasless transactions on Abstract Testnet. Powered by Account Abstraction for seamless Web3 experience.
          </p>
          
          {!isConnected && (
            <button
              onClick={handleConnect}
              className="bg-blue-500 text-white px-8 py-4 rounded-lg hover:bg-blue-600 font-semibold text-lg shadow-lg"
            >
              Get Started - Connect Wallet
            </button>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-800 p-6 rounded-lg">
              <BoltIcon className="h-12 w-12 text-blue-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-white mb-2">Gasless Trading</h3>
              <p className="text-gray-400">
                Trade NFTs without worrying about gas fees. Account Abstraction handles it all.
              </p>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <ShieldCheckIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-white mb-2">Secure & Verified</h3>
              <p className="text-gray-400">
                Smart contract security with verified collections and trusted creators.
              </p>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <SparklesIcon className="h-12 w-12 text-blue-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-white mb-2">Social Login</h3>
              <p className="text-gray-400">
                Sign in with Google, email, or passkeys. No seed phrases needed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
