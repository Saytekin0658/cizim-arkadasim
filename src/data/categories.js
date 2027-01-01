export const CATEGORIES = [
  { id: 'hepsi', label: 'Tümü', color: '#F59E0B', bg: '#FEF3C7' },
  { id: 'hayvan', label: 'Hayvanlar', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'dinazor', label: 'Dinozorlar', color: '#059669', bg: '#D1FAE5' },
  { id: 'cicek', label: 'Çiçek ve Doğa', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'esya', label: 'Eşyalar', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'arac', label: 'Araçlar', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'kahraman', label: 'Kahramanlar', color: '#E11D48', bg: '#FFE4E6' },
];

export const ANIMAL_SUBCATEGORIES = [
  'hayvan',
  'evcil',
  'deniz',
  'bocek',
  'kus',
  'orman',
  'ciftlik',
];

export function matchesCategory(figure, categoryId) {
  if (!categoryId || categoryId === 'hepsi') return true;
  if (categoryId === 'hayvan') {
    return ANIMAL_SUBCATEGORIES.includes(figure.category);
  }
  return figure.category === categoryId;
}
