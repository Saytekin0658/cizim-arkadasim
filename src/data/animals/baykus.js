const baykus = {
  id: 'baykus',
  name: 'Baykuş',
  order: 55,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#EDE9FE',
  accentColor: '#7C3AED',
  viewBox: '0 0 300 300',
  fills: [
    // Ağaç dalı ve yaprak
    {
      d: 'M 42,226 Q 150,218 258,226 L 258,242 Q 150,234 42,242 Z',
      fill: '#B45309',
    },
    {
      d: 'M 238,224 Q 254,202 260,218 Q 252,228 238,224 Z',
      fill: '#86EFAC',
    },
    // Kanatlar
    {
      d: 'M 102,138 Q 74,170 96,208 Q 114,196 114,158 Z',
      fill: '#8B5CF6',
    },
    {
      d: 'M 198,138 Q 226,170 204,208 Q 186,196 186,158 Z',
      fill: '#8B5CF6',
    },
    // Kulak püskülleri
    {
      d: 'M 110,76 L 96,46 L 130,66 Z',
      fill: '#7C3AED',
    },
    {
      d: 'M 190,76 L 204,46 L 170,66 Z',
      fill: '#7C3AED',
    },
    // Gövde ve kafa
    {
      d: 'M 100,168 A 50,54 0 1,0 200,168 A 50,54 0 1,0 100,168 Z',
      fill: '#A78BFA',
    },
    {
      d: 'M 102,102 A 48,42 0 1,0 198,102 A 48,42 0 1,0 102,102 Z',
      fill: '#A78BFA',
    },
    // Karın ovali
    {
      d: 'M 118,172 A 32,38 0 1,0 182,172 A 32,38 0 1,0 118,172 Z',
      fill: '#EDE9FE',
    },
    // Gözlük gibi büyük göz halkaları
    {
      d: 'M 108,102 A 20,20 0 1,0 148,102 A 20,20 0 1,0 108,102 Z',
      fill: '#FEF9C3',
    },
    {
      d: 'M 152,102 A 20,20 0 1,0 192,102 A 20,20 0 1,0 152,102 Z',
      fill: '#FEF9C3',
    },
    // Gaga
    {
      d: 'M 142,112 L 158,112 L 150,128 Z',
      fill: '#F59E0B',
    },
  ],
  steps: [
    {
      voiceText: 'Önce baykuşumuzun yuvarlak kafasını ve gövdesini çizelim!',
      paths: [
        {
          d: 'M 102,102 A 48,42 0 1,0 198,102 A 48,42 0 1,0 102,102 Z',
        },
        {
          d: 'M 100,168 A 50,54 0 1,0 200,168 A 50,54 0 1,0 100,168 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi kulak püsküllerini ve iki yanındaki kanatları ekleyelim.',
      paths: [
        { d: 'M 110,76 L 96,46 L 130,66 Z' },
        { d: 'M 190,76 L 204,46 L 170,66 Z' },
        { d: 'M 102,138 Q 74,170 96,208 Q 114,196 114,158 Z' },
        { d: 'M 198,138 Q 226,170 204,208 Q 186,196 186,158 Z' },
      ],
    },
    {
      voiceText: 'Gözlük gibi kocaman gözlerini ve minik gagasını çizelim!',
      paths: [
        {
          d: 'M 108,102 A 20,20 0 1,0 148,102 A 20,20 0 1,0 108,102 Z',
        },
        {
          d: 'M 152,102 A 20,20 0 1,0 192,102 A 20,20 0 1,0 152,102 Z',
        },
        { d: 'M 142,112 L 158,112 L 150,128 Z' },
      ],
    },
    {
      voiceText: 'Göğsüne yumuşacık dalgalı tüyler çizelim.',
      paths: [
        {
          d: 'M 118,172 A 32,38 0 1,0 182,172 A 32,38 0 1,0 118,172 Z',
        },
        {
          d: 'M 126,158 Q 134,166 142,158 Q 150,166 158,158 Q 166,166 174,158',
        },
        {
          d: 'M 122,178 Q 131,186 140,178 Q 150,186 160,178 Q 169,186 178,178',
        },
      ],
    },
    {
      voiceText: 'Üzerine tünediği ağaç dalını ve pençelerini çizelim!',
      paths: [
        { d: 'M 42,226 Q 150,218 258,226 L 258,242 Q 150,234 42,242 Z' },
        {
          d: 'M 128,216 L 122,226 M 132,216 L 132,227 M 136,216 L 142,226',
        },
        {
          d: 'M 164,216 L 158,226 M 168,216 L 168,227 M 172,216 L 178,226',
        },
      ],
    },
    {
      voiceText: 'Göz bebeklerini ve daldaki yaprağı ekleyelim. Harikasın!',
      paths: [
        {
          d: 'M 120,102 A 8,8 0 1,0 136,102 A 8,8 0 1,0 120,102 Z',
          isFilled: true,
        },
        {
          d: 'M 164,102 A 8,8 0 1,0 180,102 A 8,8 0 1,0 164,102 Z',
          isFilled: true,
        },
        { d: 'M 238,224 Q 254,202 260,218 Q 252,228 238,224 Z' },
      ],
    },
  ],
};

export default baykus;
