import { client } from './client';
import { NFA_CONTRACT_ADDRESS, NFA_ABI } from '@/config/contracts';

const contract = {
  address: NFA_CONTRACT_ADDRESS,
  abi: NFA_ABI,
} as const;

export async function getTotalSupply() {
  return client.readContract({
    ...contract,
    functionName: 'totalSupply',
  });
}

export async function getTokenByIndex(index: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'tokenByIndex',
    args: [index],
  });
}

export async function getOwnerOf(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'ownerOf',
    args: [tokenId],
  });
}

export async function getAgentState(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getState',
    args: [tokenId],
  });
}

export async function getAgentMetadata(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getAgentMetadata',
    args: [tokenId],
  });
}

export async function getAgentBalance(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getAgentBalance',
    args: [tokenId],
  });
}

export async function getProfile(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getProfile',
    args: [tokenId],
  });
}

export async function getAutoTradeAuth(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getAutoTradeAuth',
    args: [tokenId],
  });
}

export async function getLearningMetrics(tokenId: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'getLearningMetrics',
    args: [tokenId],
  });
}

export async function getPermission(tokenId: bigint, delegate: string) {
  return client.readContract({
    ...contract,
    functionName: 'getPermission',
    args: [tokenId, delegate as `0x${string}`],
  });
}

export async function getModule(tokenId: bigint, moduleAddress: string) {
  return client.readContract({
    ...contract,
    functionName: 'getModule',
    args: [tokenId, moduleAddress as `0x${string}`],
  });
}

export async function getBalanceOf(owner: string) {
  return client.readContract({
    ...contract,
    functionName: 'balanceOf',
    args: [owner as `0x${string}`],
  });
}

export async function getTokenOfOwnerByIndex(owner: string, index: bigint) {
  return client.readContract({
    ...contract,
    functionName: 'tokenOfOwnerByIndex',
    args: [owner as `0x${string}`, index],
  });
}

/**
 * Batch-fetch all core data for a single agent using multicall.
 * This reduces N sequential RPC calls into a single multicall request.
 */
export async function getAgentBatch(tokenId: bigint) {
  const results = await client.multicall({
    contracts: [
      { ...contract, functionName: 'ownerOf', args: [tokenId] },
      { ...contract, functionName: 'getState', args: [tokenId] },
      { ...contract, functionName: 'getAgentMetadata', args: [tokenId] },
      { ...contract, functionName: 'getAgentBalance', args: [tokenId] },
      { ...contract, functionName: 'getProfile', args: [tokenId] },
      { ...contract, functionName: 'getAutoTradeAuth', args: [tokenId] },
      { ...contract, functionName: 'getLearningMetrics', args: [tokenId] },
    ] as const,
    allowFailure: false,
  });

  return {
    owner: results[0],
    state: results[1],
    metadata: results[2],
    balance: results[3],
    profile: results[4],
    autoTrade: results[5],
    learning: results[6],
  };
}

/**
 * Batch-fetch summary data for multiple token IDs (for list view).
 * Returns owner, state, metadata, and profile in a single multicall.
 */
export async function getAgentListBatch(tokenIds: bigint[]) {
  if (tokenIds.length === 0) return [];

  const calls = tokenIds.flatMap((tokenId) => [
    { ...contract, functionName: 'ownerOf' as const, args: [tokenId] as const },
    { ...contract, functionName: 'getState' as const, args: [tokenId] as const },
    { ...contract, functionName: 'getAgentMetadata' as const, args: [tokenId] as const },
    { ...contract, functionName: 'getProfile' as const, args: [tokenId] as const },
  ]);

  const results = await client.multicall({
    contracts: calls,
    allowFailure: true,
  });

  const items = [];
  for (let i = 0; i < tokenIds.length; i++) {
    const base = i * 4;
    const ownerResult = results[base];
    const stateResult = results[base + 1];
    const metadataResult = results[base + 2];
    const profileResult = results[base + 3];

    if (
      ownerResult.status === 'success' &&
      stateResult.status === 'success' &&
      metadataResult.status === 'success' &&
      profileResult.status === 'success'
    ) {
      const metadata = metadataResult.result as { name: string };
      const profile = profileResult.result as { reputationScore: bigint };
      items.push({
        tokenId: tokenIds[i],
        name: metadata.name,
        owner: ownerResult.result as string,
        state: stateResult.result as number,
        reputationScore: profile.reputationScore,
      });
    }
  }

  return items;
}

/**
 * Batch-fetch states for multiple token IDs (for stats counting).
 */
export async function getStatesBatch(tokenIds: bigint[]) {
  if (tokenIds.length === 0) return [];

  const calls = tokenIds.map((tokenId) => ({
    ...contract,
    functionName: 'getState' as const,
    args: [tokenId] as const,
  }));

  const results = await client.multicall({
    contracts: calls,
    allowFailure: true,
  });

  return results.map((r) =>
    r.status === 'success' ? (r.result as number) : null,
  );
}

/**
 * Batch-fetch token IDs by indices.
 */
export async function getTokensByIndicesBatch(indices: bigint[]) {
  if (indices.length === 0) return [];

  const calls = indices.map((index) => ({
    ...contract,
    functionName: 'tokenByIndex' as const,
    args: [index] as const,
  }));

  const results = await client.multicall({
    contracts: calls,
    allowFailure: false,
  });

  return results as bigint[];
}
