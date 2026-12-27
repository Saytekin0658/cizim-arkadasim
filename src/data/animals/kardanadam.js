const kardanadam = {
  id: 'kardanadam',
  name: 'Kardan Adam',
  order: 92,
  category: 'esya',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#38BDF8',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 102,205 A 48,48 0 1,0 198,205 A 48,48 0 1,0 102,205 Z',
      fill: '#F8FAFC',
    },
    {
      d: 'M 116,128 A 34,34 0 1,0 184,128 A 34,34 0 1,0 116,128 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 168,164 Q 194,166 208,182 L 194,192 Q 182,178 160,171 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 120,155 Q 150,165 180,155 L 182,167 Q 150,177 118,167 Z',
      fill: '#F87171',
    },
    {
      d: 'M 124,86 L 128,46 L 172,46 L 176,86 Z',
      fill: '#334155',
    },
    {
      d: 'M 125,76 L 175,76 L 176,86 L 124,86 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 112,96 L 188,96 Q 192,96 192,91 Q 192,86 188,86 L 112,86 Q 108,86 108,91 Q 108,96 112,96 Z',
      fill: '#1E293B',
    },
    {
      d: 'M 150,126 L 176,132 L 150,136 Z',
      fill: '#F97316',
    },
  ],
  steps: [
    {
      voiceText: 'Önce kardan adamın büyük alt kartopunu çizelim!',
      paths: [
        { d: 'M 102,205 A 48,48 0 1,0 198,205 A 48,48 0 1,0 102,205 Z' },
      ],
    },
    {
      voiceText: 'Üstüne başı için daha küçük bir kartopu çizelim!',
      paths: [
        { d: 'M 116,128 A 34,34 0 1,0 184,128 A 34,34 0 1,0 116,128 Z' },
      ],
    },
    {
      voiceText: 'Başına şık bir silindir şapka giydirelim!',
      paths: [
        { d: 'M 112,96 L 188,96 Q 192,96 192,91 Q 192,86 188,86 L 112,86 Q 108,86 108,91 Q 108,96 112,96 Z' },
        { d: 'M 124,86 L 128,46 L 172,46 L 176,86' },
        { d: 'M 125,76 L 175,76' },
      ],
    },
    {
      voiceText: 'Boynuna sıcacık, uçuşan bir atkı saralım!',
      paths: [
        { d: 'M 120,155 Q 150,165 180,155 L 182,167 Q 150,177 118,167 Z' },
        { d: 'M 168,164 Q 194,166 208,182 L 194,192 Q 182,178 160,171' },
        { d: 'M 176,174 L 186,169' },
        { d: 'M 186,184 L 196,178' },
      ],
    },
    {
      voiceText: 'Gözlerini ve havuç burnunu ekleyelim!',
      paths: [
        { d: 'M 134,118 A 4,4 0 1,0 142,118 A 4,4 0 1,0 134,118 Z', isFilled: true },
        { d: 'M 156,118 A 4,4 0 1,0 164,118 A 4,4 0 1,0 156,118 Z', isFilled: true },
        { d: 'M 150,126 L 176,132 L 150,136 Z' },
      ],
    },
    {
      voiceText: 'Karnına üç tane düğme koyalım!',
      paths: [
        { d: 'M 146,184 A 4,4 0 1,0 154,184 A 4,4 0 1,0 146,184 Z', isFilled: true },
        { d: 'M 146,204 A 4,4 0 1,0 154,204 A 4,4 0 1,0 146,204 Z', isFilled: true },
        { d: 'M 146,224 A 4,4 0 1,0 154,224 A 4,4 0 1,0 146,224 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Kardan adamın dal kollarını da çiz, harikasın!',
      paths: [
        { d: 'M 106,188 L 62,164' },
        { d: 'M 76,171 L 66,154' },
        { d: 'M 76,171 L 58,176' },
        { d: 'M 194,188 L 238,164' },
        { d: 'M 224,171 L 234,154' },
        { d: 'M 224,171 L 242,176' },
      ],
    },
  ],
};

export default kardanadam;
