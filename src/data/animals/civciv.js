const civciv = {
  id: 'civciv',
  name: 'Civciv',
  order: 10,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FEF9C3',
  accentColor: '#EAB308',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 104,174 C 78,182 78,214 104,212 Z', fill: '#FACC15' },
    { d: 'M 196,174 C 222,182 222,214 196,212 Z', fill: '#FACC15' },
    { d: 'M 112,150 C 92,186 96,232 150,234 C 204,232 208,186 188,150 Z', fill: '#FDE047' },
    { d: 'M 102,114 A 48,44 0 1,0 198,114 A 48,44 0 1,0 102,114 Z', fill: '#FEF08A' },
    { d: 'M 140,120 L 160,120 L 150,134 Z', fill: '#FB923C' },
    { d: 'M 112,122 A 8,5 0 1,0 128,122 A 8,5 0 1,0 112,122 Z', fill: '#FDA4AF', opacity: 0.65 },
    { d: 'M 172,122 A 8,5 0 1,0 188,122 A 8,5 0 1,0 172,122 Z', fill: '#FDA4AF', opacity: 0.65 },
  ],
  steps: [
    {
      voiceText: 'Önce civcivimizin yuvarlak kafasını çizelim.',
      paths: [
        { d: 'M 102,114 A 48,44 0 1,0 198,114 A 48,44 0 1,0 102,114 Z' },
      ],
    },
    {
      voiceText: 'Şimdi tepesine minik tüyünü ekleyelim.',
      paths: [
        { d: 'M 142,72 C 136,52 148,46 150,68 C 154,44 166,50 158,72' },
      ],
    },
    {
      voiceText: 'Tombul gövdesini çizelim.',
      paths: [
        { d: 'M 112,150 C 92,186 96,232 150,234 C 204,232 208,186 188,150' },
      ],
    },
    {
      voiceText: 'İki küçük kanat ekleyelim.',
      paths: [
        { d: 'M 104,174 C 78,182 78,214 104,212' },
        { d: 'M 196,174 C 222,182 222,214 196,212' },
      ],
    },
    {
      voiceText: 'Minik ayaklarını çizelim.',
      paths: [
        { d: 'M 134,232 L 134,252' },
        { d: 'M 122,252 L 144,252' },
        { d: 'M 166,232 L 166,252' },
        { d: 'M 156,252 L 178,252' },
      ],
    },
    {
      voiceText: 'Gözlerini ve turuncu gagasını yapalım. Çok sevimli oldu!',
      paths: [
        { d: 'M 124,108 A 6,6 0 1,0 136,108 A 6,6 0 1,0 124,108 Z', isFilled: true },
        { d: 'M 164,108 A 6,6 0 1,0 176,108 A 6,6 0 1,0 164,108 Z', isFilled: true },
        { d: 'M 140,120 L 160,120 L 150,134 Z' },
      ],
    },
  ],
};

export default civciv;
