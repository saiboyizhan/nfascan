import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { Button } from '@/components/ui/Button';
import { fetchIPFS, ipfsToHttp } from '@/lib/ipfs';

interface VaultSectionProps {
  metadata: {
    vaultURI: string;
    vaultHash: string;
  };
}

export function VaultSection({ metadata }: VaultSectionProps) {
  const [ipfsData, setIpfsData] = useState<string | null>(null);
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const handleLoadIPFS = async () => {
    if (!metadata.vaultURI) return;
    setFetching(true);
    setFetchError(null);
    try {
      const data = await fetchIPFS<unknown>(metadata.vaultURI);
      setIpfsData(JSON.stringify(data, null, 2));
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : 'Failed to fetch IPFS data',
      );
    } finally {
      setFetching(false);
    }
  };

  if (!metadata.vaultURI && !metadata.vaultHash) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-zinc-600 mb-2">
            <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25-2.25M12 13.875V7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm">No vault data configured</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="divide-y divide-zinc-800/50">
          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Vault URI</span>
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
              <span className="text-zinc-600 text-sm">--</span>
            )}
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Vault Hash</span>
            {metadata.vaultHash ? (
              <HashDisplay hash={metadata.vaultHash} />
            ) : (
              <span className="text-zinc-600 text-sm">--</span>
            )}
          </div>
        </div>

        {metadata.vaultURI && !ipfsData && (
          <Button
            onClick={handleLoadIPFS}
            disabled={fetching}
            variant="outline"
          >
            {fetching ? 'Loading...' : 'Load IPFS Data'}
          </Button>
        )}

        {fetchError && (
          <p className="text-red-400 text-sm">{fetchError}</p>
        )}

        {ipfsData && (
          <pre className="bg-zinc-900/80 border border-zinc-800/50 p-4 rounded-lg text-sm text-zinc-300 overflow-auto max-h-96 font-mono">
            {ipfsData}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}
