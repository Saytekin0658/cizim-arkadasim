import { Star, Award } from 'lucide-react';

export default function AnimalCard({ animal, isCompleted, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(animal)}
      aria-label={animal.name}
      style={{ backgroundColor: animal.cardBg }}
      className="relative flex flex-col items-center justify-between rounded-[28px] p-4 min-h-[188px] w-full border-4 border-white shadow-[0_10px_24px_rgba(51,65,85,0.08)] active:scale-95 transition-transform duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
    >
      {isCompleted && (
        <span
          aria-label="Tamamlandı"
          className="absolute -top-2.5 -right-2.5 w-11 h-11 rounded-full bg-amber-400 border-4 border-white shadow-md flex items-center justify-center text-white animate-pop-in"
        >
          <Award className="w-6 h-6 fill-white text-amber-600" strokeWidth={2.5} />
        </span>
      )}

      <div className="w-full flex-1 flex items-center justify-center p-1">
        <svg
          viewBox={animal.viewBox}
          className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-sm"
          aria-hidden="true"
        >
          {animal.fills?.map((item, idx) => (
            <path
              key={`fill-${idx}`}
              d={item.d}
              fill={item.fill}
              opacity={item.opacity ?? 1}
            />
          ))}
          {animal.steps.map((step, sIdx) =>
            step.paths.map((p, pIdx) => (
              <path
                key={`s-${sIdx}-p-${pIdx}`}
                d={p.d}
                fill={p.isFilled ? '#334155' : 'none'}
                stroke="#334155"
                strokeWidth={p.strokeWidth ?? animal.strokeWidth ?? 6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))
          )}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-1.5 pt-2">
        {[1, 2, 3].map((level) => {
          const active = level <= (animal.difficulty ?? 1);
          return (
            <Star
              key={level}
              className={
                active
                  ? 'w-5 h-5 text-amber-400 fill-amber-400'
                  : 'w-5 h-5 text-slate-300/70 fill-slate-200/60'
              }
              strokeWidth={2}
            />
          );
        })}
      </div>
    </button>
  );
}
