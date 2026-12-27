const araba = {
  id: 'araba',
  name: 'Araba',
  order: 49,
  category: 'arac',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 90,138 Q 100,90 130,90 L 175,90 Q 200,90 210,138 Z',
      fill: '#FCA5A5',
    },
    {
      d: 'M 55,165 Q 50,140 75,138 L 225,138 Q 250,140 245,165 L 245,185 Q 245,195 235,195 L 65,195 Q 55,195 55,185 Z',
      fill: '#F87171',
    },
    {
      d: 'M 102,132 Q 108,98 130,98 L 146,98 L 146,132 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 154,98 L 174,98 Q 194,98 200,132 L 154,132 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 232,156 A 6,9 0 1,0 244,156 A 6,9 0 1,0 232,156 Z',
      fill: '#FEF08A',
    },
    {
      d: 'M 56,156 A 5,8 0 1,0 66,156 A 5,8 0 1,0 56,156 Z',
      fill: '#FDBA74',
    },
    {
      d: 'M 74,195 A 24,24 0 1,0 122,195 A 24,24 0 1,0 74,195 Z',
      fill: '#475569',
    },
    {
      d: 'M 178,195 A 24,24 0 1,0 226,195 A 24,24 0 1,0 178,195 Z',
      fill: '#475569',
    },
    {
      d: 'M 88,195 A 10,10 0 1,0 108,195 A 10,10 0 1,0 88,195 Z',
      fill: '#E2E8F0',
    },
    {
      d: 'M 192,195 A 10,10 0 1,0 212,195 A 10,10 0 1,0 192,195 Z',
      fill: '#E2E8F0',
    },
  ],
  steps: [
    {
      voiceText: 'Önce arabanın uzun gövdesini çizelim!',
      paths: [
        {
          d: 'M 55,165 Q 50,140 75,138 L 225,138 Q 250,140 245,165 L 245,185 Q 245,195 235,195 L 65,195 Q 55,195 55,185 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi üstüne arabanın tavanını ekleyelim!',
      paths: [
        { d: 'M 90,138 Q 100,90 130,90 L 175,90 Q 200,90 210,138 Z' },
      ],
    },
    {
      voiceText: 'Yuvarlak tekerleklerini de hemen çizelim!',
      paths: [
        { d: 'M 74,195 A 24,24 0 1,0 122,195 A 24,24 0 1,0 74,195 Z' },
        { d: 'M 178,195 A 24,24 0 1,0 226,195 A 24,24 0 1,0 178,195 Z' },
      ],
    },
    {
      voiceText: 'Tekerleklerin ortasına küçük jantlar yapalım!',
      paths: [
        {
          d: 'M 88,195 A 10,10 0 1,0 108,195 A 10,10 0 1,0 88,195 Z',
          isFilled: true,
        },
        {
          d: 'M 192,195 A 10,10 0 1,0 212,195 A 10,10 0 1,0 192,195 Z',
          isFilled: true,
        },
      ],
    },
    {
      voiceText: 'Dışarıyı görmek için iki cam çizelim!',
      paths: [
        { d: 'M 102,132 Q 108,98 130,98 L 146,98 L 146,132 Z' },
        { d: 'M 154,98 L 174,98 Q 194,98 200,132 L 154,132 Z' },
      ],
    },
    {
      voiceText: 'Farlarını ve kapı kolunu çizelim. Harikasın!',
      paths: [
        { d: 'M 232,156 A 6,9 0 1,0 244,156 A 6,9 0 1,0 232,156 Z' },
        { d: 'M 56,156 A 5,8 0 1,0 66,156 A 5,8 0 1,0 56,156 Z' },
        { d: 'M 142,152 L 158,152' },
      ],
    },
  ],
};

export default araba;
