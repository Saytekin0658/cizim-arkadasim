import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { animals, getAnimalById } from './data/animals';
import HomeGallery from './components/HomeGallery';
import DrawingGuide from './pages/DrawingGuide';
import {
  getCompletedAnimals,
  getSoundEnabled,
  markAnimalCompleted,
  setSoundEnabled,
} from './utils/storage';
import { initSpeech, stopSpeech } from './utils/speech';
import { playTap } from './utils/sfx';

export default function App() {
  const [selectedAnimalId, setSelectedAnimalId] = useState(null);
  const [completedIds, setCompletedIds] = useState(() => getCompletedAnimals());
  const [soundEnabled, setSoundEnabledState] = useState(() => getSoundEnabled());
  const selectedAnimalIdRef = useRef(selectedAnimalId);

  useEffect(() => {
    selectedAnimalIdRef.current = selectedAnimalId;
  }, [selectedAnimalId]);

  useEffect(() => {
    initSpeech();

    if (!Capacitor.isNativePlatform()) return undefined;

    StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
    StatusBar.setStyle({ style: Style.Light }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#FFF8EC' }).catch(() => {});

    const listenerPromise = CapApp.addListener('backButton', () => {
      if (selectedAnimalIdRef.current !== null) {
        stopSpeech();
        setSelectedAnimalId(null);
      } else {
        CapApp.exitApp();
      }
    });

    return () => {
      listenerPromise.then((handle) => handle.remove()).catch(() => {});
    };
  }, []);

  const handleToggleSound = () => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) {
        playTap(true);
      } else {
        stopSpeech();
      }
      return next;
    });
  };

  const handleSelectAnimal = (animal) => {
    playTap(soundEnabled);
    setSelectedAnimalId(animal.id);
  };

  const handleCompleteAnimal = (animalId) => {
    const updated = markAnimalCompleted(animalId);
    setCompletedIds(updated);
  };

  const activeAnimal = selectedAnimalId ? getAnimalById(selectedAnimalId) : null;

  if (activeAnimal) {
    return (
      <DrawingGuide
        animal={activeAnimal}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onBackHome={() => setSelectedAnimalId(null)}
        onCompleteAnimal={handleCompleteAnimal}
      />
    );
  }

  return (
    <HomeGallery
      animals={animals}
      completedIds={completedIds}
      soundEnabled={soundEnabled}
      onToggleSound={handleToggleSound}
      onSelectAnimal={handleSelectAnimal}
    />
  );
}
