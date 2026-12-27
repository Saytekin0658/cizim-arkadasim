---
name: hayvan-ekle
description: >-
  Çizim Arkadaşım uygulamasına 5-7 yaşa uygun, 5-8 adımlı, Türkçe sesli yönergeli
  ve renkli final katmanlı yeni bir hayvan figürü ekler. Kullanıcı "yeni hayvan ekle",
  "zürafa/köpek/aslan ekle" dediğinde kullan.
---

# Yeni Hayvan Ekleme Becerisi

## Adımlar
1. **Dosya ve Kimlik:** `src/data/animals/` içindeki mevcut hayvanların `order` değerini kontrol et ve yeni dosyayı `src/data/animals/<id>.js` olarak oluştur (`id` Türkçe karaktersiz küçük harf: `zurafa`, `kopek`, `aslan` vb.).
2. **Geometrik SVG Tasarımı (`viewBox="0 0 300 300"`):**
   - Tüm çizgileri `x: 35..265`, `y: 35..265` güvenli alanı içine yerleştir.
   - 5 ile 8 arasında mantıklı çizim adımı oluştur (büyük ana hatlardan küçük detaylara: kafa/gövde → kulak/kanat/uzuvlar → yüz/göz → kuyruk/süsler).
   - Her daire veya elipsi iki yaylı `<path>` olarak yaz:
     `M cx-r,cy A r,r 0 1,0 cx+r,cy A r,r 0 1,0 cx-r,cy Z`
   - Göz bebekleri ve minik burunlar için `{ d: '...', isFilled: true }` kullan.
3. **Renkli Final Katmanı (`fills`):**
   - Son adımda ortaya çıkacak pastel renkli dolguları `fills` dizisinde tanımla (gövde alt katmanları önce, yüz/yanak detayları sonra).
4. **Çocuk Dostu Türkçe Ses (`voiceText`):**
   - Her adımda 5-7 yaş çocuğuna hitap eden, 5-9 kelimelik neşeli ve teşvik edici bir cümle yaz ("Şimdi uzun boynunu çizelim!", "Son olarak beneklerini ekleyelim. Harikasın!").
5. **Doğrulama:**
   - `npm run build` çalıştırarak sözdizimi hatası olmadığını doğrula.
   - Mümkünse `browser` alt ajanı ile `390×844` mobil görünümde yeni hayvanın kartını ve tüm adımlarını görsel olarak kontrol et.
