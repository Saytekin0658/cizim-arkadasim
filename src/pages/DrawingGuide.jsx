import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Home,
  LayoutGrid,
  Megaphone,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import StepProgress from '../components/StepProgress';
import DrawingCanvas from '../components/DrawingCanvas';
import CelebrationOverlay from '../components/CelebrationOverlay';
import { speakTurkish, stopSpeech } from '../utils/speech';
import { playBack, playCelebration, playStep, playTap } from '../utils/sfx';

export default function DrawingGuide({
  animal,
  soundEnabled,
  onToggleSound,
  onBackHome,
  onCompleteAnimal,
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  const totalSteps = animal.steps.length;
  const isFirstStep = currentStep === 0 && !isCompleted;
  const isLastStep = currentStep === totalSteps - 1 && !isCompleted;

  useEffect(() => {
    setCurrentStep(0);
    setIsCompleted(false);
    setReplayNonce(0);
    const firstText = animal.steps[0]?.voiceText;
    if (firstText) {
      speakTurkish(firstText, soundEnabled);
    }
    return () => stopSpeech();
    // Only run on animal switch; soundEnabled changes are handled explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animal.id]);

  const handleReplayStep = () => {
    if (isCompleted) return;
    playTap(soundEnabled);
    setReplayNonce((n) => n + 1);
  };

  const handleSpeakCurrent = () => {
    if (isCompleted) {
      playCelebration(soundEnabled);
      speakTurkish('Harikasın! Çok güzel çizdin!', true);
      return;
    }
    playTap(soundEnabled);
    const text = animal.steps[currentStep]?.voiceText;
    if (text) {
      speakTurkish(text, true);
    }
    setReplayNonce((n) => n + 1);
  };

  const handlePrev = () => {
    if (isFirstStep) return;
    playBack(soundEnabled);

    if (isCompleted) {
      setIsCompleted(false);
      const lastIdx = totalSteps - 1;
      setCurrentStep(lastIdx);
      setReplayNonce((n) => n + 1);
      speakTurkish(animal.steps[lastIdx]?.voiceText, soundEnabled);
      return;
    }

    const prevIdx = Math.max(0, currentStep - 1);
    setCurrentStep(prevIdx);
    setReplayNonce((n) => n + 1);
    speakTurkish(animal.steps[prevIdx]?.voiceText, soundEnabled);
  };

  const handleNext = () => {
    if (isCompleted) {
      playTap(soundEnabled);
      stopSpeech();
      onBackHome();
      return;
    }

    if (isLastStep) {
      setIsCompleted(true);
      playCelebration(soundEnabled);
      onCompleteAnimal(animal.id);
      speakTurkish('Harikasın! Çok güzel çizdin!', soundEnabled);
      return;
    }

    const nextIdx = currentStep + 1;
    playStep(soundEnabled);
    setCurrentStep(nextIdx);
    setReplayNonce((n) => n + 1);
    speakTurkish(animal.steps[nextIdx]?.voiceText, soundEnabled);
  };

  const handleRestart = () => {
    playTap(soundEnabled);
    setIsCompleted(false);
    setCurrentStep(0);
    setReplayNonce((n) => n + 1);
    speakTurkish(animal.steps[0]?.voiceText, soundEnabled);
  };

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden bg-[#FFF8EC] px-3 safe-pt safe-pb max-w-xl mx-auto">
      {/* Üst Araç Çubuğu */}
      <header className="flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            playTap(soundEnabled);
            stopSpeech();
            onBackHome();
          }}
          aria-label="Ana sayfaya dön"
          className="w-14 h-14 rounded-2xl bg-white border-4 border-amber-100 shadow-md flex items-center justify-center text-slate-700 active:scale-95 transition-transform shrink-0"
        >
          <Home className="w-7 h-7" strokeWidth={2.6} />
        </button>

        <div className="flex-1 flex justify-center min-w-0">
          <StepProgress
            totalSteps={totalSteps}
            currentStep={currentStep}
            isCompleted={isCompleted}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Baştan başla"
            className="w-14 h-14 rounded-2xl bg-white border-4 border-amber-100 shadow-md flex items-center justify-center text-amber-500 active:scale-95 transition-transform"
          >
            <RotateCcw className="w-7 h-7" strokeWidth={2.6} />
          </button>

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

      {/* Orta Çizim Tuvali */}
      <main className="relative flex-1 min-h-0 flex items-center justify-center py-3 px-1">
        <CelebrationOverlay isVisible={isCompleted} />
        <DrawingCanvas
          animal={animal}
          currentStep={currentStep}
          isCompleted={isCompleted}
          replayNonce={replayNonce}
          onReplay={handleReplayStep}
        />
      </main>

      {/* Alt Büyük Kontrol Butonları (Swipe kapalı, yalnızca dokunma) */}
      <footer className="grid grid-cols-3 gap-3 shrink-0 pt-1">
        <button
          type="button"
          onClick={handlePrev}
          disabled={isFirstStep}
          aria-label="Önceki adım"
          className={`min-h-[76px] rounded-[24px] border-4 border-white shadow-lg flex items-center justify-center transition-transform ${
            isFirstStep
              ? 'bg-slate-200/80 text-slate-400 opacity-60 cursor-not-allowed'
              : 'bg-amber-400 text-white active:scale-95'
          }`}
        >
          <ArrowLeft className="w-10 h-10" strokeWidth={3} />
        </button>

        <button
          type="button"
          onClick={handleSpeakCurrent}
          aria-label="Sesli yönergeyi tekrar dinle"
          className="min-h-[76px] rounded-[24px] border-4 border-white shadow-lg bg-sky-400 text-white flex items-center justify-center active:scale-95 transition-transform"
        >
          <Megaphone className="w-9 h-9" strokeWidth={2.6} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={
            isCompleted
              ? 'Yeni çizim seç'
              : isLastStep
                ? 'Çizimi tamamla'
                : 'Sonraki adım'
          }
          className={`min-h-[76px] rounded-[24px] border-4 border-white shadow-lg text-white flex items-center justify-center active:scale-95 transition-transform ${
            isCompleted ? 'bg-violet-500' : 'bg-emerald-500'
          }`}
        >
          {isCompleted ? (
            <LayoutGrid className="w-9 h-9" strokeWidth={2.6} />
          ) : isLastStep ? (
            <Check className="w-10 h-10" strokeWidth={3.2} />
          ) : (
            <ArrowRight className="w-10 h-10" strokeWidth={3} />
          )}
        </button>
      </footer>
    </div>
  );
}
