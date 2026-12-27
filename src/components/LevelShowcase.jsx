import { useState } from 'react';
import { CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { playTap } from '../utils/sfx';

const UPCOMING_DETAILS = {
  2: {
    title: '2. Seviye (7–9 Yaş) çok yakında!',
    description:
      'Daha detaylı çizimler, yeni temalar ve farklı çeşitler düzenli güncellemelerle uygulamaya eklenecek.',
    borderClass: 'border-sky-200 bg-sky-50/95 text-sky-950',
    iconClass: 'text-sky-500',
  },
  3: {
    title: '3. Seviye (9+ Yaş) çok yakında!',
    description:
      'İleri düzey çizimler, sahne kompozisyonları ve yeni kategoriler güncellemelerle eklenecek.',
    borderClass: 'border-violet-200 bg-violet-50/95 text-violet-950',
    iconClass: 'text-violet-500',
  },
};

const UPCOMING_TAGS = [
  { label: '2. Seviye • 7–9 Yaş', className: 'bg-sky-100 text-sky-800' },
  { label: '3. Seviye • 9+ Yaş', className: 'bg-violet-100 text-violet-800' },
  { label: 'Uzay & Gezegenler', className: 'bg-indigo-100 text-indigo-800' },
  { label: 'Meslekler', className: 'bg-amber-100 text-amber-800' },
  { label: 'Masal Dünyası', className: 'bg-pink-100 text-pink-800' },
  { label: 'Doğa Manzaraları', className: 'bg-emerald-100 text-emerald-800' },
];

export function LevelStrip({ totalFigures, soundEnabled }) {
  const [infoLevelId, setInfoLevelId] = useState(null);

  const handleLevelClick = (levelId) => {
    playTap(soundEnabled);
    if (levelId === 1) {
      setInfoLevelId(null);
      return;
    }
    setInfoLevelId((prev) => (prev === levelId ? null : levelId));
  };

  const activeDetail = infoLevelId ? UPCOMING_DETAILS[infoLevelId] : null;

  return (
    <section aria-label="Seviyeler ve yaş grupları" className="mb-3">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => handleLevelClick(1)}
          aria-pressed={true}
          className="min-h-[76px] rounded-2xl bg-emerald-500 text-white border-4 border-white shadow-md px-2 py-2 flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-transform"
        >
          <div className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2.8} />
            <span className="text-xs font-extrabold leading-tight">1. Seviye</span>
          </div>
          <span className="text-[11px] font-bold text-emerald-50 leading-tight">
            5–7 Yaş
          </span>
          <span className="mt-0.5 px-2 py-0.5 rounded-full bg-white/25 text-[10px] font-extrabold leading-none">
            {totalFigures} Çizim
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleLevelClick(2)}
          aria-expanded={infoLevelId === 2}
          className={`min-h-[76px] rounded-2xl bg-white/85 border-2 border-dashed px-2 py-2 flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all ${
            infoLevelId === 2
              ? 'border-sky-500 ring-2 ring-sky-200 shadow-sm'
              : 'border-sky-300'
          }`}
        >
          <div className="flex items-center gap-1 text-slate-700">
            <Lock className="w-3.5 h-3.5 text-sky-500 shrink-0" strokeWidth={2.5} />
            <span className="text-xs font-extrabold leading-tight">2. Seviye</span>
          </div>
          <span className="text-[11px] font-bold text-slate-500 leading-tight">
            7–9 Yaş
          </span>
          <span className="mt-0.5 px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-extrabold leading-none">
            Yakında
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleLevelClick(3)}
          aria-expanded={infoLevelId === 3}
          className={`min-h-[76px] rounded-2xl bg-white/85 border-2 border-dashed px-2 py-2 flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all ${
            infoLevelId === 3
              ? 'border-violet-500 ring-2 ring-violet-200 shadow-sm'
              : 'border-violet-300'
          }`}
        >
          <div className="flex items-center gap-1 text-slate-700">
            <Lock className="w-3.5 h-3.5 text-violet-500 shrink-0" strokeWidth={2.5} />
            <span className="text-xs font-extrabold leading-tight">3. Seviye</span>
          </div>
          <span className="text-[11px] font-bold text-slate-500 leading-tight">
            9+ Yaş
          </span>
          <span className="mt-0.5 px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-extrabold leading-none">
            Yakında
          </span>
        </button>
      </div>

      {activeDetail && (
        <div
          role="status"
          className={`mt-2.5 rounded-2xl border-2 p-3 shadow-sm flex items-start gap-2.5 animate-pop-in ${activeDetail.borderClass}`}
        >
          <Sparkles
            className={`w-5 h-5 shrink-0 mt-0.5 ${activeDetail.iconClass}`}
            strokeWidth={2.4}
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-extrabold leading-snug">{activeDetail.title}</p>
            <p className="text-[11px] font-medium opacity-85 mt-0.5 leading-snug">
              {activeDetail.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInfoLevelId(null)}
            aria-label="Bilgiyi kapat"
            className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center shrink-0 active:scale-90"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </section>
  );
}

export function UpcomingFooterCard() {
  return (
    <section
      aria-label="Yakında gelecek güncellemeler"
      className="mt-6 rounded-[28px] bg-white/90 border-4 border-amber-100 p-4 shadow-sm"
    >
      <div className="flex items-center gap-2 text-amber-600 mb-1.5">
        <Sparkles className="w-5 h-5 shrink-0" strokeWidth={2.5} />
        <h2 className="text-sm font-extrabold text-slate-800">
          Yeni Seviyeler ve Çeşitler Yakında!
        </h2>
      </div>

      <p className="text-xs font-medium text-slate-600 leading-relaxed">
        Uygulamamız sadece 1. Seviye ile sınırlı değil. Yeni yaş grupları (7–9 Yaş,
        9+ Yaş) ve yepyeni çizim kategorileri güncellemelerle düzenli olarak
        eklenecek.
      </p>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {UPCOMING_TAGS.map((tag) => (
          <span
            key={tag.label}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${tag.className}`}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </section>
  );
}
