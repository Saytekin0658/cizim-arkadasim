const pikachuKahraman = {
  id: 'pikachu_kahraman',
  name: 'Pikachu',
  order: 405,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.2,
  cardBg: '#FEF9C3',
  accentColor: '#E11D48',
  viewBox: '0 0 300 300',
  fills: [
    // Şimşek kuyruk (kahverengi kök + sarı yıldırım)
    {
      d: 'M 176,204 L 196,190 L 192,176 L 218,160 L 212,140 L 250,114 L 246,154 L 228,164 L 234,182 L 204,198 L 208,210 L 178,220 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 176,204 L 194,192 L 198,210 L 178,220 Z',
      fill: '#92400E',
    },
    // Sol kulak (sarı + siyah uç)
    {
      d: 'M 102,102 C 80,82 68,54 76,44 C 84,38 104,58 118,86 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 76,44 C 82,40 94,50 102,64 C 92,66 84,70 80,76 C 74,62 72,48 76,44 Z',
      fill: '#1E293B',
    },
    // Sağ kulak (sarı + siyah uç)
    {
      d: 'M 164,86 C 178,58 198,38 206,44 C 214,54 202,82 180,102 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 206,44 C 210,48 208,62 202,76 C 198,70 190,66 180,64 C 188,50 200,40 206,44 Z',
      fill: '#1E293B',
    },
    // Gövde (sarı)
    {
      d: 'M 104,158 C 96,184 96,222 108,242 L 174,242 C 186,222 186,184 178,158 Z',
      fill: '#FACC15',
    },
    // Baş (sarı)
    {
      d: 'M 92,126 C 90,94 114,78 141,78 C 168,78 192,94 190,126 C 192,146 176,162 141,162 C 106,162 90,146 92,126 Z',
      fill: '#FACC15',
    },
    // Ayaklar (sarı)
    {
      d: 'M 102,242 C 92,244 90,256 102,258 L 128,258 C 132,250 126,242 116,242 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 154,242 C 150,250 154,258 164,258 L 180,258 C 192,256 190,244 180,242 Z',
      fill: '#FACC15',
    },
    // Ön kollar (sarı)
    {
      d: 'M 108,166 C 106,182 116,194 128,190 C 134,186 130,172 122,164 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 174,166 C 176,182 166,194 154,190 C 148,186 152,172 160,164 Z',
      fill: '#FACC15',
    },
    // Kırmızı elektrik yanaklar
    {
      d: 'M 96,136 A 10,10 0 1,0 116,136 A 10,10 0 1,0 96,136 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 166,136 A 10,10 0 1,0 186,136 A 10,10 0 1,0 166,136 Z',
      fill: '#EF4444',
    },
    // Gözler (siyah + beyaz parlaklık)
    {
      d: 'M 112,118 A 8,9 0 1,0 128,118 A 8,9 0 1,0 112,118 Z',
      fill: '#0F172A',
    },
    {
      d: 'M 154,118 A 8,9 0 1,0 170,118 A 8,9 0 1,0 154,118 Z',
      fill: '#0F172A',
    },
    {
      d: 'M 116,114 A 3,3 0 1,0 122,114 A 3,3 0 1,0 116,114 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 158,114 A 3,3 0 1,0 164,114 A 3,3 0 1,0 158,114 Z',
      fill: '#FFFFFF',
    },
    // Ağız içi
    {
      d: 'M 134,136 Q 141,148 148,136 Z',
      fill: '#FB7185',
    },
  ],
  steps: [
    {
      voiceText: 'Pikachu’nun tombiş yanaklı yuvarlak başını çizerek başlayalım.',
      paths: [
        {
          d: 'M 92,126 C 90,94 114,78 141,78 C 168,78 192,94 190,126 C 192,146 176,162 141,162 C 106,162 90,146 92,126 Z',
        },
      ],
    },
    {
      voiceText: 'İki uzun sivri kulağını ve siyah kulak uçlarını çizelim.',
      paths: [
        { d: 'M 102,102 C 80,82 68,54 76,44 C 84,38 104,58 118,86' },
        { d: 'M 80,76 C 84,70 92,66 102,64', strokeWidth: 2.4 },
        { d: 'M 164,86 C 178,58 198,38 206,44 C 214,54 202,82 180,102' },
        { d: 'M 202,76 C 198,70 190,66 180,64', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Parlak büyük gözlerini ve içindeki beyaz ışık noktalarını ekleyelim.',
      paths: [
        { d: 'M 112,118 A 8,9 0 1,0 128,118 A 8,9 0 1,0 112,118 Z', isFilled: true },
        { d: 'M 154,118 A 8,9 0 1,0 170,118 A 8,9 0 1,0 154,118 Z', isFilled: true },
        { d: 'M 116,114 A 2.5,2.5 0 1,0 121,114 A 2.5,2.5 0 1,0 116,114 Z', strokeWidth: 1.8 },
        { d: 'M 158,114 A 2.5,2.5 0 1,0 163,114 A 2.5,2.5 0 1,0 158,114 Z', strokeWidth: 1.8 },
      ],
    },
    {
      voiceText: 'Minik burnunu, sevimli gülümsemesini ve kırmızı elektrik yanaklarını çizelim.',
      paths: [
        { d: 'M 138,126 L 144,126 L 141,130 Z', isFilled: true },
        { d: 'M 129,134 Q 135,140 141,134 Q 147,140 153,134', strokeWidth: 2.5 },
        { d: 'M 96,136 A 10,10 0 1,0 116,136 A 10,10 0 1,0 96,136 Z', strokeWidth: 2.4 },
        { d: 'M 166,136 A 10,10 0 1,0 186,136 A 10,10 0 1,0 166,136 Z', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Gövdesini, kollarını ve minik parmak çizgilerini tamamlayalım.',
      paths: [
        { d: 'M 104,158 C 96,184 96,222 108,242 L 174,242 C 186,222 186,184 178,158' },
        { d: 'M 108,166 C 106,182 116,194 128,190 C 134,186 130,172 122,164', strokeWidth: 2.6 },
        { d: 'M 174,166 C 176,182 166,194 154,190 C 148,186 152,172 160,164', strokeWidth: 2.6 },
      ],
    },
    {
      voiceText: 'Ayaklarını ve parmak çizgilerini ekleyelim.',
      paths: [
        { d: 'M 102,242 C 92,244 90,256 102,258 L 128,258 C 132,250 126,242 116,242' },
        { d: 'M 154,242 C 150,250 154,258 164,258 L 180,258 C 192,256 190,244 180,242' },
        { d: 'M 104,258 L 106,251 M 114,258 L 115,251 M 168,258 L 167,251 M 178,258 L 176,251', strokeWidth: 2.1 },
      ],
    },
    {
      voiceText: 'Yıldırım şeklindeki meşhur kuyruğunu çizelim.',
      paths: [
        {
          d: 'M 176,204 L 196,190 L 192,176 L 218,160 L 212,140 L 250,114 L 246,154 L 228,164 L 234,182 L 204,198 L 208,210 L 178,220',
        },
        { d: 'M 188,196 L 192,212', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Son olarak yanaklarından çıkan elektrik kıvılcımlarını çizelim!',
      paths: [
        { d: 'M 72,126 L 60,118 L 66,130 L 54,132 L 66,140', strokeWidth: 2.2 },
        { d: 'M 206,126 L 218,118 L 212,130 L 224,132 L 212,140', strokeWidth: 2.2 },
        { d: 'M 254,104 L 264,96 M 256,122 L 268,120', strokeWidth: 2.0 },
      ],
    },
  ],
};

export default pikachuKahraman;
