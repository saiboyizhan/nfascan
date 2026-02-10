import { motion } from 'motion/react';
import { Bot, Activity, Pause, XCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useContractStats } from '@/hooks/useContractStats';
import { useAgentList } from '@/hooks/useAgentList';
import { useAgentEvents } from '@/hooks/useAgentEvents';
import { StatCard } from '@/components/shared/StatCard';
import { EventRow } from '@/components/shared/EventRow';
import { AgentCard } from '@/components/agent/AgentCard';
import { Skeleton } from '@/components/ui/Skeleton';

export function HomePage() {
  const stats = useContractStats();
  const { agents, loading: agentsLoading } = useAgentList(0, 6);
  const { events, loading: eventsLoading } = useAgentEvents();

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative text-center py-16 overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        {/* Radial gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.06) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <motion.h1
            className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            NFAscan
          </motion.h1>
          <motion.p
            className="text-zinc-400 mt-3 text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Non-Fungible Agent Explorer on BSC
          </motion.p>
          <motion.p
            className="text-zinc-500 mt-2 text-sm max-w-md mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Browse, search, and analyze AI Agent NFTs with real-time on-chain data tracking
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))
        ) : (
          <>
            <StatCard label="Total Agents" value={stats.total} icon={Bot} />
            <StatCard label="Active" value={stats.active} icon={Activity} />
            <StatCard label="Paused" value={stats.paused} icon={Pause} />
            <StatCard label="Terminated" value={stats.terminated} icon={XCircle} />
          </>
        )}
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Main content */}
      <section className="grid lg:grid-cols-5 gap-8">
        {/* Latest Agents */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-white">Latest Agents</h2>
            <Link
              to="/agents"
              className="text-sm text-zinc-500 hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {agentsLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        {/* Latest Events */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold text-white">Latest Events</h2>
            <Link
              to="/events"
              className="text-sm text-zinc-500 hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {eventsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-12 rounded" />
              ))}
            </div>
          ) : (
            <div>
              {events.slice(0, 20).map((event, i) => (
                <motion.div
                  key={`${event.transactionHash}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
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
      </section>
    </div>
  );
}
