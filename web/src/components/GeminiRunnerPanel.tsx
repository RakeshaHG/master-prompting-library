import { useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  History,
  Play,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import type { RefineResult, RunHistoryEntry, ThinkingLevel } from '../types/library';
import { useOnlineStatus } from '../hooks/usePWAInstall';

type ApiHealthStatus = 'checking' | 'ready' | 'unconfigured' | 'offline';

interface GeminiRunnerPanelProps {
  frameworkKey: string;
  frameworkTitle: string;
  whenToUse: string;
  assembledPrompt: string;
  unfilledCount: number;
  runHistory: RunHistoryEntry[];
  onAddRunHistory: (entry: Omit<RunHistoryEntry, 'id' | 'createdAt'>) => void;
  onClearRunHistory: (frameworkSlug?: string) => void;
  onApplyPrompt: (nextPrompt: string, notice?: string) => void;
  onNotify: (message: string) => void;
}

const THINKING_OPTIONS: { value: ThinkingLevel; label: string; hint: string }[] = [
  { value: 'minimal', label: 'Instant', hint: 'Flash Lite · ~2s' },
  { value: 'low', label: 'Fast', hint: 'Flash Lite + light reasoning' },
  { value: 'medium', label: 'Balanced', hint: 'Gemini Flash · medium depth' },
  { value: 'high', label: 'Deep', hint: 'Gemini Flash · deep reasoning' },
];

export function GeminiRunnerPanel({
  frameworkKey,
  frameworkTitle,
  whenToUse,
  assembledPrompt,
  unfilledCount,
  runHistory,
  onAddRunHistory,
  onClearRunHistory,
  onApplyPrompt,
  onNotify,
}: GeminiRunnerPanelProps) {
  const [activeTab, setActiveTab] = useState<'runner' | 'refine' | 'history'>('runner');
  const [thinkingLevel, setThinkingLevel] = useState<ThinkingLevel>('minimal');
  const [showSystem, setShowSystem] = useState(false);
  const [systemInstruction, setSystemInstruction] = useState('');

  const [isStreaming, setIsStreaming] = useState(false);
  const [streamPhase, setStreamPhase] = useState<'connecting' | 'thinking' | 'writing'>('connecting');
  const [output, setOutput] = useState('');
  const [elapsedSec, setElapsedSec] = useState<string | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [copiedOutput, setCopiedOutput] = useState(false);

  const [isRefining, setIsRefining] = useState(false);
  const [refineResult, setRefineResult] = useState<RefineResult | null>(null);
  const [refineError, setRefineError] = useState<string | null>(null);

  const isOnline = useOnlineStatus();
  const [apiStatus, setApiStatus] = useState<ApiHealthStatus>(() =>
    isOnline ? 'checking' : 'offline'
  );

  const abortRef = useRef<AbortController | null>(null);

  // Probe /api/health on mount and re-probe when coming back online
  useEffect(() => {
    if (!isOnline) {
      setApiStatus('offline');
      return;
    }

    const controller = new AbortController();
    setApiStatus('checking');

    fetch('/api/health', { signal: controller.signal, cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          setApiStatus('offline');
          return;
        }
        const data = (await res.json()) as { ok?: boolean; configured?: boolean };
        if (!data?.ok) {
          setApiStatus('offline');
        } else if (data.configured === false) {
          setApiStatus('unconfigured');
        } else {
          setApiStatus('ready');
        }
      })
      .catch((err: unknown) => {
        if ((err as Error)?.name !== 'AbortError') {
          setApiStatus('offline');
        }
      });

    return () => {
      controller.abort();
    };
  }, [isOnline]);

  const isLiveDisabled = apiStatus === 'offline' || apiStatus === 'unconfigured';

  // Cleanly abort any active stream and reset transient output when switching frameworks
  useEffect(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
    setOutput('');
    setElapsedSec(null);
    setRunError(null);
    setRefineResult(null);
    setRefineError(null);
    setActiveTab('runner');
  }, [frameworkKey]);

  const runRef = useRef<() => void>(() => {});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key === 'Enter' &&
        !isStreaming &&
        !isRefining &&
        !isLiveDisabled
      ) {
        e.preventDefault();
        runRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isStreaming, isRefining, isLiveDisabled]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const frameworkHistory = useMemo(
    () => runHistory.filter((entry) => entry.frameworkSlug === frameworkKey),
    [runHistory, frameworkKey]
  );

  const handleStop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const handleRunGemini = async () => {
    if (isLiveDisabled) return;

    const cleanPrompt = assembledPrompt.trim();
    if (!cleanPrompt) {
      setRunError('Enter or assemble a prompt before running Gemini.');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setActiveTab('runner');
    setIsStreaming(true);
    setStreamPhase('connecting');
    setOutput('');
    setElapsedSec(null);
    setRunError(null);

    const startedAt = performance.now();
    let accumulated = '';

    try {
      const response = await fetch('/api/gemini/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: cleanPrompt,
          systemInstruction: showSystem ? systemInstruction.trim() : '',
          thinkingLevel,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let message = `Request failed (${response.status}).`;
        try {
          const data = (await response.json()) as { error?: string };
          if (data.error) message = data.error;
        } catch {
          // Ignore non-JSON body
        }
        throw new Error(message);
      }

      if (!response.body) {
        throw new Error('Streaming response body was unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const chunk of events) {
          const line = chunk
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          const jsonText = line.slice(6).trim();
          if (!jsonText) continue;

          const parsed = JSON.parse(jsonText) as {
            type?: string;
            text?: string;
            phase?: 'connecting' | 'thinking' | 'writing';
            error?: string;
          };

          if (parsed.type === 'status' && parsed.phase) {
            setStreamPhase(parsed.phase);
          } else if (parsed.type === 'delta' && typeof parsed.text === 'string') {
            accumulated += parsed.text;
            setOutput(accumulated);
          } else if (parsed.type === 'error') {
            throw new Error(parsed.error || 'Gemini stream error.');
          }
        }
      }

      if (accumulated.trim()) {
        setElapsedSec(((performance.now() - startedAt) / 1000).toFixed(1));
        onAddRunHistory({
          frameworkSlug: frameworkKey,
          frameworkTitle,
          prompt: cleanPrompt,
          systemInstruction: showSystem && systemInstruction.trim() ? systemInstruction.trim() : undefined,
          thinkingLevel,
          output: accumulated,
        });
      } else {
        setRunError('Gemini completed without returning text output. Try adjusting your prompt or retrying.');
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        if (accumulated.trim()) {
          onNotify('Stopped Gemini stream.');
        }
      } else {
        setRunError(err instanceof Error ? err.message : 'Unable to reach Gemini right now.');
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setIsStreaming(false);
    }
  };

  const handleAuditAndRefine = async () => {
    if (isLiveDisabled) return;

    const cleanPrompt = assembledPrompt.trim();
    if (!cleanPrompt) {
      setRefineError('Enter or assemble a prompt before auditing.');
      return;
    }

    setActiveTab('refine');
    setIsRefining(true);
    setRefineError(null);

    try {
      const response = await fetch('/api/gemini/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: cleanPrompt,
          frameworkTitle,
          whenToUse,
        }),
      });

      const data = (await response.json()) as RefineResult & { error?: string };
      if (!response.ok) {
        throw new Error(data.error || `Audit failed (${response.status}).`);
      }

      setRefineResult(data);
    } catch (err) {
      setRefineError(err instanceof Error ? err.message : 'Prompt audit failed.');
    } finally {
      setIsRefining(false);
    }
  };

  runRef.current = handleRunGemini;

  const handleCopyOutput = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedOutput(true);
    onNotify('Gemini output copied to clipboard.');
    setTimeout(() => setCopiedOutput(false), 1600);
  };

  return (
    <section className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] overflow-hidden">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-[#26262E] px-4 py-3">
        <div className="flex items-center gap-1 p-0.5 rounded-md bg-zinc-200/70 dark:bg-[#18181D]">
          <button
            type="button"
            onClick={() => setActiveTab('runner')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'runner'
                ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            Live Test Runner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('refine')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'refine'
                ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            Prompt Refiner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap font-mono tabular-nums ${
              activeTab === 'history'
                ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            <span className="font-sans">Run History</span> ({frameworkHistory.length})
          </button>
        </div>

        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {apiStatus === 'checking'
            ? 'Checking Gemini API...'
            : apiStatus === 'unconfigured'
              ? 'Local-only mode · GEMINI_API_KEY not configured'
              : apiStatus === 'offline'
                ? 'Offline / API unavailable · Local tools active'
                : 'Free-tier Gemini · Zero server retention'}
        </span>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-[#26262E] bg-zinc-50/70 dark:bg-[#15151B] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            Depth
          </span>
          <div className="flex items-center gap-0.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#0E0E12] p-0.5">
            {THINKING_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                title={opt.hint}
                onClick={() => setThinkingLevel(opt.value)}
                disabled={isStreaming}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  thinkingLevel === opt.value
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowSystem((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              showSystem
                ? 'border-[#EA580C] dark:border-[#F97316] text-[#EA580C] dark:text-[#FB923C] bg-[#EA580C]/8 dark:bg-[#F97316]/12'
                : 'border-zinc-200 dark:border-[#26262E] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <SlidersHorizontal className="h-3 w-3" />
            {showSystem ? 'Hide System' : '+ System'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAuditAndRefine}
            disabled={isRefining || isStreaming || isLiveDisabled}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#18181D] px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-[#EA580C] dark:hover:border-[#F97316] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" />
            {isRefining ? 'Auditing...' : 'Audit & Refine'}
          </button>

          {isStreaming ? (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Square className="h-3 w-3 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRunGemini}
              disabled={isRefining || isLiveDisabled}
              title={
                isLiveDisabled
                  ? 'Live Gemini runs are disabled while offline or unconfigured'
                  : 'Run prompt in Gemini (Ctrl/⌘ + Enter)'
              }
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Run in Gemini
            </button>
          )}
        </div>
      </div>

      {/* Inline API / Offline Status Notice */}
      {apiStatus === 'offline' && (
        <div
          role="status"
          className="border-b border-amber-300/70 dark:border-amber-700/50 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>Offline / API unavailable — Local catalog, builder &amp; exports still work.</span>
        </div>
      )}
      {apiStatus === 'unconfigured' && (
        <div
          role="status"
          className="border-b border-amber-300/70 dark:border-amber-700/50 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>
            Local-only mode — <code className="font-mono">GEMINI_API_KEY</code> is not configured.
            Browsing, builder &amp; exports work offline.
          </span>
        </div>
      )}

      {/* Optional System Instruction */}
      {showSystem && (
        <div className="border-b border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0E0E12] px-4 py-3 space-y-1.5">
          <label
            htmlFor="gemini-system-instruction"
            className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400"
          >
            Optional System Instruction (sent alongside your prompt on live runs)
          </label>
          <textarea
            id="gemini-system-instruction"
            rows={2}
            value={systemInstruction}
            onChange={(e) => setSystemInstruction(e.target.value)}
            placeholder="e.g., Answer concisely with zero fluff. Cite assumptions explicitly."
            className="w-full rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#EA580C] dark:focus:border-[#F97316]"
          />
        </div>
      )}

      {/* Tab Body */}
      <div className="p-4 lg:p-5">
        {activeTab === 'runner' && (
          <div className="space-y-3">
            {unfilledCount > 0 && !output && !isStreaming && !runError && (
              <div className="rounded-md border border-amber-300/70 dark:border-amber-700/50 bg-amber-50 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-300">
                Tip: {unfilledCount} bracketed placeholder{unfilledCount === 1 ? ' is' : 's are'} still unfilled above. Fill them first or load a Worked Example so you get a meaningful live test run.
              </div>
            )}

            {runError && (
              <div
                role="alert"
                className="rounded-md border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-3.5 space-y-2.5"
              >
                <div className="flex items-start gap-2 text-xs text-red-700 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{runError}</p>
                </div>
                <button
                  type="button"
                  onClick={handleRunGemini}
                  disabled={isLiveDisabled}
                  className="inline-flex items-center gap-1.5 rounded-md border border-red-300 dark:border-red-800 bg-white dark:bg-[#161214] px-2.5 py-1 text-xs font-medium text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  Retry run
                </button>
              </div>
            )}

            {isStreaming && !output && (
              <div className="space-y-3 py-3" aria-live="polite">
                <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {streamPhase === 'thinking'
                    ? 'Gemini is reasoning through your prompt...'
                    : streamPhase === 'writing'
                      ? 'Generating response...'
                      : 'Connecting to free-tier Gemini...'}
                </div>
                <div className="space-y-2.5 animate-pulse">
                  <div className="h-3 w-2/5 rounded bg-zinc-200 dark:bg-[#23232C]" />
                  <div className="h-3 w-full rounded bg-zinc-200 dark:bg-[#23232C]" />
                  <div className="h-3 w-5/6 rounded bg-zinc-200 dark:bg-[#23232C]" />
                  <div className="h-3 w-3/4 rounded bg-zinc-200 dark:bg-[#23232C]" />
                </div>
              </div>
            )}

            {output ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  <span>
                    {isStreaming
                      ? 'Streaming live from Gemini...'
                      : elapsedSec
                        ? `Live Gemini response · ${elapsedSec}s`
                        : 'Live Gemini response'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyOutput(output)}
                    className="inline-flex items-center gap-1 font-sans text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors cursor-pointer"
                  >
                    {copiedOutput ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedOutput ? 'Copied' : 'Copy Output'}
                  </button>
                </div>

                <div className="gemini-markdown rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0B0B0E] p-4 max-h-[520px] overflow-y-auto text-zinc-800 dark:text-zinc-200">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              !isStreaming &&
              !runError && (
                <div className="rounded-md border border-dashed border-zinc-200 dark:border-[#26262E] px-5 py-8 text-center space-y-2">
                  <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Test your assembled prompt live inside the workbench
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Click <strong className="text-zinc-700 dark:text-zinc-200">Run in Gemini</strong> to stream formatted output on the free-tier model, or click <strong className="text-zinc-700 dark:text-zinc-200">Audit &amp; Refine</strong> for a structured prompt critique.
                  </p>
                </div>
              )
            )}
          </div>
        )}

        {activeTab === 'refine' && (
          <div className="space-y-4">
            {refineError && (
              <div
                role="alert"
                className="rounded-md border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-3.5 space-y-2.5"
              >
                <div className="flex items-start gap-2 text-xs text-red-700 dark:text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{refineError}</p>
                </div>
                <button
                  type="button"
                  onClick={handleAuditAndRefine}
                  disabled={isLiveDisabled}
                  className="inline-flex items-center gap-1.5 rounded-md border border-red-300 dark:border-red-800 bg-white dark:bg-[#161214] px-2.5 py-1 text-xs font-medium text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  Retry audit
                </button>
              </div>
            )}

            {isRefining && (
              <div className="space-y-2.5 py-3 animate-pulse">
                <div className="h-3 w-1/3 rounded bg-zinc-200 dark:bg-[#23232C]" />
                <div className="h-3 w-full rounded bg-zinc-200 dark:bg-[#23232C]" />
                <div className="h-3 w-4/5 rounded bg-zinc-200 dark:bg-[#23232C]" />
              </div>
            )}

            {refineResult && !isRefining && (
              <div className="space-y-4">
                <div className="rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0E0E12] p-3.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {refineResult.summary}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-md border border-zinc-200 dark:border-[#26262E] p-3.5 space-y-2">
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Strengths
                    </div>
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                      {refineResult.strengths.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-zinc-200 dark:border-[#26262E] p-3.5 space-y-2">
                    <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      Gaps Addressed
                    </div>
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                      {refineResult.gaps.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-500 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Refined Prompt
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyOutput(refineResult.refinedPrompt)}
                        className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                      >
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onApplyPrompt(
                            refineResult.refinedPrompt,
                            'Applied refined prompt into Direct Edit.'
                          );
                        }}
                        className="rounded-md bg-[#EA580C] dark:bg-[#F97316] px-3 py-1 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
                      >
                        Apply Refined Prompt
                      </button>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0B0B0E] p-3.5 font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 max-h-[300px] overflow-y-auto">
                    {refineResult.refinedPrompt}
                  </pre>
                </div>
              </div>
            )}

            {!refineResult && !isRefining && !refineError && (
              <div className="rounded-md border border-dashed border-zinc-200 dark:border-[#26262E] px-5 py-8 text-center space-y-2">
                <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Run a structured prompt audit before shipping
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                  Click <strong className="text-zinc-700 dark:text-zinc-200">Audit &amp; Refine</strong> to identify missing constraints, vague instructions, and generate a drop-in upgraded prompt while preserving any unfilled <code className="font-mono">[PLACEHOLDER]</code> tokens.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-3">
            {frameworkHistory.length > 0 ? (
              <>
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                  <span>Saved locally in your browser (last 30 runs across library)</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearRunHistory(frameworkKey);
                      onNotify('Cleared run history for this framework.');
                    }}
                    className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                </div>

                <div className="space-y-3 max-h-[460px] overflow-y-auto">
                  {frameworkHistory.map((entry) => (
                    <article
                      key={entry.id}
                      className="rounded-md border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0E0E12] p-3.5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                        <span>
                          {new Date(entry.createdAt).toLocaleString()} · depth: {entry.thinkingLevel}
                        </span>
                        <div className="flex items-center gap-3 font-sans">
                          <button
                            type="button"
                            onClick={() =>
                              onApplyPrompt(entry.prompt, 'Loaded prompt from run history.')
                            }
                            className="text-xs font-medium text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
                          >
                            Load Prompt
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyOutput(entry.output)}
                            className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 cursor-pointer"
                          >
                            Copy Output
                          </button>
                        </div>
                      </div>
                      <div className="gemini-markdown text-zinc-800 dark:text-zinc-200 max-h-[200px] overflow-y-auto border-t border-zinc-200 dark:border-[#26262E] pt-2.5">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{entry.output}</ReactMarkdown>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-md border border-dashed border-zinc-200 dark:border-[#26262E] px-5 py-8 text-center">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  No Gemini test runs recorded for this framework yet. Run a prompt to store its output locally here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
