import { useState, useEffect, useRef } from 'react';
import type { NFAEvent } from '@/lib/events';
import { getAgentEvents, getLatestEvents } from '@/lib/events';

// Simple in-memory event cache by key
const eventCache = new Map<string, { events: NFAEvent[]; ts: number }>();
const CACHE_TTL = 30_000; // 30 seconds

export function useAgentEvents(tokenId?: string) {
  const [events, setEvents] = useState<NFAEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchIdRef = useRef(0);

  useEffect(() => {
    const fetchId = ++fetchIdRef.current;
    setLoading(true);
    setError(null);

    const cacheKey = tokenId ?? '__latest__';
    const cached = eventCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      setEvents(cached.events);
      setLoading(false);
      return;
    }

    const fetchEvents = tokenId
      ? getAgentEvents(BigInt(tokenId))
      : getLatestEvents();

    fetchEvents
      .then((result) => {
        if (fetchId !== fetchIdRef.current) return;
        const sorted = [...result].sort((a, b) =>
          a.blockNumber > b.blockNumber ? -1 : a.blockNumber < b.blockNumber ? 1 : 0,
        );
        eventCache.set(cacheKey, { events: sorted, ts: Date.now() });
        setEvents(sorted);
      })
      .catch((err) => {
        if (fetchId !== fetchIdRef.current) return;
        setError(err instanceof Error ? err.message : 'Failed to load events');
      })
      .finally(() => {
        if (fetchId === fetchIdRef.current) setLoading(false);
      });

    return () => {
      // fetchIdRef increment handles cancellation
    };
  }, [tokenId]);

  return { events, loading, error };
}
