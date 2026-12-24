// Small helper script. The site works without it, except that the form then reloads the page.
(function () {
  var d = document, w = window, cfg = d.documentElement.dataset;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }

  // Google Analytics loads after the page is ready, so it never slows down the first view.
  // Only on the real domain, so testing never ends up in the numbers.
  if (cfg.ga && /(^|\.)petertaylorplumbing\.com$/.test(location.hostname)) {
    gtag('js', new Date());
    gtag('config', cfg.ga);
    w.addEventListener('load', function () {
      setTimeout(function () {
        var s = d.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + cfg.ga;
        d.head.appendChild(s);
      }, 1500);
    });
  }

  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href === 'tel:+61408229135') gtag('event', 'phone_tap', { page: location.pathname });
    if (a.classList.contains('review')) gtag('event', 'review_click', { page: location.pathname });
  });

  d.querySelectorAll('form[data-enquiry]').forEach(function (form) {
    var err = form.querySelector('.error'), btn = form.querySelector('button');
    var done = form.parentNode.querySelector('.done');
    form.elements.started.value = String(Date.now());
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      btn.disabled = true;
      function ok() { form.hidden = true; done.hidden = false; done.focus(); }
      function bad(msg) { err.textContent = msg; err.hidden = false; btn.disabled = false; }
      if (cfg.preview) { ok(); return; }
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (r) {
          if (!r.ok || !r.j.ok) { bad(r.j.message || 'That did not send. Please call 0408 229 135.'); return; }
          gtag('event', 'generate_lead', { method: 'form', page: location.pathname });
          ok();
        })
        .catch(function () { bad('That did not send. Please call 0408 229 135.'); });
    });
  });
})();
