const fil = {
  id: 'fil',
  name: 'Fil',
  order: 18,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#E2E8F0',
  accentColor: '#64748B',
  viewBox: '0 0 300 300',
  fills: [
    // Bacaklar
    { d: 'M 125,200 L 125,240 C 125,246 149,246 149,240 L 149,205 Z', fill: '#94A3B8' },
    { d: 'M 182,202 L 182,240 C 182,246 206,246 206,240 L 206,195 Z', fill: '#94A3B8' },
    // Gövde
    { d: 'M 110,165 A 58,46 0 1,0 226,165 A 58,46 0 1,0 110,165 Z', fill: '#CBD5E1' },
    // Kafa ve Hortum
    { d: 'M 64,125 A 38,38 0 1,0 140,125 A 38,38 0 1,0 64,125 Z', fill: '#CBD5E1' },
    { d: 'M 66,130 C 48,150 45,185 65,195 C 78,200 88,188 80,178 C 74,172 68,180 70,183 C 62,175 68,155 82,145 Z', fill: '#CBD5E1' },
    // Kulak
    { d: 'M 118,95 C 148,78 168,108 158,142 C 150,162 125,158 118,138 C 114,122 114,105 118,95 Z', fill: '#94A3B8' },
    // İç kulak pembe
    { d: 'M 126,105 C 144,96 155,114 148,134 C 143,146 128,143 125,130 Z', fill: '#FBCFE8', opacity: 0.7 }
  ],
  steps: [
    {
      voiceText: 'Filin büyük gövdesini çizelim.',
      paths: [
        { d: 'M 110,165 A 58,46 0 1,0 226,165 A 58,46 0 1,0 110,165 Z' }
      ]
    },
    {
      voiceText: 'Kafasını ve kıvrık hortumunu ekleyelim.',
      paths: [
        { d: 'M 64,125 A 38,38 0 1,0 140,125 A 38,38 0 1,0 64,125 Z' },
        { d: 'M 66,130 C 48,150 45,185 65,195 C 78,200 88,188 80,178 C 74,172 68,180 70,183' },
        { d: 'M 82,145 C 70,160 68,175 76,182' }
      ]
    },
    {
      voiceText: 'Kocaman bir kulak çizelim.',
      paths: [
        { d: 'M 118,95 C 148,78 168,108 158,142 C 150,162 125,158 118,138 C 114,122 114,105 118,95 Z' }
      ]
    },
    {
      voiceText: 'Altına iki kalın bacak yapalım.',
      paths: [
        { d: 'M 125,200 L 125,240 C 125,246 149,246 149,240 L 149,205' },
        { d: 'M 182,202 L 182,240 C 182,246 206,246 206,240 L 206,195' }
      ]
    },
    {
      voiceText: 'Arkasına minik kuyruğunu ekleyelim.',
      paths: [
        { d: 'M 225,160 Q 245,165 242,190' }
      ]
    },
    {
      voiceText: 'Gözünü ve tatlı gülümsemesini çizelim, çok güzel oldu!',
      paths: [
        { d: 'M 85,116 A 5,5 0 1,0 95,116 A 5,5 0 1,0 85,116 Z', isFilled: true },
        { d: 'M 78,136 Q 88,143 96,136' }
      ]
    }
  ]
};

export default fil;
