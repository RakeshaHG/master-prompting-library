import { Menu, Plus } from 'lucide-react';
import type { ActiveView } from '../types/library';

interface TopBarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenNewPrompt: () => void;
  onToggleMobileSidebar: () => void;
}

const NAV_ITEMS: { id: ActiveView; label: string }[] = [
  { id: 'overview', label: 'Library' },
  { id: 'wizard', label: 'Decision Wizard' },
  { id: 'recipes', label: 'Recipe Stacker' },
  { id: 'troubleshooter', label: 'Troubleshooter' },
  { id: 'cheatsheet', label: 'Cheat Sheet' },
];

export function TopBar({
  activeView,
  onNavigate,
  onOpenNewPrompt,
  onToggleMobileSidebar,
}: TopBarProps) {
  return (
    <header className="no-print sticky top-0 z-30 h-14 border-b border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7]/95 dark:bg-[#0B0B0D]/95 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between gap-8 px-4 lg:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            aria-label="Toggle library sidebar"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-[#1A1A20] transition-colors"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="font-display text-base font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5] hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Master Prompting Library
          </button>
        </div>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary workbench views"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id ||
              (item.id === 'overview' && activeView === 'framework');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#EA580C] dark:text-[#F97316]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#EA580C] dark:bg-[#F97316]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenNewPrompt}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New Prompt
          </button>
        </div>
      </div>
    </header>
  );
}
