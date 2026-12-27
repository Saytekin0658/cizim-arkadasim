const edgarKahraman = {
  id: 'edgar_kahraman',
  name: 'Edgar',
  order: 406,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.0,
  cardBg: '#EDE9FE',
  accentColor: '#7C3AED',
  viewBox: '0 0 300 300',
  fills: [
    // Atkının arkadan uzanan ucu (koyu mor taban)
    {
      d: 'M 176,128 C 194,142 204,172 222,188 C 234,196 248,198 260,202 L 254,218 C 242,216 232,218 222,212 C 198,200 184,166 168,142 Z',
      fill: '#3B1D6E',
    },
    // Atkı kuyruğundaki açık lavanta şeritler
    {
      d: 'M 184,144 C 192,154 198,164 202,174 L 190,178 C 184,166 178,156 174,148 Z',
      fill: '#DDD6FE',
    },
    {
      d: 'M 206,182 C 216,190 226,194 236,196 L 230,210 C 218,208 208,202 198,192 Z',
      fill: '#DDD6FE',
    },
    // Sol kulak (ten rengi)
    {
      d: 'M 80,104 C 68,104 66,120 78,124 L 88,122 Z',
      fill: '#F5D0B5',
    },
    // Yüz (ten rengi)
    {
      d: 'M 82,88 L 184,88 L 182,126 C 176,138 156,144 132,144 C 108,144 88,136 82,124 Z',
      fill: '#FDE2CC',
    },
    // Burun gölgesi
    {
      d: 'M 122,122 L 136,122 L 129,128 Z',
      fill: '#E2B496',
    },
    // Sol keskin göz (beyaz) + bebek (siyah)
    {
      d: 'M 90,102 C 98,98 114,100 120,108 C 118,120 100,124 90,116 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 103,108 A 4,5.5 0 1,0 111,108 A 4,5.5 0 1,0 103,108 Z',
      fill: '#0F172A',
    },
    // Perçemin altından hafif görünen sağ göz
    {
      d: 'M 142,108 C 148,104 156,104 160,110 C 156,118 144,118 142,112 Z',
      fill: '#FFFFFF',
    },
    // İkonik yana yatık koyu lacivert saç
    {
      d: 'M 74,104 C 62,74 82,40 132,38 C 180,36 208,64 204,104 C 200,116 186,122 174,120 C 166,118 160,112 154,112 C 138,118 118,108 100,96 C 90,94 84,100 82,106 Z',
      fill: '#0F172A',
    },
    // Saç üstü parlak lacivert dalga
    {
      d: 'M 86,62 C 112,44 162,42 192,68 C 170,56 122,56 88,74 Z',
      fill: '#1E3A5F',
      opacity: 0.85,
    },
    // Bacaklar (koyu lacivert-antrasit pantolon)
    {
      d: 'M 106,196 L 136,196 L 128,242 L 100,242 Z',
      fill: '#1E293B',
    },
    {
      d: 'M 144,196 L 176,196 L 182,242 L 154,242 Z',
      fill: '#1E293B',
    },
    // Sağ bacak dışındaki pembe dikey şerit
    {
      d: 'M 171,196 L 177,196 L 183,242 L 177,242 Z',
      fill: '#FDA4AF',
    },
    // Spor ayakkabılar (koyu lacivert gövde)
    {
      d: 'M 94,238 L 130,238 L 132,258 L 84,258 C 82,250 88,244 94,238 Z',
      fill: '#0F172A',
    },
    {
      d: 'M 152,238 L 186,238 C 192,244 196,250 194,258 L 150,258 Z',
      fill: '#0F172A',
    },
    // Ayakkabı burunları ve bantları (açık buz mavisi)
    {
      d: 'M 84,250 C 88,246 102,246 108,252 L 108,258 L 84,258 Z',
      fill: '#E0F2FE',
    },
    {
      d: 'M 152,252 C 158,246 172,246 178,250 L 178,258 L 152,258 Z',
      fill: '#E0F2FE',
    },
    {
      d: 'M 96,242 L 122,242 L 122,247 L 96,247 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 158,242 L 184,242 L 184,247 L 158,247 Z',
      fill: '#BAE6FD',
    },
    // Sol ve sağ kol tişört kolları (koyu gri-lacivert)
    {
      d: 'M 96,144 L 78,166 L 96,174 L 106,154 Z',
      fill: '#334155',
    },
    {
      d: 'M 176,142 L 198,162 L 184,174 L 168,154 Z',
      fill: '#334155',
    },
    // Ön kollar (ten rengi)
    {
      d: 'M 78,168 L 68,192 L 84,198 L 94,174 Z',
      fill: '#FDE2CC',
    },
    {
      d: 'M 184,172 L 196,196 L 180,202 L 170,176 Z',
      fill: '#FDE2CC',
    },
    // Mor parmaksız eldivenler
    {
      d: 'M 64,190 L 86,196 L 82,216 C 74,220 62,216 60,206 Z',
      fill: '#6D28D9',
    },
    {
      d: 'M 178,196 L 200,190 L 204,208 C 200,218 188,220 180,214 Z',
      fill: '#6D28D9',
    },
    // Gövde içi tişört (koyu gri-mavi)
    {
      d: 'M 102,140 L 174,140 L 174,192 L 102,192 Z',
      fill: '#334155',
    },
    // Kırmızı yelek (sol ve sağ kanat)
    {
      d: 'M 102,140 L 122,144 L 122,192 L 100,192 Z',
      fill: '#EF4444',
    },
    {
      d: 'M 146,144 L 174,140 L 174,192 L 146,192 Z',
      fill: '#EF4444',
    },
    // Tişört üzerindeki beyaz eriyen kurukafa
    {
      d: 'M 122,154 C 122,146 144,146 144,154 C 144,160 140,164 139,166 L 139,174 L 135,174 L 135,168 L 131,168 L 131,176 L 127,176 L 127,166 C 124,164 122,160 122,154 Z',
      fill: '#FFFFFF',
    },
    // Yelek yakasındaki rozetler (sarı yıldız + beyaz oval pin)
    {
      d: 'M 152,146 L 155,142 L 158,146 L 162,148 L 158,151 L 155,154 L 152,151 L 148,148 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 147,156 A 9,5.5 0 1,0 165,156 A 9,5.5 0 1,0 147,156 Z',
      fill: '#FFFFFF',
    },
    // Kalın çizgili boyun atkısı (koyu mor taban)
    {
      d: 'M 80,124 C 98,116 164,114 188,122 C 194,132 192,144 184,150 C 154,156 108,156 84,148 C 76,142 74,132 80,124 Z',
      fill: '#3B1D6E',
    },
    // Atkı üzerindeki açık lavanta dikey şeritler
    {
      d: 'M 94,122 L 106,120 L 108,151 L 94,150 Z',
      fill: '#E2E8F0',
    },
    {
      d: 'M 126,118 L 140,118 L 140,153 L 126,153 Z',
      fill: '#E2E8F0',
    },
    {
      d: 'M 160,120 L 174,121 L 172,151 L 158,152 Z',
      fill: '#E2E8F0',
    },
    // Zımbalı mor kemer
    {
      d: 'M 98,186 L 180,186 L 180,200 L 98,200 Z',
      fill: '#3B1D6E',
    },
    // Kemer tokası (açık mavi halka) ve sarı klips
    {
      d: 'M 116,193 A 9,9 0 1,0 134,193 A 9,9 0 1,0 116,193 Z',
      fill: '#BAE6FD',
    },
    {
      d: 'M 121,193 A 4,4 0 1,0 129,193 A 4,4 0 1,0 121,193 Z',
      fill: '#3B1D6E',
    },
    {
      d: 'M 102,188 L 110,188 L 110,198 L 102,198 Z',
      fill: '#FACC15',
    },
    // Kemer zımbaları
    {
      d: 'M 142,190 L 148,190 L 148,196 L 142,196 Z',
      fill: '#E0F2FE',
    },
    {
      d: 'M 160,190 L 166,190 L 166,196 L 160,196 Z',
      fill: '#E0F2FE',
    },
  ],
  steps: [
    {
      voiceText: 'Edgar’ın yüzünü kapatan havalı yana yatık saçını çizerek başlayalım.',
      paths: [
        {
          d: 'M 74,104 C 62,74 82,40 132,38 C 180,36 208,64 204,104 C 200,116 186,122 174,120 C 166,118 160,112 154,112 C 138,118 118,108 100,96 C 90,94 84,100 82,106 Z',
        },
        {
          d: 'M 86,62 C 114,46 160,46 190,68',
          strokeWidth: 2.2,
        },
      ],
    },
    {
      voiceText: 'Yüz hattını, sol kulağını ve keskin bakışlı gözlerini çizelim.',
      paths: [
        { d: 'M 82,98 L 82,124 M 184,116 L 182,126' },
        { d: 'M 80,104 C 68,104 66,120 78,124', strokeWidth: 2.5 },
        { d: 'M 90,102 C 98,98 114,100 120,108 C 118,120 100,124 90,116 Z', strokeWidth: 2.5 },
        { d: 'M 103,108 A 4,5.5 0 1,0 111,108 A 4,5.5 0 1,0 103,108 Z', isFilled: true },
        { d: 'M 142,110 C 148,118 158,116 160,110', strokeWidth: 2.3 },
        { d: 'M 122,122 L 129,128 L 136,122', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Çenesini saran kalın boyun atkısını ve dikey çizgilerini çizelim.',
      paths: [
        {
          d: 'M 80,124 C 98,116 164,114 188,122 C 194,132 192,144 184,150 C 154,156 108,156 84,148 C 76,142 74,132 80,124 Z',
        },
        {
          d: 'M 94,122 L 94,150 M 106,120 L 108,151 M 126,118 L 126,153 M 140,118 L 140,153 M 160,120 L 158,152 M 174,121 L 172,151',
          strokeWidth: 2.2,
        },
      ],
    },
    {
      voiceText: 'Atkının sağ tarafa doğru dalgalanan uzun ucunu ve püsküllerini ekleyelim.',
      paths: [
        {
          d: 'M 184,134 C 198,148 206,174 224,188 C 236,196 248,198 260,202 L 254,218 C 242,216 232,218 222,212 C 198,200 186,170 172,150',
        },
        {
          d: 'M 182,144 L 194,158 M 190,178 L 204,174 M 200,192 L 212,184 M 230,210 L 236,196',
          strokeWidth: 2.2,
        },
      ],
    },
    {
      voiceText: 'Açık kırmızı yeleğini ve içindeki koyu tişörtünü çizelim.',
      paths: [
        { d: 'M 102,148 L 100,190 L 174,190 L 174,146' },
        { d: 'M 122,150 L 122,190 M 146,150 L 146,190', strokeWidth: 2.5 },
        { d: 'M 156,166 L 168,166 L 168,176 L 156,176 Z', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Tişörtteki eriyen kurukafa desenini ve yelekteki rozetleri ince çizgilerle yapalım.',
      paths: [
        {
          d: 'M 122,155 C 122,148 144,148 144,155 C 144,160 140,164 139,166 L 139,174 L 135,174 L 135,168 L 131,168 L 131,176 L 127,176 L 127,166 C 124,164 122,160 122,155 Z',
          strokeWidth: 2.0,
        },
        {
          d: 'M 127,154 L 131,158 M 131,154 L 127,158 M 135,154 L 139,158 M 139,154 L 135,158',
          strokeWidth: 1.8,
        },
        { d: 'M 147,156 A 9,5.5 0 1,0 165,156 A 9,5.5 0 1,0 147,156 Z', strokeWidth: 2.0 },
        { d: 'M 152,146 L 155,142 L 158,146 L 160,151 L 152,151 Z', strokeWidth: 1.9 },
      ],
    },
    {
      voiceText: 'Zımbalı mor kemerini ve halka şeklindeki tokasını çizelim.',
      paths: [
        { d: 'M 98,186 L 180,186 L 180,200 L 98,200 Z' },
        { d: 'M 116,193 A 9,9 0 1,0 134,193 A 9,9 0 1,0 116,193 Z', strokeWidth: 2.4 },
        { d: 'M 121,193 A 4,4 0 1,0 129,193 A 4,4 0 1,0 121,193 Z', strokeWidth: 2.0 },
        { d: 'M 102,188 L 110,188 L 110,198 L 102,198 Z M 142,190 L 148,190 L 148,196 L 142,196 Z M 160,190 L 166,190 L 166,196 L 160,196 Z', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'İki kolunu, bileklerini ve parmaksız mor eldivenlerini çizelim.',
      paths: [
        { d: 'M 96,146 L 78,166 L 68,192 M 102,158 L 94,174 L 84,196' },
        { d: 'M 78,166 L 94,174', strokeWidth: 2.2 },
        { d: 'M 64,190 L 86,196 L 82,216 C 74,220 62,216 60,206 Z', strokeWidth: 2.6 },
        { d: 'M 176,146 L 198,162 L 184,174 L 198,192 M 170,158 L 170,176 L 180,198' },
        { d: 'M 178,196 L 200,190 L 204,208 C 200,218 188,220 180,214 Z', strokeWidth: 2.6 },
        { d: 'M 68,196 L 74,202 M 74,196 L 68,202 M 188,194 L 194,200 M 194,194 L 188,200', strokeWidth: 1.9 },
      ],
    },
    {
      voiceText: 'Pantolonunun bacaklarını ve yanındaki pembe şeridi ekleyelim.',
      paths: [
        { d: 'M 106,200 L 100,238 M 136,200 L 128,238' },
        { d: 'M 144,200 L 154,238 M 176,200 L 182,238' },
        { d: 'M 171,200 L 177,238', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Son olarak kalın tabanlı spor ayakkabılarını ve bantlarını çizelim!',
      paths: [
        { d: 'M 94,238 L 130,238 L 132,258 L 84,258 C 82,250 88,244 94,238 Z' },
        { d: 'M 152,238 L 186,238 C 192,244 196,250 194,258 L 150,258 Z' },
        { d: 'M 96,242 L 122,242 L 122,247 L 96,247 Z M 158,242 L 184,242 L 184,247 L 158,247 Z', strokeWidth: 2.0 },
        { d: 'M 86,250 Q 98,246 108,252 L 108,258 M 152,252 Q 164,246 178,250 L 178,258', strokeWidth: 2.1 },
      ],
    },
  ],
};

export default edgarKahraman;
