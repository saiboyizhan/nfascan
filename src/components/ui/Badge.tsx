import { cn } from '@/lib/utils';

const variants = {
  default: 'bg-amber-500/15 text-amber-400 border border-amber-500/25 shadow-[0_0_8px_rgba(245,158,11,0.08)]',
  success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shadow-[0_0_8px_rgba(16,185,129,0.08)]',
  danger: 'bg-red-500/15 text-red-400 border border-red-500/25 shadow-[0_0_8px_rgba(239,68,68,0.08)]',
  outline: 'bg-transparent text-zinc-300 border border-zinc-600 hover:border-zinc-500',
  info: 'bg-blue-500/15 text-blue-400 border border-blue-500/25 shadow-[0_0_8px_rgba(59,130,246,0.08)]',
} as const;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

export function Badge({
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'px-2.5 py-0.5 text-xs font-medium rounded-full inline-flex items-center gap-1 transition-colors duration-200',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
