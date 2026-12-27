const pasta = {
  id: 'pasta',
  name: 'Pasta',
  order: 43,
  category: 'esya',
  difficulty: 2,
  cardBg: '#FFE4E6',
  accentColor: '#F43F5E',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 55,235 A 95,15 0 1,0 245,235 A 95,15 0 1,0 55,235 Z', fill: '#E2E8F0' },
    { d: 'M 75,165 L 225,165 L 225,235 A 75,12 0 0,1 75,235 Z', fill: '#FDE68A' },
    { d: 'M 75,165 L 225,165 L 225,178 Q 206,195 187,178 Q 168,195 150,178 Q 131,195 112,178 Q 93,195 75,178 Z', fill: '#FDA4AF' },
    { d: 'M 100,110 L 200,110 L 200,165 L 100,165 Z', fill: '#FDE68A' },
    { d: 'M 100,110 L 200,110 L 200,122 Q 187,138 175,122 Q 162,138 150,122 Q 137,138 125,122 Q 112,138 100,122 Z', fill: '#F472B6' },
    { d: 'M 118,78 L 126,78 L 126,110 L 118,110 Z', fill: '#93C5FD' },
    { d: 'M 146,72 L 154,72 L 154,110 L 146,110 Z', fill: '#A7F3D0' },
    { d: 'M 174,78 L 182,78 L 182,110 L 174,110 Z', fill: '#93C5FD' },
    { d: 'M 122,78 C 117,70 119,62 122,58 C 125,62 127,70 122,78 Z', fill: '#FACC15' },
    { d: 'M 150,72 C 145,64 147,56 150,52 C 153,56 155,64 150,72 Z', fill: '#FACC15' },
    { d: 'M 178,78 C 173,70 175,62 178,58 C 181,62 183,70 178,78 Z', fill: '#FACC15' }
  ],
  steps: [
    {
      voiceText: 'Önce pastamızın geniş alt katını çizelim.',
      paths: [
        { d: 'M 75,165 L 225,165 L 225,235 A 75,12 0 0,1 75,235 Z' }
      ]
    },
    {
      voiceText: 'Altına pastayı taşıyan yuvarlak tabağı ekleyelim.',
      paths: [
        { d: 'M 75,223 C 48,228 48,244 85,248 A 95,15 0 0,0 215,248 C 252,244 252,228 225,223' }
      ]
    },
    {
      voiceText: 'Üstüne daha küçük ikinci katı oturtalım.',
      paths: [
        { d: 'M 100,165 L 100,110 L 200,110 L 200,165' }
      ]
    },
    {
      voiceText: 'İki katın da üstüne akan nefis kremalar çizelim.',
      paths: [
        { d: 'M 100,122 Q 112,138 125,122 Q 137,138 150,122 Q 162,138 175,122 Q 187,138 200,122' },
        { d: 'M 75,178 Q 93,195 112,178 Q 131,195 150,178 Q 168,195 187,178 Q 206,195 225,178' }
      ]
    },
    {
      voiceText: 'Pastanın tepesine üç tane doğum günü mumu dikelim.',
      paths: [
        { d: 'M 118,110 L 118,78 L 126,78 L 126,110' },
        { d: 'M 146,110 L 146,72 L 154,72 L 154,110' },
        { d: 'M 174,110 L 174,78 L 182,78 L 182,110' }
      ]
    },
    {
      voiceText: 'Mumların alevlerini de yaktık, çok güzel oldu!',
      paths: [
        { d: 'M 122,78 C 117,70 119,62 122,58 C 125,62 127,70 122,78 Z' },
        { d: 'M 150,72 C 145,64 147,56 150,52 C 153,56 155,64 150,72 Z' },
        { d: 'M 178,78 C 173,70 175,62 178,58 C 181,62 183,70 178,78 Z' }
      ]
    }
  ]
};

export default pasta;
