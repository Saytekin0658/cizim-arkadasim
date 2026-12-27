const ucak = {
  id: 'ucak',
  name: 'Uçak',
  order: 51,
  category: 'arac',
  difficulty: 2,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 65,132 L 50,82 Q 48,75 60,75 L 78,75 L 105,125 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 55,145 Q 55,125 100,125 L 205,125 Q 250,125 255,150 Q 250,175 205,175 L 95,175 Q 60,175 55,145 Z',
      fill: '#F8FAFC',
    },
    {
      d: 'M 200,125 L 222,125 Q 242,130 246,146 L 200,146 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 117,145 A 8,8 0 1,0 133,145 A 8,8 0 1,0 117,145 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 142,145 A 8,8 0 1,0 158,145 A 8,8 0 1,0 142,145 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 167,145 A 8,8 0 1,0 183,145 A 8,8 0 1,0 167,145 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 140,155 L 115,215 Q 113,220 122,220 L 145,220 L 182,155 Z',
      fill: '#38BDF8',
    },
  ],
  steps: [
    {
      voiceText: 'Önce uçağın yuvarlak gövdesini çizelim!',
      paths: [
        {
          d: 'M 55,145 Q 55,125 100,125 L 205,125 Q 250,125 255,150 Q 250,175 205,175 L 95,175 Q 60,175 55,145 Z',
        },
      ],
    },
    {
      voiceText: 'Arkasına dik kuyruk kanadını ekleyelim!',
      paths: [{ d: 'M 65,132 L 50,82 Q 48,75 60,75 L 78,75 L 105,125 Z' }],
    },
    {
      voiceText: 'Şimdi gövdenin yanına büyük kanadını çizelim!',
      paths: [{ d: 'M 140,155 L 115,215 Q 113,220 122,220 L 145,220 L 182,155 Z' }],
    },
    {
      voiceText: 'Ön tarafa pilotun bakacağı camı yapalım!',
      paths: [{ d: 'M 200,125 L 222,125 Q 242,130 246,146 L 200,146 Z' }],
    },
    {
      voiceText: 'Yolcular için üç tane yuvarlak pencere çizelim!',
      paths: [
        { d: 'M 117,145 A 8,8 0 1,0 133,145 A 8,8 0 1,0 117,145 Z' },
        { d: 'M 142,145 A 8,8 0 1,0 158,145 A 8,8 0 1,0 142,145 Z' },
        { d: 'M 167,145 A 8,8 0 1,0 183,145 A 8,8 0 1,0 167,145 Z' },
      ],
    },
    {
      voiceText: 'Gövde çizgisini de çekelim! Çok güzel oldu!',
      paths: [{ d: 'M 68,162 L 245,162' }],
    },
  ],
};

export default ucak;
