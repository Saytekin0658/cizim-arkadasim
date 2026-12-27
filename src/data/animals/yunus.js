const yunus = {
  id: 'yunus',
  name: 'Yunus',
  order: 67,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#DBEAFE',
  accentColor: '#2563EB',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 44,212 Q 70,194 96,212 T 148,212 T 200,212 T 256,212 L 256,248 L 44,248 Z', fill: '#93C5FD', opacity: 0.7 },
    { d: 'M 132,94 Q 144,60 166,62 Q 158,82 158,94 Z', fill: '#3B82F6' },
    { d: 'M 76,180 Q 48,162 46,184 Q 60,188 74,184 Q 58,204 72,214 Q 86,200 84,186 Z', fill: '#3B82F6' },
    { d: 'M 72,178 C 80,108 135,72 192,102 C 210,112 220,134 238,146 C 242,150 238,158 228,158 C 216,158 206,152 196,148 C 154,126 106,140 84,186 Z', fill: '#60A5FA' },
    { d: 'M 176,142 Q 162,174 178,180 Q 188,168 188,148 Z', fill: '#3B82F6' },
    { d: 'M 44,234 Q 70,216 96,234 T 148,234 T 200,234 T 256,234 L 256,248 L 44,248 Z', fill: '#60A5FA', opacity: 0.6 }
  ],
  steps: [
    {
      voiceText: 'Zıplayan yunusun yay gibi kıvrılan gövdesini çizelim!',
      paths: [
        { d: 'M 72,178 C 80,108 135,72 192,102 C 210,112 220,134 238,146 C 242,150 238,158 228,158 C 216,158 206,152 196,148 C 154,126 106,140 84,186 Z' }
      ]
    },
    {
      voiceText: 'Sırtına ve karnına iki yüzgeç ekleyelim.',
      paths: [
        { d: 'M 132,94 Q 144,60 166,62 Q 158,82 158,94 Z' },
        { d: 'M 176,142 Q 162,174 178,180 Q 188,168 188,148 Z' }
      ]
    },
    {
      voiceText: 'Şimdi iki kanatlı kuyruğunu çizelim!',
      paths: [
        { d: 'M 76,180 Q 48,162 46,184 Q 60,188 74,184 Q 58,204 72,214 Q 86,200 84,186 Z' }
      ]
    },
    {
      voiceText: 'Mutlu gözünü ve gülümseyen ağzını yapalım.',
      paths: [
        { d: 'M 199.5,134 A 4.5,4.5 0 1,0 208.5,134 A 4.5,4.5 0 1,0 199.5,134 Z', isFilled: true },
        { d: 'M 214,150 Q 224,154 232,150' }
      ]
    },
    {
      voiceText: 'Altına iki mavi deniz dalgası çizelim, harikasın!',
      paths: [
        { d: 'M 44,212 Q 70,194 96,212 T 148,212 T 200,212 T 256,212' },
        { d: 'M 44,234 Q 70,216 96,234 T 148,234 T 200,234 T 256,234' }
      ]
    }
  ]
};

export default yunus;
