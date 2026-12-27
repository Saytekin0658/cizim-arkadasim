const ordek = {
  id: 'ordek',
  name: 'Ördek',
  order: 11,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 78,108 C 50,104 48,124 80,126 Z', fill: '#FB923C' },
    { d: 'M 104,144 C 88,186 106,226 164,226 C 216,226 240,192 246,154 C 228,162 206,162 190,158 C 176,154 156,144 144,136 Z', fill: '#FDE047' },
    { d: 'M 142,174 C 142,158 196,162 200,186 C 194,206 144,202 142,174 Z', fill: '#FACC15' },
    { d: 'M 76,108 A 40,38 0 1,0 156,108 A 40,38 0 1,0 76,108 Z', fill: '#FEF08A' },
    { d: 'M 114,116 A 8,5 0 1,0 130,116 A 8,5 0 1,0 114,116 Z', fill: '#FDA4AF', opacity: 0.65 },
  ],
  steps: [
    {
      voiceText: 'Önce ördeğimizin yuvarlak kafasını çizelim.',
      paths: [
        { d: 'M 76,108 A 40,38 0 1,0 156,108 A 40,38 0 1,0 76,108 Z' },
      ],
    },
    {
      voiceText: 'Şimdi turuncu gagasını ekleyelim.',
      paths: [
        { d: 'M 78,108 C 50,104 48,124 80,126' },
      ],
    },
    {
      voiceText: 'Yüzen gövdesini ve sivri kuyruğunu çizelim.',
      paths: [
        { d: 'M 104,144 C 88,186 106,226 164,226 C 216,226 240,192 246,154 C 228,162 206,162 190,158 C 176,154 156,144 144,136' },
      ],
    },
    {
      voiceText: 'Yanındaki kanadını çizelim.',
      paths: [
        { d: 'M 142,174 C 142,158 196,162 200,186 C 194,206 144,202 142,174 Z' },
      ],
    },
    {
      voiceText: 'Gözünü yapalım.',
      paths: [
        { d: 'M 100,100 A 6,6 0 1,0 112,100 A 6,6 0 1,0 100,100 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Son olarak altındaki su dalgalarını çizelim. Harikasın!',
      paths: [
        { d: 'M 64,234 Q 88,224 112,234 Q 136,244 160,234 Q 184,224 208,234 Q 232,244 252,234' },
      ],
    },
  ],
};

export default ordek;
