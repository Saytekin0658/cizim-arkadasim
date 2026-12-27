const kirpi = {
  id: 'kirpi',
  name: 'Kirpi',
  order: 62,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FEF3C7',
  accentColor: '#92400E',
  viewBox: '0 0 300 300',
  fills: [
    // Minik ayaklar
    {
      d: 'M 92,208 Q 90,222 104,222 Q 110,222 108,208 Z',
      fill: '#D97706',
    },
    {
      d: 'M 122,208 Q 120,222 134,222 Q 140,222 138,208 Z',
      fill: '#B45309',
    },
    {
      d: 'M 176,208 Q 174,222 188,222 Q 194,222 192,208 Z',
      fill: '#B45309',
    },
    {
      d: 'M 204,206 Q 202,220 216,220 Q 222,220 220,206 Z',
      fill: '#D97706',
    },
    // Dikenli zikzak sırt kubbesi
    {
      d: 'M 102,134 L 112,108 L 130,120 L 146,94 L 164,112 L 186,92 L 200,116 L 226,102 L 228,132 L 252,132 L 238,156 L 256,170 L 232,182 L 240,198 Q 176,204 114,196 Q 106,164 102,134 Z',
      fill: '#92400E',
    },
    // Yüz ve karın
    {
      d: 'M 48,178 Q 66,144 102,134 Q 108,164 114,196 Q 160,204 226,196 Q 234,206 218,210 L 82,210 Q 56,204 48,178 Z',
      fill: '#FDE68A',
    },
    // Kulak
    {
      d: 'M 94,138 Q 92,120 106,124 Q 112,134 102,142 Z',
      fill: '#F59E0B',
    },
    // Pembe yanak
    {
      d: 'M 77,174 A 7,5 0 1,0 91,174 A 7,5 0 1,0 77,174 Z',
      fill: '#FDA4AF',
      opacity: 0.7,
    },
  ],
  steps: [
    {
      voiceText: 'Önce kirpimizin sırtındaki dikenli zikzak kubbeyi çizelim!',
      paths: [
        {
          d: 'M 102,134 L 112,108 L 130,120 L 146,94 L 164,112 L 186,92 L 200,116 L 226,102 L 228,132 L 252,132 L 238,156 L 256,170 L 232,182 L 240,198',
        },
      ],
    },
    {
      voiceText: 'Şimdi sivri yüzünü ve alt karnını birleştirelim.',
      paths: [
        {
          d: 'M 102,134 Q 66,144 48,178 Q 56,204 82,210 L 218,210 Q 234,206 240,198',
        },
        { d: 'M 102,134 Q 108,164 114,196' },
      ],
    },
    {
      voiceText: 'Başının kenarına minik bir kulak ekleyelim.',
      paths: [{ d: 'M 94,138 Q 92,120 106,124 Q 112,134 102,142 Z' }],
    },
    {
      voiceText: 'Altına dört tane minik ayak çizelim!',
      paths: [
        { d: 'M 92,208 Q 90,222 104,222 Q 110,222 108,208' },
        { d: 'M 122,208 Q 120,222 134,222 Q 140,222 138,208' },
        { d: 'M 176,208 Q 174,222 188,222 Q 194,222 192,208' },
        { d: 'M 204,206 Q 202,220 216,220 Q 222,220 220,206' },
      ],
    },
    {
      voiceText: 'Sivri burnunu, gözünü ve gülümsemesini ekle. Harikasın!',
      paths: [
        {
          d: 'M 42,178 A 6,6 0 1,0 54,178 A 6,6 0 1,0 42,178 Z',
          isFilled: true,
        },
        {
          d: 'M 71,158 A 5,5 0 1,0 81,158 A 5,5 0 1,0 71,158 Z',
          isFilled: true,
        },
        { d: 'M 58,186 Q 70,192 80,184' },
      ],
    },
  ],
};

export default kirpi;
