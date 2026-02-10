import { Card, CardContent } from '@/components/ui/Card';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { ipfsToHttp } from '@/lib/ipfs';

interface MetadataSectionProps {
  metadata: {
    name: string;
    persona: string;
    voiceHash: string;
    animationURI: string;
    vaultURI: string;
    vaultHash: string;
  };
}

function DataRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center py-3">
      <span className="text-zinc-400 text-sm shrink-0">{label}</span>
      {children}
    </div>
  );
}

function EmptyValue() {
  return <span className="text-zinc-600 text-sm">--</span>;
}

export function MetadataSection({ metadata }: MetadataSectionProps) {
  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          <DataRow label="Name">
            <span className="text-white">{metadata.name || <EmptyValue />}</span>
          </DataRow>

          <div className="flex justify-between items-start py-3">
            <span className="text-zinc-400 text-sm shrink-0">Persona</span>
            <span className="text-zinc-300 text-right ml-4 whitespace-pre-wrap text-sm">
              {metadata.persona || <EmptyValue />}
            </span>
          </div>

          <DataRow label="Voice Hash">
            {metadata.voiceHash ? (
              <HashDisplay hash={metadata.voiceHash} />
            ) : (
              <EmptyValue />
            )}
          </DataRow>

          <DataRow label="Animation URI">
            <span className="text-zinc-300 text-sm font-mono truncate max-w-xs">
              {metadata.animationURI || <EmptyValue />}
            </span>
          </DataRow>

          <DataRow label="Vault URI">
            {metadata.vaultURI ? (
              metadata.vaultURI.startsWith('ipfs://') ? (
                <a
                  href={ipfsToHttp(metadata.vaultURI)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 text-sm font-mono transition-colors"
                >
                  {metadata.vaultURI}
                </a>
              ) : (
                <span className="text-zinc-300 text-sm font-mono">
                  {metadata.vaultURI}
                </span>
              )
            ) : (
              <EmptyValue />
            )}
          </DataRow>

          <DataRow label="Vault Hash">
            {metadata.vaultHash ? (
              <HashDisplay hash={metadata.vaultHash} />
            ) : (
              <EmptyValue />
            )}
          </DataRow>
        </div>
      </CardContent>
    </Card>
  );
}
