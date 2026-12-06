/* =========================================================
   Paragraf yorumları (Wattpad tarzı)
   - Her paragrafın yanında bir yorum balonu
   - Yorumlar Firebase Firestore'da saklanır (js/firebase-ayar.js)
   - Okur takma adla yorum yapar (arka planda anonim oturum)
   - Yönetici (Google girişi) yorumları siler: oku.html#yonetici
   Firebase ayarı yoksa ve site kendi bilgisayarında açılmışsa
   "deneme modu" çalışır: yorumlar yalnızca o tarayıcıda saklanır.
   ========================================================= */

const AYAR = window.FIREBASE_AYAR;
const YEREL = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const SURUM = '10.12.2';
const kacis = window.kacis;

/* ---------- Basit içerik filtresi ---------- */
const YASAK = ['amk', 'aq', 'orospu', 'piç', 'siktir', 'sikerim', 'sikeyim', 'yarrak', 'göt', 'ibne', 'pezevenk', 'kahpe', 'şerefsiz', 'oç'];
function uygunsuzMu(metin) {
  const k = ' ' + metin.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g, ' ') + ' ';
  return YASAK.some(y => k.includes(' ' + y + ' ') || (y.length > 4 && k.includes(y)));
}

/* ---------- Paragraf kimliği: metnin özeti (+ aynı metin tekrar ediyorsa sıra no) ---------- */
function ozet(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}

/* ---------- Depolar ---------- */
async function firebaseDeposu() {
  const [{ initializeApp }, fs, au] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${SURUM}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${SURUM}/firebase-firestore.js`),
    import(`https://www.gstatic.com/firebasejs/${SURUM}/firebase-auth.js`)
  ]);
  const app = initializeApp(AYAR);
  const db = fs.getFirestore(app);
  const auth = au.getAuth(app);
  await auth.authStateReady();
  return {
    deneme: false,
    async getir(yer) {
      const snap = await fs.getDocs(fs.query(fs.collection(db, 'yorumlar'), fs.where('yer', '==', yer)));
      return snap.docs.map(d => {
        const v = d.data();
        return { id: d.id, p: v.p, ad: v.ad, metin: v.metin, zaman: v.zaman ? v.zaman.toMillis() : Date.now() };
      });
    },
    async ekle(yer, p, ad, metin) {
      if (!auth.currentUser) await au.signInAnonymously(auth);
      const uid = auth.currentUser.uid;
      const ref = fs.doc(fs.collection(db, 'yorumlar'));
      const b = fs.writeBatch(db);
      b.set(ref, { yer, p, ad, metin, uid, zaman: fs.serverTimestamp() });
      b.set(fs.doc(db, 'sinir', uid), { son: fs.serverTimestamp() });
      await b.commit();
      return { id: ref.id, p, ad, metin, zaman: Date.now() };
    },
    async sil(id) { await fs.deleteDoc(fs.doc(db, 'yorumlar', id)); },
    yoneticiMi() {
      const u = auth.currentUser;
      return !!(u && !u.isAnonymous && u.email === window.YORUM_YONETICI);
    },
    async yoneticiGiris() { await au.signInWithPopup(auth, new au.GoogleAuthProvider()); },
    async cikis() { await au.signOut(auth); }
  };
}

function denemeDeposu() {
  const A = 'cc-yorum-deneme';
  const oku = () => { try { return JSON.parse(localStorage.getItem(A)) || []; } catch { return []; } };
  const yaz = v => localStorage.setItem(A, JSON.stringify(v));
  return {
    deneme: true,
    async getir(yer) { return oku().filter(y => y.yer === yer); },
    async ekle(yer, p, ad, metin) {
      const y = { id: Math.random().toString(36).slice(2), yer, p, ad, metin, zaman: Date.now() };
      yaz([...oku(), y]); return y;
    },
    async sil(id) { yaz(oku().filter(y => y.id !== id)); },
    yoneticiMi() { return location.hash === '#yonetici'; },
    async yoneticiGiris() {}, async cikis() {}
  };
}

