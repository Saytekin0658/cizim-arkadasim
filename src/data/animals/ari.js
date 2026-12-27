const ari = {
  id: 'ari',
  name: 'Arı',
  order: 13,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FEF9C3',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    // Arka kanat
    { d: 'M 145,130 C 128,74 176,64 180,128 Z', fill: '#E0F2FE', opacity: 0.85 },
    // Ön kanat
    { d: 'M 162,128 C 165,70 212,80 192,134 Z', fill: '#BAE6FD', opacity: 0.9 },
    // İğne
    { d: 'M 212,158 L 236,165 L 212,172 Z', fill: '#451A03' },
    // Gövde
    { d: 'M 105,165 A 55,38 0 1,0 215,165 A 55,38 0 1,0 105,165 Z', fill: '#FACC15' },
    // Koyu şeritler (gövde içi)
    { d: 'M 146,128 Q 141,165 146,202 L 158,202 Q 153,165 158,128 Z', fill: '#451A03' },
    { d: 'M 176,130 Q 171,165 176,200 L 188,197 Q 183,165 188,133 Z', fill: '#451A03' },
    // Kafa
    { d: 'M 74,150 A 28,28 0 1,0 130,150 A 28,28 0 1,0 74,150 Z', fill: '#FDE047' },
    // Yanak
    { d: 'M 98,156 A 5,5 0 1,0 108,156 A 5,5 0 1,0 98,156 Z', fill: '#FB7185', opacity: 0.65 }
  ],
  steps: [
    {
      voiceText: 'Arının tombul gövdesini çizelim!',
      paths: [
        { d: 'M 105,165 A 55,38 0 1,0 215,165 A 55,38 0 1,0 105,165 Z' }
      ]
    },
    {
      voiceText: 'Önüne yuvarlak kafasını ekleyelim.',
      paths: [
        { d: 'M 74,150 A 28,28 0 1,0 130,150 A 28,28 0 1,0 74,150 Z' }
      ]
    },
    {
      voiceText: 'Sırtına iki şirin kanat çizelim.',
      paths: [
        { d: 'M 145,130 C 128,74 176,64 180,128' },
        { d: 'M 162,128 C 165,70 212,80 192,134' }
      ]
    },
    {
      voiceText: 'Gövdesine çizgilerini ve minik iğnesini yapalım.',
      paths: [
        { d: 'M 150,128 Q 145,165 150,202' },
        { d: 'M 180,130 Q 175,165 180,200' },
        { d: 'M 213,158 L 236,165 L 213,172 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Kafasına iki sevimli anten ekleyelim.',
      paths: [
        { d: 'M 95,123 Q 85,95 75,98' },
        { d: 'M 69,98 A 4,4 0 1,0 77,98 A 4,4 0 1,0 69,98 Z', isFilled: true },
        { d: 'M 108,123 Q 112,92 124,95' },
        { d: 'M 122,95 A 4,4 0 1,0 130,95 A 4,4 0 1,0 122,95 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Gözünü ve gülen ağzını çizelim, harikasın!',
      paths: [
        { d: 'M 87,144 A 4.5,4.5 0 1,0 96,144 A 4.5,4.5 0 1,0 87,144 Z', isFilled: true },
        { d: 'M 84,158 Q 92,167 102,161' }
      ]
    }
  ]
};

export default ari;
