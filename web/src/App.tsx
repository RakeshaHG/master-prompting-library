import { useCallback, useMemo, useState } from 'react';
import rawLibraryData from './data/library.json';
import type {
  ActiveStackContext,
  ActiveView,
  Framework,
  LibraryDataset,
} from './types/library';
import { useWorkspaceStorage } from './hooks/useWorkspaceStorage';
import { assembleStackedTemplate, downloadTextFile } from './utils/promptHelpers';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { LibraryOverview } from './components/LibraryOverview';
import { FrameworkStudio } from './components/FrameworkStudio';
import { DecisionWizard } from './components/DecisionWizard';
import { RecipeStacker } from './components/RecipeStacker';
import { TroubleshooterView } from './components/TroubleshooterView';
import { CheatSheetView } from './components/CheatSheetView';
import { CustomSandboxView } from './components/CustomSandboxView';
import { CustomPromptModal } from './components/CustomPromptModal';
import { OfflineIndicator } from './components/OfflineIndicator';

const dataset = rawLibraryData as LibraryDataset;

export default function App() {
  const storage = useWorkspaceStorage(dataset.customSeedFrameworks);

  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeStack, setActiveStack] = useState<ActiveStackContext | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFramework, setEditingFramework] = useState<Framework | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const allFrameworks = useMemo(
    () => [...dataset.frameworks, ...storage.customFrameworks],
    [storage.customFrameworks]
  );

  const selectedFramework = useMemo(
    () => (selectedSlug ? allFrameworks.find((f) => f.slug === selectedSlug) || null : null),
    [allFrameworks, selectedSlug]
  );

  const handleNavigate = useCallback((view: ActiveView) => {
    setActiveView(view);
    if (view !== 'framework') {
      setActiveStack(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectFramework = useCallback((slug: string) => {
    setActiveStack(null);
    setSelectedSlug(slug);
    setActiveView('framework');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLaunchStack = useCallback(
    (
      name: string,
      slugs: string[],
      connectorType: 'parallel' | 'sequential',
      bestFor: string
    ) => {
      const resolved = slugs
        .map((s) => allFrameworks.find((f) => f.slug === s))
        .filter((f): f is Framework => Boolean(f));
      if (resolved.length === 0) return;

      const assembledTemplate = assembleStackedTemplate(resolved, connectorType);
      setSelectedSlug(null);
      setActiveStack({
        name,
        slugs: resolved.map((f) => f.slug),
        connectorType,
        bestFor,
        assembledTemplate,
      });
      setActiveView('framework');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`Assembled "${name}" stack.`);
    },
    [allFrameworks, notify]
  );

  const handleOpenNewPrompt = useCallback(() => {
    setEditingFramework(null);
    setIsModalOpen(true);
  }, []);

  const handleEditCustomFramework = useCallback((fw: Framework) => {
    setEditingFramework(fw);
    setIsModalOpen(true);
  }, []);

  const handleDuplicateToCustom = useCallback((fw: Framework) => {
    setEditingFramework({
      ...fw,
      isCustom: false,
      title: `${fw.title} (Custom)`,
    });
    setIsModalOpen(true);
  }, []);

  const handleSaveCustomPrompt = useCallback(
    (data: {
      id?: string;
      title: string;
      whenToUse: string;
      template: string;
      shortTag?: string;
    }) => {
      const saved = storage.upsertCustomFramework(data);
      setActiveStack(null);
      setSelectedSlug(saved.slug);
      setActiveView('framework');
      notify(`Saved custom prompt "${saved.title}".`);
    },
    [storage, notify]
  );

  const handleDeleteCustomFramework = useCallback(
    (slug: string) => {
      storage.deleteCustomFramework(slug);
      if (selectedSlug === slug) {
        setSelectedSlug(null);
        setActiveView('custom');
      }
      notify('Deleted custom prompt.');
    },
    [storage, selectedSlug, notify]
  );

  const handleExportBackup = useCallback(() => {
    const json = storage.exportWorkspaceJson();
    downloadTextFile(
      'master-prompting-library-workspace.json',
      json,
      'application/json;charset=utf-8'
    );
    notify('Exported workspace backup JSON.');
  }, [storage, notify]);

  const handleImportBackup = useCallback(
    (rawText: string) => {
      const result = storage.importWorkspaceJson(rawText);
      if (result.ok) {
        notify('Imported workspace backup successfully.');
      } else {
        notify(result.error || 'Failed to import backup.');
      }
    },
    [storage, notify]
  );

  const activeDraftKey = activeStack
    ? `stack:${activeStack.slugs.join('+')}`
    : selectedFramework?.slug || '';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] dark:bg-[#0B0B0D] text-zinc-900 dark:text-[#F4F4F5]">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenNewPrompt={handleOpenNewPrompt}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((o) => !o)}
      />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          categories={dataset.categories}
          frameworks={dataset.frameworks}
          customFrameworks={storage.customFrameworks}
          favoriteIds={storage.favoriteIds}
          activeView={activeView}
          selectedSlug={selectedSlug}
          searchQuery={searchQuery}
          onlyFavorites={onlyFavorites}
          collapsedCategories={collapsedCategories}
          theme={storage.theme}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onSearchChange={setSearchQuery}
          onToggleOnlyFavorites={() => setOnlyFavorites((v) => !v)}
          onToggleCategory={(catId) =>
            setCollapsedCategories((prev) => ({ ...prev, [catId]: !prev[catId] }))
          }
          onSelectFramework={handleSelectFramework}
          onNavigate={handleNavigate}
          onToggleTheme={storage.toggleTheme}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
          onNotify={notify}
        />

        <main className="flex-1 min-w-0">
          {activeView === 'overview' && (
            <LibraryOverview
              categories={dataset.categories}
              frameworks={dataset.frameworks}
              customFrameworks={storage.customFrameworks}
              favoriteIds={storage.favoriteIds}
              searchQuery={searchQuery}
              onSelectFramework={handleSelectFramework}
              onToggleFavorite={storage.toggleFavorite}
              onNavigate={handleNavigate}
              onClearSearch={() => setSearchQuery('')}
              onNotify={notify}
            />
          )}

          {activeView === 'framework' && (
            <FrameworkStudio
              framework={selectedFramework}
              activeStack={activeStack}
              categories={dataset.categories}
              isFavorite={
                selectedFramework ? storage.favoriteIds.includes(selectedFramework.slug) : false
              }
              placeholderValues={storage.placeholderDrafts[activeDraftKey] || {}}
              savedPresets={storage.savedPresets}
              runHistory={storage.runHistory}
              onBackToOverview={() => handleNavigate('overview')}
              onToggleFavorite={storage.toggleFavorite}
              onUpdatePlaceholder={storage.updatePlaceholderValue}
              onSetAllPlaceholders={storage.setAllPlaceholdersForFramework}
              onClearPlaceholders={storage.clearPlaceholdersForFramework}
              onSavePreset={storage.savePreset}
              onDeletePreset={storage.deletePreset}
              onAddRunHistory={storage.addRunHistory}
              onClearRunHistory={storage.clearRunHistory}
              onEditCustomFramework={handleEditCustomFramework}
              onDeleteCustomFramework={handleDeleteCustomFramework}
              onDuplicateToCustom={handleDuplicateToCustom}
              onNotify={notify}
            />
          )}

          {activeView === 'wizard' && (
            <DecisionWizard
              frameworks={dataset.frameworks}
              pairingTable={dataset.pairingTable}
              onSelectFramework={handleSelectFramework}
              onLaunchStack={handleLaunchStack}
            />
          )}

          {activeView === 'recipes' && (
            <RecipeStacker
              recipes={dataset.recipes}
              allFrameworks={allFrameworks}
              onSelectFramework={handleSelectFramework}
              onLaunchStack={handleLaunchStack}
            />
          )}

          {activeView === 'troubleshooter' && (
            <TroubleshooterView
              entries={dataset.troubleshooting}
              frameworks={dataset.frameworks}
              onSelectFramework={handleSelectFramework}
              onLaunchStack={handleLaunchStack}
            />
          )}

          {activeView === 'cheatsheet' && (
            <CheatSheetView
              entries={dataset.cheatEntries}
              onSelectFramework={handleSelectFramework}
              onNotify={notify}
            />
          )}

          {activeView === 'custom' && (
            <CustomSandboxView
              customFrameworks={storage.customFrameworks}
              onSelectFramework={handleSelectFramework}
              onCreateNew={handleOpenNewPrompt}
              onEdit={handleEditCustomFramework}
              onDelete={handleDeleteCustomFramework}
            />
          )}
        </main>
      </div>

      <CustomPromptModal
        isOpen={isModalOpen}
        editingFramework={editingFramework}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCustomPrompt}
      />

      <OfflineIndicator />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 rounded-md border border-zinc-200 dark:border-[#2C2C36] bg-zinc-950 dark:bg-[#1A1A22] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
