'use client';

import { useParams } from 'next/navigation';
import { useState } from 'use';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { CheckBadgeIcon, HeartIcon, ShareIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

export default function NFTDetailPage() {
  const params = useParams();
  const { address, isConnected } = useAccount();
  const [isLiked, setIsLiked] = useState(false);
  const [bidAmount, setBidAmount] = useState('');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const nft = {
    id: params.id,
    name: `NFT Item #${params.id}`,
    collection: 'Abstract Apes',
    creator: 'AbstractArt',
    owner: '0x1234...5678',
    price: '2.5',
    image: 'https://via.placeholder.com/600x600/1e40af/ffffff?text=NFT+Detail',
    description: 'A unique digital collectible on the Abstract blockchain. This NFT represents ownership of a rare digital asset with provable scarcity.',
    attributes: [
      { trait: 'Background', value: 'Blue' },
      { trait: 'Eyes', value: 'Laser' },
      { trait: 'Mouth', value: 'Smile' },
      { trait: 'Rarity', value: 'Legendary' },
    ],
    likes: 142,
    views: 1234,
  };

  const handleBuy = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    // Placeholder for buy functionality
    alert('Buy functionality will be implemented with your marketplace smart contract');
  };

  const handlePlaceBid = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!bidAmount) {
      alert('Please enter a bid amount');
      return;
    }

    // Placeholder for bid functionality
    alert(`Bid of ${bidAmount} ETH will be placed`);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={nft.image}
                alt={nft.name}
                className="w-full aspect-square object-cover"
              />
            </div>

            <div className="bg-gray-800 rounded-lg p-6 mt-6">
              <h3 className="text-xl font-semibold text-white mb-4">Attributes</h3>
              <div className="grid grid-cols-2 gap-4">
                {nft.attributes.map((attr, index) => (
                  <div key={index} className="bg-gray-700 rounded-lg p-4 text-center">
                    <p className="text-gray-400 text-sm mb-1">{attr.trait}</p>
                    <p className="text-white font-semibold">{attr.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm mb-4">
              <span>{nft.collection}</span>
              <CheckBadgeIcon className="h-5 w-5 text-blue-500" />
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">{nft.name}</h1>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="flex items-center space-x-1 text-gray-400 hover:text-red-500"
                >
                  {isLiked ? (
                    <HeartSolidIcon className="h-6 w-6 text-red-500" />
                  ) : (
                    <HeartIcon className="h-6 w-6" />
                  )}
                  <span>{nft.likes + (isLiked ? 1 : 0)}</span>
                </button>
              </div>
              <button className="flex items-center space-x-1 text-gray-400 hover:text-white">
                <ShareIcon className="h-6 w-6" />
                <span>Share</span>
              </button>
            </div>

            <p className="text-gray-300 mb-6">{nft.description}</p>

            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-400 text-sm">Current Price</p>
                  <p className="text-3xl font-bold text-white">{nft.price} ETH</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleBuy}
                  disabled={!isConnected || isPending || isConfirming}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  {isPending || isConfirming ? 'Processing...' : 'Buy Now'}
                </button>
                <button className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 font-semibold">
                  Make Offer
                </button>
              </div>

              {isSuccess && (
                <div className="mt-4 bg-green-500 bg-opacity-20 border border-green-500 text-green-500 px-4 py-3 rounded-lg">
                  Transaction successful!
                </div>
              )}
            </div>

            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">Place a Bid</h3>
              <div className="flex space-x-4">
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="Enter bid amount"
                  step="0.01"
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                />
                <button
                  onClick={handlePlaceBid}
                  disabled={!isConnected}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  Place Bid
                </button>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Creator</span>
                  <span className="text-white">{nft.creator}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Owner</span>
                  <span className="text-white">{nft.owner}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Contract Address</span>
                  <a
                    href={`https://explorer.testnet.abs.xyz/address/0x...`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-400"
                  >
                    View on Explorer
                  </a>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Token ID</span>
                  <span className="text-white">{nft.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Blockchain</span>
                  <span className="text-white">Abstract Testnet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
