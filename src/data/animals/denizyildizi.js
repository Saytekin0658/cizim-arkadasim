const denizyildizi = {
  id: 'denizyildizi',
  name: 'Deniz Yıldızı',
  order: 66,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FFEDD5',
  accentColor: '#F97316',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 124,119 Q 142,60 150,60 Q 158,60 176,119 Q 238,118 240,126 Q 242,134 192,169 Q 214,226 206,232 Q 198,238 150,199 Q 102,238 94,232 Q 86,226 108,169 Q 58,134 60,126 Q 62,118 124,119 Z', fill: '#FDBA74' },
    { d: 'M 118,155 A 32,32 0 1,0 182,155 A 32,32 0 1,0 118,155 Z', fill: '#FEF08A', opacity: 0.7 },
    { d: 'M 118,156 A 6,6 0 1,0 130,156 A 6,6 0 1,0 118,156 Z', fill: '#FB7185', opacity: 0.7 },
    { d: 'M 170,156 A 6,6 0 1,0 182,156 A 6,6 0 1,0 170,156 Z', fill: '#FB7185', opacity: 0.7 }
  ],
  steps: [
    {
      voiceText: 'Beş kollu yumuşacık bir deniz yıldızı çizelim!',
      paths: [
        { d: 'M 124,119 Q 142,60 150,60 Q 158,60 176,119 Q 238,118 240,126 Q 242,134 192,169 Q 214,226 206,232 Q 198,238 150,199 Q 102,238 94,232 Q 86,226 108,169 Q 58,134 60,126 Q 62,118 124,119 Z' }
      ]
    },
    {
      voiceText: 'Ortasına iki sevimli göz yapalım.',
      paths: [
        { d: 'M 129.5,146 A 5.5,5.5 0 1,0 140.5,146 A 5.5,5.5 0 1,0 129.5,146 Z', isFilled: true },
        { d: 'M 159.5,146 A 5.5,5.5 0 1,0 170.5,146 A 5.5,5.5 0 1,0 159.5,146 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Şimdi mutlu bir gülümseme ekleyelim!',
      paths: [
        { d: 'M 136,162 Q 150,176 164,162' }
      ]
    },
    {
      voiceText: 'Üstteki üç koluna küçük benekler konduralım.',
      paths: [
        { d: 'M 145,92 A 5,5 0 1,0 155,92 A 5,5 0 1,0 145,92 Z', isFilled: true },
        { d: 'M 146.5,108 A 3.5,3.5 0 1,0 153.5,108 A 3.5,3.5 0 1,0 146.5,108 Z', isFilled: true },
        { d: 'M 207,132 A 5,5 0 1,0 217,132 A 5,5 0 1,0 207,132 Z', isFilled: true },
        { d: 'M 83,132 A 5,5 0 1,0 93,132 A 5,5 0 1,0 83,132 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Alttaki kollarına da benekler yapalım, çok güzel oldu!',
      paths: [
        { d: 'M 185,206 A 5,5 0 1,0 195,206 A 5,5 0 1,0 185,206 Z', isFilled: true },
        { d: 'M 174.5,192 A 3.5,3.5 0 1,0 181.5,192 A 3.5,3.5 0 1,0 174.5,192 Z', isFilled: true },
        { d: 'M 105,206 A 5,5 0 1,0 115,206 A 5,5 0 1,0 105,206 Z', isFilled: true },
        { d: 'M 118.5,192 A 3.5,3.5 0 1,0 125.5,192 A 3.5,3.5 0 1,0 118.5,192 Z', isFilled: true }
      ]
    }
  ]
};

export default denizyildizi;
