'use client';

import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { UserCircleIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

const tabs = ['Collected', 'Created', 'Favorited', 'Activity'];

const mockNFTs = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: `My NFT #${i + 1}`,
  collection: 'My Collection',
  price: (Math.random() * 5 + 0.5).toFixed(2),
  image: `https://via.placeholder.com/400x400/1e40af/ffffff?text=NFT+${i + 1}`,
}));

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Collected');

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, router]);

  if (!isConnected) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-500 h-48 rounded-lg mb-8"></div>

        <div className="flex items-start justify-between mb-8 -mt-24">
          <div className="flex items-end space-x-6">
            <div className="bg-gray-800 p-2 rounded-lg">
              <UserCircleIcon className="h-32 w-32 text-gray-400" />
            </div>
            <div className="pb-4">
              <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
              <p className="text-gray-400 font-mono text-sm">
                {address?.slice(0, 10)}...{address?.slice(-8)}
              </p>
            </div>
          </div>

          <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center space-x-2">
            <Cog6ToothIcon className="h-5 w-5" />
            <span>Settings</span>
          </button>
        </div>

        <div className="border-b border-gray-800 mb-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 ${
                  activeTab === tab
                    ? 'text-white border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {mockNFTs.map((nft) => (
            <div
              key={nft.id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square bg-gray-700">
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1">{nft.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{nft.collection}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs">Price</p>
                    <p className="text-white font-semibold">{nft.price} ETH</p>
                  </div>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm">
                    List
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
