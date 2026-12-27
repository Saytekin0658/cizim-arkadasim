const gitar = {
  id: 'gitar',
  name: 'Gitar',
  order: 87,
  category: 'esya',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#EA580C',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 149,138 C 142,126 128,124 119,133 C 107,145 113,153 107,159 C 101,165 86,152 72,166 C 55,183 62,208 82,218 C 102,228 122,240 134,228 C 148,214 135,199 141,193 C 147,187 155,193 167,181 C 176,172 174,158 162,151 Z',
      fill: '#FDBA74',
    },
    {
      d: 'M 149,138 L 193,97 L 203,107 L 162,151 Z',
      fill: '#9A3412',
    },
    {
      d: 'M 193,97 L 197,83 L 206,74 L 226,94 L 217,103 L 203,107 Z',
      fill: '#EA580C',
    },
    {
      d: 'M 118,164 A 18,18 0 1,0 154,164 A 18,18 0 1,0 118,164 Z',
      fill: '#7C2D12',
    },
    {
      d: 'M 89,186 L 95,180 L 120,205 L 114,211 Z',
      fill: '#7C2D12',
    },
  ],
  steps: [
    {
      voiceText: 'Önce gitarın kıvrımlı gövdesini çizelim!',
      paths: [
        {
          d: 'M 149,138 C 142,126 128,124 119,133 C 107,145 113,153 107,159 C 101,165 86,152 72,166 C 55,183 62,208 82,218 C 102,228 122,240 134,228 C 148,214 135,199 141,193 C 147,187 155,193 167,181 C 176,172 174,158 162,151 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi uzun sapını ve baş kısmını çizelim!',
      paths: [
        {
          d: 'M 149,138 L 193,97 L 197,83 L 206,74 L 226,94 L 217,103 L 203,107 L 162,151',
        },
        {
          d: 'M 193,97 L 203,107',
        },
      ],
    },
    {
      voiceText: 'Ortasına yuvarlak ses deliğini ekleyelim!',
      paths: [
        {
          d: 'M 118,164 A 18,18 0 1,0 154,164 A 18,18 0 1,0 118,164 Z',
        },
      ],
    },
    {
      voiceText: 'Tellerin bağlandığı köprüyü çizelim!',
      paths: [
        {
          d: 'M 89,186 L 95,180 L 120,205 L 114,211 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi müzik çalan telleri çekelim!',
      paths: [
        { d: 'M 94,178 L 195,99' },
        { d: 'M 106,194 L 198,102' },
        { d: 'M 117,203 L 201,105' },
      ],
    },
    {
      voiceText: 'Gitarın akort kulakçıklarını da ekle, harikasın!',
      paths: [
        { d: 'M 195,88 L 191,83' },
        { d: 'M 201,80 L 197,75' },
        { d: 'M 212,105 L 217,109' },
        { d: 'M 220,97 L 225,101' },
        { d: 'M 188,83 A 3,3 0 1,0 194,83 A 3,3 0 1,0 188,83 Z', isFilled: true },
        { d: 'M 194,75 A 3,3 0 1,0 200,75 A 3,3 0 1,0 194,75 Z', isFilled: true },
        { d: 'M 214,109 A 3,3 0 1,0 220,109 A 3,3 0 1,0 214,109 Z', isFilled: true },
        { d: 'M 222,101 A 3,3 0 1,0 228,101 A 3,3 0 1,0 222,101 Z', isFilled: true },
      ],
    },
  ],
};

export default gitar;
