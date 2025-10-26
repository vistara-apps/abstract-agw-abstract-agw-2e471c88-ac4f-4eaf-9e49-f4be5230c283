'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckBadgeIcon } from '@heroicons/react/24/solid';

const collections = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: `Collection ${i + 1}`,
  creator: `Creator${i + 1}`,
  verified: i % 2 === 0,
  image: `https://via.placeholder.com/400x400/${['1e40af', '059669', 'dc2626'][i % 3]}/ffffff?text=Collection+${i + 1}`,
  floor: (Math.random() * 5 + 0.5).toFixed(2),
  volume: (Math.random() * 5000 + 100).toFixed(0),
  items: Math.floor(Math.random() * 10000 + 1000),
}));

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Top Collections</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square bg-gray-700">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-white flex items-center">
                    {collection.name}
                    {collection.verified && (
                      <CheckBadgeIcon className="h-5 w-5 text-blue-500 ml-2" />
                    )}
                  </h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">by {collection.creator}</p>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-gray-400">Floor</p>
                    <p className="text-white font-semibold">{collection.floor} ETH</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Volume</p>
                    <p className="text-white font-semibold">{collection.volume} ETH</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Items</p>
                    <p className="text-white font-semibold">{collection.items}</p>
                  </div>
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
