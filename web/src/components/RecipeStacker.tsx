import { useState } from 'react';
import { ArrowRight, Layers, Plus, X } from 'lucide-react';
import type { CombinationRecipe, Framework } from '../types/library';

interface RecipeStackerProps {
  recipes: CombinationRecipe[];
  allFrameworks: Framework[];
  onSelectFramework: (slug: string) => void;
  onLaunchStack: (
    name: string,
    slugs: string[],
    connectorType: 'parallel' | 'sequential',
    bestFor: string
  ) => void;
}

export function RecipeStacker({
  recipes,
  allFrameworks,
  onSelectFramework,
  onLaunchStack,
}: RecipeStackerProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'co-star',
    'reflexion',
  ]);
  const [connectorType, setConnectorType] = useState<'parallel' | 'sequential'>('sequential');
  const [stackName, setStackName] = useState('');
  const [pickerSlug, setPickerSlug] = useState<string>(allFrameworks[0]?.slug || '');

  const getFw = (slug: string) => allFrameworks.find((f) => f.slug === slug);

  const handleAddSlug = () => {
    if (!pickerSlug || selectedSlugs.includes(pickerSlug) || selectedSlugs.length >= 4) return;
    setSelectedSlugs((prev) => [...prev, pickerSlug]);
  };

  const handleRemoveSlug = (slug: string) => {
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
  };

  const handleBuildCustomStack = () => {
    if (selectedSlugs.length < 2) return;
    const defaultName = selectedSlugs
      .map((s) => getFw(s)?.title.replace(/\s*\([^)]*\)$/, '') || s)
      .join(connectorType === 'sequential' ? ' → ' : ' + ');
    onLaunchStack(
      stackName.trim() || defaultName,
      selectedSlugs,
      connectorType,
      'Custom multi-framework combination stack assembled in the Recipe Stacker.'
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-10 lg:py-10 space-y-10">
      <div className="space-y-1.5 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <p className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
          High-Power Combination Recipes
        </p>
        <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
          Multi-Framework Recipe Stacker
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Stacking 2–3 complementary frameworks delivers stronger reliability than any single technique alone. Launch one of the 6 proven stacks or compose your own.
        </p>
      </div>

      {/* 6 Curated Recipes Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recipes.map((recipe) => (
          <article
            key={recipe.id}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-5 space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-mono tabular-nums">Recipe 0{recipe.number}</span>
                <span>
                  {recipe.connectorType === 'sequential' ? 'Sequential Pipeline' : 'Layered Stack'}
                </span>
              </div>

              <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                {recipe.name}
              </h2>

              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {recipe.bestFor}
              </p>

              {/* Formula Chain */}
              <div className="flex flex-wrap items-center gap-y-1.5 gap-x-2 pt-1 text-xs">
                {recipe.formulaSlugs.map((slug, idx) => (
                  <span key={slug} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectFramework(slug)}
                      className="font-medium text-zinc-900 dark:text-zinc-200 hover:text-[#EA580C] dark:hover:text-[#F97316] underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2 cursor-pointer"
                    >
                      {recipe.formulaLabels[idx] || slug}
                    </button>
                    {idx < recipe.formulaSlugs.length - 1 && (
                      <span className="font-mono text-[#EA580C] dark:text-[#F97316]">
                        {recipe.connectorType === 'sequential' && idx === 0 ? '→' : '+'}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-[#1E1E25] flex items-center justify-between">
              <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                {recipe.formulaSlugs.length} frameworks combined
              </span>
              <button
                type="button"
                onClick={() =>
                  onLaunchStack(
                    recipe.name,
                    recipe.formulaSlugs,
                    recipe.connectorType,
                    recipe.bestFor
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Stack in Builder
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Custom Stack Composer */}
      <section className="rounded-xl border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-6 lg:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100">
            Compose a Custom Stack
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Combine 2 to 4 frameworks from the library into a single unified template with automatic placeholder extraction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-5 space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Add Framework to Stack
            </label>
            <div className="flex gap-2">
              <select
                value={pickerSlug}
                onChange={(e) => setPickerSlug(e.target.value)}
                className="flex-1 rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
              >
                {allFrameworks.map((fw) => (
                  <option key={fw.slug} value={fw.slug}>
                    {fw.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddSlug}
                disabled={selectedSlugs.length >= 4 || selectedSlugs.includes(pickerSlug)}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-[#EA580C] disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Custom Stack Name (Optional)
            </label>
            <input
              type="text"
              value={stackName}
              onChange={(e) => setStackName(e.target.value)}
              placeholder="e.g., Incident Post-Mortem Analyzer"
              className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
            />
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Execution Mode
            </span>
            <div className="flex items-center gap-1 p-0.5 rounded-md bg-zinc-200/70 dark:bg-[#18181D]">
              <button
                type="button"
                onClick={() => setConnectorType('sequential')}
                className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  connectorType === 'sequential'
                    ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Sequential
              </button>
              <button
                type="button"
                onClick={() => setConnectorType('parallel')}
                className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  connectorType === 'parallel'
                    ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Layered
              </button>
            </div>
          </div>
        </div>

        {/* Selected Stack Sequence */}
        <div className="space-y-2.5">
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Selected Sequence ({selectedSlugs.length}/4)
          </div>
          {selectedSlugs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {selectedSlugs.map((slug, idx) => {
                const fw = getFw(slug);
                return (
                  <div
                    key={slug}
                    className="flex items-start justify-between gap-2 rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#16161C] p-3"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] tabular-nums text-[#EA580C] dark:text-[#F97316]">
                        {connectorType === 'sequential' ? `Stage 0${idx + 1}` : `Layer 0${idx + 1}`}
                      </div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate mt-0.5">
                        {fw ? fw.title.replace(/\s*\([^)]*\)$/, '') : slug}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSlug(slug)}
                      aria-label={`Remove ${slug} from stack`}
                      className="text-zinc-400 hover:text-red-500 cursor-pointer shrink-0"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-zinc-500">Pick at least 2 frameworks above to assemble a stack.</p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleBuildCustomStack}
            disabled={selectedSlugs.length < 2}
            className="inline-flex items-center gap-2 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5" />
            Assemble &amp; Open in Builder
          </button>
        </div>
      </section>
    </div>
  );
}
