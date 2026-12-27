const gemi = {
  id: 'gemi',
  name: 'Gemi',
  order: 52,
  category: 'arac',
  difficulty: 1,
  cardBg: '#DBEAFE',
  accentColor: '#2563EB',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 135,120 L 135,85 L 165,85 L 165,120 Z',
      fill: '#FCA5A5',
    },
    {
      d: 'M 185,75 L 215,87 L 185,99 Z',
      fill: '#F87171',
    },
    {
      d: 'M 95,165 L 95,120 L 205,120 L 205,165 Z',
      fill: '#F8FAFC',
    },
    {
      d: 'M 112,142 A 10,10 0 1,0 132,142 A 10,10 0 1,0 112,142 Z',
      fill: '#93C5FD',
    },
    {
      d: 'M 140,142 A 10,10 0 1,0 160,142 A 10,10 0 1,0 140,142 Z',
      fill: '#93C5FD',
    },
    {
      d: 'M 168,142 A 10,10 0 1,0 188,142 A 10,10 0 1,0 168,142 Z',
      fill: '#93C5FD',
    },
    {
      d: 'M 55,165 L 245,165 L 222,215 L 78,215 Z',
      fill: '#60A5FA',
    },
    {
      d: 'M 45,215 Q 70,205 95,215 Q 120,225 145,215 Q 170,205 195,215 Q 220,225 255,215 L 255,235 L 45,235 Z',
      fill: '#3B82F6',
      opacity: 0.45,
    },
  ],
  steps: [
    {
      voiceText: 'Önce geminin büyük alt gövdesini çizelim!',
      paths: [{ d: 'M 55,165 L 245,165 L 222,215 L 78,215 Z' }],
    },
    {
      voiceText: 'Üstüne kaptan köşkünü yerleştirelim!',
      paths: [{ d: 'M 95,165 L 95,120 L 205,120 L 205,165 Z' }],
    },
    {
      voiceText: 'Şimdi geminin bacasını ve çizgisini çizelim!',
      paths: [
        { d: 'M 135,120 L 135,85 L 165,85 L 165,120 Z' },
        { d: 'M 135,95 L 165,95' },
      ],
    },
    {
      voiceText: 'Köşkün üstüne üç yuvarlak pencere ekleyelim!',
      paths: [
        { d: 'M 112,142 A 10,10 0 1,0 132,142 A 10,10 0 1,0 112,142 Z' },
        { d: 'M 140,142 A 10,10 0 1,0 160,142 A 10,10 0 1,0 140,142 Z' },
        { d: 'M 168,142 A 10,10 0 1,0 188,142 A 10,10 0 1,0 168,142 Z' },
      ],
    },
    {
      voiceText: 'Dalgalanan sevimli bir bayrak çizelim!',
      paths: [
        { d: 'M 185,120 L 185,75' },
        { d: 'M 185,75 L 215,87 L 185,99 Z' },
      ],
    },
    {
      voiceText: 'Altına deniz dalgalarını çizelim. Harikasın!',
      paths: [
        {
          d: 'M 45,215 Q 70,205 95,215 Q 120,225 145,215 Q 170,205 195,215 Q 220,225 255,215',
        },
      ],
    },
  ],
};

export default gemi;
