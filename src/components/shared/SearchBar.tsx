import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  className?: string;
  placeholder?: string;
}

export function SearchBar({
  className,
  placeholder = 'Search address or token ID...',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (trimmed.startsWith('0x') && trimmed.length === 42) {
      navigate(`/address/${trimmed}`);
    } else if (/^\d+$/.test(trimmed)) {
      navigate(`/agent/${trimmed}`);
    }

    setQuery('');
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative group', className)}>
      <Search
        size={16}
        className={cn(
          'absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200',
          focused ? 'text-amber-400' : 'text-zinc-500',
        )}
      />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-9 pr-9 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none focus:shadow-[0_0_12px_rgba(245,158,11,0.15)] transition-all duration-200"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
        >
          <X size={14} />
        </button>
      )}
    </form>
  );
}
