'use client';

import { CheckBadgeIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

const collections = [
  {
    id: 1,
    name: 'Abstract Apes',
    creator: 'AbstractArt',
    verified: true,
    image: 'https://via.placeholder.com/400x400/1e40af/ffffff?text=Abstract+Apes',
    floor: '2.5',
    volume: '1,234',
  },
  {
    id: 2,
    name: 'Cyber Punks',
    creator: 'CyberStudio',
    verified: true,
    image: 'https://via.placeholder.com/400x400/059669/ffffff?text=Cyber+Punks',
    floor: '5.2',
    volume: '3,456',
  },
  {
    id: 3,
    name: 'Digital Dreams',
    creator: 'DreamLab',
    verified: false,
    image: 'https://via.placeholder.com/400x400/dc2626/ffffff?text=Digital+Dreams',
    floor: '1.8',
    volume: '892',
  },
];

export default function FeaturedCollections() {
  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Featured Collections</h2>
          <Link href="/collections" className="text-blue-500 hover:text-blue-400">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collection/${collection.id}`}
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
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-gray-400">Floor</p>
                    <p className="text-white font-semibold">{collection.floor} ETH</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Volume</p>
                    <p className="text-white font-semibold">{collection.volume} ETH</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
