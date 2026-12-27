const dondurma = {
  id: 'dondurma',
  name: 'Dondurma',
  order: 44,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FDF2F8',
  accentColor: '#DB2777',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 105,145 L 195,145 L 150,250 Z', fill: '#FDE68A' },
    { d: 'M 118,108 A 32,30 0 1,1 182,108 Z', fill: '#A7F3D0' },
    { d: 'M 105,145 A 45,40 0 0,1 195,145 Q 172,156 150,145 Q 128,156 105,145 Z', fill: '#F9A8D4' },
    { d: 'M 139,68 A 11,11 0 1,0 161,68 A 11,11 0 1,0 139,68 Z', fill: '#F43F5E' }
  ],
  steps: [
    {
      voiceText: 'Önce dondurmamızın üçgen külahını çizelim.',
      paths: [
        { d: 'M 105,145 L 195,145 L 150,250 Z' }
      ]
    },
    {
      voiceText: 'Külahın üstüne çapraz çizgiler ekleyelim.',
      paths: [
        { d: 'M 120,145 L 165,215' },
        { d: 'M 145,145 L 180,180' },
        { d: 'M 180,145 L 135,215' },
        { d: 'M 155,145 L 120,180' }
      ]
    },
    {
      voiceText: 'Şimdi büyük çilekli dondurma topunu koyalım.',
      paths: [
        { d: 'M 105,145 A 45,40 0 0,1 195,145' },
        { d: 'M 105,145 Q 128,156 150,145 Q 172,156 195,145' }
      ]
    },
    {
      voiceText: 'Üstüne bir top daha naneli dondurma ekleyelim.',
      paths: [
        { d: 'M 118,108 A 32,30 0 1,1 182,108' }
      ]
    },
    {
      voiceText: 'Tepesine kirazını ve tatlı yüzünü çizdik, harikasın!',
      paths: [
        { d: 'M 139,68 A 11,11 0 1,0 161,68 A 11,11 0 1,0 139,68 Z' },
        { d: 'M 150,57 Q 156,45 166,46' },
        { d: 'M 132,126 A 3,3 0 1,0 138,126 A 3,3 0 1,0 132,126 Z', isFilled: true },
        { d: 'M 162,126 A 3,3 0 1,0 168,126 A 3,3 0 1,0 162,126 Z', isFilled: true },
        { d: 'M 143,134 Q 150,141 157,134' }
      ]
    }
  ]
};

export default dondurma;
