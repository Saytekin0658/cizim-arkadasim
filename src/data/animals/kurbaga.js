const kurbaga = {
  id: 'kurbaga',
  name: 'Kurbağa',
  order: 8,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#DCFCE7',
  accentColor: '#22C55E',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 98,214 C 66,206 60,240 84,250 L 110,250 Z', fill: '#4ADE80' },
    { d: 'M 202,214 C 234,206 240,240 216,250 L 190,250 Z', fill: '#4ADE80' },
    { d: 'M 106,158 C 90,192 94,234 118,244 L 182,244 C 206,234 210,192 194,158 Z', fill: '#4ADE80' },
    { d: 'M 122,202 A 28,28 0 1,0 178,202 A 28,28 0 1,0 122,202 Z', fill: '#FEF9C3' },
    { d: 'M 102,94 C 98,64 134,60 138,88 Z', fill: '#FFFFFF' },
    { d: 'M 162,88 C 166,60 202,64 198,94 Z', fill: '#FFFFFF' },
    { d: 'M 86,124 A 64,42 0 1,0 214,124 A 64,42 0 1,0 86,124 Z', fill: '#4ADE80' },
    { d: 'M 96,130 A 10,6 0 1,0 116,130 A 10,6 0 1,0 96,130 Z', fill: '#FDA4AF', opacity: 0.65 },
    { d: 'M 184,130 A 10,6 0 1,0 204,130 A 10,6 0 1,0 184,130 Z', fill: '#FDA4AF', opacity: 0.65 },
  ],
  steps: [
    {
      voiceText: 'Önce kurbağamızın geniş kafasını çizelim.',
      paths: [
        { d: 'M 86,124 A 64,42 0 1,0 214,124 A 64,42 0 1,0 86,124 Z' },
      ],
    },
    {
      voiceText: 'Şimdi tepedeki büyük göz yuvalarını yapalım.',
      paths: [
        { d: 'M 102,94 C 98,64 134,60 138,88' },
        { d: 'M 162,88 C 166,60 202,64 198,94' },
      ],
    },
    {
      voiceText: 'Tombul gövdesini ve ön ayaklarını çizelim.',
      paths: [
        { d: 'M 106,158 C 90,192 94,234 118,244 L 182,244 C 206,234 210,192 194,158' },
        { d: 'M 134,244 L 134,206' },
        { d: 'M 166,244 L 166,206' },
      ],
    },
    {
      voiceText: 'Zıplayan arka bacaklarını ekleyelim.',
      paths: [
        { d: 'M 98,214 C 66,206 60,240 84,250 L 110,250' },
        { d: 'M 202,214 C 234,206 240,240 216,250 L 190,250' },
      ],
    },
    {
      voiceText: 'Göz bebeklerini ve minik burnunu yapalım.',
      paths: [
        { d: 'M 112,80 A 7,7 0 1,0 126,80 A 7,7 0 1,0 112,80 Z', isFilled: true },
        { d: 'M 174,80 A 7,7 0 1,0 188,80 A 7,7 0 1,0 174,80 Z', isFilled: true },
        { d: 'M 139,118 A 3,3 0 1,0 145,118 A 3,3 0 1,0 139,118 Z', isFilled: true },
        { d: 'M 155,118 A 3,3 0 1,0 161,118 A 3,3 0 1,0 155,118 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Son olarak kocaman gülen ağzını çizelim. Çok güzel oldu!',
      paths: [
        { d: 'M 108,132 Q 150,158 192,132' },
      ],
    },
  ],
};

export default kurbaga;
