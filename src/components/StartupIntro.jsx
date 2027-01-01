import { useEffect, useState } from 'react';
import { Sparkles, Star } from 'lucide-react';

const INTRO_HOLD_MS = 3550;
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

        {/* El yazısı / fırça darbesi ile "Mika" yazılışı */}
        <svg
          viewBox="0 0 226 84"
          className="w-60 h-24 mt-3 overflow-visible"
          aria-label="Mika"
        >
          {/* M */}
          <path
            d="M 22,64 L 22,20 L 46,50 L 70,20 L 70,64"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-letter-stroke"
            style={{ '--len': 170, '--dur': '0.6s', '--delay': '0.55s' }}
          />
          {/* i gövdesi */}
          <path
            d="M 96,35 L 96,64"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            className="intro-letter-stroke"
            style={{ '--len': 34, '--dur': '0.24s', '--delay': '1.12s' }}
          />
          {/* i noktası (altın fırça dokunuşu) */}
          <circle
            cx="96"
            cy="19"
            r="6.2"
            fill="#F59E0B"
            className="intro-dot-pop"
            style={{ '--delay': '1.32s' }}
          />
          {/* k dikey çizgi */}
          <path
            d="M 122,16 L 122,64"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            className="intro-letter-stroke"
            style={{ '--len': 52, '--dur': '0.28s', '--delay': '1.42s' }}
          />
          {/* k kolları */}
          <path
            d="M 148,35 L 124,49 L 150,64"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-letter-stroke"
            style={{ '--len': 65, '--dur': '0.32s', '--delay': '1.66s' }}
          />
          {/* a gövdesi */}
          <path
            d="M 197,41 C 187,32 169,36 169,50 C 169,63 187,67 197,57"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            className="intro-letter-stroke"
            style={{ '--len': 90, '--dur': '0.38s', '--delay': '1.94s' }}
          />
          {/* a kuyruğu */}
          <path
            d="M 198,35 L 198,64"
            fill="none"
            stroke="#0F172A"
            strokeWidth="10"
            strokeLinecap="round"
            className="intro-letter-stroke"
            style={{ '--len': 34, '--dur': '0.24s', '--delay': '2.26s' }}
          />
          {/* Altına renkli fırça yayı */}
          <path
            d="M 24,78 Q 112,68 202,77"
            fill="none"
            stroke="#10B981"
            strokeWidth="5.5"
            strokeLinecap="round"
            className="intro-letter-stroke"
            style={{ '--len': 185, '--dur': '0.45s', '--delay': '2.42s' }}
          />
        </svg>

        {/* Alt başlık */}
        <div
          className="animate-intro-subtitle mt-1 px-5 py-1.5 rounded-full bg-emerald-100 border-2 border-white shadow-sm"
          style={{ animationDelay: '2.55s' }}
        >
          <span className="text-sm font-extrabold text-emerald-800 tracking-wide">
            Çizim ve Gelişim
          </span>
        </div>
      </div>
    </div>
  );
}
