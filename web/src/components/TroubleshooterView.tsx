import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { Framework, TroubleshootingEntry } from '../types/library';

interface TroubleshooterViewProps {
  entries: TroubleshootingEntry[];
  frameworks: Framework[];
  onSelectFramework: (slug: string) => void;
  onLaunchStack: (
    name: string,
    slugs: string[],
    connectorType: 'parallel' | 'sequential',
    bestFor: string
  ) => void;
}

export function TroubleshooterView({
  entries,
  frameworks,
  onSelectFramework,
  onLaunchStack,
}: TroubleshooterViewProps) {
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();

  const visibleEntries = entries.filter(
    (entry) =>
      !q ||
      entry.symptom.toLowerCase().includes(q) ||
      entry.rootCause.toLowerCase().includes(q) ||
      entry.immediateFix.toLowerCase().includes(q)
  );

  const getFw = (slug: string) => frameworks.find((f) => f.slug === slug);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-10 lg:py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
            Prompt Debugging &amp; Diagnostics
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            Output Symptom Troubleshooter
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Match 10 common AI failure modes to their root causes and jump directly into the proven framework fix.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter symptoms (e.g., hallucinate, JSON)..."
            aria-label="Filter troubleshooting symptoms"
            className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
          />
        </div>
      </div>

      {visibleEntries.length > 0 ? (
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-[#26262E] text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <th className="py-3.5 px-4 w-[24%]">Symptom in AI Output</th>
                <th className="py-3.5 px-4 w-[24%]">Root Cause</th>
                <th className="py-3.5 px-4 w-[32%]">Immediate Fix</th>
                <th className="py-3.5 px-4 text-right w-[20%]">Jump to Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-[#26262E] text-xs">
              {visibleEntries.map((entry) => (
                <tr
                  key={entry.id}
                  className="hover:bg-zinc-50 dark:hover:bg-[#16161C] transition-colors align-top"
                >
                  <td className="py-4 px-4 font-semibold text-zinc-950 dark:text-zinc-100">
                    {entry.symptom}
                  </td>
                  <td className="py-4 px-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {entry.rootCause}
                  </td>
                  <td className="py-4 px-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {entry.immediateFix}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex flex-col items-end gap-1.5">
                      {entry.recommendedSlugs.map((slug) => {
                        const fw = getFw(slug);
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => onSelectFramework(slug)}
                            className="inline-flex items-center gap-1 font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            {fw ? fw.title.replace(/\s*\([^)]*\)$/, '') : slug}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        );
                      })}
                      {entry.recommendedSlugs.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            onLaunchStack(
                              `Fix: ${entry.symptom}`,
                              entry.recommendedSlugs,
                              'parallel',
                              entry.immediateFix
                            )
                          }
                          className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 underline cursor-pointer whitespace-nowrap"
                        >
                          Stack both fixes
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-8 text-center space-y-2">
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            No troubleshooting entries match &ldquo;{filter}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setFilter('')}
            className="text-xs font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
}
