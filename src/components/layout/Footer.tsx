import { Cpu } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Cpu size={14} className="text-amber-400" />
            </div>
            <span className="text-zinc-300 text-sm font-medium">NFAscan</span>
            <span className="text-zinc-600 text-xs">v0.1.0</span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm"
            >
              GitHub
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm"
            >
              Twitter
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm"
            >
              Telegram
            </a>
          </div>

          {/* Info */}
          <p className="text-zinc-500 text-xs">
            Built for BAP-578 on BSC
          </p>
        </div>
      </div>
    </footer>
  );
}
