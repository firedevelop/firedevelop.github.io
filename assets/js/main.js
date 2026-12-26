/* fireDevelop — interacciones */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');

  /* Formulario de contacto → Web3Forms (https://web3forms.com).
     La Access Key es pública por diseño: solo permite enviar a firedevelop.com@gmail.com.
     Mientras esté vacía se usa FormSubmit como respaldo. */
  const WEB3FORMS_KEY = '3fca6e48-c6bb-4ae2-afad-6f1ef9bdaf38';
  const MAIL = ['firedevelop.com', 'gmail.com'].join('@'); // never written in the HTML
  const FORM_ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : 'https://formsubmit.co/ajax/' + MAIL;

  /* UI strings per language */
  const LANG = (root.lang || 'es').slice(0, 2);
  const I18N = {
    es: { open: 'Abrir menú', close: 'Cerrar menú', invalid: 'Revisa los campos obligatorios marcados.', sending: 'Enviando…', error: 'No hemos podido enviar tu mensaje. Escríbenos directamente a ', none: 'Sin especificar' },
    en: { open: 'Open menu', close: 'Close menu', invalid: 'Please check the required fields.', sending: 'Sending…', error: 'We couldn’t send your message. Please email us directly at ', none: 'Not specified' },
  };
  const t = I18N[LANG] || I18N.es;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Year */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* Header on scroll */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  const burger = $('#burger');
  const nav = $('#nav');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? t.close : t.open);
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Hero: cursor glow + lit grid + soft depth (desktop with a mouse only) */
  const hero = $('.hero');
  if (hero && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const bg = $('.hero__bg', hero);
    ['hero__lit', 'hero__glow'].forEach((c) => { const el = document.createElement('div'); el.className = c; el.setAttribute('aria-hidden', 'true'); bg.after(el); });
    const layers = [[$('.hero__copy', hero), -5.5, -4.4], [$('.hero__photo', hero), 10, 7.7], ...$$('.float', hero).map((f, i) => [f, [23, 31, 18][i], [18, 25, 14][i]])];
    let tx = .5, ty = .4, cx = .5, cy = .4, raf = 0;
    const step = () => {
      cx += (tx - cx) * .08; cy += (ty - cy) * .08;
      const dx = cx - .5, dy = cy - .4;
      layers.forEach(([el, kx, ky]) => { if (el) el.style.translate = (dx * kx).toFixed(2) + 'px ' + (dy * ky).toFixed(2) + 'px'; });
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .001 ? requestAnimationFrame(step) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(step); };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      hero.style.setProperty('--mx', x + 'px'); hero.style.setProperty('--my', y + 'px');
      hero.classList.add('is-hover'); tx = x / r.width; ty = y / r.height; go();
    });
    hero.addEventListener('pointerleave', () => { hero.classList.remove('is-hover'); tx = .5; ty = .4; go(); });
  }

  /* Language switcher: close on outside click / Esc, remember choice */
  const lang = $('#lang');
  if (lang) {
    document.addEventListener('click', (e) => { if (!lang.contains(e.target)) lang.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lang.open = false; });
    $$('a[data-lang]', lang).forEach((a) => a.addEventListener('click', () => {
      try { localStorage.setItem('fd-lang', a.dataset.lang); } catch (_) { /* private mode */ }
    }));
  }

  /* Active nav link */
  const links = $$('.nav > a:not(.btn)');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => navIO.observe(s));
  }

  /* Reveal on scroll (with light stagger per parent) */
  const reveals = $$('.reveal');
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.07, 0.42) + 's');
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* Count-up stats */
  const counters = $$('[data-count]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const end = +el.dataset.count;
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => { c.textContent = '0'; cio.observe(c); });
  }

  /* Plans → remember the chosen collaboration model */
  let intent = '';
  $$('[data-type]').forEach((a) => a.addEventListener('click', () => { intent = a.dataset.type; }));

  /* Formulario → se envía directamente a nuestra bandeja de entrada */
  const form = $('#contactForm');
  const note = $('#formNote');
  const done = $('#formDone');
  if (form) {
    const submitBtn = $('button[type=submit]', form);
    const btnHTML = submitBtn.innerHTML;
    const setNote = (msg, cls = '') => { note.textContent = msg; note.className = 'form__note' + (cls ? ' ' + cls : ''); };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const get = (k) => String(data.get(k) || '').trim();
      if (get('_honey')) return; // bot

      let ok = true;
      ['nombre', 'email', 'mensaje'].forEach((k) => {
        const input = form.elements[k];
        const valid = k === 'email' ? input.checkValidity() && get(k) !== '' : get(k) !== '';
        input.closest('.field').classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        setNote(t.invalid, 'is-err');
        const firstBad = $('.is-invalid input, .is-invalid textarea', form);
        if (firstBad) firstBad.focus();
        return;
      }

      const subject = `Nuevo proyecto web${LANG === 'en' ? ' (EN)' : ''} — ${get('empresa') || get('nombre')}`;
      const meta = WEB3FORMS_KEY
        ? { access_key: WEB3FORMS_KEY, subject, from_name: 'Web fireDevelop', replyto: get('email'), botcheck: false }
        : { _subject: subject, _template: 'table', _captcha: 'false', _replyto: get('email') };
      const payload = {
        ...meta,
        Nombre: get('nombre'),
        Empresa: get('empresa') || '-',
        Email: get('email'),
        Idioma: LANG.toUpperCase(),
        Servicios: data.getAll('servicio').join(', ') || t.none,
        'Modelo de colaboración': intent || '-',
        Presupuesto: get('presupuesto') || '-',
        Mensaje: get('mensaje'),
      };

      submitBtn.disabled = true;
      submitBtn.textContent = t.sending;
      setNote('');
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        clearTimeout(timer);
        const json = await res.json().catch(() => ({}));
        if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || res.status);
        [...form.children].forEach((el) => { if (el !== done) el.hidden = true; });
        done.hidden = false;
        form.classList.add('is-sent');
      } catch (err) {
        // Fallback so no lead is lost: show a direct mailto link with the message pre-filled
        setNote(t.error, 'is-err');
        const a = document.createElement('a');
        const body = Object.entries(payload).filter(([k]) => !(k in meta)).map(([k, v]) => `${k}: ${v}`).join('\n');
        a.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        a.textContent = MAIL;
        note.append(a, '.');
        if (window.console) console.warn('Form error:', err && err.message);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = btnHTML;
      }
    });
    $$('input, textarea', form).forEach((el) => el.addEventListener('input', () => el.closest('.field')?.classList.remove('is-invalid')));
  }
})();
