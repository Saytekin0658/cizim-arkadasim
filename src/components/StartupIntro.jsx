import { useEffect, useState } from 'react';
import { Sparkles, Star } from 'lucide-react';

const INTRO_HOLD_MS = 3100;
const INTRO_FADE_MS = 450;

export default function StartupIntro({ onFinish }) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadingOut(true), INTRO_HOLD_MS);
    const doneTimer = setTimeout(() => onFinish?.(), INTRO_HOLD_MS + INTRO_FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      role="status"
      aria-label="Mika açılıyor"
      onClick={() => {
        setFadingOut(true);
        setTimeout(() => onFinish?.(), 260);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8EC] paper-grid px-6 select-none transition-all duration-500 ${
        fadingOut ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Yumuşak arka plan daireleri */}
      <div className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-emerald-100/70 blur-xs" />
      <div className="pointer-events-none absolute -bottom-20 -right-12 w-64 h-64 rounded-full bg-amber-100/70 blur-xs" />
      <div className="pointer-events-none absolute top-1/4 -right-10 w-36 h-36 rounded-full bg-sky-100/70 blur-xs" />

      {/* Baykuş maskot sahnesi */}
      <div className="relative flex flex-col items-center">
        {/* Parıltı yıldızları */}
        <Sparkles
          className="w-8 h-8 text-amber-400 absolute -top-5 -right-5 animate-intro-twinkle"
          strokeWidth={2.4}
        />
        <Star
          className="w-6 h-6 text-sky-400 fill-sky-300 absolute top-6 -left-7 animate-intro-twinkle"
          style={{ animationDelay: '0.4s' }}
        />
        <Star
          className="w-5 h-5 text-emerald-400 fill-emerald-300 absolute bottom-8 -right-6 animate-intro-twinkle"
          style={{ animationDelay: '0.8s' }}
        />

        {/* Baykuş kartı */}
        <div className="animate-intro-pop">
          <div className="animate-intro-sway w-44 h-44 sm:w-48 sm:h-48 rounded-[42px] bg-white p-2.5 border-4 border-emerald-200 shadow-2xl">
            <img
              src="/icons/icon-512.png"
              alt="Mika Baykuş Maskotu"
              className="w-full h-full object-cover rounded-[32px]"
            />
          </div>
        </div>

        {/* Fırça darbesi yay çizgisi */}
        <svg
          viewBox="0 0 240 36"
          className="w-52 h-9 -mt-2 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 18,22 Q 120,4 222,20"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="7"
            strokeLinecap="round"
            className="animate-intro-arc"
          />
          <path
            d="M 38,29 Q 124,15 202,27"
            fill="none"
            stroke="#10B981"
            strokeWidth="4.5"
            strokeLinecap="round"
            className="animate-intro-arc"
            style={{ animationDelay: '0.65s' }}
          />
        </svg>

        {/* Marka adı ve alt başlık */}
        <h1 className="animate-intro-title mt-2 text-5xl font-black tracking-tight text-slate-800">
          Mika
        </h1>

        <div className="animate-intro-subtitle mt-2.5 px-5 py-1.5 rounded-full bg-emerald-100 border-2 border-white shadow-sm">
          <span className="text-sm font-extrabold text-emerald-800 tracking-wide">
            Çizim ve Gelişim
          </span>
        </div>
      </div>
    </div>
  );
}
