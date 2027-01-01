import { useState } from 'react';
import {
  Car,
  Flower2,
  Gift,
  LayoutGrid,
  Palette,
  PawPrint,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import AnimalCard from './AnimalCard';
import InstallAppButton from './InstallAppButton';
import { LevelStrip, UpcomingFooterCard } from './LevelShowcase';
import { CATEGORIES, matchesCategory } from '../data/categories';
import { playTap } from '../utils/sfx';

function DinoIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 19v-3a5 5 0 0 1 5-5h1V6a3 3 0 0 1 6 0v2h-2" />
      <path d="M13 11h3a4 4 0 0 1 0 8h-1v2" />
      <path d="M7 16c-2 0-3-1-4-3 1 4 2 6 4 6" />
      <path d="M10 19v2" />
      <circle cx="16.5" cy="6" r="0.8" fill="currentColor" />
    </svg>
  );
}

function CategoryIcon({ id, className }) {
  switch (id) {
    case 'hepsi':
      return <LayoutGrid className={className} strokeWidth={2.5} />;
    case 'hayvan':
      return <PawPrint className={className} strokeWidth={2.5} />;
    case 'dinazor':
      return <DinoIcon className={className} />;
    case 'cicek':
      return <Flower2 className={className} strokeWidth={2.5} />;
    case 'esya':
      return <Gift className={className} strokeWidth={2.5} />;
    case 'arac':
      return <Car className={className} strokeWidth={2.5} />;
    case 'kahraman':
      return <Sparkles className={className} strokeWidth={2.5} />;
    default:
      return <LayoutGrid className={className} strokeWidth={2.5} />;
  }
}

export default function HomeGallery({
  animals,
  completedIds,
  soundEnabled,
  selectedAgeGroup,
  ageGroupCounts,
  pendingPanelCount,
  onSelectAgeGroup,
  onOpenPanel,
  onToggleSound,
  onSelectAnimal,
}) {
  const [selectedCategory, setSelectedCategory] = useState('hepsi');
  const isHeroesGroup = selectedAgeGroup === 'kahramanlar';
  const ageCategories = CATEGORIES.filter((cat) => cat.id !== 'kahraman');
  const ageAnimals = animals.filter(
    (item) => (item.ageGroup || '5-7') === selectedAgeGroup
  );
  const completedInAgeGroup = ageAnimals.filter((item) =>
    completedIds.includes(item.id)
  ).length;
  const filteredAnimals = isHeroesGroup
    ? ageAnimals
    : ageAnimals.filter((item) => matchesCategory(item, selectedCategory));

  const handleSelectCategory = (catId) => {
    if (catId === selectedCategory) return;
    playTap(soundEnabled);
    setSelectedCategory(catId);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FFF8EC] px-4 safe-pt safe-pb max-w-2xl mx-auto">
      <header className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 border-4 border-white shadow-md flex items-center justify-center text-white animate-float-gentle">
            <Palette className="w-8 h-8" strokeWidth={2.5} />
          </div>

          <div className="flex items-center gap-2 bg-white/90 px-4 py-2.5 rounded-2xl border-2 border-amber-100 shadow-sm">
            <Star className="w-6 h-6 text-amber-400 fill-amber-400" strokeWidth={2.5} />
            <span className="text-lg sm:text-xl font-extrabold text-slate-700 tabular-nums">
              {completedInAgeGroup} / {ageAnimals.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <InstallAppButton soundEnabled={soundEnabled} />

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
            className={`w-14 h-14 rounded-2xl border-4 border-white shadow-md flex items-center justify-center active:scale-95 transition-transform ${
              soundEnabled
                ? 'bg-sky-400 text-white'
                : 'bg-slate-200 text-slate-500'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-7 h-7" strokeWidth={2.6} />
            ) : (
              <VolumeX className="w-7 h-7" strokeWidth={2.6} />
            )}
          </button>
        </div>
      </header>

      <LevelStrip
        ageGroupCounts={ageGroupCounts}
        selectedAgeGroup={selectedAgeGroup}
        onSelectAgeGroup={onSelectAgeGroup}
        soundEnabled={soundEnabled}
      />

      {!isHeroesGroup && (
        <nav
          aria-label="Kategoriler"
          className="grid grid-cols-6 gap-1.5 sm:gap-2.5 mb-5"
        >
          {ageCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                aria-label={cat.label}
                aria-pressed={active}
                style={{
                  backgroundColor: active ? cat.color : 'rgba(255,255,255,0.92)',
                  color: active ? '#FFFFFF' : cat.color,
                }}
                className={`h-14 rounded-2xl border-4 border-white flex items-center justify-center active:scale-95 transition-all duration-150 ${
                  active ? 'shadow-lg scale-105' : 'shadow-sm'
                }`}
              >
                <CategoryIcon id={cat.id} className="w-7 h-7" />
              </button>
            );
          })}
        </nav>
      )}

      <main className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1 content-start">
        {filteredAnimals.map((animal) => (
          <AnimalCard
            key={animal.id}
            animal={animal}
            isCompleted={completedIds.includes(animal.id)}
            onSelect={onSelectAnimal}
          />
        ))}
      </main>

      <UpcomingFooterCard
        onOpenPanel={onOpenPanel}
        pendingCount={pendingPanelCount}
      />
    </div>
  );
}
