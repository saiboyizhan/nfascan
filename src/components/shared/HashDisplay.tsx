import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HashDisplayProps {
  hash: string;
  className?: string;
}

export function HashDisplay({ hash, className }: HashDisplayProps) {
  const [copied, setCopied] = useState(false);

  const truncated =
    hash.length > 18
      ? `${hash.slice(0, 10)}...${hash.slice(-8)}`
      : hash;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-mono text-sm text-zinc-300',
        className,
      )}
    >
      <span className="tabular-nums">{truncated}</span>
      <button
        onClick={handleCopy}
        className={cn(
          'transition-colors cursor-pointer',
          copied ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-300',
        )}
        title="Copy hash"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Check size={14} />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Copy size={14} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </span>
  );
}
