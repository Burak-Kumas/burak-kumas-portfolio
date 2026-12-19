{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const COLORS = ['#FF4FA3', '#2F4BFF', '#3BE0A0', '#FF7A1A', '#FFD21F'];
const HAS_G = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const MOTION = !RM && HAS_G;
const loader = $('.loader');
if (!MOTION) { document.documentElement.classList.remove('js'); loader && loader.remove(); }

/* ---------- içerik ---------- */
const track = $('.track');
if (track) {
  const words = ['Web tasarım', 'Yazılım', 'Pazarlama', 'SEO', 'Panel', 'Mobil uygulama', 'Reklam', 'Marka'];
  const html = words.map(w => `<span>${w}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg></span>`).join('');
  track.innerHTML = html + html;
}
const rail = $('#rail');
if (rail && typeof PROJECTS !== 'undefined') {
  rail.innerHTML = PROJECTS.map((p, i) => `
    <a class="card" href="proje.html?p=${p.slug}" data-l="Aç">
      <span class="n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <div class="in" style="--bg:${p.bg}"><img src="img/${p.slug}.webp" alt="${p.title} örnek görseli" width="1200" height="900" loading="lazy"></div>
      <div class="meta"><h3>${p.title}</h3><span class="yr">${p.year}</span></div>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}<span class="ex">Örnek</span></div>
    </a>`).join('');
  const total = $('.count span'); if (total) total.textContent = String(PROJECTS.length).padStart(2, '0');
}
// İsim harfleri
$$('.name .row').forEach(row => {
  row.innerHTML = [...row.textContent].map(c => `<span class="ch" aria-hidden="true">${c}</span>`).join('');
});
// Başlıkları kelimelere böl (maskeyle yukarı kayarak gelsin)
$$('.split').forEach(h => {
  h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w"><span>${w}</span></span>`).join(' ');
});
$$('.reveal-words').forEach(p => {
  p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
});

/* ---------- film karesi ---------- */
const film = $('.film'), canvas = $('.screen'), ctx = canvas && canvas.getContext('2d');
const N = film ? +film.dataset.frames : 0;
const frames = [];
let cur = -1, want = 0;
const src = i => `img/film/f_${String(i + 1).padStart(3, '0')}.webp`;
function fit() {
  if (!canvas) return;
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d;
  cur = -1; draw(want);
}
function draw(i) {
  want = i;
  // en yakın yüklenmiş kareyi bul
  let k = i;
  while (k > 0 && !(frames[k] && frames[k].complete && frames[k].naturalWidth)) k--;
  const img = frames[k];
  if (!img || !img.naturalWidth || k === cur) return;
  cur = k;
  const cw = canvas.width, ch = canvas.height, s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * s, h = img.naturalHeight * s;
  ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
}
function loadFrames(done) {
  let n = 0; const pct = $('b', loader), bar = loader;
  const tick = () => {
    n++;
    if (pct) pct.textContent = Math.round(n / N * 100);
    if (bar) bar.style.setProperty('--pct', `${n / N * 100}%`);
    if (n === N) done();
  };
  for (let i = 0; i < N; i++) {
    const im = new Image(); im.decoding = 'async';
    im.onload = () => { tick(); if (i === want) { cur = -1; draw(want); } };
    im.onerror = tick;
    im.src = src(i); frames[i] = im;
  }
}

/* ---------- hareket ---------- */
if (MOTION) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: .09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = a.getAttribute('href') === '#top' ? 0 : $(a.getAttribute('href'));
    if (t === null) return;
    e.preventDefault(); lenis.scrollTo(t, { duration: 1.6 });
  });

  // açılış
  const intro = () => {
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 1000);
    lenis.start();
    gsap.from('.name .ch', { yPercent: 120, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: 1.1, ease: 'back.out(2)', stagger: .05, delay: .25 });
    gsap.from('.tag, .scroll-cue', { y: 30, opacity: 0, duration: .8, delay: .9, stagger: .1 });
  };
  fit(); addEventListener('resize', fit);
  let started = false;
  const start = () => { if (!started) { started = true; intro(); ScrollTrigger.refresh(); } };
  loadFrames(start);
  setTimeout(start, 7000); // yavaş bağlantıda bekletme

  // harfe dokununca zıplar
  $$('.name .ch').forEach((c, i) => c.addEventListener('pointerenter', () => {
    gsap.timeline().to(c, { y: '-0.2em', rotation: -10, color: COLORS[i % 5], duration: .18, ease: 'power2.out' })
      .to(c, { y: 0, rotation: 0, duration: .6, ease: 'elastic.out(1,.35)' });
  }));

  // film: kaydırma = zaman
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: film, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: s => { draw(Math.round(s.progress * (N - 1))); gsap.set('.progress i', { scaleX: s.progress }); }
    }
  });
  const rows = $$('.name .row');
  tl.to(rows[0], { xPercent: -70, rotation: -8, opacity: 0, duration: 1.4 }, 0)
    .to(rows[1], { xPercent: 70, rotation: 8, opacity: 0, duration: 1.4 }, 0)
    .to('.tag, .scroll-cue', { y: -40, opacity: 0, duration: .8 }, 0)
    .fromTo('.c1', { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .7 }, 1.6)
    .to('.c1', { opacity: 0, x: -60, duration: .5 }, 3.3)
    .fromTo('.c2', { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: .7 }, 3.9)
    .to('.c2', { opacity: 0, x: 60, duration: .5 }, 5.6)
    .fromTo('.c3', { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .7 }, 6.2)
    .to('.c3', { opacity: 0, x: -60, duration: .5 }, 7.8)
    .fromTo('.c4', { opacity: 0, y: 60, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .8, ease: 'back.out(1.6)' }, 8.6)
    .to({}, { duration: .6 }, 9.4);
  $$('.chap h2').forEach(h => tl.from(h, { rotation: -4, duration: .7 }, '<'));

  // bant: kaydırma hızıyla hızlanır ve eğilir
  if (track) {
    let x = 0, skew = 0;
    gsap.ticker.add(() => {
      const v = lenis.velocity || 0;
      x -= 1.2 + Math.abs(v) * .35;
      const half = track.scrollWidth / 2;
      if (-x >= half) x += half;
      skew += (gsap.utils.clamp(-14, 14, v * .6) - skew) * .15;
      track.style.transform = `translateX(${x}px) skewX(${-skew}deg)`;
    });
  }

  // işler: dikey kaydırma yatay yolculuğa döner
  if (rail) {
    const dist = () => rail.scrollWidth - innerWidth;
    const h = gsap.to(rail, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '.work', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => { const b = $('.count b'); if (b) b.textContent = String(Math.min(PROJECTS.length, 1 + Math.floor(s.progress * PROJECTS.length))).padStart(2, '0'); }
      }
    });
    $$('.card', rail).forEach(card => {
      gsap.fromTo($('img', card), { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } });
      gsap.from(card, { y: 120, rotation: 6, opacity: 0, ease: 'back.out(1.4)', duration: 1, scrollTrigger: { trigger: card, containerAnimation: h, start: 'left 95%', toggleActions: 'play none none reverse' } });
    });
    gsap.from('.work-head .big', { yPercent: 100, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.work', start: 'top 70%' } });
  }

  // başlıklar maskeden çıkar
  $$('.split').forEach(h => gsap.from($$('.w>span', h), {
    yPercent: 110, rotation: 6, duration: 1, ease: 'expo.out', stagger: .08,
    scrollTrigger: { trigger: h, start: 'top 85%' }
  }));

  // hizmet satırları
  $$('.svc li').forEach(li => gsap.from(li, {
    y: 100, rotation: -3, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: li, start: 'top 100%', end: 'top 65%', scrub: true }
  }));

  // hakkında: kelimeler okundukça yanar, maskot döner
  const words = $$('.reveal-words .wd');
  if (words.length) gsap.to(words, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.reveal-words', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  gsap.fromTo('.about-img', { y: 160, rotation: -18, scale: .8 }, { y: -60, rotation: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });

  // iletişim
  gsap.from('.huge span', { yPercent: 120, rotation: () => gsap.utils.random(-25, 25), opacity: 0, duration: 1.1, ease: 'back.out(2)', stagger: .12, scrollTrigger: { trigger: '.contact', start: 'top 60%' } });
  gsap.from('.mail, .social', { scale: .4, opacity: 0, duration: .9, ease: 'back.out(2.4)', stagger: .1, scrollTrigger: { trigger: '.mail', start: 'top 90%' } });
  gsap.from('.wave', { yPercent: 80, rotation: 20, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.st', { scale: 0, rotation: () => gsap.utils.random(-60, 60), duration: .8, ease: 'back.out(3)', stagger: .08, scrollTrigger: { trigger: '.contact', start: 'top 50%' } });

  // bölüm renkleri kaydırınca kayar (gövde arka planı)
  addEventListener('load', () => ScrollTrigger.refresh());
} else if (canvas) {
  // hareket yok: ilk kare yeterli, poster zaten görünüyor
}

/* ---------- etkileşimler ---------- */
// Hizmet satırında renk imlecin girdiği yerden yayılır.
$$('.svc li').forEach(li => li.addEventListener('pointerenter', e => {
  const r = li.getBoundingClientRect();
  li.style.setProperty('--mx', `${e.clientX - r.left}px`);
  li.style.setProperty('--my', `${e.clientY - r.top}px`);
}));

// Sürüklenebilir çıkartmalar
$$('.st').forEach(st => {
  let sx, sy, ox = 0, oy = 0, rot = (Math.random() * 20 - 10).toFixed(1);
  st.style.rotate = `${rot}deg`;
  st.addEventListener('pointerdown', e => { st.setPointerCapture(e.pointerId); st.classList.add('drag'); sx = e.clientX - ox; sy = e.clientY - oy; });
  st.addEventListener('pointermove', e => {
    if (!st.classList.contains('drag')) return;
    ox = e.clientX - sx; oy = e.clientY - sy;
    st.style.translate = `${ox}px ${oy}px`; st.style.scale = '1.1';
  });
  const drop = () => { st.classList.remove('drag'); st.style.scale = ''; st.style.rotate = `${(Math.random() * 30 - 15).toFixed(1)}deg`; };
  st.addEventListener('pointerup', drop); st.addEventListener('pointercancel', drop);
});

// Özel imleç
const cursor = $('.cursor'), dot = cursor && $('span', cursor);
if (cursor && FINE) {
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
  const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a,button,.st');
    cursor.classList.toggle('on', !!t);
    if (t) dot.dataset.l = t.dataset.l || (t.classList.contains('st') ? 'Sürükle' : t.tagName === 'BUTTON' ? 'Kopyala' : 'Tıkla');
  });
}

// E-posta kopyala + konfeti
const mail = $('#mail'), note = $('#mailNote');
if (mail) mail.addEventListener('click', async e => {
  try { await navigator.clipboard.writeText(mail.dataset.mail); note.textContent = 'Kopyalandı! Şimdi bir merhaba yaz.'; }
  catch { note.textContent = `Adres: ${mail.dataset.mail}`; }
  if (RM) return;
  for (let i = 0; i < 50; i++) {
    const c = document.createElement('i');
    c.className = 'confetti'; c.style.background = COLORS[i % 5];
    c.style.left = `${e.clientX}px`; c.style.top = `${e.clientY}px`;
    document.body.append(c);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 300;
    c.animate([
      { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 120}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: .7 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 200}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }
    ], { duration: 1400 + Math.random() * 600, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => c.remove();
  }
});

// Proje sayfasına geçerken pembe perde
const wipe = $('.wipe');
if (wipe) {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*=".html"]');
    if (!a || RM || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    wipe.classList.add('go');
    try { sessionStorage.setItem('wipe', 1); } catch {}
    setTimeout(() => location.href = a.href, 520);
  });
  addEventListener('pageshow', e => { if (e.persisted) wipe.classList.remove('go'); });
}
}
