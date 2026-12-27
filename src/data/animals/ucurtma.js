const ucurtma = {
  id: 'ucurtma',
  name: 'Uçurtma',
  order: 91,
  category: 'esya',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 133,46 L 148,106 L 88,94 Z',
      fill: '#F87171',
    },
    {
      d: 'M 133,46 L 208,118 L 148,106 Z',
      fill: '#FACC15',
    },
    {
      d: 'M 88,94 L 148,106 L 168,186 Z',
      fill: '#38BDF8',
    },
    {
      d: 'M 148,106 L 208,118 L 168,186 Z',
      fill: '#4ADE80',
    },
    {
      d: 'M 168,200 L 176,206 L 166,212 Z M 184,200 L 176,206 L 186,212 Z',
      fill: '#F472B6',
    },
    {
      d: 'M 146,223 L 154,229 L 144,235 Z M 162,223 L 154,229 L 164,235 Z',
      fill: '#FBBF24',
    },
    {
      d: 'M 142,243 L 150,249 L 140,255 Z M 158,243 L 150,249 L 160,255 Z',
      fill: '#A78BFA',
    },
  ],
  steps: [
    {
      voiceText: 'Önce uçurtmanın dört köşeli gövdesini çizelim!',
      paths: [
        { d: 'M 133,46 L 208,118 L 168,186 L 88,94 Z' },
      ],
    },
    {
      voiceText: 'İçine çapraz çıta çizgilerini çekelim!',
      paths: [
        { d: 'M 133,46 L 168,186' },
        { d: 'M 88,94 L 208,118' },
      ],
    },
    {
      voiceText: 'Altından kıvrılan uzun kuyruğunu çizelim!',
      paths: [
        { d: 'M 168,186 Q 190,210 162,226 Q 134,242 158,256' },
      ],
    },
    {
      voiceText: 'Kuyruğa iki tane sevimli fiyonk bağlayalım!',
      paths: [
        { d: 'M 168,200 L 176,206 L 166,212 Z M 184,200 L 176,206 L 186,212 Z' },
        { d: 'M 146,223 L 154,229 L 144,235 Z M 162,223 L 154,229 L 164,235 Z' },
      ],
    },
    {
      voiceText: 'Son fiyonğu da ekle, uçurtmamız uçmaya hazır, harikasın!',
      paths: [
        { d: 'M 142,243 L 150,249 L 140,255 Z M 158,243 L 150,249 L 160,255 Z' },
      ],
    },
  ],
};

export default ucurtma;
