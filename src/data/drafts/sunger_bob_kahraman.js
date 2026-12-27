const sungerBobKahraman = {
  id: 'sunger_bob_kahraman',
  name: 'Sünger Bob',
  order: 401,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.2,
  cardBg: '#FEF9C3',
  accentColor: '#E11D48',
  viewBox: '0 0 300 300',
  fills: [
    // Sağ yan derinlik (gölge sarı)
    {
      d: 'M 206,56 L 222,64 C 226,76 220,86 224,98 C 226,112 220,124 224,136 C 226,148 220,160 222,172 L 204,172 Z',
      fill: '#EAB308',
    },
    // Sağ yan pantolon derinliği
    {
      d: 'M 204,172 L 222,172 L 220,210 L 202,210 Z',
      fill: '#78350F',
    },
    // Ana sünger gövdesi (parlak sarı)
    {
      d: 'M 94,54 C 110,48 124,56 140,50 C 156,46 170,54 186,50 C 198,48 206,54 206,64 C 210,76 202,88 206,100 C 210,114 202,126 206,138 C 208,150 202,162 204,172 L 94,172 C 92,160 98,148 94,134 C 90,120 98,106 94,92 C 90,78 98,66 94,54 Z',
      fill: '#FACC15',
    },
    // Sünger gözenekleri
    {
      d: 'M 104,64 A 6,7 0 1,0 116,64 A 6,7 0 1,0 104,64 Z',
      fill: '#CA8A04',
      opacity: 0.45,
    },
    {
      d: 'M 184,64 A 5,6 0 1,0 194,64 A 5,6 0 1,0 184,64 Z',
      fill: '#CA8A04',
      opacity: 0.45,
    },
    {
      d: 'M 102,146 A 5,6 0 1,0 112,146 A 5,6 0 1,0 102,146 Z',
      fill: '#CA8A04',
      opacity: 0.45,
    },
    {
      d: 'M 188,148 A 6,5 0 1,0 200,148 A 6,5 0 1,0 188,148 Z',
      fill: '#CA8A04',
      opacity: 0.45,
    },
    // Beyaz gömlek
    {
      d: 'M 94,172 L 204,172 L 203,190 L 95,190 Z',
      fill: '#FFFFFF',
    },
    // Kahverengi kare pantolon
    {
      d: 'M 95,190 L 203,190 L 202,212 L 96,212 Z',
      fill: '#92400E',
    },
    // Paçalar
    {
      d: 'M 118,212 L 138,212 L 138,220 L 118,220 Z',
      fill: '#92400E',
    },
    {
      d: 'M 162,212 L 182,212 L 182,220 L 162,220 Z',
      fill: '#92400E',
    },
    // Kollar (sarı)
    {
      d: 'M 94,168 L 76,184 L 70,206 L 76,208 L 82,188 L 95,176 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 206,168 L 226,182 L 234,158 L 228,156 L 221,175 L 205,176 Z',
      fill: '#FACC15',
    },
    // Gömlek kolları
    {
      d: 'M 94,164 L 82,172 L 88,182 L 96,174 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 205,164 L 218,172 L 212,182 L 204,174 Z',
      fill: '#FFFFFF',
    },
    // Eller (sarı)
    {
      d: 'M 64,208 C 62,218 70,224 78,220 C 82,216 80,206 72,205 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 226,154 C 224,144 234,140 242,146 C 244,154 238,162 230,158 Z',
      fill: '#FACC15',
    },
    // Bacaklar (sarı + beyaz çorap)
    {
      d: 'M 125,220 L 131,220 L 131,246 L 125,246 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 169,220 L 175,220 L 175,246 L 169,246 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 124,234 L 132,234 L 132,246 L 124,246 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 168,234 L 176,234 L 176,246 L 168,246 Z',
      fill: '#FFFFFF',
    },
    // Siyah ayakkabılar
    {
      d: 'M 110,246 C 102,248 100,258 110,260 L 136,260 L 136,246 Z',
      fill: '#1E293B',
    },
    {
      d: 'M 164,246 L 164,260 L 190,260 C 200,258 198,248 190,246 Z',
      fill: '#1E293B',
    },
    // Kırmızı kravat
    {
      d: 'M 145,172 L 155,172 L 153,182 L 157,196 L 150,204 L 143,196 L 147,182 Z',
      fill: '#EF4444',
    },
    // Büyük beyaz gözler
    {
      d: 'M 110,96 A 19,21 0 1,0 148,96 A 19,21 0 1,0 110,96 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 148,96 A 19,21 0 1,0 186,96 A 19,21 0 1,0 148,96 Z',
      fill: '#FFFFFF',
    },
    // Mavi irisler
    {
      d: 'M 124,96 A 8,9 0 1,0 140,96 A 8,9 0 1,0 124,96 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 156,96 A 8,9 0 1,0 172,96 A 8,9 0 1,0 156,96 Z',
      fill: '#38BDF8',
    },
    // Siyah göz bebekleri
    {
      d: 'M 128,96 A 4,4.5 0 1,0 136,96 A 4,4.5 0 1,0 128,96 Z',
      fill: '#0F172A',
    },
    {
      d: 'M 160,96 A 4,4.5 0 1,0 168,96 A 4,4.5 0 1,0 160,96 Z',
      fill: '#0F172A',
    },
    // Ağız içi
    {
      d: 'M 118,128 Q 149,142 180,128 Q 176,154 149,154 Q 122,154 118,128 Z',
      fill: '#9F1239',
    },
    // Pembe dil
    {
      d: 'M 136,144 Q 149,138 162,144 Q 158,154 149,154 Q 140,154 136,144 Z',
      fill: '#FB7185',
    },
    // İki beyaz ön diş
    {
      d: 'M 138,131 L 147,132 L 147,141 L 138,141 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 151,132 L 160,131 L 160,141 L 151,141 Z',
      fill: '#FFFFFF',
    },
    // Yanaklar ve burun
    {
      d: 'M 110,122 A 7,5 0 1,0 124,122 A 7,5 0 1,0 110,122 Z',
      fill: '#FCA5A5',
    },
    {
      d: 'M 174,122 A 7,5 0 1,0 188,122 A 7,5 0 1,0 174,122 Z',
      fill: '#FCA5A5',
    },
    {
      d: 'M 145,104 C 156,102 162,110 156,116 C 150,120 142,116 144,108 Z',
      fill: '#FACC15',
    },
  ],
  steps: [
    {
      voiceText: 'Sünger Bob’un dalgalı kare sünger gövdesini çizerek başlayalım.',
      paths: [
        {
          d: 'M 94,54 C 110,48 124,56 140,50 C 156,46 170,54 186,50 C 198,48 206,54 206,64 C 210,76 202,88 206,100 C 210,114 202,126 206,138 C 208,150 202,162 204,172 L 94,172 C 92,160 98,148 94,134 C 90,120 98,106 94,92 C 90,78 98,66 94,54 Z',
        },
      ],
    },
    {
      voiceText: 'Sağ yanına 3 boyutlu derinlik kenarını ekleyelim.',
      paths: [
        {
          d: 'M 206,56 L 222,64 C 226,76 220,86 224,98 C 226,112 220,124 224,136 C 226,148 220,160 222,172 L 204,172',
          strokeWidth: 2.6,
        },
      ],
    },
    {
      voiceText: 'Şimdi iki büyük yuvarlak gözünü ve üçer kirpiğini çizelim.',
      paths: [
        { d: 'M 110,96 A 19,21 0 1,0 148,96 A 19,21 0 1,0 110,96 Z' },
        { d: 'M 148,96 A 19,21 0 1,0 186,96 A 19,21 0 1,0 148,96 Z' },
        { d: 'M 122,76 L 118,66 M 129,75 L 129,64 M 136,76 L 140,66', strokeWidth: 2.4 },
        { d: 'M 160,76 L 156,66 M 167,75 L 167,64 M 174,76 L 178,66', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Gözlerinin içine irisleri, göz bebeklerini ve parlak noktaları koyalım.',
      paths: [
        { d: 'M 124,96 A 8,9 0 1,0 140,96 A 8,9 0 1,0 124,96 Z', strokeWidth: 2.4 },
        { d: 'M 156,96 A 8,9 0 1,0 172,96 A 8,9 0 1,0 156,96 Z', strokeWidth: 2.4 },
        { d: 'M 128,96 A 4,4.5 0 1,0 136,96 A 4,4.5 0 1,0 128,96 Z', isFilled: true },
        { d: 'M 160,96 A 4,4.5 0 1,0 168,96 A 4,4.5 0 1,0 160,96 Z', isFilled: true },
      ],
    },
    {
      voiceText: 'Uzun kıvrık burnunu ve neşeli yanaklarını çizelim.',
      paths: [
        { d: 'M 145,104 C 156,102 162,110 156,116 C 150,120 142,116 144,108' },
        { d: 'M 110,122 Q 117,114 124,122', strokeWidth: 2.4 },
        { d: 'M 174,122 Q 181,114 188,122', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Geniş gülümsemesini, iki ön dişini ve dilini ekleyelim.',
      paths: [
        { d: 'M 118,128 Q 149,142 180,128 Q 176,154 149,154 Q 122,154 118,128 Z' },
        { d: 'M 138,131 L 147,132 L 147,141 L 138,141 Z', strokeWidth: 2.4 },
        { d: 'M 151,132 L 160,131 L 160,141 L 151,141 Z', strokeWidth: 2.4 },
        { d: 'M 137,145 Q 149,138 161,145', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Sünger üzerindeki minik gözenekleri ve çilleri ince çizgilerle yapalım.',
      paths: [
        { d: 'M 104,64 A 6,7 0 1,0 116,64 A 6,7 0 1,0 104,64 Z', strokeWidth: 2.2 },
        { d: 'M 184,64 A 5,6 0 1,0 194,64 A 5,6 0 1,0 184,64 Z', strokeWidth: 2.2 },
        { d: 'M 102,146 A 5,6 0 1,0 112,146 A 5,6 0 1,0 102,146 Z', strokeWidth: 2.2 },
        { d: 'M 188,148 A 6,5 0 1,0 200,148 A 6,5 0 1,0 188,148 Z', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Gömleğini, yakalarını ve kırmızı kravatını çizelim.',
      paths: [
        { d: 'M 94,172 L 95,190 L 203,190 L 204,172' },
        { d: 'M 122,172 L 136,184 L 148,172 M 152,172 L 164,184 L 178,172', strokeWidth: 2.4 },
        { d: 'M 145,172 L 155,172 L 153,182 L 157,196 L 150,204 L 143,196 L 147,182 Z', strokeWidth: 2.6 },
      ],
    },
    {
      voiceText: 'Kare pantolonunu, kemer çizgilerini ve paçalarını tamamlayalım.',
      paths: [
        { d: 'M 95,190 L 96,212 L 202,212 L 203,190' },
        { d: 'M 222,172 L 220,210 L 202,212', strokeWidth: 2.6 },
        { d: 'M 102,197 L 116,197 M 126,197 L 140,197 M 160,197 L 174,197 M 184,197 L 196,197', strokeWidth: 2.4 },
        { d: 'M 118,212 L 118,220 L 138,220 L 138,212 M 162,212 L 162,220 L 182,220 L 182,212' },
      ],
    },
    {
      voiceText: 'El sallayan sağ kolunu ve aşağı uzanan sol kolunu çizelim.',
      paths: [
        { d: 'M 94,164 L 82,172 L 88,182 L 95,176' },
        { d: 'M 84,178 L 72,206 M 88,182 L 77,208', strokeWidth: 2.8 },
        { d: 'M 64,208 C 62,218 70,224 78,220 C 82,216 80,206 72,205 Z', strokeWidth: 2.6 },
        { d: 'M 205,164 L 218,172 L 212,182 L 204,176' },
        { d: 'M 216,178 L 229,156 M 212,182 L 234,158', strokeWidth: 2.8 },
        { d: 'M 226,154 C 224,144 234,140 242,146 C 244,154 238,162 230,158 Z', strokeWidth: 2.6 },
      ],
    },
    {
      voiceText: 'Son olarak bacaklarını, çizgili çoraplarını ve ayakkabılarını çizelim!',
      paths: [
        { d: 'M 125,220 L 125,246 M 131,220 L 131,246', strokeWidth: 2.8 },
        { d: 'M 169,220 L 169,246 M 175,220 L 175,246', strokeWidth: 2.8 },
        { d: 'M 124,238 L 132,238 M 168,238 L 176,238', strokeWidth: 2.2 },
        { d: 'M 110,246 C 102,248 100,258 110,260 L 136,260 L 136,246 Z' },
        { d: 'M 164,246 L 164,260 L 190,260 C 200,258 198,248 190,246 Z' },
      ],
    },
  ],
};

export default sungerBobKahraman;
