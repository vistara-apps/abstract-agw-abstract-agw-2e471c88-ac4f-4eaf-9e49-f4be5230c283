'use client';

import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import Link from 'next/link';

const nfts = [
  {
    id: 1,
    name: 'Abstract Ape #1234',
    collection: 'Abstract Apes',
    price: '2.5',
    image: 'https://via.placeholder.com/400x400/1e40af/ffffff?text=Ape+1234',
    likes: 42,
  },
  {
    id: 2,
    name: 'Cyber Punk #5678',
    collection: 'Cyber Punks',
    price: '5.2',
    image: 'https://via.placeholder.com/400x400/059669/ffffff?text=Punk+5678',
    likes: 128,
  },
  {
    id: 3,
    name: 'Digital Dream #9012',
    collection: 'Digital Dreams',
    price: '1.8',
    image: 'https://via.placeholder.com/400x400/dc2626/ffffff?text=Dream+9012',
    likes: 67,
  },
  {
    id: 4,
    name: 'Abstract Ape #3456',
    collection: 'Abstract Apes',
    price: '3.1',
    image: 'https://via.placeholder.com/400x400/1e40af/ffffff?text=Ape+3456',
    likes: 89,
  },
];

export default function TrendingNFTs() {
  const [likedNFTs, setLikedNFTs] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLikedNFTs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <section className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Trending NFTs</h2>
          <Link href="/explore" className="text-blue-500 hover:text-blue-400">
            Explore All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {nfts.map((nft) => (
            <div
              key={nft.id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <Link href={`/nft/${nft.id}`}>
                <div className="aspect-square bg-gray-700 relative">
                  <img
                    src={nft.image}
                    alt={nft.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleLike(nft.id);
                    }}
                    className="absolute top-3 right-3 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-70"
                  >
                    {likedNFTs.has(nft.id) ? (
                      <HeartSolidIcon className="h-5 w-5 text-red-500" />
                    ) : (
                      <HeartIcon className="h-5 w-5 text-white" />
                    )}
                  </button>
                </div>
              </Link>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1">{nft.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{nft.collection}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs">Price</p>
                    <p className="text-white font-semibold">{nft.price} ETH</p>
                  </div>
                  <div className="flex items-center text-gray-400 text-sm">
                    <HeartIcon className="h-4 w-4 mr-1" />
                    {nft.likes + (likedNFTs.has(nft.id) ? 1 : 0)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
