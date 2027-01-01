export const AGE_GROUPS = [
  {
    id: '5-7',
    level: 1,
    title: '1. Seviye',
    label: '5–7 Yaş',
    color: '#10B981',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46',
    borderClass: 'border-emerald-300',
  },
  {
    id: '7-9',
    level: 2,
    title: '2. Seviye',
    label: '7–9 Yaş',
    color: '#0EA5E9',
    badgeBg: '#E0F2FE',
    badgeText: '#075985',
    borderClass: 'border-sky-300',
  },
  {
    id: '9+',
    level: 3,
    title: '3. Seviye',
    label: '9+ Yaş',
    color: '#8B5CF6',
    badgeBg: '#EDE9FE',
    badgeText: '#5B21B6',
    borderClass: 'border-violet-300',
  },
  {
    id: 'kahramanlar',
    level: 4,
    title: 'Kahramanlar',
    label: 'Özel Seri',
    isSpecial: true,
    targetCount: 10,
    defaultStrokeWidth: 3.2,
    color: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeText: '#9F1239',
    borderClass: 'border-rose-300',
  },
];

export function getAgeGroupMeta(ageGroupId) {
  return AGE_GROUPS.find((g) => g.id === ageGroupId) || AGE_GROUPS[0];
}

export function normalizeFigure(fig) {
  if (!fig || typeof fig !== 'object') return fig;
  const ageGroup = fig.ageGroup || '5-7';
  const meta = getAgeGroupMeta(ageGroup);
  return {
    ...fig,
    ageGroup,
    level: fig.level ?? meta.level,
    strokeWidth:
      fig.strokeWidth ?? meta.defaultStrokeWidth ?? (ageGroup === '5-7' ? 6 : 4.5),
  };
}
