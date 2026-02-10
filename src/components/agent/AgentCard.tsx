import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/Badge';
import { AddressLink } from '@/components/shared/AddressLink';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { cn } from '@/lib/utils';

interface AgentCardProps {
  tokenId: bigint;
  name: string;
  owner: string;
  state: number;
  reputationScore: bigint;
}

export function AgentCard({
  tokenId,
  name,
  owner,
  state,
  reputationScore,
}: AgentCardProps) {
  const displayName = name || `Agent #${tokenId.toString()}`;
  const repNum = Number(reputationScore);
  const repColor = repNum >= 7000 ? 'text-emerald-400' : repNum >= 3000 ? 'text-amber-400' : 'text-red-400';

  return (
    <Link to={`/agent/${tokenId.toString()}`} className="block group">
      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
        <div
          className={cn(
            'relative bg-zinc-950 rounded-lg p-4 h-full transition-all duration-300 overflow-hidden',
            'border border-zinc-800 hover:border-zinc-600',
            'hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]',
          )}
        >
          {/* Gradient top border accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="flex items-start justify-between mb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-[10px] shrink-0">
                  #{tokenId.toString()}
                </Badge>
              </div>
              <h3 className="text-white font-semibold truncate">{displayName}</h3>
            </div>
            <StatusBadge state={state} />
          </div>

          <div className="flex items-center justify-between">
            <AddressLink address={owner} internal className="text-xs" />
            <span className="text-zinc-400 text-xs">
              Rep: <span className={cn('font-medium tabular-nums', repColor)}>{reputationScore.toString()}</span>
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
