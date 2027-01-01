import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  CloudUpload,
  Eye,
  FileJson,
  HardDrive,
  Home,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import DrawingCanvas from '../components/DrawingCanvas';
import { AGE_GROUPS, getAgeGroupMeta } from '../data/ageGroups';
import { CATEGORIES } from '../data/categories';
import { applyFigureOverrides } from '../utils/approvals';

const SAMPLE_JSON_TEMPLATE = {
  id: 'yeni_roket_7_9',
  name: 'Uzay Roketi',
  category: 'arac',
  ageGroup: '7-9',
  difficulty: 2,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 150,48 C 172,74 176,120 176,184 L 124,184 C 124,120 128,74 150,48 Z',
      fill: '#F8FAFC',
    },
    {
      d: 'M 124,148 L 94,196 L 124,184 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 176,148 L 206,196 L 176,184 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 134,112 A 16,16 0 1,0 166,112 A 16,16 0 1,0 134,112 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 134,184 L 150,240 L 166,184 Z',
      fill: '#F97316',
    },
  ],
  steps: [
    {
      voiceText: 'Roketin gövdesini çizelim.',
      paths: [
        {
          d: 'M 150,48 C 172,74 176,120 176,184 L 124,184 C 124,120 128,74 150,48 Z',
        },
      ],
    },
    {
      voiceText: 'Kanatlarını ekleyelim.',
      paths: [
        { d: 'M 124,148 L 94,196 L 124,184' },
        { d: 'M 176,148 L 206,196 L 176,184' },
      ],
    },
    {
      voiceText: 'Yuvarlak penceresini ve ateşini çizelim!',
      paths: [
        { d: 'M 134,112 A 16,16 0 1,0 166,112 A 16,16 0 1,0 134,112 Z' },
        { d: 'M 134,184 L 150,240 L 166,184' },
      ],
    },
  ],
};

