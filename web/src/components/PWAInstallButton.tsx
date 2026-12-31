import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Monitor,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall, type DevicePlatform } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'sidebar' | 'hero';
  onNotify?: (message: string) => void;
}

export function PWAInstallButton({
  variant = 'sidebar',
  onNotify,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, platform, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [selectedTab, setSelectedTab] = useState<DevicePlatform>(platform);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setSelectedTab(platform);
  }, [platform]);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  // Hide completely when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const handlePrimaryClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onNotify?.('Master Prompting Library installed as an app.');
      }
      return;
    }
    setShowGuide(true);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      onNotify?.('App URL copied—open in Safari or Chrome to install.');
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      onNotify?.('Copy the URL from your browser address bar to install.');
    }
  };

  return (
    <>
      {variant === 'sidebar' ? (
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="flex w-full items-center justify-between gap-2 rounded-md border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#141418] px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Download className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316] shrink-0" />
            <span className="truncate">
              {isInstallable ? 'Install App' : 'Install App / Shortcut'}
            </span>
          </span>
          <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 shrink-0">
            PWA
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-[#EA580C] dark:hover:border-[#F97316] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" />
          {isInstallable ? 'Install App' : 'Add to Home Screen'}
        </button>
      )}

      {showGuide && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-[#26262E] bg-white dark:bg-[#121216] p-5 sm:p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h2
                  id="pwa-install-title"
                  className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-100"
                >
                  Install Master Prompting Library
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Add as a standalone app shortcut on iOS, Android, or desktop—works offline for all 21 frameworks and 105 examples.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install guide"
                className="rounded-md p-1 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Platform Tabs */}
            <div className="grid grid-cols-3 gap-1 rounded-md bg-zinc-200/70 dark:bg-[#18181D] p-1">
              {(
                [
                  { id: 'ios', label: 'iOS Safari', Icon: Smartphone },
                  { id: 'android', label: 'Android', Icon: Smartphone },
                  { id: 'desktop', label: 'Browser', Icon: Monitor },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedTab(id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    selectedTab === id
                      ? 'bg-white dark:bg-[#24242D] text-zinc-950 dark:text-zinc-100 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {/* Instructions */}
            <div className="rounded-lg border border-zinc-200 dark:border-[#26262E] bg-[#FAF9F7] dark:bg-[#0C0C0F] p-4 space-y-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
              {selectedTab === 'ios' && (
                <ol className="list-decimal pl-4 space-y-2">
                  <li>
                    Open this app directly in <strong>Safari</strong> on iPhone or iPad.
                  </li>
                  <li>
                    Tap the{' '}
                    <span className="inline-flex items-center gap-1 font-semibold text-zinc-950 dark:text-zinc-100">
                      <Share className="h-3 w-3 text-[#EA580C] dark:text-[#F97316]" />
                      Share
                    </span>{' '}
                    button in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong>Add to Home Screen</strong>, then tap{' '}
                    <strong>Add</strong>.
                  </li>
                </ol>
              )}

              {selectedTab === 'android' && (
                <ol className="list-decimal pl-4 space-y-2">
                  <li>
                    Open this app directly in <strong>Chrome</strong> or <strong>Edge</strong> on Android.
                  </li>
                  <li>
                    Tap the browser menu (<strong>⋮</strong>) in the top-right corner.
                  </li>
                  <li>
                    Tap <strong>Install app</strong> or <strong>Add to Home screen</strong> to create a full-screen shortcut.
                  </li>
                </ol>
              )}

              {selectedTab === 'desktop' && (
                <ol className="list-decimal pl-4 space-y-2">
                  <li>
                    <strong>Chrome / Edge</strong>: Click the <strong>Install</strong> icon on the right side of the address bar (or Menu → <em>Save and share → Install page as app</em>).
                  </li>
                  <li>
                    <strong>Safari (macOS)</strong>: Click <strong>File → Add to Dock</strong>.
                  </li>
                  <li>
                    Once installed, launch <strong>PromptLib</strong> directly from your Dock, Start Menu, or Home Screen.
                  </li>
                </ol>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-[#26262E] bg-zinc-50 dark:bg-[#18181D] px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
              >
                {copiedUrl ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedUrl ? 'URL Copied' : 'Copy App URL'}
              </button>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-md bg-[#EA580C] dark:bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C] dark:hover:bg-[#FB923C] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
