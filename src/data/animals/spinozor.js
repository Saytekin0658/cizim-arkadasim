const spinozor = {
  id: 'spinozor',
  name: 'Spinozor',
  order: 27,
  category: 'dinazor',
  difficulty: 3,
  cardBg: '#CCFBF1',
  accentColor: '#14B8A6',
  viewBox: '0 0 300 300',
  fills: [
    // Sırt yelkeni (arka katman)
    {
      d: 'M 94,162 C 92,98 124,68 152,72 C 176,76 184,112 180,148 Z',
      fill: '#F97316'
    },
    // Arka bacak (uzaktaki)
    {
      d: 'M 148,198 L 148,238 C 148,244 166,244 166,238 C 166,234 160,232 160,232 L 160,198 Z',
      fill: '#0D9488'
    },
    // Gövde ve uzun kuyruk
    {
      d: 'M 178,142 C 154,140 120,148 96,164 C 76,178 58,186 44,180 C 56,200 84,210 116,208 C 146,208 172,202 184,180 C 190,168 188,152 178,142 Z',
      fill: '#2DD4BF'
    },
    // Boyun ve uzun burunlu kafa
    {
      d: 'M 174,146 C 180,126 186,106 200,98 C 216,90 244,98 250,112 C 254,120 244,128 228,128 C 216,128 206,128 198,134 C 194,144 190,160 184,174 Z',
      fill: '#2DD4BF'
    },
    // Öndeki güçlü bacak
    {
      d: 'M 124,196 L 124,240 C 124,246 144,246 144,240 C 144,234 138,232 138,232 L 138,196 Z',
      fill: '#14B8A6'
    },
    // Ön kol
    {
      d: 'M 178,162 C 190,160 200,164 202,172 C 202,178 196,178 192,172 C 188,168 182,168 176,170 Z',
      fill: '#14B8A6'
    },
    // Göz beyazı
    {
      d: 'M 204,108 A 6,6 0 1,0 216,108 A 6,6 0 1,0 204,108 Z',
      fill: '#FFFFFF'
    }
  ],
  steps: [
    {
      voiceText: 'Önce uzun gövdesini ve kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 178,142 C 154,140 120,148 96,164 C 76,178 58,186 44,180 C 56,200 84,210 116,208 C 146,208 172,202 184,180'
        }
      ]
    },
    {
      voiceText: 'Boynunu ve uzun burunlu kafasını yapalım.',
      paths: [
        {
          d: 'M 174,146 C 180,126 186,106 200,98 C 216,90 244,98 250,112 C 254,120 244,128 228,128 C 216,128 206,128 198,134 C 194,144 190,160 184,174'
        }
      ]
    },
    {
      voiceText: 'Sırtına kocaman bir yelken çizelim!',
      paths: [
        {
          d: 'M 94,162 C 92,98 124,68 152,72 C 176,76 184,112 180,148'
        }
      ]
    },
    {
      voiceText: 'Güçlü bacaklarını ve küçük ön kolunu ekleyelim.',
      paths: [
        {
          d: 'M 124,196 L 124,240 C 124,246 144,246 144,240 C 144,234 138,232 138,232 L 138,196'
        },
        {
          d: 'M 148,198 L 148,238 C 148,244 166,244 166,238 C 166,234 160,232 160,232 L 160,198'
        },
        {
          d: 'M 178,162 C 190,160 200,164 202,172 C 202,178 196,178 192,172 C 188,168 182,168 176,170'
        }
      ]
    },
    {
      voiceText: 'Yelkenin üzerine güzel çizgiler çekelim.',
      paths: [
        {
          d: 'M 114,154 L 114,96'
        },
        {
          d: 'M 134,146 L 134,76'
        },
        {
          d: 'M 154,144 L 154,78'
        },
        {
          d: 'M 170,144 L 170,96'
        }
      ]
    },
    {
      voiceText: 'Gözünü ve gülücüğünü çizelim, harika bir Spinozor!',
      paths: [
        {
          d: 'M 204,108 A 6,6 0 1,0 216,108 A 6,6 0 1,0 204,108 Z'
        },
        {
          d: 'M 208,108 A 3,3 0 1,0 214,108 A 3,3 0 1,0 208,108 Z',
          isFilled: true
        },
        {
          d: 'M 222,120 C 232,122 240,120 246,114'
        }
      ]
    }
  ]
};

export default spinozor;
