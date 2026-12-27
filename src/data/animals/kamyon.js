const kamyon = {
  id: 'kamyon',
  name: 'Damperli Kamyon',
  order: 96,
  category: 'arac',
  difficulty: 2,
  cardBg: '#FEF9C3',
  accentColor: '#EAB308',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 50,182 L 242,182 L 242,194 L 50,194 Z',
      fill: '#64748B'
    },
    {
      d: 'M 52,188 L 52,144 L 66,114 Q 68,110 74,110 L 118,110 L 118,188 Z',
      fill: '#FACC15'
    },
    {
      d: 'M 122,182 L 122,102 L 106,102 L 106,94 L 244,94 Q 252,94 250,104 L 238,182 Z',
      fill: '#FDE047'
    },
    {
      d: 'M 64,144 L 74,118 L 108,118 L 108,144 Z',
      fill: '#BAE6FD'
    },
    {
      d: 'M 48,162 L 54,162 L 54,174 L 48,174 Z',
      fill: '#FEF08A'
    },
    {
      d: 'M 60,196 A 28,28 0 1,0 116,196 A 28,28 0 1,0 60,196 Z',
      fill: '#334155'
    },
    {
      d: 'M 74,196 A 14,14 0 1,0 102,196 A 14,14 0 1,0 74,196 Z',
      fill: '#CBD5E1'
    },
    {
      d: 'M 174,196 A 28,28 0 1,0 230,196 A 28,28 0 1,0 174,196 Z',
      fill: '#334155'
    },
    {
      d: 'M 188,196 A 14,14 0 1,0 216,196 A 14,14 0 1,0 188,196 Z',
      fill: '#CBD5E1'
    }
  ],
  steps: [
    {
      voiceText: 'Önce kamyonun ön sürücü kabinini çizelim!',
      paths: [
        {
          d: 'M 52,188 L 52,144 L 66,114 Q 68,110 74,110 L 118,110 L 118,188 Z'
        }
      ]
    },
    {
      voiceText: 'Şimdi arkasına kocaman damper kasasını yapalım!',
      paths: [
        {
          d: 'M 122,182 L 122,102 L 106,102 L 106,94 L 244,94 Q 252,94 250,104 L 238,182 Z'
        }
      ]
    },
    {
      voiceText: 'Altına sağlam şasi çubuğunu ekleyelim!',
      paths: [
        {
          d: 'M 50,182 L 242,182 L 242,194 L 50,194 Z'
        }
      ]
    },
    {
      voiceText: 'Kocaman iki kalın tekerlek çizelim!',
      paths: [
        { d: 'M 60,196 A 28,28 0 1,0 116,196 A 28,28 0 1,0 60,196 Z' },
        { d: 'M 174,196 A 28,28 0 1,0 230,196 A 28,28 0 1,0 174,196 Z' }
      ]
    },
    {
      voiceText: 'Tekerleklerin ortasına jantlarını da yapalım!',
      paths: [
        { d: 'M 74,196 A 14,14 0 1,0 102,196 A 14,14 0 1,0 74,196 Z' },
        { d: 'M 83,196 A 5,5 0 1,0 93,196 A 5,5 0 1,0 83,196 Z', isFilled: true },
        { d: 'M 188,196 A 14,14 0 1,0 216,196 A 14,14 0 1,0 188,196 Z' },
        { d: 'M 197,196 A 5,5 0 1,0 207,196 A 5,5 0 1,0 197,196 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Camını ve kasasının çizgilerini ekleyelim, çok güzel oldu!',
      paths: [
        { d: 'M 64,144 L 74,118 L 108,118 L 108,144 Z' },
        { d: 'M 48,162 L 54,162 L 54,174 L 48,174 Z' },
        { d: 'M 162,104 L 162,174' },
        { d: 'M 202,104 L 202,174' }
      ]
    }
  ]
};

export default kamyon;
