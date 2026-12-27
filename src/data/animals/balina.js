const balina = {
  id: 'balina',
  name: 'Balina',
  order: 16,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#DBEAFE',
  accentColor: '#3B82F6',
  viewBox: '0 0 300 300',
  fills: [
    // Kuyruk
    { d: 'M 212,165 C 228,145 250,130 255,148 C 258,160 235,168 225,168 C 238,172 256,182 250,194 C 242,208 222,188 212,168 Z', fill: '#60A5FA' },
    // Ana Gövde
    { d: 'M 55,175 C 55,115 115,95 165,110 C 195,120 205,155 215,165 C 200,185 175,205 125,208 C 75,210 55,195 55,175 Z', fill: '#60A5FA' },
    // Beyaz Karın
    { d: 'M 62,185 Q 105,178 145,205 C 120,209 75,208 62,185 Z', fill: '#EFF6FF' },
    // Yan Yüzgeç
    { d: 'M 125,182 C 120,210 140,222 152,206 C 156,198 145,184 135,180 Z', fill: '#3B82F6' }
  ],
  steps: [
    {
      voiceText: 'Balinanın kocaman gövdesini çizelim.',
      paths: [
        { d: 'M 55,175 C 55,115 115,95 165,110 C 195,120 205,155 215,165 C 200,185 175,205 125,208 C 75,210 55,195 55,175 Z' }
      ]
    },
    {
      voiceText: 'Arkasına iki yapraklı kuyruğunu ekleyelim.',
      paths: [
        { d: 'M 212,165 C 228,145 250,130 255,148 C 258,160 235,168 225,168 C 238,172 256,182 250,194 C 242,208 222,188 212,168 Z' }
      ]
    },
    {
      voiceText: 'Altına küçük bir yüzgeç çizelim.',
      paths: [
        { d: 'M 125,182 C 120,210 140,222 152,206 C 156,198 145,184 135,180' }
      ]
    },
    {
      voiceText: 'Başının üstünden fışkıran suları yapalım.',
      paths: [
        { d: 'M 105,105 Q 90,65 72,72' },
        { d: 'M 66,74 A 4,4 0 1,0 74,74 A 4,4 0 1,0 66,74 Z', isFilled: true },
        { d: 'M 108,105 Q 122,65 140,72' },
        { d: 'M 138,74 A 4,4 0 1,0 146,74 A 4,4 0 1,0 138,74 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Karnının çizgisini ekleyelim.',
      paths: [
        { d: 'M 62,185 Q 105,178 145,205' }
      ]
    },
    {
      voiceText: 'Gözünü ve mutlu gülümsemesini çizelim, çok güzel oldu!',
      paths: [
        { d: 'M 80,155 A 5,5 0 1,0 90,155 A 5,5 0 1,0 80,155 Z', isFilled: true },
        { d: 'M 58,178 Q 75,186 92,176' }
      ]
    }
  ]
};

export default balina;
