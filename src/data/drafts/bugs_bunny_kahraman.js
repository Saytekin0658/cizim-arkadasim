const bugsBunnyKahraman = {
  id: 'bugs_bunny_kahraman',
  name: 'Bugs Bunny',
  order: 402,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.2,
  cardBg: '#F1F5F9',
  accentColor: '#E11D48',
  viewBox: '0 0 300 300',
  fills: [
    // Sol dik kulak (gri)
    {
      d: 'M 134,94 C 122,62 114,40 124,36 C 134,34 144,56 148,92 Z',
      fill: '#94A3B8',
    },
    // Sol kulak içi (pembe)
    {
      d: 'M 134,88 C 126,64 123,48 128,46 C 133,46 138,62 142,88 Z',
      fill: '#FDA4AF',
    },
    // Sağ kıvrık kulak (gri)
    {
      d: 'M 156,92 C 164,56 178,38 192,42 C 202,46 198,66 178,80 C 170,86 164,92 162,96 Z',
      fill: '#94A3B8',
    },
    // Sağ kulak içi (pembe)
    {
      d: 'M 162,88 C 168,64 178,50 186,52 C 190,54 186,66 174,76 Z',
      fill: '#FDA4AF',
    },
    // Kuyruk (beyaz ponpon)
    {
      d: 'M 178,214 C 190,206 202,212 198,224 C 194,232 182,230 176,222 Z',
      fill: '#FFFFFF',
    },
    // Gövde (gri)
    {
      d: 'M 128,150 C 116,174 114,206 124,228 L 176,228 C 186,206 184,174 172,150 Z',
      fill: '#94A3B8',
    },
    // Göbek (beyaz)
    {
      d: 'M 134,158 C 128,180 128,206 136,224 L 164,224 C 172,206 172,180 166,158 Z',
      fill: '#FFFFFF',
    },
    // Baş üstü (gri)
    {
      d: 'M 118,124 C 118,98 134,88 150,88 C 166,88 182,98 182,124 Z',
      fill: '#94A3B8',
    },
    // Yanaklar ve çene (beyaz)
    {
      d: 'M 108,124 C 102,134 112,146 126,148 C 138,154 162,154 174,148 C 188,146 198,134 192,124 C 182,120 170,124 150,124 C 130,124 118,120 108,124 Z',
      fill: '#FFFFFF',
    },
    // Gözler (beyaz)
    {
      d: 'M 132,110 A 8,13 0 1,0 148,110 A 8,13 0 1,0 132,110 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 152,110 A 8,13 0 1,0 168,110 A 8,13 0 1,0 152,110 Z',
      fill: '#FFFFFF',
    },
    // Göz bebekleri
    {
      d: 'M 137,113 A 3.5,5.5 0 1,0 144,113 A 3.5,5.5 0 1,0 137,113 Z',
      fill: '#0F172A',
    },
    {
      d: 'M 156,113 A 3.5,5.5 0 1,0 163,113 A 3.5,5.5 0 1,0 156,113 Z',
      fill: '#0F172A',
    },
    // Pembe burun
    {
      d: 'M 144,124 L 156,124 L 150,131 Z',
      fill: '#FB7185',
    },
    // Ön dişler (beyaz)
    {
      d: 'M 143,138 L 150,138 L 150,147 L 143,147 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 150,138 L 157,138 L 157,147 L 150,147 Z',
      fill: '#FFFFFF',
    },
    // Sol kol (gri) + eldiven (beyaz)
    {
      d: 'M 124,158 L 96,174 L 102,184 L 128,170 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 86,172 C 78,176 80,190 92,190 C 102,190 106,180 100,172 Z',
      fill: '#FFFFFF',
    },
    // Havuç yaprakları (yeşil)
    {
      d: 'M 72,154 L 64,138 L 76,146 L 80,132 L 84,148 L 94,140 L 82,156 Z',
      fill: '#22C55E',
    },
    // Havuç gövdesi (turuncu)
    {
      d: 'M 72,154 L 86,154 L 84,202 C 82,208 76,208 74,202 Z',
      fill: '#F97316',
    },
    // Sağ kol (gri) + eldiven (beyaz)
    {
      d: 'M 176,158 L 198,178 L 190,188 L 170,170 Z',
      fill: '#94A3B8',
    },
    {
      d: 'M 188,180 C 198,178 206,188 198,196 C 190,200 182,192 186,184 Z',
      fill: '#FFFFFF',
    },
    // Büyük tavşan ayakları (beyaz)
    {
      d: 'M 102,248 C 102,236 132,234 144,244 L 144,258 L 106,258 C 100,258 100,252 102,248 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 156,244 C 168,234 198,236 198,248 C 200,252 200,258 194,258 L 156,258 Z',
      fill: '#FFFFFF',
    },
  ],
  steps: [
    {
      voiceText: 'Bugs Bunny’nin başını ve kabarık beyaz yanaklarını çizelim.',
      paths: [
        { d: 'M 118,124 C 118,98 134,88 150,88 C 166,88 182,98 182,124' },
        {
          d: 'M 118,124 L 108,124 C 102,134 112,146 126,148 C 138,154 162,154 174,148 C 188,146 198,134 192,124 L 182,124',
        },
      ],
    },
    {
      voiceText: 'Uzun tavşan kulaklarını ve iç çizgilerini ekleyelim; biri hafifçe kıvrık olsun.',
      paths: [
        { d: 'M 134,94 C 122,62 114,40 124,36 C 134,34 144,56 148,92' },
        { d: 'M 134,86 C 128,64 125,50 128,48 C 132,48 136,62 140,86', strokeWidth: 2.3 },
        { d: 'M 156,92 C 164,56 178,38 192,42 C 202,46 198,66 178,80 C 170,86 164,92 162,96' },
        { d: 'M 162,86 C 168,64 178,52 185,53 C 188,55 184,65 174,74', strokeWidth: 2.3 },
      ],
    },
    {
      voiceText: 'İki uzun oval gözünü, göz bebeklerini ve kaşlarını çizelim.',
      paths: [
        { d: 'M 132,110 A 8,13 0 1,0 148,110 A 8,13 0 1,0 132,110 Z' },
        { d: 'M 152,110 A 8,13 0 1,0 168,110 A 8,13 0 1,0 152,110 Z' },
        { d: 'M 137,113 A 3.5,5.5 0 1,0 144,113 A 3.5,5.5 0 1,0 137,113 Z', isFilled: true },
        { d: 'M 156,113 A 3.5,5.5 0 1,0 163,113 A 3.5,5.5 0 1,0 156,113 Z', isFilled: true },
        { d: 'M 130,94 Q 140,89 147,94 M 153,94 Q 160,89 170,94', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Küçük üçgen burnunu, gülümsemesini ve iki tavşan dişini çizelim.',
      paths: [
        { d: 'M 144,124 L 156,124 L 150,131 Z' },
        { d: 'M 128,134 Q 150,144 172,134', strokeWidth: 2.6 },
        { d: 'M 143,138 L 143,147 L 150,147 L 150,138 M 150,147 L 157,147 L 157,138', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Yanaklarına üçer ince bıyık teli ekleyelim.',
      paths: [
        { d: 'M 122,129 L 94,123 M 120,134 L 90,134 M 122,139 L 96,144', strokeWidth: 2.2 },
        { d: 'M 178,129 L 206,123 M 180,134 L 210,134 M 178,139 L 204,144', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'İnce gövdesini ve önündeki beyaz karın bölgesini çizelim.',
      paths: [
        { d: 'M 128,150 C 116,174 114,206 124,228 L 176,228 C 186,206 184,174 172,150' },
        { d: 'M 134,158 C 128,180 128,206 136,224 M 166,158 C 172,180 172,206 164,224', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Sol kolunu, beyaz eldivenli elini ve sağ elini çizelim.',
      paths: [
        { d: 'M 124,158 L 96,174 M 128,170 L 102,184' },
        { d: 'M 86,172 C 78,176 80,190 92,190 C 102,190 106,180 100,172 Z', strokeWidth: 2.6 },
        { d: 'M 176,158 L 198,178 M 170,170 L 190,188' },
        { d: 'M 188,180 C 198,178 206,188 198,196 C 190,200 182,192 186,184 Z', strokeWidth: 2.6 },
      ],
    },
    {
      voiceText: 'Sol elinde tuttuğu taze havucu ve yeşil yapraklarını çizelim.',
      paths: [
        { d: 'M 72,154 L 86,154 L 84,202 C 82,208 76,208 74,202 Z' },
        { d: 'M 72,154 L 64,138 L 76,146 L 80,132 L 84,148 L 94,140 L 82,156', strokeWidth: 2.4 },
        { d: 'M 74,166 L 81,166 M 75,188 L 82,188', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Büyük tavşan ayaklarını, parmak çizgilerini ve ponpon kuyruğunu ekleyelim!',
      paths: [
        { d: 'M 126,228 L 126,244 M 138,228 L 138,244 M 162,228 L 162,244 M 174,228 L 174,244' },
        { d: 'M 102,248 C 102,236 132,234 144,244 L 144,258 L 106,258 C 100,258 100,252 102,248 Z' },
        { d: 'M 156,244 C 168,234 198,236 198,248 C 200,252 200,258 194,258 L 156,258 Z' },
        { d: 'M 114,258 L 114,250 M 126,258 L 126,250 M 174,258 L 174,250 M 186,258 L 186,250', strokeWidth: 2.2 },
        { d: 'M 178,214 C 190,206 202,212 198,224 C 194,232 182,230 176,222', strokeWidth: 2.6 },
      ],
    },
  ],
};

export default bugsBunnyKahraman;
