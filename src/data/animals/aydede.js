const aydede = {
  id: 'aydede',
  name: 'Ay ve Yıldızlar',
  order: 85,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#FEF9C3',
  accentColor: '#EAB308',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 172,62 C 88,62 56,112 56,150 C 56,188 88,238 172,238 C 122,216 112,182 112,150 C 112,118 122,84 172,62 Z', fill: '#FDE047' },
    { d: 'M 75,152 A 6,4 0 1,0 87,152 A 6,4 0 1,0 75,152 Z', fill: '#FDBA74', opacity: 0.6 },
    { d: 'M 216,90 L 223,108 L 243,109 L 227,122 L 232,141 L 216,130 L 200,141 L 205,122 L 189,109 L 209,108 Z', fill: '#FACC15' },
    { d: 'M 192,183 L 196,193 L 206,193 L 198,200 L 201,210 L 192,204 L 183,210 L 186,200 L 178,193 L 188,193 Z', fill: '#FEF08A' },
    { d: 'M 236,166 L 239,174 L 247,174 L 241,179 L 243,188 L 236,183 L 229,188 L 231,179 L 225,174 L 233,174 Z', fill: '#FEF08A' }
  ],
  steps: [
    {
      voiceText: 'Önce gökyüzünde parlayan büyük bir hilal ay çizelim.',
      paths: [
        { d: 'M 172,62 C 88,62 56,112 56,150 C 56,188 88,238 172,238 C 122,216 112,182 112,150 C 112,118 122,84 172,62 Z' }
      ]
    },
    {
      voiceText: 'Aydede’ye sevimli bir göz ve tatlı bir gülümseme yapalım.',
      paths: [
        { d: 'M 87,134 A 5,5 0 1,0 97,134 A 5,5 0 1,0 87,134 Z', isFilled: true },
        { d: 'M 84,154 Q 96,166 104,154' }
      ]
    },
    {
      voiceText: 'Yanına parıl parıl parlayan büyük bir yıldız çizelim.',
      paths: [
        { d: 'M 216,90 L 223,108 L 243,109 L 227,122 L 232,141 L 216,130 L 200,141 L 205,122 L 189,109 L 209,108 Z' }
      ]
    },
    {
      voiceText: 'Altına da iki tane küçük yıldız ekleyelim.',
      paths: [
        { d: 'M 192,183 L 196,193 L 206,193 L 198,200 L 201,210 L 192,204 L 183,210 L 186,200 L 178,193 L 188,193 Z' },
        { d: 'M 236,166 L 239,174 L 247,174 L 241,179 L 243,188 L 236,183 L 229,188 L 231,179 L 225,174 L 233,174 Z' }
      ]
    },
    {
      voiceText: 'Minik parıltılarla geceyi süsleyelim, harikasın!',
      paths: [
        { d: 'M 183,68 A 2.5,2.5 0 1,0 188,68 A 2.5,2.5 0 1,0 183,68 Z', isFilled: true },
        { d: 'M 155,152 A 2.5,2.5 0 1,0 160,152 A 2.5,2.5 0 1,0 155,152 Z', isFilled: true },
        { d: 'M 216,225 A 2.5,2.5 0 1,0 221,225 A 2.5,2.5 0 1,0 216,225 Z', isFilled: true }
      ]
    }
  ]
};

export default aydede;
