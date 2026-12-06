# Siteyi güncelleme rehberi

## Yeni bölüm eklemek
1. `icerik/huma/` (veya `icerik/gunes/`) klasöründeki bir bölüm dosyasını kopyala, adını `bolum-2.js` gibi değiştir.
2. İçindeki metni sil, kendi bölümünü iki ters tırnak (`` ` ``) arasına yapıştır. Her satır bir paragraf olur.
   - `> ` ile başlayan satırlar ortalanır (şiirler, tarih başlıkları için)
   - `* * *` yazan satır bölüm içi ayraç olur
3. `js/veri.js` dosyasında ilgili bölümün `dosya` alanına yolu yaz:
   `{ ad: "“Her Rüya Son Bulur”", tarih: "09.02.2024", dosya: "icerik/huma/bolum-6.js" }`

`dosya` boşsa bölüm listede **YAKINDA** etiketiyle görünür.
Bölüm adı yabancı dildeyse (ör. Mila Mi Sestro) `dil: "en"` ekle; böylece büyük harfte i'ler İ yerine I olur.
`etiket` bölüm adının üstündeki küçük yazıdır (ör. "XII. Bölüm"). `sayilmaz: true` olanlar (Ön Söz, Giriş, Teşekkür) bölüm sayısına katılmaz.

## Deneme eklemek
Aynısı: `icerik/denemeler/` içine dosyayı koy, `js/veri.js` içindeki `deneme` listesinde `dosya` alanını doldur.

## Diğer ayarlar (`js/veri.js` en üstü)
- `eposta`: iletişim formunun gideceği adres
- `spotify`: “Kelimelerin Melodisi” çalma listesi linki
- `haberler`, `pekYakinda`: ana sayfadaki kutular
- Okunma sayıları: kendiliğinden artar. Her okur, her bölümü ilk açtığında 1 okunma eklenir.
  Kitabın `okunmaBaslangic` alanı başlangıç sayısıdır; yeni okunmalar bunun üstüne eklenir.
  Kendi bilgisayarında önizleme yaparken açtığın bölümler sayılmaz.
  Sayaçları sıfırlamak için `sayac` ayarındaki `alan` adını yeni bir adla değiştirmen yeterli.

## Hakkımda
`hakkimda.html` içindeki `<p>...</p>` satırları biyografinin paragraflarıdır; doğrudan düzenleyebilirsin.

## Albüm
`img/album/` klasörüne `album23.jpg` gibi ekle, `album.html` içindeki `ADET` sayısını artır.
