const elma = {
  id: 'elma',
  name: 'Elma',
  order: 94,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#DC2626',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 150,112 C 120,94 72,108 72,158 C 72,214 114,244 136,244 C 144,244 147,238 150,238 C 153,238 156,244 164,244 C 186,244 228,214 228,158 C 228,108 180,94 150,112 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 147,112 Q 146,84 158,66 L 166,70 Q 155,86 153,112 Z',
      fill: '#92400E',
    },
    {
      d: 'M 154,88 Q 178,62 208,76 Q 186,104 154,88 Z',
      fill: '#22C55E',
    },
  ],
  steps: [
    {
      voiceText: 'Önce tombul ve kırmızı elmanın gövdesini çizelim!',
      paths: [
        {
          d: 'M 150,112 C 120,94 72,108 72,158 C 72,214 114,244 136,244 C 144,244 147,238 150,238 C 153,238 156,244 164,244 C 186,244 228,214 228,158 C 228,108 180,94 150,112 Z',
        },
      ],
    },
    {
      voiceText: 'Üstüne kıvrımlı sapını çizelim!',
      paths: [
        { d: 'M 147,112 Q 146,84 158,66 L 166,70 Q 155,86 153,112 Z' },
      ],
    },
    {
      voiceText: 'Sapının yanına yeşil bir yaprak ekleyelim!',
      paths: [
        { d: 'M 154,88 Q 178,62 208,76 Q 186,104 154,88 Z' },
      ],
    },
    {
      voiceText: 'Yaprağın ortasına ince bir damar çizelim!',
      paths: [
        { d: 'M 158,87 Q 180,79 198,78' },
      ],
    },
    {
      voiceText: 'Elmaya parlak bir ışık çizgisi ekle, harikasın!',
      paths: [
        { d: 'M 96,154 Q 96,128 116,122' },
        { d: 'M 94,168 A 3,3 0 1,0 100,168 A 3,3 0 1,0 94,168 Z', isFilled: true },
      ],
    },
  ],
};

export default elma;
