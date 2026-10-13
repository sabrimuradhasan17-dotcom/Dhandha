(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Business phone for WhatsApp (digits only, with country code). Update this.
  const WHATSAPP_NUMBER = '910000000000';

  // Sticky nav + mobile menu
  const nav = $('#nav'), links = $('#navLinks'), burger = $('#burger');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => links.classList.toggle('open'));
  $$('a', links).forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  // Scroll reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  // Count-up
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step); co.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));

  // Product filter
  const prods = $$('.prod');
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab').forEach(t => t.classList.remove('active')); b.classList.add('active');
    prods.forEach(p => {
      const ok = b.dataset.f === 'all' || p.dataset.c === b.dataset.f;
      p.classList.toggle('hide', !ok);
      p.classList.remove('show'); if (ok) { void p.offsetWidth; p.classList.add('show'); }
    });
  });

  // Card tilt (pointer devices only)
  if (matchMedia('(hover:hover)').matches) {
    $$('.tilt').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      c.addEventListener('mouseleave', () => c.style.transform = '');
    });
  }

  // Quote form -> WhatsApp
  const form = $('#quoteForm'), msg = $('#formMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const bad = ['name', 'phone'].filter(k => !d[k].trim());
    $$('input', form).forEach(i => i.classList.toggle('err', bad.includes(i.name)));
    if (bad.length) { msg.style.color = '#f43f5e'; msg.textContent = 'Please enter your name and phone number.'; return; }
    const text = `Hello TechNova, I'd like a quote.\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email || '-'}\nInterest: ${d.interest}\nDetails: ${d.message || '-'}`;
    msg.style.color = ''; msg.textContent = 'Opening WhatsApp…';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    form.reset();
  });

  $('#yr').textContent = new Date().getFullYear();

  // Hero particle network
  const cv = $('#bg'), ctx = cv.getContext('2d');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let w, h, pts;
  const init = () => {
    w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
    pts = Array.from({ length: Math.min(70, w / 18 | 0) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.fillStyle = 'rgba(34,211,238,.7)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(59,130,246,${.22 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  };
  init(); draw();
  addEventListener('resize', init);
})();
