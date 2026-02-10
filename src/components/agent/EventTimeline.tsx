import { motion } from 'motion/react';
import { Badge } from '@/components/ui/Badge';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { formatTimestamp, cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/Skeleton';
import type { NFAEvent } from '@/lib/events';

interface EventTimelineProps {
  events: NFAEvent[];
  loading?: boolean;
}

const EVENT_COLORS: Record<string, string> = {
  Transfer: 'bg-zinc-400',
  AgentFunded: 'bg-emerald-400',
  AgentWithdrawn: 'bg-red-400',
  AgentPaused: 'bg-amber-400',
  AgentUnpaused: 'bg-emerald-400',
  AgentTerminated: 'bg-red-400',
  MetadataUpdated: 'bg-blue-400',
  ProfileUpdated: 'bg-purple-400',
  LearningUpdated: 'bg-cyan-400',
  AutoTradeAuthorized: 'bg-orange-400',
  AutoTradeRevoked: 'bg-orange-400',
  VaultUpdated: 'bg-violet-400',
  AccessDelegated: 'bg-pink-400',
  AccessRevoked: 'bg-pink-400',
  ModuleRegistered: 'bg-teal-400',
  ModuleDeactivated: 'bg-teal-400',
};

const EVENT_GLOW: Record<string, string> = {
  AgentFunded: 'shadow-[0_0_6px_rgba(52,211,153,0.4)]',
  AgentWithdrawn: 'shadow-[0_0_6px_rgba(248,113,113,0.4)]',
  AgentTerminated: 'shadow-[0_0_6px_rgba(248,113,113,0.4)]',
};

function getDotColor(eventName: string) {
  return EVENT_COLORS[eventName] ?? 'bg-zinc-500';
}

function getDotGlow(eventName: string) {
  return EVENT_GLOW[eventName] ?? '';
}

function formatArgs(args: Record<string, unknown>): string[] {
  const entries: string[] = [];
  for (const [key, value] of Object.entries(args)) {
    if (key === 'tokenId') continue;
    const display =
      typeof value === 'bigint' ? value.toString() : String(value ?? '');
    if (display) {
      entries.push(`${key}: ${display}`);
    }
  }
  return entries;
}

export function EventTimeline({ events, loading }: EventTimelineProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="text-zinc-600 mb-2">
          <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-zinc-500 text-sm">No events found</p>
      </div>
    );
  }

  return (
    <div className="relative pl-8">
      {/* Vertical line */}
      <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-zinc-700 via-zinc-800 to-transparent" />

      {events.map((event, index) => {
        const args = formatArgs(event.args);

        return (
          <motion.div
            key={`${event.transactionHash}-${event.eventName}-${index}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="relative pb-6 last:pb-0 group"
          >
            {/* Dot */}
            <div
              className={cn(
                'absolute left-[-20px] top-1.5 w-2.5 h-2.5 rounded-full transition-shadow duration-300',
                getDotColor(event.eventName),
                getDotGlow(event.eventName),
              )}
            />

            <div className="flex flex-wrap items-start gap-2 py-1 -mx-1 px-1 rounded transition-colors duration-200 group-hover:bg-zinc-900/30">
              <Badge variant="outline">{event.eventName}</Badge>

              <span className="text-zinc-500 text-sm tabular-nums">
                {event.timestamp
                  ? formatTimestamp(event.timestamp)
                  : `Block ${event.blockNumber.toString()}`}
              </span>

              <HashDisplay
                hash={event.transactionHash}
                className="ml-auto"
              />
            </div>

            {args.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {args.map((arg) => (
                  <span
                    key={arg}
                    className="text-xs text-zinc-500 bg-zinc-900/80 border border-zinc-800/50 px-2 py-0.5 rounded font-mono"
                  >
                    {arg}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
