const bulut = {
  id: 'bulut',
  name: 'Yağmur Bulutu',
  order: 84,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#0EA5E9',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 82,172 C 52,172 48,132 76,118 C 72,88 106,72 132,86 C 146,60 192,62 204,92 C 236,88 254,120 236,144 C 248,162 232,172 214,172 Z', fill: '#BAE6FD' },
    { d: 'M 105,140 A 7,4.5 0 1,0 119,140 A 7,4.5 0 1,0 105,140 Z', fill: '#FBCFE8' },
    { d: 'M 181,140 A 7,4.5 0 1,0 195,140 A 7,4.5 0 1,0 181,140 Z', fill: '#FBCFE8' },
    { d: 'M 95,192 C 103,204 103,214 95,214 C 87,214 87,204 95,192 Z', fill: '#38BDF8' },
    { d: 'M 150,194 C 158,206 158,216 150,216 C 142,216 142,206 150,194 Z', fill: '#38BDF8' },
    { d: 'M 205,192 C 213,204 213,214 205,214 C 197,214 197,204 205,192 Z', fill: '#38BDF8' },
    { d: 'M 122,226 C 130,238 130,248 122,248 C 114,248 114,238 122,226 Z', fill: '#7DD3FC' },
    { d: 'M 178,226 C 186,238 186,248 178,248 C 170,248 170,238 178,226 Z', fill: '#7DD3FC' }
  ],
  steps: [
    {
      voiceText: 'Pamuk gibi yumuşacık, pofuduk bir bulut çizelim.',
      paths: [
        { d: 'M 82,172 C 52,172 48,132 76,118 C 72,88 106,72 132,86 C 146,60 192,62 204,92 C 236,88 254,120 236,144 C 248,162 232,172 214,172 Z' }
      ]
    },
    {
      voiceText: 'Bulutumuza iki tane minik sevimli göz yapalım.',
      paths: [
        { d: 'M 122.5,128 A 5.5,5.5 0 1,0 133.5,128 A 5.5,5.5 0 1,0 122.5,128 Z', isFilled: true },
        { d: 'M 166.5,128 A 5.5,5.5 0 1,0 177.5,128 A 5.5,5.5 0 1,0 166.5,128 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Şimdi de kocaman, sıcacık bir gülümseme çizelim.',
      paths: [
        { d: 'M 140,140 Q 150,152 160,140' }
      ]
    },
    {
      voiceText: 'Bulutun altına üç tane sevimli yağmur damlası çizelim.',
      paths: [
        { d: 'M 95,192 C 103,204 103,214 95,214 C 87,214 87,204 95,192 Z' },
        { d: 'M 150,194 C 158,206 158,216 150,216 C 142,216 142,206 150,194 Z' },
        { d: 'M 205,192 C 213,204 213,214 205,214 C 197,214 197,204 205,192 Z' }
      ]
    },
    {
      voiceText: 'İki damla daha ekleyelim, çok güzel oldu!',
      paths: [
        { d: 'M 122,226 C 130,238 130,248 122,248 C 114,248 114,238 122,226 Z' },
        { d: 'M 178,226 C 186,238 186,248 178,248 C 170,248 170,238 178,226 Z' }
      ]
    }
  ]
};

export default bulut;
