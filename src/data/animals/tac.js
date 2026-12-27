const tac = {
  id: 'tac',
  name: 'Taç',
  order: 47,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 65,195 L 55,105 L 105,148 L 150,82 L 195,148 L 245,105 L 235,195 Z', fill: '#FDE047' },
    { d: 'M 65,195 L 235,195 L 235,222 L 65,222 Z', fill: '#FBBF24' },
    { d: 'M 47,97 A 8,8 0 1,0 63,97 A 8,8 0 1,0 47,97 Z', fill: '#F472B6' },
    { d: 'M 140,72 A 10,10 0 1,0 160,72 A 10,10 0 1,0 140,72 Z', fill: '#38BDF8' },
    { d: 'M 237,97 A 8,8 0 1,0 253,97 A 8,8 0 1,0 237,97 Z', fill: '#F472B6' },
    { d: 'M 150,142 L 166,162 L 150,182 L 134,162 Z', fill: '#FB7185' },
    { d: 'M 94,208.5 A 6,6 0 1,0 106,208.5 A 6,6 0 1,0 94,208.5 Z', fill: '#A78BFA' },
    { d: 'M 144,208.5 A 6,6 0 1,0 156,208.5 A 6,6 0 1,0 144,208.5 Z', fill: '#34D399' },
    { d: 'M 194,208.5 A 6,6 0 1,0 206,208.5 A 6,6 0 1,0 194,208.5 Z', fill: '#A78BFA' }
  ],
  steps: [
    {
      voiceText: 'Önce tacımızın altındaki düz bandı çizelim.',
      paths: [
        { d: 'M 65,195 L 235,195 L 235,222 L 65,222 Z' }
      ]
    },
    {
      voiceText: 'Üstüne üç tane sivri taç ucu yapalım.',
      paths: [
        { d: 'M 65,195 L 55,105 L 105,148 L 150,82 L 195,148 L 245,105 L 235,195' }
      ]
    },
    {
      voiceText: 'Sivri uçların tepesine yuvarlak inciler konduralım.',
      paths: [
        { d: 'M 47,97 A 8,8 0 1,0 63,97 A 8,8 0 1,0 47,97 Z' },
        { d: 'M 140,72 A 10,10 0 1,0 160,72 A 10,10 0 1,0 140,72 Z' },
        { d: 'M 237,97 A 8,8 0 1,0 253,97 A 8,8 0 1,0 237,97 Z' }
      ]
    },
    {
      voiceText: 'Tacın ortasına parıldayan büyük bir elmas çizelim.',
      paths: [
        { d: 'M 150,142 L 166,162 L 150,182 L 134,162 Z' }
      ]
    },
    {
      voiceText: 'Alt bandı da minik taşlarla süsledik, harikasın!',
      paths: [
        { d: 'M 94,208.5 A 6,6 0 1,0 106,208.5 A 6,6 0 1,0 94,208.5 Z' },
        { d: 'M 144,208.5 A 6,6 0 1,0 156,208.5 A 6,6 0 1,0 144,208.5 Z' },
        { d: 'M 194,208.5 A 6,6 0 1,0 206,208.5 A 6,6 0 1,0 194,208.5 Z' }
      ]
    }
  ]
};

export default tac;
