const cancicegi = {
  id: 'cancicegi',
  name: 'Çan Çiçeği',
  order: 82,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#F3E8FF',
  accentColor: '#9333EA',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 92,255 C 65,225 55,180 70,152 C 86,182 94,220 92,255 Z', fill: '#86EFAC' },
    { d: 'M 92,255 C 115,232 138,205 148,182 C 122,195 102,222 92,255 Z', fill: '#4ADE80' },
    { d: 'M 140,112 C 128,125 122,155 114,172 Q 132,162 150,174 Q 168,162 186,172 C 178,155 172,125 160,112 Z', fill: '#D8B4FE' },
    { d: 'M 140,112 Q 150,98 160,112 Q 150,116 140,112 Z', fill: '#86EFAC' },
    { d: 'M 216,108 C 206,118 202,142 195,156 Q 210,148 224,158 Q 238,148 253,156 C 246,142 242,118 232,108 Z', fill: '#C084FC' },
    { d: 'M 216,108 Q 224,96 232,108 Q 224,112 216,108 Z', fill: '#86EFAC' },
    { d: 'M 146.5,186 A 3.5,3.5 0 1,0 153.5,186 A 3.5,3.5 0 1,0 146.5,186 Z', fill: '#FACC15' },
    { d: 'M 221,168 A 3,3 0 1,0 227,168 A 3,3 0 1,0 221,168 Z', fill: '#FACC15' }
  ],
  steps: [
    {
      voiceText: 'Sağa doğru zarifçe kıvrılan ince yeşil gövdeyi çizelim.',
      paths: [
        { d: 'M 92,255 C 88,165 110,68 175,68 C 202,68 218,82 224,102' },
        { d: 'M 162,70 C 154,82 150,94 150,105' }
      ]
    },
    {
      voiceText: 'Gövdenin alt kısmına iki uzun yeşil yaprak ekleyelim.',
      paths: [
        { d: 'M 92,255 C 65,225 55,180 70,152 C 86,182 94,220 92,255 Z' },
        { d: 'M 92,255 C 115,232 138,205 148,182 C 122,195 102,222 92,255 Z' }
      ]
    },
    {
      voiceText: 'Soldaki dalın ucuna büyük bir lila çan çiçeği çizelim.',
      paths: [
        { d: 'M 140,112 Q 150,98 160,112 Q 150,116 140,112 Z' },
        { d: 'M 140,112 C 128,125 122,155 114,172 Q 132,162 150,174 Q 168,162 186,172 C 178,155 172,125 160,112 Z' }
      ]
    },
    {
      voiceText: 'Sağdaki uca da daha küçük bir çan çiçeği çizelim.',
      paths: [
        { d: 'M 216,108 Q 224,96 232,108 Q 224,112 216,108 Z' },
        { d: 'M 216,108 C 206,118 202,142 195,156 Q 210,148 224,158 Q 238,148 253,156 C 246,142 242,118 232,108 Z' }
      ]
    },
    {
      voiceText: 'Çanların içinden sarkan sarı tohumları ekleyelim.',
      paths: [
        { d: 'M 150,174 L 150,183' },
        { d: 'M 146.5,186 A 3.5,3.5 0 1,0 153.5,186 A 3.5,3.5 0 1,0 146.5,186 Z', isFilled: true },
        { d: 'M 224,158 L 224,165' },
        { d: 'M 221,168 A 3,3 0 1,0 227,168 A 3,3 0 1,0 221,168 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Çanların üzerine ince çizgiler ekleyelim, çok zarif oldu!',
      paths: [
        { d: 'M 144,124 Q 138,144 134,160' },
        { d: 'M 156,124 Q 162,144 166,160' },
        { d: 'M 220,120 Q 216,134 212,146' }
      ]
    }
  ]
};

export default cancicegi;
