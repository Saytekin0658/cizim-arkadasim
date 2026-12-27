---
trigger: always_on
---

# Çizim Arkadaşım — 5-7 Yaş UX ve SVG Mimari Kuralları

1. **Okuma-Yazma Gerektirmeyen Arayüz:**
   - Çocuk ekranlarında uzun metinler, buton yazıları veya menü etiketleri kullanma; büyük, anlaşılır ikonlar ve görseller kullan. Erişilebilirlik için `aria-label` ekle.
2. **Büyük Dokunma Alanları ve Swipe Yasağı:**
   - Tüm etkileşimli butonlar en az `56px × 56px` (ana kontrol butonları `min-h-[76px]`) olmalı.
   - Çizim ekranında yanlışlıkla adım atlamayı önlemek için yatay/dikey kaydırma (swipe) jestleri ekleme.
3. **Standart SVG Veri Şeması (`src/data/animals/*.js`):**
   - `viewBox` daima `'0 0 300 300'` olmalı, çizim `x: 35..265`, `y: 35..265` içinde ortalanmalı.
   - Her şekil saf `<path>` olmalıdır (`<circle>`, `<ellipse>`, `<rect>` kullanma); böylece `getTotalLength()` ve `getPointAtLength()` animasyonu ile hareketli kalem ucu her adımda çalışır.
   - Yeni hayvanlar yalnızca `src/data/animals/<id>.js` olarak eklenir; `index.js` dosyası `import.meta.glob` ile otomatik toplar.
