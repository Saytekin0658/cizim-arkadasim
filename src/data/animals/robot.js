const robot = {
  id: 'robot',
  name: 'Robot',
  order: 46,
  category: 'esya',
  difficulty: 2,
  cardBg: '#E0E7FF',
  accentColor: '#6366F1',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 144,49 A 6,6 0 1,0 156,49 A 6,6 0 1,0 144,49 Z', fill: '#FACC15' },
    { d: 'M 93,90 L 105,90 L 105,110 L 93,110 Z', fill: '#A5B4FC' },
    { d: 'M 195,90 L 207,90 L 207,110 L 195,110 Z', fill: '#A5B4FC' },
    { d: 'M 105,72 L 195,72 L 195,128 L 105,128 Z', fill: '#C7D2FE' },
    { d: 'M 138,128 L 162,128 L 162,138 L 138,138 Z', fill: '#94A3B8' },
    { d: 'M 92,150 L 65,150 L 65,190 L 77,190 L 77,164 L 92,164 Z', fill: '#A5B4FC' },
    { d: 'M 208,150 L 235,150 L 235,190 L 223,190 L 223,164 L 208,164 Z', fill: '#A5B4FC' },
    { d: 'M 115,215 L 115,245 L 102,245 L 102,254 L 135,254 L 135,215 Z', fill: '#A5B4FC' },
    { d: 'M 165,215 L 165,254 L 198,254 L 198,245 L 185,245 L 185,215 Z', fill: '#A5B4FC' },
    { d: 'M 92,138 L 208,138 L 208,215 L 92,215 Z', fill: '#C7D2FE' },
    { d: 'M 115,155 L 185,155 L 185,195 L 115,195 Z', fill: '#E0F2FE' }
  ],
  steps: [
    {
      voiceText: 'Önce robotun kare kafasını ve tepesindeki antenini çizelim.',
      paths: [
        { d: 'M 105,72 L 195,72 L 195,128 L 105,128 Z' },
        { d: 'M 150,72 L 150,55' },
        { d: 'M 144,49 A 6,6 0 1,0 156,49 A 6,6 0 1,0 144,49 Z' }
      ]
    },
    {
      voiceText: 'Boynunu ve büyük kare gövdesini ekleyelim.',
      paths: [
        { d: 'M 138,128 L 138,138' },
        { d: 'M 162,128 L 162,138' },
        { d: 'M 92,138 L 208,138 L 208,215 L 92,215 Z' }
      ]
    },
    {
      voiceText: 'Şimdi iki kolunu ve sağlam bacaklarını çizelim.',
      paths: [
        { d: 'M 92,150 L 65,150 L 65,190 L 77,190 L 77,164 L 92,164' },
        { d: 'M 208,150 L 235,150 L 235,190 L 223,190 L 223,164 L 208,164' },
        { d: 'M 115,215 L 115,245 L 102,245 L 102,254 L 135,254 L 135,215' },
        { d: 'M 165,215 L 165,254 L 198,254 L 198,245 L 185,245 L 185,215' }
      ]
    },
    {
      voiceText: 'Kafasına kulaklarını, göğsüne de ekranını yapalım.',
      paths: [
        { d: 'M 105,90 L 93,90 L 93,110 L 105,110' },
        { d: 'M 195,90 L 207,90 L 207,110 L 195,110' },
        { d: 'M 115,155 L 185,155 L 185,195 L 115,195 Z' }
      ]
    },
    {
      voiceText: 'Ekranın içine zikzaklı enerji çizgisi çizelim.',
      paths: [
        { d: 'M 122,175 L 135,175 L 143,163 L 155,187 L 163,175 L 178,175' }
      ]
    },
    {
      voiceText: 'Gözlerini ve gülümseyen ağzını ekledik, harikasın!',
      paths: [
        { d: 'M 123,95 A 7,7 0 1,0 137,95 A 7,7 0 1,0 123,95 Z', isFilled: true },
        { d: 'M 163,95 A 7,7 0 1,0 177,95 A 7,7 0 1,0 163,95 Z', isFilled: true },
        { d: 'M 132,114 Q 150,122 168,114' }
      ]
    }
  ]
};

export default robot;
