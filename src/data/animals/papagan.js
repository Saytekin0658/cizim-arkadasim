const papagan = {
  id: 'papagan',
  name: 'Papağan',
  order: 71,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#DCFCE7',
  accentColor: '#16A34A',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 144,188 L 150,250 Q 158,254 162,246 L 156,188 Z', fill: '#3B82F6' },
    { d: 'M 156,188 L 166,242 Q 174,244 176,236 L 164,188 Z', fill: '#EF4444' },
    { d: 'M 56,178 L 244,178 Q 248,183 244,188 L 56,188 Q 52,183 56,178 Z', fill: '#A16207' },
    { d: 'M 224,178 Q 236,162 248,170 Q 240,180 224,178 Z', fill: '#4ADE80' },
    { d: 'M 128,74 Q 134,50 146,56 Q 140,66 138,74 Z', fill: '#EF4444' },
    { d: 'M 138,74 Q 150,52 160,62 Q 150,70 146,76 Z', fill: '#FACC15' },
    { d: 'M 120,76 C 144,68 166,84 170,114 C 174,142 164,174 140,180 C 120,184 108,164 110,136 C 110,114 106,86 120,76 Z', fill: '#22C55E' },
    { d: 'M 134,116 C 156,112 174,132 168,162 C 158,172 138,166 132,146 C 128,132 130,120 134,116 Z', fill: '#FACC15' },
    { d: 'M 114,84 Q 82,82 82,110 Q 94,104 108,104 Z', fill: '#FB923C' },
    { d: 'M 100,104 Q 100,116 112,114 Z', fill: '#FDE047' },
    { d: 'M 117,92 A 7,7 0 1,0 131,92 A 7,7 0 1,0 117,92 Z', fill: '#FFFFFF' }
  ],
  steps: [
    {
      voiceText: 'Papağanın üzerinde duracağı dalı ve yaprağı çizelim!',
      paths: [
        { d: 'M 56,178 L 244,178 Q 248,183 244,188 L 56,188 Q 52,183 56,178 Z' },
        { d: 'M 224,178 Q 236,162 248,170 Q 240,180 224,178 Z' }
      ]
    },
    {
      voiceText: 'Dala konmuş papağanın başını ve gövdesini yapalım.',
      paths: [
        { d: 'M 120,76 C 144,68 166,84 170,114 C 174,142 164,174 140,180 C 120,184 108,164 110,136 C 110,114 106,86 120,76 Z' }
      ]
    },
    {
      voiceText: 'Kıvrık büyük gagasını ve tepesindeki tüyleri çizelim!',
      paths: [
        { d: 'M 114,84 Q 82,82 82,110 Q 94,104 108,104 Z' },
        { d: 'M 100,104 Q 100,116 112,114 Z' },
        { d: 'M 128,74 Q 134,50 146,56 Q 140,66 138,74' },
        { d: 'M 138,74 Q 150,52 160,62 Q 150,70 146,76' }
      ]
    },
    {
      voiceText: 'Renkli kanadını ve parlak gözünü ekleyelim.',
      paths: [
        { d: 'M 134,116 C 156,112 174,132 168,162 C 158,172 138,166 132,146 C 128,132 130,120 134,116 Z' },
        { d: 'M 117,92 A 7,7 0 1,0 131,92 A 7,7 0 1,0 117,92 Z' },
        { d: 'M 119.5,92 A 3.5,3.5 0 1,0 126.5,92 A 3.5,3.5 0 1,0 119.5,92 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Dalı tutan pençelerini ve uzun kuyruk tüylerini çizelim, harikasın!',
      paths: [
        { d: 'M 126,176 Q 124,188 130,190' },
        { d: 'M 142,176 Q 140,188 146,190' },
        { d: 'M 144,188 L 150,250 Q 158,254 162,246 L 156,188 Z' },
        { d: 'M 156,188 L 166,242 Q 174,244 176,236 L 164,188 Z' }
      ]
    }
  ]
};

export default papagan;
