const camagaci = {
  id: 'camagaci',
  name: 'Çam Ağacı',
  order: 83,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#DCFCE7',
  accentColor: '#16A34A',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 134,222 L 166,222 L 166,256 L 134,256 Z', fill: '#B45309' },
    { d: 'M 150,162 L 236,222 Q 150,234 64,222 Z', fill: '#22C55E' },
    { d: 'M 150,115 L 214,174 Q 150,184 86,174 Z', fill: '#4ADE80' },
    { d: 'M 150,72 L 190,126 Q 150,134 110,126 Z', fill: '#86EFAC' },
    { d: 'M 150,44 L 155,55 L 167,56 L 158,64 L 161,76 L 150,70 L 139,76 L 142,64 L 133,56 L 145,55 Z', fill: '#FACC15' },
    { d: 'M 143,108 A 7,7 0 1,0 157,108 A 7,7 0 1,0 143,108 Z', fill: '#F87171' },
    { d: 'M 117,155 A 7,7 0 1,0 131,155 A 7,7 0 1,0 117,155 Z', fill: '#60A5FA' },
    { d: 'M 169,158 A 7,7 0 1,0 183,158 A 7,7 0 1,0 169,158 Z', fill: '#FBBF24' },
    { d: 'M 99,204 A 7,7 0 1,0 113,204 A 7,7 0 1,0 99,204 Z', fill: '#F472B6' },
    { d: 'M 155,206 A 7,7 0 1,0 169,206 A 7,7 0 1,0 155,206 Z', fill: '#FB923C' },
    { d: 'M 191,205 A 7,7 0 1,0 205,205 A 7,7 0 1,0 191,205 Z', fill: '#C084FC' }
  ],
  steps: [
    {
      voiceText: 'Önce çam ağacının en üstteki yeşil üçgenini çizelim.',
      paths: [
        { d: 'M 150,72 L 190,126 Q 150,134 110,126 Z' }
      ]
    },
    {
      voiceText: 'Şimdi altına ortadaki geniş yeşil katı ekleyelim.',
      paths: [
        { d: 'M 122,127 L 86,174 Q 150,184 214,174 L 178,127' }
      ]
    },
    {
      voiceText: 'En alta da en büyük yeşil katı çizelim.',
      paths: [
        { d: 'M 104,175 L 64,222 Q 150,234 236,222 L 196,175' }
      ]
    },
    {
      voiceText: 'Ağacımızı taşıyan kahverengi gövdeyi altına çizelim.',
      paths: [
        { d: 'M 134,226 L 134,256 L 166,256 L 166,226' }
      ]
    },
    {
      voiceText: 'Tepesine parıl parıl parlayan sarı bir yıldız koyalım.',
      paths: [
        { d: 'M 150,44 L 155,55 L 167,56 L 158,64 L 161,76 L 150,70 L 139,76 L 142,64 L 133,56 L 145,55 Z' }
      ]
    },
    {
      voiceText: 'Yuvarlak süs toplarıyla ağacımızı donatalım, harikasın!',
      paths: [
        { d: 'M 143,108 A 7,7 0 1,0 157,108 A 7,7 0 1,0 143,108 Z' },
        { d: 'M 117,155 A 7,7 0 1,0 131,155 A 7,7 0 1,0 117,155 Z' },
        { d: 'M 169,158 A 7,7 0 1,0 183,158 A 7,7 0 1,0 169,158 Z' },
        { d: 'M 99,204 A 7,7 0 1,0 113,204 A 7,7 0 1,0 99,204 Z' },
        { d: 'M 155,206 A 7,7 0 1,0 169,206 A 7,7 0 1,0 155,206 Z' },
        { d: 'M 191,205 A 7,7 0 1,0 205,205 A 7,7 0 1,0 191,205 Z' }
      ]
    }
  ]
};

export default camagaci;
