const tilki = {
  id: 'tilki',
  name: 'Tilki',
  order: 56,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#EA580C',
  viewBox: '0 0 300 300',
  fills: [
    // Büyük kabarık kuyruk
    {
      d: 'M 166,226 Q 248,232 254,170 Q 258,118 220,126 Q 192,134 200,168 Q 186,184 162,192 Z',
      fill: '#FB923C',
    },
    // Kuyruk beyaz ucu
    {
      d: 'M 220,126 Q 248,122 252,148 Q 236,154 222,144 Q 214,134 220,126 Z',
      fill: '#FFF7ED',
    },
    // Arka kulak
    {
      d: 'M 126,82 L 148,46 L 154,92 Z',
      fill: '#EA580C',
    },
    // Oturan gövde
    {
      d: 'M 112,144 Q 164,138 184,184 Q 194,226 164,234 L 94,234 Q 84,196 112,144 Z',
      fill: '#FB923C',
    },
    // Beyaz göğüs tüyü
    {
      d: 'M 98,150 Q 116,156 122,190 Q 106,194 98,176 Z',
      fill: '#FFF7ED',
    },
    // Ön bacak
    {
      d: 'M 98,176 L 94,234 L 114,234 L 116,182 Z',
      fill: '#F97316',
    },
    // Kafa
    {
      d: 'M 86,104 Q 106,74 146,84 Q 166,106 154,136 Q 134,154 96,148 Q 62,138 52,126 Q 68,112 86,104 Z',
      fill: '#FB923C',
    },
    // Beyaz yanak tüyleri
    {
      d: 'M 54,126 Q 88,126 112,146 Q 136,146 152,132 Q 134,154 96,148 Q 62,138 54,126 Z',
      fill: '#FFF7ED',
    },
    // Ön kulak
    {
      d: 'M 94,90 L 90,46 L 120,78 Z',
      fill: '#F97316',
    },
  ],
  steps: [
    {
      voiceText: 'Önce tilkimizin sivri burunlu kafasını çizelim!',
      paths: [
        {
          d: 'M 86,104 Q 106,74 146,84 Q 166,106 154,136 Q 134,154 96,148 Q 62,138 52,126 Q 68,112 86,104 Z',
        },
      ],
    },
    {
      voiceText: 'Başının üstüne iki dik kulak ekleyelim.',
      paths: [
        { d: 'M 94,90 L 90,46 L 120,78 Z' },
        { d: 'M 126,82 L 148,46 L 154,92 Z' },
      ],
    },
    {
      voiceText: 'Şimdi oturan gövdesini ve ön bacağını çizelim!',
      paths: [
        {
          d: 'M 112,144 Q 164,138 184,184 Q 194,226 164,234 L 94,234 Q 84,196 112,144 Z',
        },
        { d: 'M 98,176 L 94,234 L 114,234 L 116,182' },
      ],
    },
    {
      voiceText: 'Arkasına kocaman ve kabarık kuyruğunu kıvıralım!',
      paths: [
        {
          d: 'M 166,226 Q 248,232 254,170 Q 258,118 220,126 Q 192,134 200,168 Q 186,184 162,192',
        },
      ],
    },
    {
      voiceText: 'Yanağındaki ve kuyruk ucundaki beyaz tüyleri ayıralım.',
      paths: [
        { d: 'M 54,126 Q 88,126 112,146 Q 136,146 152,132' },
        { d: 'M 98,150 Q 116,156 122,190' },
        { d: 'M 220,126 Q 232,146 252,148' },
      ],
    },
    {
      voiceText: 'Minik burnunu, gözünü ve gülümsemesini çiz. Çok güzel oldu!',
      paths: [
        {
          d: 'M 48,126 A 6,5 0 1,0 60,126 A 6,5 0 1,0 48,126 Z',
          isFilled: true,
        },
        {
          d: 'M 92,112 A 5.5,5.5 0 1,0 103,112 A 5.5,5.5 0 1,0 92,112 Z',
          isFilled: true,
        },
        { d: 'M 64,132 Q 76,138 86,132' },
      ],
    },
  ],
};

export default tilki;
