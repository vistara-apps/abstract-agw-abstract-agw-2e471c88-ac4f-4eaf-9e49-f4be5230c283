'use client';

import { useAccount } from 'wagmi';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import TrendingNFTs from './components/TrendingNFTs';
import Footer from './components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main>
        <Hero />
        <FeaturedCollections />
        <TrendingNFTs />
      </main>
      <Footer />
    </div>
  );
}