function FigurePreviewSvg({ figure }) {
  const baseStroke = figure.strokeWidth ?? 6;
  return (
    <svg
      viewBox={figure.viewBox}
      className="w-full h-full drop-shadow-sm"
      aria-hidden="true"
    >
      {figure.fills?.map((item, idx) => (
        <path
          key={`fill-${idx}`}
          d={item.d}
          fill={item.fill}
          opacity={item.opacity ?? 1}
        />
      ))}
      {figure.steps.map((step, sIdx) =>
        step.paths.map((p, pIdx) => (
          <path
            key={`s-${sIdx}-p-${pIdx}`}
            d={p.d}
            fill={p.isFilled ? '#334155' : 'none'}
            stroke="#334155"
            strokeWidth={p.strokeWidth ?? baseStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))
      )}
    </svg>
  );
}

function StepInspectorModal({ figure, onClose }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  if (!figure) return null;

  const totalSteps = figure.steps.length;
  const ageMeta = getAgeGroupMeta(figure.ageGroup);

  const handlePrev = () => {
    if (isCompleted) {
      setIsCompleted(false);
      setStepIdx(totalSteps - 1);
      setReplayNonce((n) => n + 1);
      return;
    }
    if (stepIdx > 0) {
      setStepIdx((s) => s - 1);
      setReplayNonce((n) => n + 1);
    }
  };

  const handleNext = () => {
    if (isCompleted) {
      setIsCompleted(false);
      setStepIdx(0);
      setReplayNonce((n) => n + 1);
      return;
    }
    if (stepIdx >= totalSteps - 1) {
      setIsCompleted(true);
      return;
    }
    setStepIdx((s) => s + 1);
    setReplayNonce((n) => n + 1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${figure.name} adım önizlemesi`}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-[#FFF8EC] w-full max-w-lg rounded-[32px] border-4 border-white shadow-2xl p-4 sm:p-5 flex flex-col gap-3 max-h-[92dvh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-extrabold text-slate-800 truncate">
                {figure.name}
              </h3>
              <span
                style={{
                  backgroundColor: ageMeta.badgeBg,
                  color: ageMeta.badgeText,
                }}
                className="px-2.5 py-0.5 rounded-full text-xs font-extrabold"
              >
                {ageMeta.label}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {isCompleted
                ? 'Tamamlanmış Renkli Görünüm'
                : `Adım ${stepIdx + 1} / ${totalSteps}`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Önizlemeyi kapat"
            className="w-10 h-10 rounded-full bg-white border-2 border-amber-100 shadow-sm flex items-center justify-center text-slate-600 active:scale-95 shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-[340px] aspect-square">
            <DrawingCanvas
              animal={figure}
              currentStep={stepIdx}
              isCompleted={isCompleted}
              replayNonce={replayNonce}
              onReplay={() => setReplayNonce((n) => n + 1)}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-amber-100 px-3.5 py-2.5 text-sm font-semibold text-slate-700 min-h-[52px] flex items-center justify-center text-center">
          {isCompleted
            ? 'Tüm adımlar tamamlandı ve renkli dolgu katmanı eklendi.'
            : figure.steps[stepIdx]?.voiceText || 'Sesli yönerge yok.'}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!isCompleted && stepIdx === 0}
            className="h-12 rounded-2xl bg-amber-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.6} />
            <span>Önceki</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsCompleted(false);
              setStepIdx(0);
              setReplayNonce((n) => n + 1);
            }}
            className="h-12 rounded-2xl bg-white border-2 border-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={2.5} />
            <span>Baştan</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="h-12 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <span>
              {isCompleted
                ? 'Tekrar'
                : stepIdx === totalSteps - 1
                  ? 'Final'
                  : 'Sonraki'}
            </span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </div>
  );
}

function EditFigureModal({ figure, onSave, onClose }) {
  const [name, setName] = useState(figure?.name || '');
  const [ageGroup, setAgeGroup] = useState(figure?.ageGroup || '7-9');
  const [category, setCategory] = useState(figure?.category || 'hayvan');
  const [difficulty, setDifficulty] = useState(figure?.difficulty ?? 2);

  if (!figure) return null;

  const editableCategories = CATEGORIES.filter((c) => c.id !== 'hepsi');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave(figure.id, {
      name: name.trim(),
      ageGroup,
      category,
      difficulty: Number(difficulty),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${figure.name} bilgilerini düzenle`}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-[28px] border-4 border-amber-100 shadow-2xl p-5 flex flex-col gap-3.5"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-800">
            Çizim Bilgilerini Düzenle
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Düzenlemeyi kapat"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">
          <span>Çizim Adı</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-10 px-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-800 focus:border-sky-400 focus:outline-none"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">
            <span>Yaş Grubu</span>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="h-10 px-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-800 focus:border-sky-400 focus:outline-none"
            >
              {AGE_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title} ({g.label})
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">
            <span>Kategori</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 px-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-800 focus:border-sky-400 focus:outline-none"
            >
              {editableCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1 text-xs font-bold text-slate-600">
          <span>Zorluk (Yıldız)</span>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficulty(lvl)}
                className={`h-10 rounded-xl border-2 font-extrabold text-xs flex items-center justify-center gap-1 ${
                  difficulty === lvl
                    ? 'border-amber-400 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                <span>{lvl} Yıldız</span>
              </button>
            ))}
          </div>
        </label>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-xl bg-slate-100 text-slate-600 text-xs font-extrabold"
          >
            Vazgeç
          </button>
          <button
            type="submit"
            className="h-10 px-5 rounded-xl bg-sky-500 text-white text-xs font-extrabold shadow-xs"
          >
            Değişiklikleri Kaydet
          </button>
        </div>
      </form>
    </div>
  );
}

function AddDraftModal({ onAddDraft, onClose }) {
  const [jsonText, setJsonText] = useState('');
  const [ageGroup, setAgeGroup] = useState('7-9');
  const [category, setCategory] = useState('arac');
  const [difficulty, setDifficulty] = useState(2);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const parsedPreview = useMemo(() => {
    if (!jsonText.trim()) return null;
    try {
      const obj = JSON.parse(jsonText);
      if (
        obj &&
        typeof obj === 'object' &&
        typeof obj.name === 'string' &&
        Array.isArray(obj.fills) &&
        Array.isArray(obj.steps) &&
        obj.steps.length > 0
      ) {
        return {
          ...obj,
          viewBox: obj.viewBox || '0 0 300 300',
          cardBg: obj.cardBg || '#E0F2FE',
          ageGroup,
          category,
          difficulty,
        };
      }
      return null;
    } catch {
      return null;
    }
  }, [jsonText, ageGroup, category, difficulty]);

  const handleLoadTemplate = () => {
    setError('');
    setJsonText(JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2));
    setAgeGroup(SAMPLE_JSON_TEMPLATE.ageGroup);
    setCategory(SAMPLE_JSON_TEMPLATE.category);
    setDifficulty(SAMPLE_JSON_TEMPLATE.difficulty);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      setJsonText(text);
      setError('');
    };
    reader.readAsText(file, 'utf8');
  };

  const handleSave = async (autoApprove) => {
    setError('');
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      setError('JSON formatı geçersiz. Lütfen sözdizimini kontrol edin.');
      return;
    }

    if (
      !parsed?.name ||
      !Array.isArray(parsed?.fills) ||
      !Array.isArray(parsed?.steps) ||
      parsed.steps.length === 0
    ) {
      setError(
        'Çizimde "name", "fills" ve en az 1 adımlı "steps" alanı bulunmalıdır.'
      );
      return;
    }

    setSaving(true);
    try {
      await onAddDraft(
        {
          ...parsed,
          ageGroup,
          category,
          difficulty: Number(difficulty),
        },
        autoApprove
      );
      onClose();
    } catch (err) {
      setError(err?.message || 'Çizim kaydedilemedi.');
    } finally {
      setSaving(false);
    }
  };

  const editableCategories = CATEGORIES.filter((c) => c.id !== 'hepsi');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Yeni çizim ekle"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-[#FFF8EC] w-full max-w-2xl rounded-[32px] border-4 border-white shadow-2xl p-5 flex flex-col gap-3.5 max-h-[92dvh] overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileJson className="w-5 h-5 text-sky-500" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-800">
              Panele Yeni Çizim Ekle
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yeni çizim modalını kapat"
            className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleLoadTemplate}
            className="h-9 px-3 rounded-xl bg-sky-100 text-sky-800 text-xs font-extrabold flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Örnek Şablon Doldur</span>
          </button>

          <label className="h-9 px-3 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>.json Dosyası Seç</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 flex flex-col gap-2">
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder='Çizim JSON verisini buraya yapıştırın veya "Örnek Şablon Doldur"a tıklayın...'
              rows={10}
              className="w-full rounded-2xl border-2 border-amber-100 bg-white p-3 font-mono text-xs text-slate-700 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2.5">
            <div
              style={{
                backgroundColor: parsedPreview?.cardBg || '#F8FAFC',
              }}
              className="rounded-2xl border-2 border-white shadow-inner h-36 p-3 flex items-center justify-center"
            >
              {parsedPreview ? (
                <FigurePreviewSvg figure={parsedPreview} />
              ) : (
                <span className="text-[11px] font-bold text-slate-400 text-center">
                  Geçerli JSON girildiğinde önizleme burada görünür
                </span>
              )}
            </div>

            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              aria-label="Yaş grubu"
              className="h-9 px-2.5 rounded-xl border-2 border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              {AGE_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title} ({g.label})
                </option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Kategori"
              className="h-9 px-2.5 rounded-xl border-2 border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              {editableCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(Number(e.target.value))}
              aria-label="Zorluk"
              className="h-9 px-2.5 rounded-xl border-2 border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              <option value={1}>1 Yıldız (Kolay)</option>
              <option value={2}>2 Yıldız (Orta)</option>
              <option value={3}>3 Yıldız (İleri)</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-end gap-2 pt-1">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(false)}
            className="h-11 px-4 rounded-xl bg-white border-2 border-slate-200 text-slate-700 text-xs font-extrabold disabled:opacity-50"
          >
            Taslak Olarak Kaydet
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave(true)}
            className="h-11 px-5 rounded-xl bg-emerald-500 text-white text-xs font-extrabold shadow-sm disabled:opacity-50"
          >
            {saving ? 'Kaydediliyor...' : 'Kaydet ve Uygulamaya Yükle'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ApprovalPanel({
  builtInFigures,
  draftFigures,
  approvals,
  persistedToDisk,
  hasUnpublishedChanges,
  isPublishing,
  publishStatus,
  onApprove,
  onReject,
  onUnpublish,
  onApproveAllPending,
  onUpdateFigureMeta,
  onAddDraft,
  onPublishLive,
  onBackToApp,
}) {
  const defaultAgeTab = useMemo(() => {
    const isPending = (fig) =>
      !approvals.approvedIds.includes(fig.id) &&
      !approvals.rejectedIds.includes(fig.id);
    const pendingHero = draftFigures.find(
      (fig) => fig.ageGroup === 'kahramanlar' && isPending(fig)
    );
    if (pendingHero) return 'kahramanlar';
    const firstPending = draftFigures.find(isPending);
    return firstPending?.ageGroup || '7-9';
  }, [draftFigures, approvals]);

  const [selectedAgeTab, setSelectedAgeTab] = useState(defaultAgeTab);
  const [statusFilter, setStatusFilter] = useState('all');
  const [inspectingFigure, setInspectingFigure] = useState(null);
  const [editingFigure, setEditingFigure] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const enrichedFigures = useMemo(() => {
    const drafts = draftFigures.map((rawFig) => {
      const fig = applyFigureOverrides(rawFig, approvals.overrides);
      let status = 'pending';
      if (approvals.approvedIds.includes(fig.id)) status = 'approved';
      else if (approvals.rejectedIds.includes(fig.id)) status = 'rejected';
      return { ...fig, panelStatus: status, sourceType: 'draft' };
    });

    const builtIn = builtInFigures.map((rawFig) => {
      const fig = applyFigureOverrides(rawFig, approvals.overrides);
      return {
        ...fig,
        panelStatus: 'built_in',
        sourceType: 'built_in',
      };
    });

    return [...drafts, ...builtIn].sort(
      (a, b) => (a.order ?? 999) - (b.order ?? 999)
    );
  }, [draftFigures, builtInFigures, approvals]);

  const summaryCounts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const fig of enrichedFigures) {
      if (fig.panelStatus === 'pending') pending += 1;
      else if (fig.panelStatus === 'approved') approved += 1;
      else if (fig.panelStatus === 'rejected') rejected += 1;
    }
    return {
      pending,
      approved,
      rejected,
      builtIn: builtInFigures.length,
    };
  }, [enrichedFigures, builtInFigures.length]);

  const ageScopedFigures = useMemo(() => {
    if (selectedAgeTab === 'all') return enrichedFigures;
    return enrichedFigures.filter((fig) => fig.ageGroup === selectedAgeTab);
  }, [enrichedFigures, selectedAgeTab]);

  const visibleFigures = useMemo(() => {
    if (statusFilter === 'all') return ageScopedFigures;
    if (statusFilter === 'published') {
      return ageScopedFigures.filter(
        (fig) =>
          fig.panelStatus === 'approved' || fig.panelStatus === 'built_in'
      );
    }
    return ageScopedFigures.filter((fig) => fig.panelStatus === statusFilter);
  }, [ageScopedFigures, statusFilter]);

  const pendingInCurrentScope = useMemo(
    () =>
      ageScopedFigures
        .filter((fig) => fig.panelStatus === 'pending')
        .map((fig) => fig.id),
    [ageScopedFigures]
  );

  const getCategoryLabel = (catId) =>
    CATEGORIES.find((c) => c.id === catId)?.label || catId;

  return (
    <div className="min-h-[100dvh] bg-[#FFF8EC] px-4 py-5 max-w-5xl mx-auto flex flex-col gap-4">
      {/* Üst Başlık ve Hızlı Aksiyonlar */}
      <header className="bg-white/95 rounded-[28px] border-4 border-white shadow-md p-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <ShieldCheck className="w-7 h-7" strokeWidth={2.4} />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight">
                Çizim Onay Paneli
              </h1>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                Değişiklikler anında uygulamada görünür; tek tıkla canlıya
                yayınlayabilirsin.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                persistedToDisk
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" strokeWidth={2.4} />
              {persistedToDisk ? 'Projeye Kaydedildi' : 'Tarayıcıya Kaydedildi'}
            </span>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="h-10 px-3.5 rounded-2xl bg-sky-500 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" strokeWidth={2.8} />
              <span>Yeni Çizim Ekle</span>
            </button>

            <button
              type="button"
              disabled={isPublishing}
              onClick={onPublishLive}
              className={`h-10 px-3.5 rounded-2xl text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 active:scale-95 transition-transform disabled:opacity-60 ${
                hasUnpublishedChanges ? 'bg-violet-600' : 'bg-slate-700'
              }`}
            >
              <CloudUpload className="w-4 h-4" strokeWidth={2.4} />
              <span>{isPublishing ? 'Yayınlanıyor...' : 'Canlıya Yayınla'}</span>
            </button>

            <button
              type="button"
              onClick={onBackToApp}
              className="h-10 px-4 rounded-2xl bg-amber-400 text-white font-extrabold text-xs shadow-sm flex items-center gap-1.5 active:scale-95 transition-transform"
            >
              <Home className="w-4 h-4" strokeWidth={2.6} />
              <span>Uygulamaya Dön</span>
            </button>
          </div>
        </div>

        {publishStatus && (
          <div
            role="status"
            className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold border ${
              publishStatus.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {publishStatus.message}
          </div>
        )}
      </header>

      {/* Özet Sayaçlar */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-white/90 rounded-2xl border-2 border-amber-100 p-3 flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-amber-500 shrink-0" />
          <div>
            <div className="text-lg font-extrabold text-slate-800 leading-none">
              {summaryCounts.pending}
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">
              Onay Bekleyen
            </div>
          </div>
        </div>

        <div className="bg-white/90 rounded-2xl border-2 border-emerald-100 p-3 flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <div>
            <div className="text-lg font-extrabold text-slate-800 leading-none">
              {summaryCounts.approved}
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">
              Onaylanan Taslak
            </div>
          </div>
        </div>

        <div className="bg-white/90 rounded-2xl border-2 border-rose-100 p-3 flex items-center gap-2.5">
          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
          <div>
            <div className="text-lg font-extrabold text-slate-800 leading-none">
              {summaryCounts.rejected}
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">
              Reddedilen
            </div>
          </div>
        </div>

        <div className="bg-white/90 rounded-2xl border-2 border-sky-100 p-3 flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-sky-500 shrink-0" />
          <div>
            <div className="text-lg font-extrabold text-slate-800 leading-none">
              {summaryCounts.builtIn + summaryCounts.approved}
            </div>
            <div className="text-[11px] font-bold text-slate-500 mt-1">
              Toplam Yayında
            </div>
          </div>
        </div>
      </section>

      {/* Yaş Grubu Sekmeleri */}
      <nav
        aria-label="Yaş grubu sekmeleri"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        <button
          type="button"
          onClick={() => setSelectedAgeTab('all')}
          className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm whitespace-nowrap border-2 transition-all active:scale-95 ${
            selectedAgeTab === 'all'
              ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
              : 'bg-white/90 text-slate-600 border-white'
          }`}
        >
          Tümü ({enrichedFigures.length})
        </button>

        {AGE_GROUPS.map((group) => {
          const groupItems = enrichedFigures.filter(
            (fig) => fig.ageGroup === group.id
          );
          const pendingCount = groupItems.filter(
            (fig) => fig.panelStatus === 'pending'
          ).length;
          const active = selectedAgeTab === group.id;

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedAgeTab(group.id)}
              style={{
                backgroundColor: active ? group.color : 'rgba(255,255,255,0.92)',
                color: active ? '#FFFFFF' : '#334155',
              }}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm whitespace-nowrap border-2 border-white shadow-sm flex items-center gap-2 transition-all active:scale-95 ${
                active ? 'ring-2 ring-offset-1 ring-slate-300' : ''
              }`}
            >
              <span>
                {group.title} • {group.label}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                  active
                    ? 'bg-white/25 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {group.targetCount
                  ? `${groupItems.length}/${group.targetCount}`
                  : groupItems.length}
              </span>
              {pendingCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-white">
                  {pendingCount} yeni
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Durum Filtreleri ve Toplu Onay */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'pending', label: 'Onay Bekleyenler' },
            { id: 'published', label: 'Yayında' },
            { id: 'rejected', label: 'Reddedilenler' },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
                  active
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-white/85 text-slate-600 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {pendingInCurrentScope.length > 0 && (
          <button
            type="button"
            onClick={() => onApproveAllPending(pendingInCurrentScope)}
            className="h-10 px-4 rounded-xl bg-emerald-500 text-white text-xs font-extrabold shadow-sm flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <CheckCheck className="w-4 h-4" strokeWidth={2.6} />
            <span>
              Bu Gruptaki Tüm Bekleyenleri Onayla ({pendingInCurrentScope.length})
            </span>
          </button>
        )}
      </div>

      {/* Çizim Listesi */}
      {visibleFigures.length === 0 ? (
        <div className="bg-white/90 rounded-[28px] border-4 border-white shadow-sm p-8 text-center flex flex-col items-center gap-2">
          <Sparkles className="w-8 h-8 text-amber-400" />
          <h2 className="text-base font-extrabold text-slate-700">
            Bu filtrede çizim bulunmuyor
          </h2>
          <p className="text-xs font-medium text-slate-500 max-w-md">
            Üstteki "Yeni Çizim Ekle" butonuyla veya taslak klasörü üzerinden
            yeni çizimler ekleyip onaylayabilirsin.
          </p>
        </div>
      ) : (
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-8">
          {visibleFigures.map((figure) => {
            const ageMeta = getAgeGroupMeta(figure.ageGroup);
            const statusBadge =
              figure.panelStatus === 'pending'
                ? {
                    label: 'Onay Bekliyor',
                    className: 'bg-amber-100 text-amber-800',
                  }
                : figure.panelStatus === 'approved'
                  ? {
                      label: 'Onaylandı (Yayında)',
                      className: 'bg-emerald-100 text-emerald-800',
                    }
                  : figure.panelStatus === 'rejected'
                    ? {
                        label: 'Reddedildi',
                        className: 'bg-rose-100 text-rose-800',
                      }
                    : {
                        label: 'Yerleşik Yayında',
                        className: 'bg-sky-100 text-sky-800',
                      };

            return (
              <article
                key={figure.id}
                className="bg-white/95 rounded-[28px] border-4 border-white shadow-md p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: ageMeta.badgeBg,
                      color: ageMeta.badgeText,
                    }}
                    className="px-2.5 py-1 rounded-full text-[11px] font-extrabold"
                  >
                    {ageMeta.label}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${statusBadge.className}`}
                  >
                    {statusBadge.label}
                  </span>
                </div>

                <div
                  style={{ backgroundColor: figure.cardBg }}
                  className="rounded-2xl p-4 h-48 flex items-center justify-center border-2 border-white shadow-inner"
                >
                  <FigurePreviewSvg figure={figure} />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-slate-800 truncate">
                      {figure.name}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500">
                      {getCategoryLabel(figure.category)} • {figure.steps.length}{' '}
                      Adım
                      {(figure.strokeWidth ?? 6) <= 3.5 && ' • İnce Çizgi'}
                    </p>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3].map((lvl) => (
                      <Star
                        key={lvl}
                        className={
                          lvl <= (figure.difficulty ?? 1)
                            ? 'w-4 h-4 text-amber-400 fill-amber-400'
                            : 'w-4 h-4 text-slate-200 fill-slate-200'
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-auto pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectingFigure(figure)}
                      className="flex-1 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                    >
                      <Eye className="w-4 h-4" strokeWidth={2.4} />
                      <span>Adımları İncele</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingFigure(figure)}
                      aria-label={`${figure.name} bilgilerini düzenle`}
                      className="h-10 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-extrabold flex items-center justify-center gap-1 active:scale-95 transition-transform"
                    >
                      <Pencil className="w-3.5 h-3.5" strokeWidth={2.4} />
                      <span>Düzenle</span>
                    </button>
                  </div>

                  {figure.sourceType === 'draft' && (
                    <div className="flex items-center gap-2">
                      {figure.panelStatus !== 'approved' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onApprove(figure.id)}
                            className="flex-1 h-11 rounded-xl bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition-transform"
                          >
                            <Check className="w-4 h-4" strokeWidth={2.8} />
                            <span>Onayla ve Yükle</span>
                          </button>

                          {figure.panelStatus !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => onReject(figure.id)}
                              aria-label={`${figure.name} çizimini reddet`}
                              className="h-11 px-3 rounded-xl bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center justify-center gap-1 active:scale-95 transition-transform"
                            >
                              <X className="w-4 h-4" strokeWidth={2.8} />
                              <span>Reddet</span>
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onUnpublish(figure.id)}
                          className="flex-1 h-11 rounded-xl bg-amber-100 text-amber-800 text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={2.4} />
                          <span>Yayından Kaldır</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </main>
      )}

      {inspectingFigure && (
        <StepInspectorModal
          figure={inspectingFigure}
          onClose={() => setInspectingFigure(null)}
        />
      )}

      {editingFigure && (
        <EditFigureModal
          figure={editingFigure}
          onSave={onUpdateFigureMeta}
          onClose={() => setEditingFigure(null)}
        />
      )}

      {showAddModal && (
        <AddDraftModal
          onAddDraft={onAddDraft}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
