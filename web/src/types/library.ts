export interface Category {
  id: string;
  number: string;
  name: string;
  shortName: string;
  description: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  domain: string;
  body: string;
}

export interface Framework {
  id: string;
  slug: string;
  sourceId: string;
  order: number;
  title: string;
  categoryId: string;
  whenToUse: string;
  template: string;
  placeholders: string[];
  microTemplate: string;
  shortTag: string;
  examples: WorkedExample[];
  isCustom: boolean;
}

export interface CheatEntry {
  number: string;
  title: string;
  categoryId: string;
  slug: string;
  shortTag: string;
  microTemplate: string;
}

export interface CombinationRecipe {
  id: string;
  number: string;
  name: string;
  formulaSlugs: string[];
  formulaLabels: string[];
  connectorType: 'parallel' | 'sequential';
  bestFor: string;
}

export interface TroubleshootingEntry {
  id: string;
  symptom: string;
  rootCause: string;
  immediateFix: string;
  recommendedSlugs: string[];
}

export interface PairingEntry {
  id: string;
  situation: string;
  recommendationText: string;
  recommendedSlugs: string[];
}

export interface LibraryDataset {
  categories: Category[];
  frameworks: Framework[];
  customSeedFrameworks: Framework[];
  cheatEntries: CheatEntry[];
  recipes: CombinationRecipe[];
  troubleshooting: TroubleshootingEntry[];
  pairingTable: PairingEntry[];
}

export interface SavedPreset {
  id: string;
  name: string;
  frameworkSlug: string;
  frameworkTitle: string;
  values: Record<string, string>;
  assembledPrompt: string;
  createdAt: string;
}

export type ActiveView =
  | 'overview'
  | 'framework'
  | 'wizard'
  | 'recipes'
  | 'troubleshooter'
  | 'cheatsheet'
  | 'custom';

export interface ActiveStackContext {
  name: string;
  slugs: string[];
  connectorType: 'parallel' | 'sequential';
  bestFor: string;
  assembledTemplate: string;
}

export type ThinkingLevel = 'minimal' | 'low' | 'medium' | 'high';

export interface RunHistoryEntry {
  id: string;
  frameworkSlug: string;
  frameworkTitle: string;
  prompt: string;
  systemInstruction?: string;
  thinkingLevel: ThinkingLevel;
  output: string;
  createdAt: string;
}

export interface RefineResult {
  summary: string;
  strengths: string[];
  gaps: string[];
  refinedPrompt: string;
  model?: string;
}
