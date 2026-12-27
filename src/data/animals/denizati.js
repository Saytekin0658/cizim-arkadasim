const denizati = {
  id: 'denizati',
  name: 'Denizatı',
  order: 68,
  category: 'hayvan',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 176,108 Q 204,104 206,120 Q 198,132 204,142 Q 196,154 176,156 Z', fill: '#FDE047' },
    { d: 'M 140,56 L 146,44 L 154,56 L 164,48 L 164,62 Z', fill: '#F59E0B' },
    { d: 'M 144,56 C 124,56 112,72 108,82 L 78,86 Q 74,91 78,96 L 112,96 C 122,106 124,114 118,124 C 102,142 104,170 126,184 C 142,196 142,222 124,226 C 114,228 110,218 116,214 C 120,210 116,204 108,206 C 94,210 92,232 108,242 C 128,254 158,238 168,198 C 186,148 184,114 164,84 C 166,68 158,56 144,56 Z', fill: '#FBBF24' }
  ],
  steps: [
    {
      voiceText: 'Kıvrık kuyruklu ve uzun burunlu denizatı gövdesini çizelim!',
      paths: [
        { d: 'M 144,56 C 124,56 112,72 108,82 L 78,86 Q 74,91 78,96 L 112,96 C 122,106 124,114 118,124 C 102,142 104,170 126,184 C 142,196 142,222 124,226 C 114,228 110,218 116,214 C 120,210 116,204 108,206 C 94,210 92,232 108,242 C 128,254 158,238 168,198 C 186,148 184,114 164,84 C 166,68 158,56 144,56 Z' }
      ]
    },
    {
      voiceText: 'Başına minik bir taç ekleyelim.',
      paths: [
        { d: 'M 140,56 L 146,44 L 154,56 L 164,48 L 164,62' }
      ]
    },
    {
      voiceText: 'Sırtına dalgalı güzel bir yüzgeç çizelim!',
      paths: [
        { d: 'M 176,108 Q 204,104 206,120 Q 198,132 204,142 Q 196,154 176,156 Z' }
      ]
    },
    {
      voiceText: 'Karnına çizgiler çekerek süsleyelim.',
      paths: [
        { d: 'M 110,136 Q 128,134 146,138' },
        { d: 'M 108,152 Q 128,150 148,154' },
        { d: 'M 114,168 Q 130,166 148,170' }
      ]
    },
    {
      voiceText: 'Şirin gözünü ve yanağını çizelim, çok güzel oldu!',
      paths: [
        { d: 'M 125,78 A 5,5 0 1,0 135,78 A 5,5 0 1,0 125,78 Z', isFilled: true },
        { d: 'M 142,84 Q 148,92 142,100' }
      ]
    }
  ]
};

export default denizati;
