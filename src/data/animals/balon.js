const balon = {
  id: 'balon',
  name: 'Balon',
  order: 45,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 150,52 C 95,52 75,105 90,152 C 100,182 128,202 150,206 C 172,202 200,182 210,152 C 225,105 205,52 150,52 Z', fill: '#FCA5A5' },
    { d: 'M 143,215 L 150,206 L 157,215 Z', fill: '#F87171' },
    { d: 'M 110,136 A 7,5 0 1,0 124,136 A 7,5 0 1,0 110,136 Z', fill: '#FB7185', opacity: 0.6 },
    { d: 'M 176,136 A 7,5 0 1,0 190,136 A 7,5 0 1,0 176,136 Z', fill: '#FB7185', opacity: 0.6 }
  ],
  steps: [
    {
      voiceText: 'Önce büyük ve tombul balonumuzu çizelim.',
      paths: [
        { d: 'M 150,52 C 95,52 75,105 90,152 C 100,182 128,202 150,206 C 172,202 200,182 210,152 C 225,105 205,52 150,52 Z' }
      ]
    },
    {
      voiceText: 'Altına balonun minik üçgen düğümünü yapalım.',
      paths: [
        { d: 'M 143,215 L 150,206 L 157,215 Z' }
      ]
    },
    {
      voiceText: 'Düğümden aşağı kıvrımlı ipini uzatalım.',
      paths: [
        { d: 'M 150,215 Q 165,228 145,238 Q 130,248 152,256' }
      ]
    },
    {
      voiceText: 'Balonun kenarına parlak bir ışık çizgisi ekleyelim.',
      paths: [
        { d: 'M 112,82 Q 100,98 103,118' }
      ]
    },
    {
      voiceText: 'Balonumuza mutlu bir yüz çizdik, çok güzel oldu!',
      paths: [
        { d: 'M 126,120 A 4,4 0 1,0 134,120 A 4,4 0 1,0 126,120 Z', isFilled: true },
        { d: 'M 166,120 A 4,4 0 1,0 174,120 A 4,4 0 1,0 166,120 Z', isFilled: true },
        { d: 'M 140,132 Q 150,144 160,132' }
      ]
    }
  ]
};

export default balon;
