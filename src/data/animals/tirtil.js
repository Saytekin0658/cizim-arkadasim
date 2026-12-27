const tirtil = {
  id: 'tirtil',
  name: 'Tırtıl',
  order: 74,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#ECFCCB',
  accentColor: '#65A30D',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 200,158 A 24,24 0 1,0 248,158 A 24,24 0 1,0 200,158 Z', fill: '#A3E635' },
    { d: 'M 164,170 A 26,26 0 1,0 216,170 A 26,26 0 1,0 164,170 Z', fill: '#FACC15' },
    { d: 'M 127,150 A 27,27 0 1,0 181,150 A 27,27 0 1,0 127,150 Z', fill: '#60A5FA' },
    { d: 'M 90,168 A 28,28 0 1,0 146,168 A 28,28 0 1,0 90,168 Z', fill: '#FB923C' },
    { d: 'M 46,146 A 32,32 0 1,0 110,146 A 32,32 0 1,0 46,146 Z', fill: '#84CC16' }
  ],
  steps: [
    {
      voiceText: 'Tırtılın yuvarlak ve sevimli başını çizelim!',
      paths: [
        { d: 'M 46,146 A 32,32 0 1,0 110,146 A 32,32 0 1,0 46,146 Z' }
      ]
    },
    {
      voiceText: 'Başının üstüne iki tatlı anten ekleyelim.',
      paths: [
        { d: 'M 68,116 Q 58,90 48,92' },
        { d: 'M 44,92 A 4,4 0 1,0 52,92 A 4,4 0 1,0 44,92 Z', isFilled: true },
        { d: 'M 86,116 Q 94,88 104,90' },
        { d: 'M 100,90 A 4,4 0 1,0 108,90 A 4,4 0 1,0 100,90 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Gözlerini ve mutlu gülümsemesini yapalım.',
      paths: [
        { d: 'M 62,140 A 4,4 0 1,0 70,140 A 4,4 0 1,0 62,140 Z', isFilled: true },
        { d: 'M 84,140 A 4,4 0 1,0 92,140 A 4,4 0 1,0 84,140 Z', isFilled: true },
        { d: 'M 68,154 Q 78,164 88,154' }
      ]
    },
    {
      voiceText: 'Dalgalı gövdesi için dört yuvarlak halka daha çizelim!',
      paths: [
        { d: 'M 90,168 A 28,28 0 1,0 146,168 A 28,28 0 1,0 90,168 Z' },
        { d: 'M 127,150 A 27,27 0 1,0 181,150 A 27,27 0 1,0 127,150 Z' },
        { d: 'M 164,170 A 26,26 0 1,0 216,170 A 26,26 0 1,0 164,170 Z' },
        { d: 'M 200,158 A 24,24 0 1,0 248,158 A 24,24 0 1,0 200,158 Z' }
      ]
    },
    {
      voiceText: 'Her halkasının altına minik ayaklar ekleyelim, harikasın!',
      paths: [
        { d: 'M 110,194 Q 106,208 112,210' },
        { d: 'M 124,194 Q 124,208 130,208' },
        { d: 'M 146,175 Q 144,189 150,190' },
        { d: 'M 160,175 Q 160,189 166,189' },
        { d: 'M 182,194 Q 180,208 186,209' },
        { d: 'M 196,194 Q 196,208 202,208' },
        { d: 'M 218,180 Q 216,194 222,195' },
        { d: 'M 230,180 Q 232,194 238,193' }
      ]
    }
  ]
};

export default tirtil;
