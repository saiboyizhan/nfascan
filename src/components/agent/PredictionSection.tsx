import { Card, CardContent } from '@/components/ui/Card';
import { HashDisplay } from '@/components/shared/HashDisplay';
import { ReputationGauge } from '@/components/charts/ReputationGauge';
import { cn } from '@/lib/utils';

interface PredictionSectionProps {
  profile: {
    totalPredictions: bigint;
    correctPredictions: bigint;
    styleRoot: string;
    reputationScore: bigint;
  };
}

export function PredictionSection({ profile }: PredictionSectionProps) {
  const total = Number(profile.totalPredictions);
  const correct = Number(profile.correctPredictions);
  const accuracy = total > 0 ? ((correct / total) * 100).toFixed(1) + '%' : '--';
  const accNum = total > 0 ? (correct / total) * 100 : 0;

  return (
    <Card>
      <CardContent className="space-y-6">
        <div className="flex justify-center py-4">
          <ReputationGauge
            score={Number(profile.reputationScore)}
            maxScore={10000}
            size={160}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg p-4">
            <p className="text-zinc-400 text-xs uppercase tracking-wider">Total Predictions</p>
            <p className="text-white text-2xl font-bold mt-1 tabular-nums">
              {profile.totalPredictions.toString()}
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg p-4">
            <p className="text-zinc-400 text-xs uppercase tracking-wider">Correct</p>
            <p className="text-white text-2xl font-bold mt-1 tabular-nums">
              {profile.correctPredictions.toString()}
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg p-4">
            <p className="text-zinc-400 text-xs uppercase tracking-wider">Accuracy</p>
            <p className={cn(
              'text-2xl font-bold mt-1 tabular-nums',
              total === 0 ? 'text-zinc-600' : accNum >= 50 ? 'text-emerald-400' : 'text-red-400',
            )}>
              {accuracy}
            </p>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg p-4">
            <p className="text-zinc-400 text-xs uppercase tracking-wider">Reputation</p>
            <p className="text-white text-2xl font-bold mt-1 tabular-nums">
              {profile.reputationScore.toString()}{' '}
              <span className="text-zinc-500 text-sm font-normal">/ 10k</span>
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-t border-zinc-800/50">
          <span className="text-zinc-400 text-sm">Style Root</span>
          {profile.styleRoot ? (
            <HashDisplay hash={profile.styleRoot} />
          ) : (
            <span className="text-zinc-600 text-sm">--</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
