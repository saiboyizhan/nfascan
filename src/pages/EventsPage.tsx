import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { useAgentEvents } from '@/hooks/useAgentEvents';
import { EventRow } from '@/components/shared/EventRow';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

const EVENT_TYPES = [
  'All',
  'Transfer',
  'Funded',
  'Withdrawn',
  'Paused',
  'Unpaused',
  'Terminated',
  'MetadataUpdated',
  'ProfileUpdated',
  'LearningUpdated',
] as const;

export function EventsPage() {
  const [filter, setFilter] = useState('All');
  const [tokenIdInput, setTokenIdInput] = useState('');

  const tokenIdParam = tokenIdInput.trim() && /^\d+$/.test(tokenIdInput.trim())
    ? tokenIdInput.trim()
    : undefined;

  const { events, loading } = useAgentEvents(tokenIdParam);

  const filtered = useMemo(() => {
    if (filter === 'All') return events;
    return events.filter((e) => e.eventName === filter);
  }, [events, filter]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Events</h1>

      {/* Filter tags */}
      <div className="flex flex-wrap gap-2">
        {EVENT_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={cn(
              'px-3 py-1 text-xs font-medium rounded-full border transition-all cursor-pointer',
              filter === type
                ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                : 'border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300',
            )}
          >
            {type}
          </button>
        ))}
      </div>

      <Input
        placeholder="Filter by Token ID..."
        value={tokenIdInput}
        onChange={(e) => setTokenIdInput(e.target.value)}
        className="max-w-xs"
      />

      {/* Events list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-12 rounded" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Activity size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-500 text-lg">No events found</p>
          <p className="text-zinc-600 text-sm mt-1">
            {filter !== 'All'
              ? `No "${filter}" events available. Try a different filter.`
              : 'No events have been recorded yet.'}
          </p>
        </div>
      ) : (
        <div>
          {filtered.map((event, i) => (
            <motion.div
              key={`${event.transactionHash}-${i}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <EventRow
                event={{
                  eventName: event.eventName,
                  tokenId: event.tokenId !== undefined ? event.tokenId.toString() : '0',
                  blockNumber: Number(event.blockNumber),
                  transactionHash: event.transactionHash,
                  args: event.args,
                  timestamp: event.timestamp,
                }}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
