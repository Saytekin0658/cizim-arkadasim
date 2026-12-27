const itfaiye = {
  id: 'itfaiye',
  name: 'İtfaiye Aracı',
  order: 99,
  category: 'arac',
  difficulty: 2,
  cardBg: '#FEE2E2',
  accentColor: '#DC2626',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 78,116 L 80,100 Q 82,94 88,94 Q 94,94 96,100 L 98,116 Z',
      fill: '#60A5FA'
    },
    {
      d: 'M 46,194 L 46,154 L 62,122 Q 66,116 74,116 L 246,116 Q 252,116 252,122 L 252,194 Z',
      fill: '#EF4444'
    },
    {
      d: 'M 58,152 L 68,126 L 106,126 L 106,152 Z',
      fill: '#BAE6FD'
    },
    {
      d: 'M 122,140 L 236,140 L 236,174 L 122,174 Z',
      fill: '#FEE2E2'
    },
    {
      d: 'M 62,196 A 26,26 0 1,0 114,196 A 26,26 0 1,0 62,196 Z',
      fill: '#334155'
    },
    {
      d: 'M 75,196 A 13,13 0 1,0 101,196 A 13,13 0 1,0 75,196 Z',
      fill: '#CBD5E1'
    },
    {
      d: 'M 182,196 A 26,26 0 1,0 234,196 A 26,26 0 1,0 182,196 Z',
      fill: '#334155'
    },
    {
      d: 'M 195,196 A 13,13 0 1,0 221,196 A 13,13 0 1,0 195,196 Z',
      fill: '#CBD5E1'
    }
  ],
  steps: [
    {
      voiceText: 'Önce kırmızı itfaiye aracının gövdesini çizelim!',
      paths: [
        {
          d: 'M 46,194 L 46,154 L 62,122 Q 66,116 74,116 L 246,116 Q 252,116 252,122 L 252,194 Z'
        }
      ]
    },
    {
      voiceText: 'Altına iki büyük tekerlek çizelim!',
      paths: [
        { d: 'M 62,196 A 26,26 0 1,0 114,196 A 26,26 0 1,0 62,196 Z' },
        { d: 'M 75,196 A 13,13 0 1,0 101,196 A 13,13 0 1,0 75,196 Z' },
        { d: 'M 83,196 A 5,5 0 1,0 93,196 A 5,5 0 1,0 83,196 Z', isFilled: true },
        { d: 'M 182,196 A 26,26 0 1,0 234,196 A 26,26 0 1,0 182,196 Z' },
        { d: 'M 195,196 A 13,13 0 1,0 221,196 A 13,13 0 1,0 195,196 Z' },
        { d: 'M 203,196 A 5,5 0 1,0 213,196 A 5,5 0 1,0 203,196 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Sürücü camını ve yan kapısını ekleyelim!',
      paths: [
        { d: 'M 58,152 L 68,126 L 106,126 L 106,152 Z' },
        { d: 'M 122,140 L 236,140 L 236,174 L 122,174 Z' }
      ]
    },
    {
      voiceText: 'Tepesine yanıp sönen siren lambasını yapalım!',
      paths: [
        { d: 'M 78,116 L 80,100 Q 82,94 88,94 Q 94,94 96,100 L 98,116 Z' },
        { d: 'M 88,88 L 88,80' },
        { d: 'M 76,92 L 70,84' },
        { d: 'M 100,92 L 106,84' }
      ]
    },
    {
      voiceText: 'Üstüne uzanan uzun merdivenin kenarlarını çizelim!',
      paths: [
        { d: 'M 134,116 L 134,108' },
        { d: 'M 218,116 L 218,90' },
        { d: 'M 116,112 L 246,84' },
        { d: 'M 114,98 L 244,70' }
      ]
    },
    {
      voiceText: 'Merdivenin basamaklarını da ekleyelim, harika oldu!',
      paths: [
        { d: 'M 126,95 L 128,109' },
        { d: 'M 152,90 L 154,104' },
        { d: 'M 178,84 L 180,98' },
        { d: 'M 204,79 L 206,93' },
        { d: 'M 230,73 L 232,87' }
      ]
    }
  ]
};

export default itfaiye;
