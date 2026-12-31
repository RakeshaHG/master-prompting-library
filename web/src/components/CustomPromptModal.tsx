import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { Framework } from '../types/library';
import { extractPlaceholders } from '../utils/promptHelpers';

interface CustomPromptModalProps {
  isOpen: boolean;
  editingFramework: Framework | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    title: string;
    whenToUse: string;
    template: string;
    shortTag?: string;
  }) => void;
}

export function CustomPromptModal({
  isOpen,
  editingFramework,
  onClose,
  onSave,
}: CustomPromptModalProps) {
  const [title, setTitle] = useState('');
  const [whenToUse, setWhenToUse] = useState('');
  const [template, setTemplate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle(editingFramework?.title || '');
      setWhenToUse(editingFramework?.whenToUse || '');
      setTemplate(
        editingFramework?.template ||
          '# ROLE\nAct as [EXPERT_ROLE].\n\n# OBJECTIVE\n[TASK_DESCRIPTION]\n\n# CONSTRAINTS\n- [RULE_1]\n- [RULE_2]\n\n# OUTPUT FORMAT\n[EXACT_FORMAT]'
      );
      setError('');
    }
  }, [isOpen, editingFramework]);

  const detectedTokens = useMemo(() => extractPlaceholders(template), [template]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a prompt title.');
      return;
    }
    if (!template.trim()) {
      setError('Please enter a prompt template body.');
      return;
    }
    onSave({
      id: editingFramework?.isCustom ? editingFramework.slug : undefined,
      title: title.trim(),
      whenToUse:
        whenToUse.trim() ||
        'Custom reusable prompt template stored in your local workspace.',
      template: template.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-prompt-modal-title"
        className="relative z-10 w-full max-w-2xl rounded-xl border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-[#26262E] px-5 py-4">
          <h2
            id="custom-prompt-modal-title"
            className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100"
          >
            {editingFramework?.isCustom ? 'Edit Custom Prompt' : 'New Custom Prompt'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <p className="rounded-md border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-3 py-2 text-xs text-red-700 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="custom-title"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              Prompt Title
            </label>
            <input
              id="custom-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Security Threat Modeling Spec"
              className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="custom-when"
              className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              When to Use
            </label>
            <input
              id="custom-when"
              type="text"
              value={whenToUse}
              onChange={(e) => setWhenToUse(e.target.value)}
              placeholder="Describe the workflow or scenario where this prompt shines..."
              className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="custom-template"
                className="font-medium text-zinc-700 dark:text-zinc-300"
              >
                Prompt Template
              </label>
              <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                {detectedTokens.length} live [PLACEHOLDER] fields detected
              </span>
            </div>
            <textarea
              id="custom-template"
              rows={10}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              placeholder="Use uppercase [PLACEHOLDER_NAME] tokens to create interactive inputs automatically..."
              className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] p-3 font-mono text-xs leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
            />
            {detectedTokens.length > 0 && (
              <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                Detected: {detectedTokens.map((t) => `[${t}]`).join(' · ')}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-[#26262E]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-zinc-200 dark:border-[#26262E] px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#1A1A22] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
            >
              Save Prompt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
