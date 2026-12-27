const kaktus = {
  id: 'kaktus',
  name: 'Kaktüs',
  order: 33,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#DCFCE7',
  accentColor: '#22C55E',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 128,146 L 104,146 C 92,146 88,138 88,126 L 88,108 A 11,11 0 1,1 110,108 L 110,126 L 128,126 Z', fill: '#4ADE80' },
    { d: 'M 172,134 L 196,134 C 208,134 212,126 212,114 L 212,96 A 11,11 0 1,0 190,96 L 190,114 L 172,114 Z', fill: '#4ADE80' },
    { d: 'M 128,196 L 128,94 A 22,22 0 1,1 172,94 L 172,196 Z', fill: '#86EFAC' },
    { d: 'M 138,74 C 132,52 146,48 150,64 C 154,48 168,52 162,74 Z', fill: '#F472B6' },
    { d: 'M 110,214 L 190,214 L 180,256 L 120,256 Z', fill: '#FDBA74' },
    { d: 'M 102,196 L 198,196 L 194,214 L 106,214 Z', fill: '#FB923C' },
  ],
  steps: [
    {
      voiceText: 'Önce kaktüsümüzün saksısını çizelim.',
      paths: [
        { d: 'M 102,196 L 198,196 L 194,214 L 106,214 Z' },
        { d: 'M 110,214 L 190,214 L 180,256 L 120,256' },
      ],
    },
    {
      voiceText: 'Saksıdan yukarı uzanan kaktüs gövdesini çizelim.',
      paths: [
        { d: 'M 128,196 L 128,94 A 22,22 0 1,1 172,94 L 172,196' },
      ],
    },
    {
      voiceText: 'Sağına ve soluna iki sevimli kol ekleyelim.',
      paths: [
        { d: 'M 128,146 L 104,146 C 92,146 88,138 88,126 L 88,108 A 11,11 0 1,1 110,108 L 110,126 L 128,126' },
        { d: 'M 172,134 L 196,134 C 208,134 212,126 212,114 L 212,96 A 11,11 0 1,0 190,96 L 190,114 L 172,114' },
      ],
    },
    {
      voiceText: 'Tepesine tatlı bir pembe çiçek konduralım.',
      paths: [
        { d: 'M 138,74 C 132,52 146,48 150,64 C 154,48 168,52 162,74' },
      ],
    },
    {
      voiceText: 'Minik dikenlerini de çizelim.',
      paths: [
        { d: 'M 128,106 L 120,102' },
        { d: 'M 172,106 L 180,102' },
        { d: 'M 128,170 L 120,168' },
        { d: 'M 172,170 L 180,168' },
      ],
    },
    {
      voiceText: 'Gülen yüzüyle kaktüsümüz çok tatlı oldu, harikasın!',
      paths: [
        { d: 'M 137,114 A 3,3 0 1,0 143,114 A 3,3 0 1,0 137,114 Z', isFilled: true },
        { d: 'M 157,114 A 3,3 0 1,0 163,114 A 3,3 0 1,0 157,114 Z', isFilled: true },
        { d: 'M 143,124 Q 150,132 157,124' },
      ],
    },
  ],
};

export default kaktus;
