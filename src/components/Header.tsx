import { RotateCcw } from 'lucide-react';

export type ActiveView = 'chat' | 'catalog' | 'guardrails';

interface HeaderProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onNewConversation: () => void;
  hasMessages: boolean;
}

export function Header({
  activeView,
  onSelectView,
  onNewConversation,
  hasMessages,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-3.5 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectView('chat');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#0F2C59] whitespace-nowrap shrink-0"
        >
          PERONHUB BOT
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onSelectView('chat')}
            className={`border-b-2 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'chat'
                ? 'border-[#0F2C59] text-[#0F2C59] font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Percakapan
          </button>
          <button
            type="button"
            onClick={() => onSelectView('catalog')}
            className={`border-b-2 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'catalog'
                ? 'border-[#0F2C59] text-[#0F2C59] font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Katalog Layanan
          </button>
          <button
            type="button"
            onClick={() => onSelectView('guardrails')}
            className={`border-b-2 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'guardrails'
                ? 'border-[#0F2C59] text-[#0F2C59] font-semibold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Panduan Batasan
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onNewConversation}
            disabled={!hasMessages}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#0F2C59] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2C59] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Percakapan Baru</span>
          </button>
        </div>
      </div>

      {/* Mobile secondary compact tab row */}
      <nav
        aria-label="Navigasi seluler"
        className="flex border-t border-slate-100 bg-slate-50/90 px-2 md:hidden"
      >
        <button
          type="button"
          onClick={() => onSelectView('chat')}
          className={`flex-1 min-h-[42px] py-2 text-center text-xs font-medium whitespace-nowrap transition-colors ${
            activeView === 'chat'
              ? 'border-b-2 border-[#0F2C59] text-[#0F2C59] font-semibold bg-white'
              : 'text-slate-600'
          }`}
        >
          Percakapan
        </button>
        <button
          type="button"
          onClick={() => onSelectView('catalog')}
          className={`flex-1 min-h-[42px] py-2 text-center text-xs font-medium whitespace-nowrap transition-colors ${
            activeView === 'catalog'
              ? 'border-b-2 border-[#0F2C59] text-[#0F2C59] font-semibold bg-white'
              : 'text-slate-600'
          }`}
        >
          Katalog Layanan
        </button>
        <button
          type="button"
          onClick={() => onSelectView('guardrails')}
          className={`flex-1 min-h-[42px] py-2 text-center text-xs font-medium whitespace-nowrap transition-colors ${
            activeView === 'guardrails'
              ? 'border-b-2 border-[#0F2C59] text-[#0F2C59] font-semibold bg-white'
              : 'text-slate-600'
          }`}
        >
          Panduan Batasan
        </button>
      </nav>
    </header>
  );
}
