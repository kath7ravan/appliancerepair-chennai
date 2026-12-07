(function () {

  /* Open / closed status, Chennai time, 9:00 AM to 5:00 PM */
  function status() {
    var h = parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23' }).format(new Date()), 10);
    var oh = +document.body.dataset.open, ch = +document.body.dataset.close;
    var fmt = function (x) { return (x % 12 || 12) + ':00 ' + (x < 12 ? 'AM' : 'PM'); };
    var open = h >= oh && h < ch;
    var long = open ? 'Open now · closes ' + fmt(ch) : (h < oh ? 'Closed now · opens ' + fmt(oh) + ' today' : 'Closed now · opens ' + fmt(oh) + ' tomorrow');
    var mins = parseInt(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', minute: 'numeric' }).format(new Date()), 10);
    document.querySelectorAll('[data-dial-hand]').forEach(function (g) { g.style.transform = 'rotate(' + ((h + mins / 60) / 24) * 360 + 'deg)'; });
    var t = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date());
    document.querySelectorAll('[data-dial-time]').forEach(function (el) { el.textContent = 'It is ' + t.toUpperCase() + ' in Chennai'; });
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.textContent = el.getAttribute('data-status') === 'short' ? (open ? 'Open now' : 'Closed now') : long;
      el.classList.toggle('is-closed', !open);
    });
  }
  status();
  setInterval(status, 60000);

  /* Call-tap event for Google Ads conversion tracking (GTM trigger: custom event "call_click") */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'call_click', link_location: a.closest('header') ? 'header' : a.closest('.fixed') ? 'sticky_bar' : 'page' });
  });

  /* Sticky call bar: hidden while the hero's own call button is on screen, so two identical buttons never stack */
  var bar = document.getElementById('callbar');
  var heroCta = document.querySelector('[data-hero-cta]');
  if (bar && heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var show = !en[0].isIntersecting;
      bar.style.transform = show ? '' : 'translateY(110%)';
      bar.toggleAttribute('inert', !show);
    }).observe(heroCta);
  }

  /* WhatsApp sheet: pick the fault, then open WhatsApp with the message already written */
  var sheet = document.getElementById('wa-sheet');
  function track(name, a) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, link_location: a && a.closest('header') ? 'header' : a && a.closest('#callbar') ? 'sticky_bar' : 'page' });
  }
  if (sheet && typeof sheet.showModal === 'function') {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-wa-open]');
      if (!a) return;
      e.preventDefault();
      track('whatsapp_open', a);
      sheet.showModal();
    });
    sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close('close'); });
    document.getElementById('wa-form').addEventListener('submit', function (e) {
      if (!e.submitter || e.submitter.value !== 'send') return;
      var f = document.getElementById('wa-form').elements;
      var area = f.area.value.trim();
      var text = 'Hi, I need my washing machine repaired.\nProblem: ' + f.fault.value + (area ? '\nArea: ' + area : '');
      var url = 'https://wa.me/' + document.body.dataset.wa + '?text=' + encodeURIComponent(text);
      track('whatsapp_click');
      if (matchMedia('(pointer: coarse)').matches) window.location.href = url;
      else window.open(url, '_blank', 'noopener');
    });
  }

  /* Tap ripple on buttons */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('pointerdown', function (e) {
      var b = e.target.closest && e.target.closest('.btn, .wa-fab');
      if (!b) return;
      var r = b.getBoundingClientRect(), s = document.createElement('span');
      s.className = 'ripple';
      s.style.left = (e.clientX - r.left) + 'px';
      s.style.top = (e.clientY - r.top) + 'px';
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.overflow = 'hidden';
      b.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    });
  }

  /* Developer credit: heart beats only while visible */
  var credit = document.querySelector('.design-credit');
  if (credit && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { credit.classList.toggle('is-offscreen', !en[0].isIntersecting); }).observe(credit);
  }

  /* Mobile menu */
  var btn = document.querySelector('.menu-btn');
  var drawer = document.getElementById('drawer');
  if (btn && drawer) {
    function setMenu(open) {
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    }
    btn.addEventListener('click', function () { setMenu(drawer.hidden); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); btn.focus(); } });
  }

  /* Reveal on scroll (content stays visible without JS or with reduced motion) */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Enquiry form: composes an email in the visitor's own mail app. Nothing is stored. */
  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var body = [
        'Name: ' + f.name.value,
        'Phone: ' + f.phone.value,
        'Area in Chennai: ' + f.area.value,
        'Machine type: ' + f.type.value,
        'Make and model: ' + (f.model.value || 'not given'),
        '',
        'What the machine is doing:',
        f.problem.value
      ].join('\r\n');
      var subject = 'Washing machine repair request – ' + f.area.value;
      var email = form.dataset.email;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'email_enquiry', link_location: 'contact_form' });
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var msg = document.getElementById('enquiry-msg');
      if (msg) {
        msg.textContent = 'Your email app should open with the message ready to send. If nothing opened, please call us or write to ' + email + '.';
        msg.classList.remove('hidden');
      }
    });
  }
})();