/* ---------- Arayüz ---------- */
const BALON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/></svg>';

function tarihYaz(ms) {
  const fark = (Date.now() - ms) / 1000;
  if (fark < 60) return 'az önce';
  if (fark < 3600) return Math.floor(fark / 60) + ' dk önce';
  if (fark < 86400) return Math.floor(fark / 3600) + ' saat önce';
  if (fark < 86400 * 7) return Math.floor(fark / 86400) + ' gün önce';
  return new Date(ms).toLocaleDateString('tr-TR');
}

async function baslat(bolum) {
  let depo;
  try {
    if (AYAR) depo = await firebaseDeposu();
    else if (YEREL) depo = denemeDeposu();
    else return;   // ayar yok: yorumlar kapalı
  } catch (e) { console.warn('Yorumlar yüklenemedi', e); return; }

  const metinEl = document.getElementById('metin');
  const paragraflar = [...metinEl.querySelectorAll('p:not(.ayrac):not(.yukleniyor)')];
  const sayac = {};
  paragraflar.forEach(p => {
    const h = ozet(p.textContent.trim());
    sayac[h] = (sayac[h] || 0) + 1;
    p.dataset.pid = sayac[h] > 1 ? `${h}-${sayac[h]}` : h;
    p.classList.add('yorumlu');
    p.insertAdjacentHTML('beforeend', `<button class="yorum-balon" aria-label="Bu paragrafa yorum yap">${BALON}<span></span></button>`);
  });

  /* Panel */
  document.body.insertAdjacentHTML('beforeend', `
    <aside class="yorum-panel" id="yorum-panel" aria-hidden="true" role="dialog" aria-label="Paragraf yorumları">
      <header>
        <h3>Yorumlar</h3>
        <button class="kapat" aria-label="Kapat">&times;</button>
      </header>
      <blockquote class="alinti-p"></blockquote>
      ${depo.deneme ? '<p class="deneme-not">Deneme modu: yorumlar yalnızca bu tarayıcıda saklanır.</p>' : ''}
      <ol class="yorum-listesi"></ol>
      <form class="yorum-form">
        <input name="ad" maxlength="30" placeholder="Takma adın" required autocomplete="nickname">
        <textarea name="metin" maxlength="1000" rows="3" placeholder="Bu paragraf hakkında ne düşünüyorsun?" required></textarea>
        <div class="alt-satir"><small class="durum" aria-live="polite"></small><button class="dugme" type="submit">GÖNDER</button></div>
      </form>
      <footer class="yonetici-alan"></footer>
    </aside>
    <div class="yorum-perde" id="yorum-perde"></div>`);
  const panel = document.getElementById('yorum-panel'), perde = document.getElementById('yorum-perde');
  const liste = panel.querySelector('.yorum-listesi'), form = panel.querySelector('.yorum-form'), durum = panel.querySelector('.durum');
  form.ad.value = localStorage.getItem('cc-takma-ad') || '';

  let yorumlar = [], acikP = null;

  function sayilariYaz() {
    const say = {};
    yorumlar.forEach(y => { say[y.p] = (say[y.p] || 0) + 1; });
    paragraflar.forEach(p => {
      const n = say[p.dataset.pid] || 0;
      p.querySelector('.yorum-balon span').textContent = n || '';
      p.classList.toggle('yorum-var', n > 0);
    });
  }

  function listele() {
    if (!acikP) return;
    const ys = yorumlar.filter(y => y.p === acikP.dataset.pid).sort((a, b) => a.zaman - b.zaman);
    const yon = depo.yoneticiMi();
    liste.innerHTML = ys.length
      ? ys.map(y => `<li><div class="ust-satir"><b>${kacis(y.ad)}</b><time>${tarihYaz(y.zaman)}</time>${yon ? `<button class="sil" data-id="${y.id}">sil</button>` : ''}</div><p>${kacis(y.metin)}</p></li>`).join('')
      : '<li class="bos">Bu paragrafa henüz yorum yok. İlk yorumu sen yaz.</li>';
    liste.scrollTop = liste.scrollHeight;
  }

  function yoneticiAlani() {
    const alan = panel.querySelector('.yonetici-alan');
    if (location.hash !== '#yonetici' || depo.deneme) { alan.innerHTML = ''; return; }
    alan.innerHTML = depo.yoneticiMi()
      ? `<span>Yönetici olarak giriş yapıldı.</span> <button class="cikis">Çıkış</button>`
      : `<button class="giris">Yönetici girişi (Google)</button>`;
  }

  function ac(p) {
    paragraflar.forEach(x => x.classList.remove('yorum-secili'));
    acikP = p; p.classList.add('yorum-secili');
    const t = p.firstChild.textContent.trim();
    panel.querySelector('.alinti-p').textContent = t.length > 220 ? t.slice(0, 220) + '…' : t;
    durum.textContent = '';
    listele(); yoneticiAlani();
    panel.classList.add('acik'); perde.classList.add('acik'); panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('yorum-acik');
    setTimeout(() => (form.ad.value ? form.metin : form.ad).focus({ preventScroll: true }), 250);
  }
  function kapat() {
    panel.classList.remove('acik'); perde.classList.remove('acik'); panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('yorum-acik');
    if (acikP) acikP.classList.remove('yorum-secili');
    acikP = null;
  }

  metinEl.addEventListener('click', e => { const b = e.target.closest('.yorum-balon'); if (b) ac(b.parentElement); });
  panel.querySelector('.kapat').onclick = kapat;
  perde.onclick = kapat;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('acik')) kapat(); }, true);
  // Panel açıkken ok tuşları bölüm değiştirmesin
  panel.addEventListener('keydown', e => e.stopPropagation());

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const ad = form.ad.value.trim(), metin = form.metin.value.trim();
    if (!ad || !metin || !acikP) return;
    if (uygunsuzMu(ad) || uygunsuzMu(metin)) { durum.textContent = 'Lütfen daha nazik bir dil kullan.'; return; }
    const dugme = form.querySelector('button'); dugme.disabled = true; durum.textContent = 'Gönderiliyor…';
    try {
      const y = await depo.ekle(bolum.yer, acikP.dataset.pid, ad, metin);
      yorumlar.push(y);
      localStorage.setItem('cc-takma-ad', ad);
      form.metin.value = ''; durum.textContent = '';
      sayilariYaz(); listele();
    } catch (err) {
      console.warn(err);
      durum.textContent = /permission/i.test(String(err && err.code || err))
        ? 'Çok hızlı yorum yapıyorsun, biraz bekleyip tekrar dene.'
        : 'Yorum gönderilemedi, tekrar dene.';
    } finally { dugme.disabled = false; }
  });

  liste.addEventListener('click', async e => {
    const b = e.target.closest('.sil'); if (!b) return;
    if (!confirm('Bu yorum silinsin mi?')) return;
    try { await depo.sil(b.dataset.id); yorumlar = yorumlar.filter(y => y.id !== b.dataset.id); sayilariYaz(); listele(); }
    catch (err) { alert('Silinemedi: ' + (err.code || err)); }
  });
  panel.querySelector('.yonetici-alan').addEventListener('click', async e => {
    try {
      if (e.target.closest('.giris')) await depo.yoneticiGiris();
      if (e.target.closest('.cikis')) await depo.cikis();
    } catch (err) { alert('Giriş yapılamadı: ' + (err.code || err)); }
    yoneticiAlani(); listele();
  });

  try { yorumlar = await depo.getir(bolum.yer); } catch (e) { console.warn('Yorumlar okunamadı', e); }
  sayilariYaz();
}

/* oku.html bölümü çizince window.BOLUM'u doldurur ve 'bolum-hazir' olayını yollar */
if (window.BOLUM) baslat(window.BOLUM);
else document.addEventListener('bolum-hazir', e => baslat(e.detail), { once: true });
