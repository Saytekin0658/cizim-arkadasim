const balik = {
  id: 'balik',
  name: 'Balık',
  order: 2,
  category: 'deniz',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#38BDF8',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 208,144 L 256,108 Q 264,150 256,192 L 208,156 Z', fill: '#FDE047' },
    { d: 'M 116,100 Q 138,62 168,98 Z', fill: '#FACC15' },
    { d: 'M 122,200 Q 138,232 158,198 Z', fill: '#FACC15' },
    { d: 'M 68,150 A 72,52 0 1,0 212,150 A 72,52 0 1,0 68,150 Z', fill: '#7DD3FC' },
    { d: 'M 88,136 A 11,11 0 1,0 110,136 A 11,11 0 1,0 88,136 Z', fill: '#FFFFFF' },
    { d: 'M 44,126 A 8,8 0 1,0 60,126 A 8,8 0 1,0 44,126 Z', fill: '#BAE6FD' },
    { d: 'M 36,96 A 5,5 0 1,0 46,96 A 5,5 0 1,0 36,96 Z', fill: '#BAE6FD' },
  ],
  steps: [
    {
      voiceText: 'Önce balığımızın tombul gövdesini çizelim.',
      paths: [
        { d: 'M 68,150 A 72,52 0 1,0 212,150 A 72,52 0 1,0 68,150 Z' },
      ],
    },
    {
      voiceText: 'Şimdi büyük kuyruğunu ekleyelim.',
      paths: [
        { d: 'M 208,144 L 256,108 Q 264,150 256,192 L 208,156' },
      ],
    },
    {
      voiceText: 'Üstüne ve altına küçük yüzgeçler çizelim.',
      paths: [
        { d: 'M 116,100 Q 138,62 168,98' },
        { d: 'M 122,200 Q 138,232 158,198' },
      ],
    },
    {
      voiceText: 'Yanak çizgisini ve gülen ağzını yapalım.',
      paths: [
        { d: 'M 118,122 Q 132,150 118,178' },
        { d: 'M 72,160 Q 86,174 102,164' },
      ],
    },
    {
      voiceText: 'Kocaman sevimli bir göz çizelim.',
      paths: [
        { d: 'M 88,136 A 11,11 0 1,0 110,136 A 11,11 0 1,0 88,136 Z' },
        { d: 'M 93,136 A 5,5 0 1,0 103,136 A 5,5 0 1,0 93,136 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Pullarını ve su baloncuklarını ekleyelim. Çok güzel oldu!',
      paths: [
        { d: 'M 142,130 Q 154,142 142,154' },
        { d: 'M 142,154 Q 154,166 142,178' },
        { d: 'M 164,142 Q 176,154 164,166' },
        { d: 'M 44,126 A 8,8 0 1,0 60,126 A 8,8 0 1,0 44,126 Z' },
        { d: 'M 36,96 A 5,5 0 1,0 46,96 A 5,5 0 1,0 36,96 Z' },
      ],
    },
  ],
};

export default balik;
