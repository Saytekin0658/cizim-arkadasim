const canta = {
  id: 'canta',
  name: 'Okul Çantası',
  order: 89,
  category: 'esya',
  difficulty: 1,
  cardBg: '#DBEAFE',
  accentColor: '#2563EB',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 78,164 L 62,164 Q 54,164 54,174 L 54,218 Q 54,228 64,228 L 78,228 Z',
      fill: '#93C5FD',
    },
    {
      d: 'M 222,164 L 238,164 Q 246,164 246,174 L 246,218 Q 246,228 236,228 L 222,228 Z',
      fill: '#93C5FD',
    },
    {
      d: 'M 105,78 L 195,78 Q 222,78 222,108 L 222,218 Q 222,242 198,242 L 102,242 Q 78,242 78,218 L 78,108 Q 78,78 105,78 Z',
      fill: '#60A5FA',
    },
    {
      d: 'M 110,162 L 190,162 Q 202,162 202,174 L 202,216 Q 202,228 190,228 L 110,228 Q 98,228 98,216 L 98,174 Q 98,162 110,162 Z',
      fill: '#BFDBFE',
    },
    {
      d: 'M 150,92 L 155,104 L 167,105 L 158,113 L 161,125 L 150,118 L 139,125 L 142,113 L 133,105 L 145,104 Z',
      fill: '#FACC15',
    },
  ],
  steps: [
    {
      voiceText: 'Önce okul çantasının büyük gövdesini çizelim!',
      paths: [
        {
          d: 'M 105,78 L 195,78 Q 222,78 222,108 L 222,218 Q 222,242 198,242 L 102,242 Q 78,242 78,218 L 78,108 Q 78,78 105,78 Z',
        },
      ],
    },
    {
      voiceText: 'Üstüne tutma sapını ekleyelim!',
      paths: [
        {
          d: 'M 126,78 L 126,60 Q 126,48 150,48 Q 174,48 174,60 L 174,78',
        },
      ],
    },
    {
      voiceText: 'İki yanına suluk koymak için cepler çizelim!',
      paths: [
        { d: 'M 78,164 L 62,164 Q 54,164 54,174 L 54,218 Q 54,228 64,228 L 78,228' },
        { d: 'M 222,164 L 238,164 Q 246,164 246,174 L 246,218 Q 246,228 236,228 L 222,228' },
      ],
    },
    {
      voiceText: 'Üst kapağının kıvrımlı çizgisini çekelim!',
      paths: [
        { d: 'M 78,134 Q 150,150 222,134' },
      ],
    },
    {
      voiceText: 'Önüne fermuarlı bir cep çizelim!',
      paths: [
        {
          d: 'M 110,162 L 190,162 Q 202,162 202,174 L 202,216 Q 202,228 190,228 L 110,228 Q 98,228 98,216 L 98,174 Q 98,162 110,162 Z',
        },
        { d: 'M 104,176 L 196,176' },
        { d: 'M 150,176 L 150,186' },
      ],
    },
    {
      voiceText: 'Çantaya parlak bir yıldız rozeti çiz, çok güzel oldu!',
      paths: [
        {
          d: 'M 150,92 L 155,104 L 167,105 L 158,113 L 161,125 L 150,118 L 139,125 L 142,113 L 133,105 L 145,104 Z',
        },
      ],
    },
  ],
};

export default canta;
