const hediye = {
  id: 'hediye',
  name: 'Hediye Kutusu',
  order: 48,
  category: 'esya',
  difficulty: 1,
  cardBg: '#F3E8FF',
  accentColor: '#9333EA',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 75,125 L 225,125 L 225,245 L 75,245 Z', fill: '#D8B4FE' },
    { d: 'M 65,100 L 235,100 L 235,125 L 65,125 Z', fill: '#C084FC' },
    { d: 'M 75,172 L 225,172 L 225,198 L 75,198 Z', fill: '#F472B6' },
    { d: 'M 135,100 L 165,100 L 165,245 L 135,245 Z', fill: '#F472B6' },
    { d: 'M 150,100 C 120,60 85,68 95,92 C 102,106 132,102 150,100 Z', fill: '#F472B6' },
    { d: 'M 150,100 C 180,60 215,68 205,92 C 198,106 168,102 150,100 Z', fill: '#F472B6' },
    { d: 'M 141,96 A 9,9 0 1,0 159,96 A 9,9 0 1,0 141,96 Z', fill: '#FBBF24' }
  ],
  steps: [
    {
      voiceText: 'Önce hediye kutusunun büyük kare gövdesini çizelim.',
      paths: [
        { d: 'M 75,125 L 225,125 L 225,245 L 75,245 Z' }
      ]
    },
    {
      voiceText: 'Üstüne kutudan biraz daha geniş kapağını oturtalım.',
      paths: [
        { d: 'M 65,100 L 235,100 L 235,125 L 65,125 Z' }
      ]
    },
    {
      voiceText: 'Kutunun ortasından aşağı dikey kurdele geçirelim.',
      paths: [
        { d: 'M 135,100 L 135,245' },
        { d: 'M 165,100 L 165,245' }
      ]
    },
    {
      voiceText: 'Şimdi de yanlamasına yatay kurdelesini ekleyelim.',
      paths: [
        { d: 'M 75,172 L 225,172' },
        { d: 'M 75,198 L 225,198' }
      ]
    },
    {
      voiceText: 'Kapağın tepesine kocaman bir fiyonk bağladık, çok güzel oldu!',
      paths: [
        { d: 'M 150,100 C 120,60 85,68 95,92 C 102,106 132,102 150,100 Z' },
        { d: 'M 150,100 C 180,60 215,68 205,92 C 198,106 168,102 150,100 Z' },
        { d: 'M 141,96 A 9,9 0 1,0 159,96 A 9,9 0 1,0 141,96 Z' }
      ]
    }
  ]
};

export default hediye;
