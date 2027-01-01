import { useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck, Sparkles, X } from 'lucide-react';
import { AGE_GROUPS } from '../data/ageGroups';
import { playTap } from '../utils/sfx';

const UPCOMING_DETAILS = {
  2: {
    title: '2. Seviye (7–9 Yaş) çok yakında!',
    description:
      'Onay panelinden 7–9 yaş çizimlerini onayladığında bu seviye otomatik olarak açılır.',
    borderClass: 'border-sky-200 bg-sky-50/95 text-sky-950',
    iconClass: 'text-sky-500',
  },
  3: {
    title: '3. Seviye (9+ Yaş) çok yakında!',
    description:
      'İleri düzey çizimler, sahne kompozisyonları ve yeni kategoriler onaylandıkça eklenecek.',
    borderClass: 'border-violet-200 bg-violet-50/95 text-violet-950',
    iconClass: 'text-violet-500',
  },
  4: {
    title: 'Kahramanlar (Özel Seri) çok yakında!',
    description:
      'Onay panelinden Kahramanlar çizimlerini onayladığında bu özel ince çizgili seri otomatik olarak açılır.',
    borderClass: 'border-rose-200 bg-rose-50/95 text-rose-950',
    iconClass: 'text-rose-500',
  },
};

const UPCOMING_TAGS = [
  { label: '2. Seviye • 7–9 Yaş', className: 'bg-sky-100 text-sky-800' },
  { label: '3. Seviye • 9+ Yaş', className: 'bg-violet-100 text-violet-800' },
  { label: 'Kahramanlar • Özel Seri', className: 'bg-rose-100 text-rose-800' },
  { label: 'Uzay & Gezegenler', className: 'bg-indigo-100 text-indigo-800' },
  { label: 'Meslekler', className: 'bg-amber-100 text-amber-800' },
  { label: 'Masal Dünyası', className: 'bg-pink-100 text-pink-800' },
  { label: 'Doğa Manzaraları', className: 'bg-emerald-100 text-emerald-800' },
];

export function LevelStrip({
  ageGroupCounts,
  selectedAgeGroup,
  onSelectAgeGroup,
  soundEnabled,
}) {
  const [infoLevelId, setInfoLevelId] = useState(null);

  const handleLevelClick = (group, count) => {
    playTap(soundEnabled);
    if (count > 0) {
      setInfoLevelId(null);
      onSelectAgeGroup?.(group.id);
      return;
    }
    setInfoLevelId((prev) => (prev === group.level ? null : group.level));
  };

  const activeDetail = infoLevelId ? UPCOMING_DETAILS[infoLevelId] : null;

  return (
    <section aria-label="Seviyeler ve yaş grupları" className="mb-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {AGE_GROUPS.map((group) => {
          const count = ageGroupCounts?.[group.id] ?? 0;
          const unlocked = count > 0;
          const isSelected = selectedAgeGroup === group.id;
          const isInfoOpen = infoLevelId === group.level;
          const countLabel = group.targetCount
            ? `${count} / ${group.targetCount} Çizim`
            : `${count} Çizim`;

          if (unlocked) {
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleLevelClick(group, count)}
                aria-pressed={isSelected}
                style={
                  isSelected
                    ? { backgroundColor: group.color, color: '#FFFFFF' }
                    : undefined
                }
                className={`min-h-[76px] rounded-2xl border-4 border-white px-2 py-2 flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all ${
                  isSelected
                    ? 'shadow-md'
                    : 'bg-white/90 text-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-1">
                  {group.isSpecial ? (
                    <Sparkles
                      className="w-3.5 h-3.5 shrink-0"
                      style={!isSelected ? { color: group.color } : undefined}
                      strokeWidth={2.8}
                    />
                  ) : (
                    <CheckCircle2
                      className="w-3.5 h-3.5 shrink-0"
                      style={!isSelected ? { color: group.color } : undefined}
                      strokeWidth={2.8}
                    />
                  )}
                  <span className="text-xs font-extrabold leading-tight">
                    {group.title}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-bold leading-tight ${
                    isSelected ? 'text-white/90' : 'text-slate-500'
                  }`}
                >
                  {group.label}
                </span>
                <span
                  style={
                    !isSelected
                      ? {
                          backgroundColor: group.badgeBg,
                          color: group.badgeText,
                        }
                      : undefined
                  }
                  className={`mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold leading-none ${
                    isSelected ? 'bg-white/25 text-white' : ''
                  }`}
                >
                  {countLabel}
                </span>
              </button>
            );
          }

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => handleLevelClick(group, count)}
              aria-expanded={isInfoOpen}
              className={`min-h-[76px] rounded-2xl bg-white/85 border-2 border-dashed px-2 py-2 flex flex-col items-center justify-center gap-0.5 active:scale-95 transition-all ${
                group.borderClass
              } ${isInfoOpen ? 'ring-2 ring-sky-200 shadow-sm' : ''}`}
            >
              <div className="flex items-center gap-1 text-slate-700">
                <Lock
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: group.color }}
                  strokeWidth={2.5}
                />
                <span className="text-xs font-extrabold leading-tight">
                  {group.title}
                </span>
              </div>
              <span className="text-[11px] font-bold text-slate-500 leading-tight">
                {group.label}
              </span>
              <span
                style={{
                  backgroundColor: group.badgeBg,
                  color: group.badgeText,
                }}
                className="mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold leading-none"
              >
                Yakında
              </span>
            </button>
          );
        })}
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
            <p className="text-xs font-extrabold leading-snug">
              {activeDetail.title}
            </p>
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

export function UpcomingFooterCard({ onOpenPanel, pendingCount = 0 }) {
  return (
    <section
      aria-label="Yakında gelecek güncellemeler"
      className="mt-6 rounded-[28px] bg-white/90 border-4 border-amber-100 p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 text-amber-600">
          <Sparkles className="w-5 h-5 shrink-0" strokeWidth={2.5} />
          <h2 className="text-sm font-extrabold text-slate-800">
            Yeni Seviyeler ve Çeşitler Yakında!
          </h2>
        </div>

        {onOpenPanel && (
          <button
            type="button"
            onClick={onOpenPanel}
            className="px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-extrabold flex items-center gap-1.5 shrink-0 active:scale-95 transition-transform"
          >
            <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>Çizim Onay Paneli</span>
            {pendingCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-white text-[10px] leading-none">
                {pendingCount}
              </span>
            )}
          </button>
        )}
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
