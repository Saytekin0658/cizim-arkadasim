const kus = {
  id: 'kus',
  name: 'Kuş',
  order: 4,
  category: 'kus',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 87,118 L 56,128 L 88,138 Z', fill: '#FB923C' },
    { d: 'M 212,162 L 254,140 L 244,166 L 258,180 L 214,184 Z', fill: '#FBBF24' },
    { d: 'M 86,124 C 86,78 144,72 162,110 C 188,116 218,136 218,170 C 218,208 182,228 142,228 C 102,228 86,184 86,124 Z', fill: '#FDE68A' },
    { d: 'M 136,154 C 152,138 196,144 196,174 C 196,196 160,202 136,184 C 128,176 128,162 136,154 Z', fill: '#FCD34D' },
    { d: 'M 124,132 A 8,6 0 1,0 140,132 A 8,6 0 1,0 124,132 Z', fill: '#FDA4AF', opacity: 0.75 },
  ],
  steps: [
    {
      voiceText: 'Önce kuşumuzun tombul gövdesini çizelim.',
      paths: [
        { d: 'M 86,124 C 86,78 144,72 162,110 C 188,116 218,136 218,170 C 218,208 182,228 142,228 C 102,228 86,184 86,124 Z' },
      ],
    },
    {
      voiceText: 'Şimdi minik gagasını ve tepesindeki tüyü ekleyelim.',
      paths: [
        { d: 'M 87,118 L 56,128 L 88,138' },
        { d: 'M 118,82 Q 112,56 128,60 Q 134,50 140,78' },
      ],
    },
    {
      voiceText: 'Gözünü ve tatlı yanağını yapalım.',
      paths: [
        { d: 'M 106,112 A 7,7 0 1,0 120,112 A 7,7 0 1,0 106,112 Z', isFilled: true },
        { d: 'M 124,132 A 8,6 0 1,0 140,132 A 8,6 0 1,0 124,132 Z' },
      ],
    },
    {
      voiceText: 'Yan tarafına yumuşak bir kanat çizelim.',
      paths: [
        { d: 'M 136,154 C 152,138 196,144 196,174 C 196,196 160,202 136,184 C 128,176 128,162 136,154 Z' },
      ],
    },
    {
      voiceText: 'Arkasına neşeli kuyruk tüylerini ekleyelim.',
      paths: [
        { d: 'M 212,162 L 254,140 L 244,166 L 258,180 L 214,184' },
      ],
    },
    {
      voiceText: 'Son olarak iki ince bacağını ve ayaklarını çizelim. Süpersin!',
      paths: [
        { d: 'M 134,226 L 134,256' },
        { d: 'M 120,256 L 134,256 L 146,252' },
        { d: 'M 164,224 L 164,256' },
        { d: 'M 150,256 L 164,256 L 176,252' },
      ],
    },
  ],
};

export default kus;
