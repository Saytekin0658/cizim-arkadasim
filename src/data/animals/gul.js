const gul = {
  id: 'gul',
  name: 'Gül',
  order: 32,
  category: 'cicek',
  difficulty: 2,
  cardBg: '#FFE4E6',
  accentColor: '#F43F5E',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 150,210 C 114,200 104,178 126,180 C 140,182 148,196 150,210 Z', fill: '#86EFAC' },
    { d: 'M 150,226 C 186,216 196,194 174,196 C 160,198 152,212 150,226 Z', fill: '#4ADE80' },
    { d: 'M 147,156 L 153,156 L 153,256 L 147,256 Z', fill: '#22C55E' },
    { d: 'M 128,150 L 116,166 L 142,156 Z', fill: '#4ADE80' },
    { d: 'M 172,150 L 184,166 L 158,156 Z', fill: '#4ADE80' },
    { d: 'M 102,92 C 98,138 122,156 150,156 C 178,156 202,138 198,92 C 190,72 172,58 150,58 C 128,58 110,72 102,92 Z', fill: '#FB7185' },
  ],
  steps: [
    {
      voiceText: 'Önce gülümüzün yuvarlak goncasını çizelim.',
      paths: [
        { d: 'M 102,92 C 98,138 122,156 150,156 C 178,156 202,138 198,92 C 190,72 172,58 150,58 C 128,58 110,72 102,92 Z' },
      ],
    },
    {
      voiceText: 'İçine kıvrımlı gül yapraklarını çizelim.',
      paths: [
        { d: 'M 150,92 C 158,84 168,94 158,104 C 144,114 128,98 140,80 C 154,66 180,78 176,104' },
        { d: 'M 102,92 C 118,110 140,118 150,116' },
        { d: 'M 198,92 C 182,110 160,118 150,116' },
      ],
    },
    {
      voiceText: 'Goncanın altına minik yeşil çanak yapraklar ekleyelim.',
      paths: [
        { d: 'M 128,150 L 116,166 L 142,156' },
        { d: 'M 172,150 L 184,166 L 158,156' },
      ],
    },
    {
      voiceText: 'Şimdi aşağıya doğru düz sapını çizelim.',
      paths: [
        { d: 'M 150,156 L 150,256' },
      ],
    },
    {
      voiceText: 'Sapına iki yaprak ve minik dikenler ekleyelim.',
      paths: [
        { d: 'M 150,210 C 114,200 104,178 126,180 C 140,182 148,196 150,210' },
        { d: 'M 150,226 C 186,216 196,194 174,196 C 160,198 152,212 150,226' },
        { d: 'M 150,182 L 140,178 L 150,188' },
        { d: 'M 150,240 L 160,236 L 150,246' },
      ],
    },
    {
      voiceText: 'Gülümüz çok zarif oldu, harikasın!',
      paths: [
        { d: 'M 136,128 Q 150,136 164,128' },
      ],
    },
  ],
};

export default gul;
