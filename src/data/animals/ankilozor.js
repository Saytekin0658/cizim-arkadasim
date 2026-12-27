const ankilozor = {
  id: 'ankilozor',
  name: 'Ankilozor',
  order: 26,
  category: 'dinazor',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#D97706',
  viewBox: '0 0 300 300',
  fills: [
    // Sırt dikenleri (arka sıra)
    {
      d: 'M 110,152 L 116,130 L 128,146 Z M 136,144 L 146,122 L 158,142 Z M 166,146 L 178,126 L 186,150 Z',
      fill: '#B45309'
    },
    // Arka bacaklar
    {
      d: 'M 116,202 L 116,236 C 116,242 132,242 132,236 L 132,202 Z',
      fill: '#B45309'
    },
    {
      d: 'M 172,202 L 172,236 C 172,242 188,242 188,236 L 188,202 Z',
      fill: '#B45309'
    },
    // Topuzlu kuyruk
    {
      d: 'M 102,186 C 84,186 72,184 62,182 L 62,192 C 74,194 86,196 102,198 Z',
      fill: '#F59E0B'
    },
    {
      d: 'M 44,186 A 14,12 0 1,0 72,186 A 14,12 0 1,0 44,186 Z',
      fill: '#D97706'
    },
    // Zırhlı gövde
    {
      d: 'M 98,188 C 98,150 128,138 156,138 C 184,138 206,154 206,188 C 206,204 186,208 152,208 C 118,208 98,204 98,188 Z',
      fill: '#FBBF24'
    },
    // Kafa ve kulak boynuzları
    {
      d: 'M 196,174 C 206,160 232,162 244,174 C 250,182 246,198 232,200 C 216,202 200,198 196,188 Z',
      fill: '#F59E0B'
    },
    {
      d: 'M 206,168 L 198,154 L 216,162 Z',
      fill: '#B45309'
    },
    // Ön bacaklar
    {
      d: 'M 102,200 L 102,238 C 102,244 120,244 120,238 L 120,202 Z',
      fill: '#D97706'
    },
    {
      d: 'M 158,202 L 158,238 C 158,244 176,244 176,238 L 176,202 Z',
      fill: '#D97706'
    },
    // Göz beyazı
    {
      d: 'M 218,178 A 6,6 0 1,0 230,178 A 6,6 0 1,0 218,178 Z',
      fill: '#FFFFFF'
    },
    // Yanak
    {
      d: 'M 216,189 A 4.5,3 0 1,0 225,189 A 4.5,3 0 1,0 216,189 Z',
      fill: '#FDA4AF',
      opacity: 0.75
    }
  ],
  steps: [
    {
      voiceText: 'Önce geniş zırhlı gövdesini çizelim!',
      paths: [
        {
          d: 'M 98,188 C 98,150 128,138 156,138 C 184,138 206,154 206,188 C 206,204 186,208 152,208 C 118,208 98,204 98,188'
        }
      ]
    },
    {
      voiceText: 'Ucunda kocaman topuzu olan kuyruğunu ekleyelim.',
      paths: [
        {
          d: 'M 98,186 C 84,186 76,184 70,183'
        },
        {
          d: 'M 98,196 C 84,196 76,194 70,192'
        },
        {
          d: 'M 44,186 A 14,12 0 1,0 72,186 A 14,12 0 1,0 44,186 Z'
        }
      ]
    },
    {
      voiceText: 'Sevimli kafasını ve minik boynuzunu yapalım.',
      paths: [
        {
          d: 'M 196,174 C 206,160 232,162 244,174 C 250,182 246,198 232,200 C 216,202 200,198 196,188'
        },
        {
          d: 'M 206,168 L 198,154 L 216,162'
        }
      ]
    },
    {
      voiceText: 'Dört kısa ve güçlü bacağını yere basalım!',
      paths: [
        {
          d: 'M 102,200 L 102,238 C 102,244 120,244 120,238 L 120,202'
        },
        {
          d: 'M 120,206 L 120,236 C 120,242 132,242 132,236 L 132,206'
        },
        {
          d: 'M 158,202 L 158,238 C 158,244 176,244 176,238 L 176,202'
        },
        {
          d: 'M 176,206 L 176,236 C 176,242 188,242 188,236 L 188,204'
        }
      ]
    },
    {
      voiceText: 'Sırtına koruyucu zırh dikenlerini dizelim.',
      paths: [
        {
          d: 'M 110,152 L 116,130 L 128,146'
        },
        {
          d: 'M 136,144 L 146,122 L 158,142'
        },
        {
          d: 'M 166,146 L 178,126 L 186,150'
        },
        {
          d: 'M 104,180 C 132,172 172,172 198,180'
        }
      ]
    },
    {
      voiceText: 'Gözünü ve gülücüğünü çizelim, çok güçlü oldu!',
      paths: [
        {
          d: 'M 218,178 A 6,6 0 1,0 230,178 A 6,6 0 1,0 218,178 Z'
        },
        {
          d: 'M 222,178 A 3,3 0 1,0 228,178 A 3,3 0 1,0 222,178 Z',
          isFilled: true
        },
        {
          d: 'M 228,191 C 236,193 242,190 245,186'
        }
      ]
    }
  ]
};

export default ankilozor;
