const kaplumbaga = {
  id: 'kaplumbaga',
  name: 'Kaplumbağa',
  order: 9,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#D1FAE5',
  accentColor: '#10B981',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 72,196 L 52,188 L 68,204 Z', fill: '#86EFAC' },
    { d: 'M 86,210 L 82,238 L 112,238 L 114,210 Z', fill: '#86EFAC' },
    { d: 'M 164,210 L 166,238 L 196,238 L 192,210 Z', fill: '#86EFAC' },
    { d: 'M 202,172 C 214,136 254,138 254,164 C 254,188 222,192 204,188 Z', fill: '#86EFAC' },
    { d: 'M 68,198 C 68,94 208,94 208,198 Z', fill: '#34D399' },
    { d: 'M 68,198 L 208,198 L 202,210 L 74,210 Z', fill: '#FDE68A' },
    { d: 'M 100,158 A 14,14 0 1,0 128,158 A 14,14 0 1,0 100,158 Z', fill: '#059669', opacity: 0.45 },
    { d: 'M 144,158 A 14,14 0 1,0 172,158 A 14,14 0 1,0 144,158 Z', fill: '#059669', opacity: 0.45 },
    { d: 'M 124,130 A 12,12 0 1,0 148,130 A 12,12 0 1,0 124,130 Z', fill: '#059669', opacity: 0.45 },
  ],
  steps: [
    {
      voiceText: 'Önce kaplumbağamızın büyük kabuğunu çizelim.',
      paths: [
        { d: 'M 68,198 C 68,94 208,94 208,198 Z' },
      ],
    },
    {
      voiceText: 'Şimdi kabuk alt bandını ve minik kuyruğunu yapalım.',
      paths: [
        { d: 'M 68,198 L 74,210 L 202,210 L 208,198' },
        { d: 'M 72,196 L 52,188 L 68,204' },
      ],
    },
    {
      voiceText: 'Sağdan uzanan sevimli kafasını çizelim.',
      paths: [
        { d: 'M 202,172 C 214,136 254,138 254,164 C 254,188 222,192 204,188' },
      ],
    },
    {
      voiceText: 'İki sağlam ayağını ekleyelim.',
      paths: [
        { d: 'M 86,210 L 82,238 L 112,238 L 114,210' },
        { d: 'M 164,210 L 166,238 L 196,238 L 192,210' },
      ],
    },
    {
      voiceText: 'Kabuğun üzerine yuvarlak benekler çizelim.',
      paths: [
        { d: 'M 100,158 A 14,14 0 1,0 128,158 A 14,14 0 1,0 100,158 Z' },
        { d: 'M 144,158 A 14,14 0 1,0 172,158 A 14,14 0 1,0 144,158 Z' },
        { d: 'M 124,130 A 12,12 0 1,0 148,130 A 12,12 0 1,0 124,130 Z' },
      ],
    },
    {
      voiceText: 'Gözünü ve gülen ağzını yapalım. Harikasın!',
      paths: [
        { d: 'M 233,156 A 5,5 0 1,0 243,156 A 5,5 0 1,0 233,156 Z', isFilled: true },
        { d: 'M 232,174 Q 242,180 250,172' },
      ],
    },
  ],
};

export default kaplumbaga;
