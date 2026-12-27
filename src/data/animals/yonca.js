const yonca = {
  id: 'yonca',
  name: 'Yonca',
  order: 38,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#ECFCCB',
  accentColor: '#65A30D',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 150,126 C 122,102 122,58 150,76 C 178,58 178,102 150,126 Z', fill: '#84CC16' },
    { d: 'M 150,126 C 126,98 82,98 100,126 C 82,154 126,154 150,126 Z', fill: '#A3E635' },
    { d: 'M 150,126 C 174,98 218,98 200,126 C 218,154 174,154 150,126 Z', fill: '#A3E635' },
    { d: 'M 150,126 C 122,150 122,194 150,176 C 178,194 178,150 150,126 Z', fill: '#84CC16' },
  ],
  steps: [
    {
      voiceText: 'Önce yoncanın üstteki kalp şeklindeki yaprağını çizelim.',
      paths: [
        { d: 'M 150,126 C 122,102 122,58 150,76 C 178,58 178,102 150,126 Z' },
      ],
    },
    {
      voiceText: 'Şimdi sol yanına bir yaprak daha çizelim.',
      paths: [
        { d: 'M 150,126 C 126,98 82,98 100,126 C 82,154 126,154 150,126 Z' },
      ],
    },
    {
      voiceText: 'Sağ yanına üçüncü yaprağı ekleyelim.',
      paths: [
        { d: 'M 150,126 C 174,98 218,98 200,126 C 218,154 174,154 150,126 Z' },
      ],
    },
    {
      voiceText: 'Altına dördüncü şanslı yaprağı çizelim.',
      paths: [
        { d: 'M 150,126 C 122,150 122,194 150,176 C 178,194 178,150 150,126 Z' },
      ],
    },
    {
      voiceText: 'Aşağıya doğru kıvrımlı yeşil sapını çizelim.',
      paths: [
        { d: 'M 150,126 Q 152,210 176,252' },
      ],
    },
    {
      voiceText: 'Yaprakların ortasına çizgiler ekledik, çok güzel oldu!',
      paths: [
        { d: 'M 150,126 L 150,94' },
        { d: 'M 150,126 L 118,126' },
        { d: 'M 150,126 L 182,126' },
        { d: 'M 150,126 L 150,156' },
      ],
    },
  ],
};

export default yonca;
