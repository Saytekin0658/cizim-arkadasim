const zurafa = {
  id: 'zurafa',
  name: 'Zürafa',
  order: 19,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#D97706',
  viewBox: '0 0 300 300',
  fills: [
    // Kulak
    { d: 'M 124,68 C 138,60 144,72 132,78 Z', fill: '#FBBF24' },
    // Boyun
    { d: 'M 122,162 L 106,82 L 126,80 L 145,155 Z', fill: '#FDE047' },
    // Gövde
    { d: 'M 117,182 A 48,30 0 1,0 213,182 A 48,30 0 1,0 117,182 Z', fill: '#FDE047' },
    // Kafa
    { d: 'M 82,74 A 22,16 0 1,0 126,74 A 22,16 0 1,0 82,74 Z', fill: '#FDE047' }
  ],
  steps: [
    {
      voiceText: 'Zürafanın gövdesini çizelim.',
      paths: [
        { d: 'M 117,182 A 48,30 0 1,0 213,182 A 48,30 0 1,0 117,182 Z' }
      ]
    },
    {
      voiceText: 'Yukarıya uzun boynunu ve kafasını ekleyelim.',
      paths: [
        { d: 'M 122,162 L 106,82' },
        { d: 'M 126,80 L 145,155' },
        { d: 'M 82,74 A 22,16 0 1,0 126,74 A 22,16 0 1,0 82,74 Z' }
      ]
    },
    {
      voiceText: 'Tepesine iki minik boynuz ve kulak yapalım.',
      paths: [
        { d: 'M 105,58 L 105,47' },
        { d: 'M 101,44 A 4,4 0 1,0 109,44 A 4,4 0 1,0 101,44 Z', isFilled: true },
        { d: 'M 118,60 L 122,49' },
        { d: 'M 119,46 A 4,4 0 1,0 127,46 A 4,4 0 1,0 119,46 Z', isFilled: true },
        { d: 'M 124,68 C 138,60 144,72 132,78' }
      ]
    },
    {
      voiceText: 'Altına dört uzun bacak çizelim.',
      paths: [
        { d: 'M 126,200 L 126,252' },
        { d: 'M 142,208 L 142,252' },
        { d: 'M 186,208 L 186,252' },
        { d: 'M 202,200 L 202,252' }
      ]
    },
    {
      voiceText: 'Arkasına kuyruğunu ekleyelim.',
      paths: [
        { d: 'M 212,175 Q 232,180 230,205' }
      ]
    },
    {
      voiceText: 'Gözünü ve tatlı gülümsemesini çizelim.',
      paths: [
        { d: 'M 92,71 A 4,4 0 1,0 100,71 A 4,4 0 1,0 92,71 Z', isFilled: true },
        { d: 'M 84,80 Q 92,86 100,80' }
      ]
    },
    {
      voiceText: 'Gövdesine beneklerini konduralım, harikasın!',
      paths: [
        { d: 'M 116,120 A 5,5 0 1,0 126,120 A 5,5 0 1,0 116,120 Z', isFilled: true },
        { d: 'M 122,142 A 4.5,4.5 0 1,0 131,142 A 4.5,4.5 0 1,0 122,142 Z', isFilled: true },
        { d: 'M 148,176 A 7,7 0 1,0 162,176 A 7,7 0 1,0 148,176 Z', isFilled: true },
        { d: 'M 176,184 A 6,6 0 1,0 188,184 A 6,6 0 1,0 176,184 Z', isFilled: true },
        { d: 'M 164,195 A 5,5 0 1,0 174,195 A 5,5 0 1,0 164,195 Z', isFilled: true }
      ]
    }
  ]
};

export default zurafa;
