{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Harfleri ayır: dokununca zıplar, renk değiştirir.
const COLORS = ['#FF4FA3', '#2F4BFF', '#3BE0A0', '#FF7A1A', '#141016'];
$$('.name .row, .page-title').forEach(row => {
  row.innerHTML = [...row.textContent].map(c => c === ' ' ? ' ' : `<span class="ch" aria-hidden="true">${c}</span>`).join('');
});
$$('.ch').forEach((ch, i) => {
  const hit = () => {
    if (RM) return;
    ch.classList.remove('pop'); void ch.offsetWidth; ch.classList.add('pop');
    ch.style.color = COLORS[(i + Math.floor(Math.random() * 5)) % 5];
  };
  ch.addEventListener('pointerenter', hit);
  ch.addEventListener('click', hit);
});
// Açılışta harfler sırayla zıplasın.
if (!RM) $$('.name .ch').forEach((ch, i) => setTimeout(() => ch.classList.add('pop'), 300 + i * 60));

// Kayan bant
const track = $('.track');
if (track) {
  const words = ['Web tasarım', 'Yazılım', 'Pazarlama', 'SEO', 'Panel', 'Mobil uygulama', 'Reklam', 'Marka'];
  track.innerHTML = [...words, ...words].map(w => `<span>${w}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg></span>`).join('');
}

// İş kartları
const grid = $('#grid');
if (grid && typeof PROJECTS !== "undefined") {
  grid.innerHTML = PROJECTS.map(p => `
    <a class="card rv" href="proje.html?p=${p.slug}" data-l="Aç">
      <div class="in" style="--bg:${p.bg}"><img src="img/${p.slug}.webp" alt="${p.title} örnek görseli" width="1200" height="900" loading="lazy"></div>
      <div class="meta"><h3>${p.title}</h3><span class="yr">${p.year}</span></div>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}<span class="ex">Örnek</span></div>
    </a>`).join('');
}

// Kartlar imlece doğru eğilir.
if (!RM) $$('.card').forEach(card => {
  const inner = $('.in', card);
  card.addEventListener('pointermove', e => {
    const r = inner.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    inner.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
  });
  card.addEventListener('pointerleave', () => inner.style.transform = '');
});

// Hizmet satırlarında renk imlecin girdiği yerden yayılır.
$$('.svc li').forEach(li => li.addEventListener('pointerenter', e => {
  const r = li.getBoundingClientRect();
  li.style.setProperty('--mx', `${e.clientX - r.left}px`);
  li.style.setProperty('--my', `${e.clientY - r.top}px`);
}));

// Sürüklenebilir çıkartmalar
$$('.st').forEach(st => {
  let sx, sy, ox = 0, oy = 0, rot = (Math.random() * 20 - 10).toFixed(1);
  st.style.transform = `translate(0,0) rotate(${rot}deg)`;
  st.addEventListener('pointerdown', e => {
    st.setPointerCapture(e.pointerId); st.classList.add('drag');
    sx = e.clientX - ox; sy = e.clientY - oy;
  });
  st.addEventListener('pointermove', e => {
    if (!st.classList.contains('drag')) return;
    ox = e.clientX - sx; oy = e.clientY - sy;
    st.style.transform = `translate(${ox}px,${oy}px) rotate(${rot}deg) scale(1.1)`;
  });
  const drop = () => {
    st.classList.remove('drag');
    rot = (Math.random() * 30 - 15).toFixed(1);
    st.style.transform = `translate(${ox}px,${oy}px) rotate(${rot}deg)`;
  };
  st.addEventListener('pointerup', drop);
  st.addEventListener('pointercancel', drop);
});

// Özel imleç
const cur = $('.cursor'), dot = cur && $('span', cur);
if (cur && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
  const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a,button,.st');
    cur.classList.toggle('on', !!t);
    if (t) dot.dataset.l = t.dataset.l || (t.classList.contains('st') ? 'Sürükle' : t.tagName === 'BUTTON' ? 'Kopyala' : 'Tıkla');
  });
}

// Belirme
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.big, .note, .svc li, .about figure, .about p, .rv, .contact, .mail, .social, .proj-body > *').forEach(el => {
  if (!el.classList.contains('contact')) el.classList.add('rv');
  io.observe(el);
});

// E-posta kopyala + konfeti
const mail = $('#mail'), note = $('#mailNote');
if (mail) mail.addEventListener('click', async e => {
  try { await navigator.clipboard.writeText(mail.dataset.mail); note.textContent = 'Kopyalandı! Şimdi bir merhaba yaz.'; }
  catch { note.textContent = `Adres: ${mail.dataset.mail}`; }
  if (RM) return;
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.background = COLORS[i % 5];
    c.style.left = `${e.clientX}px`; c.style.top = `${e.clientY}px`;
    document.body.append(c);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 260;
    c.animate([
      { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 120}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: .7 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 200}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }
    ], { duration: 1400 + Math.random() * 600, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => c.remove();
  }
});

// Sayfa geçişi: proje sayfalarına giderken pembe perde iner.
const wipe = $('.wipe');
if (wipe) {
  if (sessionStorage.getItem('wipe')) { sessionStorage.removeItem('wipe'); wipe.classList.add('leave'); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href$=".html"], a[href*=".html?"]');
    if (!a || RM || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    wipe.classList.remove('leave'); wipe.classList.add('go');
    try { sessionStorage.setItem('wipe', 1); } catch {}
    setTimeout(() => location.href = a.href, 520);
  });
  addEventListener('pageshow', e => { if (e.persisted) wipe.classList.remove('go'); });
}
}
