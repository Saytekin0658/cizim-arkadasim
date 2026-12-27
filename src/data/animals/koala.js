const koala = {
  id: 'koala',
  name: 'Koala',
  order: 64,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#E2E8F0',
  accentColor: '#64748B',
  viewBox: '0 0 300 300',
  fills: [
    // Dikey okaliptüs ağacı gövdesi ve yapraklar
    {
      d: 'M 186,42 L 228,42 L 234,258 L 180,258 Z',
      fill: '#B45309',
    },
    {
      d: 'M 234,76 Q 248,54 258,68 Q 248,84 234,76 Z',
      fill: '#86EFAC',
    },
    {
      d: 'M 242,84 Q 262,80 258,96 Q 244,96 242,84 Z',
      fill: '#4ADE80',
    },
    // Büyük tüylü kulaklar
    {
      d: 'M 44,96 A 24,24 0 1,0 92,96 A 24,24 0 1,0 44,96 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 144,96 A 24,24 0 1,0 192,96 A 24,24 0 1,0 144,96 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 54,96 A 14,14 0 1,0 82,96 A 14,14 0 1,0 54,96 Z',
      fill: '#F1F5F9',
    },
    {
      d: 'M 154,96 A 14,14 0 1,0 182,96 A 14,14 0 1,0 154,96 Z',
      fill: '#F1F5F9',
    },
    // Gövde ve açık göbek
    {
      d: 'M 92,188 A 42,48 0 1,0 176,188 A 42,48 0 1,0 92,188 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 108,192 A 24,32 0 1,0 156,192 A 24,32 0 1,0 108,192 Z',
      fill: '#F1F5F9',
    },
    // Ağaca sarılan kol ve bacak
    {
      d: 'M 148,156 Q 184,150 206,162 Q 212,174 196,178 L 154,176 Z',
      fill: '#64748B',
    },
    {
      d: 'M 146,214 Q 184,212 204,224 Q 208,236 192,238 L 146,232 Z',
      fill: '#64748B',
    },
    // Kafa
    {
      d: 'M 74,108 A 44,38 0 1,0 162,108 A 44,38 0 1,0 74,108 Z',
      fill: '#94A3B8',
    },
  ],
  steps: [
    {
      voiceText: 'Önce koalamızın sarılacağı dikey okaliptüs ağacını çizelim!',
      paths: [
        { d: 'M 186,42 L 228,42 L 234,258 L 180,258 Z' },
        { d: 'M 228,92 L 254,74' },
        { d: 'M 234,76 Q 248,54 258,68 Q 248,84 234,76 Z' },
        { d: 'M 242,84 Q 262,80 258,96 Q 244,96 242,84 Z' },
      ],
    },
    {
      voiceText: 'Şimdi yuvarlak kafasını ve büyük tüylü kulaklarını çizelim.',
      paths: [
        {
          d: 'M 74,108 A 44,38 0 1,0 162,108 A 44,38 0 1,0 74,108 Z',
        },
        {
          d: 'M 44,96 A 24,24 0 1,0 92,96 A 24,24 0 1,0 44,96 Z',
        },
        {
          d: 'M 144,96 A 24,24 0 1,0 192,96 A 24,24 0 1,0 144,96 Z',
        },
      ],
    },
    {
      voiceText: 'Kulaklarının içindeki açık renk tüyleri çizelim.',
      paths: [
        {
          d: 'M 54,96 A 14,14 0 1,0 82,96 A 14,14 0 1,0 54,96 Z',
        },
        {
          d: 'M 154,96 A 14,14 0 1,0 182,96 A 14,14 0 1,0 154,96 Z',
        },
      ],
    },
    {
      voiceText: 'Ağacın yanına yaslanan gövdesini ve açık renk göbeğini çizelim!',
      paths: [
        {
          d: 'M 92,188 A 42,48 0 1,0 176,188 A 42,48 0 1,0 92,188 Z',
        },
        {
          d: 'M 108,192 A 24,32 0 1,0 156,192 A 24,32 0 1,0 108,192 Z',
        },
      ],
    },
    {
      voiceText: 'Ağaca sıkıca sarılan kolunu ve bacağını ekleyelim.',
      paths: [
        { d: 'M 148,156 Q 184,150 206,162 Q 212,174 196,178 L 154,176' },
        { d: 'M 146,214 Q 184,212 204,224 Q 208,236 192,238 L 146,232' },
      ],
    },
    {
      voiceText: 'Büyük oval burnunu, gözlerini ve gülümsemesini çiz. Harikasın!',
      paths: [
        {
          d: 'M 108,114 A 10,14 0 1,0 128,114 A 10,14 0 1,0 108,114 Z',
          isFilled: true,
        },
        {
          d: 'M 89.5,102 A 4.5,4.5 0 1,0 98.5,102 A 4.5,4.5 0 1,0 89.5,102 Z',
          isFilled: true,
        },
        {
          d: 'M 137.5,102 A 4.5,4.5 0 1,0 146.5,102 A 4.5,4.5 0 1,0 137.5,102 Z',
          isFilled: true,
        },
        { d: 'M 106,132 Q 118,140 130,132' },
      ],
    },
  ],
};

export default koala;
