const dinoyumurta = {
  id: 'dinoyumurta',
  name: 'Yavru Dinozor',
  order: 28,
  category: 'dinazor',
  difficulty: 1,
  cardBg: '#ECFCCB',
  accentColor: '#84CC16',
  viewBox: '0 0 300 300',
  fills: [
    // Baş dikenleri (arka)
    {
      d: 'M 136,78 L 128,58 L 148,70 Z M 150,72 L 150,50 L 162,72 Z M 164,78 L 172,58 L 154,72 Z',
      fill: '#FBBF24'
    },
    // Yavru dinozor kafası ve omuzları
    {
      d: 'M 108,158 C 102,118 116,74 150,72 C 184,74 198,118 192,158 Z',
      fill: '#A3E635'
    },
    // Kırık yumurta kabuğu (ön)
    {
      d: 'M 92,154 L 114,174 L 136,154 L 150,174 L 164,154 L 186,174 L 208,154 C 216,204 190,248 150,248 C 110,248 84,204 92,154 Z',
      fill: '#FEF9C3'
    },
    // Minik eller
    {
      d: 'M 106,156 C 106,144 122,144 124,158 Z',
      fill: '#84CC16'
    },
    {
      d: 'M 194,156 C 194,144 178,144 176,158 Z',
      fill: '#84CC16'
    },
    // Göz beyazları
    {
      d: 'M 122,112 A 9,9 0 1,0 140,112 A 9,9 0 1,0 122,112 Z',
      fill: '#FFFFFF'
    },
    {
      d: 'M 160,112 A 9,9 0 1,0 178,112 A 9,9 0 1,0 160,112 Z',
      fill: '#FFFFFF'
    },
    // Pembe yanaklar
    {
      d: 'M 114,126 A 6,4 0 1,0 126,126 A 6,4 0 1,0 114,126 Z',
      fill: '#FDA4AF',
      opacity: 0.75
    },
    {
      d: 'M 174,126 A 6,4 0 1,0 186,126 A 6,4 0 1,0 174,126 Z',
      fill: '#FDA4AF',
      opacity: 0.75
    },
    // Yumurta benekleri
    {
      d: 'M 114,200 A 9,9 0 1,0 132,200 A 9,9 0 1,0 114,200 Z',
      fill: '#A3E635',
      opacity: 0.6
    },
    {
      d: 'M 168,196 A 11,11 0 1,0 190,196 A 11,11 0 1,0 168,196 Z',
      fill: '#FBBF24',
      opacity: 0.6
    },
    {
      d: 'M 142,222 A 7,7 0 1,0 156,222 A 7,7 0 1,0 142,222 Z',
      fill: '#38BDF8',
      opacity: 0.6
    }
  ],
  steps: [
    {
      voiceText: 'Önce zikzaklı kırık yumurta kabuğunu çizelim!',
      paths: [
        {
          d: 'M 92,154 L 114,174 L 136,154 L 150,174 L 164,154 L 186,174 L 208,154 C 216,204 190,248 150,248 C 110,248 84,204 92,154 Z'
        }
      ]
    },
    {
      voiceText: 'Yumurtadan çıkan sevimli yavru kafasını yapalım.',
      paths: [
        {
          d: 'M 108,158 C 102,118 116,74 150,72 C 184,74 198,118 192,158'
        },
        {
          d: 'M 136,78 L 128,58 L 148,70 M 150,72 L 150,50 L 162,72 M 164,78 L 172,58 L 154,72'
        }
      ]
    },
    {
      voiceText: 'İki minik elini kabuğun kenarına koyalım!',
      paths: [
        {
          d: 'M 106,156 C 106,144 122,144 124,158'
        },
        {
          d: 'M 194,156 C 194,144 178,144 176,158'
        }
      ]
    },
    {
      voiceText: 'İki büyük gözünü ve tatlı gülücüğünü çizelim.',
      paths: [
        {
          d: 'M 122,112 A 9,9 0 1,0 140,112 A 9,9 0 1,0 122,112 Z'
        },
        {
          d: 'M 128,112 A 4,4 0 1,0 136,112 A 4,4 0 1,0 128,112 Z',
          isFilled: true
        },
        {
          d: 'M 160,112 A 9,9 0 1,0 178,112 A 9,9 0 1,0 160,112 Z'
        },
        {
          d: 'M 164,112 A 4,4 0 1,0 172,112 A 4,4 0 1,0 164,112 Z',
          isFilled: true
        },
        {
          d: 'M 138,132 C 146,140 154,140 162,132'
        }
      ]
    },
    {
      voiceText: 'Yumurtaya renkli benekler ekleyelim, merhaba mini dino!',
      paths: [
        {
          d: 'M 114,200 A 9,9 0 1,0 132,200 A 9,9 0 1,0 114,200 Z',
          isFilled: true
        },
        {
          d: 'M 168,196 A 11,11 0 1,0 190,196 A 11,11 0 1,0 168,196 Z',
          isFilled: true
        },
        {
          d: 'M 142,222 A 7,7 0 1,0 156,222 A 7,7 0 1,0 142,222 Z',
          isFilled: true
        }
      ]
    }
  ]
};

export default dinoyumurta;
