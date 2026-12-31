import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  FileText,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import type {
  ActiveStackContext,
  Category,
  Framework,
  RunHistoryEntry,
  SavedPreset,
} from '../types/library';
import { GeminiRunnerPanel } from './GeminiRunnerPanel';
import {
  applyPlaceholders,
  computePromptMetrics,
  downloadTextFile,
  extractPlaceholders,
  formatPlaceholderLabel,
  segmentPromptTemplate,
} from '../utils/promptHelpers';

interface FrameworkStudioProps {
  framework: Framework | null;
  activeStack: ActiveStackContext | null;
  categories: Category[];
  isFavorite: boolean;
  placeholderValues: Record<string, string>;
  savedPresets: SavedPreset[];
  runHistory: RunHistoryEntry[];
  onBackToOverview: () => void;
  onToggleFavorite: (slug: string) => void;
  onUpdatePlaceholder: (slug: string, token: string, value: string) => void;
  onSetAllPlaceholders: (slug: string, values: Record<string, string>) => void;
  onClearPlaceholders: (slug: string) => void;
  onSavePreset: (preset: Omit<SavedPreset, 'id' | 'createdAt'>) => void;
  onDeletePreset: (id: string) => void;
  onAddRunHistory: (entry: Omit<RunHistoryEntry, 'id' | 'createdAt'>) => void;
  onClearRunHistory: (frameworkSlug?: string) => void;
  onEditCustomFramework: (fw: Framework) => void;
  onDeleteCustomFramework: (slug: string) => void;
  onDuplicateToCustom: (fw: Framework) => void;
  onNotify: (message: string) => void;
}

