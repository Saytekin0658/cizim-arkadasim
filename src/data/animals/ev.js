const ev = {
  id: 'ev',
  name: 'Ev',
  order: 39,
  category: 'esya',
  difficulty: 1,
  cardBg: '#FFEAD5',
  accentColor: '#F97316',
  viewBox: '0 0 300 300',
  fills: [
    { d: 'M 180,85 L 180,55 L 205,55 L 205,106 Z', fill: '#FDA4AF' },
    { d: 'M 75,135 L 225,135 L 225,245 L 75,245 Z', fill: '#FEF3C7' },
    { d: 'M 60,135 L 150,60 L 240,135 Z', fill: '#FB923C' },
    { d: 'M 130,245 L 130,190 A 20,20 0 0,1 170,190 L 170,245 Z', fill: '#D97706' },
    { d: 'M 88,155 L 118,155 L 118,185 L 88,185 Z', fill: '#BAE6FD' },
    { d: 'M 182,155 L 212,155 L 212,185 L 182,185 Z', fill: '#BAE6FD' },
    { d: 'M 138,108 A 12,12 0 1,0 162,108 A 12,12 0 1,0 138,108 Z', fill: '#BAE6FD' }
  ],
  steps: [
    {
      voiceText: 'Önce evimizin büyük kare duvarlarını çizelim.',
      paths: [
        { d: 'M 75,135 L 225,135 L 225,245 L 75,245 Z' }
      ]
    },
    {
      voiceText: 'Şimdi üstüne üçgen çatısını oturtalım.',
      paths: [
        { d: 'M 60,135 L 150,60 L 240,135 Z' }
      ]
    },
    {
      voiceText: 'Çatının kenarına sevimli bir baca ekleyelim.',
      paths: [
        { d: 'M 180,85 L 180,55 L 205,55 L 205,106' }
      ]
    },
    {
      voiceText: 'İçeri girmek için yuvarlak üstlü kapımızı çizelim.',
      paths: [
        { d: 'M 130,245 L 130,190 A 20,20 0 0,1 170,190 L 170,245 Z' },
        { d: 'M 158.5,215 A 3.5,3.5 0 1,0 165.5,215 A 3.5,3.5 0 1,0 158.5,215 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Sağa ve sola iki tane aydınlık pencere yapalım.',
      paths: [
        { d: 'M 88,155 L 118,155 L 118,185 L 88,185 Z' },
        { d: 'M 103,155 L 103,185' },
        { d: 'M 88,170 L 118,170' },
        { d: 'M 182,155 L 212,155 L 212,185 L 182,185 Z' },
        { d: 'M 197,155 L 197,185' },
        { d: 'M 182,170 L 212,170' }
      ]
    },
    {
      voiceText: 'Çatıya da yuvarlak bir pencere ekledik, harikasın!',
      paths: [
        { d: 'M 138,108 A 12,12 0 1,0 162,108 A 12,12 0 1,0 138,108 Z' }
      ]
    }
  ]
};

export default ev;
