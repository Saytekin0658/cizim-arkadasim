const uzayMekigi79 = {
  id: 'uzay_mekigi_7_9',
  name: 'Uzay Mekiği',
  order: 203,
  category: 'arac',
  ageGroup: '7-9',
  level: 2,
  difficulty: 2,
  strokeWidth: 4.5,
  cardBg: '#E0E7FF',
  accentColor: '#4F46E5',
  viewBox: '0 0 300 300',
  fills: [
    // Yıldızlar
    {
      d: 'M 56,64 L 59,72 L 67,72 L 61,77 L 63,85 L 56,80 L 49,85 L 51,77 L 45,72 L 53,72 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 242,74 L 245,81 L 252,81 L 246,86 L 248,93 L 242,88 L 236,93 L 238,86 L 232,81 L 239,81 Z',
      fill: '#FACC15',
    },
    // Duman bulutları (alt katman)
    {
      d: 'M 84,244 A 18,14 0 1,0 120,244 A 18,14 0 1,0 84,244 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 180,244 A 18,14 0 1,0 216,244 A 18,14 0 1,0 180,244 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 124,246 A 26,16 0 1,0 176,246 A 26,16 0 1,0 124,246 Z',
      fill: '#E2E8F0',
    },
    // Roket alevleri
    {
      d: 'M 110,206 L 102,242 L 118,228 L 124,248 L 132,206 Z',
      fill: '#F97316',
    },
    {
      d: 'M 168,206 L 176,248 L 182,228 L 198,242 L 190,206 Z',
      fill: '#F97316',
    },
    {
      d: 'M 134,208 L 142,254 L 150,234 L 158,254 L 166,208 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 141,208 L 150,240 L 159,208 Z',
      fill: '#FACC15',
    },
    // Delta kanatlar
    {
      d: 'M 124,118 L 68,186 L 68,200 L 124,194 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 176,118 L 232,186 L 232,200 L 176,194 Z',
      fill: '#CBD5E1',
    },
    // Yan itici roketler
    {
      d: 'M 106,116 C 106,104 114,96 122,102 L 122,202 L 106,202 Z',
      fill: '#E2E8F0',
    },
    {
      d: 'M 178,102 C 186,96 194,104 194,116 L 194,202 L 178,202 Z',
      fill: '#E2E8F0',
    },
    // Ana mekik gövdesi
    {
      d: 'M 150,42 C 170,62 178,94 178,136 L 178,198 L 122,198 L 122,136 C 122,94 130,62 150,42 Z',
      fill: '#F8FAFC',
    },
    // Siyah burun ısı kalkanı
    {
      d: 'M 150,42 C 158,50 164,62 167,74 L 133,74 C 136,62 142,50 150,42 Z',
      fill: '#334155',
    },
    // Kokpit camı
    {
      d: 'M 136,90 L 164,90 L 160,104 L 140,104 Z',
      fill: '#38BDF8',
    },
    // Egzoz nozülleri
    {
      d: 'M 134,198 L 166,198 L 170,208 L 130,208 Z',
      fill: '#475569',
    },
  ],
  steps: [
    {
      voiceText: 'Önce uzay mekiğinin uzun ve sivri ana gövdesini çizelim.',
      paths: [
        {
          d: 'M 150,42 C 170,62 178,94 178,136 L 178,198 L 122,198 L 122,136 C 122,94 130,62 150,42 Z',
        },
      ],
    },
    {
      voiceText: 'Burnundaki ısı kalkanı çizgisini ve kokpit camlarını yapalım.',
      paths: [
        { d: 'M 133,74 Q 150,70 167,74' },
        { d: 'M 136,90 L 164,90 L 160,104 L 140,104 Z' },
        { d: 'M 150,90 L 150,104' },
      ],
    },
    {
      voiceText: 'İki yanına geniş delta kanatlarını çizelim.',
      paths: [
        { d: 'M 122,122 L 68,186 L 68,200 L 122,194' },
        { d: 'M 178,122 L 232,186 L 232,200 L 178,194' },
      ],
    },
    {
      voiceText: 'Gövde yanlarına iki güçlü yardımcı roket ekleyelim.',
      paths: [
        { d: 'M 122,102 C 114,96 106,104 106,116 L 106,202 L 122,202' },
        { d: 'M 178,102 C 186,96 194,104 194,116 L 194,202 L 178,202' },
      ],
    },
    {
      voiceText: 'Kargo kapağı çizgilerini ve dikey kuyruk yüzgecini çizelim.',
      paths: [
        { d: 'M 134,118 L 166,118 L 166,174 L 134,174 Z' },
        { d: 'M 150,118 L 150,198' },
        { d: 'M 146,164 L 150,148 L 154,164 L 154,198 L 146,198 Z' },
      ],
    },
    {
      voiceText: 'Alt kısma üçlü motor nozüllerini ekleyelim.',
      paths: [
        { d: 'M 134,198 L 130,208 L 144,208 L 142,198' },
        { d: 'M 145,198 L 143,208 L 157,208 L 155,198' },
        { d: 'M 158,198 L 156,208 L 170,208 L 166,198' },
      ],
    },
    {
      voiceText: 'Motorlardan çıkan güçlü kalkış alevlerini çizelim.',
      paths: [
        { d: 'M 110,202 L 104,232 L 116,222 L 122,236 L 128,208' },
        { d: 'M 134,208 L 142,244 L 150,228 L 158,244 L 166,208' },
        { d: 'M 172,208 L 178,236 L 184,222 L 196,232 L 190,202' },
      ],
    },
    {
      voiceText: 'Alevlerin altına kabarık duman bulutları ekleyelim.',
      paths: [
        { d: 'M 82,244 Q 98,228 118,238 Q 150,226 182,238 Q 202,228 218,244' },
        { d: 'M 74,254 Q 110,248 150,254 Q 190,248 226,254' },
      ],
    },
    {
      voiceText: 'Gökyüzüne yıldızları da ekleyelim. Uzaya yolculuk başlasın!',
      paths: [
        {
          d: 'M 56,64 L 59,72 L 67,72 L 61,77 L 63,85 L 56,80 L 49,85 L 51,77 L 45,72 L 53,72 Z',
        },
        {
          d: 'M 242,74 L 245,81 L 252,81 L 246,86 L 248,93 L 242,88 L 236,93 L 238,86 L 232,81 L 239,81 Z',
        },
      ],
    },
  ],
};

export default uzayMekigi79;
