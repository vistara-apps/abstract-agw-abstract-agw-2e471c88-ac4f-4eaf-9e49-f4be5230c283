'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { PhotoIcon } from '@heroicons/react/24/outline';

export default function CreatePage() {
  const { address, isConnected } = useAccount();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [royalty, setRoyalty] = useState('5');
  const [imagePreview, setImagePreview] = useState('');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    // This is a placeholder - in production, you would:
    // 1. Upload image to IPFS
    // 2. Create metadata JSON
    // 3. Upload metadata to IPFS
    // 4. Call your NFT contract's mint function with the metadata URI
    
    alert('NFT creation functionality will be implemented with your smart contract');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Create New NFT</h1>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-white font-semibold mb-2">Upload Image</label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-64 mx-auto rounded-lg"
                  />
                ) : (
                  <div>
                    <PhotoIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400 mb-2">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="inline-block bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 cursor-pointer mt-4"
                >
                  Choose File
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="NFT Name"
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your NFT"
                  rows={4}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Price (ETH)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Royalty (%)</label>
                <input
                  type="number"
                  value={royalty}
                  onChange={(e) => setRoyalty(e.target.value)}
                  placeholder="5"
                  min="0"
                  max="10"
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-blue-500 outline-none"
                />
                <p className="text-gray-400 text-sm mt-1">
                  Suggested: 5-10%. Maximum: 10%
                </p>
              </div>

              <button
                onClick={handleCreate}
                disabled={!isConnected || isPending || isConfirming}
                className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                {isPending || isConfirming ? 'Creating...' : 'Create NFT'}
              </button>

              {isSuccess && (
                <div className="bg-green-500 bg-opacity-20 border border-green-500 text-green-500 px-4 py-3 rounded-lg">
                  NFT created successfully!
                </div>
              )}

              {!isConnected && (
                <p className="text-gray-400 text-sm text-center">
                  Connect your wallet to create NFTs
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
