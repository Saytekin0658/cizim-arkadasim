const pizza = {
  id: 'pizza',
  name: 'Pizza Dilimi',
  order: 93,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 70,98 Q 150,70 230,98 L 150,248 Z',
      fill: '#FDE047',
    },
    {
      d: 'M 64,84 Q 150,52 236,84 Q 242,92 232,100 Q 150,70 68,100 Q 58,92 64,84 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 98,118 A 14,14 0 1,0 126,118 A 14,14 0 1,0 98,118 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 175,122 A 13,13 0 1,0 201,122 A 13,13 0 1,0 175,122 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 138,200 A 12,12 0 1,0 162,200 A 12,12 0 1,0 138,200 Z',
      fill: '#EF4444',
    },
  ],
  steps: [
    {
      voiceText: 'Önce üçgen şeklinde peynirli pizza dilimini çizelim!',
      paths: [
        { d: 'M 70,98 Q 150,70 230,98 L 150,248 Z' },
      ],
    },
    {
      voiceText: 'Üstüne kabarık ve çıtır kenarını ekleyelim!',
      paths: [
        { d: 'M 64,84 Q 150,52 236,84 Q 242,92 232,100 Q 150,70 68,100 Q 58,92 64,84 Z' },
      ],
    },
    {
      voiceText: 'Üzerine üç tane yuvarlak sucuk dilimi çizelim!',
      paths: [
        { d: 'M 98,118 A 14,14 0 1,0 126,118 A 14,14 0 1,0 98,118 Z' },
        { d: 'M 175,122 A 13,13 0 1,0 201,122 A 13,13 0 1,0 175,122 Z' },
        { d: 'M 138,200 A 12,12 0 1,0 162,200 A 12,12 0 1,0 138,200 Z' },
      ],
    },
    {
      voiceText: 'Şimdi pizzamıza sevimli iki göz çizelim!',
      paths: [
        { d: 'M 127,148 A 5,5 0 1,0 137,148 A 5,5 0 1,0 127,148 Z', isFilled: true },
        { d: 'M 163,148 A 5,5 0 1,0 173,148 A 5,5 0 1,0 163,148 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Gülümseyen bir ağız da ekle, çok lezzetli oldu!',
      paths: [
        { d: 'M 138,162 Q 150,175 162,162' },
      ],
    },
  ],
};

export default pizza;
