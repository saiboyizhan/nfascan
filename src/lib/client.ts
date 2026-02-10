import { createPublicClient, http, fallback } from 'viem';
import { ACTIVE_CHAIN } from '@/config/chains';

const rpcUrls = ACTIVE_CHAIN.rpcUrls.default.http;

export const client = createPublicClient({
  chain: ACTIVE_CHAIN,
  transport: fallback(
    rpcUrls.map((url) => http(url, { timeout: 10_000 })),
  ),
  batch: {
    multicall: true,
  },
});
