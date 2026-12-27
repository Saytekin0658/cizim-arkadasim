const kalem = {
  id: 'kalem',
  name: 'Kalem',
  order: 40,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FEF9C3',
  accentColor: '#EAB308',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 120,78 L 120,60 A 30,14 0 0,1 180,60 L 180,78 Z', fill: '#FDA4AF' },
    { d: 'M 120,78 L 180,78 L 180,95 L 120,95 Z', fill: '#CBD5E1' },
    { d: 'M 120,95 L 180,95 L 180,215 L 120,215 Z', fill: '#FDE047' },
    { d: 'M 120,215 L 150,255 L 180,215 Z', fill: '#FDE68A' },
    { d: 'M 141,243 L 159,243 L 150,255 Z', fill: '#334155' }
  ],
  steps: [
    {
      voiceText: 'Önce kalemin uzun gövdesini çizelim.',
      paths: [
        { d: 'M 120,95 L 180,95 L 180,215 L 120,215 Z' }
      ]
    },
    {
      voiceText: 'Altına sivri ucunu ve siyah kurşununu ekleyelim.',
      paths: [
        { d: 'M 120,215 L 150,255 L 180,215' },
        { d: 'M 141,243 L 159,243' }
      ]
    },
    {
      voiceText: 'Üstüne silgiyi tutan metal halkayı çizelim.',
      paths: [
        { d: 'M 120,95 L 120,78 L 180,78 L 180,95' }
      ]
    },
    {
      voiceText: 'Şimdi de en tepeye yumuşak silgisini yapalım.',
      paths: [
        { d: 'M 120,78 L 120,60 A 30,14 0 0,1 180,60 L 180,78' }
      ]
    },
    {
      voiceText: 'Gövdeye iki tane düz çizgi ekleyelim.',
      paths: [
        { d: 'M 140,95 L 140,215' },
        { d: 'M 160,95 L 160,215' }
      ]
    },
    {
      voiceText: 'Kalemimize gülümseyen bir yüz çizdik, çok güzel oldu!',
      paths: [
        { d: 'M 129,145 A 3,3 0 1,0 135,145 A 3,3 0 1,0 129,145 Z', isFilled: true },
        { d: 'M 165,145 A 3,3 0 1,0 171,145 A 3,3 0 1,0 165,145 Z', isFilled: true },
        { d: 'M 143,155 Q 150,164 157,155' }
      ]
    }
  ]
};

export default kalem;
