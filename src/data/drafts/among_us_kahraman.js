const amongUsKahraman = {
  id: 'among_us_kahraman',
  name: 'Among Us Astronot',
  order: 404,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.2,
  cardBg: '#FFE4E6',
  accentColor: '#E11D48',
  viewBox: '0 0 300 300',
  fills: [
    // Sırt çantası (koyu kırmızı)
    {
      d: 'M 86,112 C 70,112 66,124 66,144 L 66,192 C 66,208 74,214 92,214 L 102,214 L 102,112 Z',
      fill: '#DC2626',
    },
    // Sırt çantası alt gölge
    {
      d: 'M 66,174 L 102,174 L 102,214 L 92,214 C 74,214 66,208 66,192 Z',
      fill: '#B91C1C',
    },
    // Ana astronot gövdesi ve bacakları (kırmızı)
    {
      d: 'M 100,112 C 100,74 128,58 158,58 C 192,58 214,80 214,118 L 214,244 C 214,256 204,262 190,262 L 176,262 C 166,262 162,254 162,242 L 162,226 L 144,226 L 144,242 C 144,254 140,262 130,262 L 114,262 C 104,262 100,254 100,242 Z',
      fill: '#EF4444',
    },
    // Gövde alt ve sol gölge
    {
      d: 'M 100,192 C 118,214 172,214 214,186 L 214,244 C 214,256 204,262 190,262 L 176,262 C 166,262 162,254 162,242 L 162,226 L 144,226 L 144,242 C 144,254 140,262 130,262 L 114,262 C 104,262 100,254 100,242 Z',
      fill: '#DC2626',
      opacity: 0.75,
    },
    // Vizör camı (açık mavi)
    {
      d: 'M 134,94 C 134,82 146,78 174,78 C 202,78 220,86 220,104 C 220,122 204,132 174,132 C 146,132 134,122 134,94 Z',
      fill: '#7DD3FC',
    },
    // Vizör alt gölge
    {
      d: 'M 136,110 C 154,122 196,120 218,106 C 216,122 200,132 174,132 C 148,132 136,122 136,110 Z',
      fill: '#38BDF8',
    },
    // Vizör parlak yansıma
    {
      d: 'M 156,86 C 176,84 198,86 206,94 C 200,98 174,96 154,94 Z',
      fill: '#FFFFFF',
    },
    // Baş üstü yaprak şapka (yeşil)
    {
      d: 'M 150,46 C 134,34 114,38 110,50 C 122,56 138,56 150,48 Z',
      fill: '#22C55E',
    },
    {
      d: 'M 152,46 C 168,32 188,34 194,46 C 182,54 166,56 152,48 Z',
      fill: '#4ADE80',
    },
    // Yıldızlar (altın)
    {
      d: 'M 54,68 L 58,76 L 66,78 L 58,82 L 54,90 L 50,82 L 42,78 L 50,76 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 248,162 L 252,170 L 260,172 L 252,176 L 248,184 L 244,176 L 236,172 L 244,170 Z',
      fill: '#FACC15',
    },
  ],
  steps: [
    {
      voiceText: 'Astronotun yuvarlak başını ve ana gövde hattını çizelim.',
      paths: [
        {
          d: 'M 100,226 L 100,112 C 100,74 128,58 158,58 C 192,58 214,80 214,118 L 214,226',
        },
      ],
    },
    {
      voiceText: 'Şimdi sol ve sağ bacağını çizip altını birleştirelim.',
      paths: [
        {
          d: 'M 100,226 L 100,242 C 100,254 104,262 114,262 L 130,262 C 140,262 144,254 144,242 L 144,226 L 162,226 L 162,242 C 162,254 166,262 176,262 L 190,262 C 204,262 214,256 214,244 L 214,226',
        },
        { d: 'M 100,244 L 144,244 M 162,244 L 214,244', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Büyük kask vizörünü ve içindeki parlak cam yansımasını çizelim.',
      paths: [
        {
          d: 'M 134,94 C 134,82 146,78 174,78 C 202,78 220,86 220,104 C 220,122 204,132 174,132 C 146,132 134,122 134,94 Z',
        },
        {
          d: 'M 156,86 C 176,84 198,86 206,94 C 200,98 174,96 154,94 Z',
          strokeWidth: 2.1,
        },
        { d: 'M 142,114 Q 174,124 210,112', strokeWidth: 2.1 },
      ],
    },
    {
      voiceText: 'Sırtındaki oksijen çantasını ve detay çizgilerini ekleyelim.',
      paths: [
        {
          d: 'M 100,112 L 86,112 C 70,112 66,124 66,144 L 66,192 C 66,208 74,214 92,214 L 100,214',
        },
        { d: 'M 74,132 L 92,132 M 74,174 L 94,174', strokeWidth: 2.2 },
        { d: 'M 78,144 A 4,4 0 1,0 86,144 A 4,4 0 1,0 78,144 Z', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Kıyafetindeki dikiş ve gölge hatlarını ince çizgiyle belirginleştirelim.',
      paths: [
        { d: 'M 110,196 Q 156,210 206,188', strokeWidth: 2.2 },
        { d: 'M 114,138 L 114,178', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Kafasının üstüne sevimli yeşil filiz yapraklarını çizelim.',
      paths: [
        { d: 'M 150,58 L 150,44', strokeWidth: 2.8 },
        { d: 'M 150,46 C 134,34 114,38 110,50 C 122,56 138,56 150,48' },
        { d: 'M 152,46 C 168,32 188,34 194,46 C 182,54 166,56 152,48' },
        { d: 'M 122,48 Q 134,46 146,47 M 156,47 Q 170,44 184,46', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Son olarak etrafına parlayan uzay yıldızlarını ekleyelim!',
      paths: [
        { d: 'M 54,68 L 58,76 L 66,78 L 58,82 L 54,90 L 50,82 L 42,78 L 50,76 Z', strokeWidth: 2.2 },
        { d: 'M 248,162 L 252,170 L 260,172 L 252,176 L 248,184 L 244,176 L 236,172 L 244,170 Z', strokeWidth: 2.2 },
        { d: 'M 238,68 A 3,3 0 1,0 244,68 A 3,3 0 1,0 238,68 Z', strokeWidth: 2.0 },
        { d: 'M 54,226 A 3,3 0 1,0 60,226 A 3,3 0 1,0 54,226 Z', strokeWidth: 2.0 },
      ],
    },
  ],
};

export default amongUsKahraman;
