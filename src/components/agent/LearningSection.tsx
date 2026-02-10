import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { formatTimestamp, cn, timeAgo } from '@/lib/utils';
import { getLearningRootHistory } from '@/lib/events';
import type { NFAEvent } from '@/lib/events';

interface LearningSectionProps {
  tokenId: bigint;
  learning: {
    totalInteractions: bigint;
    successfulOutcomes: bigint;
    learningRoot: string;
    lastUpdated: bigint;
  };
}

export function LearningSection({ tokenId, learning }: LearningSectionProps) {
  const [history, setHistory] = useState<NFAEvent[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const total = Number(learning.totalInteractions);
  const successful = Number(learning.successfulOutcomes);
  const rate = total > 0 ? (successful / total) * 100 : 0;
  const rateStr = total > 0 ? rate.toFixed(1) + '%' : '--';
  const lastUpdatedStr =
    learning.lastUpdated === 0n ? 'Never' : formatTimestamp(learning.lastUpdated);

  useEffect(() => {
    setLoadingHistory(true);
    getLearningRootHistory(tokenId)
      .then((events) => setHistory(events))
      .catch(() => setHistory([]))
      .finally(() => setLoadingHistory(false));
  }, [tokenId]);

  if (total === 0 && !learning.learningRoot) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-zinc-600 mb-2">
            <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm">No learning data recorded yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Learning Root</span>
            {learning.learningRoot ? (
              <HashDisplay hash={learning.learningRoot} />
            ) : (
              <span className="text-zinc-600 text-sm">--</span>
            )}
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Total Interactions</span>
            <span className="text-white font-medium tabular-nums">
              {learning.totalInteractions.toString()}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Successful Outcomes</span>
            <span className="text-white font-medium tabular-nums">
              {learning.successfulOutcomes.toString()}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Success Rate</span>
            <span
              className={cn(
                'font-medium tabular-nums',
                total === 0
                  ? 'text-zinc-600'
                  : rate >= 50
                    ? 'text-emerald-400'
                    : 'text-red-400',
              )}
            >
              {rateStr}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Last Updated</span>
            <span className="text-zinc-300 text-sm">{lastUpdatedStr}</span>
          </div>
        </div>

        {/* Learning Root History */}
        {history.length > 0 && (
          <div className="mt-6 pt-6 border-t border-zinc-800/50">
            <h3 className="text-sm font-semibold text-white mb-3">Learning Root History</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {history.map((event, idx) => (
                <div
                  key={`${event.transactionHash}-${idx}`}
                  className="flex items-start justify-between gap-4 p-2 rounded hover:bg-zinc-900/50 transition-colors text-xs"
                >
                  <div className="flex-1 min-w-0">
                    <HashDisplay
                      hash={typeof event.args.newRoot === 'string' ? event.args.newRoot : '0x'}
                      className="text-xs"
                    />
                    <div className="text-zinc-600 text-[10px] mt-0.5">
                      Block {event.blockNumber.toString()}
                    </div>
                  </div>
                  <span className="text-zinc-500 text-[10px] shrink-0">
                    {event.timestamp ? timeAgo(event.timestamp) : '--'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {loadingHistory && history.length === 0 && (
          <div className="mt-6 pt-6 border-t border-zinc-800/50 text-center text-xs text-zinc-600">
            Loading history...
          </div>
        )}
      </CardContent>
    </Card>
  );
}
