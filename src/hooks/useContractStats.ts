import { useState, useEffect } from 'react';
import { getTotalSupply, getTokensByIndicesBatch, getStatesBatch } from '@/lib/nfa';
import { AgentState } from '@/lib/utils';

export function useContractStats() {
  const [total, setTotal] = useState(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(0);
  const [terminated, setTerminated] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const supply = await getTotalSupply();
        const totalNum = Number(supply);
        if (cancelled) return;
        setTotal(totalNum);

        if (totalNum === 0) {
          setActive(0);
          setPaused(0);
          setTerminated(0);
          setLoading(false);
          return;
        }

        // Limit to first 100 agents for performance
        const limit = Math.min(totalNum, 100);
        const indices = Array.from({ length: limit }, (_, i) => BigInt(i));

        // Single multicall for all token IDs
        const tokenIds = await getTokensByIndicesBatch(indices);
        // Single multicall for all states
        const states = await getStatesBatch(tokenIds);

        if (cancelled) return;

        let a = 0,
          p = 0,
          t = 0;
        for (const state of states) {
          if (state === AgentState.Active) a++;
          else if (state === AgentState.Paused) p++;
          else if (state === AgentState.Terminated) t++;
        }

        setActive(a);
        setPaused(p);
        setTerminated(t);
      } catch {
        // silently fail stats
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { total, active, paused, terminated, loading };
}
