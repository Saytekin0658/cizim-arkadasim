import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';

export default function DrawingCanvas({
  animal,
  currentStep,
  isCompleted,
  replayNonce,
  onReplay,
}) {
  const activePathRefs = useRef([]);
  const [penPos, setPenPos] = useState(null);
  const [animFinished, setAnimFinished] = useState(false);

  const baseStroke = animal.strokeWidth ?? 6;
  const isThinLine = baseStroke <= 3.5;
  const activePaths = !isCompleted ? animal.steps[currentStep]?.paths ?? [] : [];

  useEffect(() => {
    if (isCompleted || activePaths.length === 0) {
      setPenPos(null);
      setAnimFinished(true);
      return;
    }

    let frameId = null;
    let cancelled = false;
    setAnimFinished(false);

    const elements = activePathRefs.current.slice(0, activePaths.length).filter(Boolean);
    if (elements.length === 0) return;

    const metrics = elements.map((el) => {
      const length = Math.max(el.getTotalLength(), 1);
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
      return { el, length };
    });

    const totalLength = metrics.reduce((acc, m) => acc + m.length, 0);
    const totalDuration = Math.min(Math.max(totalLength * 3.2, 650), 2100);
    const startTime = performance.now();

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);
      const targetDist = progress * totalLength;

      let accumulated = 0;
      let currentPen = null;

      for (const { el, length } of metrics) {
        const localDone = Math.max(0, Math.min(targetDist - accumulated, length));
        el.style.strokeDashoffset = `${length - localDone}`;

        if (targetDist >= accumulated && targetDist <= accumulated + length) {
          const pt = el.getPointAtLength(localDone);
          currentPen = { x: pt.x, y: pt.y };
        }
        accumulated += length;
      }

      if (currentPen) {
        setPenPos(currentPen);
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setPenPos(null);
        setAnimFinished(true);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [animal.id, currentStep, isCompleted, replayNonce, activePaths.length]);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        if (!isCompleted) onReplay();
      }}
      onKeyDown={(e) => {
        if (!isCompleted && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onReplay();
        }
      }}
      aria-label="Çizimi tekrar izlemek için dokun"
      className="relative w-full h-full max-w-[440px] max-h-[440px] aspect-square paper-grid rounded-[32px] border-4 border-white shadow-[0_14px_34px_rgba(51,65,85,0.1)] flex items-center justify-center p-4 cursor-pointer"
    >
      <svg
        viewBox={animal.viewBox}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Renkli final dolgu katmanı (yalnızca tamamlandığında görünür) */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: isCompleted ? 1 : 0 }}
        >
          {animal.fills?.map((item, idx) => (
            <path
              key={`fill-${idx}`}
              d={item.d}
              fill={item.fill}
              opacity={item.opacity ?? 1}
            />
          ))}
        </g>

        {/* Önceki adımlar (veya tamamlandığında tüm adımlar) */}
        {animal.steps.map((step, sIdx) => {
          const isPrevious = isCompleted || sIdx < currentStep;
          if (!isPrevious) return null;

          return step.paths.map((p, pIdx) => (
            <path
              key={`prev-${sIdx}-${pIdx}`}
              d={p.d}
              fill={p.isFilled ? '#334155' : 'none'}
              stroke="#334155"
              strokeWidth={p.strokeWidth ?? baseStroke}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ));
        })}

        {/* Aktif adım (canlı kırmızı + çizim animasyonu) */}
        {!isCompleted &&
          activePaths.map((p, pIdx) => (
            <path
              key={`active-${currentStep}-${replayNonce}-${pIdx}`}
              ref={(el) => {
                activePathRefs.current[pIdx] = el;
              }}
              d={p.d}
              fill={p.isFilled && animFinished ? '#EF4444' : 'none'}
              stroke="#EF4444"
              strokeWidth={(p.strokeWidth ?? baseStroke) + (isThinLine ? 0.9 : 1.5)}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

        {/* Çizgiyi takip eden kalem/nokta göstergesi */}
        {penPos && !isCompleted && (
          <g transform={`translate(${penPos.x}, ${penPos.y})`}>
            <circle r={isThinLine ? 8.5 : 11} fill="#EF4444" opacity="0.22" />
            <circle
              r={isThinLine ? 5 : 6.5}
              fill="#EF4444"
              stroke="#FFFFFF"
              strokeWidth={isThinLine ? 2 : 2.5}
            />
          </g>
        )}
      </svg>

      {!isCompleted && (
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/85 border-2 border-amber-100 shadow-sm flex items-center justify-center text-slate-400 pointer-events-none"
        >
          <RotateCw className="w-5 h-5" strokeWidth={2.5} />
        </span>
      )}
    </div>
  );
}
