/* =========================================================
   SİTENİN TÜM İÇERİK AYARLARI BURADA
   ---------------------------------------------------------
   Yeni bölüm eklemek için:
     1) icerik/<kitap>/bolum-N.js dosyasını oluştur
        (var olan bir bölüm dosyasını kopyalayıp metni değiştirmen yeterli)
     2) Aşağıda ilgili kitabın "bolumler" listesine bir satır ekle
   Bir bölümün "dosya" alanı boşsa listede "yakında" olarak görünür.
   ========================================================= */

window.SITE = {
  yazar: "Ceren Ceylan",
  instagram: "https://www.instagram.com/ceylance13",
  whatsapp: "https://whatsapp.com/channel/0029Vb6ljN6FcowBLg3qWW2S",

  // İletişim formundan gelen mesajların gideceği adres (boşsa form e-posta yerine sosyal medyaya yönlendirir)
  eposta: "cerenceylanorhan@gmail.com",

  // Spotify çalma listesinin linki, ör. "https://open.spotify.com/playlist/XXXX"
  spotify: "https://open.spotify.com/playlist/0u8dxs0s6IEkHZzi3jiKUw",

  haberler: [
    "Ceytales yayına açıldı."
  ],
  pekYakinda: "Hüma Kuşu: Will Return",

  // Okunma sayacı: her okur, her bölümü ilk açtığında 1 okunma eklenir.
  // Sayılar ücretsiz Abacus servisinde tutulur; servis kapalıysa kitabın "okunmaBaslangic" sayısı gösterilir.
  sayac: { servis: "https://abacus.jasoncameron.dev", alan: "cerenceylan-okunma" }
};

