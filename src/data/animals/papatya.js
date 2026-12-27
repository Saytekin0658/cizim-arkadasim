const papatya = {
  id: 'papatya',
  name: 'Papatya',
  order: 29,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#FEF9C3',
  accentColor: '#EAB308',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 148,215 C 110,205 100,180 125,182 C 142,184 148,200 148,215 Z', fill: '#86EFAC' },
    { d: 'M 152,230 C 190,220 200,195 175,197 C 158,199 152,215 152,230 Z', fill: '#86EFAC' },
    { d: 'M 146,162 L 154,162 L 154,256 L 146,256 Z', fill: '#4ADE80' },
    { d: 'M 136,90 C 130,44 170,44 164,90 Z', fill: '#FFFFFF' },
    { d: 'M 136,130 C 130,176 170,176 164,130 Z', fill: '#FFFFFF' },
    { d: 'M 164,92 C 204,64 218,96 173,110 Z', fill: '#FFFFFF' },
    { d: 'M 173,110 C 218,124 204,156 164,128 Z', fill: '#FFFFFF' },
    { d: 'M 136,92 C 96,64 82,96 127,110 Z', fill: '#FFFFFF' },
    { d: 'M 127,110 C 82,124 96,156 136,128 Z', fill: '#FFFFFF' },
    { d: 'M 126,110 A 24,24 0 1,0 174,110 A 24,24 0 1,0 126,110 Z', fill: '#FACC15' },
  ],
  steps: [
    {
      voiceText: 'Önce papatyanın yuvarlak sarı göbeğini çizelim.',
      paths: [
        { d: 'M 126,110 A 24,24 0 1,0 174,110 A 24,24 0 1,0 126,110 Z' },
      ],
    },
    {
      voiceText: 'Üstüne ve altına büyük taç yapraklar ekleyelim.',
      paths: [
        { d: 'M 136,90 C 130,44 170,44 164,90' },
        { d: 'M 136,130 C 130,176 170,176 164,130' },
      ],
    },
    {
      voiceText: 'Şimdi yanlara dört taç yaprak daha çizelim.',
      paths: [
        { d: 'M 164,92 C 204,64 218,96 173,110' },
        { d: 'M 173,110 C 218,124 204,156 164,128' },
        { d: 'M 136,92 C 96,64 82,96 127,110' },
        { d: 'M 127,110 C 82,124 96,156 136,128' },
      ],
    },
    {
      voiceText: 'Çiçeğin uzun yeşil sapını aşağıya çizelim.',
      paths: [
        { d: 'M 150,164 L 150,256' },
      ],
    },
    {
      voiceText: 'Sapın iki yanına sevimli yapraklar yapalım.',
      paths: [
        { d: 'M 150,215 C 110,205 100,180 125,182 C 142,184 148,200 150,215' },
        { d: 'M 150,230 C 190,220 200,195 175,197 C 158,199 152,215 150,230' },
      ],
    },
    {
      voiceText: 'Gülen yüzünü de ekledik, harikasın!',
      paths: [
        { d: 'M 139,106 A 3,3 0 1,0 145,106 A 3,3 0 1,0 139,106 Z', isFilled: true },
        { d: 'M 155,106 A 3,3 0 1,0 161,106 A 3,3 0 1,0 155,106 Z', isFilled: true },
        { d: 'M 142,116 Q 150,124 158,116' },
      ],
    },
  ],
};

export default papatya;
