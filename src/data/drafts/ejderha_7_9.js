const ejderha79 = {
  id: 'ejderha_7_9',
  name: 'Kanatlı Ejderha',
  order: 202,
  category: 'dinazor',
  ageGroup: '7-9',
  level: 2,
  difficulty: 3,
  strokeWidth: 4.5,
  cardBg: '#FEF3C7',
  accentColor: '#D97706',
  viewBox: '0 0 300 300',
  fills: [
    // Arka kanat (sol)
    {
      d: 'M 134,126 C 110,82 76,62 46,66 C 58,86 58,104 48,118 C 66,114 78,120 84,132 C 98,122 114,126 124,138 Z',
      fill: '#F97316',
      opacity: 0.85,
    },
    // Ön kanat (sağ)
    {
      d: 'M 152,130 C 176,80 212,58 244,64 C 230,86 230,104 240,120 C 220,116 206,124 198,136 C 184,126 168,130 156,142 Z',
      fill: '#FB923C',
    },
    // Kuyruk ucu oku
    {
      d: 'M 232,208 L 256,196 L 246,222 L 236,214 Z',
      fill: '#F59E0B',
    },
    // Gövde ve uzun boyun + kuyruk
    {
      d: 'M 102,94 C 114,114 114,142 116,174 C 116,204 134,224 166,226 C 198,228 222,222 238,210 C 222,216 196,216 176,202 C 168,184 162,158 148,136 C 134,118 126,102 124,86 Z',
      fill: '#10B981',
    },
    // Karın zırhı
    {
      d: 'M 116,140 C 108,166 112,204 136,220 C 152,226 164,220 166,204 C 156,184 148,156 134,136 Z',
      fill: '#FDE68A',
    },
    // Arka ayak
    {
      d: 'M 156,212 L 164,242 L 186,242 C 188,234 180,228 172,228 L 168,210 Z',
      fill: '#059669',
    },
    // Ön ayak
    {
      d: 'M 118,208 L 114,244 L 138,244 C 140,236 132,230 126,230 L 130,208 Z',
      fill: '#10B981',
    },
    // Boynuzlar
    {
      d: 'M 108,68 L 122,44 L 120,72 Z',
      fill: '#FBBF24',
    },
    {
      d: 'M 118,72 L 136,52 L 128,78 Z',
      fill: '#F59E0B',
    },
    // Ejderha başı
    {
      d: 'M 70,84 C 72,68 90,60 112,66 C 124,70 130,82 126,94 C 118,104 96,106 78,102 L 72,94 Z',
      fill: '#34D399',
    },
    // Ateş alevi (dış ve iç)
    {
      d: 'M 68,94 C 52,88 40,94 36,104 C 46,104 50,110 42,118 C 54,118 62,112 68,102 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 66,96 C 56,94 48,98 46,104 C 54,104 54,110 50,113 C 58,112 64,106 66,100 Z',
      fill: '#FACC15',
    },
  ],
  steps: [
    {
      voiceText: 'Önce ejderhanın güçlü başını ve çene hattını çizelim.',
      paths: [
        {
          d: 'M 70,84 C 72,68 90,60 112,66 C 124,70 130,82 126,94 C 118,104 96,106 78,102 L 72,94 Z',
        },
      ],
    },
    {
      voiceText: 'Başına iki sivri boynuz ve ense dikenleri ekleyelim.',
      paths: [
        { d: 'M 108,68 L 122,44 L 120,72' },
        { d: 'M 118,72 L 136,52 L 128,78' },
      ],
    },
    {
      voiceText: 'S kıvrımlı uzun boynunu ve gövde sırtını çizelim.',
      paths: [
        {
          d: 'M 102,98 C 114,118 114,146 116,178 C 118,204 134,224 164,226',
        },
        {
          d: 'M 124,88 C 130,108 142,126 156,150 C 166,168 172,188 176,204',
        },
      ],
    },
    {
      voiceText: 'Karın zırhını ve yatay çizgilerini ekleyelim.',
      paths: [
        {
          d: 'M 116,144 C 110,170 114,202 134,220',
        },
        { d: 'M 114,162 Q 128,166 142,158' },
        { d: 'M 114,178 Q 132,182 148,174' },
        { d: 'M 118,196 Q 136,200 154,192' },
      ],
    },
    {
      voiceText: 'Sol kanadını ve kanat kemiklerini çizelim.',
      paths: [
        {
          d: 'M 134,126 C 110,82 76,62 46,66 C 58,86 58,104 48,118 C 66,114 78,120 84,132 C 98,122 114,126 124,138',
        },
        { d: 'M 126,128 L 76,84 M 126,130 L 84,116' },
      ],
    },
    {
      voiceText: 'Şimdi sağ kanadını aynı şekilde açalım.',
      paths: [
        {
          d: 'M 152,130 C 176,80 212,58 244,64 C 230,86 230,104 240,120 C 220,116 206,124 198,136 C 184,126 168,130 156,142',
        },
        { d: 'M 158,132 L 210,82 M 158,134 L 200,116' },
      ],
    },
    {
      voiceText: 'Pençeli ön ve arka ayaklarını çizelim.',
      paths: [
        {
          d: 'M 118,208 L 114,244 L 138,244 C 140,236 132,230 126,230 L 130,208',
        },
        {
          d: 'M 156,212 L 164,242 L 186,242 C 188,234 180,228 172,228 L 168,210',
        },
      ],
    },
    {
      voiceText: 'Uzun kuyruğunu ve ok şeklindeki kuyruk ucunu ekleyelim.',
      paths: [
        { d: 'M 176,204 C 198,216 222,216 238,210' },
        { d: 'M 164,226 C 196,228 222,222 238,210' },
        { d: 'M 234,206 L 256,196 L 246,222 L 236,212 Z' },
      ],
    },
    {
      voiceText: 'Keskin gözünü, kaşını ve burun deliğini yapalım.',
      paths: [
        {
          d: 'M 94,78 A 4.5,4.5 0 1,0 103,78 A 4.5,4.5 0 1,0 94,78 Z',
          isFilled: true,
        },
        { d: 'M 90,71 Q 98,67 106,73' },
        {
          d: 'M 75,80 A 2.5,2.5 0 1,0 80,80 A 2.5,2.5 0 1,0 75,80 Z',
          isFilled: true,
        },
      ],
    },
    {
      voiceText: 'Son olarak ağzından çıkan ateşi çizelim. Efsane oldu!',
      paths: [
        {
          d: 'M 68,94 C 52,88 40,94 36,104 C 46,104 50,110 42,118 C 54,118 62,112 68,102',
        },
        { d: 'M 64,97 Q 54,99 52,106' },
      ],
    },
  ],
};

export default ejderha79;
