const mantar = {
  id: 'mantar',
  name: 'Mantar',
  order: 34,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 118,154 C 116,192 108,224 114,244 C 122,256 178,256 186,244 C 192,224 184,192 182,154 Z', fill: '#FEF3C7' },
    { d: 'M 68,148 C 68,78 106,58 150,58 C 194,58 232,78 232,148 C 212,158 182,154 150,154 C 118,154 88,158 68,148 Z', fill: '#F87171' },
    { d: 'M 95,114 A 11,11 0 1,0 117,114 A 11,11 0 1,0 95,114 Z', fill: '#FFFFFF' },
    { d: 'M 136,88 A 14,14 0 1,0 164,88 A 14,14 0 1,0 136,88 Z', fill: '#FFFFFF' },
    { d: 'M 184,116 A 10,10 0 1,0 204,116 A 10,10 0 1,0 184,116 Z', fill: '#FFFFFF' },
  ],
  steps: [
    {
      voiceText: 'Önce mantarımızın büyük kırmızı şapkasını çizelim.',
      paths: [
        { d: 'M 68,148 C 68,78 106,58 150,58 C 194,58 232,78 232,148 C 212,158 182,154 150,154 C 118,154 88,158 68,148 Z' },
      ],
    },
    {
      voiceText: 'Şapkanın üzerine yuvarlak benekler ekleyelim.',
      paths: [
        { d: 'M 95,114 A 11,11 0 1,0 117,114 A 11,11 0 1,0 95,114 Z' },
        { d: 'M 136,88 A 14,14 0 1,0 164,88 A 14,14 0 1,0 136,88 Z' },
        { d: 'M 184,116 A 10,10 0 1,0 204,116 A 10,10 0 1,0 184,116 Z' },
      ],
    },
    {
      voiceText: 'Şimdi mantarın tombul gövdesini aşağıya çizelim.',
      paths: [
        { d: 'M 118,154 C 116,192 108,224 114,244 C 122,256 178,256 186,244 C 192,224 184,192 182,154' },
      ],
    },
    {
      voiceText: 'Dibine iki minik yeşil çimen ekleyelim.',
      paths: [
        { d: 'M 114,246 L 100,234 L 108,250 L 92,248' },
        { d: 'M 186,246 L 200,234 L 192,250 L 208,248' },
      ],
    },
    {
      voiceText: 'Gülen yüzüyle mantarımız hazır, harikasın!',
      paths: [
        { d: 'M 133,192 A 3.5,3.5 0 1,0 140,192 A 3.5,3.5 0 1,0 133,192 Z', isFilled: true },
        { d: 'M 160,192 A 3.5,3.5 0 1,0 167,192 A 3.5,3.5 0 1,0 160,192 Z', isFilled: true },
        { d: 'M 142,204 Q 150,213 158,204' },
      ],
    },
  ],
};

export default mantar;
