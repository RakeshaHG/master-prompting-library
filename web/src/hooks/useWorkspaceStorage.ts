import { useEffect, useState, useCallback } from 'react';
import type { Framework, RunHistoryEntry, SavedPreset } from '../types/library';
import { extractPlaceholders } from '../utils/promptHelpers';

const STORAGE_KEYS = {
  favorites: 'mpl_favorites_v1',
  customFrameworks: 'mpl_custom_frameworks_v1',
  presets: 'mpl_saved_presets_v1',
  placeholderDrafts: 'mpl_placeholder_drafts_v1',
  runHistory: 'mpl_run_history_v1',
  theme: 'mpl_theme_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useWorkspaceStorage(seedCustomFrameworks: Framework[]) {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    readStorage<'dark' | 'light'>(STORAGE_KEYS.theme, 'dark')
  );

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, ['co-star', 'xml-context-grounding'])
  );

  const [customFrameworks, setCustomFrameworks] = useState<Framework[]>(() => {
    const stored = readStorage<Framework[] | null>(STORAGE_KEYS.customFrameworks, null);
    return stored !== null ? stored : seedCustomFrameworks;
  });

  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>(() =>
    readStorage<SavedPreset[]>(STORAGE_KEYS.presets, [])
  );

  const [placeholderDrafts, setPlaceholderDrafts] = useState<Record<string, Record<string, string>>>(() =>
    readStorage<Record<string, Record<string, string>>>(STORAGE_KEYS.placeholderDrafts, {})
  );

  const [runHistory, setRunHistory] = useState<RunHistoryEntry[]>(() =>
    readStorage<RunHistoryEntry[]>(STORAGE_KEYS.runHistory, [])
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0B0B0D' : '#FAF9F7');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteIds));
    } catch {
      // Ignore
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customFrameworks, JSON.stringify(customFrameworks));
    } catch {
      // Ignore
    }
  }, [customFrameworks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.presets, JSON.stringify(savedPresets));
    } catch {
      // Ignore
    }
  }, [savedPresets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.placeholderDrafts, JSON.stringify(placeholderDrafts));
    } catch {
      // Ignore
    }
  }, [placeholderDrafts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.runHistory, JSON.stringify(runHistory));
    } catch {
      // Ignore
    }
  }, [runHistory]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavoriteIds((prev) =>
      prev.includes(slug) ? prev.filter((id) => id !== slug) : [slug, ...prev]
    );
  }, []);

  const updatePlaceholderValue = useCallback(
    (frameworkSlug: string, token: string, value: string) => {
      setPlaceholderDrafts((prev) => ({
        ...prev,
        [frameworkSlug]: {
          ...(prev[frameworkSlug] || {}),
          [token]: value,
        },
      }));
    },
    []
  );

  const setAllPlaceholdersForFramework = useCallback(
    (frameworkSlug: string, values: Record<string, string>) => {
      setPlaceholderDrafts((prev) => ({
        ...prev,
        [frameworkSlug]: values,
      }));
    },
    []
  );

  const clearPlaceholdersForFramework = useCallback((frameworkSlug: string) => {
    setPlaceholderDrafts((prev) => {
      const next = { ...prev };
      delete next[frameworkSlug];
      return next;
    });
  }, []);

  const upsertCustomFramework = useCallback(
    (input: {
      id?: string;
      title: string;
      whenToUse: string;
      template: string;
      shortTag?: string;
    }): Framework => {
      const cleanTitle = input.title.trim();
      const slugBase = cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const slug = input.id || `custom-${slugBase || 'prompt'}-${Date.now().toString(36)}`;
      const placeholders = extractPlaceholders(input.template);

      const existing = customFrameworks.find((fw) => fw.slug === slug);
      const nextFw: Framework = {
        id: slug,
        slug,
        sourceId: existing?.sourceId || 'custom',
        order: existing?.order || 200 + customFrameworks.length,
        title: cleanTitle,
        categoryId: 'custom',
        whenToUse: input.whenToUse.trim(),
        template: input.template.trim(),
        placeholders,
        microTemplate: input.template.trim().slice(0, 220),
        shortTag: input.shortTag?.trim() || 'Custom Sandbox Prompt',
        examples: existing?.examples || [],
        isCustom: true,
      };

      setCustomFrameworks((prev) => {
        const existsInPrev = prev.some((fw) => fw.slug === slug);
        if (existsInPrev) {
          return prev.map((fw) => (fw.slug === slug ? nextFw : fw));
        }
        return [nextFw, ...prev];
      });

      return nextFw;
    },
    [customFrameworks]
  );

  const deleteCustomFramework = useCallback((slug: string) => {
    setCustomFrameworks((prev) => prev.filter((fw) => fw.slug !== slug));
    setFavoriteIds((prev) => prev.filter((id) => id !== slug));
  }, []);

  const savePreset = useCallback(
    (preset: Omit<SavedPreset, 'id' | 'createdAt'>) => {
      const entry: SavedPreset = {
        ...preset,
        id: `preset-${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
      };
      setSavedPresets((prev) => [entry, ...prev].slice(0, 50));
      return entry;
    },
    []
  );

  const deletePreset = useCallback((id: string) => {
    setSavedPresets((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addRunHistory = useCallback((entry: Omit<RunHistoryEntry, 'id' | 'createdAt'>) => {
    const saved: RunHistoryEntry = {
      ...entry,
      id: `run-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
    };
    setRunHistory((prev) => [saved, ...prev].slice(0, 30));
    return saved;
  }, []);

  const clearRunHistory = useCallback((frameworkSlug?: string) => {
    setRunHistory((prev) =>
      frameworkSlug ? prev.filter((entry) => entry.frameworkSlug !== frameworkSlug) : []
    );
  }, []);

  const exportWorkspaceJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        favoriteIds,
        customFrameworks,
        savedPresets,
        placeholderDrafts,
      },
      null,
      2
    );
  }, [favoriteIds, customFrameworks, savedPresets, placeholderDrafts]);

  const importWorkspaceJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    const INVALID_ERR = { ok: false, error: 'Invalid workspace backup JSON file.' };
    const isPlainObject = (value: unknown): value is Record<string, unknown> =>
      typeof value === 'object' && value !== null && !Array.isArray(value);
    const isNonEmptyString = (value: unknown): value is string =>
      typeof value === 'string' && value.trim().length > 0;

    try {
      const parsed: unknown = JSON.parse(rawJson);
      if (!isPlainObject(parsed)) {
        return INVALID_ERR;
      }

      const hasRecognizedField =
        'favoriteIds' in parsed ||
        'customFrameworks' in parsed ||
        'savedPresets' in parsed ||
        'placeholderDrafts' in parsed;
      if (!hasRecognizedField) {
        return INVALID_ERR;
      }

      let nextFavoriteIds: string[] | null = null;
      if (parsed.favoriteIds !== undefined) {
        if (!Array.isArray(parsed.favoriteIds) || !parsed.favoriteIds.every(isNonEmptyString)) {
          return INVALID_ERR;
        }
        nextFavoriteIds = parsed.favoriteIds;
      }

      let nextCustomFrameworks: Framework[] | null = null;
      if (parsed.customFrameworks !== undefined) {
        if (!Array.isArray(parsed.customFrameworks)) {
          return INVALID_ERR;
        }
        const validatedFrameworks: Framework[] = [];
        for (let idx = 0; idx < parsed.customFrameworks.length; idx++) {
          const item = parsed.customFrameworks[idx];
          if (
            !isPlainObject(item) ||
            !isNonEmptyString(item.slug) ||
            !isNonEmptyString(item.title) ||
            !isNonEmptyString(item.template)
          ) {
            return INVALID_ERR;
          }
          const slug = item.slug.trim();
          const title = item.title.trim();
          const template = item.template;
          validatedFrameworks.push({
            id: isNonEmptyString(item.id) ? item.id.trim() : slug,
            slug,
            sourceId: isNonEmptyString(item.sourceId) ? item.sourceId : 'custom',
            order: typeof item.order === 'number' && Number.isFinite(item.order) ? item.order : 200 + idx,
            title,
            categoryId: isNonEmptyString(item.categoryId) ? item.categoryId : 'custom',
            whenToUse: typeof item.whenToUse === 'string' ? item.whenToUse : '',
            template,
            placeholders: Array.isArray(item.placeholders) && item.placeholders.every((p) => typeof p === 'string')
              ? item.placeholders
              : extractPlaceholders(template),
            microTemplate:
              typeof item.microTemplate === 'string' ? item.microTemplate : template.trim().slice(0, 220),
            shortTag: isNonEmptyString(item.shortTag) ? item.shortTag : 'Custom Sandbox Prompt',
            examples: Array.isArray(item.examples) ? (item.examples as Framework['examples']) : [],
            isCustom: typeof item.isCustom === 'boolean' ? item.isCustom : true,
          });
        }
        nextCustomFrameworks = validatedFrameworks;
      }

      let nextSavedPresets: SavedPreset[] | null = null;
      if (parsed.savedPresets !== undefined) {
        if (!Array.isArray(parsed.savedPresets)) {
          return INVALID_ERR;
        }
        const validatedPresets: SavedPreset[] = [];
        for (const item of parsed.savedPresets) {
          if (!isPlainObject(item) || !isNonEmptyString(item.id) || !isNonEmptyString(item.name)) {
            return INVALID_ERR;
          }
          if (item.values !== undefined && !isPlainObject(item.values)) {
            return INVALID_ERR;
          }
          const rawValues = isPlainObject(item.values) ? item.values : {};
          const cleanValues: Record<string, string> = {};
          for (const [k, v] of Object.entries(rawValues)) {
            if (typeof v !== 'string') {
              return INVALID_ERR;
            }
            cleanValues[k] = v;
          }
          validatedPresets.push({
            id: item.id.trim(),
            name: item.name.trim(),
            frameworkSlug: typeof item.frameworkSlug === 'string' ? item.frameworkSlug : '',
            frameworkTitle: typeof item.frameworkTitle === 'string' ? item.frameworkTitle : '',
            values: cleanValues,
            assembledPrompt: typeof item.assembledPrompt === 'string' ? item.assembledPrompt : '',
            createdAt:
              typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
          });
        }
        nextSavedPresets = validatedPresets;
      }

      let nextPlaceholderDrafts: Record<string, Record<string, string>> | null = null;
      if (parsed.placeholderDrafts !== undefined) {
        if (!isPlainObject(parsed.placeholderDrafts)) {
          return INVALID_ERR;
        }
        const cleanDrafts: Record<string, Record<string, string>> = {};
        for (const [fwSlug, draftMap] of Object.entries(parsed.placeholderDrafts)) {
          if (!isPlainObject(draftMap)) {
            return INVALID_ERR;
          }
          const cleanEntry: Record<string, string> = {};
          for (const [token, val] of Object.entries(draftMap)) {
            if (typeof val !== 'string') {
              return INVALID_ERR;
            }
            cleanEntry[token] = val;
          }
          cleanDrafts[fwSlug] = cleanEntry;
        }
        nextPlaceholderDrafts = cleanDrafts;
      }

      if (nextFavoriteIds !== null) setFavoriteIds(nextFavoriteIds);
      if (nextCustomFrameworks !== null) setCustomFrameworks(nextCustomFrameworks);
      if (nextSavedPresets !== null) setSavedPresets(nextSavedPresets);
      if (nextPlaceholderDrafts !== null) setPlaceholderDrafts(nextPlaceholderDrafts);

      return { ok: true };
    } catch {
      return INVALID_ERR;
    }
  }, []);

  return {
    theme,
    toggleTheme,
    favoriteIds,
    toggleFavorite,
    customFrameworks,
    upsertCustomFramework,
    deleteCustomFramework,
    savedPresets,
    savePreset,
    deletePreset,
    placeholderDrafts,
    updatePlaceholderValue,
    setAllPlaceholdersForFramework,
    clearPlaceholdersForFramework,
    runHistory,
    addRunHistory,
    clearRunHistory,
    exportWorkspaceJson,
    importWorkspaceJson,
  };
}
