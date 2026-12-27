const kupa = {
  id: 'kupa',
  name: 'Kupa',
  order: 42,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FCE7F3',
  accentColor: '#EC4899',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 65,224 A 80,16 0 1,0 225,224 A 80,16 0 1,0 65,224 Z', fill: '#FBCFE8' },
    { d: 'M 85,95 L 205,95 L 205,190 A 60,40 0 0,1 85,190 Z', fill: '#F9A8D4' },
    { d: 'M 85,95 A 60,14 0 1,0 205,95 A 60,14 0 1,0 85,95 Z', fill: '#92400E', opacity: 0.7 },
    { d: 'M 145,180 C 125,165 118,145 132,138 C 140,134 145,142 145,146 C 145,142 150,134 158,138 C 172,145 165,165 145,180 Z', fill: '#F43F5E' }
  ],
  steps: [
    {
      voiceText: 'Önce kupamızın yuvarlak altlı gövdesini çizelim.',
      paths: [
        { d: 'M 85,95 L 205,95 L 205,190 A 60,40 0 0,1 85,190 Z' }
      ]
    },
    {
      voiceText: 'Şimdi üst kısmına oval ağzını yapalım.',
      paths: [
        { d: 'M 85,95 A 60,14 0 1,0 205,95 A 60,14 0 1,0 85,95 Z' }
      ]
    },
    {
      voiceText: 'Sağ tarafına tutmak için kıvrık kulpunu çizelim.',
      paths: [
        { d: 'M 205,118 C 248,118 248,178 205,178' },
        { d: 'M 205,132 C 232,132 232,164 205,164' }
      ]
    },
    {
      voiceText: 'Kupamızın altına güzel bir tabak ekleyelim.',
      paths: [
        { d: 'M 85,212 C 58,217 58,233 88,238 A 72,14 0 0,0 202,238 C 232,233 232,217 205,212' }
      ]
    },
    {
      voiceText: 'Önüne de tatlı bir kalp çizdik, harikasın!',
      paths: [
        { d: 'M 145,180 C 125,165 118,145 132,138 C 140,134 145,142 145,146 C 145,142 150,134 158,138 C 172,145 165,165 145,180 Z' }
      ]
    }
  ]
};

export default kupa;
