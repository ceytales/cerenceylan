/* =========================================================
   FIREBASE AYARLARI (paragraf yorumları için)
   ---------------------------------------------------------
   Firebase konsolunda "Web uygulaması ekle" adımından sonra
   sana verilen firebaseConfig bilgilerini aşağıya yapıştır.
   Bu bilgiler gizli değildir; sitede görünmeleri normaldir.
   Güvenliği firestore.rules dosyasındaki kurallar sağlar.

   Boş (null) kaldığı sürece yorumlar sitede görünmez.
   ========================================================= */
window.FIREBASE_AYAR = {
  apiKey: "AIzaSyB1iGQWfmo8Iu5SkwSEAkRPfbTSIjgkoUI",
  authDomain: "cerenceylan-abed9.firebaseapp.com",
  projectId: "cerenceylan-abed9",
  storageBucket: "cerenceylan-abed9.firebasestorage.app",
  messagingSenderId: "276876021209",
  appId: "1:276876021209:web:b6b3af9de727b9a5859dc8"
};

/* Örnek:
window.FIREBASE_AYAR = {
  apiKey: "AIza....",
  authDomain: "proje-adi.firebaseapp.com",
  projectId: "proje-adi",
  storageBucket: "proje-adi.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/

// Yorumları silebilecek yönetici hesabı (Google ile giriş)
window.YORUM_YONETICI = "cerenceylanorhan@gmail.com";
