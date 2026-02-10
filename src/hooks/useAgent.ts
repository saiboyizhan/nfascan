import { useState, useEffect } from 'react';
import { getAgentBatch } from '@/lib/nfa';
import { getLatestLogicAddress } from '@/lib/events';

interface AgentData {
  tokenId: bigint;
  owner: string;
  state: number;
  metadata: {
    name: string;
    persona: string;
    voiceHash: string;
    animationURI: string;
    vaultURI: string;
    vaultHash: string;
  };
  balance: bigint;
  profile: {
    totalPredictions: bigint;
    correctPredictions: bigint;
    styleRoot: string;
    reputationScore: bigint;
  };
  autoTrade: {
    authorized: boolean;
    maxAmountPerTrade: bigint;
    maxDailyAmount: bigint;
    dailyUsed: bigint;
    lastResetDay: bigint;
    expiresAt: bigint;
  };
  learning: {
    totalInteractions: bigint;
    successfulOutcomes: bigint;
    learningRoot: string;
    lastUpdated: bigint;
  };
  logicAddress: string | null;
}

export function useAgent(tokenId: string | undefined) {
  const [agent, setAgent] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tokenId) {
      setAgent(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const id = BigInt(tokenId);

    Promise.all([
      getAgentBatch(id),
      getLatestLogicAddress(id),
    ])
      .then(([batchData, logicAddress]) => {
        if (cancelled) return;
        const { owner, state, metadata, balance, profile, autoTrade, learning } = batchData;
        setAgent({
          tokenId: id,
          owner,
          state,
          metadata: {
            name: metadata.name,
            persona: metadata.persona,
            voiceHash: metadata.voiceHash,
            animationURI: metadata.animationURI,
            vaultURI: metadata.vaultURI,
            vaultHash: metadata.vaultHash,
          },
          balance,
          profile: {
            totalPredictions: profile.totalPredictions,
            correctPredictions: profile.correctPredictions,
            styleRoot: profile.styleRoot,
            reputationScore: profile.reputationScore,
          },
          autoTrade: {
            authorized: autoTrade.authorized,
            maxAmountPerTrade: autoTrade.maxAmountPerTrade,
            maxDailyAmount: autoTrade.maxDailyAmount,
            dailyUsed: autoTrade.dailyUsed,
            lastResetDay: autoTrade.lastResetDay,
            expiresAt: autoTrade.expiresAt,
          },
          learning: {
            totalInteractions: learning.totalInteractions,
            successfulOutcomes: learning.successfulOutcomes,
            learningRoot: learning.learningRoot,
            lastUpdated: learning.lastUpdated,
          },
          logicAddress,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Failed to load agent');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [tokenId]);

  return { agent, loading, error };
}
