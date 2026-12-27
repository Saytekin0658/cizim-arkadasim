const sato79 = {
  id: 'sato_7_9',
  name: 'Masal Şatosu',
  order: 204,
  category: 'esya',
  ageGroup: '7-9',
  level: 2,
  difficulty: 3,
  strokeWidth: 4.5,
  cardBg: '#FCE7F3',
  accentColor: '#DB2777',
  viewBox: '0 0 300 300',
  fills: [
    // Bulutlar
    {
      d: 'M 44,72 C 44,62 56,58 64,64 C 70,56 84,60 86,70 C 94,72 94,84 84,84 L 50,84 C 42,84 40,76 44,72 Z',
      fill: '#FFFFFF',
      opacity: 0.9,
    },
    {
      d: 'M 214,68 C 214,58 226,54 234,60 C 240,52 254,56 256,66 C 264,68 264,80 254,80 L 220,80 C 212,80 210,72 214,68 Z',
      fill: '#FFFFFF',
      opacity: 0.9,
    },
    // Yeşil tepe zemini
    {
      d: 'M 38,244 Q 150,224 262,244 L 262,260 L 38,260 Z',
      fill: '#86EFAC',
    },
    // Orta yüksek kule
    {
      d: 'M 124,96 L 176,96 L 176,156 L 124,156 Z',
      fill: '#F1F5F9',
    },
    // Sol ve sağ yan kuleler
    {
      d: 'M 64,124 L 102,124 L 102,240 L 64,240 Z',
      fill: '#E2E8F0',
    },
    {
      d: 'M 198,124 L 236,124 L 236,240 L 198,240 Z',
      fill: '#E2E8F0',
    },
    // Ana kale gövdesi
    {
      d: 'M 98,154 L 202,154 L 202,240 L 98,240 Z',
      fill: '#F8FAFC',
    },
    // Çatılar (konik)
    {
      d: 'M 118,96 L 150,48 L 182,96 Z',
      fill: '#EC4899',
    },
    {
      d: 'M 58,124 L 83,82 L 108,124 Z',
      fill: '#8B5CF6',
    },
    {
      d: 'M 192,124 L 217,82 L 242,124 Z',
      fill: '#8B5CF6',
    },
    // Bayraklar
    {
      d: 'M 150,36 L 166,41 L 150,46 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 83,70 L 96,74 L 83,78 Z',
      fill: '#F59E0B',
    },
    {
      d: 'M 217,70 L 230,74 L 217,78 Z',
      fill: '#F59E0B',
    },
    // Kemerli ahşap büyük kapı
    {
      d: 'M 130,240 L 130,204 A 20,20 0 0,1 170,204 L 170,240 Z',
      fill: '#B45309',
    },
    // Pencereler
    {
      d: 'M 142,138 L 142,122 A 8,8 0 0,1 158,122 L 158,138 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 77,172 L 77,156 A 6,6 0 0,1 89,156 L 89,172 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 211,172 L 211,156 A 6,6 0 0,1 223,156 L 223,172 Z',
      fill: '#38BDF8',
    },
    // Taş yol
    {
      d: 'M 134,240 C 128,248 118,254 110,260 L 190,260 C 182,254 172,248 166,240 Z',
      fill: '#FDE68A',
    },
  ],
  steps: [
    {
      voiceText: 'Önce şatonun ortadaki ana duvarını ve üst mazgallarını çizelim.',
      paths: [
        {
          d: 'M 102,240 L 102,154 L 114,154 L 114,144 L 126,144 L 126,154 L 144,154 L 144,144 L 156,144 L 156,154 L 174,154 L 174,144 L 186,144 L 186,154 L 198,154 L 198,240 Z',
        },
      ],
    },
    {
      voiceText: 'Sol ve sağ taraflara uzun silindir kuleler ekleyelim.',
      paths: [
        { d: 'M 64,240 L 64,124 L 102,124 L 102,240 Z' },
        { d: 'M 198,240 L 198,124 L 236,124 L 236,240 Z' },
      ],
    },
    {
      voiceText: 'Ortaya şatonun en yüksek kulesini yükseltelim.',
      paths: [
        { d: 'M 124,144 L 124,96 L 176,96 L 176,144' },
      ],
    },
    {
      voiceText: 'Üç kulenin üzerine sivri konik çatılar çizelim.',
      paths: [
        { d: 'M 58,124 L 83,82 L 108,124 Z' },
        { d: 'M 118,96 L 150,48 L 182,96 Z' },
        { d: 'M 192,124 L 217,82 L 242,124 Z' },
      ],
    },
    {
      voiceText: 'Çatıların tepesine rüzgarda dalgalanan bayraklar ekleyelim.',
      paths: [
        { d: 'M 83,82 L 83,68 L 96,73 L 83,78' },
        { d: 'M 150,48 L 150,34 L 166,40 L 150,46' },
        { d: 'M 217,82 L 217,68 L 230,73 L 217,78' },
      ],
    },
    {
      voiceText: 'Ortaya kemerli büyük ahşap kale kapısını yapalım.',
      paths: [
        { d: 'M 130,240 L 130,204 A 20,20 0 0,1 170,204 L 170,240' },
        { d: 'M 150,184 L 150,240' },
        { d: 'M 142,216 A 2,2 0 1,0 146,216 A 2,2 0 1,0 142,216 Z', isFilled: true },
        { d: 'M 154,216 A 2,2 0 1,0 158,216 A 2,2 0 1,0 154,216 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Kulelere kemerli pencereler ve taş duvar çizgileri ekleyelim.',
      paths: [
        { d: 'M 142,138 L 142,122 A 8,8 0 0,1 158,122 L 158,138 Z' },
        { d: 'M 77,172 L 77,156 A 6,6 0 0,1 89,156 L 89,172 Z' },
        { d: 'M 211,172 L 211,156 A 6,6 0 0,1 223,156 L 223,172 Z' },
        { d: 'M 114,174 L 130,174 M 170,174 L 186,174 M 72,208 L 88,208 M 212,208 L 228,208' },
      ],
    },
    {
      voiceText: 'Kapının önünden aşağı inen taş yolu ve yeşil tepeyi çizelim.',
      paths: [
        { d: 'M 42,244 Q 88,236 130,240 M 170,240 Q 212,236 258,244' },
        { d: 'M 134,240 Q 124,250 112,258 M 166,240 Q 176,250 188,258' },
      ],
    },
    {
      voiceText: 'Gökyüzüne iki yumuşak bulut ekleyelim. Masal şaton hazır!',
      paths: [
        {
          d: 'M 44,72 C 44,62 56,58 64,64 C 70,56 84,60 86,70 C 94,72 94,84 84,84 L 50,84 C 42,84 40,76 44,72 Z',
        },
        {
          d: 'M 214,68 C 214,58 226,54 234,60 C 240,52 254,56 256,66 C 264,68 264,80 254,80 L 220,80 C 212,80 210,72 214,68 Z',
        },
      ],
    },
  ],
};

export default sato79;
