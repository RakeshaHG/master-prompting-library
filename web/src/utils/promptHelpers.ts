import type { CheatEntry, Framework } from '../types/library';

const PLACEHOLDER_REGEX = /\[([A-Z0-9_ /+\-:.,()]{2,64})\]/g;

export function extractPlaceholders(template: string): string[] {
  const matches = [...template.matchAll(PLACEHOLDER_REGEX)];
  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const match of matches) {
    const token = match[1].trim();
    if (!seen.has(token)) {
      seen.add(token);
      tokens.push(token);
    }
  }
  return tokens;
}

export function formatPlaceholderLabel(token: string): string {
  return token
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function applyPlaceholders(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(PLACEHOLDER_REGEX, (fullMatch, rawToken: string) => {
    const token = rawToken.trim();
    const val = values[token];
    return val && val.trim().length > 0 ? val : fullMatch;
  });
}

export interface TemplateSegment {
  type: 'text' | 'filled' | 'unfilled';
  content: string;
  token?: string;
}

export function segmentPromptTemplate(
  template: string,
  values: Record<string, string>
): TemplateSegment[] {
  const segments: TemplateSegment[] = [];
  let lastIndex = 0;
  const regex = new RegExp(PLACEHOLDER_REGEX.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = regex.exec(template)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: template.slice(lastIndex, match.index),
      });
    }
    const token = match[1].trim();
    const val = values[token];
    if (val && val.trim().length > 0) {
      segments.push({ type: 'filled', content: val, token });
    } else {
      segments.push({ type: 'unfilled', content: match[0], token });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < template.length) {
    segments.push({ type: 'text', content: template.slice(lastIndex) });
  }

  return segments;
}

export function computePromptMetrics(text: string): {
  chars: number;
  words: number;
  estimatedTokens: number;
} {
  const trimmed = text.trim();
  if (!trimmed) {
    return { chars: 0, words: 0, estimatedTokens: 0 };
  }
  const chars = trimmed.length;
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const estimatedTokens = Math.max(1, Math.ceil(chars / 4));
  return { chars, words, estimatedTokens };
}

export function assembleStackedTemplate(
  frameworks: Framework[],
  connectorType: 'parallel' | 'sequential'
): string {
  return frameworks
    .map((fw, idx) => {
      const stagePrefix =
        connectorType === 'sequential'
          ? `=== STAGE ${idx + 1}: ${fw.title.toUpperCase()} ===`
          : `=== LAYER ${idx + 1}: ${fw.title.toUpperCase()} ===`;
      const instruction =
        connectorType === 'sequential' && idx > 0
          ? `Use the verified output from Stage ${idx} as input to this stage.\n\n`
          : '';
      return `${stagePrefix}\n${instruction}${fw.template}`;
    })
    .join('\n\n----------------------------------------\n\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function buildPlainTextCheatSheet(entries: CheatEntry[]): string {
  const lines = [
    'MASTER PROMPTING LIBRARY - 1-PAGE PROMPTING CHEAT SHEET',
    '21 Core Frameworks & Micro-Templates',
    '====================================================================',
    '',
  ];
  for (const entry of entries) {
    lines.push(`${entry.number}. ${entry.title} (${entry.shortTag})`);
    lines.push(entry.microTemplate);
    lines.push('');
  }
  return lines.join('\n');
}
