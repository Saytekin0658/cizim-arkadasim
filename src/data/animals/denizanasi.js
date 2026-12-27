const denizanasi = {
  id: 'denizanasi',
  name: 'Denizanası',
  order: 69,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FCE7F3',
  accentColor: '#EC4899',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 76,134 C 76,68 114,52 150,52 C 186,52 224,68 224,134 Q 206,148 188,136 Q 169,148 150,136 Q 131,148 112,136 Q 94,148 76,134 Z', fill: '#F9A8D4' },
    { d: 'M 96,86 A 8,8 0 1,0 112,86 A 8,8 0 1,0 96,86 Z', fill: '#F472B6', opacity: 0.7 },
    { d: 'M 185,82 A 7,7 0 1,0 199,82 A 7,7 0 1,0 185,82 Z', fill: '#F472B6', opacity: 0.7 },
    { d: 'M 146,72 A 6,6 0 1,0 158,72 A 6,6 0 1,0 146,72 Z', fill: '#F472B6', opacity: 0.7 },
    { d: 'M 49,98 A 7,7 0 1,0 63,98 A 7,7 0 1,0 49,98 Z', fill: '#BAE6FD', opacity: 0.8 },
    { d: 'M 237,108 A 7,7 0 1,0 251,108 A 7,7 0 1,0 237,108 Z', fill: '#BAE6FD', opacity: 0.8 }
  ],
  steps: [
    {
      voiceText: 'Denizanasının kubbe gibi şapkasını çizelim!',
      paths: [
        { d: 'M 76,134 C 76,68 114,52 150,52 C 186,52 224,68 224,134 Q 206,148 188,136 Q 169,148 150,136 Q 131,148 112,136 Q 94,148 76,134 Z' }
      ]
    },
    {
      voiceText: 'Şapkasına tatlı bir yüz çizelim.',
      paths: [
        { d: 'M 123,102 A 5,5 0 1,0 133,102 A 5,5 0 1,0 123,102 Z', isFilled: true },
        { d: 'M 167,102 A 5,5 0 1,0 177,102 A 5,5 0 1,0 167,102 Z', isFilled: true },
        { d: 'M 140,114 Q 150,124 160,114' }
      ]
    },
    {
      voiceText: 'Üstüne sevimli benekler ekleyelim.',
      paths: [
        { d: 'M 96,86 A 8,8 0 1,0 112,86 A 8,8 0 1,0 96,86 Z' },
        { d: 'M 185,82 A 7,7 0 1,0 199,82 A 7,7 0 1,0 185,82 Z' },
        { d: 'M 146,72 A 6,6 0 1,0 158,72 A 6,6 0 1,0 146,72 Z' }
      ]
    },
    {
      voiceText: 'Altına üç tane kıvrımlı kol çizelim!',
      paths: [
        { d: 'M 94,140 Q 82,172 96,198 Q 108,220 92,242' },
        { d: 'M 150,138 Q 138,170 152,200 Q 164,226 150,250' },
        { d: 'M 206,140 Q 218,172 204,198 Q 192,220 208,242' }
      ]
    },
    {
      voiceText: 'Aralarına iki kıvrımlı kol daha yapalım.',
      paths: [
        { d: 'M 122,140 Q 134,174 120,202 Q 108,226 122,248' },
        { d: 'M 178,140 Q 190,174 176,202 Q 164,226 178,248' }
      ]
    },
    {
      voiceText: 'Yanlarına su baloncukları çizelim, harikasın!',
      paths: [
        { d: 'M 49,98 A 7,7 0 1,0 63,98 A 7,7 0 1,0 49,98 Z' },
        { d: 'M 43.5,126 A 4.5,4.5 0 1,0 52.5,126 A 4.5,4.5 0 1,0 43.5,126 Z' },
        { d: 'M 237,108 A 7,7 0 1,0 251,108 A 7,7 0 1,0 237,108 Z' },
        { d: 'M 247.5,136 A 4.5,4.5 0 1,0 256.5,136 A 4.5,4.5 0 1,0 247.5,136 Z' }
      ]
    }
  ]
};

export default denizanasi;
