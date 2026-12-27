const at = {
  id: 'at',
  name: 'At',
  order: 61,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FFEAD5',
  accentColor: '#C2410C',
  viewBox: '0 0 300 300',
  fills: [
    // Dalgalanan kuyruk
    {
      d: 'M 224,132 Q 254,128 258,158 Q 256,188 238,202 Q 230,186 238,166 Q 234,146 224,138 Z',
      fill: '#9A3412',
    },
    // Arka bacaklar
    {
      d: 'M 128,178 L 126,238 L 138,238 L 140,180 Z',
      fill: '#C2410C',
    },
    {
      d: 'M 206,174 L 206,238 L 218,238 L 218,172 Z',
      fill: '#C2410C',
    },
    // Ön bacaklar
    {
      d: 'M 112,174 L 106,238 L 118,238 L 124,178 Z',
      fill: '#EA580C',
    },
    {
      d: 'M 188,178 L 184,238 L 196,238 L 200,178 Z',
      fill: '#EA580C',
    },
    // Gövde
    {
      d: 'M 110,124 Q 160,118 214,126 Q 232,140 226,166 Q 214,182 162,182 Q 116,182 104,164 Q 98,142 110,124 Z',
      fill: '#EA580C',
    },
    // Boyun ve kafa
    {
      d: 'M 112,158 Q 98,120 96,86 L 122,98 Q 126,124 134,148 Z',
      fill: '#EA580C',
    },
    {
      d: 'M 98,86 Q 82,76 66,86 L 48,112 Q 46,126 62,128 L 88,120 Q 104,116 112,102 Z',
      fill: '#EA580C',
    },
    // Kulaklar
    {
      d: 'M 86,80 L 82,56 L 98,74 Z',
      fill: '#EA580C',
    },
    {
      d: 'M 98,78 L 102,54 L 110,76 Z',
      fill: '#C2410C',
    },
    // Dalgalı yele
    {
      d: 'M 106,76 Q 126,84 122,102 Q 134,112 126,128 Q 136,140 124,152 Q 116,134 114,114 Q 110,96 106,76 Z',
      fill: '#9A3412',
    },
  ],
  steps: [
    {
      voiceText: 'Önce zarif atımızın gövdesini çizelim!',
      paths: [
        {
          d: 'M 110,124 Q 160,118 214,126 Q 232,140 226,166 Q 214,182 162,182 Q 116,182 104,164 Q 98,142 110,124 Z',
        },
      ],
    },
    {
      voiceText: 'Şimdi uzun boynunu, kafasını ve kulaklarını çizelim.',
      paths: [
        { d: 'M 112,158 Q 98,120 96,86' },
        { d: 'M 122,98 Q 126,124 134,148' },
        {
          d: 'M 98,86 Q 82,76 66,86 L 48,112 Q 46,126 62,128 L 88,120 Q 104,116 112,102',
        },
        { d: 'M 86,80 L 82,56 L 98,74 Z' },
        { d: 'M 98,78 L 102,54 L 110,76 Z' },
      ],
    },
    {
      voiceText: 'Boynunun arkasına dalgalı ve gür yelesini ekleyelim!',
      paths: [
        {
          d: 'M 106,76 Q 126,84 122,102 Q 134,112 126,128 Q 136,140 124,152',
        },
      ],
    },
    {
      voiceText: 'Dört uzun bacağını ve toynaklarını çizelim.',
      paths: [
        { d: 'M 112,174 L 106,238 L 118,238 L 124,178' },
        { d: 'M 128,178 L 126,238 L 138,238 L 140,180' },
        { d: 'M 188,178 L 184,238 L 196,238 L 200,178' },
        { d: 'M 206,174 L 206,238 L 218,238 L 218,172' },
        {
          d: 'M 106,228 L 118,228 M 126,228 L 138,228 M 184,228 L 196,228 M 206,228 L 218,228',
        },
      ],
    },
    {
      voiceText: 'Arkasına rüzgarda dalgalanan uzun kuyruğunu çizelim!',
      paths: [
        {
          d: 'M 224,132 Q 254,128 258,158 Q 256,188 238,202 Q 230,186 238,166 Q 234,146 224,138',
        },
      ],
    },
    {
      voiceText: 'Gözünü, burun deliğini ve gülümsemesini çiz. Çok güzel oldu!',
      paths: [
        {
          d: 'M 73.5,96 A 4.5,4.5 0 1,0 82.5,96 A 4.5,4.5 0 1,0 73.5,96 Z',
          isFilled: true,
        },
        {
          d: 'M 53.5,116 A 2.5,2.5 0 1,0 58.5,116 A 2.5,2.5 0 1,0 53.5,116 Z',
          isFilled: true,
        },
        { d: 'M 54,124 Q 64,126 70,120' },
      ],
    },
  ],
};

export default at;