export function FrameworkStudio({
  framework,
  activeStack,
  categories,
  isFavorite,
  placeholderValues,
  savedPresets,
  runHistory,
  onBackToOverview,
  onToggleFavorite,
  onUpdatePlaceholder,
  onSetAllPlaceholders,
  onClearPlaceholders,
  onSavePreset,
  onDeletePreset,
  onAddRunHistory,
  onClearRunHistory,
  onEditCustomFramework,
  onDeleteCustomFramework,
  onDuplicateToCustom,
  onNotify,
}: FrameworkStudioProps) {
  const activeKey = activeStack ? `stack:${activeStack.slugs.join('+')}` : framework?.slug || '';
  const activeTitle = activeStack ? activeStack.name : framework?.title || '';
  const activeWhenToUse = activeStack ? activeStack.bestFor : framework?.whenToUse || '';
  const baseTemplate = activeStack ? activeStack.assembledTemplate : framework?.template || '';

  const [leftTab, setLeftTab] = useState<'builder' | 'examples' | 'presets'>('builder');
  const [selectedExampleIdx, setSelectedExampleIdx] = useState(0);
  const [editMode, setEditMode] = useState<'structured' | 'freeform'>('structured');
  const [freeformText, setFreeformText] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showPresetForm, setShowPresetForm] = useState(false);
  const [presetName, setPresetName] = useState('');

  // Reset local view state when switching frameworks or stacks
  useEffect(() => {
    setLeftTab('builder');
    setSelectedExampleIdx(0);
    setEditMode('structured');
    setFreeformText('');
    setShowPresetForm(false);
    setPresetName('');
  }, [activeKey]);

  const placeholders = useMemo(() => extractPlaceholders(baseTemplate), [baseTemplate]);

  const assembledPrompt = useMemo(() => {
    if (editMode === 'freeform') return freeformText;
    return applyPlaceholders(baseTemplate, placeholderValues);
  }, [editMode, freeformText, baseTemplate, placeholderValues]);

  const segments = useMemo(
    () => segmentPromptTemplate(baseTemplate, placeholderValues),
    [baseTemplate, placeholderValues]
  );

  const metrics = useMemo(() => computePromptMetrics(assembledPrompt), [assembledPrompt]);
  const filledCount = useMemo(
    () => placeholders.filter((tok) => Boolean(placeholderValues[tok]?.trim())).length,
    [placeholders, placeholderValues]
  );

  const frameworkPresets = useMemo(
    () => savedPresets.filter((p) => p.frameworkSlug === activeKey),
    [savedPresets, activeKey]
  );

  const category = framework
    ? categories.find((c) => c.id === framework.categoryId)
    : undefined;

  if (!framework && !activeStack) {
    return null;
  }

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(assembledPrompt);
    setCopiedPrompt(true);
    onNotify('Prompt copied to clipboard.');
    setTimeout(() => setCopiedPrompt(false), 1600);
  };

  const handleLoadExampleIntoEditor = (body: string, title: string) => {
    setFreeformText(body);
    setEditMode('freeform');
    onNotify(`Loaded "${title}" into live prompt editor.`);
  };

  const handleApplyPromptFromRunner = (nextPrompt: string, notice?: string) => {
    setFreeformText(nextPrompt);
    setEditMode('freeform');
    onNotify(notice || 'Updated prompt in Direct Edit.');
  };

  const remainingTokens = useMemo(
    () => extractPlaceholders(assembledPrompt),
    [assembledPrompt]
  );

  const readinessChecks = useMemo(() => {
    const text = assembledPrompt;
    return [
      {
        label: 'All bracketed placeholders filled',
        ok: remainingTokens.length === 0,
        detail:
          remainingTokens.length === 0
            ? 'Ready to paste directly into any LLM.'
            : `${remainingTokens.length} placeholder${remainingTokens.length === 1 ? '' : 's'} left: ${remainingTokens.slice(0, 3).map((t) => `[${t}]`).join(', ')}${remainingTokens.length > 3 ? '...' : ''}`,
      },
      {
        label: 'Explicit constraints or guardrails present',
        ok: /(constraint|rule|do not|never|exclude|must|only|avoid|guardrail)/i.test(text),
        detail: 'Helps prevent filler, scope creep, and unsupported assumptions.',
      },
      {
        label: 'Explicit output structure defined',
        ok: /(format|table|json|markdown|bullet|section|numbered|schema|return|output)/i.test(text),
        detail: 'Locks the deliverable format before generation begins.',
      },
    ];
  }, [assembledPrompt, remainingTokens]);

  const handleSavePresetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = presetName.trim();
    if (!cleanName) return;
    onSavePreset({
      name: cleanName,
      frameworkSlug: activeKey,
      frameworkTitle: activeTitle,
      values: { ...placeholderValues },
      assembledPrompt,
    });
    setPresetName('');
    setShowPresetForm(false);
    onNotify(`Saved preset "${cleanName}".`);
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 py-6 lg:px-8 lg:py-8 space-y-6">
      {/* Contextual Header & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <button
              type="button"
              onClick={onBackToOverview}
              className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Catalog
            </button>
            <span aria-hidden="true">/</span>
            <span>
              {activeStack
                ? `Combination Stack (${activeStack.connectorType === 'sequential' ? 'Sequential' : 'Layered'})`
                : category
                  ? `${category.number} ${category.name}`
                  : 'My Custom Prompts'}
            </span>
            {framework?.sourceId && !framework.isCustom && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">ID {framework.sourceId}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            {activeTitle}
          </h1>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-3xl">
            {activeWhenToUse}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {framework && (
            <button
              type="button"
              onClick={() => onToggleFavorite(framework.slug)}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Star
                className={`h-3.5 w-3.5 ${
                  isFavorite ? 'fill-[#F97316] text-[#F97316]' : ''
                }`}
              />
              {isFavorite ? 'Saved' : 'Save'}
            </button>
          )}

          {framework && !framework.isCustom && (
            <button
              type="button"
              onClick={() => onDuplicateToCustom(framework)}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5" />
              Clone to Custom
            </button>
          )}

          {framework?.isCustom && (
            <>
              <button
                type="button"
                onClick={() => onEditCustomFramework(framework)}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit Template
              </button>
              <button
                type="button"
                onClick={() => onDeleteCustomFramework(framework.slug)}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:border-red-500 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column: Builder Form / Worked Examples / Saved Presets */}
        <div className="xl:col-span-5 rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-[#26262E] px-4 py-3">
            <div className="flex items-center gap-1 p-0.5 rounded-md bg-zinc-200/70 dark:bg-[#18181D]">
              <button
                type="button"
                onClick={() => setLeftTab('builder')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  leftTab === 'builder'
                    ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                Fields ({placeholders.length})
              </button>
              {framework && framework.examples.length > 0 && (
                <button
                  type="button"
                  onClick={() => setLeftTab('examples')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    leftTab === 'examples'
                      ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  Examples ({framework.examples.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setLeftTab('presets')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  leftTab === 'presets'
                    ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                Presets ({frameworkPresets.length})
              </button>
            </div>

            {leftTab === 'builder' && filledCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClearPlaceholders(activeKey);
                  setEditMode('structured');
                  onNotify('Cleared placeholder inputs.');
                }}
                className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          <div className="p-4 lg:p-5 max-h-[680px] overflow-y-auto">
            {leftTab === 'builder' && (
              <div className="space-y-4">
                {placeholders.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                      <span>Fill bracketed tokens to assemble your prompt live</span>
                      <span className="font-mono tabular-nums">
                        {filledCount}/{placeholders.length} filled
                      </span>
                    </div>

                    {editMode === 'freeform' && (
                      <div className="flex items-center justify-between gap-2 rounded-md border border-amber-300/70 dark:border-amber-700/50 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                        <span>Preview is currently in Direct Edit mode.</span>
                        <button
                          type="button"
                          onClick={() => setEditMode('structured')}
                          className="font-semibold underline whitespace-nowrap cursor-pointer"
                        >
                          Sync to fields
                        </button>
                      </div>
                    )}

                    <div className="space-y-3.5">
                      {placeholders.map((token) => {
                        const value = placeholderValues[token] || '';
                        const isLongField =
                          token.includes('CONTEXT') ||
                          token.includes('INPUT') ||
                          token.includes('DATA') ||
                          token.includes('TEXT') ||
                          token.includes('DOCUMENT') ||
                          token.includes('SAMPLE') ||
                          token.includes('TASK') ||
                          token.includes('PROBLEM') ||
                          token.includes('OBJECTIVE') ||
                          token.includes('SCHEMA') ||
                          token.includes('RULE') ||
                          token.includes('CONSTRAINT');

                        return (
                          <div key={token} className="space-y-1.5">
                            <label
                              htmlFor={`ph-${token}`}
                              className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                            >
                              <span>{formatPlaceholderLabel(token)}</span>
                              <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 truncate">
                                [{token}]
                              </span>
                            </label>
                            {isLongField ? (
                              <textarea
                                id={`ph-${token}`}
                                rows={3}
                                value={value}
                                onChange={(e) => {
                                  if (editMode === 'freeform') setEditMode('structured');
                                  onUpdatePlaceholder(activeKey, token, e.target.value);
                                }}
                                placeholder={`Enter ${formatPlaceholderLabel(token).toLowerCase()}...`}
                                className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316] transition-colors"
                              />
                            ) : (
                              <input
                                id={`ph-${token}`}
                                type="text"
                                value={value}
                                onChange={(e) => {
                                  if (editMode === 'freeform') setEditMode('structured');
                                  onUpdatePlaceholder(activeKey, token, e.target.value);
                                }}
                                placeholder={`Enter ${formatPlaceholderLabel(token).toLowerCase()}...`}
                                className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0D0D11] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316] transition-colors"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 py-4">
                    This template has no bracketed <code className="font-mono">[PLACEHOLDER]</code> variables. Switch the right pane to Direct Edit to customize the text directly.
                  </p>
                )}

                {framework?.microTemplate && (
                  <div className="pt-4 border-t border-zinc-200 dark:border-[#26262E] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">
                        1-Line Cheat Sheet Micro-Template
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(framework.microTemplate);
                          onNotify('Copied micro-template.');
                        }}
                        className="text-xs font-medium text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
                      >
                        Copy
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0C0C0F] p-3 font-mono text-[11px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {framework.microTemplate}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {leftTab === 'examples' && framework && (
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  {framework.examples.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedExampleIdx(idx)}
                      className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-left transition-colors cursor-pointer ${
                        selectedExampleIdx === idx
                          ? 'border-[#EA580C] dark:border-[#F97316] bg-[#EA580C]/8 dark:bg-[#F97316]/12'
                          : 'border-zinc-200 dark:border-[#26262E] hover:border-zinc-300 dark:hover:border-zinc-600'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {idx + 1}. {ex.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {ex.domain}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {framework.examples[selectedExampleIdx] && (
                  <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-[#26262E]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {framework.examples[selectedExampleIdx].title}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await navigator.clipboard.writeText(
                              framework.examples[selectedExampleIdx].body
                            );
                            onNotify('Worked example copied.');
                          }}
                          className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                        >
                          Copy
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleLoadExampleIntoEditor(
                              framework.examples[selectedExampleIdx].body,
                              framework.examples[selectedExampleIdx].title
                            )
                          }
                          className="rounded-md bg-[#EA580C] dark:bg-[#F97316] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
                        >
                          Load into Editor
                        </button>
                      </div>
                    </div>

                    <pre className="whitespace-pre-wrap rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0C0C0F] p-3.5 font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                      {framework.examples[selectedExampleIdx].body}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {leftTab === 'presets' && (
              <div className="space-y-3">
                {frameworkPresets.length > 0 ? (
                  frameworkPresets.map((preset) => (
                    <div
                      key={preset.id}
                      className="rounded-md border border-zinc-200 dark:border-[#26262E] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {preset.name}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                          {new Date(preset.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono line-clamp-2">
                        {preset.assembledPrompt}
                      </p>
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onSetAllPlaceholders(activeKey, preset.values);
                            setEditMode('structured');
                            setLeftTab('builder');
                            onNotify(`Loaded preset "${preset.name}".`);
                          }}
                          className="text-xs font-medium text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
                        >
                          Load preset
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePreset(preset.id)}
                          className="text-xs text-zinc-500 hover:text-red-500 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-6 text-center space-y-2">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      No saved presets for this framework yet. Fill your inputs and click Save Preset in the preview toolbar.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Assembled Prompt + Actions + Gemini Runner */}
        <div className="xl:col-span-7 space-y-6">
          <section className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] overflow-hidden">
            {/* Preview Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-[#26262E] px-4 py-3">
              <div className="flex items-center gap-1 p-0.5 rounded-md bg-zinc-200/70 dark:bg-[#18181D]">
                <button
                  type="button"
                  onClick={() => setEditMode('structured')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    editMode === 'structured'
                      ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  Live Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (editMode === 'structured') {
                      setFreeformText(assembledPrompt);
                    }
                    setEditMode('freeform');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    editMode === 'freeform'
                      ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  Direct Edit
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPresetForm((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  Save Preset
                </button>

                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile(`${activeKey.replace(/[^a-z0-9-]/gi, '_')}.txt`, assembledPrompt);
                    onNotify('Exported prompt as .txt');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  .txt
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const md = `# ${activeTitle}\n\n${activeWhenToUse}\n\n\`\`\`text\n${assembledPrompt}\n\`\`\`\n`;
                    downloadTextFile(
                      `${activeKey.replace(/[^a-z0-9-]/gi, '_')}.md`,
                      md,
                      'text/markdown;charset=utf-8'
                    );
                    onNotify('Exported prompt as .md');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  .md
                </button>

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedPrompt ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedPrompt ? 'Copied' : 'Copy Prompt'}
                </button>
              </div>
            </div>

            {showPresetForm && (
              <form
                onSubmit={handleSavePresetSubmit}
                className="flex items-center gap-2 border-b border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#16161C] px-4 py-2.5"
              >
                <input
                  type="text"
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                  placeholder="Preset name (e.g., Q3 Architecture Risk Audit)"
                  className="flex-1 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#0E0E12] px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowPresetForm(false)}
                  className="px-2 py-1.5 text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  Cancel
                </button>
              </form>
            )}

            {/* Prompt Code / Highlighted View */}
            <div className="p-4 lg:p-5">
              {editMode === 'structured' ? (
                <pre className="min-h-[260px] max-h-[440px] overflow-y-auto whitespace-pre-wrap rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0B0B0E] p-4 font-mono text-[13px] leading-relaxed text-zinc-800 dark:text-zinc-200">
                  {segments.map((seg, i) => {
                    if (seg.type === 'filled') {
                      return (
                        <mark
                          key={i}
                          className="rounded bg-[#F97316]/18 text-[#C2410C] dark:text-[#FDBA74] px-0.5"
                        >
                          {seg.content}
                        </mark>
                      );
                    }
                    if (seg.type === 'unfilled') {
                      return (
                        <span
                          key={i}
                          className="rounded bg-amber-500/12 text-amber-700 dark:text-amber-400 px-0.5 font-medium"
                        >
                          {seg.content}
                        </span>
                      );
                    }
                    return <span key={i}>{seg.content}</span>;
                  })}
                </pre>
              ) : (
                <textarea
                  value={freeformText}
                  onChange={(e) => setFreeformText(e.target.value)}
                  rows={14}
                  aria-label="Direct prompt editor"
                  className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0B0B0E] p-4 font-mono text-[13px] leading-relaxed text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
                />
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <span>{metrics.words} words</span>
                  <span aria-hidden="true">·</span>
                  <span>{metrics.chars} chars</span>
                  <span aria-hidden="true">·</span>
                  <span>~{metrics.estimatedTokens} tokens</span>
                </div>
                {editMode === 'structured' && placeholders.length > 0 && (
                  <span>
                    {placeholders.length - filledCount === 0
                      ? 'All fields populated'
                      : `${placeholders.length - filledCount} placeholders remaining`}
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* 100% Local Pre-Paste Readiness Check */}
          <section className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-4 lg:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Pre-Paste Readiness Check
              </h2>
              <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                100% local · Zero API calls
              </span>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-[#26262E] rounded-md border border-zinc-200 dark:border-[#26262E]">
              {readinessChecks.map((check, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs"
                >
                  {check.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                  )}
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      {check.label}
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400 break-words">
                      {check.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Free-Tier Live Gemini Test Runner & Prompt Refiner */}
          <GeminiRunnerPanel
            frameworkKey={activeKey}
            frameworkTitle={activeTitle}
            whenToUse={activeWhenToUse}
            assembledPrompt={assembledPrompt}
            unfilledCount={remainingTokens.length}
            runHistory={runHistory}
            onAddRunHistory={onAddRunHistory}
            onClearRunHistory={onClearRunHistory}
            onApplyPrompt={handleApplyPromptFromRunner}
            onNotify={onNotify}
          />
        </div>
      </div>
    </div>
  );
}
