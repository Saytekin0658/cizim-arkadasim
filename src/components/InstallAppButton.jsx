import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { playTap } from '../utils/sfx';

function detectStandalone() {
  if (Capacitor.isNativePlatform()) return true;
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function detectInitialTab() {
  if (typeof navigator === 'undefined') return 'ios';
  return /android/i.test(navigator.userAgent) ? 'android' : 'ios';
}

export default function InstallAppButton({ soundEnabled }) {
  const [isStandalone, setIsStandalone] = useState(detectStandalone);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [activeTab, setActiveTab] = useState(detectInitialTab);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayChange = () => setIsStandalone(detectStandalone());

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleInstalled = () => {
      setDeferredPrompt(null);
      setShowGuide(false);
      setIsStandalone(true);
    };

    mediaQuery?.addEventListener?.('change', handleDisplayChange);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      mediaQuery?.removeEventListener?.('change', handleDisplayChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  if (isStandalone) return null;

  const handleInstallClick = async () => {
    playTap(soundEnabled);
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          setDeferredPrompt(null);
          return;
        }
      } catch {
        // Fallback to manual guide modal
      }
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="Uygulamayı telefona yükle"
        className="h-14 px-3 rounded-2xl bg-emerald-500 text-white border-4 border-white shadow-md flex items-center gap-1.5 font-extrabold text-sm active:scale-95 transition-transform"
      >
        <Download className="w-5 h-5 shrink-0" strokeWidth={2.8} />
        <span>Yükle</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Telefonuna Uygulama Olarak Ekle"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-[#FFF8EC] border-4 border-white shadow-2xl p-5 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                  <Smartphone className="w-5 h-5" strokeWidth={2.5} />
                </div>
                <h2 className="text-base font-extrabold text-slate-800">
                  Telefona Uygulama Olarak Ekle
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Kapat"
                className="w-9 h-9 rounded-full bg-white text-slate-600 flex items-center justify-center shadow-sm active:scale-90"
              >
                <X className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setActiveTab('ios')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold border-2 transition-all ${
                  activeTab === 'ios'
                    ? 'bg-sky-500 text-white border-white shadow-sm'
                    : 'bg-white text-slate-600 border-amber-100'
                }`}
              >
                iPhone / iPad (Safari)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('android')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold border-2 transition-all ${
                  activeTab === 'android'
                    ? 'bg-emerald-500 text-white border-white shadow-sm'
                    : 'bg-white text-slate-600 border-amber-100'
                }`}
              >
                Android (Chrome)
              </button>
            </div>

            {activeTab === 'ios' ? (
              <ol className="space-y-2.5 text-xs font-semibold text-slate-700 bg-white rounded-2xl p-4 border-2 border-amber-100">
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-extrabold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span className="flex-1">
                    Safari alt çubuğundaki <strong>Paylaş</strong> simgesine dokun.
                  </span>
                  <Share className="w-5 h-5 text-sky-500 shrink-0" />
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-extrabold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span className="flex-1">
                    Listede aşağı kaydırıp <strong>&ldquo;Ana Ekrana Ekle&rdquo;</strong> seçeneğine dokun.
                  </span>
                  <PlusSquare className="w-5 h-5 text-sky-500 shrink-0" />
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-extrabold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span className="flex-1">
                    Sağ üstten <strong>&ldquo;Ekle&rdquo;</strong> butonuna bas; uygulama ana ekranına gelir.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-xs font-semibold text-slate-700 bg-white rounded-2xl p-4 border-2 border-amber-100">
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span className="flex-1">
                    Chrome sağ üst köşesindeki <strong>menü (⋮)</strong> simgesine dokun.
                  </span>
                  <MoreVertical className="w-5 h-5 text-emerald-600 shrink-0" />
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span className="flex-1">
                    <strong>&ldquo;Uygulamayı yükle&rdquo;</strong> veya{' '}
                    <strong>&ldquo;Ana ekrana ekle&rdquo;</strong> seçeneğine dokun.
                  </span>
                  <Download className="w-5 h-5 text-emerald-600 shrink-0" />
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span className="flex-1">
                    Açılan pencerede <strong>&ldquo;Yükle&rdquo;</strong> butonuna bas.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full py-3 rounded-2xl bg-amber-400 text-white font-extrabold text-sm border-2 border-white shadow-sm active:scale-95 transition-transform"
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </>
  );
}
