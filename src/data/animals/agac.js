const agac = {
  id: 'agac',
  name: 'Ağaç',
  order: 35,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#D1FAE5',
  accentColor: '#10B981',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 132,162 L 130,224 C 128,240 118,248 112,254 L 188,254 C 182,248 172,240 170,224 L 168,162 Z', fill: '#B45309' },
    { d: 'M 106,166 C 68,166 58,128 84,106 C 78,74 110,50 144,62 C 166,44 206,54 212,88 C 240,102 238,146 208,162 C 194,174 166,170 150,166 C 134,170 118,172 106,166 Z', fill: '#4ADE80' },
    { d: 'M 144,198 A 6,8 0 1,0 156,198 A 6,8 0 1,0 144,198 Z', fill: '#78350F' },
    { d: 'M 102,108 A 8,8 0 1,0 118,108 A 8,8 0 1,0 102,108 Z', fill: '#F87171' },
    { d: 'M 154,92 A 8,8 0 1,0 170,92 A 8,8 0 1,0 154,92 Z', fill: '#F87171' },
    { d: 'M 176,132 A 8,8 0 1,0 192,132 A 8,8 0 1,0 176,132 Z', fill: '#F87171' },
  ],
  steps: [
    {
      voiceText: 'Önce ağacımızın kabarık yeşil yapraklarını çizelim.',
      paths: [
        { d: 'M 106,166 C 68,166 58,128 84,106 C 78,74 110,50 144,62 C 166,44 206,54 212,88 C 240,102 238,146 208,162 C 194,174 166,170 150,166 C 134,170 118,172 106,166 Z' },
      ],
    },
    {
      voiceText: 'Şimdi aşağıya doğru sağlam gövdesini çizelim.',
      paths: [
        { d: 'M 132,166 L 130,224 C 128,240 118,248 112,254 L 188,254 C 182,248 172,240 170,224 L 168,166' },
      ],
    },
    {
      voiceText: 'Gövdesine minik bir sincap oyuğu ekleyelim.',
      paths: [
        { d: 'M 144,198 A 6,8 0 1,0 156,198 A 6,8 0 1,0 144,198 Z' },
      ],
    },
    {
      voiceText: 'Dalların arasına üç kırmızı elma çizelim.',
      paths: [
        { d: 'M 102,108 A 8,8 0 1,0 118,108 A 8,8 0 1,0 102,108 Z' },
        { d: 'M 154,92 A 8,8 0 1,0 170,92 A 8,8 0 1,0 154,92 Z' },
        { d: 'M 176,132 A 8,8 0 1,0 192,132 A 8,8 0 1,0 176,132 Z' },
      ],
    },
    {
      voiceText: 'Altına çimen çizgisi ekleyelim, çok güzel oldu!',
      paths: [
        { d: 'M 86,254 L 214,254' },
      ],
    },
  ],
};

export default agac;
