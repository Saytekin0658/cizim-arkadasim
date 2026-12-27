const panda = {
  id: 'panda',
  name: 'Panda',
  order: 57,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#F1F5F9',
  accentColor: '#334155',
  viewBox: '0 0 300 300',
  fills: [
    // Siyah kulaklar
    {
      d: 'M 75,66 A 19,19 0 1,0 113,66 A 19,19 0 1,0 75,66 Z',
      fill: '#334155',
    },
    {
      d: 'M 167,66 A 19,19 0 1,0 205,66 A 19,19 0 1,0 167,66 Z',
      fill: '#334155',
    },
    // Yeşil bambu dalı ve yapraklar
    {
      d: 'M 216,74 L 226,74 L 214,234 L 204,234 Z',
      fill: '#4ADE80',
    },
    {
      d: 'M 224,84 Q 246,72 252,86 Q 238,94 224,84 Z',
      fill: '#22C55E',
    },
    {
      d: 'M 222,102 Q 246,98 248,112 Q 234,116 222,102 Z',
      fill: '#22C55E',
    },
    // Beyaz gövde
    {
      d: 'M 88,184 A 54,52 0 1,0 196,184 A 54,52 0 1,0 88,184 Z',
      fill: '#FFFFFF',
    },
    // Siyah omuz bandı
    {
      d: 'M 92,162 Q 142,176 192,162 Q 186,142 142,144 Q 98,142 92,162 Z',
      fill: '#334155',
    },
    // Siyah kollar
    {
      d: 'M 94,154 Q 70,174 88,196 Q 108,198 114,178 Z',
      fill: '#334155',
    },
    {
      d: 'M 188,154 Q 214,166 206,188 Q 192,196 176,182 Z',
      fill: '#334155',
    },
    // Siyah bacaklar
    {
      d: 'M 76,224 A 22,16 0 1,0 120,224 A 22,16 0 1,0 76,224 Z',
      fill: '#334155',
    },
    {
      d: 'M 164,224 A 22,16 0 1,0 208,224 A 22,16 0 1,0 164,224 Z',
      fill: '#334155',
    },
    // Beyaz kafa
    {
      d: 'M 88,102 A 52,44 0 1,0 192,102 A 52,44 0 1,0 88,102 Z',
      fill: '#FFFFFF',
    },
    // Siyah göz yamaları
    {
      d: 'M 104,98 A 14,17 0 1,0 132,98 A 14,17 0 1,0 104,98 Z',
      fill: '#334155',
    },
    {
      d: 'M 148,98 A 14,17 0 1,0 176,98 A 14,17 0 1,0 148,98 Z',
      fill: '#334155',
    },
    // Göz beyazları
    {
      d: 'M 114,96 A 4.5,4.5 0 1,0 123,96 A 4.5,4.5 0 1,0 114,96 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 157,96 A 4.5,4.5 0 1,0 166,96 A 4.5,4.5 0 1,0 157,96 Z',
      fill: '#FFFFFF',
    },
  ],
  steps: [
    {
      voiceText: 'Pandamızın tombul kafasını ve iki yuvarlak kulağını çizelim!',
      paths: [
        {
          d: 'M 88,102 A 52,44 0 1,0 192,102 A 52,44 0 1,0 88,102 Z',
        },
        {
          d: 'M 75,66 A 19,19 0 1,0 113,66 A 19,19 0 1,0 75,66 Z',
        },
        {
          d: 'M 167,66 A 19,19 0 1,0 205,66 A 19,19 0 1,0 167,66 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi oturan gövdesini ve siyah omuz bandını çizelim.',
      paths: [
        {
          d: 'M 88,184 A 54,52 0 1,0 196,184 A 54,52 0 1,0 88,184 Z',
        },
        { d: 'M 92,162 Q 142,176 192,162' },
      ],
    },
    {
      voiceText: 'İki kolunu ve yere basan tombul ayaklarını ekleyelim.',
      paths: [
        { d: 'M 94,154 Q 70,174 88,196 Q 108,198 114,178' },
        { d: 'M 188,154 Q 214,166 206,188 Q 192,196 176,182' },
        {
          d: 'M 76,224 A 22,16 0 1,0 120,224 A 22,16 0 1,0 76,224 Z',
        },
        {
          d: 'M 164,224 A 22,16 0 1,0 208,224 A 22,16 0 1,0 164,224 Z',
        },
      ],
    },
    {
      voiceText: 'Eline sevdiği yeşil bambu dalını ve yapraklarını çizelim!',
      paths: [
        { d: 'M 216,74 L 226,74 L 214,234 L 204,234 Z' },
        {
          d: 'M 213,116 L 223,116 M 210,158 L 220,158 M 207,200 L 217,200',
        },
        { d: 'M 224,84 Q 246,72 252,86 Q 238,94 224,84 Z' },
        { d: 'M 222,102 Q 246,98 248,112 Q 234,116 222,102 Z' },
      ],
    },
    {
      voiceText: 'Gözlerinin etrafına sevimli siyah yamalar çizelim.',
      paths: [
        {
          d: 'M 104,98 A 14,17 0 1,0 132,98 A 14,17 0 1,0 104,98 Z',
        },
        {
          d: 'M 148,98 A 14,17 0 1,0 176,98 A 14,17 0 1,0 148,98 Z',
        },
      ],
    },
    {
      voiceText: 'Burnunu ve mutlu gülümsemesini tamamla. Harikasın!',
      paths: [
        {
          d: 'M 132,114 A 8,5 0 1,0 148,114 A 8,5 0 1,0 132,114 Z',
          isFilled: true,
        },
        { d: 'M 130,124 Q 140,132 150,124' },
      ],
    },
  ],
};

export default panda;
