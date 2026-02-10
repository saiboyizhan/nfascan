import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  state: number;
  className?: string;
}

const STATE_MAP: Record<
  number,
  { variant: 'success' | 'default' | 'danger'; text: string }
> = {
  0: { variant: 'success', text: 'Active' },
  1: { variant: 'default', text: 'Paused' },
  2: { variant: 'danger', text: 'Terminated' },
};

export function StatusBadge({ state, className }: StatusBadgeProps) {
  const config = STATE_MAP[state] ?? { variant: 'outline' as const, text: 'Unknown' };
  const isActive = state === 0;

  return (
    <Badge variant={config.variant} className={cn('gap-1.5', className)}>
      {isActive && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
      )}
      {config.text}
    </Badge>
  );
}
