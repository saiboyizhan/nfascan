import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { motion } from 'motion/react';
import { Copy, Check, Wallet } from 'lucide-react';
import { getBalanceOf, getTokenOfOwnerByIndex, getOwnerOf, getAgentState, getAgentMetadata, getProfile } from '@/lib/nfa';
import { AgentCard } from '@/components/agent/AgentCard';
import { Skeleton } from '@/components/ui/Skeleton';

interface OwnedAgent {
  tokenId: bigint;
  name: string;
  owner: string;
  state: number;
  reputationScore: bigint;
}

export function AddressPage() {
  const { address } = useParams<{ address: string }>();
  const [agents, setAgents] = useState<OwnedAgent[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!address) return;

    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const balance = await getBalanceOf(address);
        const balanceNum = Number(balance);
        if (cancelled) return;
        setCount(balanceNum);

        if (balanceNum === 0) {
          setAgents([]);
          setLoading(false);
          return;
        }

        const indices = Array.from({ length: balanceNum }, (_, i) => BigInt(i));
        const tokenIds = await Promise.all(
          indices.map((idx) => getTokenOfOwnerByIndex(address, idx)),
        );

        const items = await Promise.all(
          tokenIds.map(async (tokenId) => {
            const [owner, state, metadata, profile] = await Promise.all([
              getOwnerOf(tokenId),
              getAgentState(tokenId),
              getAgentMetadata(tokenId),
              getProfile(tokenId),
            ]);
            return {
              tokenId,
              name: metadata.name,
              owner,
              state,
              reputationScore: profile.reputationScore,
            } as OwnedAgent;
          }),
        );

        if (!cancelled) setAgents(items);
      } catch {
        // silently fail
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [address]);

  const handleCopy = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!address) return null;

  return (
    <div className="space-y-6">
      {/* Address display */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Wallet size={20} className="text-amber-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Address</h1>
        </div>
        <div className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3">
          <code className="text-amber-400/90 text-sm sm:text-base font-mono break-all flex-1">
            {address}
          </code>
          <button
            onClick={handleCopy}
            className="shrink-0 p-2 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
            title="Copy address"
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      <p className="text-zinc-400">
        Owned Agents: <span className="text-white font-semibold">{count}</span>
      </p>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      ) : agents.length === 0 ? (
        <div className="text-center py-20">
          <Wallet size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-500 text-lg">No agents found</p>
          <p className="text-zinc-600 text-sm mt-1">This address does not own any agents</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.tokenId.toString()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <AgentCard
                tokenId={agent.tokenId}
                name={agent.name}
                owner={agent.owner}
                state={agent.state}
                reputationScore={agent.reputationScore}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
