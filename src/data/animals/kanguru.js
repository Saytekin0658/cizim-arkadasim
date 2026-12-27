const kanguru = {
  id: 'kanguru',
  name: 'Kanguru',
  order: 73,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#D97706',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 124,66 Q 130,42 140,46 Q 138,58 130,68 Z', fill: '#D97706' },
    { d: 'M 170,196 Q 214,206 248,186 Q 246,208 216,222 Q 186,232 162,216 Z', fill: '#F59E0B' },
    { d: 'M 126,118 C 146,114 176,144 174,188 C 172,216 144,226 124,214 C 106,202 108,166 116,138 C 120,126 122,120 126,118 Z', fill: '#FBBF24' },
    { d: 'M 116,126 C 114,104 110,92 102,86 C 90,84 84,74 92,68 C 102,60 124,62 130,78 C 134,92 134,110 134,122 Z', fill: '#FBBF24' },
    { d: 'M 114,66 Q 110,42 122,44 Q 126,56 122,66 Z', fill: '#F59E0B' },
    { d: 'M 110,174 C 108,158 130,158 130,174 Q 120,180 110,174 Z', fill: '#FDE68A' }
  ],
  steps: [
    {
      voiceText: 'Kangurunun öne eğilmiş gövdesini ve güçlü kuyruğunu çizelim!',
      paths: [
        { d: 'M 126,118 C 146,114 176,144 174,188 C 172,216 144,226 124,214 C 106,202 108,166 116,138 C 120,126 122,120 126,118 Z' },
        { d: 'M 170,196 Q 214,206 248,186 Q 246,208 216,222 Q 186,232 162,216 Z' }
      ]
    },
    {
      voiceText: 'Şimdi başını ve iki uzun kulağını yapalım.',
      paths: [
        { d: 'M 116,126 C 114,104 110,92 102,86 C 90,84 84,74 92,68 C 102,60 124,62 130,78 C 134,92 134,110 134,122' },
        { d: 'M 114,66 Q 110,42 122,44 Q 126,56 122,66' },
        { d: 'M 124,66 Q 130,42 140,46 Q 138,58 130,68' }
      ]
    },
    {
      voiceText: 'Zıplamak için büyük ayağını ve ön patisini çizelim!',
      paths: [
        { d: 'M 134,216 L 134,238 L 96,242 Q 92,236 102,232 L 122,232 L 122,212' },
        { d: 'M 114,140 Q 94,144 92,156 Q 98,160 106,154' }
      ]
    },
    {
      voiceText: 'Karnındaki keseden bakan yavru kanguruyu çizelim!',
      paths: [
        { d: 'M 108,174 Q 124,184 138,172' },
        { d: 'M 110,174 C 108,158 130,158 130,174' },
        { d: 'M 112,160 L 110,148 L 118,158' },
        { d: 'M 124,158 L 128,148 L 130,160' }
      ]
    },
    {
      voiceText: 'Anne ve yavrunun gözlerini ekleyelim, harikasın!',
      paths: [
        { d: 'M 104.5,72 A 3.5,3.5 0 1,0 111.5,72 A 3.5,3.5 0 1,0 104.5,72 Z', isFilled: true },
        { d: 'M 86,73 A 3,3 0 1,0 92,73 A 3,3 0 1,0 86,73 Z', isFilled: true },
        { d: 'M 114.5,166 A 2.5,2.5 0 1,0 119.5,166 A 2.5,2.5 0 1,0 114.5,166 Z', isFilled: true }
      ]
    }
  ]
};

export default kanguru;
