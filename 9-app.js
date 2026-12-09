(function () {
  'use strict';

  var root = document.documentElement;
  var LANGS = { ar: { cv: 'cv/cv-ar.pdf', name: 'Omar-Radwan-CV-AR.pdf' }, en: { cv: 'cv/cv-en.pdf', name: 'Omar-Radwan-CV-EN.pdf' } };

  /* ---------- language ---------- */
  function applyCv() {
    var l = LANGS[root.lang] || LANGS.ar;
    document.querySelectorAll('[data-cv]').forEach(function (a) {
      a.setAttribute('href', l.cv);
      a.setAttribute('download', l.name);
    });
  }

  function setLang(lang, remember) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (remember) { try { localStorage.setItem('or-lang', lang); } catch (e) {} }
    applyCv();
    if (remember) {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }

  var langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLang(root.lang === 'ar' ? 'en' : 'ar', true);
    });
  }
  applyCv();

  /* ---------- sticky bar ---------- */
  var bar = document.querySelector('.topbar');
  function onScroll() {
    if (bar) bar.classList.toggle('stuck', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile sheet ---------- */
  var sheet = document.getElementById('sheet');
  var menuBtn = document.getElementById('menuBtn');
  var sheetClose = document.getElementById('sheetClose');
  function openSheet(open) {
    if (!sheet || !menuBtn) return;
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { openSheet(sheet.hidden); });
  if (sheetClose) sheetClose.addEventListener('click', function () { openSheet(false); });
  if (sheet) sheet.addEventListener('click', function (e) {
    if (e.target === sheet || e.target.closest('a')) openSheet(false);
  });

  /* ---------- video modal ---------- */
  var modal = document.getElementById('videoModal');
  var video = document.getElementById('modalVideo');
  var modalClose = document.getElementById('modalClose');
  function closeVideo() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!modal) return;
      var poster = btn.getAttribute('data-poster');
      if (poster) video.setAttribute('poster', poster);
      video.src = btn.getAttribute('data-video');
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      video.play().catch(function () {});
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeVideo);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeVideo(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { openSheet(false); closeVideo(); }
  });

  /* ---------- reveal on scroll ---------- */
  root.classList.add('js');
  var items = document.querySelectorAll('.reveal');
  function revealInView() {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add('in');
    });
  }
  revealInView();
  window.addEventListener('load', revealInView);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var sendBtn = document.getElementById('sendBtn');
  var KEY = 'b52a0273-23ca-4e55-97d9-17361d9cb843';

  function say(msg, kind) {
    if (!note) return;
    note.textContent = msg;
    note.className = 'form-note' + (kind ? ' ' + kind : '');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      var ar = root.lang === 'ar';
      if (!name || !email || !message) {
        say(ar ? 'املأ الحقول التلاتة الأول.' : 'Fill in all three fields first.', 'err');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        say(ar ? 'اكتب بريدًا صحيحًا.' : 'Enter a valid email address.', 'err');
        return;
      }

      sendBtn.disabled = true;
      say(ar ? 'بتبعت…' : 'Sending…');
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: KEY,
          name: name,
          email: email,
          message: message,
          subject: 'Portfolio message from ' + name,
          from_name: 'Portfolio'
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.success) {
            form.reset();
            say(ar ? 'وصلت الرسالة. هرد عليك في أقرب وقت.' : 'Message sent. I will reply soon.', 'ok');
          } else {
            say(ar ? 'الرسالة ما وصلتش. جرّب تاني أو ابعت إيميل مباشرة.' : 'It did not send. Try again, or email me directly.', 'err');
          }
        })
        .catch(function () {
          say(ar ? 'الرسالة ما وصلتش. جرّب تاني أو ابعت إيميل مباشرة.' : 'It did not send. Try again, or email me directly.', 'err');
        })
        .then(function () { sendBtn.disabled = false; });
    });
  }
})();
