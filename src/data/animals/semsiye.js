const semsiye = {
  id: 'semsiye',
  name: 'Şemsiye',
  order: 41,
  category: 'esya',
  difficulty: 1,
  cardBg: '#E0F2FE',
  accentColor: '#0284C7',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 60,145 A 90,85 0 0,1 240,145 A 30,16 0 0,0 180,145 A 30,16 0 0,0 120,145 A 30,16 0 0,0 60,145 Z', fill: '#7DD3FC' },
    { d: 'M 92,105 A 8,8 0 1,0 108,105 A 8,8 0 1,0 92,105 Z', fill: '#FEF08A' },
    { d: 'M 142,88 A 8,8 0 1,0 158,88 A 8,8 0 1,0 142,88 Z', fill: '#FDBA74' },
    { d: 'M 192,105 A 8,8 0 1,0 208,105 A 8,8 0 1,0 192,105 Z', fill: '#FDA4AF' }
  ],
  steps: [
    {
      voiceText: 'Önce şemsiyenin büyük yuvarlak kubbesini çizelim.',
      paths: [
        { d: 'M 60,145 A 90,85 0 0,1 240,145' }
      ]
    },
    {
      voiceText: 'Alt kenarını dalga dalga birleştirelim.',
      paths: [
        { d: 'M 60,145 A 30,16 0 0,1 120,145 A 30,16 0 0,1 180,145 A 30,16 0 0,1 240,145' }
      ]
    },
    {
      voiceText: 'Tepesine minik bir çubuk, altına da kıvrık sap çizelim.',
      paths: [
        { d: 'M 150,60 L 150,45' },
        { d: 'M 150,129 L 150,228 A 18,18 0 0,1 114,228' }
      ]
    },
    {
      voiceText: 'Şemsiyenin dilim çizgilerini ekleyelim.',
      paths: [
        { d: 'M 150,60 Q 112,95 120,145' },
        { d: 'M 150,60 Q 188,95 180,145' }
      ]
    },
    {
      voiceText: 'Üstünü sevimli beneklerle süsledik, harikasın!',
      paths: [
        { d: 'M 92,105 A 8,8 0 1,0 108,105 A 8,8 0 1,0 92,105 Z' },
        { d: 'M 142,88 A 8,8 0 1,0 158,88 A 8,8 0 1,0 142,88 Z' },
        { d: 'M 192,105 A 8,8 0 1,0 208,105 A 8,8 0 1,0 192,105 Z' }
      ]
    }
  ]
};

export default semsiye;
