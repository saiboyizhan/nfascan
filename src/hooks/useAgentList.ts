import { useState, useEffect } from 'react';
import { getTotalSupply, getTokensByIndicesBatch, getAgentListBatch } from '@/lib/nfa';

interface AgentListItem {
  tokenId: bigint;
  name: string;
  owner: string;
  state: number;
  reputationScore: bigint;
}

export function useAgentList(page: number, pageSize: number) {
  const [agents, setAgents] = useState<AgentListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const supply = await getTotalSupply();
        const totalNum = Number(supply);
        if (cancelled) return;
        setTotal(totalNum);

        if (totalNum === 0) {
          setAgents([]);
          setLoading(false);
          return;
        }

        const start = page * pageSize;
        const end = Math.min(start + pageSize, totalNum);

        if (start >= totalNum) {
          setAgents([]);
          setLoading(false);
          return;
        }

        const indices = Array.from({ length: end - start }, (_, i) => BigInt(start + i));

        // Single multicall for all token IDs
        const tokenIds = await getTokensByIndicesBatch(indices);

        // Single multicall for all agent data (owner + state + metadata + profile)
        const items = await getAgentListBatch(tokenIds);

        if (!cancelled) {
          setAgents(items);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load agents');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [page, pageSize]);

  return { agents, total, loading, error };
}
