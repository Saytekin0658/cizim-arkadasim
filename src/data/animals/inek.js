const inek = {
  id: 'inek',
  name: 'İnek',
  order: 60,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#F1F5F9',
  accentColor: '#475569',
  viewBox: '0 0 300 300',
  fills: [
    // Arka bacaklar
    {
      d: 'M 136,194 L 136,236 L 150,236 L 150,194 Z',
      fill: '#CBD5E1',
    },
    {
      d: 'M 214,192 L 214,236 L 228,236 L 228,190 Z',
      fill: '#CBD5E1',
    },
    // Ön bacaklar
    {
      d: 'M 114,190 L 114,236 L 128,236 L 128,194 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 192,194 L 192,236 L 206,236 L 206,194 Z',
      fill: '#FFFFFF',
    },
    // Kuyruk püskülü
    {
      d: 'M 244,174 Q 256,170 256,188 Q 244,194 242,182 Z',
      fill: '#475569',
    },
    // Geniş gövde
    {
      d: 'M 114,114 Q 170,104 224,114 Q 242,126 238,162 Q 236,192 214,194 L 116,194 Q 100,186 102,150 Q 102,122 114,114 Z',
      fill: '#FFFFFF',
    },
    // Benekler
    {
      d: 'M 142,126 Q 162,120 166,138 Q 158,154 140,148 Q 134,136 142,126 Z',
      fill: '#475569',
    },
    {
      d: 'M 188,136 Q 210,130 216,150 Q 204,168 186,158 Q 178,146 188,136 Z',
      fill: '#475569',
    },
    // Boynuzlar ve kulaklar
    {
      d: 'M 72,88 Q 66,68 78,66 Q 82,76 82,84 Z',
      fill: '#FDE68A',
    },
    {
      d: 'M 98,88 Q 104,68 114,72 Q 112,82 106,90 Z',
      fill: '#FDE68A',
    },
    {
      d: 'M 62,102 Q 42,104 44,118 Q 54,122 64,114 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 110,104 Q 128,104 128,118 Q 118,122 108,114 Z',
      fill: '#FFFFFF',
    },
    // Kafa
    {
      d: 'M 58,96 Q 82,78 110,94 Q 124,114 114,142 Q 94,160 66,154 Q 46,140 58,96 Z',
      fill: '#FFFFFF',
    },
    // Büyük pembe burun
    {
      d: 'M 52,142 A 24,16 0 1,0 100,142 A 24,16 0 1,0 52,142 Z',
      fill: '#FBCFE8',
    },
    // Sarı boyun çanı
    {
      d: 'M 102,158 L 116,158 L 120,176 L 98,176 Z',
      fill: '#FACC15',
    },
  ],
  steps: [
    {
      voiceText: 'Önce ineğimizin geniş gövdesini ve dört bacağını çizelim!',
      paths: [
        {
          d: 'M 114,114 Q 170,104 224,114 Q 242,126 238,162 Q 236,192 214,194 L 116,194 Q 100,186 102,150 Q 102,122 114,114 Z',
        },
        { d: 'M 114,190 L 114,236 L 128,236 L 128,194' },
        { d: 'M 136,194 L 136,236 L 150,236 L 150,194' },
        { d: 'M 192,194 L 192,236 L 206,236 L 206,194' },
        { d: 'M 214,192 L 214,236 L 228,236 L 228,190' },
      ],
    },
    {
      voiceText: 'Şimdi kafasını ve büyük pembe burnunu çizelim.',
      paths: [
        {
          d: 'M 58,96 Q 82,78 110,94 Q 124,114 114,142 Q 94,160 66,154 Q 46,140 58,96 Z',
        },
        {
          d: 'M 52,142 A 24,16 0 1,0 100,142 A 24,16 0 1,0 52,142 Z',
        },
      ],
    },
    {
      voiceText: 'Başının üstüne küçük boynuzları ve iki kulağı ekleyelim!',
      paths: [
        { d: 'M 72,88 Q 66,68 78,66 Q 82,76 82,84 Z' },
        { d: 'M 98,88 Q 104,68 114,72 Q 112,82 106,90 Z' },
        { d: 'M 62,102 Q 42,104 44,118 Q 54,122 64,114 Z' },
        { d: 'M 110,104 Q 128,104 128,118 Q 118,122 108,114 Z' },
      ],
    },
    {
      voiceText: 'Boynuna sarı çanını ve arkasına püsküllü kuyruğunu çizelim.',
      paths: [
        { d: 'M 96,154 Q 110,162 122,150' },
        { d: 'M 102,158 L 116,158 L 120,176 L 98,176 Z' },
        { d: 'M 236,128 Q 256,138 250,174' },
        { d: 'M 244,174 Q 256,170 256,188 Q 244,194 242,182 Z' },
      ],
    },
    {
      voiceText: 'Sırtına sevimli benekler çizelim.',
      paths: [
        {
          d: 'M 142,126 Q 162,120 166,138 Q 158,154 140,148 Q 134,136 142,126 Z',
          isFilled: true,
        },
        {
          d: 'M 188,136 Q 210,130 216,150 Q 204,168 186,158 Q 178,146 188,136 Z',
          isFilled: true,
        },
      ],
    },
    {
      voiceText: 'Gözlerini, burun deliklerini ve gülümsemesini ekle. Harikasın!',
      paths: [
        {
          d: 'M 66,114 A 4,4 0 1,0 74,114 A 4,4 0 1,0 66,114 Z',
          isFilled: true,
        },
        {
          d: 'M 90,114 A 4,4 0 1,0 98,114 A 4,4 0 1,0 90,114 Z',
          isFilled: true,
        },
        {
          d: 'M 64,140 A 3,3 0 1,0 70,140 A 3,3 0 1,0 64,140 Z',
          isFilled: true,
        },
        {
          d: 'M 82,140 A 3,3 0 1,0 88,140 A 3,3 0 1,0 82,140 Z',
          isFilled: true,
        },
        { d: 'M 68,150 Q 76,155 84,150' },
      ],
    },
  ],
};

export default inek;
