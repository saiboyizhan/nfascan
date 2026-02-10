import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  className?: string;
  trend?: 'up' | 'down';
}

function useAnimatedNumber(target: number, duration = 800) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (target === 0) {
      setCurrent(0);
      return;
    }
    const start = performance.now();
    const from = 0;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(from + (target - from) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return current;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  className,
  trend,
}: StatCardProps) {
  const numericValue = typeof value === 'number' ? value : parseInt(value, 10);
  const isNumeric = !isNaN(numericValue) && typeof value === 'number';
  const animatedValue = useAnimatedNumber(isNumeric ? numericValue : 0);

  return (
    <Card className={cn('p-5 group', className)}>
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="p-2.5 bg-amber-500/10 rounded-lg shrink-0 transition-colors duration-300 group-hover:bg-amber-500/15">
            <Icon size={20} className="text-amber-400" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-zinc-400 text-sm">{label}</p>
          <p
            className={cn(
              'text-2xl font-bold mt-0.5 tabular-nums',
              trend === 'up' && 'text-emerald-400',
              trend === 'down' && 'text-red-400',
              !trend && 'text-white',
            )}
          >
            {isNumeric ? animatedValue.toLocaleString() : value}
          </p>
        </div>
      </div>
    </Card>
  );
}
