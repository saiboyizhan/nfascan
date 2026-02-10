export const IPFS_GATEWAYS = [
  'https://ipfs.io/ipfs/',
  'https://cloudflare-ipfs.com/ipfs/',
  'https://gateway.pinata.cloud/ipfs/',
];

// Simple in-memory cache for IPFS fetches
const ipfsCache = new Map<string, { data: unknown; ts: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCached<T>(key: string): T | undefined {
  const entry = ipfsCache.get(key);
  if (!entry) return undefined;
  if (Date.now() - entry.ts > CACHE_TTL) {
    ipfsCache.delete(key);
    return undefined;
  }
  return entry.data as T;
}

function setCache(key: string, data: unknown) {
  ipfsCache.set(key, { data, ts: Date.now() });
  // Evict old entries if cache grows too large
  if (ipfsCache.size > 200) {
    const oldest = ipfsCache.keys().next().value;
    if (oldest) ipfsCache.delete(oldest);
  }
}

export function ipfsToHttp(uri: string): string {
  if (!uri.startsWith('ipfs://')) return uri;
  const cid = uri.slice(7);
  return `${IPFS_GATEWAYS[0]}${cid}`;
}

const FETCH_TIMEOUT = 8_000; // 8 seconds

export async function fetchIPFS<T>(uri: string): Promise<T> {
  const cached = getCached<T>(uri);
  if (cached !== undefined) return cached;

  if (!uri.startsWith('ipfs://')) {
    const res = await fetch(uri, { signal: AbortSignal.timeout(FETCH_TIMEOUT) });
    if (!res.ok) throw new Error(`Failed to fetch ${uri}: ${res.status}`);
    const data = (await res.json()) as T;
    setCache(uri, data);
    return data;
  }

  const cid = uri.slice(7);

  for (const gateway of IPFS_GATEWAYS) {
    try {
      const res = await fetch(`${gateway}${cid}`, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT),
      });
      if (res.ok) {
        const data = (await res.json()) as T;
        setCache(uri, data);
        return data;
      }
    } catch {
      // try next gateway
    }
  }

  throw new Error(`Failed to fetch IPFS content: ${uri}`);
}
