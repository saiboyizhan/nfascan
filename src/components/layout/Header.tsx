import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Cpu } from 'lucide-react';
import { SearchBar } from '@/components/shared/SearchBar';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/agents', label: 'Agents' },
  { to: '/events', label: 'Events' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="h-16 max-w-7xl mx-auto px-4 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
            <Cpu size={18} className="text-amber-400" />
          </div>
          <div className="flex items-center gap-0">
            <span className="text-amber-400">NFA</span>
            <span className="text-white">scan</span>
          </div>
        </Link>

        <div className="flex-1 max-w-md mx-auto hidden sm:block">
          <SearchBar placeholder="Search by address or token ID..." />
        </div>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-1 text-sm shrink-0">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'px-3 py-1.5 rounded-md transition-colors',
                isActive(link.to)
                  ? 'text-amber-400 bg-amber-400/10'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-zinc-800 bg-black/95 backdrop-blur-md">
          <div className="px-4 py-3">
            <SearchBar placeholder="Search..." />
          </div>
          <nav className="px-4 pb-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-3 py-2 rounded-md text-sm transition-colors',
                  isActive(link.to)
                    ? 'text-amber-400 bg-amber-400/10'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
