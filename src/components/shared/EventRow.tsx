import { Link } from 'react-router';
import { Badge } from '@/components/ui/Badge';
import { HashDisplay } from './HashDisplay';
import { timeAgo } from '@/lib/utils';

type BadgeVariant = NonNullable<React.ComponentProps<typeof Badge>['variant']>;

const EVENT_COLORS: Record<string, BadgeVariant> = {
  Transfer: 'outline',
  Funded: 'success',
  Withdrawn: 'danger',
  Paused: 'default',
  Unpaused: 'default',
  Terminated: 'danger',
  MetadataUpdated: 'outline',
  ProfileUpdated: 'outline',
  LearningUpdated: 'outline',
  AutoTradeEnabled: 'default',
  AutoTradeDisabled: 'default',
  VaultDeposited: 'outline',
  VaultWithdrawn: 'outline',
  AccessGranted: 'outline',
  AccessRevoked: 'outline',
  ModuleAdded: 'outline',
  ModuleRemoved: 'outline',
};

interface EventRowProps {
  event: {
    eventName: string;
    tokenId: string | number;
    blockNumber: number;
    transactionHash: string;
    args: Record<string, unknown>;
    timestamp?: number | bigint;
  };
}

export function EventRow({ event }: EventRowProps) {
  const variant = EVENT_COLORS[event.eventName] ?? 'outline';

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-zinc-800/80 py-3 text-sm transition-colors duration-200 hover:bg-zinc-900/50 -mx-2 px-2 rounded-sm">
      <Badge variant={variant} className="shrink-0">
        {event.eventName}
      </Badge>

      <Link
        to={`/agent/${event.tokenId}`}
        className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
      >
        Agent #{String(event.tokenId)}
      </Link>

      {event.timestamp != null && (
        <span className="text-zinc-500">{timeAgo(event.timestamp)}</span>
      )}

      <span className="text-zinc-600 hidden sm:inline tabular-nums">
        Block {event.blockNumber}
      </span>

      <HashDisplay hash={event.transactionHash} className="ml-auto" />
    </div>
  );
}
