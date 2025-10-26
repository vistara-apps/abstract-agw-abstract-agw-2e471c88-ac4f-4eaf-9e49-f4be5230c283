'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FunnelIcon } from '@heroicons/react/24/outline';

const categories = ['All', 'Art', 'Gaming', 'Music', 'Photography', 'Sports'];
const sortOptions = ['Recently Listed', 'Price: Low to High', 'Price: High to Low', 'Most Liked'];

const mockNFTs = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `NFT Item #${i + 1}`,
  collection: ['Abstract Apes', 'Cyber Punks', 'Digital Dreams'][i % 3],
  price: (Math.random() * 5 + 0.5).toFixed(2),
  image: `https://via.placeholder.com/400x400/${['1e40af', '059669', 'dc2626'][i % 3]}/ffffff?text=NFT+${i + 1}`,
  likes: Math.floor(Math.random() * 200),
}));

export default function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Recently Listed');

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Explore NFTs</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="flex items-center space-x-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-5 w-5 text-gray-400" />
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
            >
              {sortOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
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
                    Buy Now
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
