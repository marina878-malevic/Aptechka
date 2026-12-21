/* Аптечка 100% — основна логіка. Усі дані лише в localStorage цього пристрою. */
(function () {
  const KEY = 'ifak100';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- стан ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  const S = Object.assign({ lang: null, profile: 'ifak', kits: {}, gear: null }, load());
  if (S.lang !== 'uk' && S.lang !== 'en') S.lang = 'uk';
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  window.APP = { S, save, t, L, esc, $, $$ };

  function t(k, vars) {
    const v = STR[k] ? (STR[k][S.lang] || STR[k].uk) : k;
    return vars ? v.replace(/\{(\w+)\}/g, (_, n) => vars[n]) : v;
  }
  function L(obj) { return obj ? (obj[S.lang] || obj.uk) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function kit(p) {
    p = p || S.profile;
    if (!S.kits[p]) S.kits[p] = { items: {}, extras: {} };
    return S.kits[p];
  }

  /* ---------- дати ---------- */
  const MONTHS = {
    uk: ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  function expStatus(rec) {
    if (!rec || !rec.y || !rec.m) return 'none';
    const end = new Date(rec.y, rec.m, 0, 23, 59); // останній день місяця
    const now = new Date();
    if (end < now) return 'expired';
    const soon = new Date(); soon.setMonth(soon.getMonth() + 3);
    if (end < soon) return 'soon';
    return 'ok';
  }
  function dateSelects(prefix, rec) {
    const y0 = new Date().getFullYear() - 3;
    let m = `<select data-${prefix}="m" aria-label="${t('month')}"><option value="">${t('month')}</option>`;
    MONTHS[S.lang].forEach((n, i) => { m += `<option value="${i + 1}" ${rec && +rec.m === i + 1 ? 'selected' : ''}>${String(i + 1).padStart(2, '0')} ${n}</option>`; });
    m += '</select>';
    let y = `<select data-${prefix}="y" aria-label="${t('year')}"><option value="">${t('year')}</option>`;
    for (let i = y0; i <= y0 + 12; i++) y += `<option value="${i}" ${rec && +rec.y === i ? 'selected' : ''}>${i}</option>`;
    y += '</select>';
    return `<div class="date-row">${m}${y}</div>`;
  }
  function hintBlock(item) {
    return `<details class="hint"><summary>${t('whereDate')}</summary><p>${esc(L(HINTS[item.hint] || HINTS.general))}</p><p class="small">${esc(L(HINTS.general))}</p></details>`;
  }

  /* ---------- оцінка аптечки ---------- */
  function evaluate(p) {
    const prof = PROFILES[p || S.profile];
    const k = kit(p);
    let need = 0, got = 0;
    const out = { missing: [], replace: [], add: [], remove: [] };
    prof.items.forEach(([key, min, rec, req, max]) => {
      const it = ITEMS[key], r = k.items[key] || {};
      const n = r.n || 0;
      const st = it.expires ? expStatus(r) : 'ok';
      const valid = st === 'expired' ? 0 : n;
      if (min > 0) { need += min; got += Math.min(valid, min); }
      if (n > 0 && st === 'expired') out.replace.push(`${L(it.name)}: ${t('expired')}`);
      else if (n > 0 && st === 'soon') out.replace.push(`${L(it.name)}: ${t('expSoon')}`);
      else if (n > 0 && it.expires && st === 'none') out.replace.push(`${L(it.name)}: ${t('noDate')}`);
      if (max && n > max) out.remove.push(`${L(it.name)}: ${t('tooMany')} ${max} ${t('pcs')}`);
      if (valid < min) out.missing.push(`${L(it.name)}: ${t('needMore')} ${min - valid} ${t('pcs')}`);
      else if (valid < rec) out.add.push(`${L(it.name)}: ${t('better')} ${rec} ${t('pcs')}${key === 'tourniquet' ? ' (' + t('tqNote4') + ')' : ''}`);
    });
    EXTRAS.forEach(x => { if (k.extras[x.key]) out.remove.push(L(x.name)); });
    out.pct = need ? Math.round(got / need * 100) : 0;
    if (out.remove.length && out.pct === 100) out.pct = 99;
    return out;
  }

  /* ---------- встановлення (PWA) ---------- */
  let deferredPrompt = null;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const UA = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const inApp = /Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|Telegram|Line\/|Viber/i.test(UA);
  const isAndroid = /Android/i.test(UA);
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; });

  function installSheet() {
    const sh = document.getElementById('installSheet');
    let body;
    if (standalone) body = `<p>${t('installDone')}</p>`;
    else if (inApp) body = `<p>${t('instInApp')}</p><p>${t(isIOS ? 'instInAppIos' : 'instInAppAndroid')}</p>
        <button class="btn" type="button" data-copy>${t('copyLink')}</button><p class="small" id="copied"></p>`;
    else if (isIOS) body = `<ol class="steps"><li>${t('iosStep1')}</li><li>${t('iosStep2')}</li><li>${t('iosStep3')}</li></ol><p class="small">${t('iosNote')}</p>`;
    else if (isAndroid) body = `<ol class="steps"><li>${t('andStep1')}</li><li>${t('andStep2')}</li></ol>`;
    else body = `<p>${t('installPc')}</p>`;
    sh.innerHTML = `<div class="sheet-in"><h4>${t('installTitle')}</h4>${body}<p class="small">${t('installFree')}</p>
      <button class="btn ghost" type="button" data-close>${t('close')}</button></div>`;
    sh.hidden = false;
  }
  document.addEventListener('click', async e => {
    const sh = document.getElementById('installSheet');
    if (sh && !sh.hidden && (e.target === sh || e.target.closest('#installSheet [data-close]'))) { sh.hidden = true; return; }
    if (e.target.closest('#installSheet [data-copy]')) {
      const url = location.href.split('#')[0];
      try { await navigator.clipboard.writeText(url); document.getElementById('copied').textContent = t('copied'); }
      catch (x) { document.getElementById('copied').textContent = url; }
      return;
    }
    if (!e.target.closest('[data-install]')) return;
    if (deferredPrompt && !isIOS && !inApp) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (x) {}
      deferredPrompt = null;
      return;
    }
    installSheet();
  });

  /* ---------- сторінки ---------- */
  const views = {};

  views.home = function () {
    const kits = Object.keys(PROFILES).map(p => {
      const e = evaluate(p);
      const started = S.kits[p] && Object.keys(S.kits[p].items).length;
      return `<a class="kit-card" href="#check/${p}">${icon(PROFILES[p].icon, 48)}<div><b>${esc(L(PROFILES[p].name))}</b><span>${esc(L(PROFILES[p].desc))}</span></div>${started ? `<em class="pct">${e.pct}%</em>` : ''}</a>`;
    }).join('');
    return `
      <section class="hero">
        <div class="dialog speaker"><div class="who">${icon('soldier', 40)}<small>ДОК</small></div><p>${t('homeHello')}</p></div>
        <a class="btn big" href="${CONFIG.videosUrl}" target="_blank" rel="noopener">${t('homeVideos')}</a>
        <div class="socials">${CONFIG.socials.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
        ${standalone || isIOS ? '' : `<button class="btn ghost big" type="button" data-install>${t('installBtn')}</button>`}
        <div class="banner">${t('homeTq')}</div>
      </section>
      <h2>${t('homeChoose')}</h2>
      <div class="kit-list">${kits}</div>
      <div class="quick">
        <a class="tile" href="#photo">📷<span>${t('navPhoto')}</span></a>
        <a class="tile" href="#gear">🦺<span>${t('navGear')}</span></a>
        <a class="tile" href="#pills">💊<span>${t('navPills')}</span></a>
        <a class="tile" href="#fakes">⚠<span>${t('navFakes')}</span></a>
      </div>
      <h2>${t('homeRules')}</h2>
      <ol class="rules"><li>${t('rule1')}</li><li>${t('rule2')}</li><li>${t('rule3')}</li><li>${t('rule4')}</li><li>${t('rule5')}</li></ol>
      ${isIOS ? '' : `<h2 id="install">${t('installTitle')}</h2>
      <div class="dialog install">
        ${standalone ? `<p>${t('installDone')}</p>` : `<button class="btn big" type="button" data-install>${t('installBtn')}</button>`}
        <p>${t('installFree')}</p>
        <p>${t('installAndroid')}</p><p>${t('installPc')}</p>
      </div>`}`;
  };

  views.check = function (arg) {
    if (arg && PROFILES[arg]) { S.profile = arg; save(); }
    const prof = PROFILES[S.profile];
    const k = kit();
    const tabs = Object.keys(PROFILES).map(p => `<a class="ptab ${p === S.profile ? 'on' : ''}" href="#check/${p}" title="${esc(L(PROFILES[p].name))}">${icon(PROFILES[p].icon, 32)}</a>`).join('');
    const cards = prof.items.map(([key, min, rec, req, max]) => {
      const it = ITEMS[key], r = k.items[key] || {};
      const qty = (req && min > 0 ? (min === rec ? `${min} ${t('pcs')}` : `${t('min')} ${min} · ${t('rec')} ${rec}`) : `${t('optional')}${rec ? ' · ' + t('rec') + ' ' + rec : ''}`) + (max ? ` · ${t('max')} ${max}` : '');
      return `<div class="item" data-key="${key}">
        <div class="item-head">${icon(it.icon, 44)}<div class="item-title"><b>${esc(L(it.name))}</b><span class="qty">${qty}</span></div>
          <div class="stepper"><button data-step="-1" aria-label="-">−</button><output>${r.n || 0}</output><button data-step="1" aria-label="+">+</button></div></div>
        <p class="why">${esc(L(it.why))}</p>
        ${it.models ? `<p class="models"><b>${t('models')}:</b> ${esc(it.models)}</p>` : ''}
        ${it.fake ? `<p class="fake"><a href="#fakes">${t('fakeWarn')}</a></p>` : ''}
        ${it.expires ? `<div class="exp"><label>${t('expiry')}</label>${dateSelects('d', r)}<span class="exp-st"></span>${hintBlock(it)}</div>` : (key === 'tourniquet' ? hintBlock(it) : '')}
      </div>`;
    }).join('');
    const extras = EXTRAS.map(x => `<label class="extra"><input type="checkbox" data-extra="${x.key}" ${k.extras[x.key] ? 'checked' : ''}><span><b>${esc(L(x.name))}</b><small>${esc(L(x.why))}</small></span></label>`).join('');
    return `
      <div class="ptabs">${tabs}</div>
      <h2>${esc(L(prof.name))}</h2>
      <div class="scorebar" id="score"></div>
      <div class="items">${cards}</div>
      <h2>${t('extrasTitle')}</h2><p class="small">${t('extrasSub')}</p>
      <div class="extras">${extras}</div>
      <h2>${t('result')}</h2>
      <div id="result"></div>
      <p class="small center">${t('savedLocal')}</p>
      <button class="btn ghost" id="resetKit">${t('resetKit')}</button>`;
  };

  function renderResult() {
    const e = evaluate();
    const sb = $('#score');
    if (sb) sb.innerHTML = `<div class="bar"><i style="width:${e.pct}%"></i></div><b>${e.pct}%</b>`;
    const box = $('#result');
    if (!box) return;
    const sec = (title, arr, cls) => arr.length ? `<div class="res ${cls}"><h4>${title}</h4><ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    box.innerHTML = (e.pct === 100 && !e.replace.length ? `<div class="dialog ok">${t('allGood')}</div>` : '') +
      sec(t('missing'), e.missing, 'bad') + sec(t('replace'), e.replace, 'warn') + sec(t('remove'), e.remove, 'bad') + sec(t('add'), e.add, 'info');
    $$('.item').forEach(el => {
      const key = el.dataset.key, r = kit().items[key] || {}, it = ITEMS[key];
      const st = it.expires ? expStatus(r) : 'ok';
      const s = el.querySelector('.exp-st');
      if (s) s.textContent = (r.n || 0) === 0 ? '' : st === 'expired' ? '✖ ' + t('expired') : st === 'soon' ? '⚠ ' + t('expSoon') : st === 'ok' ? '✔' : '';
      const row = PROFILES[S.profile].items.find(i => i[0] === key);
      el.classList.toggle('done', (r.n || 0) >= row[1] && row[1] > 0 && st !== 'expired');
      el.classList.toggle('expired', st === 'expired' && (r.n || 0) > 0);
    });
  }

  function bindCheck() {
    const k = kit();
    $$('.item').forEach(el => {
      const key = el.dataset.key;
      el.addEventListener('click', ev => {
        const b = ev.target.closest('[data-step]');
        if (!b) return;
        const r = k.items[key] = k.items[key] || {};
        r.n = Math.max(0, (r.n || 0) + (+b.dataset.step));
        el.querySelector('output').textContent = r.n;
        save(); renderResult();
      });
      $$('select', el).forEach(s => s.addEventListener('change', () => {
        const r = k.items[key] = k.items[key] || {};
        r[s.dataset.d] = s.value ? +s.value : null;
        save(); renderResult();
      }));
    });
    $$('[data-extra]').forEach(c => c.addEventListener('change', () => { k.extras[c.dataset.extra] = c.checked; save(); renderResult(); }));
    $('#resetKit').addEventListener('click', () => { S.kits[S.profile] = { items: {}, extras: {} }; save(); route(); });
    renderResult();
  }

  /* ---------- фото ---------- */
  let photoUrl = null, photoPick = null;
  views.photo = function () {
    return `
      <h2>${t('photoTitle')}</h2>
      <div class="dialog">🔒 ${t('photoIntro')}</div>
      <div class="photo-btns">
        <label class="btn big">${t('takePhoto')}<input type="file" accept="image/*" capture="environment" id="camIn" hidden></label>
        <label class="btn">${t('pickPhoto')}<input type="file" accept="image/*" id="galIn" hidden></label>
      </div>
      <div id="photoStage"></div>`;
  };
  function photoStage() {
    const st = $('#photoStage');
    if (!st) return;
    if (!photoUrl) { st.innerHTML = ''; return; }
    const prof = PROFILES[S.profile];
    const inKit = prof.items.map(i => i[0]);
    const others = Object.keys(ITEMS).filter(k => !inKit.includes(k));
    const btn = (key, ic, name, extra) => `<button class="pick ${photoPick === key ? 'on' : ''} ${extra ? 'x' : ''}" data-pick="${key}">${ic}<span>${esc(name)}</span></button>`;
    let html = `<img class="preview" src="${photoUrl}" alt="">
      <h3>${t('whatIsIt')}</h3><p class="small">${t('autoNote')}</p>
      <p class="small">${t('chooseKit')}: <b>${esc(L(prof.name))}</b> · <a href="#check">${t('navCheck')}</a></p>
      <h4>${t('usefulItems')}</h4><div class="picks">${inKit.concat(others).map(k => btn(k, icon(ITEMS[k].icon, 36), L(ITEMS[k].name))).join('')}</div>
      <h4>${t('extraItems')}</h4><div class="picks">${EXTRAS.map(x => btn('x:' + x.key, icon('x', 36), L(x.name), true)).join('')}</div>
      <button class="btn ghost" data-pick="unknown">${t('dontKnow')}</button>
      <div id="verdict"></div>`;
    st.innerHTML = html;
    renderVerdict();
  }
  function renderVerdict() {
    const v = $('#verdict');
    if (!v || !photoPick) return;
    const kitName = L(PROFILES[S.profile].name);
    if (photoPick === 'unknown') {
      v.innerHTML = `<div class="dialog">${t('dontKnowText')}</div><a class="btn" href="${CONFIG.contactUrl}" target="_blank" rel="noopener">${t('writeDm')} ${esc(CONFIG.contactName)}</a>`;
    } else if (photoPick.startsWith('x:')) {
      const x = EXTRAS.find(e => 'x:' + e.key === photoPick);
      v.innerHTML = `<div class="verdict bad">${t('verdictExtra')}</div><div class="dialog">${esc(L(x.why))}</div><button class="btn ghost" id="nextPhoto">${t('another')}</button>`;
    } else {
      const it = ITEMS[photoPick];
      const row = PROFILES[S.profile].items.find(i => i[0] === photoPick);
      v.innerHTML = `<div class="verdict ${row ? 'ok' : 'info'}">${row ? t('verdictNeed') : 'ℹ'}</div>
        <div class="dialog">${row ? t('verdictNeedText', { kit: esc(kitName) }) : t('verdictNotInKit', { kit: esc(kitName) })} ${esc(L(it.why))}</div>
        ${it.fake ? `<p class="fake"><a href="#fakes">${t('fakeWarn')}</a></p>` : ''}
        ${it.expires ? `<label>${t('expiry')}</label>${dateSelects('pd', {})}${hintBlock(it)}` : ''}
        <button class="btn big" id="addPhoto">${t('addToCheck')}</button><p id="addedMsg" class="small"></p>
        <button class="btn ghost" id="nextPhoto">${t('another')}</button>`;
      $('#addPhoto').addEventListener('click', () => {
        const k = kit(), r = k.items[photoPick] = k.items[photoPick] || {};
        r.n = (r.n || 0) + 1;
        const m = $('[data-pd="m"]'), y = $('[data-pd="y"]');
        if (m && y && m.value && y.value) {
          const nm = +m.value, ny = +y.value;
          if (!r.y || ny < r.y || (ny === r.y && nm < r.m)) { r.m = nm; r.y = ny; }
        }
        save();
        let msg = t('added', { n: r.n });
        if (m && y && m.value && y.value) {
          const st = expStatus({ m: +m.value, y: +y.value });
          if (st === 'expired') msg += ' ✖ ' + t('expired') + ': ' + t('replace').toLowerCase() + '!';
          else if (st === 'soon') msg += ' ⚠ ' + t('expSoon');
        }
        $('#addedMsg').textContent = msg;
      });
    }
    const nx = $('#nextPhoto');
    if (nx) nx.addEventListener('click', () => { clearPhoto(); $('#camIn').click(); });
    v.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function clearPhoto() { if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = null; photoPick = null; photoStage(); }
  function bindPhoto() {
    ['camIn', 'galIn'].forEach(id => $('#' + id).addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = URL.createObjectURL(f); photoPick = null;
      e.target.value = '';
      photoStage();
    }));
    $('#photoStage').addEventListener('click', e => {
      const b = e.target.closest('[data-pick]');
      if (!b) return;
      photoPick = b.dataset.pick;
      $$('.pick').forEach(p => p.classList.toggle('on', p.dataset.pick === photoPick));
      renderVerdict();
    });
    photoStage();
  }

  /* ---------- текстові сторінки ---------- */
  views.pills = () => `<h2>${t('pillsTitle')}</h2>${L(PAGES.pills)}`;
  views.fakes = () => `<h2>${t('fakesTitle')}</h2>${L(PAGES.fakes)}`;
  views.privacy = () => `<h2>${t('privacyTitle')}</h2>${L(PAGES.privacy)}<button class="btn danger" id="wipe">${t('deleteAll')}</button><p id="wiped" class="small"></p>`;
  views.gear = () => window.GEAR.view();

  /* ---------- маршрутизація ---------- */
  const NAV = [['home', 'navHome', '⌂'], ['check', 'navCheck', '✚'], ['photo', 'navPhoto', '📷'], ['gear', 'navGear', '🦺'], ['pills', 'navPills', '💊'], ['fakes', 'navFakes', '⚠'], ['privacy', 'navPrivacy', '🔒']];
  function route() {
    const [name, arg] = (location.hash.slice(1) || 'home').split('/');
    const v = views[name] ? name : 'home';
    document.documentElement.lang = S.lang;
    document.title = t('appName') + ' · ' + t('tagline');
    $('#brand').textContent = t('appName');
    $('#tagline').textContent = t('tagline');
    $('#langBtn').textContent = S.lang === 'uk' ? 'EN' : 'UA';
    $('#nav').innerHTML = NAV.map(([k, s, ic]) => `<a href="#${k}" class="${k === v ? 'on' : ''}"><i>${ic}</i><span>${t(s)}</span></a>`).join('');
    $('#view').innerHTML = views[v](arg);
    $('#footer').innerHTML = esc(t('disclaimer')) + ' · v' + CONFIG.version +
      (CONFIG.donateUrl ? `<br><a class="donate" href="${CONFIG.donateUrl}" target="_blank" rel="noopener" title="${esc(t('supportText'))}">${t('support')}</a>` : '');
    if (v === 'check') bindCheck();
    if (v === 'photo') bindPhoto();
    if (v === 'gear') window.GEAR.bind();
    if (v === 'privacy') $('#wipe').addEventListener('click', () => {
      localStorage.removeItem(KEY);
      S.kits = {}; S.gear = null; S.profile = 'ifak';
      if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k)));
      $('#wiped').textContent = t('deleted');
    });
    if (!arg) window.scrollTo(0, 0);
  }
  window.APP.route = route;

  document.addEventListener('DOMContentLoaded', () => {
    $('#langBtn').addEventListener('click', () => { S.lang = S.lang === 'uk' ? 'en' : 'uk'; save(); route(); });
    window.addEventListener('hashchange', route);
    route();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').then(reg => {
        if (!navigator.serviceWorker.controller) {
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            const n = $('#toast'); n.textContent = t('offlineReady'); n.classList.add('show');
            setTimeout(() => n.classList.remove('show'), 3500);
          });
        }
      }).catch(() => {});
    }
  });
})();
