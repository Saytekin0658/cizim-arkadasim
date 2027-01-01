import { useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { animals as builtInAnimals } from './data/animals';
import { draftFigures as builtInDrafts } from './data/drafts';
import { AGE_GROUPS, normalizeFigure } from './data/ageGroups';
import HomeGallery from './components/HomeGallery';
import StartupIntro from './components/StartupIntro';
import DrawingGuide from './pages/DrawingGuide';
import ApprovalPanel from './pages/ApprovalPanel';
import {
  getCompletedAnimals,
  getSoundEnabled,
  markAnimalCompleted,
  setSoundEnabled,
} from './utils/storage';
import {
  applyFigureOverrides,
  broadcastPanelSync,
  fetchServerApprovals,
  getInitialApprovals,
  getStoredCustomDrafts,
  publishToLiveApp,
  saveApprovals,
  saveDraftToServer,
  saveStoredCustomDrafts,
  subscribePanelSync,
} from './utils/approvals';
import {
  getCachedRemoteFigures,
  mergeFigures,
  syncRemoteCatalog,
} from './utils/catalogSync';
import { initSpeech, stopSpeech } from './utils/speech';
import { playTap } from './utils/sfx';

function shouldOpenPanelFromLocation() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/panel' ||
    window.location.search.includes('panel=1') ||
    window.location.hash === '#panel'
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !shouldOpenPanelFromLocation());
  const [selectedAnimalId, setSelectedAnimalId] = useState(null);
  const [showPanel, setShowPanel] = useState(() => shouldOpenPanelFromLocation());
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('5-7');
  const [approvals, setApprovals] = useState(() => getInitialApprovals());
  const [customDrafts, setCustomDrafts] = useState(() =>
    getStoredCustomDrafts()
  );
  const [persistedToDisk, setPersistedToDisk] = useState(false);
  const [hasUnpublishedChanges, setHasUnpublishedChanges] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState(null);
  const [remoteFigures, setRemoteFigures] = useState(() =>
    getCachedRemoteFigures()
  );
  const [completedIds, setCompletedIds] = useState(() => getCompletedAnimals());
  const [soundEnabled, setSoundEnabledState] = useState(() => getSoundEnabled());
  const selectedAnimalIdRef = useRef(selectedAnimalId);

  const normalizedBuiltIn = useMemo(
    () => builtInAnimals.map(normalizeFigure),
    []
  );

  const allDrafts = useMemo(() => {
    const byId = new Map();
    for (const fig of builtInDrafts) {
      if (fig?.id) byId.set(fig.id, fig);
    }
    for (const fig of customDrafts) {
      if (fig?.id) byId.set(fig.id, fig);
    }
    return Array.from(byId.values()).sort(
      (a, b) => (a.order ?? 999) - (b.order ?? 999)
    );
  }, [customDrafts]);

  useEffect(() => {
    selectedAnimalIdRef.current = selectedAnimalId;
  }, [selectedAnimalId]);

  useEffect(() => {
    let active = true;
    fetchServerApprovals().then((serverState) => {
      if (active && serverState) {
        setApprovals(serverState);
        setPersistedToDisk(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = subscribePanelSync((msg) => {
      if (msg?.type === 'approvals' && msg.approvals) {
        setApprovals(msg.approvals);
        setHasUnpublishedChanges(true);
      } else if (msg?.type === 'customDrafts' && Array.isArray(msg.customDrafts)) {
        setCustomDrafts(msg.customDrafts);
        setHasUnpublishedChanges(true);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    let active = true;
    syncRemoteCatalog(normalizedBuiltIn).then((merged) => {
      if (active && merged) {
        setRemoteFigures(merged);
      }
    });
    return () => {
      active = false;
    };
  }, [normalizedBuiltIn]);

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

  const approvedDrafts = useMemo(
    () =>
      allDrafts.filter((fig) => approvals.approvedIds.includes(fig.id)),
    [allDrafts, approvals.approvedIds]
  );

  const allAnimals = useMemo(() => {
    const merged = mergeFigures(
      [...normalizedBuiltIn, ...approvedDrafts],
      remoteFigures.map(normalizeFigure)
    );
    return merged.map((fig) =>
      applyFigureOverrides(fig, approvals.overrides)
    );
  }, [normalizedBuiltIn, approvedDrafts, remoteFigures, approvals.overrides]);

  const ageGroupCounts = useMemo(() => {
    const counts = {};
    for (const group of AGE_GROUPS) {
      counts[group.id] = 0;
    }
    for (const fig of allAnimals) {
      const gid = fig.ageGroup || '5-7';
      counts[gid] = (counts[gid] ?? 0) + 1;
    }
    return counts;
  }, [allAnimals]);

  useEffect(() => {
    if ((ageGroupCounts[selectedAgeGroup] ?? 0) === 0) {
      setSelectedAgeGroup('5-7');
    }
  }, [ageGroupCounts, selectedAgeGroup]);

  const pendingPanelCount = useMemo(
    () =>
      allDrafts.filter(
        (fig) =>
          !approvals.approvedIds.includes(fig.id) &&
          !approvals.rejectedIds.includes(fig.id)
      ).length,
    [allDrafts, approvals]
  );

  const persistApprovalUpdate = async (updater) => {
    const next = updater(approvals);
    setApprovals(next);
    setHasUnpublishedChanges(true);
    setPublishStatus(null);
    const result = await saveApprovals(next);
    setPersistedToDisk(result.persistedToDisk);
  };

  const handleApproveFigure = (figureId) => {
    persistApprovalUpdate((prev) => ({
      ...prev,
      approvedIds: Array.from(new Set([...prev.approvedIds, figureId])),
      rejectedIds: prev.rejectedIds.filter((id) => id !== figureId),
    }));
  };

  const handleRejectFigure = (figureId) => {
    persistApprovalUpdate((prev) => ({
      ...prev,
      approvedIds: prev.approvedIds.filter((id) => id !== figureId),
      rejectedIds: Array.from(new Set([...prev.rejectedIds, figureId])),
    }));
  };

  const handleUnpublishFigure = (figureId) => {
    persistApprovalUpdate((prev) => ({
      ...prev,
      approvedIds: prev.approvedIds.filter((id) => id !== figureId),
      rejectedIds: prev.rejectedIds.filter((id) => id !== figureId),
    }));
  };

  const handleApproveAllPending = (figureIds) => {
    persistApprovalUpdate((prev) => ({
      ...prev,
      approvedIds: Array.from(new Set([...prev.approvedIds, ...figureIds])),
      rejectedIds: prev.rejectedIds.filter((id) => !figureIds.includes(id)),
    }));
  };

  const handleUpdateFigureMeta = (figureId, patch) => {
    persistApprovalUpdate((prev) => ({
      ...prev,
      overrides: {
        ...(prev.overrides || {}),
        [figureId]: {
          ...(prev.overrides?.[figureId] || {}),
          ...patch,
        },
      },
    }));
  };

  const handleAddDraft = async (rawFigure, autoApprove = true) => {
    const saved = await saveDraftToServer(rawFigure, autoApprove);
    const updatedCustom = [
      ...customDrafts.filter((f) => f.id !== saved.figure.id),
      saved.figure,
    ];
    setCustomDrafts(updatedCustom);
    saveStoredCustomDrafts(updatedCustom);
    broadcastPanelSync({ type: 'customDrafts', customDrafts: updatedCustom });

    setApprovals(saved.approvals);
    broadcastPanelSync({ type: 'approvals', approvals: saved.approvals });
    setPersistedToDisk(true);
    setHasUnpublishedChanges(true);
    setPublishStatus(null);
    return saved.figure;
  };

  const handlePublishLive = async () => {
    setIsPublishing(true);
    setPublishStatus(null);
    try {
      const result = await publishToLiveApp();
      setHasUnpublishedChanges(false);
      setPublishStatus({
        type: 'success',
        message: result.message,
      });
    } catch (err) {
      setPublishStatus({
        type: 'error',
        message: err?.message || 'Canlıya yayınlama başarısız oldu.',
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const openPanel = () => {
    playTap(soundEnabled);
    setShowPanel(true);
    if (typeof window !== 'undefined' && window.location.pathname !== '/panel') {
      window.history.replaceState({}, '', '/panel');
    }
  };

  const closePanel = () => {
    playTap(soundEnabled);
    setShowPanel(false);
    if (typeof window !== 'undefined' && window.location.pathname === '/panel') {
      window.history.replaceState({}, '', '/');
    }
  };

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

  if (showPanel) {
    return (
      <ApprovalPanel
        builtInFigures={normalizedBuiltIn}
        draftFigures={allDrafts}
        approvals={approvals}
        persistedToDisk={persistedToDisk}
        hasUnpublishedChanges={hasUnpublishedChanges}
        isPublishing={isPublishing}
        publishStatus={publishStatus}
        onApprove={handleApproveFigure}
        onReject={handleRejectFigure}
        onUnpublish={handleUnpublishFigure}
        onApproveAllPending={handleApproveAllPending}
        onUpdateFigureMeta={handleUpdateFigureMeta}
        onAddDraft={handleAddDraft}
        onPublishLive={handlePublishLive}
        onBackToApp={closePanel}
      />
    );
  }

  const activeAnimal = selectedAnimalId
    ? allAnimals.find((a) => a.id === selectedAnimalId) || null
    : null;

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
    <>
      {showIntro && <StartupIntro onFinish={() => setShowIntro(false)} />}
      <HomeGallery
        animals={allAnimals}
        completedIds={completedIds}
        soundEnabled={soundEnabled}
        selectedAgeGroup={selectedAgeGroup}
        ageGroupCounts={ageGroupCounts}
        pendingPanelCount={pendingPanelCount}
        onSelectAgeGroup={setSelectedAgeGroup}
        onOpenPanel={openPanel}
        onToggleSound={handleToggleSound}
        onSelectAnimal={handleSelectAnimal}
      />
    </>
  );
}
