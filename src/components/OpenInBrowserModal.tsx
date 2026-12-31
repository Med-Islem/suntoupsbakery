import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  getBrowserPlatform,
  tryRedirectToDefaultBrowser,
} from '../utils/inAppBrowser';

interface OpenInBrowserModalProps {
  targetUrl: string;
  redirectAttempted: boolean;
  onBeforeRedirect: () => void;
  onDownloadHere: () => void;
  onClose: () => void;
}

/**
 * Friendly fallback modal shown when a user tries to download a card from an
 * embedded in-app browser like Messenger. On Android it pairs with an automatic
 * intent:// jump to the default browser; on iOS it offers direct link/copy + Safari tip.
 */
export function OpenInBrowserModal({
  targetUrl,
  redirectAttempted,
  onBeforeRedirect,
  onDownloadHere,
  onClose,
}: OpenInBrowserModalProps) {
  const { t } = useAppPreferences();
  const [copied, setCopied] = useState(false);
  const platform = getBrowserPlatform();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleOpenClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onBeforeRedirect();
    if (platform === 'android') {
      event.preventDefault();
      tryRedirectToDefaultBrowser(targetUrl);
    }
    bakeryAudio.playPop();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      bakeryAudio.playPop();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard may be blocked in strict WebViews — ignore silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/50 dark:bg-[#050811]/80 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-browser-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-card-pop relative w-full max-w-sm rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] p-6 text-center shadow-bakery dark:border-[#556788] dark:bg-[#131926]">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="jelly-btn absolute end-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
        >
          <X className="h-4.5 w-4.5 stroke-[2.8]" aria-hidden="true" />
        </button>

        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-[#4A2F27] bg-[#F8E7C4] text-[#4A2F27] shadow-bakery-sm dark:border-[#556788] dark:bg-[#1A2233] dark:text-[#B8A88D]">
          <ExternalLink className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
        </div>

        <h2
          id="open-browser-title"
          className="font-display text-2xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]"
        >
          {t.inAppTitle}
        </h2>

        <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[#6C4B40] dark:text-[#94A0B8]">
          {redirectAttempted
            ? t.inAppBodyAndroid
            : platform === 'ios'
              ? t.inAppBodyIos
              : t.inAppBodyGeneric}
        </p>

        <div className="mt-4 rounded-2xl border-2 border-dashed border-[#D99A5B]/80 bg-[#FFFBF2] px-3.5 py-2.5 text-xs sm:text-sm font-bold leading-snug text-[#4A2F27] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#C5D0E4]">
          {platform === 'ios' ? t.inAppTipIos : t.inAppTipGeneric}
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenClick}
            className="jelly-btn shadow-bakery-press inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[3px] border-[#4A2F27] bg-[#D99A5B] px-5 py-2.5 font-display text-lg font-bold text-[#4A2F27] hover:bg-[#E0A467] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:text-[#E8ECF5] dark:hover:bg-[#465C82]"
          >
            <ExternalLink className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
            <span>{t.inAppOpenBtn}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="jelly-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-5 py-2 text-sm sm:text-base font-bold text-[#4A2F27] shadow-bakery-sm hover:bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
                <span>{t.inAppCopied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.inAppCopyBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onDownloadHere();
            }}
            className="mt-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs sm:text-sm font-bold text-[#6C4B40] underline decoration-[#6C4B40]/45 underline-offset-4 hover:text-[#4A2F27] dark:text-[#94A0B8] dark:decoration-[#94A0B8]/40 dark:hover:text-[#D8DCE6]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>{t.inAppTryAnyway}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
