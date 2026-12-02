/* Miras. Haritası ortak oyun arayüzü (saf JS) — Hud.tsx'in zip oyunları için karşılığı. Stil: miras-ui.css.
 *
 *   MirasUI.init({ accent, home })                    sağ üstte ≡ ve üstte görev rozeti katmanını kurar
 *   MirasUI.objective({ label, sub, done, total })     görev rozeti (null: gizle)
 *   MirasUI.topButton({ label, html, aria, run })       oyuna özel düğme (≡'in soluna)
 *   MirasUI.menu.configure({ help, extra, onOpen, onClose, onRestart, tts })   ≡ menü içeriği
 *   MirasUI.menu.open() / close() / toggle() / isOpen()
 *   MirasUI.sheet({ kicker, title, html, source, actions, onClose })           alttan bilgi kartı
 *   MirasUI.start({ kicker, title, html, controls, note, cta, onStart })       başlangıç kartı
 *   MirasUI.toast(text, tone) · MirasUI.prompt(label, run) · MirasUI.settings.get()/set()/on()
 * Ayarlar uygulamayla ortaktır: localStorage "miras-oyun-ayarlari" (ses, ses seviyesi, hassasiyet, imleç kilidi…). */
(function () {
  'use strict';
  var KEY = 'miras-oyun-ayarlari';
  var DEF = { quality: 'auto', muted: false, volume: 0.8, tts: true, sensitivity: 1, battery: false, pointerLock: false };
  var I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/></svg>',
    volOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    volOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    mouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 7 17 2.5-7.5L21 11z"/></svg>',
    walk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="m8 21 3-6-2-3 1-5 3 3 3 1M16 21l-2-4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  };
  var $ = function (t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* ---- ayarlar ---- */
  var listeners = [];
  function read() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
  var settings = {
    get: read,
    set: function (p) { var s = Object.assign(read(), p); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* gizli sekme */ } listeners.forEach(function (f) { try { f(s); } catch (e) { /* */ } }); return s; },
    on: function (f) { listeners.push(f); try { f(read()); } catch (e) { /* */ } },
  };

  var S = { accent: '#e8702a', ink: '#fff', home: '../harita', layer: null, right: null, obj: null, menuBtn: null, modal: null, view: null, cfg: { help: null, extra: [], onOpen: null, onClose: null, onRestart: null, tts: false }, sheet: null, toastEl: null, toastT: 0, prompt: null, startEl: null };

  function init(o) {
    o = o || {};
    if (o.accent) { S.accent = o.accent; document.documentElement.style.setProperty('--mu-accent', o.accent); }
    if (o.ink) { S.ink = o.ink; document.documentElement.style.setProperty('--mu-accent-ink', o.ink); }
    if (o.home) S.home = o.home;
    if (S.layer) return;
    var layer = $('div', 'mu-layer'), top = $('div', 'mu-top'), mid = $('div', 'mu-mid'), right = $('div', 'mu-right');
    var obj = $('div', 'mu-obj mu-glass'); obj.hidden = true; obj.setAttribute('role', 'status');
    var btn = $('button', 'mu-icon mu-glass', I.menu); btn.setAttribute('aria-label', 'Menü'); btn.title = 'Menü'; btn.type = 'button';
    btn.addEventListener('click', function () { menu.open(); });
    mid.appendChild(obj); right.appendChild(btn); top.appendChild(mid); top.appendChild(right); layer.appendChild(top);
    document.body.appendChild(layer);
    S.layer = layer; S.right = right; S.obj = obj; S.menuBtn = btn;
    window.addEventListener('keydown', function (e) { if (e.code === 'Escape' && menu.isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); menu.close(); } }, true);
  }

  function objective(o) {
    if (!S.obj) return;
    var key = o ? JSON.stringify(o) : ''; if (key === S.objKey) return; S.objKey = key;   // kare kare çağrılabilir: değişmediyse dokunma
    if (!o) { S.obj.hidden = true; return; }
    var h = '<div class="mu-obj-t"><p class="mu-obj-l">' + esc(o.label || '') + '</p>' + (o.sub ? '<p class="mu-obj-s">' + esc(o.sub) + '</p>' : '');
    if (o.total != null && o.done != null) {
      h += '<div class="mu-prog">';
      if (o.total > 8) h += '<div class="mu-bar"><i style="width:' + (100 * Math.min(o.done, o.total) / o.total) + '%"></i></div>';
      else for (var i = 0; i < o.total; i++) h += '<i class="' + (i < o.done ? 'on' : '') + '"></i>';
      h += '<b>' + o.done + '/' + o.total + '</b></div>';
    }
    S.obj.innerHTML = h + '</div>'; S.obj.hidden = false;
  }
  function topButton(o) {
    init();
    var b = $('button', o.label || o.html ? 'mu-chip mu-glass' : 'mu-icon mu-glass', o.html != null ? o.html : esc(o.label || '')); b.type = 'button';
    if (o.aria) { b.setAttribute('aria-label', o.aria); b.title = o.aria; }
    b.addEventListener('click', function () { o.run && o.run(); });
    S.right.insertBefore(b, S.menuBtn); return b;
  }

  /* ---- menü ---- */
  function row(icon, label, run, value) { var b = $('button', 'mu-row', (icon || '') + '<span>' + esc(label) + '</span>' + (value ? '<small>' + esc(value) + '</small>' : '')); b.type = 'button'; b.addEventListener('click', run); return b; }
  function toggle(icon, label, on, run) { var b = $('button', 'mu-row', icon + '<span>' + esc(label) + '</span><i class="mu-sw"></i>'); b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', String(!!on)); b.addEventListener('click', run); return b; }
  function slider(label, v, min, max, fmt, run, off) {
    var l = $('label', 'mu-slider' + (off ? ' off' : ''), esc(label) + '<em>' + fmt(v) + '</em>'), inp = $('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = 0.05; inp.value = v; inp.disabled = !!off;
    inp.addEventListener('input', function () { var n = Number(inp.value); l.querySelector('em').textContent = fmt(n); run(n); }); l.appendChild(inp); return l;
  }
  function card(title, view) {
    var c = $('div', 'mu-card mu-solid' + (view === 'help' ? ' wide' : '')), h = $('div', 'mu-h', '<h2>' + esc(title) + '</h2>'), x = $('button', 'mu-x', I.x); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.addEventListener('click', function () { menu.close(); });
    h.appendChild(x); c.appendChild(h); return c;
  }
  function render(view) {
    S.view = view; var m = S.modal; m.innerHTML = ''; var cfg = S.cfg, st = settings.get(), g;
    if (view === 'main') {
      var c = card('Duraklatıldı', 'main'); g = $('div', 'mu-grid');
      var go = $('button', 'mu-primary', I.play + ' Devam et'); go.type = 'button'; go.addEventListener('click', function () { menu.close(); }); g.appendChild(go);
      (cfg.extra || []).forEach(function (e) { g.appendChild(row(I[e.icon] || '', e.label, function () { menu.close(); e.run && e.run(); }, e.value)); });
      if (cfg.help) g.appendChild(row(I.help, 'Nasıl oynanır', function () { render('help'); }));
      g.appendChild(row(I.settings, 'Ayarlar', function () { render('settings'); }));
      if (cfg.onRestart) g.appendChild(row(I.restart, 'Baştan başla', function () { menu.close(true); cfg.onRestart(); }));
      g.appendChild(row(I.map, 'Haritaya dön', function () { location.href = S.home; }));
      c.appendChild(g); m.appendChild(c);
    } else if (view === 'settings') {
      var c2 = card('Ayarlar', 'settings'); g = $('div', 'mu-grid');
      function sec(t, items) { var d = $('div'); d.appendChild($('p', 'mu-sec', esc(t))); var gg = $('div', 'mu-grid'); items.forEach(function (i) { gg.appendChild(i); }); d.appendChild(gg); g.appendChild(d); }
      sec('Ses', [toggle(st.muted ? I.volOff : I.volOn, 'Ses', !st.muted, function () { settings.set({ muted: !st.muted }); render('settings'); }),
        slider('Ses seviyesi', st.volume, 0, 1, function (v) { return '%' + Math.round(v * 100); }, function (v) { settings.set({ volume: v }); }, st.muted)]
        .concat(cfg.tts ? [toggle(I.help, 'Sesli anlatım', st.tts, function () { settings.set({ tts: !st.tts }); render('settings'); })] : []));
      sec('Kontrol', [slider('Bakış hassasiyeti', (st.sensitivity - 0.4) / 1.6, 0, 1, function () { return Number(settings.get().sensitivity).toFixed(1) + '×'; }, function (v) { settings.set({ sensitivity: 0.4 + v * 1.6 }); }),
        toggle(I.mouse, 'İmleç kilidi (fare: tıkla ve bak, Esc bırakır)', st.pointerLock, function () { settings.set({ pointerLock: !st.pointerLock }); render('settings'); })]);
      g.appendChild(row(I.back, 'Geri', function () { render('main'); })); c2.appendChild(g); m.appendChild(c2);
    } else {
      var c3 = card('Nasıl oynanır', 'help'); var body = $('div'); body.appendChild(helpEl(cfg.help)); c3.appendChild(body);
      var back = $('div'); back.style.marginTop = '12px'; back.appendChild(row(I.back, 'Geri', function () { render('main'); })); c3.appendChild(back); m.appendChild(c3);
    }
  }
  function helpEl(h) {
    if (typeof h === 'string') return $('div', 'mu-b', h);
    var ul = $('ul', 'mu-ctl'); (h || []).forEach(function (i) { ul.appendChild($('li', '', '<b class="i">' + (I[i.icon] || i.icon || '') + '</b><span>' + i.text + '</span>')); }); return ul;
  }
  var menu = {
    configure: function (c) { Object.assign(S.cfg, c); },
    isOpen: function () { return !!S.modal && !S.modal.hidden; },
    open: function () {
      init(); if (menu.isOpen()) return; if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
      if (!S.modal) { S.modal = $('div', 'mu-modal'); S.modal.addEventListener('click', function (e) { if (e.target === S.modal) menu.close(); }); document.body.appendChild(S.modal); }
      if (S.cfg.onOpen) S.cfg.onOpen(); render('main'); S.modal.hidden = false;
    },
    close: function (silent) { if (!menu.isOpen()) return; S.modal.hidden = true; if (!silent && S.cfg.onClose) S.cfg.onClose(); },
    toggle: function () { menu.isOpen() ? menu.close() : menu.open(); },
  };

  /* ---- bilgi kartı, başlangıç, bildirim, istem ---- */
  function actionsEl(list) {
    if (!list || !list.length) return null; var d = $('div', 'mu-acts');
    list.forEach(function (a) { var b = $('button', a.primary ? 'mu-primary' : 'mu-sec-btn', esc(a.label)); b.type = 'button'; b.addEventListener('click', function () { a.run && a.run(); }); d.appendChild(b); }); return d;
  }
  function sheet(o) {
    init(); closeSheet();
    var sh = $('div', 'mu-sheet'), box = $('div', 'mu-solid'), head = $('div', 'mu-h'); head.style.alignItems = 'flex-start'; head.style.marginBottom = '0';
    box.appendChild($('div', 'mu-grab'));
    head.innerHTML = '<div style="min-width:0">' + (o.kicker ? '<p class="mu-k">' + esc(o.kicker) + '</p>' : '') + '<h2 class="mu-t">' + esc(o.title || '') + '</h2></div>';
    if (o.onClose !== null) { var x = $('button', 'mu-x', I.x); x.type = 'button'; x.setAttribute('aria-label', 'Kapat'); x.addEventListener('click', function () { closeSheet(); o.onClose && o.onClose(); }); head.appendChild(x); }
    box.appendChild(head); box.appendChild($('div', 'mu-b', o.html || ''));
    if (o.source) { var a = $('a', 'mu-src', esc(o.source.title) + ' ↗'); a.href = o.source.url; a.target = '_blank'; a.rel = 'noreferrer'; box.appendChild(a); }
    var acts = actionsEl(o.actions); if (acts) box.appendChild(acts);
    sh.appendChild(box); document.body.appendChild(sh); S.sheet = sh; return sh;
  }
  function closeSheet() { if (S.sheet) { S.sheet.remove(); S.sheet = null; } }
  function start(o) {
    init(); closeStart();
    var w = $('div', 'mu-start'), box = $('div', 'mu-solid');
    box.innerHTML = (o.kicker ? '<p class="mu-k">' + esc(o.kicker) + '</p>' : '') + '<h1>' + esc(o.title || '') + '</h1><div class="mu-b">' + (o.html || '') + '</div>';
    if (o.controls) { var c = $('div'); c.style.marginTop = '12px'; c.appendChild(helpEl(o.controls)); box.appendChild(c); }
    if (o.note) box.appendChild($('p', 'mu-note', esc(o.note)));
    var go = $('button', 'mu-primary', (o.icon || '') + esc(o.cta || 'Başla')); go.type = 'button'; go.style.cssText = 'width:100%;height:48px;border-radius:16px;margin-top:16px;font-size:15px'; go.addEventListener('click', function () { closeStart(); o.onStart && o.onStart(); });
    box.appendChild(go);
    (o.extra || []).forEach(function (e) { var b = $('button', 'mu-sec-btn', esc(e.label)); b.type = 'button'; b.style.cssText = 'width:100%;margin-top:8px'; b.addEventListener('click', function () { closeStart(); e.run && e.run(); }); box.appendChild(b); });
    var home = $('button', 'mu-link', I.back + ' Haritaya dön'); home.type = 'button'; home.firstChild.style.cssText = 'width:15px;height:15px'; home.addEventListener('click', function () { location.href = S.home; }); box.appendChild(home);
    w.appendChild(box); document.body.appendChild(w); S.startEl = w; return w;
  }
  function closeStart() { if (S.startEl) { S.startEl.remove(); S.startEl = null; } }
  function toast(text, tone, ms) {
    init(); if (!S.toastEl) { S.toastEl = $('div', 'mu-toast'); S.toastEl.appendChild($('p', 'mu-glass')); document.body.appendChild(S.toastEl); }
    var p = S.toastEl.firstChild; p.textContent = text; p.style.color = tone === 'ok' ? '#1f9d63' : tone === 'bad' ? '#d14343' : '#1f1b17'; S.toastEl.hidden = false;
    clearTimeout(S.toastT); S.toastT = setTimeout(function () { S.toastEl.hidden = true; }, ms || 3000);
  }
  function prompt(label, run) {
    init(); if (!S.prompt) { S.prompt = $('div', 'mu-prompt'); document.body.appendChild(S.prompt); }
    if (!label) { S.prompt.hidden = true; S.promptKey = ''; return; }
    S.promptRun = run;   // kare kare çağrılabilir: aynı metinse düğmeyi yeniden çizme (tıklama kaçmasın)
    if (S.promptKey !== label) { S.promptKey = label; S.prompt.innerHTML = '<button type="button"><span>' + esc(label) + '</span><kbd>E</kbd></button>'; S.prompt.firstChild.onclick = function () { S.promptRun && S.promptRun(); }; }
    S.prompt.hidden = false;
  }

  /* bir oyun paneli (.mu-pnl) ya da menü açıkken üst katman gizlenir */
  function panelOpen() {
    var list = document.querySelectorAll('.mu-pnl');
    for (var i = 0; i < list.length; i++) { var e = list[i]; if (e.tagName === 'DIALOG' ? e.open : e.getClientRects().length > 0) return true; }
    return false;
  }
  setInterval(function () { if (S.layer) S.layer.classList.toggle('mu-hide', menu.isOpen() || panelOpen()); }, 200);

  window.MirasUI = { init: init, objective: objective, topButton: topButton, menu: menu, sheet: sheet, closeSheet: closeSheet, start: start, closeStart: closeStart, toast: toast, prompt: prompt, settings: settings, icons: I };
})();
