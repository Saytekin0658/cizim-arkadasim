import { Star } from 'lucide-react';

export default function StepProgress({ totalSteps, currentStep, isCompleted }) {
  return (
    <div
      className="flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-1.5 bg-white/80 rounded-full border-2 border-amber-100 shadow-sm"
      aria-label={`Adım ${Math.min(currentStep + 1, totalSteps)} / ${totalSteps}`}
    >
      {Array.from({ length: totalSteps }).map((_, idx) => {
        const done = isCompleted || idx < currentStep;
        const active = !isCompleted && idx === currentStep;

        return (
          <span
            key={idx}
            className={`rounded-full transition-all duration-300 ${
              active
                ? 'w-4 h-4 bg-red-500 ring-4 ring-red-200 scale-110'
                : done
                  ? 'w-3 h-3 bg-emerald-500'
                  : 'w-3 h-3 bg-[#E2D9C8]'
            }`}
          />
        );
      })}

      <Star
        className={`w-5 h-5 ml-0.5 transition-all duration-300 ${
          isCompleted
            ? 'text-amber-400 fill-amber-400 scale-125'
            : 'text-amber-300 fill-amber-100'
        }`}
        strokeWidth={2.5}
      />
    </div>
  );
}
