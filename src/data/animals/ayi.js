const ayi = {
  id: 'ayi',
  name: 'Ayı',
  order: 7,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FDE68A',
  accentColor: '#B45309',
  viewBox: '0 0 300 300',
  fills: [
    // Kulaklar (arka)
    {
      d: 'M 96,64 A 16,16 0 1,0 128,64 A 16,16 0 1,0 96,64 Z',
      fill: '#B45309'
    },
    {
      d: 'M 104,64 A 8,8 0 1,0 120,64 A 8,8 0 1,0 104,64 Z',
      fill: '#FDE68A'
    },
    {
      d: 'M 172,64 A 16,16 0 1,0 204,64 A 16,16 0 1,0 172,64 Z',
      fill: '#B45309'
    },
    {
      d: 'M 180,64 A 8,8 0 1,0 196,64 A 8,8 0 1,0 180,64 Z',
      fill: '#FDE68A'
    },
    // Sarılmak için açılmış kollar
    {
      d: 'M 104,152 C 84,140 66,126 52,130 C 42,134 42,150 54,154 C 68,158 84,166 98,172 Z',
      fill: '#B45309'
    },
    {
      d: 'M 196,152 C 216,140 234,126 248,130 C 258,134 258,150 246,154 C 232,158 216,166 202,172 Z',
      fill: '#B45309'
    },
    // Geniş yuvarlak gövde ve krem karın
    {
      d: 'M 94,176 A 56,50 0 1,0 206,176 A 56,50 0 1,0 94,176 Z',
      fill: '#D97706'
    },
    {
      d: 'M 116,180 A 34,30 0 1,0 184,180 A 34,30 0 1,0 116,180 Z',
      fill: '#FEF3C7'
    },
    // İki büyük yuvarlak ayak ve pati izi
    {
      d: 'M 84,224 A 22,24 0 1,0 128,224 A 22,24 0 1,0 84,224 Z',
      fill: '#B45309'
    },
    {
      d: 'M 94,228 A 12,13 0 1,0 118,228 A 12,13 0 1,0 94,228 Z',
      fill: '#FEF3C7'
    },
    {
      d: 'M 172,224 A 22,24 0 1,0 216,224 A 22,24 0 1,0 172,224 Z',
      fill: '#B45309'
    },
    {
      d: 'M 182,228 A 12,13 0 1,0 206,228 A 12,13 0 1,0 182,228 Z',
      fill: '#FEF3C7'
    },
    // Kafa ve krem burun bölgesi
    {
      d: 'M 106,98 A 44,38 0 1,0 194,98 A 44,38 0 1,0 106,98 Z',
      fill: '#D97706'
    },
    {
      d: 'M 132,108 A 18,14 0 1,0 168,108 A 18,14 0 1,0 132,108 Z',
      fill: '#FEF3C7'
    }
  ],
  steps: [
    {
      voiceText: 'Tombul, geniş bir ayıcık gövdesi çizelim!',
      paths: [
        { d: 'M 94,176 A 56,50 0 1,0 206,176 A 56,50 0 1,0 94,176 Z' },
        { d: 'M 116,180 A 34,30 0 1,0 184,180 A 34,30 0 1,0 116,180 Z' }
      ]
    },
    {
      voiceText: 'Sarılmak için iki yana açılmış kollarını çizelim!',
      paths: [
        { d: 'M 104,152 C 84,140 66,126 52,130 C 42,134 42,150 54,154 C 68,158 84,166 98,172 Z' },
        { d: 'M 196,152 C 216,140 234,126 248,130 C 258,134 258,150 246,154 C 232,158 216,166 202,172 Z' }
      ]
    },
    {
      voiceText: 'Yuvarlak kafasını ve küçük kulaklarını ekleyelim!',
      paths: [
        { d: 'M 106,98 A 44,38 0 1,0 194,98 A 44,38 0 1,0 106,98 Z' },
        { d: 'M 96,64 A 16,16 0 1,0 128,64 A 16,16 0 1,0 96,64 Z' },
        { d: 'M 172,64 A 16,16 0 1,0 204,64 A 16,16 0 1,0 172,64 Z' }
      ]
    },
    {
      voiceText: 'Öne bakan büyük ayaklarını ve pati izlerini çizelim!',
      paths: [
        { d: 'M 84,224 A 22,24 0 1,0 128,224 A 22,24 0 1,0 84,224 Z' },
        { d: 'M 94,228 A 12,13 0 1,0 118,228 A 12,13 0 1,0 94,228 Z' },
        { d: 'M 172,224 A 22,24 0 1,0 216,224 A 22,24 0 1,0 172,224 Z' },
        { d: 'M 182,228 A 12,13 0 1,0 206,228 A 12,13 0 1,0 182,228 Z' }
      ]
    },
    {
      voiceText: 'Patilerinin üstüne minik parmak benekleri koyalım!',
      paths: [
        { d: 'M 94,210 A 3.5,3.5 0 1,0 101,210 A 3.5,3.5 0 1,0 94,210 Z', isFilled: true },
        { d: 'M 102.5,207 A 3.5,3.5 0 1,0 109.5,207 A 3.5,3.5 0 1,0 102.5,207 Z', isFilled: true },
        { d: 'M 111,210 A 3.5,3.5 0 1,0 118,210 A 3.5,3.5 0 1,0 111,210 Z', isFilled: true },
        { d: 'M 182,210 A 3.5,3.5 0 1,0 189,210 A 3.5,3.5 0 1,0 182,210 Z', isFilled: true },
        { d: 'M 190.5,207 A 3.5,3.5 0 1,0 197.5,207 A 3.5,3.5 0 1,0 190.5,207 Z', isFilled: true },
        { d: 'M 199,210 A 3.5,3.5 0 1,0 206,210 A 3.5,3.5 0 1,0 199,210 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Krem burnunu, gözlerini ve gülüşünü çiz. Harikasın!',
      paths: [
        { d: 'M 132,108 A 18,14 0 1,0 168,108 A 18,14 0 1,0 132,108 Z' },
        { d: 'M 143,102 A 7,5 0 1,0 157,102 A 7,5 0 1,0 143,102 Z', isFilled: true },
        { d: 'M 127.5,88 A 4.5,4.5 0 1,0 136.5,88 A 4.5,4.5 0 1,0 127.5,88 Z', isFilled: true },
        { d: 'M 163.5,88 A 4.5,4.5 0 1,0 172.5,88 A 4.5,4.5 0 1,0 163.5,88 Z', isFilled: true },
        { d: 'M 150,107 L 150,113' },
        { d: 'M 141,112 Q 150,118 159,112' }
      ]
    }
  ]
};

export default ayi;
