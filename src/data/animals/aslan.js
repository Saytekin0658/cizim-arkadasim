const aslan = {
  id: 'aslan',
  name: 'Aslan',
  order: 20,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#EA580C',
  viewBox: '0 0 300 300',
  fills: [
    // Bacaklar
    { d: 'M 135,210 L 135,244 C 135,250 154,250 154,244 L 154,212 Z', fill: '#FBBF24' },
    { d: 'M 188,210 L 188,244 C 188,250 208,250 208,244 L 208,208 Z', fill: '#FBBF24' },
    // Gövde
    { d: 'M 145,148 C 190,140 222,162 218,200 C 216,214 195,216 145,214 C 130,214 126,185 135,165 Z', fill: '#FCD34D' },
    // Kuyruk püskülü
    { d: 'M 244,128 C 236,118 244,108 252,118 C 256,125 248,130 244,128 Z', fill: '#EA580C' },
    // Yele
    { d: 'M 115,74 C 132,70 144,82 152,86 C 166,90 170,108 166,122 C 174,136 164,154 150,158 C 144,174 126,182 115,176 C 104,182 86,174 80,158 C 66,154 56,136 64,122 C 60,108 64,90 78,86 C 86,82 98,70 115,74 Z', fill: '#F97316' },
    // Kulaklar
    { d: 'M 84,104 C 76,86 96,82 100,98 Z', fill: '#FCD34D' },
    { d: 'M 146,104 C 154,86 134,82 130,98 Z', fill: '#FCD34D' },
    // Kafa
    { d: 'M 81,130 A 34,34 0 1,0 149,130 A 34,34 0 1,0 81,130 Z', fill: '#FDE047' }
  ],
  steps: [
    {
      voiceText: 'Aslanın pofuduk yelesini çizelim.',
      paths: [
        { d: 'M 115,74 C 132,70 144,82 152,86 C 166,90 170,108 166,122 C 174,136 164,154 150,158 C 144,174 126,182 115,176 C 104,182 86,174 80,158 C 66,154 56,136 64,122 C 60,108 64,90 78,86 C 86,82 98,70 115,74 Z' }
      ]
    },
    {
      voiceText: 'Yelenin ortasına yuvarlak kafasını ve kulaklarını ekleyelim.',
      paths: [
        { d: 'M 81,130 A 34,34 0 1,0 149,130 A 34,34 0 1,0 81,130 Z' },
        { d: 'M 84,104 C 76,86 96,82 100,98' },
        { d: 'M 146,104 C 154,86 134,82 130,98' }
      ]
    },
    {
      voiceText: 'Yanına gövdesini çizelim.',
      paths: [
        { d: 'M 145,148 C 190,140 222,162 218,200 C 216,214 195,216 145,214 C 130,214 126,185 135,165' }
      ]
    },
    {
      voiceText: 'Altına iki bacak yapalım.',
      paths: [
        { d: 'M 135,210 L 135,244 C 135,250 154,250 154,244 L 154,212' },
        { d: 'M 188,210 L 188,244 C 188,250 208,250 208,244 L 208,208' }
      ]
    },
    {
      voiceText: 'Arkasına püsküllü kuyruğunu ekleyelim.',
      paths: [
        { d: 'M 218,175 Q 248,155 244,128' },
        { d: 'M 244,128 C 236,118 244,108 252,118 C 256,125 248,130 244,128 Z' }
      ]
    },
    {
      voiceText: 'İki göz ve minik üçgen burnunu çizelim.',
      paths: [
        { d: 'M 97.5,124 A 4.5,4.5 0 1,0 106.5,124 A 4.5,4.5 0 1,0 97.5,124 Z', isFilled: true },
        { d: 'M 123.5,124 A 4.5,4.5 0 1,0 132.5,124 A 4.5,4.5 0 1,0 123.5,124 Z', isFilled: true },
        { d: 'M 109,134 L 121,134 L 115,142 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Sevimli ağzını yapalım, harikasın!',
      paths: [
        { d: 'M 115,142 L 115,148' },
        { d: 'M 105,148 Q 110,154 115,148 Q 120,154 125,148' }
      ]
    }
  ]
};

export default aslan;
