# Çizim Arkadaşım — Android (Google Play) Yayın Rehberi

Bu proje **Capacitor 9** ile Android mağazasına hazır hale getirilmiştir. Windows bilgisayarında Android Studio veya JDK 21 kurmadan **GitHub Actions** üzerinden ücretsiz `.apk` (telefon testi) ve `.aab` (Google Play) çıktısı alabilirsin.

---

## 1. Gizlilik Politikasını Yayına Alma (Zorunlu)

1. `public/privacy.html` dosyasını açıp `[Google Play geliştirici e-postanızı buraya yazın]` yazan iki yeri kendi e-posta adresinle değiştir.
2. Projeyi Vercel'e deploy et (`vercel --prod` veya GitHub üzerinden otomatik deploy).
3. Yayınlandıktan sonra `https://cizim-arkadasim.vercel.app/privacy` adresinin açıldığını doğrula. Bu adresi Google Play Console'da **Gizlilik Politikası URL'si** alanına gireceksin.

---

## 2. Ücretsiz APK ve Play Store AAB Üretme (GitHub Actions)

### A) İlk Test APK'sını Alma (İmza Gerekmez)
1. Projeyi GitHub'da bir repoya yükle (`main` dalına push yap).
2. GitHub reposunda **Actions** sekmesine gir → **Android Build (APK & Play Store AAB)** iş akışının bitmesini bekle (veya **Run workflow** ile tetikle).
3. Bittiğinde **Artifacts** altından `cizim-arkadasim-debug-apk` dosyasını indirip Android telefonuna kurarak seslendirmeyi, çizimi ve geri tuşunu test et.

### B) Google Play İçin İmzalı Release `.aab` Üretme
Google Play yalnızca imzalı `.aab` dosyası kabul eder.

1. Bilgisayarında veya GitHub/Linux ortamında bir keystore dosyası üret (şifreleri mutlaka güvenli bir yerde sakla, kaybedersen güncelleme yayınlayamazsın):
   ```bash
   keytool -genkey -v -keystore release.keystore -alias cizimarkadasim -keyalg RSA -keysize 2048 -validity 10000
   ```
2. `release.keystore` dosyasını Base64 metne çevir (PowerShell):
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("release.keystore")) | Set-Clipboard
   ```
3. GitHub reponda **Settings → Secrets and variables → Actions → New repository secret** yolundan şu 4 gizli değişkeni ekle:
   - `ANDROID_KEYSTORE_BASE64`: Panoya kopyalanan Base64 metni
   - `ANDROID_KEYSTORE_PASSWORD`: Keystore şifren
   - `ANDROID_KEY_ALIAS`: `cizimarkadasim`
   - `ANDROID_KEY_PASSWORD`: Key şifren (genelde keystore şifresiyle aynı)
4. **Actions** sekmesinden workflow'u tekrar çalıştır. Bu kez `cizim-arkadasim-release-aab` (`app-release.aab`) dosyası da üretilecektir.

---

## 3. Google Play Console Başvuru Kontrol Listesi

1. **Geliştirici Hesabı:** [Google Play Console](https://play.google.com/console) üzerinden **\$25 (tek seferlik)** ödeyerek bireysel hesap aç ve kimlik doğrulamasını tamamla.
2. **Uygulama Oluştur:**
   - Uygulama Adı: `Çizim Arkadaşım`
   - Varsayılan Dil: `Türkçe (tr-TR)`
   - Tür: `Uygulama` • Ücretsiz
3. **Uygulama İçeriği & Çocuk / Aile Politikası (5–7 Yaş):**
   - **Hedef Kitle:** `5 yaş ve altı` / `6–8 yaş` seçeneklerini işaretle.
   - **Veri Güvenliği:** "Kullanıcı verisi toplanmıyor ve paylaşılmıyor" olarak işaretle.
   - **Reklamlar:** İlk sürümde reklam SDK'sı yoksa "Hayır" seçin (ileride Aile Politikası uyumlu reklam eklendiğinde "Evet" olarak güncellenir).
   - **Gizlilik Politikası:** `https://cizim-arkadasim.vercel.app/privacy` adresini gir.
4. **Mağaza Görselleri (Store Listing):**
   - **Uygulama Simgesi:** `512 × 512 px` PNG (`assets/icon-only.png` veya `public/icons/icon-512.png` kullanılabilir).
   - **Özellik Grafiği (Feature Graphic):** `1024 × 500 px` PNG/JPG.
   - **Telefon Ekran Görüntüleri:** En az 2 adet (tercihen 4–6 adet, 9:16 dikey ekran görüntüsü).
5. **12 Test Kullanıcısı / 14 Gün Şartı (Yeni Bireysel Hesaplar İçin):**
   - Yeni açılan bireysel hesaplarda **Üretim (Production)** açılmadan önce **Kapalı Test (Closed Testing)** kanalına en az **12 farklı Gmail hesabının** katılması ve **14 gün kesintisiz** testte kalması gerekir (kopmalara karşı 15–18 kişi eklemek en güvenlisidir).
   - 14 gün sonunda Play Console'daki "Üretime Başvur" formunu doldurup uygulamayı herkese açık yayınlayabilirsin.

---

## 4. Mağaza Güncellemesi Olmadan Yeni Figür Ekleme

1. `src/data/animals/<id>.js` olarak yeni figürü ekle.
2. Vercel'e deploy et (`npm run build` otomatik olarak güncel `public/catalog.json` dosyasını üretir).
3. Kurulu Android telefonlar internete bağlandığında `https://cizim-arkadasim.vercel.app/catalog.json` üzerinden yeni figürleri otomatik indirip cihaza kaydeder — Google Play güncellemesi gerekmez.
