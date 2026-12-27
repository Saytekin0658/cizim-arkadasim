# Hayvan Veri Şeması (`src/data/animals/<id>.js`)

Bu klasöre eklenen her `.js` dosyası `src/data/animals/index.js` tarafından `import.meta.glob` ile otomatik olarak yüklenir.

## Alanlar
- `id` (string): Benzersiz küçük harfli tanımlayıcı (dosya adıyla aynı, ör. `'zurafa'`).
- `name` (string): Türkçe hayvan adı (erişilebilirlik / `aria-label` için).
- `order` (number): Galerideki sıralama numarası.
- `category` (string): `'hayvan' | 'dinazor' | 'cicek' | 'esya' | 'arac' | 'evcil' | 'deniz' | 'bocek' | 'kus' | 'orman' | 'ciftlik'`.
- `difficulty` (number): `1`, `2` veya `3` (kart altındaki zorluk yıldızı sayısı).
- `cardBg` (string): Pastel kart arka plan hex rengi.
- `accentColor` (string): Vurgu hex rengi.
- `viewBox` (string): Daima `'0 0 300 300'`.
- `fills` (Array): Son adımda veya kart önizlemesinde çizimin altında görünen renkli katmanlar `{ d, fill, opacity? }`.
- `steps` (Array): 5 ile 8 arası adım:
  - `voiceText` (string): 5-7 yaşa uygun kısa, neşeli Türkçe cümle.
  - `paths` (Array): Her biri `{ d, isFilled? }` olan SVG `<path>` listesi.
    - Daire/göz gibi şekiller `getTotalLength()` uyumu için `<circle>` yerine iki yaylı `<path>` olarak yazılır:
      `M cx-r,cy A r,r 0 1,0 cx+r,cy A r,r 0 1,0 cx-r,cy Z`
