import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AddressLink } from '@/components/shared/AddressLink';
import type { NFAEvent } from '@/lib/events';

interface MemorySectionProps {
  tokenId: bigint;
  events: NFAEvent[];
}

interface ModuleInfo {
  moduleAddress: string;
  blockNumber: bigint;
  active: boolean;
}

function extractModules(events: NFAEvent[]): ModuleInfo[] {
  const moduleMap = new Map<string, ModuleInfo>();

  const sorted = [...events].sort((a, b) =>
    a.blockNumber < b.blockNumber ? -1 : a.blockNumber > b.blockNumber ? 1 : 0,
  );

  for (const event of sorted) {
    if (event.eventName === 'ModuleRegistered') {
      const addr = event.args.module as string;
      if (addr) {
        moduleMap.set(addr.toLowerCase(), {
          moduleAddress: addr,
          blockNumber: event.blockNumber,
          active: true,
        });
      }
    } else if (event.eventName === 'ModuleDeactivated') {
      const addr = event.args.module as string;
      if (addr) {
        const existing = moduleMap.get(addr.toLowerCase());
        if (existing) {
          existing.active = false;
        }
      }
    }
  }

  return Array.from(moduleMap.values());
}

export function MemorySection({ tokenId: _tokenId, events }: MemorySectionProps) {
  const modules = extractModules(events);

  if (modules.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-zinc-600 mb-2">
            <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm">No memory modules registered</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          {modules.map((m) => (
            <div
              key={m.moduleAddress}
              className="flex flex-wrap items-center gap-3 py-3 transition-colors duration-200 hover:bg-zinc-900/30 -mx-2 px-2 rounded-sm"
            >
              <AddressLink address={m.moduleAddress} />
              <span className="text-zinc-500 text-sm tabular-nums">
                Block {m.blockNumber.toString()}
              </span>
              <Badge
                variant={m.active ? 'success' : 'danger'}
                className="ml-auto"
              >
                {m.active ? 'Active' : 'Deactivated'}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
