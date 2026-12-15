/* Stylesheet switcher: remembers the chosen alternate stylesheet in localStorage.
   Include in <head>, ideally AFTER the <link rel="alternate stylesheet" title="..."> tags.
   (If it comes before them, it still works: it re-applies on DOMContentLoaded.) */
(function () {
  var KEY = 'preferred-stylesheet';
  var SELECTOR = 'link[rel~="alternate"][rel~="stylesheet"][title]';
  var known = null;      // the title we believe is currently applied
  var ready = false;     // native-menu detection only runs after the page has loaded

  function links() {     // queried each time so late-parsed <link>s are found
    return Array.prototype.slice.call(document.querySelectorAll(SELECTOR));
  }

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function write(title) {
    try {
      if (title) localStorage.setItem(KEY, title);
      else localStorage.removeItem(KEY);
    } catch (e) { /* storage unavailable: choice just won't persist */ }
  }

  // Enable only the link whose title matches; no match (or null) = original look.
  function apply(title) {
    links().forEach(function (l) { l.disabled = l.title !== title; });
  }

  // Re-assert the saved choice (browsers can reset it while loading or on back/forward).
  function restore() {
    var saved = read();
    apply(saved);
    known = saved;
  }

  function set(title) {
    title = title || null;
    apply(title);
    write(title);
    known = title;
  }

  // Which alternate is really enabled? Returns undefined while a sheet is still loading.
  function active() {
    var found = null, pending = false;
    links().forEach(function (l) {
      if (l.disabled) return;
      if (!l.sheet) { pending = true; return; }
      if (!l.sheet.disabled && found === null) found = l.title;
    });
    return pending ? undefined : found;
  }

  // Detect changes from the browser's own menu (Firefox: View > Page Style).
  // No event exists for that, so poll, but never while loading, and never
  // treat a still-loading sheet as "the user switched to the original".
  function check() {
    if (!ready) return;
    var now = active();
    if (now === undefined || now === known) return;
    known = now;
    write(now);
    document.dispatchEvent(new CustomEvent('stylesheetchange', { detail: { title: now } }));
  }

  var timer = null;
  function start() { if (!timer) timer = setInterval(check, 500); }
  function stop() { clearInterval(timer); timer = null; }

  // ---- Wiring ----
  restore();                                           // as early as possible
  document.addEventListener('DOMContentLoaded', restore);
  window.addEventListener('load', function () {
    restore();                                         // after the browser's own load-time handling
    ready = true;
    if (!document.hidden) start();
  });
  window.addEventListener('pageshow', function (e) {   // back/forward cache
    if (e.persisted) restore();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else { check(); start(); }
  });
  window.addEventListener('focus', check);

  window.addEventListener('storage', function (e) {    // other tabs
    if (e.key === KEY) { apply(e.newValue); known = e.newValue || null; }
  });

  window.setStylesheet = set;                          // setStylesheet('Pink'); setStylesheet(null)

  // Any element with data-stylesheet="Title" is a switch; "" means the original.
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-stylesheet]');
    if (el) set(el.getAttribute('data-stylesheet'));
  });
})();