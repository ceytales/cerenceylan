/* =========================================================
   Ceren Ceylan — ortak davranışlar
   Menü, alt bilgi, arka planlar, takımyıldızı animasyonu,
   okuma ilerlemesinin kaydı.
   ========================================================= */
(function () {
  const S = window.SITE || {};

  const IKON = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.96 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.25-.63.8-.78.96-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.07-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.85-.86 2.06s.89 2.4 1.01 2.56c.12.17 1.74 2.66 4.22 3.73.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>'
  };
  window.IKON = IKON;

  /* ---------- Menü ---------- */
  function menuKur() {
    const yer = document.querySelector('[data-ust]');
    if (!yer) return;
    const sayfa = document.body.dataset.sayfa || '';
    const link = (href, ad, anahtar) =>
      `<a class="sayfa${sayfa === anahtar ? ' aktif' : ''}" href="${href}">${ad}</a>`;
    yer.className = 'ust';
    yer.innerHTML = `
      <a href="index.html" class="logo" aria-label="Ana sayfa">${S.yazar || 'Ceren Ceylan'}</a>
      <button class="menu-ac" aria-label="Menüyü aç"><span></span><span></span><span></span></button>
      <nav class="menu">
        ${link('denemeler.html', 'DENEMELER', 'denemeler')}
        ${link('hakkimda.html', 'HAKKIMDA', 'hakkimda')}
        ${link('album.html', 'ALBÜM', 'album')}
        ${link('iletisim.html', 'İLETİŞİM', 'iletisim')}
        <span class="sosyal">
          <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${IKON.instagram}</a>
          <a href="${S.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp kanalı">${IKON.whatsapp}</a>
        </span>
      </nav>`;
    yer.querySelector('.menu-ac').addEventListener('click', () => document.body.classList.toggle('menu-acik'));
    yer.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-acik')));
    const kaydir = () => yer.classList.toggle('kaydi', window.scrollY > 30);
    window.addEventListener('scroll', kaydir, { passive: true });
    kaydir();
  }

  function altKur() {
    const yer = document.querySelector('[data-alt]');
    if (!yer) return;
    yer.className = 'alt';
    yer.textContent = `© ${new Date().getFullYear()} ${(S.yazar || 'Ceren Ceylan').toLocaleUpperCase('tr')}`;
  }

  /* ---------- Arka planlar ---------- */
  // <body data-arka="zambak takimyildiz"> gibi kullanılır
  function arkaPlanKur() {
    const istek = (document.body.dataset.arka || '').split(/\s+/).filter(Boolean);
    if (!istek.length) return;
    const kap = document.createElement('div');
    kap.className = 'arka-plan';
    kap.setAttribute('aria-hidden', 'true');
    if (istek.includes('mor')) {
      kap.classList.add('duman-mor');
      kap.innerHTML += '<i class="leke l1"></i><i class="leke l2"></i><i class="leke l3"></i><i class="leke l4"></i>';
    }
    if (istek.includes('zambak')) kap.innerHTML += '<div class="zambak"></div>';
    document.body.prepend(kap);
    if (istek.includes('takimyildiz')) takimyildiz(kap, { cizgi: 0.33 });
    if (istek.includes('yildiz')) takimyildiz(kap, { cizgi: 0, yogunluk: 1.6 });
  }

  /* ---------- Takımyıldızı animasyonu ---------- */
  function takimyildiz(kap, ayar) {
    const hareketAz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = document.createElement('canvas');
    kap.appendChild(c);
    const x = c.getContext('2d');
    let G, Y, dpr, yildizlar = [], fare = { x: -9999, y: -9999 };
    const ESIK = 150;

    function boyutla() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      G = c.clientWidth; Y = c.clientHeight;
      c.width = G * dpr; c.height = Y * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const adet = Math.round((G * Y) / 16000 * (ayar.yogunluk || 1));
      yildizlar = Array.from({ length: Math.min(adet, 160) }, () => ({
        x: Math.random() * G, y: Math.random() * Y,
        vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12,
        r: Math.random() * 1.3 + .3, f: Math.random() * Math.PI * 2
      }));
    }

    function ciz(t) {
      x.clearRect(0, 0, G, Y);
      for (const s of yildizlar) {
        if (!hareketAz) { s.x += s.vx; s.y += s.vy; }
        if (s.x < -20) s.x = G + 20; if (s.x > G + 20) s.x = -20;
        if (s.y < -20) s.y = Y + 20; if (s.y > Y + 20) s.y = -20;
      }
      if (ayar.cizgi) {
        x.lineWidth = .7;
        for (let i = 0; i < yildizlar.length; i++) {
          const a = yildizlar[i];
          let bag = 0;
          for (let j = i + 1; j < yildizlar.length && bag < 3; j++) {
            const b = yildizlar[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < ESIK) {
              bag++;
              x.strokeStyle = `rgba(255,255,255,${ayar.cizgi * (1 - d / ESIK)})`;
              x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
            }
          }
          const fd = Math.hypot(a.x - fare.x, a.y - fare.y);
          if (fd < 180) {
            x.strokeStyle = `rgba(215,154,162,${.45 * (1 - fd / 180)})`;
            x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(fare.x, fare.y); x.stroke();
          }
        }
      }
      for (const s of yildizlar) {
        const p = .55 + .45 * Math.sin(t / 900 + s.f);
        x.fillStyle = `rgba(255,255,255,${p})`;
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, Math.PI * 2); x.fill();
      }
      if (!hareketAz) requestAnimationFrame(ciz);
    }

    boyutla();
    window.addEventListener('resize', boyutla);
    window.addEventListener('mousemove', e => { fare.x = e.clientX; fare.y = e.clientY; }, { passive: true });
    document.addEventListener('mouseleave', () => { fare.x = fare.y = -9999; });
    requestAnimationFrame(ciz);
  }
  window.takimyildiz = takimyildiz;

  /* ---------- Kaydırınca belirme ---------- */
  function belirmeKur() {
    const els = document.querySelectorAll('.belir');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('gorundu')); return; }
    const io = new IntersectionObserver(girdiler => {
      girdiler.forEach(g => { if (g.isIntersecting) { g.target.classList.add('gorundu'); io.unobserve(g.target); } });
    }, { threshold: .12 });
    els.forEach(e => io.observe(e));
  }
  window.belirmeKur = belirmeKur;

  /* ---------- Okuma ilerlemesi (tarayıcıda saklanır) ---------- */
  const ANAHTAR = 'cc-okuma';
  window.Ilerleme = {
    hepsi() { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch { return {}; } },
    kitap(k) { return this.hepsi()[k] || { son: null, okunan: [] }; },
    kaydet(k, bolum, oran) {
      const h = this.hepsi();
      const v = h[k] || { son: null, okunan: [] };
      v.son = { bolum, oran };
      if (oran > .9 && !v.okunan.includes(bolum)) v.okunan.push(bolum);
      h[k] = v;
      try { localStorage.setItem(ANAHTAR, JSON.stringify(h)); } catch {}
    }
  };

  /* ---------- Okunma sayacı ---------- */
  window.Okunma = {
    bicim(n) {
      if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + 'M';
      if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
      return String(n);
    },
    url(tur, kitap) {
      const c = S.sayac;
      return c && `${c.servis}/${tur}/${encodeURIComponent(c.alan)}/${encodeURIComponent(kitap)}`;
    },
    // Kitabın toplam okunması: eski siteden gelen sayı + yeni okunmalar
    async getir(kitap) {
      const temel = (window.KITAPLAR[kitap] || {}).okunmaBaslangic || 0;
      const u = this.url('get', kitap);
      if (!u) return temel;
      try {
        const r = await fetch(u, { cache: 'no-store' });
        if (r.status === 404) return temel;           // henüz hiç okunmamış
        const j = await r.json();
        return temel + (Number(j.value) || 0);
      } catch { return temel; }
    },
    // Aynı tarayıcıda her bölüm yalnızca bir kez sayılır
    say(kitap, bolum) {
      const u = this.url('hit', kitap);
      if (!u) return;
      // Kendi bilgisayarında (önizleme) açılan bölümler sayılmaz
      if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
      const ANAHTAR = 'cc-sayildi', imza = kitap + ':' + bolum;
      let liste = [];
      try { liste = JSON.parse(localStorage.getItem(ANAHTAR)) || []; } catch {}
      if (liste.includes(imza)) return;
      fetch(u, { cache: 'no-store' }).then(r => {
        if (!r.ok) return;
        liste.push(imza);
        try { localStorage.setItem(ANAHTAR, JSON.stringify(liste)); } catch {}
      }).catch(() => {});
    }
  };

  window.parametre = ad => new URLSearchParams(location.search).get(ad);
  // Yabancı dilde bölüm adları (ör. Mila Mi Sestro) büyük harfe Türkçe kuralla çevrilmesin diye
  window.bolumAdi = b => b.dil ? `<span lang="${kacis(b.dil)}">${kacis(b.ad)}</span>` : kacis(b.ad);
  window.kacis = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  document.addEventListener('DOMContentLoaded', () => {
    menuKur(); altKur(); arkaPlanKur();
    belirmeKur();
  });
})();
