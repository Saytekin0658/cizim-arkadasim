const koyun = {
  id: 'koyun',
  name: 'Koyun',
  order: 59,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#F8FAFC',
  accentColor: '#64748B',
  viewBox: '0 0 300 300',
  fills: [
    // Bacaklar
    {
      d: 'M 122,186 L 122,228 L 134,228 L 134,188 Z',
      fill: '#475569',
    },
    {
      d: 'M 142,190 L 142,228 L 154,228 L 154,192 Z',
      fill: '#64748B',
    },
    {
      d: 'M 196,192 L 196,228 L 208,228 L 208,190 Z',
      fill: '#64748B',
    },
    {
      d: 'M 216,188 L 216,228 L 228,228 L 228,186 Z',
      fill: '#475569',
    },
    // Minik kuyruk
    {
      d: 'M 244,148 Q 258,144 256,160 Q 248,166 242,158 Z',
      fill: '#FFFFFF',
    },
    // Kabarık bulut yün gövde
    {
      d: 'M 114,104 Q 126,80 154,88 Q 178,74 202,90 Q 230,86 240,112 Q 256,132 244,158 Q 250,184 222,190 Q 198,202 172,192 Q 144,202 122,186 Q 100,176 106,148 Q 98,122 114,104 Z',
      fill: '#FFFFFF',
    },
    // Sarkık arka kulak
    {
      d: 'M 110,114 Q 128,122 126,142 Q 116,148 106,132 Z',
      fill: '#475569',
    },
    // Koyu renk yüz
    {
      d: 'M 54,126 A 34,28 0 1,0 122,126 A 34,28 0 1,0 54,126 Z',
      fill: '#64748B',
    },
    // Sarkık ön kulak
    {
      d: 'M 70,116 Q 48,122 46,142 Q 56,150 70,136 Z',
      fill: '#475569',
    },
    // Baş üstü yün tacı
    {
      d: 'M 72,102 Q 82,86 96,94 Q 108,86 116,102 Q 102,110 88,106 Z',
      fill: '#FFFFFF',
    },
  ],
  steps: [
    {
      voiceText: 'Önce koyunumuzun bulut gibi kabarık yünlü gövdesini çizelim!',
      paths: [
        {
          d: 'M 114,104 Q 126,80 154,88 Q 178,74 202,90 Q 230,86 240,112 Q 256,132 244,158 Q 250,184 222,190 Q 198,202 172,192 Q 144,202 122,186 Q 100,176 106,148 Q 98,122 114,104 Z',
        },
      ],
    },
    {
      voiceText: 'Sol tarafına sola bakan sevimli kafasını çizelim.',
      paths: [
        {
          d: 'M 54,126 A 34,28 0 1,0 122,126 A 34,28 0 1,0 54,126 Z',
        },
      ],
    },
    {
      voiceText: 'Başının üstüne yün perçem ve iki sarkık kulak ekleyelim!',
      paths: [
        { d: 'M 72,102 Q 82,86 96,94 Q 108,86 116,102 Q 102,110 88,106 Z' },
        { d: 'M 70,116 Q 48,122 46,142 Q 56,150 70,136 Z' },
        { d: 'M 110,114 Q 128,122 126,142 Q 116,148 106,132 Z' },
      ],
    },
    {
      voiceText: 'Altına dört minik bacak ve arkasına pofuduk kuyruk çizelim.',
      paths: [
        { d: 'M 122,186 L 122,228 L 134,228 L 134,188' },
        { d: 'M 142,190 L 142,228 L 154,228 L 154,192' },
        { d: 'M 196,192 L 196,228 L 208,228 L 208,190' },
        { d: 'M 216,188 L 216,228 L 228,228 L 228,186' },
        { d: 'M 244,148 Q 258,144 256,160 Q 248,166 242,158' },
      ],
    },
    {
      voiceText: 'Gözlerini ve tatlı gülümsemesini ekleyelim. Çok güzel oldu!',
      paths: [
        {
          d: 'M 69.5,122 A 4.5,4.5 0 1,0 78.5,122 A 4.5,4.5 0 1,0 69.5,122 Z',
          isFilled: true,
        },
        {
          d: 'M 91.5,122 A 4.5,4.5 0 1,0 100.5,122 A 4.5,4.5 0 1,0 91.5,122 Z',
          isFilled: true,
        },
        { d: 'M 66,138 Q 76,144 86,138' },
      ],
    },
  ],
};

export default koyun;
