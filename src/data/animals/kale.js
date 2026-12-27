const kale = {
  id: 'kale',
  name: 'Masal Kalesi',
  order: 90,
  category: 'esya',
  difficulty: 2,
  cardBg: '#F3E8FF',
  accentColor: '#9333EA',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 122,102 L 178,102 L 178,164 L 122,164 Z',
      fill: '#E9D5FF',
    },
    {
      d: 'M 56,120 L 98,120 L 98,244 L 56,244 Z',
      fill: '#D8B4FE',
    },
    {
      d: 'M 202,120 L 244,120 L 244,244 L 202,244 Z',
      fill: '#D8B4FE',
    },
    {
      d: 'M 98,164 L 98,152 L 114,152 L 114,164 L 128,164 L 128,152 L 144,152 L 144,164 L 156,164 L 156,152 L 172,152 L 172,164 L 186,164 L 186,152 L 202,152 L 202,164 L 202,244 L 98,244 Z',
      fill: '#F3E8FF',
    },
    {
      d: 'M 52,120 L 77,74 L 102,120 Z',
      fill: '#A855F7',
    },
    {
      d: 'M 198,120 L 223,74 L 248,120 Z',
      fill: '#A855F7',
    },
    {
      d: 'M 116,102 L 150,58 L 184,102 Z',
      fill: '#9333EA',
    },
    {
      d: 'M 77,54 Q 87,50 97,56 Q 87,62 77,64 Z',
      fill: '#F472B6',
    },
    {
      d: 'M 223,54 Q 233,50 243,56 Q 233,62 223,64 Z',
      fill: '#F472B6',
    },
    {
      d: 'M 150,40 Q 162,36 172,42 Q 162,48 150,50 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 128,244 L 128,214 A 22,22 0 0,1 172,214 L 172,244 Z',
      fill: '#B45309',
    },
  ],
  steps: [
    {
      voiceText: 'Önce kalenin dişli ön duvarını çizelim!',
      paths: [
        {
          d: 'M 98,164 L 98,152 L 114,152 L 114,164 L 128,164 L 128,152 L 144,152 L 144,164 L 156,164 L 156,152 L 172,152 L 172,164 L 186,164 L 186,152 L 202,152 L 202,164',
        },
        { d: 'M 98,244 L 202,244' },
      ],
    },
    {
      voiceText: 'İki yanına yüksek kuleler ekleyelim!',
      paths: [
        { d: 'M 56,120 L 56,244 L 98,244 L 98,120' },
        { d: 'M 202,120 L 202,244 L 244,244 L 244,120' },
      ],
    },
    {
      voiceText: 'Ortaya en uzun orta kuleyi çizelim!',
      paths: [
        { d: 'M 122,152 L 122,102 L 178,102 L 178,152' },
      ],
    },
    {
      voiceText: 'Üç kuleye de sivri külah çatılar çizelim!',
      paths: [
        { d: 'M 52,120 L 77,74 L 102,120 Z' },
        { d: 'M 198,120 L 223,74 L 248,120 Z' },
        { d: 'M 116,102 L 150,58 L 184,102 Z' },
      ],
    },
    {
      voiceText: 'Tepelerine rüzgarda dalgalanan bayraklar ekleyelim!',
      paths: [
        { d: 'M 77,74 L 77,54' },
        { d: 'M 77,54 Q 87,50 97,56 Q 87,62 77,64 Z' },
        { d: 'M 223,74 L 223,54' },
        { d: 'M 223,54 Q 233,50 243,56 Q 233,62 223,64 Z' },
        { d: 'M 150,58 L 150,40' },
        { d: 'M 150,40 Q 162,36 172,42 Q 162,48 150,50 Z' },
      ],
    },
    {
      voiceText: 'Altına kemerli büyük ahşap kapıyı çizelim!',
      paths: [
        { d: 'M 128,244 L 128,214 A 22,22 0 0,1 172,214 L 172,244 Z' },
        { d: 'M 150,192 L 150,244' },
      ],
    },
    {
      voiceText: 'Kulelere minik pencereler de ekle, harikasın!',
      paths: [
        { d: 'M 71,168 L 71,154 A 6,6 0 0,1 83,154 L 83,168 Z' },
        { d: 'M 217,168 L 217,154 A 6,6 0 0,1 229,154 L 229,168 Z' },
        { d: 'M 143,138 L 143,122 A 7,7 0 0,1 157,122 L 157,138 Z' },
      ],
    },
  ],
};

export default kale;
