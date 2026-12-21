/* Provider directory behavior: photo carousels and collapsible, hierarchical filters.
   Reads the data-* attributes on each .provider card. Load with `defer`. */
(function () {
  var root = document.getElementById('provider-directory');
  var cards = [].slice.call(root.querySelectorAll('.provider'));
  /* Most attributes hold a comma-separated list. These hold one value that
     itself contains commas (e.g. "Philadelphia, PA, USA"), so are never split. */
  var wholeValue = { homeCity: true };
  var vals = function (c, k) {
    var raw = (c.dataset[k] || '').trim();
    if (wholeValue[k]) return raw ? [raw] : [];
    return raw.split(',').map(function (v) { return v.trim(); }).filter(Boolean);
  };

  /* Filter hierarchy: a specific value also counts as its broader parent.
     Filtering "Woman" therefore includes "Trans woman", while filtering
     "Trans woman" excludes cis women. Add more pairs here as needed. */
  var implies = {
    gender: {
      'Trans woman': 'Woman',
      'Trans man': 'Man',
      'Trans non-binary': 'Non-binary'
    }
  };
  var matchVals = function (c, k) {
    var v = vals(c, k), map = implies[k];
    if (!map) return v;
    v.slice().forEach(function (x) { if (map[x] && v.indexOf(map[x]) < 0) v.push(map[x]); });
    return v;
  };

  /* ---------- Carousels ---------- */
  cards.forEach(function (c) {
    var wrap = c.querySelector('.pd-carousel'), track = c.querySelector('.pd-track');
    if (!track) return;   // No track, no images.
    var slides = track.children, n = slides.length;
    if (n < 2) return;
    var mk = function (cls, label, txt) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); if (txt) b.innerHTML = txt; return b; };
    var prev = mk('pd-nav pd-prev', 'Previous photo', '<span class="fa-solid fa-chevron-left" aria-hidden="true"></span>'), next = mk('pd-nav pd-next', 'Next photo', '<span class="fa-solid fa-chevron-right" aria-hidden="true"></span>');
    var dots = document.createElement('div'); dots.className = 'pd-dots';
    var dotBtns = [].map.call(slides, function (_, i) {
      var d = mk('', 'Show photo ' + (i + 1) + ' of ' + n); d.onclick = function () { go(i); }; dots.appendChild(d); return d;
    });
    wrap.appendChild(prev); wrap.appendChild(next); wrap.appendChild(dots);
    var cur = function () { return Math.round(track.scrollLeft / track.clientWidth); };
    var go = function (i) { track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * track.clientWidth }); };
    var sync = function () { var i = cur(); prev.disabled = i === 0; next.disabled = i === n - 1;
      dotBtns.forEach(function (d, j) { d.setAttribute('aria-current', j === i); }); };
    prev.onclick = function () { go(cur() - 1); }; next.onclick = function () { go(cur() + 1); };
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(cur() + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(cur() - 1); e.preventDefault(); }
    });
    sync();
  });

  /* ---------- Filters (OR within a group, AND across groups) ---------- */
  /* [dataset key (data-home-city -> homeCity), legend label] */
  var groups = [
    ['gender', 'Gender'],
    ['role', 'Role'],
    ['style', 'Style'],
    ['homeCity', 'Home city'],
    ['depositMethods', 'Deposit methods'],
    ['paymentMethods', 'Payment methods']
  ];
  var box = document.getElementById('pd-groups'), form = document.getElementById('pd-filters');
  groups.forEach(function (g) {
    var seen = {};
    cards.forEach(function (c) { matchVals(c, g[0]).forEach(function (v) { seen[v] = (seen[v] || 0) + 1; }); });
    var keys = Object.keys(seen).sort();
    if (!keys.length) return;
    var fs = document.createElement('fieldset'), lg = document.createElement('legend'); lg.textContent = g[1]; fs.appendChild(lg);
    keys.forEach(function (k) {
      var l = document.createElement('label'); l.className = 'pd-chip';
      var i = document.createElement('input'); i.type = 'checkbox'; i.name = g[0]; i.value = k;
      var s = document.createElement('span'); s.textContent = k + ' (' + seen[k] + ')';
      l.appendChild(i); l.appendChild(s); fs.appendChild(l);
    });
    box.appendChild(fs);
  });

  var badge = document.getElementById('pd-badge');
  var count = document.getElementById('pd-count'), empty = document.getElementById('pd-empty');
  function apply() {
    var picked = {};
    [].forEach.call(form.querySelectorAll('input:checked'), function (i) { (picked[i.name] = picked[i.name] || []).push(i.value); });
    var shown = 0;
    cards.forEach(function (c) {
      var ok = Object.keys(picked).every(function (k) { var have = matchVals(c, k); return picked[k].some(function (v) { return have.indexOf(v) > -1; }); });
      c.hidden = !ok; if (ok) shown++;
    });
    var active = form.querySelectorAll('input:checked').length;
    badge.textContent = active ? ' (' + active + ')' : '';
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' providers';
    empty.hidden = shown > 0;
  }
  /* Collapsible filter panel: closed by default so it never covers the page. */
  var toggle = document.getElementById('pd-toggle'), body = document.getElementById('pd-body'), chev = document.getElementById('pd-chevron');
  function setOpen(open) {
    body.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    chev.className = 'fa-solid ' + (open ? 'fa-chevron-up' : 'fa-chevron-down');
  }
  toggle.addEventListener('click', function () { setOpen(body.hidden); });
  form.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !body.hidden) { setOpen(false); toggle.focus(); } });
  document.addEventListener('click', function (e) { if (!body.hidden && !form.contains(e.target)) setOpen(false); });

  form.addEventListener('change', apply);
  form.addEventListener('reset', function () { setTimeout(apply, 0); });
  apply();
})();
