const gunes = {
  id: 'gunes',
  name: 'Güneş',
  order: 36,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 138,102 L 150,56 L 162,102 Z', fill: '#FDE047' },
    { d: 'M 138,198 L 150,244 L 162,198 Z', fill: '#FDE047' },
    { d: 'M 198,138 L 244,150 L 198,162 Z', fill: '#FDE047' },
    { d: 'M 102,138 L 56,150 L 102,162 Z', fill: '#FDE047' },
    { d: 'M 176,108 L 216,84 L 192,124 Z', fill: '#FDE047' },
    { d: 'M 192,176 L 216,216 L 176,192 Z', fill: '#FDE047' },
    { d: 'M 108,124 L 84,84 L 124,108 Z', fill: '#FDE047' },
    { d: 'M 124,192 L 84,216 L 108,176 Z', fill: '#FDE047' },
    { d: 'M 100,150 A 50,50 0 1,0 200,150 A 50,50 0 1,0 100,150 Z', fill: '#FACC15' },
    { d: 'M 118,154 A 8,5 0 1,0 134,154 A 8,5 0 1,0 118,154 Z', fill: '#FB923C', opacity: 0.45 },
    { d: 'M 166,154 A 8,5 0 1,0 182,154 A 8,5 0 1,0 166,154 Z', fill: '#FB923C', opacity: 0.45 },
  ],
  steps: [
    {
      voiceText: 'Önce güneşimizin büyük yuvarlak yüzünü çizelim.',
      paths: [
        { d: 'M 100,150 A 50,50 0 1,0 200,150 A 50,50 0 1,0 100,150 Z' },
      ],
    },
    {
      voiceText: 'Yukarı, aşağı, sağa ve sola ışınlar çizelim.',
      paths: [
        { d: 'M 138,102 L 150,56 L 162,102' },
        { d: 'M 138,198 L 150,244 L 162,198' },
        { d: 'M 198,138 L 244,150 L 198,162' },
        { d: 'M 102,138 L 56,150 L 102,162' },
      ],
    },
    {
      voiceText: 'Köşelere de dört parlak ışın daha ekleyelim.',
      paths: [
        { d: 'M 176,108 L 216,84 L 192,124' },
        { d: 'M 192,176 L 216,216 L 176,192' },
        { d: 'M 108,124 L 84,84 L 124,108' },
        { d: 'M 124,192 L 84,216 L 108,176' },
      ],
    },
    {
      voiceText: 'Şimdi güneşimize iki neşeli göz çizelim.',
      paths: [
        { d: 'M 128,140 A 4.5,4.5 0 1,0 137,140 A 4.5,4.5 0 1,0 128,140 Z', isFilled: true },
        { d: 'M 163,140 A 4.5,4.5 0 1,0 172,140 A 4.5,4.5 0 1,0 163,140 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Kocaman bir gülücükle güneşimiz parlıyor, harikasın!',
      paths: [
        { d: 'M 134,160 Q 150,176 166,160' },
      ],
    },
  ],
};

export default gunes;
