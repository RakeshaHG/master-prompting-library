import { useState } from 'react';
import { ArrowRight, Layers, RotateCcw } from 'lucide-react';
import type { Framework, PairingEntry } from '../types/library';

interface DecisionWizardProps {
  frameworks: Framework[];
  pairingTable: PairingEntry[];
  onSelectFramework: (slug: string) => void;
  onLaunchStack: (
    name: string,
    slugs: string[],
    connectorType: 'parallel' | 'sequential',
    bestFor: string
  ) => void;
}

interface WizardNode {
  id: string;
  stepNumber: string;
  question: string;
  helper: string;
  options: {
    label: string;
    detail: string;
    nextNodeId?: string;
    result?: {
      title: string;
      slugs: string[];
      connectorType: 'parallel' | 'sequential';
      rationale: string;
    };
  }[];
}

const WIZARD_NODES: Record<string, WizardNode> = {
  q1: {
    id: 'q1',
    stepNumber: '01',
    question: 'Are your requirements fuzzy, incomplete, or still evolving?',
    helper: 'Start here if you have a rough goal but haven’t nailed down edge cases or constraints yet.',
    options: [
      {
        label: 'Yes — requirements are unclear',
        detail: 'Let the model interview you first before generating a multi-stage deliverable.',
        result: {
          title: 'Flipped Interaction + Prompt Chaining',
          slugs: ['flipped-interaction', 'prompt-chaining'],
          connectorType: 'sequential',
          rationale:
            'Eliminates guesswork by forcing 5 targeted clarifying questions first, then locking an approved outline stage-by-stage.',
        },
      },
      {
        label: 'No — the goal is already clear',
        detail: 'Continue to check whether you are grounding answers in pasted source material.',
        nextNodeId: 'q2',
      },
    ],
  },
  q2: {
    id: 'q2',
    stepNumber: '02',
    question: 'Are you pasting large documents, logs, transcripts, or code?',
    helper: 'Use explicit XML isolation whenever instructions and raw source text could blur together.',
    options: [
      {
        label: 'Yes — analyzing pasted docs or logs',
        detail: 'Isolate source material in XML tags and forbid unsupported assumptions.',
        result: {
          title: 'XML Context Grounding + Chain-of-Thought',
          slugs: ['xml-context-grounding', 'chain-of-thought'],
          connectorType: 'parallel',
          rationale:
            'Separates untrusted or dense data from instructions while enforcing auditable step-by-step reasoning grounded strictly in the pasted source.',
        },
      },
      {
        label: 'No — working from task requirements',
        detail: 'Continue to evaluate reasoning, math, or strategic trade-offs.',
        nextNodeId: 'q3',
      },
    ],
  },
  q3: {
    id: 'q3',
    stepNumber: '03',
    question: 'Does the task hinge on math, bug hunting, or strategic trade-offs?',
    helper: 'Choose between deterministic verification and multi-branch architectural comparison.',
    options: [
      {
        label: 'Math, debugging, or strict logic',
        detail: 'Require intermediate steps and independent multi-path consensus.',
        result: {
          title: 'Chain-of-Thought + Self-Consistency Voting',
          slugs: ['chain-of-thought', 'self-consistency-voting'],
          connectorType: 'parallel',
          rationale:
            'Prevents premature leaps by solving via independent approaches and reconciling discrepancies before stating the final answer.',
        },
      },
      {
        label: 'Architecture or strategic trade-offs',
        detail: 'Compare competing branches and stress-test from opposing stakeholder roles.',
        result: {
          title: 'Tree-of-Thoughts + Multi-Persona Debate',
          slugs: ['tree-of-thoughts', 'multi-persona-debate'],
          connectorType: 'sequential',
          rationale:
            'Maps Safe, Balanced, and Bold paths, then exposes blind spots through adversarial stakeholder critique.',
        },
      },
      {
        label: 'Neither — focus is format, voice, or deliverable quality',
        detail: 'Continue to check strict output schemas or linguistic style.',
        nextNodeId: 'q4',
      },
    ],
  },
  q4: {
    id: 'q4',
    stepNumber: '04',
    question: 'Do you need a strict JSON/table schema or an exact author voice?',
    helper: 'Precision formatting and voice cloning benefit from concrete demonstrations.',
    options: [
      {
        label: 'Strict JSON, schema, or tabular output',
        detail: 'Define the contract up front and lock edge cases with 2–3 examples.',
        result: {
          title: 'Schema-First Extraction + Few-Shot',
          slugs: ['schema-first-extraction', 'few-shot'],
          connectorType: 'parallel',
          rationale:
            'Eliminates conversational chatter and malformed keys by pairing an explicit schema contract with input/output demonstrations.',
        },
      },
      {
        label: 'Exact brand or author voice',
        detail: 'Extract a linguistic fingerprint from real samples before drafting.',
        result: {
          title: 'Style & Voice Cloning + Few-Shot',
          slugs: ['style-and-voice-cloning', 'few-shot'],
          connectorType: 'sequential',
          rationale:
            'Captures cadence, vocabulary, and rhythm from authentic samples rather than relying on vague tone adjectives.',
        },
      },
      {
        label: 'No strict schema or voice cloning needed',
        detail: 'Continue to choose the final deliverable structure.',
        nextNodeId: 'q5',
      },
    ],
  },
  q5: {
    id: 'q5',
    stepNumber: '05',
    question: 'What kind of high-stakes deliverable or session are you running?',
    helper: 'Final routing step matching single documents, multi-part builds, or guided learning.',
    options: [
      {
        label: 'Single high-stakes document or brief',
        detail: 'Draft with full CO-STAR dimensions and self-critique before finalizing.',
        result: {
          title: 'CO-STAR Blueprint + Reflexion & Rubric Gate',
          slugs: ['co-star', 'reflexion', 'rubric-self-scoring'],
          connectorType: 'sequential',
          rationale:
            'Pairs the universal 6-dimension blueprint with an explicit critique-and-score pass to eliminate generic first drafts.',
        },
      },
      {
        label: 'Multi-part guide, curriculum, or module',
        detail: 'Lock the outline first, then expand section-by-section cleanly.',
        result: {
          title: 'Skeleton-of-Thought + Prompt Chaining',
          slugs: ['skeleton-of-thought', 'prompt-chaining'],
          connectorType: 'sequential',
          rationale:
            'Prevents context fatigue in long deliverables by separating structural architecture from section expansion.',
        },
      },
      {
        label: 'Teaching, learning, or conceptual mastery',
        detail: 'Guide discovery with Socratic questioning calibrated to the learner’s level.',
        result: {
          title: 'Socratic Tutor + Tiered Calibration',
          slugs: ['socratic-tutor', 'tiered-calibration'],
          connectorType: 'parallel',
          rationale:
            'Builds durable understanding by matching cognitive depth to the audience and prompting active reasoning instead of info-dumping.',
        },
      },
    ],
  },
};

