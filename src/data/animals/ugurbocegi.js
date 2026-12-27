const ugurbocegi = {
  id: 'ugurbocegi',
  name: 'Uğur Böceği',
  order: 12,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FEE2E2',
  accentColor: '#EF4444',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 110,110 C 112,68 188,68 190,110 Z', fill: '#334155' },
    { d: 'M 82,162 A 68,64 0 1,0 218,162 A 68,64 0 1,0 82,162 Z', fill: '#F87171' },
    { d: 'M 128,90 A 5,5 0 1,0 138,90 A 5,5 0 1,0 128,90 Z', fill: '#FFFFFF' },
    { d: 'M 162,90 A 5,5 0 1,0 172,90 A 5,5 0 1,0 162,90 Z', fill: '#FFFFFF' },
  ],
  steps: [
    {
      voiceText: 'Önce uğur böceğinin yuvarlak gövdesini çizelim.',
      paths: [
        { d: 'M 82,162 A 68,64 0 1,0 218,162 A 68,64 0 1,0 82,162 Z' },
      ],
    },
    {
      voiceText: 'Şimdi üstündeki siyah kafasını ekleyelim.',
      paths: [
        { d: 'M 110,110 C 112,68 188,68 190,110' },
      ],
    },
    {
      voiceText: 'Kanatlarını ayıran orta çizgiyi çizelim.',
      paths: [
        { d: 'M 150,100 L 150,226' },
      ],
    },
    {
      voiceText: 'İki kıvrık anten ekleyelim.',
      paths: [
        { d: 'M 134,80 C 122,56 106,54 102,64' },
        { d: 'M 166,80 C 178,56 194,54 198,64' },
      ],
    },
    {
      voiceText: 'Yanlarına altı küçük bacak çizelim.',
      paths: [
        { d: 'M 92,136 L 64,126' },
        { d: 'M 82,164 L 54,164' },
        { d: 'M 94,196 L 68,208' },
        { d: 'M 208,136 L 236,126' },
        { d: 'M 218,164 L 246,164' },
        { d: 'M 206,196 L 232,208' },
      ],
    },
    {
      voiceText: 'Son olarak kanatlarına siyah benekler koyalım. Çok güzel oldu!',
      paths: [
        { d: 'M 105,138 A 11,11 0 1,0 127,138 A 11,11 0 1,0 105,138 Z', isFilled: true },
        { d: 'M 105,184 A 13,13 0 1,0 131,184 A 13,13 0 1,0 105,184 Z', isFilled: true },
        { d: 'M 173,138 A 11,11 0 1,0 195,138 A 11,11 0 1,0 173,138 Z', isFilled: true },
        { d: 'M 169,184 A 13,13 0 1,0 195,184 A 13,13 0 1,0 169,184 Z', isFilled: true },
      ],
    },
  ],
};

export default ugurbocegi;
