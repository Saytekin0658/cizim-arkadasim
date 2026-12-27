const gokkusagi = {
  id: 'gokkusagi',
  name: 'Gökkuşağı',
  order: 37,
  category: 'cicek',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#38BDF8',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 64,184 A 86,86 0 0,1 236,184 L 222,184 A 72,72 0 0,0 78,184 Z', fill: '#F87171' },
    { d: 'M 78,184 A 72,72 0 0,1 222,184 L 208,184 A 58,58 0 0,0 92,184 Z', fill: '#FBBF24' },
    { d: 'M 92,184 A 58,58 0 0,1 208,184 L 194,184 A 44,44 0 0,0 106,184 Z', fill: '#4ADE80' },
    { d: 'M 106,184 A 44,44 0 0,1 194,184 L 182,186 A 32,32 0 0,0 118,186 Z', fill: '#60A5FA' },
    { d: 'M 54,210 C 44,210 42,192 56,188 C 58,170 82,166 94,178 C 108,172 124,186 118,200 C 124,208 116,216 104,216 L 62,216 C 54,216 54,210 54,210 Z', fill: '#FFFFFF' },
    { d: 'M 182,200 C 176,186 192,172 206,178 C 218,166 242,170 244,188 C 258,192 256,210 246,210 C 246,216 238,216 238,216 L 196,216 C 184,216 176,208 182,200 Z', fill: '#FFFFFF' },
  ],
  steps: [
    {
      voiceText: 'Önce gökkuşağının soluna pofuduk bir bulut çizelim.',
      paths: [
        { d: 'M 54,210 C 44,210 42,192 56,188 C 58,170 82,166 94,178 C 108,172 124,186 118,200 C 124,208 116,216 104,216 L 62,216 C 54,216 54,210 54,210 Z' },
      ],
    },
    {
      voiceText: 'Şimdi sağına da bir pofuduk bulut ekleyelim.',
      paths: [
        { d: 'M 182,200 C 176,186 192,172 206,178 C 218,166 242,170 244,188 C 258,192 256,210 246,210 C 246,216 238,216 238,216 L 196,216 C 184,216 176,208 182,200 Z' },
      ],
    },
    {
      voiceText: 'İki bulutu birbirine bağlayan en büyük yayı çizelim.',
      paths: [
        { d: 'M 64,178 A 86,86 0 0,1 236,178' },
      ],
    },
    {
      voiceText: 'Altına iki renkli yay daha ekleyelim.',
      paths: [
        { d: 'M 78,176 A 72,72 0 0,1 222,176' },
        { d: 'M 92,178 A 58,58 0 0,1 208,178' },
      ],
    },
    {
      voiceText: 'İçteki son iki yayı da tamamlayalım.',
      paths: [
        { d: 'M 106,182 A 44,44 0 0,1 194,182' },
        { d: 'M 118,186 A 32,32 0 0,1 182,186' },
      ],
    },
    {
      voiceText: 'Bulutlara tatlı gülücükler ekleyelim, harikasın!',
      paths: [
        { d: 'M 72,196 A 2.5,2.5 0 1,0 77,196 A 2.5,2.5 0 1,0 72,196 Z', isFilled: true },
        { d: 'M 90,196 A 2.5,2.5 0 1,0 95,196 A 2.5,2.5 0 1,0 90,196 Z', isFilled: true },
        { d: 'M 78,203 Q 84,209 90,203' },
        { d: 'M 205,196 A 2.5,2.5 0 1,0 210,196 A 2.5,2.5 0 1,0 205,196 Z', isFilled: true },
        { d: 'M 223,196 A 2.5,2.5 0 1,0 228,196 A 2.5,2.5 0 1,0 223,196 Z', isFilled: true },
        { d: 'M 211,203 Q 217,209 223,203' },
      ],
    },
  ],
};

export default gokkusagi;
