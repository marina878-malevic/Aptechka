/* Конструктор спорядження у 3D (CSS 3D, без бібліотек, працює офлайн). */
(function () {
  const { S, save, t, L, esc, $, $$ } = window.APP;
  const W = 220, D = 130, BELT_H = 60;

  const PRESETS = {
    assault: { carrier: 'pc_cumm', belt: true, slots: { F1: 'mag3', F2: 'tq_open', F3: 'mag3', F4: 'grenade', F5: 'admin', F6: 'grenade', L1: 'tq_open', R1: 'tq_open', B1: 'hydra', P3: 'dump', P4: 'tq_open', P6: 'ifak_rip' } },
    vehicle: { carrier: 'pc_cumm', belt: false, slots: { F1: 'tq_open', F2: 'ifak_vert', F3: 'tq_open', F4: 'mag3', F5: 'radio', F6: 'mag3', L1: 'tq_open', R1: 'tq_open' } },
    support: { carrier: 'pc_cumm', belt: true, slots: { F2: 'tq_double', F4: 'mag1', F5: 'admin', F6: 'radio', P1: 'tq_open', P6: 'ifak_rip' } },
    medic:   { carrier: 'vest', belt: true, slots: { F1: 'tq_double', F2: 'ifak_vert', F3: 'tq_double', F5: 'shears', L1: 'tq_open', R1: 'tq_open', B1: 'ifak_vert', P6: 'ifak_rip' } },
    civil:   { carrier: 'none', belt: true, slots: { P1: 'tq_open', P2: 'tq_open', P6: 'ifak_rip' } }
  };

  function G() {
    if (!S.gear) S.gear = { carrier: 'pc_cumm', camo: 'mm14', role: 'assault', belt: true, slots: {}, ry: -25 };
    return S.gear;
  }

  /* піксельний камуфляж, генерується на пристрої */
  const camoCache = {};
  function camoUrl(key, dark) {
    const ck = key + (dark ? 'd' : '');
    if (camoCache[ck]) return camoCache[ck];
    const cols = CAMO[key].colors;
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const g = c.getContext('2d');
    let seed = key.length * 97 + (dark ? 7 : 0);
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    g.fillStyle = cols[0]; g.fillRect(0, 0, 32, 32);
    for (let i = 1; i < cols.length; i++) {
      g.fillStyle = cols[i];
      for (let b = 0; b < 9; b++) {
        let x = Math.floor(rnd() * 32), y = Math.floor(rnd() * 32);
        for (let s = 0; s < 7; s++) {
          g.fillRect(x % 32, y % 32, 2, 2);
          x += Math.floor(rnd() * 3) - 1 + 1; y += Math.floor(rnd() * 3) - 1;
          if (y < 0) y += 32;
        }
      }
    }
    if (dark) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, 32, 32); }
    return (camoCache[ck] = c.toDataURL());
  }

  function slotsAvailable(g) {
    const c = CARRIERS[g.carrier];
    const s = c.slots.slice();
    if (g.belt) s.push('P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7');
    return s;
  }

  /* розмір підсумку всередині слота */
  function pouchDims(key, slot) {
    const p = POUCHES[key];
    let w = slot.w - 6, h = slot.h - 6, d = 26;
    if (p.tq === 1) { w = Math.min(28, w); d = 20; }
    if (p.tq === 2) { w = Math.min(52, w); d = 20; }
    if (key === 'mag1') { w = Math.min(26, w); d = 26; }
    if (p.ifak) d = p.mini ? 22 : 36;
    if (key === 'admin') d = 10;
    if (key === 'hydra') d = 30;
    if (key === 'dump') d = 16;
    return { w, h, d };
  }

  function box(w, h, d, faceStyle, frontHtml, cls) {
    // коробка: передня грань на z=d, задня притиснута до основи
    const f = (tr, ww, hh, extra, html) => `<div class="bf ${extra || ''}" style="width:${ww}px;height:${hh}px;transform:${tr};${faceStyle}">${html || ''}</div>`;
    return `<div class="box ${cls || ''}" style="width:${w}px;height:${h}px">
      ${f(`translateZ(${d}px)`, w, h, 'front', frontHtml)}
      ${f('rotateX(90deg)', w, d, 'top')}
      ${f(`translateY(${h}px) rotateX(90deg)`, w, d, 'bottom')}
      ${f('rotateY(-90deg)', d, h, 'side l')}
      ${f(`translateX(${w}px) rotateY(-90deg)`, d, h, 'side r')}
    </div>`;
  }

  function pouchHtml(key, slot, g) {
    const p = POUCHES[key];
    const { w, h, d } = pouchDims(key, slot);
    const bg = p.color ? `background:${p.color}` : `background:url(${camoUrl(g.camo, true)}) 0 0/48px 48px`;
    let front = `<span class="plabel">${p.label}</span>`;
    if (p.tq) front = `<span class="tqv">${'<i></i>'.repeat(p.tq)}</span>`;
    if (p.ifak) front = `<span class="ifak-x">✚</span>${key === 'ifak_rip' ? '<span class="pull"></span>' : ''}`;
    return `<div class="pouch-wrap" style="left:${(slot.w - w) / 2}px;top:${(slot.h - h) / 2}px">${box(w, h, d, bg, front, 'pouch ' + key)}</div>`;
  }

  function faceSlots(face, g) {
    const avail = slotsAvailable(g);
    return avail.filter(id => SLOTS[id].face === face).map(id => {
      const s = SLOTS[id], k = g.slots[id];
      return `<div class="slot ${k ? 'filled' : ''}" data-slot="${id}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px">${k ? pouchHtml(k, s, g) : '<span>+</span>'}</div>`;
    }).join('');
  }

  function rigHtml() {
    const g = G();
    const c = CARRIERS[g.carrier];
    const none = g.carrier === 'none';
    const H = none ? 220 : c.h;
    const tex = none ? 'background:#566173' : `background-image:url(${camoUrl(g.camo)});background-size:64px 64px`;
    const molle = c.sides === 'strap' || none ? '' : 'molle';
    const side = c.sides === 'strap' ? 'strap' : '';
    const face = (cls, w, h, tr, inner) => `<div class="face ${cls}" style="width:${w}px;height:${h}px;transform:${tr};${tex}">${inner}</div>`;
    let html = `<div class="torso" style="width:${W}px;height:${H}px">`;
    html += face('front ' + (none ? '' : 'molle'), W, H, `translateZ(${D / 2}px)`, (c.collar ? '<b class="collar"></b>' : '') + (c.groin ? '<b class="groin"></b>' : '') + faceSlots('front', g));
    html += face('back ' + (none ? '' : 'molle'), W, H, `rotateY(180deg) translateZ(${D / 2}px)`, faceSlots('back', g));
    // ліва сторона того, хто носить = праворуч від глядача, коли дивимось у перед
    html += face(`left ${molle} ${side}`, D, H, `translateX(${(W - D) / 2}px) rotateY(90deg) translateZ(${W / 2}px)`, faceSlots('left', g));
    html += face(`right ${molle} ${side}`, D, H, `translateX(${(W - D) / 2}px) rotateY(-90deg) translateZ(${W / 2}px)`, faceSlots('right', g));
    html += face('top', W, D, `translateY(${(D / -2)}px) rotateX(90deg)`, '<b class="neck"></b>');
    html += face('bottom', W, D, `translateY(${H - D / 2}px) rotateX(-90deg)`, '');
    html += `</div>`;
    // голова в шоломі
    html += `<div class="head" style="transform:translateX(${(W - 70) / 2}px) translateY(-92px)">
      <div class="hf hfront"></div><div class="hf hback"></div><div class="hf hleft"></div><div class="hf hright"></div><div class="hf htop"></div></div>`;
    if (g.belt) {
      const BW = W + 14, BD = D + 14;
      const btex = `background-image:url(${camoUrl(g.camo, true)});background-size:64px 64px`;
      const bf = (cls, w, tr, inner) => `<div class="face belt ${cls}" style="width:${w}px;height:${BELT_H}px;transform:${tr};${btex}">${inner}</div>`;
      html += `<div class="beltbox" style="width:${BW}px;height:${BELT_H}px;transform:translate(-7px, ${H + 6}px)">`;
      html += bf('molle', BW, `translateZ(${BD / 2}px)`, '<b class="buckle"></b>' + faceSlots('beltFront', g));
      html += bf('molle', BW, `rotateY(180deg) translateZ(${BD / 2}px)`, faceSlots('beltBack', g));
      html += bf('molle', BD, `translateX(${(BW - BD) / 2}px) rotateY(90deg) translateZ(${BW / 2}px)`, faceSlots('beltLeft', g));
      html += bf('molle', BD, `translateX(${(BW - BD) / 2}px) rotateY(-90deg) translateZ(${BW / 2}px)`, faceSlots('beltRight', g));
      html += `</div>`;
    }
    return html;
  }

  /* ---------- аналіз ---------- */
  function analyse() {
    const g = G();
    const out = [];
    const used = slotsAvailable(g).filter(id => g.slots[id]).map(id => ({ id, s: SLOTS[id], p: POUCHES[g.slots[id]], key: g.slots[id] }));
    const tqs = used.filter(u => u.p.tq);
    const tqN = tqs.reduce((a, u) => a + u.p.tq, 0);
    out.push(['info', `${t('tqOnGear')}: <b>${tqN}</b>`]);
    if (tqN === 0) out.push(['bad', t('g_noTq')]);
    else if (tqN === 1) out.push(['bad', t('g_oneTq')]);
    else if (tqN < 4) out.push(['warn', t('g_twoTq')]);
    else out.push(['ok', t('g_fourTq')]);
    if (tqN > 0) {
      if (tqs.some(u => u.s.reach === 'both')) out.push(['ok', t('g_bothOk')]);
      else out.push(['bad', t('g_noBoth')]);
      if (tqs.every(u => !u.p.open)) out.push(['warn', t('g_closed')]);
    }
    const ifaks = used.filter(u => u.p.ifak);
    if (!ifaks.length) out.push(['bad', t('g_noIfak')]);
    else {
      if (ifaks.every(u => u.s.reach === 'buddy')) out.push(['warn', t('g_ifakBack')]);
      else if (ifaks.some(u => u.s.reach === 'rear')) out.push(['ok', t('g_ifakRear')]);
      else out.push(['ok', t('g_ifakOk')]);
      if (ifaks.length > 1) out.push(['info', t('g_split')]);
    }
    if (g.role === 'vehicle' && used.some(u => ['B3', 'B4', 'P5', 'P6', 'P7'].includes(u.id) && u.key !== 'admin')) out.push(['warn', t('g_vehicleBack')]);
    if ((g.carrier === 'rig' || g.carrier === 'none') && g.role !== 'civil') out.push(['warn', t('g_noArmour')]);
    out.push(['info', t('g_standard')]);
    return out;
  }

  function renderAnalysis() {
    const g = G();
    const a = analyse();
    const tips = L(ROLES[g.role].tips);
    $('#gearAnalysis').innerHTML = `<ul class="checks">${a.map(([c, m]) => `<li class="${c}">${m}</li>`).join('')}</ul>
      <h4>${t('roleTips')}: ${esc(L(ROLES[g.role].name))}</h4><ul>${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }

  function renderRig() {
    const g = G();
    $('#rig').innerHTML = rigHtml();
    applyRot();
    renderAnalysis();
    save();
  }
  function applyRot() {
    const g = G();
    const c = CARRIERS[g.carrier];
    const H = g.carrier === 'none' ? 220 : c.h;
    const r = $('#rig');
    if (r) r.style.transform = `translateY(${-(H + (g.belt ? BELT_H : 0)) / 2 - 10}px) scale(${window.innerWidth < 600 ? 0.78 : 1}) rotateX(-14deg) rotateY(${g.ry}deg)`;
  }

  /* ---------- вигляд ---------- */
  function view() {
    const g = G();
    const opt = (obj, cur) => Object.keys(obj).map(k => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(L(obj[k].name))}</option>`).join('');
    return `
      <h2>${t('gearTitle')}</h2>
      <p class="small">${t('gearIntro')}</p>
      <div class="gear-ctrl">
        <label>${t('carrier')}<select id="gCarrier">${opt(CARRIERS, g.carrier)}</select></label>
        <label>${t('role')}<select id="gRole">${opt(ROLES, g.role)}</select></label>
        <label>${t('camo')}<select id="gCamo">${opt(CAMO, g.camo)}</select></label>
        <label class="chk"><input type="checkbox" id="gBelt" ${g.belt ? 'checked' : ''}> ${t('belt')}</label>
      </div>
      <p class="small" id="carrierDesc">${esc(L(CARRIERS[g.carrier].desc))}</p>
      <div class="stage" id="stage"><div class="rig" id="rig"></div><div class="shadow"></div></div>
      <div class="rot">
        <button data-ry="-25">${t('front')}</button><button data-ry="-100">${t('left')}</button>
        <button data-ry="80">${t('right')}</button><button data-ry="160">${t('back')}</button>
      </div>
      <p class="small center">${t('dragRotate')}</p>
      <div class="row2"><button class="btn" id="gPreset">${t('example')}</button><button class="btn ghost" id="gClear">${t('clearGear')}</button></div>
      <h3>${t('analysis')}</h3>
      <div id="gearAnalysis"></div>
      <div class="sheet" id="sheet" hidden></div>`;
  }

  function openSheet(slotId) {
    const g = G();
    const sh = $('#sheet');
    const isBack = SLOTS[slotId].face === 'back';
    const list = Object.keys(POUCHES).filter(k => !POUCHES[k].backOnly || isBack);
    sh.innerHTML = `<div class="sheet-in"><h4>${t('choosePouch')}</h4>
      <div class="pouch-list">${list.map(k => `<button data-pouch="${k}" class="${g.slots[slotId] === k ? 'on' : ''}"><i style="background:${POUCHES[k].color || 'url(' + camoUrl(g.camo, true) + ') 0 0/32px'}">${POUCHES[k].tq ? 'TQ' : POUCHES[k].ifak ? '✚' : POUCHES[k].label}</i>${esc(L(POUCHES[k].name))}</button>`).join('')}</div>
      <div class="row2">${g.slots[slotId] ? `<button class="btn danger" data-pouch="">${t('empty')}</button>` : ''}<button class="btn ghost" data-close>${t('cancel')}</button></div></div>`;
    sh.hidden = false;
    sh.onclick = e => {
      if (e.target === sh || e.target.closest('[data-close]')) { sh.hidden = true; return; }
      const b = e.target.closest('[data-pouch]');
      if (!b) return;
      if (b.dataset.pouch) g.slots[slotId] = b.dataset.pouch; else delete g.slots[slotId];
      sh.hidden = true;
      renderRig();
    };
  }

  function bind() {
    const g = G();
    $('#gCarrier').addEventListener('change', e => { g.carrier = e.target.value; if (g.carrier === 'none') g.belt = true; $('#gBelt').checked = g.belt; $('#carrierDesc').textContent = L(CARRIERS[g.carrier].desc); renderRig(); });
    $('#gRole').addEventListener('change', e => { g.role = e.target.value; renderAnalysis(); save(); });
    $('#gCamo').addEventListener('change', e => { g.camo = e.target.value; renderRig(); });
    $('#gBelt').addEventListener('change', e => { g.belt = e.target.checked; renderRig(); });
    $('#gPreset').addEventListener('click', () => {
      const p = PRESETS[g.role];
      g.carrier = p.carrier; g.belt = p.belt; g.slots = Object.assign({}, p.slots);
      $('#gCarrier').value = g.carrier; $('#gBelt').checked = g.belt; $('#carrierDesc').textContent = L(CARRIERS[g.carrier].desc);
      renderRig();
    });
    $('#gClear').addEventListener('click', () => { g.slots = {}; renderRig(); });
    $$('.rot button').forEach(b => b.addEventListener('click', () => { g.ry = +b.dataset.ry; applyRot(); save(); }));

    // обертання пальцем / мишею
    const stage = $('#stage');
    let sx = null, start = 0, moved = false;
    stage.addEventListener('pointerdown', e => { sx = e.clientX; start = g.ry; moved = false; });
    window.addEventListener('pointermove', e => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) { g.ry = start + dx * 0.6; applyRot(); }
    });
    window.addEventListener('pointerup', () => { if (sx !== null && moved) save(); sx = null; });
    stage.addEventListener('click', e => {
      if (moved) { moved = false; return; }
      const s = e.target.closest('[data-slot]');
      if (s) openSheet(s.dataset.slot);
    });
    renderRig();
  }

  window.GEAR = { view, bind };
})();
