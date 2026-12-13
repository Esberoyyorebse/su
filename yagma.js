// ==UserScript==
// @name         By Esberoy | Yağma Listesi
// @match        https://targunonline.com/*
// @match        https://*.targunonline.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(function () {
  'use strict';
  var VER = 16;
  if (window.__esbYagma && window.__esbYagma.v === VER) { window.__esbYagma.toggle(); return; }
  // eski sürüm sayfada kaldıysa temizle
  [].slice.call(document.querySelectorAll('body > div')).forEach(function (d) { if (d.shadowRoot && d.shadowRoot.getElementById('ico')) d.remove(); });
  window.__esbYagma = null;

  var KEY = 'esb_yagma_v1';
  var S = { items: [], groups: [], cur: null, last: null, pos: null, ppos: null, big: false, open: false, q: '' };
  try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); for (var k in o) S[k] = o[k]; } } catch (e) {}
  S.q = '';
  function uid() { return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  if (!S.groups || !S.groups.length) {
    S.groups = [];
    if (S.items.length) { var g0 = { id: uid(), name: 'Genel', last: S.last || null }; S.groups.push(g0); S.cur = g0.id; S.items.forEach(function (i) { if (!i.gid) i.gid = g0.id; }); }
  }
  if (!S.groups.some(function (g) { return g.id === S.cur; })) S.cur = S.groups.length ? S.groups[0].id : null;
  function curG() { for (var i = 0; i < S.groups.length; i++) if (S.groups[i].id === S.cur) return S.groups[i]; return null; }
  function gItems() { return S.items.filter(function (i) { return i.gid === S.cur; }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ items: S.items, groups: S.groups, cur: S.cur, pos: S.pos, ppos: S.ppos, big: S.big, open: S.open })); } catch (e) {} }

  var host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;';
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: 'open' });

  root.innerHTML = '<style>' +
    '*{box-sizing:border-box;font-family:Georgia,serif}' +
    '.ico{position:fixed;height:54px;border-radius:14px;background:#1c1409;border:2px solid #c9a24a;color:#e8c872;display:flex;align-items:center;gap:4px;padding:4px;user-select:none;-webkit-user-select:none;box-shadow:0 3px 10px #000a}' +
    '.ib{flex:0 0 auto;height:44px;min-width:46px;border-radius:9px;border:1px solid #6b5a2e;background:#3a3020;color:#f1d98a;font-size:12px;line-height:1.15;padding:0 6px}' +
    '.ib.sm2{min-width:34px;font-size:17px}' +
    '.imid{flex:0 0 120px;width:120px;overflow:hidden;text-align:center;touch-action:none;cursor:pointer;line-height:1.25}' +
    '.imid b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.imid span{display:block;font-size:11px;color:#c9b27a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.itoast{position:absolute;left:0;right:0;top:-36px;background:#111;border:1px solid #c9a24a;color:#fff;border-radius:8px;font-size:12px;padding:5px 8px;display:none;text-align:center}' +
    '.row.done .nm{opacity:.5}.row.done .no_{color:#6fd16f}.ft .btn{font-size:13px;padding:0 6px}' +
    '.cx{position:absolute;top:-9px;right:-9px;width:22px;height:22px;border-radius:50%;background:#a02020;border:1px solid #e0b040;color:#fff;font-size:14px;line-height:19px;text-align:center}' +
    '.ico small{font-size:10px;margin-top:2px;color:#e8c872}' +
    '.pan{position:fixed;left:50%;bottom:6px;transform:translateX(-50%);width:min(98vw,560px);height:55vh;background:#201b14;border:2px solid #4a3d22;border-radius:12px;color:#eee;display:none;flex-direction:column;box-shadow:0 6px 24px #000c;overflow:hidden}' +
    '.pan.big{height:88vh}.pan.show{display:flex}' +
    '.hd{touch-action:none;cursor:move;display:flex;align-items:center;gap:6px;padding:8px 8px;background:#2a2318;border-bottom:1px solid #4a3d22}' +
    '.tt{flex:1;font-size:14px;font-weight:bold;color:#e8c872;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.hb{width:36px;height:34px;border-radius:8px;border:1px solid #6b5a2e;background:#3a3020;color:#fff;font-size:17px}' +
    '.hb.x{background:#a02020;border-color:#e0b040}' +
    '.tb{display:flex;gap:6px;padding:8px}' +
    '.tb input{flex:1;min-width:0;height:38px;border-radius:8px;border:0;padding:0 10px;font-size:15px}' +
    '.btn{height:38px;padding:0 12px;border-radius:8px;border:1px solid #6b5a2e;background:#3a3020;color:#f1d98a;font-size:14px}' +
    '.form{display:none;gap:6px;padding:0 8px 8px;flex-wrap:wrap}.form.show{display:flex}' +
    '.tb .btn{padding:0 8px;font-size:13px}.form textarea{flex:1 1 100%;min-width:0;height:120px;border-radius:8px;border:0;padding:8px 10px;font-size:14px}.form select{flex:1 1 120px;min-width:0;height:38px;border-radius:8px;border:0;padding:0 8px;font-size:15px}.form input{flex:1 1 120px;min-width:0;height:38px;border-radius:8px;border:0;padding:0 10px;font-size:15px}' +
    '.form .ok{background:#2f6b2f;color:#fff}.form .no{background:#5a2222;color:#fff}' +
    '.lst{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 8px;border-top:1px solid #3a3020}' +
    '.row{display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid #3a3326}' +
    '.no_{width:24px;text-align:center;color:#c9a24a;font-weight:bold;font-size:15px}' +
    '.inf{flex:1;min-width:0}.nm{font-size:16px;font-weight:bold;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.co{font-size:12px;color:#aaa}.last{display:inline-block;background:#d8b45a;color:#2a2000;font-size:10px;border-radius:5px;padding:1px 5px;margin-left:5px;font-weight:bold}' +
    '.git{width:68px;height:44px;border-radius:9px;border:2px solid #e0b040;background:#6b4a10;color:#ffe08a;font-size:17px;font-weight:bold}' +
    '.sm{width:34px;height:36px;border-radius:8px;border:1px solid #4a4030;background:#16120c;color:#ddd;font-size:15px}' +
    '.mv{display:flex;flex-direction:column;gap:2px}.mv .sm{height:21px;width:28px;font-size:10px;padding:0}' +
    '.ft{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-top:1px solid #4a3d22;background:#2a2318}.ft .btn{flex:1 1 40%}' +
    '.info{padding:0 10px 6px;font-size:12px;color:#c9b27a}.grp{display:flex;gap:6px;padding:0 8px 8px;align-items:center}.chips{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch}.chip{flex:0 0 auto;height:34px;padding:0 12px;border-radius:17px;border:1px solid #6b5a2e;background:#2a2318;color:#f1d98a;font-size:13px;white-space:nowrap}.chip.on{background:#6b4a10;border-color:#e0b040;color:#ffe08a;font-weight:bold}.grp .sm{flex:0 0 auto}' +
    '.empty{padding:20px;text-align:center;color:#999}' +
    '.ov{position:absolute;inset:0;background:#000a;display:none;align-items:center;justify-content:center;padding:20px}.ov.show{display:flex}' +
    '.bx{background:#2a2318;border:2px solid #c9a24a;border-radius:12px;padding:16px;text-align:center;font-size:16px;max-width:300px}' +
    '.bx .btn{margin:12px 6px 0;min-width:80px}' +
    '.toast{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);background:#111;color:#fff;border:1px solid #c9a24a;padding:8px 14px;border-radius:8px;font-size:14px;display:none}' +
    '</style>' +
    '<div class="ico" id="ico"><button class="ib" id="iPrev">◀<br>Geri</button><div class="imid" id="imid" title="Dokun: aynı köye tekrar git. Sürükle: taşı"><b id="iCnt">⚔</b><span id="iNm"></span></div><button class="ib" id="iNext">İleri<br>▶</button><button class="ib sm2" id="iList">☰</button><span class="cx" id="cx">×</span><div class="itoast" id="itoast"></div></div>' +
    '<div class="pan" id="pan">' +
    ' <div class="hd"><div class="tt">By Esberoy | Yağma Listesi <span style="opacity:.45;font-size:10px">v16</span></div>' +
    '  <button class="hb" id="bBig" title="Büyüt/Küçült">⤢</button><button class="hb" id="bMin" title="İkona küçült">–</button><button class="hb x" id="bX" title="Kapat">✕</button></div>' +
    ' <div class="tb"><input id="q" placeholder="Listede ara..."><button class="btn" id="bAdd">+ Ekle</button><button class="btn" id="bSort">Sırala</button><button class="btn" id="bBulk">Toplu</button></div>' +
    ' <div class="grp"><div class="chips" id="chips"></div><button class="sm" id="gEd" title="Grubu düzenle">✎</button><button class="sm" id="gDel" title="Grubu sil">🗑</button><button class="btn" id="gAdd">+ Grup</button></div>' +
    ' <div class="form" id="gform"><input id="gN" placeholder="Grup adı (örn. Ezik)"><button class="btn ok" id="gOk">Kaydet</button><button class="btn no" id="gNo">İptal</button></div>' +
    ' <div class="form" id="sform"><input id="sC" placeholder="Konum X,Y  (25155,5175)"><button class="btn ok" id="sOk">Bu grup</button><button class="btn ok" id="sAll">Hepsi</button><button class="btn no" id="sNo">İptal</button></div>' +
    ' <div class="form" id="tform"><textarea id="tTx" placeholder="Her satıra bir köy:&#10;Musto58 24345,5805&#10;merkez 25155,5175"></textarea><button class="btn ok" id="tOk">Ekle</button><button class="btn no" id="tNo">İptal</button></div>' +
    ' <div class="form" id="form"><input id="fN" placeholder="İsim"><input id="fC" placeholder="X,Y  (25155,5175)" inputmode="text"><select id="fG" title="Grup"></select><button class="btn" id="fCp" title="Seçili gruba kopyasını ekle">Kopyala</button>' +
    '  <button class="btn ok" id="fOk">Kaydet</button><button class="btn no" id="fNo">İptal</button></div>' +
    ' <div class="info" id="info"></div>' +
    ' <div class="lst" id="lst"></div>' +
    ' <div class="ft"><button class="btn" id="bRst">Turu sıfırla</button><button class="btn" id="bClr">Tümünü temizle</button><button class="btn" id="bCpyG">Grubu kopyala</button><button class="btn" id="bCpy">Tümünü kopyala</button></div>' +
    ' <div class="ov" id="ov"><div class="bx"><div id="ovT"></div><button class="btn" id="ovY">Evet</button><button class="btn" id="ovN">Hayır</button></div></div>' +
    ' <div class="toast" id="toast"></div>' +
    '</div>';

  function $(id) { return root.getElementById(id); }
  var ico = $('ico'), pan = $('pan'), lst = $('lst'), form = $('form'), editId = null;

  // ---- ikon konumu + sürükleme
  function place() {
    var w = ico.offsetWidth || 240, p = S.pos || { x: Math.max(0, window.innerWidth - 260), y: 180 };
    p.x = Math.max(0, Math.min(window.innerWidth - w, p.x));
    p.y = Math.max(0, Math.min(window.innerHeight - 56, p.y));
    S.pos = p; ico.style.left = p.x + 'px'; ico.style.top = p.y + 'px';
  }
  var imid = $('imid'), drag = null;
  imid.addEventListener('pointerdown', function (e) {
    drag = { sx: e.clientX, sy: e.clientY, ox: S.pos.x, oy: S.pos.y, moved: false };
    imid.setPointerCapture(e.pointerId);
  });
  imid.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 8) drag.moved = true;
    if (drag.moved) { S.pos = { x: drag.ox + dx, y: drag.oy + dy }; place(); }
  });
  imid.addEventListener('pointerup', function () {
    if (!drag) return;
    var m = drag.moved; drag = null; save();
    if (!m) repeat();
  });

  // ---- köy gezme: ileri / geri / tekrar (aktif grup içinde)
  function curIdx(L) { var g = curG(); if (!g) return -1; for (var i = 0; i < L.length; i++) if (L[i].id === g.last) return i; return -1; }
  function updateIco() {
    var g = curG();
    if (!g) { $('iCnt').textContent = '⚔ –'; $('iNm').textContent = 'grup yok'; return; }
    var L = gItems(), c = curIdx(L), rem = L.filter(function (i) { return !i.done; }).length;
    $('iCnt').textContent = g.name + ' ' + (c >= 0 ? (c + 1) : '–') + '/' + L.length;
    $('iNm').textContent = (c >= 0 ? L[c].name + ' · ' : '') + 'kalan ' + rem;
  }
  function go(it) {
    var g = curG(), was = it.done; g.last = it.id; it.done = true;
    if (!was && gItems().every(function (i) { return i.done; })) g.tur = (g.tur || 0) + 1;
    save(); updateIco(); render();
    goTo(it.x, it.y, function (ok, why) { if (ok) { if (S.open) setOpen(false); } else toast('Olmadı: ' + why); });
  }
  function next() {
    var g = curG(); if (!g) { toast('Önce grup ekle'); return; }
    var L = gItems(), n = L.length; if (!n) { toast('Grup boş'); return; }
    var c = curIdx(L);
    for (var k = 1; k <= n; k++) { var it = L[(c + k + n) % n]; if (!it.done) { go(it); return; } }
    L.forEach(function (i) { i.done = false; });   // tur bitti: sessizce yeni tura başla
    go(L[(c + 1 + n) % n]);
  }
  function prev() {
    var g = curG(); if (!g) { toast('Önce grup ekle'); return; }
    var L = gItems(), n = L.length; if (!n) { toast('Grup boş'); return; }
    var c = curIdx(L); go(L[c <= 0 ? n - 1 : c - 1]);
  }
  function repeat() {
    var g = curG(); if (!g) return;
    var L = gItems(), c = curIdx(L); if (c < 0) { next(); return; } go(L[c]);
  }
  $('iNext').onclick = next; $('iPrev').onclick = prev; $('iList').onclick = function () { setOpen(true); };

  // ---- büyük pencereyi taşıma (başlık çubuğundan sürükle)
  function applyPanPos() {
    if (!S.ppos) { pan.style.left = ''; pan.style.top = ''; pan.style.bottom = ''; pan.style.transform = ''; return; }
    var w = pan.offsetWidth, h = pan.offsetHeight;
    S.ppos.x = Math.max(0, Math.min(window.innerWidth - w, S.ppos.x));
    S.ppos.y = Math.max(0, Math.min(window.innerHeight - h, S.ppos.y));
    pan.style.left = S.ppos.x + 'px'; pan.style.top = S.ppos.y + 'px'; pan.style.bottom = 'auto'; pan.style.transform = 'none';
  }
  var hd = pan.querySelector('.hd'), pdrag = null;
  hd.addEventListener('pointerdown', function (e) {
    var t = e.composedPath()[0];
    if (t && t.closest && t.closest('button')) return;
    var r = pan.getBoundingClientRect();
    if (!S.ppos) S.ppos = { x: r.left, y: r.top };
    pdrag = { sx: e.clientX, sy: e.clientY, ox: S.ppos.x, oy: S.ppos.y };
    hd.setPointerCapture(e.pointerId);
  });
  hd.addEventListener('pointermove', function (e) {
    if (!pdrag) return;
    S.ppos = { x: pdrag.ox + e.clientX - pdrag.sx, y: pdrag.oy + e.clientY - pdrag.sy };
    applyPanPos();
  });
  hd.addEventListener('pointerup', function () { if (pdrag) { pdrag = null; save(); } });

  var dupAsked = false;
  function checkDupes() {
    var seen = {}, del = [];
    S.items.forEach(function (i) { var k = i.gid + '|' + i.x + ',' + i.y; if (seen[k]) del.push({ it: i, keep: seen[k] }); else seen[k] = i; });
    if (!del.length) return;
    confirmBox('Aynı grupta aynı koordinatlı ' + del.length + ' tekrar eden köy var. Tekrarlar silinsin mi? (İlk kayıt kalır)', function () {
      del.forEach(function (d) {
        S.groups.forEach(function (g) { if (g.last === d.it.id) g.last = d.keep.id; });
        var n = S.items.indexOf(d.it); if (n >= 0) S.items.splice(n, 1);
      });
      save(); render(); toast(del.length + ' tekrar silindi');
    });
  }

  function setOpen(v) {
    S.open = v; pan.classList.toggle('show', v); ico.style.display = v ? 'none' : 'flex'; save();
    if (v) { applyPanPos(); render(); if (!dupAsked) { dupAsked = true; checkDupes(); } }
  }
  function toast(t) {
    var el = S.open ? $('toast') : $('itoast'); el.textContent = t; el.style.display = 'block';
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.style.display = 'none'; }, 2200);
  }
  function confirmBox(text, yes) {
    $('ovT').textContent = text; $('ov').classList.add('show');
    $('ovY').onclick = function () { $('ov').classList.remove('show'); yes(); };
    $('ovN').onclick = function () { $('ov').classList.remove('show'); };
  }

  // ---- koordinat
  function parseCoord(s) {
    var m = String(s).match(/(\d+)\D+(\d+)/);
    return m ? { x: +m[1], y: +m[2] } : null;
  }

  // ---- Git: oyunun "Arama" penceresini açar, Y ve X kutularını doldurur, oyunun Git butonuna basar
  function setVal(inp, v) {
    var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    d.set.call(inp, String(v));
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function vis(el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function ph(i) { return (i.placeholder || '').trim().toLowerCase(); }
  function findBoxes() {
    var inputs = [].slice.call(document.querySelectorAll('input')).filter(vis);
    var ix = inputs.filter(function (i) { return ph(i) === 'x'; })[0];
    var iy = inputs.filter(function (i) { return ph(i) === 'y'; })[0];
    return ix && iy ? { ix: ix, iy: iy } : null;
  }
  function press(el) {
    var r = el.getBoundingClientRect(), o = { bubbles: true, cancelable: true, view: window, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerType: 'touch', isPrimary: true };
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (t) {
      var E = t.indexOf('pointer') === 0 && window.PointerEvent ? PointerEvent : MouseEvent;
      el.dispatchEvent(new E(t, o));
    });
  }
  function textIs(e, txt) { return (e.textContent || '').trim().toLowerCase() === txt; }
  function findGitBtn(ix) {
    var n = ix;
    for (var k = 0; k < 8 && n; k++, n = n.parentElement) {
      var c = [].slice.call(n.querySelectorAll('button,a,[role=button],div,span')).filter(function (b) { return textIs(b, 'git') && vis(b); });
      if (c.length) return c[0];
    }
    return null;
  }
  function leaf(txt) {
    return [].slice.call(document.querySelectorAll('body *')).filter(function (e) {
      return !host.contains(e) && textIs(e, txt) && vis(e) && ![].slice.call(e.children).some(function (c) { return textIs(c, txt); });
    })[0];
  }
  function goTo(x, y, cb) {
    var tries = 0, menuClicked = false, aramaClicked = false, why = 'Arama bulunamadı';
    (function step() {
      var f = findBoxes();
      if (f) {
        setVal(f.iy, y); setVal(f.ix, x);
        var g = findGitBtn(f.ix);
        if (g) { setTimeout(function () { press(g); }, 200); cb(true); return; }
        why = 'Oyundaki Git butonu bulunamadı';
      } else if (!aramaClicked) {
        var a = leaf('arama');
        if (a) { press(a); aramaClicked = true; why = 'Y/X kutuları açılmadı'; }
        else if (!menuClicked) { var d = leaf('diğer'); if (d) { press(d); menuClicked = true; why = 'Arama menüde yok'; } }
      }
      if (++tries > 25) { cb(false, why); return; }
      setTimeout(step, 150);
    })();
  }

  // ---- liste
  function renderChips() {
    var ch = $('chips'); ch.innerHTML = '';
    S.groups.forEach(function (g) {
      var L = S.items.filter(function (i) { return i.gid === g.id; });
      var rem = L.filter(function (i) { return !i.done; }).length;
      var c = btn('chip' + (g.id === S.cur ? ' on' : ''), g.name + ' ' + rem + '/' + L.length, function () { S.cur = g.id; S.q = ''; $('q').value = ''; save(); render(); });
      ch.appendChild(c);
    });
    if (!S.groups.length) { var e = document.createElement('span'); e.className = 'co'; e.textContent = 'Grup yok. "+ Grup" ile ekle.'; ch.appendChild(e); }
  }
  function render() {
    updateIco(); renderChips();
    lst.innerHTML = '';
    var L = gItems(), q = S.q.toLowerCase(), shown = 0, g = curG();
    $('info').textContent = g ? g.name + '  ·  Tur: ' + (g.tur || 0) + '  ·  kalan ' + L.filter(function (i) { return !i.done; }).length + '/' + L.length : '';
    L.forEach(function (it, idx) {
      if (q && (it.name + ' ' + it.x + ',' + it.y).toLowerCase().indexOf(q) < 0) return;
      shown++;
      var r = document.createElement('div'); r.className = 'row' + (it.done ? ' done' : '');
      var n = document.createElement('div'); n.className = 'no_'; n.textContent = it.done ? '✓' : idx + 1; n.onclick = function () { it.done = !it.done; save(); render(); };
      var inf = document.createElement('div'); inf.className = 'inf';
      var nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = it.name;
      var co = document.createElement('div'); co.className = 'co'; co.textContent = it.x + ', ' + it.y;
      if (g && g.last === it.id) { var l = document.createElement('span'); l.className = 'last'; l.textContent = 'En son gidildi'; co.appendChild(l); }
      inf.appendChild(nm); inf.appendChild(co);
      var git = btn('git', 'GİT', function () { go(it); });
      var ed = btn('sm', '✎', function () { editId = it.id; $('fN').value = it.name; $('fC').value = it.x + ',' + it.y; fillFG(it.gid); sform.classList.remove('show'); tform.classList.remove('show'); gform.classList.remove('show'); form.classList.add('show'); });
      var de = btn('sm', '🗑', function () { confirmBox('"' + it.name + '" silinsin mi?', function () { S.items.splice(S.items.indexOf(it), 1); save(); render(); }); });
      var mv = document.createElement('div'); mv.className = 'mv';
      mv.appendChild(btn('sm', '▲', function () { move(L, idx, -1); }));
      mv.appendChild(btn('sm', '▼', function () { move(L, idx, 1); }));
      [n, inf, git, ed, de, mv].forEach(function (e) { r.appendChild(e); });
      lst.appendChild(r);
    });
    if (!shown) { var e = document.createElement('div'); e.className = 'empty'; e.textContent = !g ? 'Önce "+ Grup" ile bir grup ekle.' : (L.length ? 'Sonuç yok' : 'Bu grup boş. "+ Ekle" ile köy ekle.'); lst.appendChild(e); }
  }
  function btn(c, t, f) { var b = document.createElement('button'); b.className = c; b.textContent = t; b.onclick = f; return b; }
  function move(L, i, d) {
    var j = i + d; if (j < 0 || j >= L.length) return;
    var a = S.items.indexOf(L[i]), b = S.items.indexOf(L[j]);
    var t = S.items[a]; S.items[a] = S.items[b]; S.items[b] = t; save(); render();
  }

  // ---- olaylar
  var gform = $('gform'), sform = $('sform'), tform = $('tform'), editGid = null;
  function allNames(arr) { return arr.map(function (i) { return i.name; }).join('\n'); }
  function copyText(t) {
    if (!t) { toast('Liste boş'); return; }
    function done() { toast('Kopyalandı'); }
    function fb() { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Kopyalanamadı'); } a.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb();
  }
  function fillFG(gid) {
    var sel = $('fG'); sel.innerHTML = '';
    S.groups.forEach(function (g) { var o = document.createElement('option'); o.value = g.id; o.textContent = g.name; sel.appendChild(o); });
    sel.value = gid; sel.style.display = S.groups.length > 1 ? '' : 'none'; $('fCp').style.display = S.groups.length > 1 ? '' : 'none';
  }
  $('q').oninput = function () { S.q = this.value; render(); };
  $('bAdd').onclick = function () { editId = null; $('fN').value = ''; $('fC').value = ''; $('fG').style.display = 'none'; $('fCp').style.display = 'none'; sform.classList.remove('show'); tform.classList.remove('show'); gform.classList.remove('show'); form.classList.add('show'); $('fN').focus(); };
  $('fNo').onclick = function () { form.classList.remove('show'); editId = null; };
  $('fOk').onclick = function () {
    var name = $('fN').value.trim(), c = parseCoord($('fC').value);
    if (!name) { toast('İsim yaz'); return; }
    if (!c) { toast('Koordinat: X,Y  örn. 25155,5175'); return; }
    var editing = editId ? S.items.filter(function (i) { return i.id === editId; })[0] : null;
    var tgid = editing ? ($('fG').value || editing.gid) : S.cur;
    var same = S.items.filter(function (i) { return i.x === c.x && i.y === c.y && i.id !== editId; });
    var inGroup = same.filter(function (i) { return i.gid === tgid; })[0];
    if (inGroup) { toast('Bu konum listede mevcut: ' + inGroup.name); return; }
    function commit() {
      if (editing) {
        editing.name = name; editing.x = c.x; editing.y = c.y;
        if (tgid !== editing.gid) {
          var og = S.groups.filter(function (g) { return g.id === editing.gid; })[0], ng = S.groups.filter(function (g) { return g.id === tgid; })[0];
          if (og && og.last === editing.id) og.last = null;
          editing.gid = tgid; editing.done = false;
          S.items.splice(S.items.indexOf(editing), 1); S.items.push(editing);
          toast('Taşındı: ' + (ng ? ng.name : ''));
        }
      }
      else {
        if (!curG()) { var g = { id: uid(), name: 'Genel', last: null }; S.groups.push(g); S.cur = g.id; }
        S.items.push({ id: uid(), gid: S.cur, name: name, x: c.x, y: c.y });
      }
      editId = null; form.classList.remove('show'); save(); render();
    }
    var other = same[0];
    if (other) {
      var og = S.groups.filter(function (g) { return g.id === other.gid; })[0];
      confirmBox('Bu konum "' + (og ? og.name : 'başka bir grup') + '" grubunda da mevcut (' + other.name + '). Yine de bu gruba eklensin mi?', commit);
      return;
    }
    commit();
  };
  // konuma göre sırala (seçili grup, yakından uzağa)
  $('bSort').onclick = function () {
    if (!curG()) { toast('Önce grup ekle'); return; }
    form.classList.remove('show'); gform.classList.remove('show'); sform.classList.add('show'); $('sC').focus();
  };
  $('sNo').onclick = function () { sform.classList.remove('show'); tform.classList.remove('show'); };
  function sortGroups(gids, c) {
    gids.forEach(function (gid) {
      var L = S.items.filter(function (i) { return i.gid === gid; });
      var pos = L.map(function (i) { return S.items.indexOf(i); }).sort(function (a, b) { return a - b; });
      var sorted = L.map(function (i) { return { i: i, d: Math.hypot(i.x - c.x, i.y - c.y) }; }).sort(function (a, b) { return a.d - b.d; });
      sorted.forEach(function (o, k) { S.items[pos[k]] = o.i; });
    });
  }
  function doSort(all) {
    var c = parseCoord($('sC').value), g = curG();
    if (!c) { toast('Konum: X,Y  örn. 25155,5175'); return; }
    if (!S.items.length) { toast('Liste boş'); return; }
    confirmBox((all ? 'Bütün gruplardaki köyler ' : '"' + g.name + '" grubu ') + c.x + ',' + c.y + ' konumuna yakından uzağa sıralansın mı? Şu anki sıra değişir.', function () {
      sortGroups(all ? S.groups.map(function (x) { return x.id; }) : [g.id], c);
      sform.classList.remove('show'); save(); render(); toast('Sıralandı');
    });
  }
  $('sOk').onclick = function () { doSort(false); };
  $('sAll').onclick = function () { doSort(true); };
  // seçili köyü başka gruba kopyala (orijinal yerinde kalır)
  $('fCp').onclick = function () {
    var it = S.items.filter(function (i) { return i.id === editId; })[0], tg = $('fG').value;
    if (!it) return;
    if (tg === it.gid) { toast('Kopyalamak için başka bir grup seç'); return; }
    if (S.items.some(function (i) { return i.gid === tg && i.x === it.x && i.y === it.y; })) { toast('Bu konum o grupta mevcut'); return; }
    var ng = S.groups.filter(function (g) { return g.id === tg; })[0];
    function doCopy() {
      S.items.push({ id: uid(), gid: tg, name: it.name, x: it.x, y: it.y });
      editId = null; form.classList.remove('show'); save(); render(); toast('Kopyalandı: ' + (ng ? ng.name : ''));
    }
    var third = S.items.filter(function (i) { return i.x === it.x && i.y === it.y && i.gid !== it.gid && i.gid !== tg; })[0];
    if (third) {
      var tgn = S.groups.filter(function (g) { return g.id === third.gid; })[0];
      confirmBox('Bu konum "' + (tgn ? tgn.name : 'başka bir grup') + '" grubunda da mevcut. Yine de kopyalansın mı?', doCopy);
    } else doCopy();
  };
  // toplu ekle: her satır "isim x,y" (metni sen yazarsın, sunucudan bir şey çekilmez)
  $('bBulk').onclick = function () { form.classList.remove('show'); gform.classList.remove('show'); sform.classList.remove('show'); tform.classList.add('show'); $('tTx').focus(); };
  $('tNo').onclick = function () { tform.classList.remove('show'); };
  $('tOk').onclick = function () {
    var lines = $('tTx').value.split(/\r?\n/), add = [], dup = 0, bad = 0;
    var have = {}; gItems().forEach(function (i) { have[i.x + ',' + i.y] = 1; });
    lines.forEach(function (ln) {
      if (!ln.trim()) return;
      var m = ln.match(/(\d{1,6})\s*[,|]\s*(\d{1,6})/);
      if (!m) { bad++; return; }
      var x = +m[1], y = +m[2], k = x + ',' + y;
      if (have[k]) { dup++; return; }
      have[k] = 1;
      var name = ln.slice(0, m.index).replace(/[\s\-·:|,]+$/, '').trim() || k;
      add.push({ name: name, x: x, y: y });
    });
    if (!add.length) { toast('Eklenecek köy yok' + (bad ? ' (koordinatsız ' + bad + ')' : '') + (dup ? ' (zaten var ' + dup + ')' : '')); return; }
    if (!curG()) { var g = { id: uid(), name: 'Genel', last: null, tur: 0 }; S.groups.push(g); S.cur = g.id; }
    add.forEach(function (c) { S.items.push({ id: uid(), gid: S.cur, name: c.name, x: c.x, y: c.y }); });
    $('tTx').value = ''; tform.classList.remove('show'); save(); render();
    toast(add.length + ' köy eklendi' + (dup ? ', zaten var: ' + dup : '') + (bad ? ', koordinatsız: ' + bad : ''));
  };
  // gruplar
  $('gAdd').onclick = function () { editGid = null; $('gN').value = ''; form.classList.remove('show'); sform.classList.remove('show'); tform.classList.remove('show'); gform.classList.add('show'); $('gN').focus(); };
  $('gEd').onclick = function () { var g = curG(); if (!g) { toast('Grup yok'); return; } editGid = g.id; $('gN').value = g.name; form.classList.remove('show'); sform.classList.remove('show'); tform.classList.remove('show'); gform.classList.add('show'); $('gN').focus(); };
  $('gNo').onclick = function () { gform.classList.remove('show'); editGid = null; };
  $('gOk').onclick = function () {
    var name = $('gN').value.trim(); if (!name) { toast('Grup adı yaz'); return; }
    if (editGid) { var g = curG(); if (g) g.name = name; }
    else { var n = { id: uid(), name: name, last: null }; S.groups.push(n); S.cur = n.id; S.q = ''; $('q').value = ''; }
    editGid = null; gform.classList.remove('show'); save(); render();
  };
  $('gDel').onclick = function () {
    var g = curG(); if (!g) { toast('Grup yok'); return; }
    var n = gItems().length;
    confirmBox('"' + g.name + '" grubu ve içindeki ' + n + ' köy silinsin mi?', function () {
      S.items = S.items.filter(function (i) { return i.gid !== g.id; });
      S.groups.splice(S.groups.indexOf(g), 1); S.cur = S.groups.length ? S.groups[0].id : null; save(); render();
    });
  };
  $('bBig').onclick = function () { S.big = !S.big; pan.classList.toggle('big', S.big); applyPanPos(); save(); };
  $('bMin').onclick = function () { setOpen(false); };
  var hidden = false;
  function hideAll() { S.open = false; save(); hidden = true; host.style.display = 'none'; }
  $('bX').onclick = function () { confirmBox('Kapatmaya emin misiniz?', hideAll); };
  $('bRst').onclick = function () {
    var g = curG(); if (!g) { toast('Grup yok'); return; }
    confirmBox('"' + g.name + '" grubunun turu sıfırlansın mı? Tur sayısı 0 olur, köyler yeniden gidilebilir olur.', function () { gItems().forEach(function (i) { i.done = false; }); g.last = null; g.tur = 0; save(); render(); toast('Tur sıfırlandı'); });
  };
  $('bClr').onclick = function () {
    if (!S.items.length && !S.groups.length) { toast('Liste zaten boş'); return; }
    confirmBox('Tüm grupları ve tüm listeyi silmeyi onaylıyor musunuz?', function () { S.items = []; S.groups = []; S.cur = null; save(); render(); });
  };
  $('bCpyG').onclick = function () { copyText(gItems().map(function (i) { return i.name + ' ' + i.x + ',' + i.y; }).join('\n')); };
  $('bCpy').onclick = function () {
    var all = []; S.groups.forEach(function (g) { all = all.concat(S.items.filter(function (i) { return i.gid === g.id; })); });
    copyText(allNames(all));
  };
  $('cx').addEventListener('click', function (e) { e.stopPropagation(); hideAll(); });
  window.addEventListener('resize', function () { place(); applyPanPos(); });

  window.__esbYagma = { v: VER, toggle: function () { if (hidden) { hidden = false; host.style.display = ''; setOpen(true); } else setOpen(!S.open); } };
  pan.classList.toggle('big', S.big);
  updateIco(); place(); setOpen(S.open);
})();
