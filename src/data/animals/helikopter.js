const helikopter = {
  id: 'helikopter',
  name: 'Helikopter',
  order: 95,
  category: 'arac',
  difficulty: 2,
  cardBg: '#FEF3C7',
  accentColor: '#F59E0B',
  viewBox: '0 0 300 300',
  fills: [
    {
      d: 'M 125,106 L 125,84 L 135,84 L 135,106 Z',
      fill: '#94A3B8'
    },
    {
      d: 'M 42,82 A 40,6 0 1,0 122,82 A 40,6 0 1,0 42,82 Z',
      fill: '#CBD5E1'
    },
    {
      d: 'M 138,82 A 40,6 0 1,0 218,82 A 40,6 0 1,0 138,82 Z',
      fill: '#CBD5E1'
    },
    {
      d: 'M 122,82 A 8,6 0 1,0 138,82 A 8,6 0 1,0 122,82 Z',
      fill: '#64748B'
    },
    {
      d: 'M 178,136 L 240,132 L 250,112 L 256,114 L 248,142 L 178,154 Z',
      fill: '#FBBF24'
    },
    {
      d: 'M 66,152 C 66,118 96,104 134,104 C 166,104 182,122 182,148 C 182,174 162,188 128,188 C 92,188 66,176 66,152 Z',
      fill: '#FDE047'
    },
    {
      d: 'M 74,148 C 74,124 94,114 118,114 L 118,150 L 74,150 Z',
      fill: '#BAE6FD'
    },
    {
      d: 'M 128,116 L 154,116 Q 162,116 162,124 L 162,148 L 128,148 Z',
      fill: '#BAE6FD'
    },
    {
      d: 'M 245,114 A 3,10 0 1,0 251,114 A 3,10 0 1,0 245,114 Z',
      fill: '#94A3B8'
    },
    {
      d: 'M 245,142 A 3,10 0 1,0 251,142 A 3,10 0 1,0 245,142 Z',
      fill: '#94A3B8'
    },
    {
      d: 'M 243,128 A 5,5 0 1,0 253,128 A 5,5 0 1,0 243,128 Z',
      fill: '#64748B'
    }
  ],
  steps: [
    {
      voiceText: 'Önce helikopterin yuvarlak gövdesini çizelim!',
      paths: [
        {
          d: 'M 66,152 C 66,118 96,104 134,104 C 166,104 182,122 182,148 C 182,174 162,188 128,188 C 92,188 66,176 66,152 Z'
        }
      ]
    },
    {
      voiceText: 'Şimdi arkasına ince uzun kuyruğunu ekleyelim!',
      paths: [
        {
          d: 'M 178,136 L 240,132 L 250,112 L 256,114 L 248,142 L 178,154 Z'
        }
      ]
    },
    {
      voiceText: 'Üstüne kocaman dönen pervanesini çizelim!',
      paths: [
        { d: 'M 125,104 L 125,86' },
        { d: 'M 135,104 L 135,86' },
        { d: 'M 122,82 A 8,6 0 1,0 138,82 A 8,6 0 1,0 122,82 Z' },
        { d: 'M 42,82 A 40,6 0 1,0 122,82 A 40,6 0 1,0 42,82 Z' },
        { d: 'M 138,82 A 40,6 0 1,0 218,82 A 40,6 0 1,0 138,82 Z' }
      ]
    },
    {
      voiceText: 'Kuyruğuna da küçük bir pervane yapalım!',
      paths: [
        { d: 'M 243,128 A 5,5 0 1,0 253,128 A 5,5 0 1,0 243,128 Z', isFilled: true },
        { d: 'M 245,114 A 3,10 0 1,0 251,114 A 3,10 0 1,0 245,114 Z' },
        { d: 'M 245,142 A 3,10 0 1,0 251,142 A 3,10 0 1,0 245,142 Z' }
      ]
    },
    {
      voiceText: 'Yere konması için alt ayaklarını çizelim!',
      paths: [
        { d: 'M 96,185 L 90,214' },
        { d: 'M 154,185 L 160,214' },
        { d: 'M 62,204 Q 66,214 82,214 L 174,214' }
      ]
    },
    {
      voiceText: 'Pencerelerini çizelim, uçuşa hazır! Harikasın!',
      paths: [
        { d: 'M 74,148 C 74,124 94,114 118,114 L 118,150 L 74,150 Z' },
        { d: 'M 128,116 L 154,116 Q 162,116 162,124 L 162,148 L 128,148 Z' }
      ]
    }
  ]
};

export default helikopter;
