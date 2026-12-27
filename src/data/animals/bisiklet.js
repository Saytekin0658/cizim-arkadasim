const bisiklet = {
  id: 'bisiklet',
  name: 'Bisiklet',
  order: 97,
  category: 'arac',
  difficulty: 2,
  cardBg: '#DCFCE7',
  accentColor: '#16A34A',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 48,182 A 40,40 0 1,0 128,182 A 40,40 0 1,0 48,182 Z',
      fill: '#E2E8F0',
      opacity: 0.55
    },
    {
      d: 'M 172,182 A 40,40 0 1,0 252,182 A 40,40 0 1,0 172,182 Z',
      fill: '#E2E8F0',
      opacity: 0.55
    },
    {
      d: 'M 58,182 A 30,30 0 1,0 118,182 A 30,30 0 1,0 58,182 Z',
      fill: '#FFFFFF'
    },
    {
      d: 'M 182,182 A 30,30 0 1,0 242,182 A 30,30 0 1,0 182,182 Z',
      fill: '#FFFFFF'
    },
    {
      d: 'M 68,104 L 102,104 L 98,132 L 72,132 Z',
      fill: '#FDE68A'
    },
    {
      d: 'M 148,108 Q 164,102 180,108 Q 182,114 164,114 Q 148,114 148,108 Z',
      fill: '#475569'
    },
    {
      d: 'M 138,182 A 10,10 0 1,0 158,182 A 10,10 0 1,0 138,182 Z',
      fill: '#4ADE80'
    }
  ],
  steps: [
    {
      voiceText: 'Önce bisikletin iki büyük tekerleğini çizelim!',
      paths: [
        { d: 'M 48,182 A 40,40 0 1,0 128,182 A 40,40 0 1,0 48,182 Z' },
        { d: 'M 172,182 A 40,40 0 1,0 252,182 A 40,40 0 1,0 172,182 Z' }
      ]
    },
    {
      voiceText: 'Tekerleklerin iç çemberlerini ve merkezlerini yapalım!',
      paths: [
        { d: 'M 58,182 A 30,30 0 1,0 118,182 A 30,30 0 1,0 58,182 Z' },
        { d: 'M 82,182 A 6,6 0 1,0 94,182 A 6,6 0 1,0 82,182 Z', isFilled: true },
        { d: 'M 182,182 A 30,30 0 1,0 242,182 A 30,30 0 1,0 182,182 Z' },
        { d: 'M 206,182 A 6,6 0 1,0 218,182 A 6,6 0 1,0 206,182 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Tekerlekleri birleştiren üçgen gövdesini çizelim!',
      paths: [
        { d: 'M 88,182 L 108,118' },
        { d: 'M 105,126 L 160,126 L 148,182 Z' },
        { d: 'M 148,182 L 212,182 L 160,126' }
      ]
    },
    {
      voiceText: 'Oturacağı selesini ve pedalını ekleyelim!',
      paths: [
        { d: 'M 160,126 L 164,112' },
        { d: 'M 148,108 Q 164,102 180,108 Q 182,114 164,114 Q 148,114 148,108 Z' },
        { d: 'M 138,182 A 10,10 0 1,0 158,182 A 10,10 0 1,0 138,182 Z' },
        { d: 'M 148,182 L 140,198' },
        { d: 'M 133,198 L 147,198' }
      ]
    },
    {
      voiceText: 'Tutacağı kıvrımlı gidonunu çizelim!',
      paths: [
        { d: 'M 108,118 L 112,98' },
        { d: 'M 112,98 Q 124,92 132,100' },
        { d: 'M 112,98 L 98,104' }
      ]
    },
    {
      voiceText: 'Önüne sevimli bir sepet yapalım, harika oldu!',
      paths: [
        { d: 'M 68,104 L 102,104 L 98,132 L 72,132 Z' },
        { d: 'M 70,118 L 100,118' }
      ]
    }
  ]
};

export default bisiklet;
