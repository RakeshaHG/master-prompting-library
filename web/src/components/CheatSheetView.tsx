import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Printer } from 'lucide-react';
import type { CheatEntry } from '../types/library';
import { buildPlainTextCheatSheet, downloadTextFile } from '../utils/promptHelpers';

interface CheatSheetViewProps {
  entries: CheatEntry[];
  onSelectFramework: (slug: string) => void;
  onNotify: (message: string) => void;
}

export function CheatSheetView({
  entries,
  onSelectFramework,
  onNotify,
}: CheatSheetViewProps) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopyOne = async (entry: CheatEntry) => {
    await navigator.clipboard.writeText(entry.microTemplate);
    setCopiedSlug(entry.slug);
    onNotify(`Copied ${entry.title} micro-template.`);
    setTimeout(() => setCopiedSlug(null), 1500);
  };

  const handleExportTxt = () => {
    const content = buildPlainTextCheatSheet(entries);
    downloadTextFile('prompting_cheat_sheet.txt', content);
    onNotify('Downloaded prompting_cheat_sheet.txt');
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-10 lg:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
            1-Page Quick Reference
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            21 Micro-Templates Cheat Sheet
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Compact single-block versions of every core framework for rapid copy-paste or printing.
          </p>
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Page
          </button>
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            Export .txt
          </button>
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-[#26262E] rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216]">
        {entries.map((entry) => (
          <div
            key={entry.slug}
            className="p-4 lg:px-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6 hover:bg-zinc-50 dark:hover:bg-[#16161C] transition-colors"
          >
            <div className="lg:w-72 shrink-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tabular-nums text-[#EA580C] dark:text-[#F97316]">
                  {entry.number}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectFramework(entry.slug)}
                  className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100 hover:text-[#EA580C] dark:hover:text-[#F97316] text-left cursor-pointer"
                >
                  {entry.title}
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 pl-6">{entry.shortTag}</p>
            </div>

            <pre className="flex-1 whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 bg-[#FAF9F7] dark:bg-[#0C0C0F] border border-zinc-200/80 dark:border-[#22222A] rounded-md px-3 py-2">
              {entry.microTemplate}
            </pre>

            <div className="no-print flex items-center gap-3 shrink-0 lg:w-36 lg:justify-end">
              <button
                type="button"
                onClick={() => handleCopyOne(entry)}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#EA580C] dark:hover:text-[#F97316] cursor-pointer whitespace-nowrap"
              >
                {copiedSlug === entry.slug ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedSlug === entry.slug ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => onSelectFramework(entry.slug)}
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer whitespace-nowrap"
              >
                Open
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
