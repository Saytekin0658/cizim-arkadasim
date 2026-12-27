const flamingo = {
  id: 'flamingo',
  name: 'Flamingo',
  order: 70,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FCE7F3',
  accentColor: '#DB2777',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 198,144 Q 218,146 214,162 Q 204,160 196,158 Z', fill: '#F472B6' },
    { d: 'M 106,152 A 48,32 0 1,0 202,152 A 48,32 0 1,0 106,152 Z', fill: '#F9A8D4' },
    { d: 'M 122,146 Q 162,130 198,150 Q 174,174 132,166 Z', fill: '#F472B6' },
    { d: 'M 114,142 C 134,114 102,96 110,76 L 122,76 C 118,96 146,116 128,142 Z', fill: '#F9A8D4' },
    { d: 'M 100,66 A 16,14 0 1,0 132,66 A 16,14 0 1,0 100,66 Z', fill: '#F9A8D4' },
    { d: 'M 102,64 Q 80,64 78,86 Q 90,82 94,74 Q 98,74 104,74 Z', fill: '#FDBA74' },
    { d: 'M 86,74 Q 80,76 78,86 Q 88,82 92,76 Z', fill: '#334155' }
  ],
  steps: [
    {
      voiceText: 'Flamingonun yumurta gibi pembe gövdesini çizelim!',
      paths: [
        { d: 'M 106,152 A 48,32 0 1,0 202,152 A 48,32 0 1,0 106,152 Z' },
        { d: 'M 198,144 Q 218,146 214,162 Q 204,160 196,158' }
      ]
    },
    {
      voiceText: 'Şimdi S harfine benzeyen uzun boynunu ve başını yapalım.',
      paths: [
        { d: 'M 114,142 C 134,114 102,96 110,76' },
        { d: 'M 128,142 C 146,116 118,96 122,76' },
        { d: 'M 100,66 A 16,14 0 1,0 132,66 A 16,14 0 1,0 100,66 Z' }
      ]
    },
    {
      voiceText: 'Aşağı doğru kıvrılan gagasını ve gözünü çizelim.',
      paths: [
        { d: 'M 102,64 Q 80,64 78,86 Q 90,82 94,74 Q 98,74 104,74 Z' },
        { d: 'M 108.5,64 A 3.5,3.5 0 1,0 115.5,64 A 3.5,3.5 0 1,0 108.5,64 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Gövdesinin üstüne güzel bir kanat ekleyelim!',
      paths: [
        { d: 'M 122,146 Q 162,130 198,150 Q 174,174 132,166 Z' }
      ]
    },
    {
      voiceText: 'Tek uzun bacağını ve ayağını çizelim.',
      paths: [
        { d: 'M 156,184 L 156,248' },
        { d: 'M 142,248 L 168,248' },
        { d: 'M 156,248 L 146,254' }
      ]
    },
    {
      voiceText: 'Diğer bacağını da üçgen gibi kıvıralım, harikasın!',
      paths: [
        { d: 'M 144,182 L 178,212 L 156,214' }
      ]
    }
  ]
};

export default flamingo;
