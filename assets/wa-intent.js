/* ── Ashvamedha: "When are you planning to invest?" before any WhatsApp message to Manoj ──
   Works on every page: <a href="https://wa.me/918790109022...">, wa.link short links, and
   window.open('https://wa.me/918790109022...'). The answer is added to the pre-typed message.
   Asked once per browser session; later WhatsApp taps reuse the same answer. */
(function () {
  if (window.__avIntent) return; window.__avIntent = true;
  var NUM = '918790109022', KEY = 'av_invest_timing';
  var te = (document.documentElement.lang || '').indexOf('te') === 0;
  var OPTS = [
    ['Immediately', '🚀', te ? 'వెంటనే' : 'Immediately'],
    ['Within a month', '📅', te ? 'ఒక నెలలోపు' : 'Within a month'],
    ['Within 3 months', '🗓️', te ? '3 నెలలలోపు' : 'Within 3 months'],
    ['Just checking', '👀', te ? 'ఇప్పుడే చూస్తున్నాను' : 'Just checking']
  ];
  var T = te
    ? { h: 'మీరు ఎప్పుడు పెట్టుబడి పెట్టాలనుకుంటున్నారు?', p: 'మనోజ్ మీకు సరిగ్గా సిద్ధమై రిప్లై ఇవ్వడానికి ఇది సహాయపడుతుంది.', x: 'మూసివేయి' }
    : { h: 'When are you planning to invest?', p: 'This helps Manoj prepare the right answer before he replies.', x: 'Close' };

  function isWA(u) { return typeof u === 'string' && (u.indexOf('wa.me/' + NUM) > -1 || u.indexOf('api.whatsapp.com') > -1 || u.indexOf('wa.link/') > -1); }
  function stored() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function remember(v) { try { sessionStorage.setItem(KEY, v); } catch (e) { } }

  function withTiming(url, timing) {
    var base = 'https://wa.me/' + NUM, text = '';
    try {
      if (url.indexOf('wa.link/') < 0) { var u = new URL(url, location.href); base = u.origin + u.pathname; text = u.searchParams.get('text') || ''; }
    } catch (e) { }
    // generic greeting (short wa.link or the site-wide default) → say which article they were reading
    if (!text || /^Hi Manoj, I found Ashvamedha Finance online/.test(text)) {
      var h1 = document.querySelector('article h1, main h1, h1');
      var title = (h1 && h1.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      text = title && /^\/(blog|te|guides)\//.test(location.pathname)
        ? 'Hi Manoj, I was reading "' + title + '" on your website and would like free guidance.\n' + location.href.split('#')[0].replace(/\.html$/, '')
        : 'Hi Manoj, I found Ashvamedha Finance online and would like free guidance.';
    }
    if (!text) text = 'Hi Manoj, I would like free guidance.';
    if (text.indexOf('Planning to invest:') < 0) text += '\n\n⏱️ Planning to invest: ' + timing;
    return base + '?text=' + encodeURIComponent(text);
  }

  function track(timing) {
    try { if (window.gtag) window.gtag('event', 'invest_timing', { timing: timing, page: location.pathname }); } catch (e) { }
    try { if (window.clarity) window.clarity('set', 'invest_timing', timing); } catch (e) { }
  }

  var css = '.avi-bg{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center;animation:avi-f .15s ease-out}' +
    '.avi{width:100%;max-width:440px;background:#fff;border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.2);font-family:Outfit,"Noto Sans Telugu",system-ui,sans-serif;position:relative;animation:avi-u .2s ease-out}' +
    '@media(min-width:640px){.avi-bg{align-items:center}.avi{border-radius:22px}}' +
    '.avi h3{font-size:19px;font-weight:800;color:#0f172a;margin:0 34px 4px 0;line-height:1.3}.avi p{font-size:13.5px;color:#64748b;margin:0 0 14px}' +
    '.avi button.o{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;font-size:15.5px;font-weight:700;color:#0f172a;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:14px 16px;margin:0 0 9px;cursor:pointer}' +
    '.avi button.o:hover,.avi button.o:focus-visible{border-color:#16a34a;background:#ecfdf3;outline:none}.avi button.o i{font-style:normal;font-size:20px}' +
    '.avi .x{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:0;background:#f1f5f9;color:#475569;font-size:18px;cursor:pointer}' +
    '@keyframes avi-f{from{opacity:0}}@keyframes avi-u{from{transform:translateY(24px);opacity:.4}}';

  function ask(done) {
    if (!document.getElementById('avi-css')) { var s = document.createElement('style'); s.id = 'avi-css'; s.textContent = css; document.head.appendChild(s); }
    var bg = document.createElement('div'); bg.className = 'avi-bg';
    var box = document.createElement('div'); box.className = 'avi'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'avi-h');
    box.innerHTML = '<button type="button" class="x" aria-label="' + T.x + '">✕</button><h3 id="avi-h">' + T.h + '</h3><p>' + T.p + '</p>' +
      OPTS.map(function (o) { return '<button type="button" class="o" data-v="' + o[0] + '"><i>' + o[1] + '</i>' + o[2] + '</button>'; }).join('');
    bg.appendChild(box); document.body.appendChild(bg);
    function close() { bg.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    box.querySelector('.x').addEventListener('click', close);
    box.querySelectorAll('button.o').forEach(function (b) {
      b.addEventListener('click', function () { var v = b.getAttribute('data-v'); remember(v); track(v); close(); done(v); });
    });
    setTimeout(function () { box.querySelector('.x').focus({ preventScroll: true }); }, 30);
  }

  function go(url, open) {
    var t = stored();
    if (t) return open(withTiming(url, t));
    ask(function (v) { open(withTiming(url, v)); });
  }

  /* 1. window.open('https://wa.me/…') used by forms and calculators */
  var nativeOpen = window.open;
  function openWA(u) {
    var w = null;
    try { w = nativeOpen.call(window, u, '_blank'); } catch (e) { w = null; }
    if (w) { try { w.opener = null; } catch (e) { } }
    else location.href = u;   // pop-ups blocked (Instagram / Facebook in-app browsers): open WhatsApp in this tab
    return w;
  }
  window.open = function (url) {
    if (!isWA(url)) return nativeOpen.apply(window, arguments);
    var t = stored();
    if (t) return openWA(withTiming(url, t));           // already answered: open straight away
    ask(function (v) { openWA(withTiming(url, v)); });  // otherwise ask first
    return null;
  };

  /* 2. plain WhatsApp links. Runs last (bubble phase on window) so each page's own click
        handlers can first refresh the link with the latest numbers, or cancel a disabled button. */
  window.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a || !isWA(a.href) || a.getAttribute('aria-disabled') === 'true') return;
    e.preventDefault();
    var newTab = (a.getAttribute('target') || '') === '_blank';
    go(a.href, function (u) { if (newTab) openWA(u); else location.href = u; });
  }, false);
})();
