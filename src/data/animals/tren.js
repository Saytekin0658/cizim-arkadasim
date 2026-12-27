const tren = {
  id: 'tren',
  name: 'Tren',
  order: 53,
  category: 'arac',
  difficulty: 2,
  cardBg: '#DCFCE7',
  accentColor: '#16A34A',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 52,95 L 133,95 L 133,83 L 52,83 Z',
      fill: '#F87171',
    },
    {
      d: 'M 60,185 L 60,95 L 125,95 L 125,185 Z',
      fill: '#4ADE80',
    },
    {
      d: 'M 75,110 L 110,110 L 110,145 L 75,145 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 125,185 L 125,120 L 225,120 Q 238,120 238,152 Q 238,185 225,185 Z',
      fill: '#86EFAC',
    },
    {
      d: 'M 185,120 L 180,82 L 210,82 L 205,120 Z',
      fill: '#F87171',
    },
    {
      d: 'M 55,185 L 235,185 L 235,196 L 55,196 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 235,175 L 255,196 L 235,196 Z',
      fill: '#F87171',
    },
    {
      d: 'M 68,200 A 24,24 0 1,0 116,200 A 24,24 0 1,0 68,200 Z',
      fill: '#475569',
    },
    {
      d: 'M 140,206 A 18,18 0 1,0 176,206 A 18,18 0 1,0 140,206 Z',
      fill: '#475569',
    },
    {
      d: 'M 186,206 A 18,18 0 1,0 222,206 A 18,18 0 1,0 186,206 Z',
      fill: '#475569',
    },
    {
      d: 'M 82,200 A 10,10 0 1,0 102,200 A 10,10 0 1,0 82,200 Z',
      fill: '#FDE047',
    },
    {
      d: 'M 151,206 A 7,7 0 1,0 165,206 A 7,7 0 1,0 151,206 Z',
      fill: '#FDE047',
    },
    {
      d: 'M 197,206 A 7,7 0 1,0 211,206 A 7,7 0 1,0 197,206 Z',
      fill: '#FDE047',
    },
  ],
  steps: [
    {
      voiceText: 'Önce lokomotifin kabinini ve çatısını çizelim!',
      paths: [
        { d: 'M 60,185 L 60,95 L 125,95 L 125,185 Z' },
        { d: 'M 52,95 L 133,95 L 133,83 L 52,83 Z' },
      ],
    },
    {
      voiceText: 'Ön gövdesini ve alt tamponunu ekleyelim!',
      paths: [
        { d: 'M 125,185 L 125,120 L 225,120 Q 238,120 238,152 Q 238,185 225,185 Z' },
        { d: 'M 55,185 L 235,185 L 235,196 L 55,196 Z' },
        { d: 'M 235,175 L 255,196 L 235,196 Z' },
      ],
    },
    {
      voiceText: 'Üstüne çuf çuf bacasını çizelim!',
      paths: [{ d: 'M 185,120 L 180,82 L 210,82 L 205,120 Z' }],
    },
    {
      voiceText: 'Büyük ve küçük tekerleklerini yapalım!',
      paths: [
        { d: 'M 68,200 A 24,24 0 1,0 116,200 A 24,24 0 1,0 68,200 Z' },
        { d: 'M 140,206 A 18,18 0 1,0 176,206 A 18,18 0 1,0 140,206 Z' },
        { d: 'M 186,206 A 18,18 0 1,0 222,206 A 18,18 0 1,0 186,206 Z' },
      ],
    },
    {
      voiceText: 'Tekerleklerin ortasına parlak göbekler çizelim!',
      paths: [
        {
          d: 'M 82,200 A 10,10 0 1,0 102,200 A 10,10 0 1,0 82,200 Z',
          isFilled: true,
        },
        {
          d: 'M 151,206 A 7,7 0 1,0 165,206 A 7,7 0 1,0 151,206 Z',
          isFilled: true,
        },
        {
          d: 'M 197,206 A 7,7 0 1,0 211,206 A 7,7 0 1,0 197,206 Z',
          isFilled: true,
        },
      ],
    },
    {
      voiceText: 'Makinist penceresini de çizelim! Harikasın!',
      paths: [{ d: 'M 75,110 L 110,110 L 110,145 L 75,145 Z' }],
    },
  ],
};

export default tren;