window.KITAPLAR = {
  huma: {
    ad: "Hüma Kuşu",
    kapak: "img/kapak/huma-kusu.jpg",
    alinti: "Sensiz öyle bir yalnızlığa düştüm ki Hüma Kuşu, yemin ederim karanlıkta kalan tek sen değildin.",
    okunmaBaslangic: 0,   // başlangıç okunması; yeni okunmalar bunun üstüne eklenir
    giris: [],
    ozet: [
      "Bir zamanlar iki çocuk vardı; biri kitaplara, diğeri duvarlara sığındı. Maral, yaralarını hayallerle sararken, Alaz kara harp okulunda kendini sertleştirdi. Yolları üniversitede kesişti; Maral, Alaz'ın karanlığına ışık oldu, Alaz ise Maral'ın renklerini keşfetti. İki yıl boyunca birbirlerinin yaralarını sardılar… ta ki Alaz bir gün sessizce kaybolana kadar.",
      "Yıllar sonra, Türkiye'nin en büyük savunma projesi Bürküt uçaklarının başmühendisi olan Maral, hayatının en büyük sınavıyla karşılaşır. Projeyi korumakla görevlendirilen özel kuvvetler timinin başında, yıllar önce ardında sorular bırakan Alaz vardır.",
      "Maral, içindeki aşk ve kırgınlıkla yüzleşirken, Alaz'ın kayboluşunun ardındaki gerçekler birer birer ortaya çıkacaktır. Kader, ikiliyi yeniden bir araya getirirken, geçmişin yaraları ve bugünün mücadeleleri arasında hangi duygular galip gelecektir?",
      "Bu, yarım kalmış bir aşkın ve iyileşmeye çalışan iki ruhun hikayesi… Gökyüzündeki yıldızlar kadar parlak, yeryüzündeki insanlar kadar gerçek.",
      "---",
      "Bu hikayede geçen isimler, olaylar ve yerlerin gerçek kişi ve kurumlarla ilgisi yoktur. Tamamen hayal ürünüdür ve kurgudan ibarettir.",
      "!!!Dikkat!!! Bu kitapta cinsellik, küfür, intihar, kendine zarar verme, şiddet vb. tetikleyici unsur bulunmaktadır. Yetişkin okurlar içindir!"
    ],
    ithaf: "",
    bolumler: [
      { ad: "Ön Söz", etiket: "", sayilmaz: true, tarih: "06.12.2026", dosya: "icerik/huma/on-soz.js" },
      { ad: "Giriş", etiket: "", sayilmaz: true, tarih: "06.12.2026", dosya: "icerik/huma/giris.js" },
      { ad: "“Güneş Doğdu Diye Kabuslar Neden Bitsin”", etiket: "I. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-1.js" },
      { ad: "“29 Nisan'da Neredeydim Bilmek İstiyor musun?”", etiket: "II. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-2.js" },
      { ad: "“Kızlar Annelerinin Kaderini Yaşar”", etiket: "III. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-3.js" },
      { ad: "“Yüksekten mi Yoksa Düşmekten mi?”", etiket: "IV. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-4.js" },
      { ad: "“Her Rüya Son Bulur”", etiket: "V. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-5.js" },
      { ad: "“29 Nisan'da Uçuyoruz”", etiket: "VI. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-6.js" },
      { ad: "“Benim Altımda Çağlayan Bir Deniz Yok”", etiket: "VII. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-7.js" },
      { ad: "“Bazen Hayaller de Gerçek Olur”", etiket: "VIII. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-8.js" },
      { ad: "“Yüzleşme”", etiket: "IX. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-9.js" },
      { ad: "“Altında Özgür Olduğun Gökyüzü”", etiket: "X. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-10.js" },
      { ad: "“Mors Tua Vita Mea”", etiket: "XI. Bölüm", tarih: "06.12.2026", dosya: "icerik/huma/bolum-11.js" },
      { ad: "Teşekkür", etiket: "", sayilmaz: true, tarih: "06.12.2026", dosya: "icerik/huma/tesekkur.js" }
    ]
  },

  gunes: {
    ad: "Güneşi Beklerken",
    altBaslik: "Gün Doğudan Doğar",
    kapak: "img/kapak/gunesi-beklerken.jpg",
    alinti: "Işığı ne kadar seviyorsak o kadar yaşamıyor muyuzdur hayatı?",
    okunmaBaslangic: 0,
    giris: [],
    ozet: [
      "Işığı ne kadar seviyorsak o kadar yaşamıyor muyuzdur hayatı?",
      "Bazen bir yaz, sadece yaz değildir. Bazen denize girerken değil, birine bakarken nefesin kesilir. Ve bazen, güneşin doğuşu bir adamın bakışına gizlenir.",
      "Gün, geçirdiği kazadan sonra geçmişiyle arasına bir duvar örerken tanıdık ama yabancı yüzler arasında kendini bulmaya çalışır. Çocukluğunu geçirdiği İzmir'e anılarını geri kazanmak için döndüğünde bulduğu tek şey geçmiş değildir.",
      "Partiler, grupça çıkılan tekne turları, gece yarısı yürüyüşleri ve kamplar, uykusuz sabahlar ve şezlonglarda yaşanan itiraflar… Gün, gençliğin tam ortasında yeniden nefes almayı öğrenirken Doğu ile arasındaki gizli ama bir o kadar derin bağ, Gün'ün sahilde güneşi beklediği bir anda yeniden karşısına çıkar.",
      "Güneşi Beklerken, hafızasını arayan bir kızın, kalbinin çoktan hatırladığı bir aşka tutulma hikayesi. İzmir'in güneşi, denizi, rüzgarı ve gençlik ateşiyle bezeli, unutulmaz bir yaz hikayesi."
    ],
    ithaf: "",
    bolumler: [
      { ad: "“Gün Nereden Doğar”", tarih: "06.12.2026", dosya: "icerik/gunes/bolum-1.js" },
      { ad: "“Botevler”", tarih: "06.12.2026", dosya: "icerik/gunes/bolum-2.js" },
      { ad: "“Koral Bakıcıları Gecesi”", tarih: "06.12.2026", dosya: "icerik/gunes/bolum-3.js" },
      { ad: "“Karamelli Dondurma”", tarih: "06.12.2026", dosya: "icerik/gunes/bolum-4.js" },
      { ad: "“Mila Mi Sestro”", dil: "en", tarih: "06.12.2026", dosya: "icerik/gunes/bolum-5.js" }
    ]
  },

  // Denemeler de bir "kitap" gibi tutulur ama ana sayfadaki kitap vitrininde görünmez.
  deneme: {
    ad: "Denemeler",
    vitrindeGizle: true,
    bolumler: [
      { ad: "“Hiç Gitmeyecek Sandıklarımız”", dosya: "icerik/denemeler/deneme-1.js" },
      { ad: "“Ailenin Gözdesi Olmaktan Azlimi İstiyorum”", dosya: "icerik/denemeler/deneme-3.js" },
      { ad: "“Tek Bir Yol Var, Seçersen Kaybedeceğini Bildiğin Ama Tek Olan Bir Yol”", dosya: "icerik/denemeler/deneme-4.js" },
      { ad: "“Uyandım, Keşke Uyanmasaydım. Kimsesizliğimle Rüyamda Barışmıştım.”", dosya: "icerik/denemeler/deneme-5.js" },
      { ad: "“Olmak İstediğim Noktayı Kaybettim”", dosya: "icerik/denemeler/deneme-6.js" }
    ]
  }
};
