const sincap = {
  id: 'sincap',
  name: 'Sincap',
  order: 63,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FFEDD5',
  accentColor: '#D97706',
  viewBox: '0 0 300 300',
  fills: [
    // Dev S-kıvrımlı kabarık kuyruk
    {
      d: 'M 164,226 Q 236,226 248,158 Q 258,92 222,52 Q 194,38 176,66 Q 168,88 188,108 Q 206,126 192,162 Q 182,186 158,196 Z',
      fill: '#D97706',
    },
    // Arka kulak
    {
      d: 'M 116,78 L 126,48 L 132,82 Z',
      fill: '#B45309',
    },
    // Oturan gövde
    {
      d: 'M 106,136 Q 148,132 166,178 Q 174,226 146,236 L 98,236 Q 86,204 106,136 Z',
      fill: '#F59E0B',
    },
    // Karın açık renk
    {
      d: 'M 98,150 Q 114,154 116,192 Q 102,196 96,176 Z',
      fill: '#FEF3C7',
    },
    // Büyük arka ayak
    {
      d: 'M 118,224 L 82,226 Q 72,234 84,240 L 136,240 Q 148,236 142,224 Z',
      fill: '#D97706',
    },
    // Kafa
    {
      d: 'M 72,108 A 34,32 0 1,0 140,108 A 34,32 0 1,0 72,108 Z',
      fill: '#F59E0B',
    },
    // Ön kulak
    {
      d: 'M 94,80 L 92,50 L 112,74 Z',
      fill: '#F59E0B',
    },
    // Ön kol
    {
      d: 'M 100,158 Q 74,164 72,180 Q 82,188 102,176 Z',
      fill: '#D97706',
    },
    // Meşe palamudu
    {
      d: 'M 54,174 A 10,12 0 1,0 74,174 A 10,12 0 1,0 54,174 Z',
      fill: '#B45309',
    },
    {
      d: 'M 52,168 Q 64,154 76,168 Z',
      fill: '#78350F',
    },
  ],
  steps: [
    {
      voiceText: 'Önce sincabımızın yuvarlak kafasını ve sivri kulaklarını çizelim!',
      paths: [
        {
          d: 'M 72,108 A 34,32 0 1,0 140,108 A 34,32 0 1,0 72,108 Z',
        },
        { d: 'M 94,80 L 92,50 L 112,74 Z' },
        { d: 'M 116,78 L 126,48 L 132,82 Z' },
      ],
    },
    {
      voiceText: 'Şimdi oturan gövdesini ve büyük arka ayağını çizelim.',
      paths: [
        {
          d: 'M 106,136 Q 148,132 166,178 Q 174,226 146,236 L 98,236 Q 86,204 106,136 Z',
        },
        {
          d: 'M 118,224 L 82,226 Q 72,234 84,240 L 136,240 Q 148,236 142,224',
        },
      ],
    },
    {
      voiceText: 'Arkasına başından bile uzun, S gibi kıvrılan kocaman kuyruk çizelim!',
      paths: [
        {
          d: 'M 164,226 Q 236,226 248,158 Q 258,92 222,52 Q 194,38 176,66 Q 168,88 188,108 Q 206,126 192,162 Q 182,186 158,196',
        },
      ],
    },
    {
      voiceText: 'Ön patilerini ve elinde tuttuğu meşe palamudunu çizelim.',
      paths: [
        { d: 'M 100,158 Q 74,164 72,180 Q 82,188 102,176' },
        {
          d: 'M 54,174 A 10,12 0 1,0 74,174 A 10,12 0 1,0 54,174 Z',
        },
        { d: 'M 52,168 Q 64,154 76,168 Z' },
        { d: 'M 64,159 L 64,152' },
      ],
    },
    {
      voiceText: 'Karnındaki açık rengi, gözünü ve burnunu ekle. Çok güzel oldu!',
      paths: [
        { d: 'M 98,150 Q 114,154 116,192' },
        {
          d: 'M 85,102 A 5,5 0 1,0 95,102 A 5,5 0 1,0 85,102 Z',
          isFilled: true,
        },
        {
          d: 'M 68,112 A 4,4 0 1,0 76,112 A 4,4 0 1,0 68,112 Z',
          isFilled: true,
        },
        { d: 'M 76,120 Q 86,126 94,120' },
      ],
    },
  ],
};

export default sincap;
