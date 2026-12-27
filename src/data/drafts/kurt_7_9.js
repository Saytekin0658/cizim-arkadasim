const kurt79 = {
  id: 'kurt_7_9',
  name: 'Uluyan Kurt',
  order: 201,
  category: 'hayvan',
  ageGroup: '7-9',
  level: 2,
  difficulty: 2,
  strokeWidth: 4.5,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    // Gece hilal ayı (arka plan)
    {
      d: 'M 218,48 A 24,24 0 1,0 242,88 A 18,18 0 1,1 218,48 Z',
      fill: '#FDE68A',
      opacity: 0.9,
    },
    // Kaya zemini
    {
      d: 'M 42,248 Q 95,232 150,236 Q 208,238 258,248 L 258,260 L 42,260 Z',
      fill: '#94A3B8',
      opacity: 0.55,
    },
    // Kabarık kuyruk (arka katman)
    {
      d: 'M 178,205 C 208,198 232,174 242,146 C 228,150 218,160 210,174 C 204,162 192,168 184,186 Z',
      fill: '#64748B',
    },
    {
      d: 'M 220,164 C 230,156 238,150 242,146 C 236,162 228,176 218,186 Z',
      fill: '#E2E8F0',
    },
    // Arka bacak
    {
      d: 'M 148,196 C 174,194 188,216 184,238 L 154,238 C 148,224 146,208 148,196 Z',
      fill: '#64748B',
    },
    // Ana gövde
    {
      d: 'M 102,134 C 128,128 156,144 176,174 C 186,192 184,218 168,234 L 114,234 C 102,216 96,174 102,134 Z',
      fill: '#94A3B8',
    },
    // Boyun ve göğüs kürk yelesi
    {
      d: 'M 98,118 C 86,138 84,164 94,186 L 106,176 L 112,192 L 124,178 L 130,192 C 138,170 136,142 124,122 Z',
      fill: '#F1F5F9',
    },
    // Ön bacaklar
    {
      d: 'M 104,182 L 100,238 L 116,238 L 120,186 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 126,184 L 128,238 L 144,238 L 142,184 Z',
      fill: '#94A3B8',
    },
    // Arka kulak
    {
      d: 'M 124,74 L 140,48 L 142,80 Z',
      fill: '#64748B',
    },
    // Kafa ve yukarı uzanan burun
    {
      d: 'M 92,118 C 86,96 98,74 118,70 C 132,68 144,76 146,88 L 172,70 C 178,68 180,76 174,84 L 154,100 C 154,116 140,128 124,132 Z',
      fill: '#94A3B8',
    },
    // Yanak ve çene açık tüy
    {
      d: 'M 126,102 C 142,98 158,92 170,84 L 152,102 C 146,116 132,126 116,126 C 118,116 120,108 126,102 Z',
      fill: '#E2E8F0',
    },
    // Ön kulak ve içi
    {
      d: 'M 104,78 L 114,46 L 126,74 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 109,74 L 114,54 L 121,72 Z',
      fill: '#FDA4AF',
      opacity: 0.7,
    },
  ],
  steps: [
    {
      voiceText: 'Önce kurdun yukarı doğru bakan başını ve burnunu çizelim.',
      paths: [
        {
          d: 'M 92,118 C 86,96 98,74 118,70 C 132,68 144,76 146,88 L 172,70 C 178,68 180,76 174,84 L 154,100 C 154,116 140,128 124,132',
        },
      ],
    },
    {
      voiceText: 'Şimdi iki sivri kulağını ve iç çizgilerini ekleyelim.',
      paths: [
        { d: 'M 104,78 L 114,46 L 126,74' },
        { d: 'M 110,72 L 114,56 L 120,71' },
        { d: 'M 124,74 L 140,48 L 142,80' },
      ],
    },
    {
      voiceText: 'Göğsündeki zikzaklı kürk yelesini çizelim.',
      paths: [
        {
          d: 'M 96,118 C 86,138 86,164 94,186 L 106,176 L 112,192 L 124,178 L 130,192',
        },
      ],
    },
    {
      voiceText: 'Sırt hattını ve oturan arka gövdesini birleştirelim.',
      paths: [
        {
          d: 'M 124,132 C 148,136 168,158 178,184 C 186,204 184,224 168,236 L 146,236',
        },
        {
          d: 'M 148,196 C 172,196 184,214 180,236',
        },
      ],
    },
    {
      voiceText: 'Ön bacaklarını ve yere basan patilerini çizelim.',
      paths: [
        { d: 'M 102,184 L 100,238 L 118,238 L 120,186' },
        { d: 'M 126,186 L 128,238 L 146,238 L 142,184' },
        { d: 'M 106,238 L 106,233 M 112,238 L 112,233 M 134,238 L 134,233 M 140,238 L 140,233' },
      ],
    },
    {
      voiceText: 'Arkaya doğru kıvrılan kabarık kuyruğunu ekleyelim.',
      paths: [
        {
          d: 'M 178,204 C 210,198 232,174 242,146 C 228,150 218,160 210,174 C 204,164 192,170 184,186',
        },
        { d: 'M 216,170 Q 226,174 232,168' },
      ],
    },
    {
      voiceText: 'Gözünü, yanak tüyünü ve uluyan burnunu detaylandıralım.',
      paths: [
        {
          d: 'M 128,88 A 4,4 0 1,0 136,88 A 4,4 0 1,0 128,88 Z',
          isFilled: true,
        },
        { d: 'M 124,82 Q 132,78 138,83' },
        {
          d: 'M 171,69 A 3.5,3.5 0 1,0 178,69 A 3.5,3.5 0 1,0 171,69 Z',
          isFilled: true,
        },
        { d: 'M 124,104 C 138,100 150,94 162,88' },
      ],
    },
    {
      voiceText: 'Altına üzerinde oturduğu kaya zeminini çizelim.',
      paths: [
        { d: 'M 42,248 Q 95,232 150,236 Q 208,238 258,248' },
        { d: 'M 64,254 Q 90,246 116,252' },
      ],
    },
    {
      voiceText: 'Son olarak gökyüzüne parlak hilal ayı ekleyelim. Harika oldu!',
      paths: [
        { d: 'M 218,48 A 24,24 0 1,0 242,88 A 18,18 0 1,1 218,48 Z' },
      ],
    },
  ],
};

export default kurt79;
