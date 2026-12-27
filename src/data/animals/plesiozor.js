const plesiozor = {
  id: 'plesiozor',
  name: 'Deniz Dinozoru',
  order: 76,
  category: 'dinazor',
  difficulty: 2,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    // Arka yüzgeçler (gölge)
    { d: 'M 146,186 C 142,208 136,222 144,226 C 154,230 164,210 162,188 Z', fill: '#0284C7' },
    { d: 'M 196,182 C 194,200 194,212 202,214 C 210,214 214,198 210,180 Z', fill: '#0284C7' },
    // Gövde ve kuyruk
    { d: 'M 114,166 C 128,144 176,144 202,162 C 220,174 236,168 244,160 C 248,168 238,184 214,188 C 188,196 134,198 112,184 Z', fill: '#22D3EE' },
    // Uzun kuğu boynu ve kafa
    { d: 'M 114,166 C 102,142 104,106 94,82 C 88,66 74,58 60,62 C 46,66 44,82 54,90 C 64,96 74,90 78,84 C 84,108 84,146 112,184 Z', fill: '#38BDF8' },
    // Ön yüzgeçler
    { d: 'M 122,184 C 110,204 98,220 106,226 C 116,232 134,214 140,188 Z', fill: '#38BDF8' },
    { d: 'M 174,184 C 168,204 164,218 172,222 C 180,224 190,206 190,184 Z', fill: '#38BDF8' },
    // Sırt benekleri
    { d: 'M 142,162 A 6,6 0 1,0 154,162 A 6,6 0 1,0 142,162 Z', fill: '#A5F3FC' },
    { d: 'M 164,158 A 5,5 0 1,0 174,158 A 5,5 0 1,0 164,158 Z', fill: '#A5F3FC' },
    { d: 'M 182,166 A 4,4 0 1,0 190,166 A 4,4 0 1,0 182,166 Z', fill: '#A5F3FC' },
    // Göz akı
    { d: 'M 57,74 A 5,5 0 1,0 67,74 A 5,5 0 1,0 57,74 Z', fill: '#FFFFFF' }
  ],
  steps: [
    {
      voiceText: 'Deniz dinozorunun oval gövdesini ve kuyruğunu çizelim.',
      paths: [
        { d: 'M 114,166 C 128,144 176,144 202,162 C 220,174 236,168 244,160 C 248,168 238,184 214,188 C 188,196 134,198 112,184' }
      ]
    },
    {
      voiceText: 'Şimdi kuğu gibi kıvrılan uzun boynunu ve kafasını yapalım.',
      paths: [
        { d: 'M 114,166 C 102,142 104,106 94,82 C 88,66 74,58 60,62 C 46,66 44,82 54,90 C 64,96 74,90 78,84 C 84,108 84,146 112,184' }
      ]
    },
    {
      voiceText: 'Suda yüzmesi için dört güzel yüzgeç ekleyelim.',
      paths: [
        { d: 'M 122,184 C 110,204 98,220 106,226 C 116,232 134,214 140,190' },
        { d: 'M 146,188 C 142,208 136,222 144,226 C 154,230 164,210 162,190' },
        { d: 'M 174,186 C 168,204 164,218 172,222 C 180,224 190,206 190,186' },
        { d: 'M 196,184 C 194,200 194,212 202,214 C 210,214 214,198 210,182' }
      ]
    },
    {
      voiceText: 'Altına neşeli deniz dalgaları çizelim.',
      paths: [
        { d: 'M 44,238 Q 68,228 92,238 T 140,238 T 188,238 T 236,238 T 258,236' },
        { d: 'M 54,252 Q 78,244 102,252 T 150,252 T 198,252 T 246,252' }
      ]
    },
    {
      voiceText: 'Gözünü ve tatlı gülümsemesini çizelim.',
      paths: [
        { d: 'M 57,74 A 5,5 0 1,0 67,74 A 5,5 0 1,0 57,74 Z' },
        { d: 'M 58,74 A 2.5,2.5 0 1,0 63,74 A 2.5,2.5 0 1,0 58,74 Z', isFilled: true },
        { d: 'M 48,82 C 52,86 60,86 64,82' }
      ]
    },
    {
      voiceText: 'Sırtına sevimli benekler koyalım. Çok güzel oldu!',
      paths: [
        { d: 'M 142,162 A 6,6 0 1,0 154,162 A 6,6 0 1,0 142,162 Z' },
        { d: 'M 164,158 A 5,5 0 1,0 174,158 A 5,5 0 1,0 164,158 Z' },
        { d: 'M 182,166 A 4,4 0 1,0 190,166 A 4,4 0 1,0 182,166 Z' }
      ]
    }
  ]
};

export default plesiozor;
