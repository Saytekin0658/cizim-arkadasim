const kedi = {
  id: 'kedi',
  name: 'Kedi',
  order: 1,
  category: 'evcil',
  difficulty: 1,
  cardBg: '#FFEAD5',
  accentColor: '#FB923C',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 102,82 L 94,40 L 132,66 Z', fill: '#FDBA74' },
    { d: 'M 198,82 L 206,40 L 168,66 Z', fill: '#FDBA74' },
    { d: 'M 104,76 L 99,50 L 124,67 Z', fill: '#FDA4AF' },
    { d: 'M 196,76 L 201,50 L 176,67 Z', fill: '#FDA4AF' },
    { d: 'M 110,154 C 92,195 92,248 116,258 L 184,258 C 208,248 208,195 190,154 Z', fill: '#FED7AA' },
    { d: 'M 92,112 A 58,50 0 1,0 208,112 A 58,50 0 1,0 92,112 Z', fill: '#FDBA74' },
    { d: 'M 122,126 A 10,7 0 1,0 142,126 A 10,7 0 1,0 122,126 Z', fill: '#FDA4AF', opacity: 0.65 },
    { d: 'M 158,126 A 10,7 0 1,0 178,126 A 10,7 0 1,0 158,126 Z', fill: '#FDA4AF', opacity: 0.65 },
  ],
  steps: [
    {
      voiceText: 'Önce kedimizin yuvarlak kafasını çizelim.',
      paths: [
        { d: 'M 92,112 A 58,50 0 1,0 208,112 A 58,50 0 1,0 92,112 Z' },
      ],
    },
    {
      voiceText: 'Şimdi iki tatlı kulak ekleyelim.',
      paths: [
        { d: 'M 102,82 L 94,40 L 132,66' },
        { d: 'M 198,82 L 206,40 L 168,66' },
      ],
    },
    {
      voiceText: 'Tombul gövdesini ve ön patilerini çizelim.',
      paths: [
        { d: 'M 110,154 C 92,195 92,248 116,258 L 184,258 C 208,248 208,195 190,154' },
        { d: 'M 134,258 L 134,218' },
        { d: 'M 166,258 L 166,218' },
      ],
    },
    {
      voiceText: 'Gözlerini ve minik burnunu yapalım.',
      paths: [
        { d: 'M 122,106 A 7,7 0 1,0 136,106 A 7,7 0 1,0 122,106 Z', isFilled: true },
        { d: 'M 164,106 A 7,7 0 1,0 178,106 A 7,7 0 1,0 164,106 Z', isFilled: true },
        { d: 'M 143,120 L 157,120 L 150,128 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Gülen ağzını ve bıyıklarını çizelim.',
      paths: [
        { d: 'M 150,128 L 150,136' },
        { d: 'M 136,136 Q 143,144 150,136 Q 157,144 164,136' },
        { d: 'M 110,118 L 76,112' },
        { d: 'M 110,128 L 76,132' },
        { d: 'M 190,118 L 224,112' },
        { d: 'M 190,128 L 224,132' },
      ],
    },
    {
      voiceText: 'Son olarak kıvrık kuyruğunu ekleyelim. Harikasın!',
      paths: [
        { d: 'M 198,236 C 245,238 258,196 238,170 C 228,158 214,166 220,178' },
      ],
    },
  ],
};

export default kedi;
