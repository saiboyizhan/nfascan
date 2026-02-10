import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onTabChange, className }: TabsProps) {
  return (
    <div
      className={cn(
        'flex gap-1 border-b border-zinc-800 overflow-x-auto',
        className,
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            'relative px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer',
            activeTab === tab
              ? 'text-amber-400'
              : 'text-zinc-400 hover:text-zinc-200',
          )}
        >
          {tab}
          {activeTab === tab && (
            <motion.div
              layoutId="active-tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/80 via-amber-400 to-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
