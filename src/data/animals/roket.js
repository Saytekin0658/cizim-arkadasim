const roket = {
  id: 'roket',
  name: 'Roket',
  order: 50,
  category: 'arac',
  difficulty: 2,
  cardBg: '#E0E7FF',
  accentColor: '#6366F1',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 128,212 Q 122,235 150,255 Q 178,235 172,212 Z',
      fill: '#FB923C',
    },
    {
      d: 'M 138,212 Q 136,228 150,242 Q 164,228 162,212 Z',
      fill: '#FDE047',
    },
    {
      d: 'M 117,155 Q 88,175 88,210 L 120,198 Z',
      fill: '#818CF8',
    },
    {
      d: 'M 183,155 Q 212,175 212,210 L 180,198 Z',
      fill: '#818CF8',
    },
    {
      d: 'M 130,200 L 170,200 L 175,212 L 125,212 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 150,45 Q 185,90 185,145 L 180,200 L 120,200 L 115,145 Q 115,90 150,45 Z',
      fill: '#E0E7FF',
    },
    {
      d: 'M 150,45 Q 173,74 179,100 Q 150,108 121,100 Q 127,74 150,45 Z',
      fill: '#F87171',
    },
    {
      d: 'M 130,142 A 20,20 0 1,0 170,142 A 20,20 0 1,0 130,142 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 137,142 A 13,13 0 1,0 163,142 A 13,13 0 1,0 137,142 Z',
      fill: '#7DD3FC',
    },
  ],
  steps: [
    {
      voiceText: 'Önce roketin sivri ve uzun gövdesini çizelim!',
      paths: [
        {
          d: 'M 150,45 Q 185,90 185,145 L 180,200 L 120,200 L 115,145 Q 115,90 150,45 Z',
        },
      ],
    },
    {
      voiceText: 'Roketin burnuna kıvrımlı bir çizgi çekelim!',
      paths: [{ d: 'M 121,100 Q 150,108 179,100' }],
    },
    {
      voiceText: 'İki yanına dengeli kanatçıklar ekleyelim!',
      paths: [
        { d: 'M 117,155 Q 88,175 88,210 L 120,198 Z' },
        { d: 'M 183,155 Q 212,175 212,210 L 180,198 Z' },
      ],
    },
    {
      voiceText: 'Ortasına yuvarlak bir uzay penceresi çizelim!',
      paths: [
        { d: 'M 130,142 A 20,20 0 1,0 170,142 A 20,20 0 1,0 130,142 Z' },
        { d: 'M 137,142 A 13,13 0 1,0 163,142 A 13,13 0 1,0 137,142 Z' },
      ],
    },
    {
      voiceText: 'Altına motor çıkışını yerleştirelim!',
      paths: [{ d: 'M 130,200 L 170,200 L 175,212 L 125,212 Z' }],
    },
    {
      voiceText: 'Alevlerini de çizelim! Süpersin, uzaya fırlıyor!',
      paths: [
        { d: 'M 128,212 Q 122,235 150,255 Q 178,235 172,212 Z' },
        { d: 'M 138,212 Q 136,228 150,242 Q 164,228 162,212 Z' },
      ],
    },
  ],
};

export default roket;
