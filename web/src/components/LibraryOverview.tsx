import { useState } from 'react';
import { ArrowRight, Compass, Layers, Star, Wrench } from 'lucide-react';
import type { ActiveView, Category, Framework } from '../types/library';
import { ContourMotif } from './ContourMotif';
import { PWAInstallButton } from './PWAInstallButton';

interface LibraryOverviewProps {
  categories: Category[];
  frameworks: Framework[];
  customFrameworks: Framework[];
  favoriteIds: string[];
  searchQuery: string;
  onSelectFramework: (slug: string) => void;
  onToggleFavorite: (slug: string) => void;
  onNavigate: (view: ActiveView) => void;
  onClearSearch: () => void;
  onNotify?: (message: string) => void;
}

export function LibraryOverview({
  categories,
  frameworks,
  customFrameworks,
  favoriteIds,
  searchQuery,
  onSelectFramework,
  onToggleFavorite,
  onNavigate,
  onClearSearch,
  onNotify,
}: LibraryOverviewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const q = searchQuery.trim().toLowerCase();

  const allItems = [...frameworks, ...customFrameworks];
  const filtered = allItems.filter((fw) => {
    if (selectedCategory !== 'all' && fw.categoryId !== selectedCategory) return false;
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
  });

  const totalExamples = frameworks.reduce((sum, f) => sum + f.examples.length, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-10 lg:py-10 space-y-10">
      {/* Studio Overview Banner */}
      <section className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-6 lg:p-9">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex items-center gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="inline-block h-[2px] w-7 bg-[#EA580C] dark:bg-[#F97316]" />
            <span>Prompt Engineering Workbench</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{frameworks.length} Frameworks</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{totalExamples} Worked Examples</span>
          </div>

          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            Structured prompting, built to assemble, verify, and test live.
          </h1>

          <p className="text-sm lg:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-xl">
            Browse every pattern in the Master Prompting Library, fill live{' '}
            <code className="font-mono text-xs text-[#EA580C] dark:text-[#FB923C]">[PLACEHOLDER]</code>{' '}
            fields locally, stack multi-framework recipes, and stream live test runs or structured audits on the free-tier Gemini runner.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('wizard')}
              className="inline-flex items-center gap-2 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5" />
              Start Decision Wizard
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recipes')}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Layers className="h-3.5 w-3.5" />
              Open Recipe Stacker
            </button>
            <button
              type="button"
              onClick={() => onNavigate('troubleshooter')}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Wrench className="h-3.5 w-3.5" />
              Debug an Output
            </button>
            <PWAInstallButton variant="hero" onNotify={onNotify} />
          </div>
        </div>

        <ContourMotif className="pointer-events-none hidden md:block absolute -right-8 top-1/2 -translate-y-1/2 h-80 w-80 opacity-85" />
      </section>

      {/* Category Filter Bar */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100">
              Framework Catalog
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {q
                ? `Showing ${filtered.length} matches for "${searchQuery}"`
                : 'Select any framework to open the interactive placeholder builder and worked examples.'}
            </p>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto p-1 rounded-lg bg-zinc-200/70 dark:bg-[#141418]">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-white dark:bg-[#23232B] text-zinc-950 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              All ({allItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white dark:bg-[#23232B] text-zinc-950 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedCategory('custom')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'custom'
                  ? 'bg-white dark:bg-[#23232B] text-zinc-950 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              Custom ({customFrameworks.length})
            </button>
          </div>
        </div>

        {/* Framework Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((fw) => {
              const cat = categories.find((c) => c.id === fw.categoryId);
              const isFav = favoriteIds.includes(fw.slug);

              return (
                <article
                  key={fw.slug}
                  onClick={() => onSelectFramework(fw.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectFramework(fw.slug);
                    }
                  }}
                  className="group flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-5 hover:border-[#EA580C]/60 dark:hover:border-[#F97316]/60 transition-colors cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[15px] font-semibold leading-snug text-zinc-950 dark:text-zinc-100 group-hover:text-[#EA580C] dark:group-hover:text-[#FB923C] transition-colors">
                        {fw.title}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(fw.slug);
                        }}
                        aria-label={isFav ? `Remove ${fw.title} from saved` : `Save ${fw.title}`}
                        className="shrink-0 p-1 -mr-1 -mt-1 rounded text-zinc-400 hover:text-[#F97316] transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            isFav ? 'fill-[#F97316] text-[#F97316]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {fw.whenToUse}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-[#1E1E25] flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5 truncate font-mono tabular-nums">
                      <span className="font-sans">
                        {cat ? `${cat.number} ${cat.shortName}` : 'Custom Sandbox'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{fw.examples.length} ex</span>
                      <span aria-hidden="true">·</span>
                      <span>{fw.placeholders.length} fields</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-[#EA580C] dark:group-hover:text-[#F97316] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              No frameworks matched your filter.
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Try a broader search term or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                onClearSearch();
              }}
              className="inline-flex items-center rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
            >
              Reset Catalog Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
