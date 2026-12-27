const yengec = {
  id: 'yengec',
  name: 'Yengeç',
  order: 65,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 96,148 Q 74,138 72,116 C 52,108 48,74 70,62 C 66,80 72,92 80,92 C 88,92 94,80 90,62 C 110,74 106,108 84,116 Q 86,132 104,140 Z', fill: '#EF4444' },
    { d: 'M 204,148 Q 226,138 228,116 C 248,108 252,74 230,62 C 234,80 228,92 220,92 C 212,92 206,80 210,62 C 190,74 194,108 216,116 Q 214,132 196,140 Z', fill: '#EF4444' },
    { d: 'M 85,170 A 65,42 0 1,0 215,170 A 65,42 0 1,0 85,170 Z', fill: '#F87171' },
    { d: 'M 108,182 A 42,22 0 1,0 192,182 A 42,22 0 1,0 108,182 Z', fill: '#FECACA', opacity: 0.8 },
    { d: 'M 105,98 A 11,11 0 1,0 127,98 A 11,11 0 1,0 105,98 Z', fill: '#FFFFFF' },
    { d: 'M 173,98 A 11,11 0 1,0 195,98 A 11,11 0 1,0 173,98 Z', fill: '#FFFFFF' }
  ],
  steps: [
    {
      voiceText: 'Yengecin geniş ve yuvarlak gövdesini çizelim!',
      paths: [
        { d: 'M 85,170 A 65,42 0 1,0 215,170 A 65,42 0 1,0 85,170 Z' }
      ]
    },
    {
      voiceText: 'Şimdi yukarı kalkmış iki büyük kıskaç yapalım!',
      paths: [
        { d: 'M 96,148 Q 74,138 72,116 C 52,108 48,74 70,62 C 66,80 72,92 80,92 C 88,92 94,80 90,62 C 110,74 106,108 84,116 Q 86,132 104,140 Z' },
        { d: 'M 204,148 Q 226,138 228,116 C 248,108 252,74 230,62 C 234,80 228,92 220,92 C 212,92 206,80 210,62 C 190,74 194,108 216,116 Q 214,132 196,140 Z' }
      ]
    },
    {
      voiceText: 'Üstteki sapların ucuna iki şirin göz ekleyelim.',
      paths: [
        { d: 'M 122,133 L 118,109' },
        { d: 'M 178,133 L 182,109' },
        { d: 'M 105,98 A 11,11 0 1,0 127,98 A 11,11 0 1,0 105,98 Z' },
        { d: 'M 173,98 A 11,11 0 1,0 195,98 A 11,11 0 1,0 173,98 Z' }
      ]
    },
    {
      voiceText: 'Sol yanına üç küçük bacak çizelim.',
      paths: [
        { d: 'M 88,166 Q 58,158 46,178' },
        { d: 'M 90,180 Q 60,180 48,200' },
        { d: 'M 98,194 Q 72,202 62,222' }
      ]
    },
    {
      voiceText: 'Sağ yanına da üç bacak ekleyelim.',
      paths: [
        { d: 'M 212,166 Q 242,158 254,178' },
        { d: 'M 210,180 Q 240,180 252,200' },
        { d: 'M 202,194 Q 228,202 238,222' }
      ]
    },
    {
      voiceText: 'Göz bebeklerini ve gülümsemesini çizelim, harikasın!',
      paths: [
        { d: 'M 111.5,98 A 4.5,4.5 0 1,0 120.5,98 A 4.5,4.5 0 1,0 111.5,98 Z', isFilled: true },
        { d: 'M 179.5,98 A 4.5,4.5 0 1,0 188.5,98 A 4.5,4.5 0 1,0 179.5,98 Z', isFilled: true },
        { d: 'M 130,174 Q 150,192 170,174' }
      ]
    }
  ]
};

export default yengec;
