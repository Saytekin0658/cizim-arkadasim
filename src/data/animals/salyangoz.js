const salyangoz = {
  id: 'salyangoz',
  name: 'Salyangoz',
  order: 14,
  category: 'hayvan',
  difficulty: 1,
  cardBg: '#FFEDD5',
  accentColor: '#F97316',
  viewBox: '0 0 300 300',
  fills: [
    // Kabuk
    { d: 'M 115,155 A 50,50 0 1,0 215,155 A 50,50 0 1,0 115,155 Z', fill: '#FDBA74' },
    // Gövde
    { d: 'M 70,205 C 65,175 95,165 110,185 C 125,198 195,198 235,205 C 245,207 245,218 225,220 C 175,224 95,224 75,218 C 68,215 70,210 70,205 Z', fill: '#FDE68A' },
    // Göz akları
    { d: 'M 62,125 A 6,6 0 1,0 74,125 A 6,6 0 1,0 62,125 Z', fill: '#FFFFFF' },
    { d: 'M 92,123 A 6,6 0 1,0 104,123 A 6,6 0 1,0 92,123 Z', fill: '#FFFFFF' },
    // Yanak
    { d: 'M 92,192 A 4.5,4.5 0 1,0 101,192 A 4.5,4.5 0 1,0 92,192 Z', fill: '#FB7185', opacity: 0.6 }
  ],
  steps: [
    {
      voiceText: 'Salyangozun uzun gövdesini çizelim.',
      paths: [
        { d: 'M 70,205 C 65,175 95,165 110,185 C 125,198 195,198 235,205 C 245,207 245,218 225,220 C 175,224 95,224 75,218 C 68,215 70,210 70,205 Z' }
      ]
    },
    {
      voiceText: 'Sırtına kocaman yuvarlak kabuğunu oturtalım.',
      paths: [
        { d: 'M 115,155 A 50,50 0 1,0 215,155 A 50,50 0 1,0 115,155 Z' }
      ]
    },
    {
      voiceText: 'Kabuğun içine dönen bir spiral çizelim.',
      paths: [
        { d: 'M 165,155 C 173,155 173,145 165,143 C 153,141 149,155 153,165 C 159,177 181,177 187,161 C 193,141 177,125 157,127 C 135,129 125,151 131,173' }
      ]
    },
    {
      voiceText: 'Başına iki uzun anten ve gözler ekleyelim.',
      paths: [
        { d: 'M 82,172 Q 72,140 68,131' },
        { d: 'M 62,125 A 6,6 0 1,0 74,125 A 6,6 0 1,0 62,125 Z' },
        { d: 'M 65.5,125 A 2.5,2.5 0 1,0 70.5,125 A 2.5,2.5 0 1,0 65.5,125 Z', isFilled: true },
        { d: 'M 95,172 Q 95,138 98,129' },
        { d: 'M 92,123 A 6,6 0 1,0 104,123 A 6,6 0 1,0 92,123 Z' },
        { d: 'M 95.5,123 A 2.5,2.5 0 1,0 100.5,123 A 2.5,2.5 0 1,0 95.5,123 Z', isFilled: true }
      ]
    },
    {
      voiceText: 'Tatlı gülümsemesini çizelim, çok güzel oldu!',
      paths: [
        { d: 'M 74,193 Q 82,201 92,195' }
      ]
    }
  ]
};

export default salyangoz;
