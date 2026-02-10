import { motion } from 'motion/react';

interface ReputationGaugeProps {
  score: number;
  maxScore?: number;
  size?: number;
}

export function ReputationGauge({
  score,
  maxScore = 10000,
  size = 120,
}: ReputationGaugeProps) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(score / maxScore, 1);
  const offset = circumference * (1 - ratio);
  const center = size / 2;

  // Color based on score ratio
  const scoreColor =
    ratio >= 0.7 ? 'text-emerald-400' : ratio >= 0.3 ? 'text-amber-400' : 'text-red-400';
  const glowColor =
    ratio >= 0.7
      ? 'drop-shadow(0 0 6px rgba(52,211,153,0.3))'
      : ratio >= 0.3
        ? 'drop-shadow(0 0 6px rgba(245,158,11,0.3))'
        : 'drop-shadow(0 0 6px rgba(248,113,113,0.3))';

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        style={{ filter: glowColor }}
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-zinc-800"
          strokeWidth={strokeWidth}
        />
        {/* Foreground arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          className={scoreColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-white font-bold text-lg leading-none tabular-nums">
          {score.toLocaleString()}
        </span>
        <span className="text-zinc-500 text-xs mt-0.5">
          / {maxScore.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
