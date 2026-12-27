const sicakbalon = {
  id: 'sicakbalon',
  name: 'Sıcak Hava Balonu',
  order: 54,
  category: 'arac',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#EA580C',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 150,45 C 205,45 225,85 225,120 C 225,155 182,182 172,195 L 128,195 C 118,182 75,155 75,120 C 75,85 95,45 150,45 Z',
      fill: '#FB923C',
    },
    {
      d: 'M 150,45 C 178,45 192,85 192,120 C 192,155 170,182 162,195 L 138,195 C 130,182 108,155 108,120 C 108,85 122,45 150,45 Z',
      fill: '#FDE047',
    },
    {
      d: 'M 150,45 C 178,45 192,85 192,120 C 192,155 170,182 162,195 L 150,195 Z',
      fill: '#F87171',
    },
    {
      d: 'M 128,218 L 172,218 L 167,252 Q 166,255 162,255 L 138,255 Q 134,255 133,252 Z',
      fill: '#D97706',
    },
    {
      d: 'M 128,218 L 172,218 L 172,226 L 128,226 Z',
      fill: '#F59E0B',
    },
  ],
  steps: [
    {
      voiceText: 'Önce büyük ve yuvarlak balonu çizelim!',
      paths: [
        {
          d: 'M 150,45 C 205,45 225,85 225,120 C 225,155 182,182 172,195 L 128,195 C 118,182 75,155 75,120 C 75,85 95,45 150,45 Z',
        },
      ],
    },
    {
      voiceText: 'Balonun üstüne renkli dilim çizgileri çekelim!',
      paths: [
        { d: 'M 150,45 C 122,45 108,85 108,120 C 108,155 130,182 138,195' },
        { d: 'M 150,45 L 150,195' },
        { d: 'M 150,45 C 178,45 192,85 192,120 C 192,155 170,182 162,195' },
      ],
    },
    {
      voiceText: 'Sepeti tutacak iki sağlam ip çizelim!',
      paths: [
        { d: 'M 132,195 L 135,218' },
        { d: 'M 168,195 L 165,218' },
      ],
    },
    {
      voiceText: 'Şimdi iplerin ucuna sevimli sepeti çizelim!',
      paths: [
        {
          d: 'M 128,218 L 172,218 L 167,252 Q 166,255 162,255 L 138,255 Q 134,255 133,252 Z',
        },
      ],
    },
    {
      voiceText: 'Sepetin kenar çizgisini de yapalım! Süpersin!',
      paths: [{ d: 'M 128,226 L 172,226' }],
    },
  ],
};

export default sicakbalon;
