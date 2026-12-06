# Paragraf yorumları için Firebase kurulumu

Bu işlemi bir kez yapman yeterli, yaklaşık 10 dakika sürer. Ücretsiz plan (Spark) kullanılıyor, kredi kartı istemez.

## 1. Proje oluştur
1. https://console.firebase.google.com adresine **cerenceylanorhan@gmail.com** hesabınla gir.
2. **Proje oluştur** (Create a project) → ad olarak örneğin `cerenceylan` yaz.
3. Google Analytics sorulursa **kapat**, gerek yok. → **Proje oluştur**.

## 2. Veritabanını aç (Firestore)
1. Soldaki menüden **Derleme / Build → Firestore Database → Veritabanı oluştur (Create database)**.
2. Konum: **eur3 (Europe)** seç.
3. **Üretim modu (Production mode)** seç → Oluştur.
4. Açılan sayfada üstteki **Kurallar (Rules)** sekmesine geç.
5. Oradaki her şeyi sil, site klasöründeki **`firestore.rules`** dosyasının tamamını yapıştır → **Yayınla (Publish)**.

## 3. Giriş yöntemlerini aç (Authentication)
1. Soldaki menüden **Build → Authentication → Başlayın (Get started)**.
2. **Oturum açma yöntemi (Sign-in method)** sekmesinde:
   - **Anonim (Anonymous)** → Etkinleştir → Kaydet. *(Okurlar takma adla yorum yapabilsin diye. Okur hiçbir şey görmez.)*
   - **Google** → Etkinleştir → destek e-postası olarak kendi adresini seç → Kaydet. *(Sadece senin yönetici girişin için.)*
3. **Ayarlar (Settings) → Yetkili alan adları (Authorized domains)** → **Alan adı ekle** → `ceytales.github.io` yaz → Ekle.

## 4. Siteyi projeye bağla
1. Sol üstteki ⚙️ **Proje ayarları (Project settings)** → **Genel (General)**.
2. Aşağıda **Uygulamalarınız** bölümünde **`</>`** (Web) simgesine tıkla.
3. Takma ad: `site` → Firebase Hosting kutusunu **işaretleme** → **Uygulamayı kaydet**.
4. Ekranda `const firebaseConfig = { ... }` şeklinde bir kod çıkacak. **Süslü parantezlerin içini kopyalayıp bana gönder.**
   (Ya da kendin `js/firebase-ayar.js` dosyasında `window.FIREBASE_AYAR = null;` satırının yerine yapıştırabilirsin.)

Bu bilgiler gizli değildir, sitenin kodunda görünmeleri normaldir. Veritabanını 2. adımdaki kurallar korur.

## Yorumları yönetmek
- Sitede herhangi bir bölümü açıp adresin sonuna **`#yonetici`** ekle (ör. `.../oku.html?k=huma&b=3#yonetici`).
- Bir paragrafın yorum balonuna tıkla → panelin altındaki **Yönetici girişi (Google)** ile gir.
- Giriş yaptıktan sonra her yorumun yanında **sil** butonu çıkar. Girişin tarayıcıda hatırlanır.
- Yorumları Firebase konsolunda **Firestore Database → Veri (Data) → yorumlar** altından da görüp silebilirsin.

## Koruma önlemleri
- Aynı okur en fazla **20 saniyede bir** yorum gönderebilir.
- Takma ad en fazla 30, yorum en fazla 1000 karakter olabilir.
- Basit bir küfür filtresi var (`js/yorumlar.js` içindeki `YASAK` listesine kelime ekleyebilirsin).
- Yorumları kimse düzenleyemez, yalnızca sen silebilirsin.

## Not
Bir paragrafın metnini sonradan değiştirirsen o paragrafa yazılmış yorumlar artık o paragrafta görünmez (veritabanında durmaya devam eder).
