const saat = {
  id: 'saat',
  name: 'Çalar Saat',
  order: 88,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 82,126 A 26,26 0 0,1 124,96 Z',
      fill: '#FBBF24',
    },
    {
      d: 'M 176,96 A 26,26 0 0,1 218,126 Z',
      fill: '#FBBF24',
    },
    {
      d: 'M 138,76 L 162,76 A 4,4 0 0,1 162,68 L 138,68 A 4,4 0 0,1 138,76 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 108,222 L 94,245 Q 100,250 108,245 L 118,228 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 192,222 L 206,245 Q 200,250 192,245 L 182,228 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 80,165 A 70,70 0 1,0 220,165 A 70,70 0 1,0 80,165 Z',
      fill: '#FCA5A5',
    },
    {
      d: 'M 96,165 A 54,54 0 1,0 204,165 A 54,54 0 1,0 96,165 Z',
      fill: '#FFFBEB',
    },
  ],
  steps: [
    {
      voiceText: 'Önce çalar saatin büyük yuvarlak gövdesini çizelim!',
      paths: [
        {
          d: 'M 80,165 A 70,70 0 1,0 220,165 A 70,70 0 1,0 80,165 Z',
        },
      ],
    },
    {
      voiceText: 'İçine saatin beyaz kadranını çizelim!',
      paths: [
        {
          d: 'M 96,165 A 54,54 0 1,0 204,165 A 54,54 0 1,0 96,165 Z',
        },
      ],
    },
    {
      voiceText: 'Üstüne çın çın öten iki zil ekleyelim!',
      paths: [
        { d: 'M 82,126 A 26,26 0 0,1 124,96 Z' },
        { d: 'M 176,96 A 26,26 0 0,1 218,126 Z' },
      ],
    },
    {
      voiceText: 'Tepesine tokmağı, altına da iki minik ayak çizelim!',
      paths: [
        { d: 'M 150,95 L 150,76' },
        { d: 'M 138,76 L 162,76 A 4,4 0 0,1 162,68 L 138,68 A 4,4 0 0,1 138,76 Z' },
        { d: 'M 108,222 L 94,245 Q 100,250 108,245 L 118,228' },
        { d: 'M 192,222 L 206,245 Q 200,250 192,245 L 182,228' },
      ],
    },
    {
      voiceText: 'Şimdi saatin akrep ve yelkovanını çizelim!',
      paths: [
        { d: 'M 150,165 L 150,132' },
        { d: 'M 150,165 L 178,150' },
        { d: 'M 145,165 A 5,5 0 1,0 155,165 A 5,5 0 1,0 145,165 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Saat çizgilerini de ekle, harikasın!',
      paths: [
        { d: 'M 150,117 L 150,124' },
        { d: 'M 198,165 L 191,165' },
        { d: 'M 150,213 L 150,206' },
        { d: 'M 102,165 L 109,165' },
      ],
    },
  ],
};

export default saat;
