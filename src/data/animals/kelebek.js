const kelebek = {
  id: 'kelebek',
  name: 'Kelebek',
  order: 3,
  category: 'bocek',
  difficulty: 2,
  cardBg: '#FCE7F3',
  accentColor: '#F472B6',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 138,122 C 92,74 42,92 48,142 C 52,172 96,170 138,154 Z', fill: '#F9A8D4' },
    { d: 'M 162,122 C 208,74 258,92 252,142 C 248,172 204,170 162,154 Z', fill: '#F9A8D4' },
    { d: 'M 138,164 C 90,170 60,204 78,234 C 94,258 130,236 140,196 Z', fill: '#FBCFE8' },
    { d: 'M 162,164 C 210,170 240,204 222,234 C 206,258 170,236 160,196 Z', fill: '#FBCFE8' },
    { d: 'M 76,128 A 14,14 0 1,0 104,128 A 14,14 0 1,0 76,128 Z', fill: '#FDE047' },
    { d: 'M 196,128 A 14,14 0 1,0 224,128 A 14,14 0 1,0 196,128 Z', fill: '#FDE047' },
    { d: 'M 92,208 A 10,10 0 1,0 112,208 A 10,10 0 1,0 92,208 Z', fill: '#A5F3FC' },
    { d: 'M 188,208 A 10,10 0 1,0 208,208 A 10,10 0 1,0 188,208 Z', fill: '#A5F3FC' },
    { d: 'M 137,164 A 13,60 0 1,0 163,164 A 13,60 0 1,0 137,164 Z', fill: '#C4B5FD' },
    { d: 'M 134,88 A 16,16 0 1,0 166,88 A 16,16 0 1,0 134,88 Z', fill: '#DDD6FE' },
  ],
  steps: [
    {
      voiceText: 'Önce kelebeğin kafasını ve ince gövdesini çizelim.',
      paths: [
        { d: 'M 134,88 A 16,16 0 1,0 166,88 A 16,16 0 1,0 134,88 Z' },
        { d: 'M 137,164 A 13,60 0 1,0 163,164 A 13,60 0 1,0 137,164 Z' },
      ],
    },
    {
      voiceText: 'Şimdi kıvrık antenlerini ekleyelim.',
      paths: [
        { d: 'M 142,74 Q 126,44 108,48' },
        { d: 'M 158,74 Q 174,44 192,48' },
      ],
    },
    {
      voiceText: 'İki büyük üst kanat çizelim.',
      paths: [
        { d: 'M 138,122 C 92,74 42,92 48,142 C 52,172 96,170 138,154' },
        { d: 'M 162,122 C 208,74 258,92 252,142 C 248,172 204,170 162,154' },
      ],
    },
    {
      voiceText: 'Şimdi alt kanatlarını tamamlayalım.',
      paths: [
        { d: 'M 138,164 C 90,170 60,204 78,234 C 94,258 130,236 140,196' },
        { d: 'M 162,164 C 210,170 240,204 222,234 C 206,258 170,236 160,196' },
      ],
    },
    {
      voiceText: 'Kanatlarına yuvarlak süsler yapalım.',
      paths: [
        { d: 'M 76,128 A 14,14 0 1,0 104,128 A 14,14 0 1,0 76,128 Z' },
        { d: 'M 196,128 A 14,14 0 1,0 224,128 A 14,14 0 1,0 196,128 Z' },
        { d: 'M 92,208 A 10,10 0 1,0 112,208 A 10,10 0 1,0 92,208 Z' },
        { d: 'M 188,208 A 10,10 0 1,0 208,208 A 10,10 0 1,0 188,208 Z' },
      ],
    },
    {
      voiceText: 'Son olarak gülen yüzünü çizelim. Harika kelebek!',
      paths: [
        { d: 'M 141,85 A 3,3 0 1,0 147,85 A 3,3 0 1,0 141,85 Z', isFilled: true },
        { d: 'M 153,85 A 3,3 0 1,0 159,85 A 3,3 0 1,0 153,85 Z', isFilled: true },
        { d: 'M 144,94 Q 150,100 156,94' },
      ],
    },
  ],
};

export default kelebek;
