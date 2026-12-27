const timsah = {
  id: 'timsah',
  name: 'Timsah',
  order: 72,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#DCFCE7',
  accentColor: '#22C55E',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 118,138 Q 126,122 134,136 Q 144,120 152,136 Q 162,122 170,138 Q 180,126 188,142 Z', fill: '#16A34A' },
    { d: 'M 46,158 C 44,146 60,140 76,142 C 84,126 104,126 112,140 C 144,132 184,136 210,152 C 232,158 248,154 256,146 C 254,164 234,174 204,174 C 176,186 122,186 96,174 C 74,176 52,172 46,158 Z', fill: '#4ADE80' },
    { d: 'M 106,176 L 102,200 Q 108,204 116,200 L 118,178 Z', fill: '#22C55E' },
    { d: 'M 176,176 L 174,200 Q 180,204 188,200 L 190,176 Z', fill: '#22C55E' },
    { d: 'M 88,134 A 8,8 0 1,0 104,134 A 8,8 0 1,0 88,134 Z', fill: '#FFFFFF' }
  ],
  steps: [
    {
      voiceText: 'Uzun yeşil timsahın gövdesini ve kuyruğunu çizelim!',
      paths: [
        { d: 'M 46,158 C 44,146 60,140 76,142 C 84,126 104,126 112,140 C 144,132 184,136 210,152 C 232,158 248,154 256,146 C 254,164 234,174 204,174 C 176,186 122,186 96,174 C 74,176 52,172 46,158 Z' }
      ]
    },
    {
      voiceText: 'Sırtına tırtıklı dikenler yapalım.',
      paths: [
        { d: 'M 118,138 Q 126,122 134,136 Q 144,120 152,136 Q 162,122 170,138 Q 180,126 188,142' }
      ]
    },
    {
      voiceText: 'Gülümseyen ağzını ve zikzaklı dişlerini çizelim!',
      paths: [
        { d: 'M 48,160 Q 74,172 98,160' },
        { d: 'M 54,162 L 58,170 L 64,164 L 70,172 L 76,164 L 82,170 L 88,163' }
      ]
    },
    {
      voiceText: 'Altına iki kısa ve güçlü bacak ekleyelim.',
      paths: [
        { d: 'M 106,176 L 102,200 Q 108,204 116,200 L 118,178 Z' },
        { d: 'M 176,176 L 174,200 Q 180,204 188,200 L 190,176 Z' }
      ]
    },
    {
      voiceText: 'Büyük gözünü, burnunu ve karnını süsleyelim, çok güzel oldu!',
      paths: [
        { d: 'M 88,134 A 8,8 0 1,0 104,134 A 8,8 0 1,0 88,134 Z' },
        { d: 'M 90,134 A 4,4 0 1,0 98,134 A 4,4 0 1,0 90,134 Z', isFilled: true },
        { d: 'M 53.5,148 A 2.5,2.5 0 1,0 58.5,148 A 2.5,2.5 0 1,0 53.5,148 Z', isFilled: true },
        { d: 'M 124,180 Q 130,172 136,180' },
        { d: 'M 144,182 Q 150,174 156,182' },
        { d: 'M 164,180 Q 170,172 176,180' }
      ]
    }
  ]
};

export default timsah;