export function DecisionWizard({
  frameworks,
  pairingTable,
  onSelectFramework,
  onLaunchStack,
}: DecisionWizardProps) {
  const [nodeId, setNodeId] = useState<string>('q1');
  const [trail, setTrail] = useState<{ question: string; answer: string }[]>([]);
  const [result, setResult] = useState<WizardNode['options'][number]['result'] | null>(null);

  const currentNode = WIZARD_NODES[nodeId];

  const handleChoose = (opt: WizardNode['options'][number]) => {
    setTrail((prev) => [...prev, { question: currentNode.question, answer: opt.label }]);
    if (opt.result) {
      setResult(opt.result);
    } else if (opt.nextNodeId) {
      setNodeId(opt.nextNodeId);
    }
  };

  const handleReset = () => {
    setNodeId('q1');
    setTrail([]);
    setResult(null);
  };

  const getFrameworkBySlug = (slug: string) => frameworks.find((f) => f.slug === slug);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 lg:px-10 lg:py-10 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-[#26262E] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
            Quick-Reference Selection Matrix
          </p>
          <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#F4F4F5]">
            Interactive Decision Wizard
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Answer up to 5 routing questions to match your task to the optimal framework combination.
          </p>
        </div>

        {(trail.length > 0 || result) && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Start Over
          </button>
        )}
      </div>

      {/* Wizard Card */}
      <section className="rounded-xl border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-6 lg:p-8 space-y-6">
        {/* Progress Breadcrumb Trail */}
        {trail.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 border-b border-zinc-100 dark:border-[#1E1E25] pb-4">
            {trail.map((step, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <span className="text-zinc-700 dark:text-zinc-300 font-medium">{step.answer}</span>
                {i < trail.length - 1 && <span aria-hidden="true">/</span>}
              </span>
            ))}
          </div>
        )}

        {!result ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs tabular-nums text-[#EA580C] dark:text-[#F97316]">
                Step {currentNode.stepNumber} of 05
              </div>
              <h2 className="font-display text-xl lg:text-2xl font-semibold text-zinc-950 dark:text-zinc-100">
                {currentNode.question}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{currentNode.helper}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentNode.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoose(opt)}
                  className="group flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#16161C] p-5 text-left hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-[#EA580C] dark:group-hover:text-[#FB923C] transition-colors">
                        {opt.label}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#EA580C] dark:group-hover:text-[#F97316] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {opt.detail}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Recommended Strategy
              </div>
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-100">
                {result.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
                {result.rationale}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.slugs.map((slug, idx) => {
                const fw = getFrameworkBySlug(slug);
                if (!fw) return null;
                return (
                  <div
                    key={slug}
                    className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#16161C] p-4 space-y-2.5"
                  >
                    <div className="text-xs font-mono tabular-nums text-zinc-500">
                      {result.connectorType === 'sequential' ? `Stage 0${idx + 1}` : `Layer 0${idx + 1}`}
                    </div>
                    <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      {fw.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {fw.whenToUse}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectFramework(fw.slug)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer pt-1"
                    >
                      Open framework
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onLaunchStack(result.title, result.slugs, result.connectorType, result.rationale)
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                Assemble Combined Stack in Builder
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md border border-zinc-200 dark:border-[#26262E] px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
              >
                Run Another Scenario
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Complete Pairing Table from reference/selection-matrix.md */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-100">
            Task-to-Framework Pairing Matrix
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Direct lookup table from the repository Selection Matrix—click any pairing to assemble it immediately.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-[#26262E] text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                <th className="py-3 px-4">Task / Situation</th>
                <th className="py-3 px-4">Recommended Combination</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-[#26262E] text-sm">
              {pairingTable.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-zinc-50 dark:hover:bg-[#16161C] transition-colors"
                >
                  <td className="py-3 px-4 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    {row.situation}
                  </td>
                  <td className="py-3 px-4 text-xs text-zinc-600 dark:text-zinc-300">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {row.recommendedSlugs.map((slug, idx) => {
                        const fw = getFrameworkBySlug(slug);
                        return (
                          <span key={slug} className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectFramework(slug)}
                              className="text-zinc-800 dark:text-zinc-200 hover:text-[#EA580C] dark:hover:text-[#F97316] underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-2 cursor-pointer"
                            >
                              {fw ? fw.title.replace(/\s*\([^)]*\)$/, '') : slug}
                            </button>
                            {idx < row.recommendedSlugs.length - 1 && (
                              <span className="text-zinc-400">+</span>
                            )}
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchStack(
                          row.recommendationText,
                          row.recommendedSlugs,
                          'parallel',
                          row.situation
                        )
                      }
                      className="text-xs font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline cursor-pointer"
                    >
                      Load Stack
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
