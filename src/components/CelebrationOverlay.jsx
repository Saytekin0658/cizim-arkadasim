import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, Sparkles, Star } from 'lucide-react';

export default function CelebrationOverlay({ isVisible }) {
  useEffect(() => {
    if (!isVisible) return;

    const colors = ['#EF4444', '#F59E0B', '#22C55E', '#38BDF8', '#F472B6'];

    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.58 },
      colors,
    });

    const timer = setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 260);

    return () => clearTimeout(timer);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-20 animate-pop-in">
      <div className="flex items-center gap-2 bg-amber-400 text-white px-5 py-2.5 rounded-full border-4 border-white shadow-lg">
        <Sparkles className="w-6 h-6 fill-white" strokeWidth={2.5} />
        <Award className="w-7 h-7 fill-white text-amber-600" strokeWidth={2.5} />
        <Star className="w-6 h-6 fill-white" strokeWidth={2.5} />
      </div>
    </div>
  );
}
