const penguen = {
  id: 'penguen',
  name: 'Penguen',
  order: 17,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#E0F2FE',
  accentColor: '#0EA5E9',
  viewBox: '0 0 300 300',
  fills: [
    // Kanatlar
    { d: 'M 92,135 C 62,155 60,192 80,198 C 90,200 94,180 92,165 Z', fill: '#334155' },
    { d: 'M 208,135 C 238,155 240,192 220,198 C 210,200 206,180 208,165 Z', fill: '#334155' },
    // Ayaklar
    { d: 'M 115,230 C 100,234 95,248 118,248 C 132,248 135,238 130,232 Z', fill: '#FB923C' },
    { d: 'M 185,230 C 200,234 205,248 182,248 C 168,248 165,238 170,232 Z', fill: '#FB923C' },
    // Dış Gövde
    { d: 'M 150,55 C 195,55 215,105 212,165 C 210,215 185,235 150,235 C 115,235 90,215 88,165 C 85,105 105,55 150,55 Z', fill: '#475569' },
    // Beyaz Yüz ve Karın
    { d: 'M 150,88 C 175,88 185,112 178,132 C 192,150 194,218 150,224 C 106,218 108,150 122,132 C 115,112 125,88 150,88 Z', fill: '#F8FAFC' },
    // Gaga
    { d: 'M 138,116 L 162,116 L 150,132 Z', fill: '#F97316' }
  ],
  steps: [
    {
      voiceText: 'Penguenin tombul gövdesini çizelim.',
      paths: [
        { d: 'M 150,55 C 195,55 215,105 212,165 C 210,215 185,235 150,235 C 115,235 90,215 88,165 C 85,105 105,55 150,55 Z' }
      ]
    },
    {
      voiceText: 'İçine beyaz yüzünü ve karnını çizelim.',
      paths: [
        { d: 'M 150,88 C 175,88 185,112 178,132 C 192,150 194,218 150,224 C 106,218 108,150 122,132 C 115,112 125,88 150,88 Z' }
      ]
    },
    {
      voiceText: 'İki yanına kanatlarını ekleyelim.',
      paths: [
        { d: 'M 92,135 C 62,155 60,192 80,198 C 90,200 94,180 92,165' },
        { d: 'M 208,135 C 238,155 240,192 220,198 C 210,200 206,180 208,165' }
      ]
    },
    {
      voiceText: 'Altına iki turuncu ayak yapalım.',
      paths: [
        { d: 'M 115,230 C 100,234 95,248 118,248 C 132,248 135,238 130,232' },
        { d: 'M 185,230 C 200,234 205,248 182,248 C 168,248 165,238 170,232' }
      ]
    },
    {
      voiceText: 'Gözlerini ve üçgen gagasını çizelim, harikasın!',
      paths: [
        { d: 'M 129,105 A 5,5 0 1,0 139,105 A 5,5 0 1,0 129,105 Z', isFilled: true },
        { d: 'M 161,105 A 5,5 0 1,0 171,105 A 5,5 0 1,0 161,105 Z', isFilled: true },
        { d: 'M 138,116 L 162,116 L 150,132 Z' }
      ]
    }
  ]
};

export default penguen;
