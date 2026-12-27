const minecraftSteveKahraman = {
  id: 'minecraft_steve_kahraman',
  name: 'Minecraft Steve',
  order: 403,
  category: 'kahraman',
  ageGroup: 'kahramanlar',
  level: 4,
  difficulty: 3,
  strokeWidth: 3.0,
  cardBg: '#E0F2FE',
  accentColor: '#E11D48',
  viewBox: '0 0 300 300',
  fills: [
    // Baş 3D yan yüz (koyu ten)
    {
      d: 'M 178,52 L 194,44 L 194,104 L 178,112 Z',
      fill: '#B47B56',
    },
    // Baş üstü 3D yan saç
    {
      d: 'M 114,52 L 130,44 L 194,44 L 178,52 Z',
      fill: '#3E2723',
    },
    // Yüz ön plan (ten rengi)
    {
      d: 'M 114,52 L 178,52 L 178,112 L 114,112 Z',
      fill: '#D29B74',
    },
    // Basamaklı piksel saç (kahverengi)
    {
      d: 'M 114,52 L 178,52 L 178,72 L 170,72 L 170,64 L 122,64 L 122,72 L 114,72 Z',
      fill: '#4E342E',
    },
    // Sakal / ağız çerçevesi
    {
      d: 'M 134,94 L 158,94 L 158,112 L 134,112 Z',
      fill: '#5D4037',
    },
    // Burun
    {
      d: 'M 140,86 L 152,86 L 152,94 L 140,94 Z',
      fill: '#A66D4B',
    },
    // Göz beyazları
    {
      d: 'M 122,78 L 138,78 L 138,86 L 122,86 Z',
      fill: '#FFFFFF',
    },
    {
      d: 'M 154,78 L 170,78 L 170,86 L 154,86 Z',
      fill: '#FFFFFF',
    },
    // Mavi-mor piksel göz bebekleri
    {
      d: 'M 130,78 L 138,78 L 138,86 L 130,86 Z',
      fill: '#4338CA',
    },
    {
      d: 'M 154,78 L 162,78 L 162,86 L 154,86 Z',
      fill: '#4338CA',
    },
    // Tişört (turkuaz)
    {
      d: 'M 114,112 L 178,112 L 178,184 L 114,184 Z',
      fill: '#06B6D4',
    },
    // Tişört yan 3D gölge
    {
      d: 'M 178,112 L 190,106 L 190,178 L 178,184 Z',
      fill: '#0891B2',
    },
    // V yaka ten rengi
    {
      d: 'M 134,112 L 158,112 L 158,120 L 152,120 L 152,126 L 140,126 L 140,120 L 134,120 Z',
      fill: '#D29B74',
    },
    // Sol kol (aşağı inen)
    {
      d: 'M 88,112 L 114,112 L 114,142 L 88,142 Z',
      fill: '#06B6D4',
    },
    {
      d: 'M 88,142 L 114,142 L 114,186 L 88,186 Z',
      fill: '#D29B74',
    },
    // Sağ kol (kazma tutan hafif kalkık)
    {
      d: 'M 178,112 L 204,112 L 204,142 L 178,142 Z',
      fill: '#0891B2',
    },
    {
      d: 'M 184,142 L 210,136 L 220,172 L 194,178 Z',
      fill: '#D29B74',
    },
    // Pantolon (koyu mavi)
    {
      d: 'M 114,184 L 146,184 L 146,242 L 114,242 Z',
      fill: '#2563EB',
    },
    {
      d: 'M 146,184 L 178,184 L 178,242 L 146,242 Z',
      fill: '#1D4ED8',
    },
    // Ayakkabılar (gri)
    {
      d: 'M 114,242 L 146,242 L 146,258 L 114,258 Z',
      fill: '#64748B',
    },
    {
      d: 'M 146,242 L 178,242 L 178,258 L 146,258 Z',
      fill: '#475569',
    },
    // Elmas kazma sapı (kahverengi)
    {
      d: 'M 200,170 L 236,112 L 244,118 L 208,176 Z',
      fill: '#92400E',
    },
    // Elmas kazma ucu (parlak camgöbeği)
    {
      d: 'M 206,102 L 224,96 L 248,108 L 260,132 L 254,148 L 242,142 L 242,122 L 228,112 L 208,112 Z',
      fill: '#22D3EE',
    },
  ],
  steps: [
    {
      voiceText: 'Steve’in küp şeklindeki başını ve 3 boyutlu yan yüzeyini çizelim.',
      paths: [
        { d: 'M 114,52 L 178,52 L 178,112 L 114,112 Z' },
        { d: 'M 114,52 L 130,44 L 194,44 L 194,104 L 178,112 M 178,52 L 194,44', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Basamaklı piksel saçını ve üst saç çizgisini ekleyelim.',
      paths: [
        { d: 'M 114,72 L 122,72 L 122,64 L 170,64 L 170,72 L 178,72' },
        { d: 'M 178,64 L 194,56', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Dikdörtgen gözlerini, burnunu ve piksel sakalını çizelim.',
      paths: [
        { d: 'M 122,78 L 138,78 L 138,86 L 122,86 Z', strokeWidth: 2.4 },
        { d: 'M 154,78 L 170,78 L 170,86 L 154,86 Z', strokeWidth: 2.4 },
        { d: 'M 130,78 L 130,86 M 162,78 L 162,86', strokeWidth: 2.2 },
        { d: 'M 140,86 L 152,86 L 152,94 L 140,94 Z', strokeWidth: 2.2 },
        { d: 'M 134,112 L 134,94 L 158,94 L 158,112', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Kare gövdesini, tişört yakasını ve yan derinliğini çizelim.',
      paths: [
        { d: 'M 114,112 L 178,112 L 178,184 L 114,184 Z' },
        { d: 'M 178,112 L 190,106 L 190,178 L 178,184', strokeWidth: 2.4 },
        { d: 'M 134,112 L 134,120 L 140,120 L 140,126 L 152,126 L 152,120 L 158,120 L 158,112', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Sol kolunu ve tişört kol çizgisini tamamlayalım.',
      paths: [
        { d: 'M 88,112 L 114,112 L 114,186 L 88,186 Z' },
        { d: 'M 88,142 L 114,142', strokeWidth: 2.4 },
      ],
    },
    {
      voiceText: 'Elmas kazmayı tutan sağ kolunu çizelim.',
      paths: [
        { d: 'M 178,112 L 204,112 L 204,140 L 178,140' },
        { d: 'M 184,140 L 210,136 L 220,172 L 194,178 Z' },
      ],
    },
    {
      voiceText: 'Şimdi elindeki elmas kazmanın sapını ve piksel başlığını çizelim.',
      paths: [
        { d: 'M 200,170 L 236,112 L 244,118 L 208,176 Z', strokeWidth: 2.4 },
        { d: 'M 206,102 L 224,96 L 248,108 L 260,132 L 254,148 L 242,142 L 242,122 L 228,112 L 208,112 Z' },
        { d: 'M 224,104 L 240,114 L 250,132', strokeWidth: 2.0 },
      ],
    },
    {
      voiceText: 'Mavi pantolonunu ve iki bacağını ortadan ayıralım.',
      paths: [
        { d: 'M 114,184 L 114,242 L 178,242 L 178,184' },
        { d: 'M 146,184 L 146,242' },
        { d: 'M 178,242 L 190,236 L 190,178', strokeWidth: 2.2 },
      ],
    },
    {
      voiceText: 'Son olarak kare ayakkabılarını ve taban çizgilerini ekleyelim!',
      paths: [
        { d: 'M 114,242 L 114,258 L 178,258 L 178,242' },
        { d: 'M 146,242 L 146,258' },
        { d: 'M 114,251 L 178,251', strokeWidth: 2.2 },
      ],
    },
  ],
};

export default minecraftSteveKahraman;
