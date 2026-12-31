import { ArrowRight, Edit3, Plus, Trash2 } from 'lucide-react';
import type { Framework } from '../types/library';

interface CustomSandboxViewProps {
  customFrameworks: Framework[];
  onSelectFramework: (slug: string) => void;
  onCreateNew: () => void;
  onEdit: (fw: Framework) => void;
  onDelete: (slug: string) => void;
}

export function CustomSandboxView({
  customFrameworks,
  onSelectFramework,
  onCreateNew,
  onEdit,
  onDelete,
}: CustomSandboxViewProps) {
  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-10 lg:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
            Personal Workspace Sandbox
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            My Custom Prompts
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Pre-loaded with your repository&apos;s <code className="font-mono text-xs">my-prompts/</code> drafts. Author, test, and save reusable templates with live <code className="font-mono text-xs">[PLACEHOLDER]</code> detection.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-3.5 w-3.5" />
          Create Custom Prompt
        </button>
      </div>

      {customFrameworks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customFrameworks.map((fw) => (
            <article
              key={fw.slug}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-5 space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                    {fw.title}
                  </h2>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onEdit(fw)}
                      aria-label={`Edit ${fw.title}`}
                      className="p-1.5 rounded text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(fw.slug)}
                      aria-label={`Delete ${fw.title}`}
                      className="p-1.5 rounded text-zinc-500 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                  {fw.whenToUse}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-[#1E1E25] flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                  {fw.placeholders.length} fields · {fw.examples.length} examples
                </span>
                <button
                  type="button"
                  onClick={() => onSelectFramework(fw.slug)}
                  className="inline-flex items-center gap-1 font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
                >
                  Open in Builder
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-12 text-center space-y-3">
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            Your custom prompt sandbox is empty.
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Create your first reusable prompt template with uppercase <code className="font-mono">[PLACEHOLDER]</code> variables, or clone any core framework to customize it.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Your First Custom Prompt
          </button>
        </div>
      )}
    </div>
  );
}
