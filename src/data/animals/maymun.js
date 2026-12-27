const maymun = {
  id: 'maymun',
  name: 'Maymun',
  order: 58,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#B45309',
  viewBox: '0 0 300 300',
  fills: [
    // Kulaklar
    {
      d: 'M 56,102 A 20,20 0 1,0 96,102 A 20,20 0 1,0 56,102 Z',
      fill: '#D97706',
    },
    {
      d: 'M 164,102 A 20,20 0 1,0 204,102 A 20,20 0 1,0 164,102 Z',
      fill: '#D97706',
    },
    {
      d: 'M 64,102 A 12,12 0 1,0 88,102 A 12,12 0 1,0 64,102 Z',
      fill: '#FDE68A',
    },
    {
      d: 'M 172,102 A 12,12 0 1,0 196,102 A 12,12 0 1,0 172,102 Z',
      fill: '#FDE68A',
    },
    // Açık kollar ve bacaklar
    {
      d: 'M 98,154 Q 64,142 52,122 Q 44,114 54,108 Q 62,116 74,132 Q 86,144 98,166 Z',
      fill: '#B45309',
    },
    {
      d: 'M 162,154 Q 196,142 208,122 Q 216,114 206,108 Q 198,116 186,132 Q 174,144 162,166 Z',
      fill: '#B45309',
    },
    {
      d: 'M 106,214 Q 92,236 82,244 Q 96,252 112,242 L 122,220 Z',
      fill: '#B45309',
    },
    {
      d: 'M 154,214 Q 168,236 178,244 Q 164,252 148,242 L 138,220 Z',
      fill: '#B45309',
    },
    // Gövde ve karın
    {
      d: 'M 96,178 A 34,42 0 1,0 164,178 A 34,42 0 1,0 96,178 Z',
      fill: '#D97706',
    },
    {
      d: 'M 110,182 A 20,28 0 1,0 150,182 A 20,28 0 1,0 110,182 Z',
      fill: '#FDE68A',
    },
    // Kafa ve yüz maskesi
    {
      d: 'M 88,102 A 42,38 0 1,0 172,102 A 42,38 0 1,0 88,102 Z',
      fill: '#D97706',
    },
    {
      d: 'M 98,104 Q 98,82 118,82 Q 130,82 130,92 Q 130,82 142,82 Q 162,82 162,104 Q 162,130 130,132 Q 98,130 98,104 Z',
      fill: '#FDE68A',
    },
  ],
  steps: [
    {
      voiceText: 'Önce oyuncu maymunumuzun kafasını ve büyük kulaklarını çizelim!',
      paths: [
        {
          d: 'M 88,102 A 42,38 0 1,0 172,102 A 42,38 0 1,0 88,102 Z',
        },
        {
          d: 'M 56,102 A 20,20 0 1,0 96,102 A 20,20 0 1,0 56,102 Z',
        },
        {
          d: 'M 164,102 A 20,20 0 1,0 204,102 A 20,20 0 1,0 164,102 Z',
        },
      ],
    },
    {
      voiceText: 'Yüzünün içine kalp gibi sevimli yüz maskesini çizelim.',
      paths: [
        {
          d: 'M 98,104 Q 98,82 118,82 Q 130,82 130,92 Q 130,82 142,82 Q 162,82 162,104 Q 162,130 130,132 Q 98,130 98,104 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi gövdesini ve iki yana açık neşeli kollarını çizelim!',
      paths: [
        {
          d: 'M 96,178 A 34,42 0 1,0 164,178 A 34,42 0 1,0 96,178 Z',
        },
        {
          d: 'M 98,154 Q 64,142 52,122 Q 44,114 54,108 Q 62,116 74,132 Q 86,144 98,166',
        },
        {
          d: 'M 162,154 Q 196,142 208,122 Q 216,114 206,108 Q 198,116 186,132 Q 174,144 162,166',
        },
      ],
    },
    {
      voiceText: 'Bacaklarını ve karnındaki açık renk ovali ekleyelim.',
      paths: [
        { d: 'M 106,214 Q 92,236 82,244 Q 96,252 112,242 L 122,220' },
        { d: 'M 154,214 Q 168,236 178,244 Q 164,252 148,242 L 138,220' },
        {
          d: 'M 110,182 A 20,28 0 1,0 150,182 A 20,28 0 1,0 110,182 Z',
        },
      ],
    },
    {
      voiceText: 'Yana doğru uzanan uzun ve kıvrımlı kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 162,204 Q 218,214 242,182 Q 260,152 242,134 Q 224,120 214,138 Q 208,152 224,158 Q 234,160 232,148',
        },
      ],
    },
    {
      voiceText: 'Gözlerini, burnunu ve kocaman gülümsemesini çiz. Harikasın!',
      paths: [
        {
          d: 'M 111,98 A 5,5 0 1,0 121,98 A 5,5 0 1,0 111,98 Z',
          isFilled: true,
        },
        {
          d: 'M 139,98 A 5,5 0 1,0 149,98 A 5,5 0 1,0 139,98 Z',
          isFilled: true,
        },
        {
          d: 'M 122.5,110 A 2.5,2.5 0 1,0 127.5,110 A 2.5,2.5 0 1,0 122.5,110 Z',
          isFilled: true,
        },
        {
          d: 'M 132.5,110 A 2.5,2.5 0 1,0 137.5,110 A 2.5,2.5 0 1,0 132.5,110 Z',
          isFilled: true,
        },
        { d: 'M 112,118 Q 130,130 148,118' },
      ],
    },
  ],
};

export default maymun;
