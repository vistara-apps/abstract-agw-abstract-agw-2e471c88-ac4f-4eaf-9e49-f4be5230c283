# AbsNFT Marketplace

The next-generation NFT marketplace on Abstract Testnet, powered by Account Abstraction.

## Features

- **Gasless Trading**: Trade NFTs without worrying about gas fees thanks to Abstract's Account Abstraction
- **Social Login**: Sign in with Google, email, or passkeys - no seed phrases needed
- **Secure & Verified**: Smart contract security with verified collections and trusted creators
- **Advanced Discovery**: AI-powered NFT recommendations and curation
- **Community Features**: Social profiles, comments, and engagement tools
- **Creator Dashboard**: Comprehensive tools for managing collections and analytics

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW) with Account Abstraction
- **Smart Contracts**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS
- **State Management**: React Query

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Integration

This dApp is built on Abstract Testnet with native Account Abstraction:

- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Key Features

### Gasless Transactions
All transactions are gasless thanks to Abstract's native account abstraction. Users only pay for the NFT price, not gas fees.

### Social Login
Users can sign in with:
- Email
- Google
- Apple
- Passkeys

No seed phrases or complex wallet setup required.

### Smart Contract Wallet
Each user gets a smart contract wallet that works across all Abstract applications.

## Development

### Project Structure
```
app/
├── components/     # Reusable React components
├── explore/        # NFT exploration page
├── collections/    # Collections listing page
├── create/         # NFT creation page
├── profile/        # User profile page
├── nft/[id]/      # NFT detail page
├── layout.tsx      # Root layout
├── page.tsx        # Homepage
└── providers.tsx   # Web3 providers
```

### Building for Production

```bash
npm run build
npm start
```

## License

MIT
