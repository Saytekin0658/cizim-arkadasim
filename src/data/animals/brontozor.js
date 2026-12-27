const brontozor = {
  id: 'brontozor',
  name: 'Uzun Boyunlu Dinozor',
  order: 22,
  category: 'dinazor',
  difficulty: 1,
  cardBg: '#DCFCE7',
  accentColor: '#22C55E',
  viewBox: '0 0 300 300',
  fills: [
    // Arka bacaklar
    {
      d: 'M 106,196 L 106,238 C 106,244 122,244 122,238 L 122,198 Z',
      fill: '#16A34A'
    },
    {
      d: 'M 156,196 L 156,238 C 156,244 172,244 172,238 L 172,196 Z',
      fill: '#16A34A'
    },
    // Gövde, kuyruk, boyun ve kafa tek bütün silüet
    {
      d: 'M 176,158 C 184,124 188,90 198,74 C 206,62 226,62 234,74 C 240,84 234,96 220,98 C 212,98 206,96 202,108 C 196,130 194,162 184,186 C 174,206 146,214 114,212 C 88,210 64,200 46,184 C 66,190 86,188 94,174 C 106,152 146,144 176,158 Z',
      fill: '#4ADE80'
    },
    // Ön bacaklar
    {
      d: 'M 92,194 L 92,240 C 92,246 110,246 110,240 L 110,198 Z',
      fill: '#22C55E'
    },
    {
      d: 'M 142,198 L 142,240 C 142,246 160,246 160,240 L 160,196 Z',
      fill: '#22C55E'
    },
    // Göz beyazı
    {
      d: 'M 206,78 A 7,7 0 1,0 220,78 A 7,7 0 1,0 206,78 Z',
      fill: '#FFFFFF'
    },
    // Yanak
    {
      d: 'M 208,89 A 5,3.5 0 1,0 218,89 A 5,3.5 0 1,0 208,89 Z',
      fill: '#FDA4AF',
      opacity: 0.75
    },
    // Sırt benekleri
    {
      d: 'M 118,166 A 8,8 0 1,0 134,166 A 8,8 0 1,0 118,166 Z',
      fill: '#86EFAC'
    },
    {
      d: 'M 140,162 A 6,6 0 1,0 152,162 A 6,6 0 1,0 140,162 Z',
      fill: '#86EFAC'
    },
    {
      d: 'M 130,180 A 5,5 0 1,0 140,180 A 5,5 0 1,0 130,180 Z',
      fill: '#86EFAC'
    }
  ],
  steps: [
    {
      voiceText: 'Önce tombul gövdesini ve uzun kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 176,158 C 146,144 106,152 94,174 C 86,188 66,190 46,184 C 64,200 88,210 114,212 C 146,214 174,206 184,186'
        }
      ]
    },
    {
      voiceText: 'Yukarıya uzanan uzun boynunu ve kafasını yapalım.',
      paths: [
        {
          d: 'M 176,158 C 184,124 188,90 198,74 C 206,62 226,62 234,74 C 240,84 234,96 220,98 C 212,98 206,96 202,108 C 196,130 194,162 184,186'
        }
      ]
    },
    {
      voiceText: 'Dört tane sağlam bacağını altına ekleyelim.',
      paths: [
        {
          d: 'M 92,194 L 92,240 C 92,246 110,246 110,240 L 110,198'
        },
        {
          d: 'M 110,212 L 110,238 C 110,244 122,244 122,238 L 122,210'
        },
        {
          d: 'M 142,198 L 142,240 C 142,246 160,246 160,240 L 160,196'
        },
        {
          d: 'M 160,206 L 160,238 C 160,244 172,244 172,238 L 172,200'
        }
      ]
    },
    {
      voiceText: 'Sevimli gözünü ve gülümseyen ağzını çizelim!',
      paths: [
        {
          d: 'M 206,78 A 7,7 0 1,0 220,78 A 7,7 0 1,0 206,78 Z'
        },
        {
          d: 'M 211,78 A 3.5,3.5 0 1,0 218,78 A 3.5,3.5 0 1,0 211,78 Z',
          isFilled: true
        },
        {
          d: 'M 222,88 C 228,90 232,87 234,83'
        }
      ]
    },
    {
      voiceText: 'Sırtına renkli benekler konduralım, çok tatlı oldu!',
      paths: [
        {
          d: 'M 118,166 A 8,8 0 1,0 134,166 A 8,8 0 1,0 118,166 Z',
          isFilled: true
        },
        {
          d: 'M 140,162 A 6,6 0 1,0 152,162 A 6,6 0 1,0 140,162 Z',
          isFilled: true
        },
        {
          d: 'M 130,180 A 5,5 0 1,0 140,180 A 5,5 0 1,0 130,180 Z',
          isFilled: true
        }
      ]
    }
  ]
};

export default brontozor;
