import { Card, CardContent } from '@/components/ui/Card';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { formatBNB } from '@/lib/utils';

interface IdentitySectionProps {
  agent: {
    metadata: {
      name: string;
      persona: string;
      voiceHash: string;
      animationURI: string;
    };
    balance: bigint;
  };
}

export function IdentitySection({ agent }: IdentitySectionProps) {
  const { metadata, balance } = agent;

  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Name</span>
            <span className="text-white text-lg font-medium">{metadata.name || <span className="text-zinc-600 text-sm">--</span>}</span>
          </div>

          <div className="flex justify-between items-start py-3">
            <span className="text-zinc-400 text-sm shrink-0">Persona</span>
            <span className="text-zinc-300 text-right ml-4 whitespace-pre-wrap text-sm">
              {metadata.persona || <span className="text-zinc-600">--</span>}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Voice Hash</span>
            {metadata.voiceHash ? (
              <HashDisplay hash={metadata.voiceHash} />
            ) : (
              <span className="text-zinc-600 text-sm">--</span>
            )}
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Animation URI</span>
            <span className="text-zinc-300 text-sm font-mono truncate max-w-xs">
              {metadata.animationURI || <span className="text-zinc-600">--</span>}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Balance</span>
            <span className="text-emerald-400 font-medium tabular-nums">
              {formatBNB(balance)} BNB
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
