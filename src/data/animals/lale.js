const lale = {
  id: 'lale',
  name: 'Lale',
  order: 30,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#FCE7F3',
  accentColor: '#EC4899',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 150,256 C 110,235 96,190 108,165 C 124,185 136,220 150,248 Z', fill: '#86EFAC' },
    { d: 'M 150,256 C 190,235 204,190 192,165 C 176,185 164,220 150,248 Z', fill: '#4ADE80' },
    { d: 'M 147,158 L 153,158 L 153,256 L 147,256 Z', fill: '#22C55E' },
    { d: 'M 102,75 C 96,128 118,158 150,158 C 182,158 204,128 198,75 C 186,90 174,88 166,70 C 158,54 142,54 134,70 C 126,88 114,90 102,75 Z', fill: '#F472B6' },
    { d: 'M 122,126 A 7,5 0 1,0 136,126 A 7,5 0 1,0 122,126 Z', fill: '#FBCFE8', opacity: 0.75 },
    { d: 'M 164,126 A 7,5 0 1,0 178,126 A 7,5 0 1,0 164,126 Z', fill: '#FBCFE8', opacity: 0.75 },
  ],
  steps: [
    {
      voiceText: 'Önce lalemizin kupa şeklindeki çiçeğini çizelim.',
      paths: [
        { d: 'M 102,75 C 96,128 118,158 150,158 C 182,158 204,128 198,75 C 186,90 174,88 166,70 C 158,54 142,54 134,70 C 126,88 114,90 102,75 Z' },
      ],
    },
    {
      voiceText: 'Çiçeğin içine yaprak çizgileri ekleyelim.',
      paths: [
        { d: 'M 134,70 Q 130,115 150,158' },
        { d: 'M 166,70 Q 170,115 150,158' },
      ],
    },
    {
      voiceText: 'Şimdi aşağıya doğru düz sapını çizelim.',
      paths: [
        { d: 'M 150,158 L 150,256' },
      ],
    },
    {
      voiceText: 'İki yanına uzun yeşil yapraklar ekleyelim.',
      paths: [
        { d: 'M 150,256 C 110,235 96,190 108,165 C 124,185 136,220 150,248' },
        { d: 'M 150,256 C 190,235 204,190 192,165 C 176,185 164,220 150,248' },
      ],
    },
    {
      voiceText: 'Tatlı gözler ve gülücükle lalemiz hazır, çok güzel oldu!',
      paths: [
        { d: 'M 136,112 A 3,3 0 1,0 142,112 A 3,3 0 1,0 136,112 Z', isFilled: true },
        { d: 'M 158,112 A 3,3 0 1,0 164,112 A 3,3 0 1,0 158,112 Z', isFilled: true },
        { d: 'M 143,124 Q 150,132 157,124' },
      ],
    },
  ],
};

export default lale;
