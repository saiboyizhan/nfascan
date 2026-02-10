import { bscTestnet, bsc } from 'viem/chains';
import { defineChain } from 'viem';

// BSC Testnet with fallback RPC endpoints
const bscTestnetWithFallbacks = defineChain({
  ...bscTestnet,
  rpcUrls: {
    default: {
      http: [
        'https://data-seed-prebsc-1-s1.bnbchain.org:8545',
        'https://data-seed-prebsc-2-s1.bnbchain.org:8545',
        'https://data-seed-prebsc-1-s2.bnbchain.org:8545',
        'https://data-seed-prebsc-2-s2.bnbchain.org:8545',
        'https://bsc-testnet-rpc.publicnode.com',
      ],
    },
  },
});

// BSC Mainnet with fallback RPC endpoints
const bscWithFallbacks = defineChain({
  ...bsc,
  rpcUrls: {
    default: {
      http: [
        'https://bsc-dataseed1.bnbchain.org',
        'https://bsc-dataseed2.bnbchain.org',
        'https://bsc-dataseed3.bnbchain.org',
        'https://bsc-dataseed4.bnbchain.org',
        'https://bsc-rpc.publicnode.com',
      ],
    },
  },
});

export const SUPPORTED_CHAINS = {
  mainnet: bscWithFallbacks,
  testnet: bscTestnetWithFallbacks,
} as const;

// Switch this to 'mainnet' for production
export const ACTIVE_CHAIN = SUPPORTED_CHAINS.testnet;

export const BSCSCAN_URL = (ACTIVE_CHAIN.id as number) === 56
  ? 'https://bscscan.com'
  : 'https://testnet.bscscan.com';
