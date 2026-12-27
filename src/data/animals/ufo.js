const ufo = {
  id: 'ufo',
  name: 'Uçan Daire',
  order: 100,
  category: 'arac',
  difficulty: 1,
  cardBg: '#EDE9FE',
  accentColor: '#7C3AED',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 116,168 L 184,168 L 214,242 L 86,242 Z',
      fill: '#FEF08A',
      opacity: 0.65
    },
    {
      d: 'M 96,128 C 96,84 120,68 150,68 C 180,68 204,84 204,128 Q 150,136 96,128 Z',
      fill: '#E0F2FE',
      opacity: 0.85
    },
    {
      d: 'M 134,128 C 134,104 140,94 150,94 C 160,94 166,104 166,128 Z',
      fill: '#86EFAC'
    },
    {
      d: 'M 52,142 A 98,28 0 1,0 248,142 A 98,28 0 1,0 52,142 Z',
      fill: '#A78BFA'
    },
    {
      d: 'M 88,146 A 8,8 0 1,0 104,146 A 8,8 0 1,0 88,146 Z',
      fill: '#FDE047'
    },
    {
      d: 'M 142,150 A 8,8 0 1,0 158,150 A 8,8 0 1,0 142,150 Z',
      fill: '#FDE047'
    },
    {
      d: 'M 196,146 A 8,8 0 1,0 212,146 A 8,8 0 1,0 196,146 Z',
      fill: '#FDE047'
    }
  ],
  steps: [
    {
      voiceText: 'Önce uzay gemisinin geniş tabağını çizelim!',
      paths: [
        { d: 'M 52,142 A 98,28 0 1,0 248,142 A 98,28 0 1,0 52,142 Z' }
      ]
    },
    {
      voiceText: 'Üstüne camdan kubbesini ekleyelim!',
      paths: [
        { d: 'M 96,128 C 96,84 120,68 150,68 C 180,68 204,84 204,128 Q 150,136 96,128 Z' }
      ]
    },
    {
      voiceText: 'İçine sevimli bir uzaylı çizelim!',
      paths: [
        { d: 'M 134,128 C 134,104 140,94 150,94 C 160,94 166,104 166,128 Z' },
        { d: 'M 150,94 L 150,82' },
        { d: 'M 146,79 A 4,4 0 1,0 154,79 A 4,4 0 1,0 146,79 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Uzaylının gözlerini ve gülümsemesini yapalım!',
      paths: [
        { d: 'M 140,110 A 3,3 0 1,0 146,110 A 3,3 0 1,0 140,110 Z', isFilled: true },
        { d: 'M 154,110 A 3,3 0 1,0 160,110 A 3,3 0 1,0 154,110 Z', isFilled: true },
        { d: 'M 145,118 Q 150,122 155,118' }
      ]
    },
    {
      voiceText: 'Gemiye üç parlak ışık ekleyelim!',
      paths: [
        { d: 'M 88,146 A 8,8 0 1,0 104,146 A 8,8 0 1,0 88,146 Z' },
        { d: 'M 142,150 A 8,8 0 1,0 158,150 A 8,8 0 1,0 142,150 Z' },
        { d: 'M 196,146 A 8,8 0 1,0 212,146 A 8,8 0 1,0 196,146 Z' }
      ]
    },
    {
      voiceText: 'Altına ışın hüzmesini çizelim, uçmaya hazır! Harikasın!',
      paths: [
        { d: 'M 116,168 L 184,168 L 214,242 L 86,242 Z' }
      ]
    }
  ]
};

export default ufo;
