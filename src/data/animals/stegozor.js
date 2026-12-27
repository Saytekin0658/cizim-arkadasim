const stegozor = {
  id: 'stegozor',
  name: 'Stegozor',
  order: 23,
  category: 'dinazor',
  difficulty: 2,
  cardBg: '#E0F2FE',
  accentColor: '#0EA5E9',
  viewBox: '0 0 300 300',
  fills: [
    // Sırt plakaları (arka katman)
    {
      d: 'M 102,158 L 96,132 L 116,130 L 120,152 Z',
      fill: '#F59E0B'
    },
    {
      d: 'M 122,146 L 120,114 L 144,114 L 144,142 Z',
      fill: '#FBBF24'
    },
    {
      d: 'M 146,140 L 150,104 L 176,108 L 170,142 Z',
      fill: '#F59E0B'
    },
    {
      d: 'M 172,144 L 182,116 L 202,126 L 190,152 Z',
      fill: '#FBBF24'
    },
    // Kuyruk dikenleri
    {
      d: 'M 54,186 L 44,170 L 62,178 Z M 66,184 L 62,166 L 76,178 Z',
      fill: '#FBBF24'
    },
    // Arka bacaklar
    {
      d: 'M 118,200 L 118,238 C 118,244 134,244 134,238 L 134,202 Z',
      fill: '#0284C7'
    },
    {
      d: 'M 172,200 L 172,238 C 172,244 188,244 188,238 L 188,200 Z',
      fill: '#0284C7'
    },
    // Gövde ve kuyruk
    {
      d: 'M 104,162 C 124,138 174,136 196,162 C 204,174 202,198 188,206 C 166,214 126,214 102,206 C 84,202 64,198 48,188 C 66,186 86,180 104,162 Z',
      fill: '#38BDF8'
    },
    // Kafa
    {
      d: 'M 194,166 C 210,162 234,168 242,180 C 246,188 238,198 224,198 C 210,198 198,194 192,186 Z',
      fill: '#38BDF8'
    },
    // Ön bacaklar
    {
      d: 'M 104,198 L 104,240 C 104,246 122,246 122,240 L 122,202 Z',
      fill: '#0EA5E9'
    },
    {
      d: 'M 158,202 L 158,240 C 158,246 176,246 176,240 L 176,202 Z',
      fill: '#0EA5E9'
    },
    // Göz beyazı
    {
      d: 'M 214,178 A 6,6 0 1,0 226,178 A 6,6 0 1,0 214,178 Z',
      fill: '#FFFFFF'
    },
    // Yanak
    {
      d: 'M 210,188 A 5,3 0 1,0 220,188 A 5,3 0 1,0 210,188 Z',
      fill: '#FDA4AF',
      opacity: 0.75
    }
  ],
  steps: [
    {
      voiceText: 'Önce kavisli gövdesini ve uzun kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 104,162 C 124,138 174,136 196,162 C 204,174 202,198 188,206 C 166,214 126,214 102,206 C 84,202 64,198 48,188 C 66,186 86,180 104,162'
        }
      ]
    },
    {
      voiceText: 'Ön tarafına sevimli küçük kafasını ekleyelim.',
      paths: [
        {
          d: 'M 194,166 C 210,162 234,168 242,180 C 246,188 238,198 224,198 C 210,198 198,194 192,186'
        }
      ]
    },
    {
      voiceText: 'Dört güçlü bacağını yere sağlamca basalım.',
      paths: [
        {
          d: 'M 104,198 L 104,240 C 104,246 122,246 122,240 L 122,202'
        },
        {
          d: 'M 122,210 L 122,238 C 122,244 134,244 134,238 L 134,210'
        },
        {
          d: 'M 158,202 L 158,240 C 158,246 176,246 176,240 L 176,202'
        },
        {
          d: 'M 176,208 L 176,238 C 176,244 188,244 188,238 L 188,204'
        }
      ]
    },
    {
      voiceText: 'Sırtına büyük yaprak gibi plakalar dizelim!',
      paths: [
        {
          d: 'M 102,158 L 96,132 L 116,130 L 120,152'
        },
        {
          d: 'M 122,146 L 120,114 L 144,114 L 144,142'
        },
        {
          d: 'M 146,140 L 150,104 L 176,108 L 170,142'
        },
        {
          d: 'M 172,144 L 182,116 L 202,126 L 190,152'
        }
      ]
    },
    {
      voiceText: 'Kuyruğunun ucuna minik dikenler koyalım.',
      paths: [
        {
          d: 'M 54,186 L 44,170 L 62,178'
        },
        {
          d: 'M 66,184 L 62,166 L 76,178'
        }
      ]
    },
    {
      voiceText: 'Gözünü ve gülücüğünü çizelim, süper bir Stegozor!',
      paths: [
        {
          d: 'M 214,178 A 6,6 0 1,0 226,178 A 6,6 0 1,0 214,178 Z'
        },
        {
          d: 'M 218,178 A 3,3 0 1,0 224,178 A 3,3 0 1,0 218,178 Z',
          isFilled: true
        },
        {
          d: 'M 224,190 C 232,192 238,189 240,185'
        }
      ]
    }
  ]
};

export default stegozor;
