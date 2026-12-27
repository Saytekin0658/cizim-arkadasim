const nilufer = {
  id: 'nilufer',
  name: 'Nilüfer',
  order: 81,
  category: 'cicek',
  difficulty: 2,
  cardBg: '#FCE7F3',
  accentColor: '#DB2777',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 238,192 C 228,172 192,165 150,165 C 95,165 55,180 55,200 C 55,220 95,235 150,235 C 195,235 228,225 238,210 L 195,202 Z', fill: '#86EFAC' },
    { d: 'M 76,120 C 102,126 128,150 134,182 C 100,182 74,155 76,120 Z', fill: '#F9A8D4' },
    { d: 'M 224,120 C 226,155 200,182 166,182 C 172,150 198,126 224,120 Z', fill: '#F9A8D4' },
    { d: 'M 110,85 C 132,102 146,142 142,180 C 115,165 100,122 110,85 Z', fill: '#F472B6' },
    { d: 'M 190,85 C 200,122 185,165 158,180 C 154,142 168,102 190,85 Z', fill: '#F472B6' },
    { d: 'M 150,65 C 172,95 174,148 150,180 C 126,148 128,95 150,65 Z', fill: '#FBCFE8' }
  ],
  steps: [
    {
      voiceText: 'Önce büyük ve yuvarlak yeşil nilüfer yaprağını çizelim.',
      paths: [
        { d: 'M 238,192 C 228,172 192,165 150,165 C 95,165 55,180 55,200 C 55,220 95,235 150,235 C 195,235 228,225 238,210 L 195,202 Z' }
      ]
    },
    {
      voiceText: 'Şimdi tam ortadaki sivri pembe taç yaprağı çizelim.',
      paths: [
        { d: 'M 150,65 C 172,95 174,148 150,180 C 126,148 128,95 150,65 Z' }
      ]
    },
    {
      voiceText: 'Sağına ve soluna iki güzel pembe yaprak daha ekleyelim.',
      paths: [
        { d: 'M 110,85 C 132,102 146,142 142,180 C 115,165 100,122 110,85 Z' },
        { d: 'M 190,85 C 200,122 185,165 158,180 C 154,142 168,102 190,85 Z' }
      ]
    },
    {
      voiceText: 'Dış tarafa açılan iki geniş yaprakla çiçeği büyütelim.',
      paths: [
        { d: 'M 76,120 C 102,126 128,150 134,182 C 100,182 74,155 76,120 Z' },
        { d: 'M 224,120 C 226,155 200,182 166,182 C 172,150 198,126 224,120 Z' }
      ]
    },
    {
      voiceText: 'Yeşil yaprağın üzerine incecik damar çizgileri yapalım.',
      paths: [
        { d: 'M 135,196 L 82,196' },
        { d: 'M 145,204 L 112,224' },
        { d: 'M 162,204 L 195,222' }
      ]
    },
    {
      voiceText: 'Altına da tatlı su dalgaları çizelim, harika bir nilüfer oldu!',
      paths: [
        { d: 'M 75,244 Q 112,252 150,244 Q 188,236 225,244' },
        { d: 'M 105,254 Q 150,260 195,254' }
      ]
    }
  ]
};

export default nilufer;
