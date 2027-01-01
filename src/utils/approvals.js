import fileApprovals from '../data/approvals.json';
import { getAgeGroupMeta, normalizeFigure } from '../data/ageGroups';

const APPROVALS_STORAGE_KEY = 'cizim_panel_approvals_v1';
const CUSTOM_DRAFTS_STORAGE_KEY = 'cizim_panel_custom_drafts_v1';
const SYNC_CHANNEL_NAME = 'cizim_panel_sync_v1';

function normalizeState(raw) {
  const approvedIds = Array.isArray(raw?.approvedIds)
    ? Array.from(new Set(raw.approvedIds.filter((id) => typeof id === 'string')))
    : [];
  const rejectedIds = Array.isArray(raw?.rejectedIds)
    ? Array.from(
        new Set(
          raw.rejectedIds.filter(
            (id) => typeof id === 'string' && !approvedIds.includes(id)
          )
        )
      )
    : [];
  const overrides =
    raw?.overrides && typeof raw.overrides === 'object' && !Array.isArray(raw.overrides)
      ? raw.overrides
      : {};
  return {
    approvedIds,
    rejectedIds,
    overrides,
    updatedAt: typeof raw?.updatedAt === 'string' ? raw.updatedAt : null,
  };
}

export function applyFigureOverrides(fig, overrides = {}) {
  if (!fig || typeof fig !== 'object') return fig;
  const patch = overrides?.[fig.id];
  if (!patch || typeof patch !== 'object') {
    return normalizeFigure(fig);
  }
  const merged = {
    ...fig,
    ...(patch.name ? { name: patch.name } : {}),
    ...(patch.ageGroup ? { ageGroup: patch.ageGroup } : {}),
    ...(patch.category ? { category: patch.category } : {}),
    ...(patch.difficulty !== undefined
      ? { difficulty: Number(patch.difficulty) }
      : {}),
  };
  if (patch.ageGroup) {
    merged.level = getAgeGroupMeta(patch.ageGroup).level;
  }
  return normalizeFigure(merged);
}

export function getInitialApprovals() {
  const diskState = normalizeState(fileApprovals);
  try {
    const raw = window.localStorage.getItem(APPROVALS_STORAGE_KEY);
    if (!raw) return diskState;
    const localState = normalizeState(JSON.parse(raw));

    if (!diskState.updatedAt) return localState;
    if (!localState.updatedAt) return diskState;

    return new Date(localState.updatedAt).getTime() >=
      new Date(diskState.updatedAt).getTime()
      ? localState
      : diskState;
  } catch {
    return diskState;
  }
}

export function getStoredCustomDrafts() {
  try {
    const raw = window.localStorage.getItem(CUSTOM_DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((fig) => ({ ...normalizeFigure(fig), isDraft: true }))
      : [];
  } catch {
    return [];
  }
}

export function saveStoredCustomDrafts(drafts) {
  try {
    window.localStorage.setItem(
      CUSTOM_DRAFTS_STORAGE_KEY,
      JSON.stringify(drafts)
    );
  } catch {
    // Ignore storage errors
  }
}

export function broadcastPanelSync(message) {
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channel.postMessage(message);
      channel.close();
    } catch {
      // Ignore BroadcastChannel errors
    }
  }
}

export function subscribePanelSync(onMessage) {
  let channel = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channel.onmessage = (event) => {
        if (event?.data) onMessage(event.data);
      };
    } catch {
      channel = null;
    }
  }

  const handleStorage = (event) => {
    if (event.key === APPROVALS_STORAGE_KEY && event.newValue) {
      try {
        onMessage({
          type: 'approvals',
          approvals: normalizeState(JSON.parse(event.newValue)),
        });
      } catch {
        // Ignore parse error
      }
    } else if (event.key === CUSTOM_DRAFTS_STORAGE_KEY && event.newValue) {
      try {
        const parsed = JSON.parse(event.newValue);
        if (Array.isArray(parsed)) {
          onMessage({
            type: 'customDrafts',
            customDrafts: parsed.map((fig) => ({
              ...normalizeFigure(fig),
              isDraft: true,
            })),
          });
        }
      } catch {
        // Ignore parse error
      }
    }
  };

  window.addEventListener('storage', handleStorage);

  return () => {
    if (channel) channel.close();
    window.removeEventListener('storage', handleStorage);
  };
}

export async function fetchServerApprovals() {
  if (typeof fetch === 'undefined') return null;
  try {
    const res = await fetch('/__panel/approvals', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const normalized = normalizeState(data);
    try {
      window.localStorage.setItem(
        APPROVALS_STORAGE_KEY,
        JSON.stringify(normalized)
      );
    } catch {
      // Ignore storage errors
    }
    return normalized;
  } catch {
    return null;
  }
}

export async function saveApprovals(nextState) {
  const payload = normalizeState({
    ...nextState,
    updatedAt: new Date().toISOString(),
  });

  try {
    window.localStorage.setItem(APPROVALS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors
  }

  broadcastPanelSync({ type: 'approvals', approvals: payload });

  try {
    const res = await fetch('/__panel/approvals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      return { state: payload, persistedToDisk: true };
    }
  } catch {
    // Production/static build has no dev middleware; localStorage keeps changes
  }

  return { state: payload, persistedToDisk: false };
}

export async function saveDraftToServer(figure, autoApprove = true) {
  const res = await fetch('/__panel/drafts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ figure, autoApprove }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || 'Çizim kaydedilemedi.');
  }
  return {
    figure: { ...normalizeFigure(data.figure), isDraft: true },
    approvals: normalizeState(data.approvals),
    catalogCount: data.catalogCount,
  };
}

export async function publishToLiveApp() {
  const res = await fetch('/__panel/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  if (!res.ok || data?.ok === false) {
    throw new Error(data?.error || 'Canlıya yayınlama başarısız oldu.');
  }
  return data;
}
