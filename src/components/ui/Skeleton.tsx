import { cn } from '@/lib/utils';

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded bg-zinc-800/60 animate-shimmer',
        className,
      )}
      style={{
        background: 'linear-gradient(90deg, rgba(39,39,42,0.6) 25%, rgba(63,63,70,0.4) 50%, rgba(39,39,42,0.6) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 2s ease-in-out infinite',
      }}
      {...props}
    />
  );
}
