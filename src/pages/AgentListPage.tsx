import { useState } from 'react';
import { motion } from 'motion/react';
import { Bot } from 'lucide-react';
import { useAgentList } from '@/hooks/useAgentList';
import { AgentCard } from '@/components/agent/AgentCard';
import { SearchBar } from '@/components/shared/SearchBar';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

type SortKey = 'latest' | 'tokenId' | 'reputation';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'latest', label: 'Latest' },
  { key: 'tokenId', label: 'Token ID' },
  { key: 'reputation', label: 'Reputation' },
];

export function AgentListPage() {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<SortKey>('latest');
  const pageSize = 12;

  const { agents, total, loading } = useAgentList(page, pageSize);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const sorted = [...agents].sort((a, b) => {
    if (sort === 'reputation') return Number(b.reputationScore - a.reputationScore);
    if (sort === 'tokenId') return Number(a.tokenId - b.tokenId);
    return Number(b.tokenId - a.tokenId); // latest
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">All Agents</h1>

      <SearchBar />

      {/* Sort pills */}
      <div className="flex gap-2">
        {SORT_OPTIONS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setSort(key)}
            className={cn(
              'px-4 py-1.5 text-sm font-medium rounded-full border transition-all cursor-pointer',
              sort === key
                ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: pageSize }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div className="text-center py-20">
          <Bot size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-500 text-lg">No agents found</p>
          <p className="text-zinc-600 text-sm mt-1">Check back later for new agents</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((agent, i) => (
            <motion.div
              key={agent.tokenId.toString()}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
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

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4 pt-4">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </Button>
        <span className="text-sm text-zinc-400">
          Page {page + 1} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page + 1 >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
