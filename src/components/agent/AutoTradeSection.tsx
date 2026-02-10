import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatBNB, formatTimestamp, cn } from '@/lib/utils';

interface AutoTradeSectionProps {
  autoTrade: {
    authorized: boolean;
    maxAmountPerTrade: bigint;
    maxDailyAmount: bigint;
    dailyUsed: bigint;
    lastResetDay: bigint;
    expiresAt: bigint;
  };
}

export function AutoTradeSection({ autoTrade }: AutoTradeSectionProps) {
  const now = BigInt(Math.floor(Date.now() / 1000));
  const isExpired = autoTrade.expiresAt > 0n && autoTrade.expiresAt < now;
  const dailyPct =
    autoTrade.maxDailyAmount > 0n
      ? Number((autoTrade.dailyUsed * 100n) / autoTrade.maxDailyAmount)
      : 0;

  if (!autoTrade.authorized) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="text-zinc-600 mb-3">
            <svg className="w-8 h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </div>
          <Badge variant="danger">Not Authorized</Badge>
          <p className="text-zinc-500 mt-3 text-sm">Auto-trade is not enabled for this agent.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <div className="divide-y divide-zinc-800/50">
          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Status</span>
            <Badge variant="success">Authorized</Badge>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Max Per Trade</span>
            <span className="text-white font-medium tabular-nums">
              {formatBNB(autoTrade.maxAmountPerTrade)} BNB
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Max Daily</span>
            <span className="text-white font-medium tabular-nums">
              {formatBNB(autoTrade.maxDailyAmount)} BNB
            </span>
          </div>

          <div className="py-3 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 text-sm">Daily Used</span>
              <span className="text-white font-medium tabular-nums">
                {formatBNB(autoTrade.dailyUsed)} BNB
                <span className="text-zinc-500 text-xs ml-1">({Math.min(dailyPct, 100)}%)</span>
              </span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-500',
                  dailyPct >= 90 ? 'bg-red-400' : dailyPct >= 70 ? 'bg-amber-400' : 'bg-emerald-400',
                )}
                style={{ width: `${Math.min(dailyPct, 100)}%` }}
              />
            </div>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="text-zinc-400 text-sm">Expires</span>
            {isExpired ? (
              <Badge variant="danger">Expired</Badge>
            ) : autoTrade.expiresAt === 0n ? (
              <span className="text-zinc-500 text-sm">No expiry</span>
            ) : (
              <span className="text-zinc-300 text-sm tabular-nums">
                {formatTimestamp(autoTrade.expiresAt)}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
