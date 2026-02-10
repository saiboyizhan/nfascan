import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AddressLink } from '@/components/shared/AddressLink';
import { permissionLabel, formatTimestamp } from '@/lib/utils';
import type { NFAEvent } from '@/lib/events';

interface PermissionsSectionProps {
  tokenId: bigint;
  events: NFAEvent[];
}

interface DelegateInfo {
  delegate: string;
  level: number;
  expiry: bigint;
  active: boolean;
}

function extractDelegates(events: NFAEvent[]): DelegateInfo[] {
  const delegateMap = new Map<string, DelegateInfo>();

  // Process events oldest-first to get final state
  const sorted = [...events].sort((a, b) =>
    a.blockNumber < b.blockNumber ? -1 : a.blockNumber > b.blockNumber ? 1 : 0,
  );

  for (const event of sorted) {
    if (event.eventName === 'AccessDelegated') {
      const delegate = event.args.delegate as string;
      const level = Number(event.args.level ?? 0);
      const expiry = BigInt(String(event.args.expiry ?? '0'));
      if (delegate) {
        delegateMap.set(delegate.toLowerCase(), {
          delegate,
          level,
          expiry,
          active: true,
        });
      }
    } else if (event.eventName === 'AccessRevoked') {
      const delegate = event.args.delegate as string;
      if (delegate) {
        const existing = delegateMap.get(delegate.toLowerCase());
        if (existing) {
          existing.active = false;
        }
      }
    }
  }

  return Array.from(delegateMap.values());
}

export function PermissionsSection({ tokenId: _tokenId, events }: PermissionsSectionProps) {
  const delegates = extractDelegates(events);

  if (delegates.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-zinc-600 mb-2">
            <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm">No active permissions</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          {delegates.map((d) => (
            <div
              key={d.delegate}
              className="flex flex-wrap items-center gap-3 py-3 transition-colors duration-200 hover:bg-zinc-900/30 -mx-2 px-2 rounded-sm"
            >
              <AddressLink address={d.delegate} />
              <Badge variant="outline">{permissionLabel(d.level)}</Badge>
              <span className="text-zinc-500 text-sm tabular-nums">
                {d.expiry > 0n ? formatTimestamp(d.expiry) : 'No expiry'}
              </span>
              <Badge
                variant={d.active ? 'success' : 'danger'}
                className="ml-auto"
              >
                {d.active ? 'Active' : 'Revoked'}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
