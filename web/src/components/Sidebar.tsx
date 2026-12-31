import { useEffect, useRef } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Download,
  Moon,
  Search,
  Star,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { ActiveView, Category, Framework } from '../types/library';
import { PWAInstallButton } from './PWAInstallButton';

interface SidebarProps {
  categories: Category[];
  frameworks: Framework[];
  customFrameworks: Framework[];
  favoriteIds: string[];
  activeView: ActiveView;
  selectedSlug: string | null;
  searchQuery: string;
  onlyFavorites: boolean;
  collapsedCategories: Record<string, boolean>;
  theme: 'dark' | 'light';
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onSearchChange: (q: string) => void;
  onToggleOnlyFavorites: () => void;
  onToggleCategory: (catId: string) => void;
  onSelectFramework: (slug: string) => void;
  onNavigate: (view: ActiveView) => void;
  onToggleTheme: () => void;
  onExportBackup: () => void;
  onImportBackup: (fileText: string) => void;
  onNotify?: (message: string) => void;
}

export function Sidebar({
  categories,
  frameworks,
  customFrameworks,
  favoriteIds,
  activeView,
  selectedSlug,
  searchQuery,
  onlyFavorites,
  collapsedCategories,
  theme,
  isMobileOpen,
  onCloseMobile,
  onSearchChange,
  onToggleOnlyFavorites,
  onToggleCategory,
  onSelectFramework,
  onNavigate,
  onToggleTheme,
  onExportBackup,
  onImportBackup,
  onNotify,
}: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const q = searchQuery.trim().toLowerCase();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (e.key === '/' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const matchesFilter = (fw: Framework) => {
    if (onlyFavorites && !favoriteIds.includes(fw.slug)) return false;
    if (!q) return true;
    return (
      fw.title.toLowerCase().includes(q) ||
      fw.whenToUse.toLowerCase().includes(q) ||
      fw.template.toLowerCase().includes(q) ||
      fw.shortTag.toLowerCase().includes(q) ||
      fw.examples.some(
        (ex) =>
          ex.title.toLowerCase().includes(q) ||
          ex.domain.toLowerCase().includes(q) ||
          ex.body.toLowerCase().includes(q)
      )
    );
  };

  const filteredCore = frameworks.filter(matchesFilter);
  const filteredCustom = customFrameworks.filter(matchesFilter);

  const sidebarContent = (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0E0E11]">
      {/* Search + Favorites Toggle */}
      <div className="p-3.5 border-b border-zinc-200 dark:border-[#26262E] space-y-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search 21 frameworks... (press /)"
            aria-label="Search frameworks and examples"
            className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] pl-8 pr-7 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-md bg-zinc-200/70 dark:bg-[#16161B]">
          <button
            type="button"
            onClick={() => onlyFavorites && onToggleOnlyFavorites()}
            className={`flex-1 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              !onlyFavorites
                ? 'bg-white dark:bg-[#23232B] text-zinc-900 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            All ({frameworks.length + customFrameworks.length})
          </button>
          <button
            type="button"
            onClick={() => !onlyFavorites && onToggleOnlyFavorites()}
            className={`flex-1 inline-flex items-center justify-center gap-1 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              onlyFavorites
                ? 'bg-white dark:bg-[#23232B] text-zinc-900 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Star className="h-3 w-3" />
            Saved ({favoriteIds.length})
          </button>
        </div>
      </div>

      {/* Mobile Primary Views */}
      <div className="md:hidden border-b border-zinc-200 dark:border-[#26262E] px-3 py-2 flex flex-wrap gap-1.5">
        {(
          [
            ['overview', 'Library'],
            ['wizard', 'Wizard'],
            ['recipes', 'Recipes'],
            ['troubleshooter', 'Debug'],
            ['cheatsheet', 'Cheat Sheet'],
          ] as [ActiveView, string][]
        ).map(([viewId, label]) => (
          <button
            key={viewId}
            type="button"
            onClick={() => {
              onNavigate(viewId);
              onCloseMobile();
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
              activeView === viewId
                ? 'bg-[#EA580C] dark:bg-[#F97316] text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-[#1B1B22]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Scrollable Framework Tree */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
        {categories.map((cat) => {
          const items = filteredCore.filter((fw) => fw.categoryId === cat.id);
          if ((q || onlyFavorites) && items.length === 0) return null;
          const isCollapsed = Boolean(collapsedCategories[cat.id]) && !q;

          return (
            <div key={cat.id}>
              <button
                type="button"
                onClick={() => onToggleCategory(cat.id)}
                className="flex w-full items-center justify-between px-2 py-1 text-left text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <span className="truncate">
                  {cat.number}. {cat.shortName}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                  {items.length}
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              {!isCollapsed && (
                <ul className="mt-1 space-y-0.5">
                  {items.map((fw) => {
                    const isSelected = activeView === 'framework' && selectedSlug === fw.slug;
                    const isFav = favoriteIds.includes(fw.slug);
                    return (
                      <li key={fw.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectFramework(fw.slug);
                            onCloseMobile();
                          }}
                          className={`group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#EA580C]/12 dark:bg-[#F97316]/15 text-[#EA580C] dark:text-[#FB923C] font-medium'
                              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-[#19191F] hover:text-zinc-950 dark:hover:text-white'
                          }`}
                        >
                          <span className="truncate">{fw.title.replace(/\s*\([^)]*\)$/, '')}</span>
                          {isFav && (
                            <Star className="h-3 w-3 shrink-0 fill-[#F97316] text-[#F97316]" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}

        {/* My Custom Prompts Section */}
        <div className="pt-2 border-t border-zinc-200 dark:border-[#26262E]">
          <div className="flex items-center justify-between px-2 py-1">
            <button
              type="button"
              onClick={() => {
                onNavigate('custom');
                onCloseMobile();
              }}
              className={`text-xs font-semibold transition-colors cursor-pointer ${
                activeView === 'custom'
                  ? 'text-[#EA580C] dark:text-[#F97316]'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              My Custom Prompts
            </button>
            <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
              {filteredCustom.length}
            </span>
          </div>

          {filteredCustom.length > 0 ? (
            <ul className="mt-1 space-y-0.5">
              {filteredCustom.map((fw) => {
                const isSelected = activeView === 'framework' && selectedSlug === fw.slug;
                return (
                  <li key={fw.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectFramework(fw.slug);
                        onCloseMobile();
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#EA580C]/12 dark:bg-[#F97316]/15 text-[#EA580C] dark:text-[#FB923C] font-medium'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-[#19191F]'
                      }`}
                    >
                      <span className="truncate">{fw.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-2.5 py-2 text-xs text-zinc-500">
              {q || onlyFavorites ? 'No matching custom prompts.' : 'No custom drafts yet.'}
            </p>
          )}
        </div>

        {filteredCore.length === 0 && filteredCustom.length === 0 && (
          <div className="px-2.5 py-6 text-center space-y-2">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              No frameworks match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                if (onlyFavorites) onToggleOnlyFavorites();
              }}
              className="text-xs font-medium text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Bottom Workspace Utility Bar */}
      <div className="border-t border-zinc-200 dark:border-[#26262E] p-3 space-y-2.5">
        <PWAInstallButton variant="sidebar" onNotify={onNotify} />

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-[#19191F] transition-colors cursor-pointer whitespace-nowrap"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onExportBackup}
              title="Export custom prompts & presets JSON"
              aria-label="Export workspace backup"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-[#19191F] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import workspace backup JSON"
              aria-label="Import workspace backup"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-[#19191F] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  if (typeof reader.result === 'string') {
                    onImportBackup(reader.result);
                  }
                };
                reader.readAsText(file);
                e.target.value = '';
              }}
            />
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="no-print hidden lg:block h-[calc(100vh-3.5rem)] sticky top-14">
        {sidebarContent}
      </div>

      {isMobileOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
