import { cn } from '@/lib/utils';

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none focus:shadow-[0_0_12px_rgba(245,158,11,0.15)] transition-all duration-200 w-full',
        className,
      )}
      {...props}
    />
  );
}
