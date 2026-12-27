const triceratops = {
  id: 'triceratops',
  name: 'Triceratops',
  order: 24,
  category: 'dinazor',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#F97316',
  viewBox: '0 0 300 300',
  fills: [
    // Arka bacaklar
    {
      d: 'M 98,196 L 98,238 C 98,244 114,244 114,238 L 114,198 Z',
      fill: '#EA580C'
    },
    {
      d: 'M 152,196 L 152,238 C 152,244 168,244 168,238 L 168,196 Z',
      fill: '#EA580C'
    },
    // Gövde ve kısa kuyruk
    {
      d: 'M 94,154 C 118,136 158,140 174,162 C 180,176 176,202 158,208 C 134,214 104,212 86,204 C 68,198 54,192 46,182 C 62,182 76,170 94,154 Z',
      fill: '#FB923C'
    },
    // Ön bacaklar
    {
      d: 'M 84,194 L 84,240 C 84,246 102,246 102,240 L 102,198 Z',
      fill: '#F97316'
    },
    {
      d: 'M 138,198 L 138,240 C 138,246 156,246 156,240 L 156,198 Z',
      fill: '#F97316'
    },
    // Dalgalı yakalık (frill)
    {
      d: 'M 154,146 C 148,118 160,92 182,88 C 200,86 212,104 206,128 C 200,148 182,164 164,164 Z',
      fill: '#FDBA74'
    },
    // Kafa
    {
      d: 'M 168,136 C 182,126 212,130 228,148 C 238,160 236,178 220,182 C 200,186 178,180 168,166 Z',
      fill: '#FB923C'
    },
    // Üç boynuz
    {
      d: 'M 194,132 L 222,102 L 206,138 Z',
      fill: '#FEF3C7'
    },
    {
      d: 'M 182,134 L 204,106 L 194,138 Z',
      fill: '#FDE68A'
    },
    {
      d: 'M 222,144 L 238,130 L 232,152 Z',
      fill: '#FEF3C7'
    },
    // Göz beyazı
    {
      d: 'M 196,154 A 6.5,6.5 0 1,0 209,154 A 6.5,6.5 0 1,0 196,154 Z',
      fill: '#FFFFFF'
    },
    // Yakalık benekleri
    {
      d: 'M 164,108 A 5,5 0 1,0 174,108 A 5,5 0 1,0 164,108 Z',
      fill: '#EA580C'
    },
    {
      d: 'M 182,100 A 5,5 0 1,0 192,100 A 5,5 0 1,0 182,100 Z',
      fill: '#EA580C'
    },
    {
      d: 'M 160,126 A 4.5,4.5 0 1,0 169,126 A 4.5,4.5 0 1,0 160,126 Z',
      fill: '#EA580C'
    }
  ],
  steps: [
    {
      voiceText: 'Önce tombul gövdesini ve kısa kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 94,154 C 118,136 158,140 174,162 C 180,176 176,202 158,208 C 134,214 104,212 86,204 C 68,198 54,192 46,182 C 62,182 76,170 94,154'
        }
      ]
    },
    {
      voiceText: 'Büyük kafasını ve arkasındaki yakalığını yapalım.',
      paths: [
        {
          d: 'M 154,146 C 148,118 160,92 182,88 C 200,86 212,104 206,128 C 200,148 182,164 164,164'
        },
        {
          d: 'M 168,136 C 182,126 212,130 228,148 C 238,160 236,178 220,182 C 200,186 178,180 168,166'
        }
      ]
    },
    {
      voiceText: 'Şimdi üç tane sevimli boynuzunu ekleyelim!',
      paths: [
        {
          d: 'M 194,132 L 222,102 L 206,138'
        },
        {
          d: 'M 182,134 L 204,106 L 194,138'
        },
        {
          d: 'M 222,144 L 238,130 L 232,152'
        }
      ]
    },
    {
      voiceText: 'Dört bacağını gövdenin altına çizelim.',
      paths: [
        {
          d: 'M 84,194 L 84,240 C 84,246 102,246 102,240 L 102,198'
        },
        {
          d: 'M 102,208 L 102,238 C 102,244 114,244 114,238 L 114,208'
        },
        {
          d: 'M 138,198 L 138,240 C 138,246 156,246 156,240 L 156,198'
        },
        {
          d: 'M 156,206 L 156,238 C 156,244 168,244 168,238 L 168,200'
        }
      ]
    },
    {
      voiceText: 'Yakalığını renkli beneklerle süsleyelim!',
      paths: [
        {
          d: 'M 164,108 A 5,5 0 1,0 174,108 A 5,5 0 1,0 164,108 Z',
          isFilled: true
        },
        {
          d: 'M 182,100 A 5,5 0 1,0 192,100 A 5,5 0 1,0 182,100 Z',
          isFilled: true
        },
        {
          d: 'M 160,126 A 4.5,4.5 0 1,0 169,126 A 4.5,4.5 0 1,0 160,126 Z',
          isFilled: true
        }
      ]
    },
    {
      voiceText: 'Gözünü ve gülücüğünü yapalım, harika görünüyor!',
      paths: [
        {
          d: 'M 196,154 A 6.5,6.5 0 1,0 209,154 A 6.5,6.5 0 1,0 196,154 Z'
        },
        {
          d: 'M 201,154 A 3,3 0 1,0 207,154 A 3,3 0 1,0 201,154 Z',
          isFilled: true
        },
        {
          d: 'M 212,172 C 222,174 228,170 232,165'
        }
      ]
    }
  ]
};

export default triceratops;
