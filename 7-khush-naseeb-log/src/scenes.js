const NAMES = ['', ['ADIL', 'HUKMARAN'], ['IBADAT WALA', 'NAUJAWAN'], ['DIL MASJID', 'MEIN LAGA'], ['ALLAH KE LIYE', 'MOHABBAT'], ['ALLAH KA', 'KHAUF'], ['CHUPKE SE', 'SADQA'], ['TANHAI KE', 'AANSU']];
const NUMW = ['', 'PEHLA', 'DOOSRA', 'TEESRA', 'CHAUTHA', 'PAANCHWA', 'CHHATA', 'SAATWA'];

// ---------- 0. HOOK ----------
function hook(t, d) {
  const rev = seg(t, .3, 3.0, E.sine), heat = seg(t, 6.6, 9.6, E.sine), seven = seg(t, 11.0, 12.6), ray = seg(t, 13.6, 15.0, E.sine);
  cam = { x: Math.sin(t * .22) * 26, y: lerp(-40, 26, seg(t, 0, d, E.sine)), z: lerp(1, 1.3, seg(t, .5, 9, E.sine)) - .16 * seg(t, 9.4, 13, E.io), r: 0 };
  A(rev, () => {
    layer(.1, () => { sky([[0, '#040817'], [.32, '#0b1633'], [.52, mix('#3a1626', '#6e1a1c', heat)], [.66, mix('#8b2c22', '#d2572c', heat)], [1, '#1a0b10']]); stars(t, 90, 800, 1 - heat * .7); });
    layer(.22, () => { const R = lerp(150, 205, heat); glow(540, 965, 820, '#ff6a2a', .55 + .2 * heat); rays(540, 965, 22, 1250, .1 + .1 * heat, '#ffb066', t * .025); circ(540, 965, R, lg(0, 965 - R, 0, 965 + R, [[0, '#ffe2a2'], [1, '#f4742f']])); });
    layer(.34, () => mountains(1135, 170, 118, '#3a1420', 3)); layer(.46, () => mountains(1185, 130, 92, '#25101d', 9));
    layer(.62, () => { hills(1235, 26, .006, '#170b16', 1); });
    // drifting haze
    for (let i = 0; i < 5; i++) glow(((i * 330 + t * (18 + i * 6)) % 1700) - 300, 1200 + i * 14, 330, '#c4583a', .13, .22);
    // crowd arrives while "koi saya nahi hoga"
    layer(.75, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 17; i++) { const k = seg(t, 5.2 + rnd(i + r * 20) * 3.2, 6.6 + rnd(i + r * 20) * 3.2, E.out); const x = -60 + i * 75 + (r % 2) * 36 + rnd(i * 3 + r) * 20; if (Math.abs(x - 540) < 95 && r > 1) continue; A(k * (1 - .45 * seven), () => mini(x, 1262 + r * 34 + (1 - k) * 20 + Math.sin(t * 1.5 + i) * 1.5, .62 + r * .16, i + r, 1, ['#150a14', '#1b0d18', '#211019', '#2a141d'][r])); } });
    layer(1, () => { hills(1420, 22, .005, '#0c0610', 4); for (let i = 0; i < 9; i++) line([[i * 150 - 90, 1450 + rnd(i) * 40], [i * 150 - 30 + rnd(i) * 50, 1475 + rnd(i) * 40], [i * 150 + 20, 1530 + rnd(i) * 60]], 'rgba(255,110,50,.14)', 3); });
    // seven golden silhouettes under a shade of light (symbolic)
    if (ray > 0) beam(540, -80, 90, 1420, 560, '#ffd98a', .75 * ray);
    layer(.95, () => {
      // lone figure, long shadow
      A(1 - seven, () => { poly([[515, 1400], [565, 1400], [640, 1900], [440, 1900]], lg(0, 1400, 0, 1850, [[0, 'rgba(0,0,0,.7)'], [1, 'rgba(0,0,0,0)']])); });
      A(1 - seven * .999, () => man(540, 1405, 1.0, { t, back: 1, col: '#1a0f1b', leg: '#0d0710', noSh: 1, hatC: '#2c1a27', skin: '#1a0f16', skinD: '#22131a', cuff: '#22131c' }));
      A(1 - seven, () => glow(540, 1190, 230, '#ff8a4a', .22));
      for (let i = 0; i < 7; i++) { const k = seg(t, 11.0 + i * .13, 11.7 + i * .13, E.out), x = 540 + (i - 3) * 135; if (k <= 0) continue; const y = 1425 - Math.abs(i - 3) * 12; A(k, () => { glow(x, y - 130, 170, C.gold, .55 + .12 * Math.sin(t * 3 + i)); man(x, y, .62, { t, ph: i, back: 1, col: mix('#b98a3c', '#f2dca0', .3 + .5 * ray), leg: '#6d4d1c', noSh: 1 }); circ(x, y - 330 - (1 - k) * 60, 9, C.goldL); glow(x, y - 330 - (1 - k) * 60, 60, C.goldL, .9); }); }
    });
    dust(t, 70, '#ffb27a', .55, { vx: 60, vy: -14 });
  });
  const tt = seg(t, 2.1, 2.9, E.back), to = 1 - seg(t, 9.6, 10.3);
  if (tt > 0 && to > 0) A(clamp(tt) * to, () => at(540, 480, lerp(1.5, 1, clamp(tt, 0, 1.1)), () => { glow(0, -30, 560, C.red, .33 + .08 * Math.sin(t * 4)); text('QAYAMAT', 0, 0, 172, C.red, { w: 900, glow: '#ff1f30', blur: 60, glow2: 1, ls: 2 }); text('KA DIN!', 0, 128, 118, C.white, { w: 900, glow: 'rgba(0,0,0,.8)', blur: 20, ls: 4 }); shine('QAYAMAT', 0, 0, 172, 900, (t * .45) % 1.6, 2); }));
  A(seg(t, 2.8, 3.6) * .62 * to, () => text('Yeh sirf alaamati (symbolic) animation hai', 540, 690, 27, '#d8cfc2', { w: 500 }));
  if (t > 11) A(seg(t, 11.3, 12), () => { text('WOH 7', 540, 420, 120, C.white, { w: 900, glow: 'rgba(0,0,0,.7)', blur: 24 }); text('KHUSH NASEEB', 540, 540, 96, C.gold, { w: 900, glow: '#c98a1c', blur: 40 }); });
  shock(540, 480, (t - 2.15) / 1.3, C.red, 900, 14);
}
const shine = (s, x, y, size, w, k, ls = 0) => { // moving highlight clipped to the glyphs
  const o = shine.c || (shine.c = Object.assign(document.createElement('canvas'), { width: 1300, height: 320 })), q = o.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, 1300, 320); q.font = `${w} ${size}px Poppins`; q.letterSpacing = ls + 'px'; q.textAlign = 'center'; q.fillStyle = '#fff'; q.fillText(s, 650, 220); const wd = q.measureText(s).width; q.globalCompositeOperation = 'source-in'; const px = 650 - wd / 2 - 120 + k * (wd + 240); const g = q.createLinearGradient(px - 70, 0, px + 70, 60); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g; q.fillRect(0, 0, 1300, 320); ctx.drawImage(o, x - 650, y - 220);
};

// ---------- 1. INTRO: seven symbols ----------
function intro(t, d) {
  cam = { x: 0, y: 0, z: 1 + .07 * seg(t, 0, d, E.sine), r: 0 };
  layer(.2, () => { sky([[0, '#040916'], [.5, '#0d2145'], [1, '#050a18']]); stars(t, 110, 1700, .8, 4); });
  glow(540, 1000, 760, '#2b5fae', .28); rays(540, 1130, 18, 1300, .1, C.gold, t * .05);
  const n = 7, R = 372, cx = 540, cy = 965;
  layer(.8, () => {
    ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * seg(t, .3, 5.6, E.sine)); ctx.strokeStyle = rgba(C.gold, .55); ctx.lineWidth = 3; ctx.stroke();
    ctx.setLineDash([4, 16]); ctx.beginPath(); ctx.arc(cx, cy, R + 95, t * .1, t * .1 + TAU); ctx.strokeStyle = rgba(C.gold, .3); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < n; i++) { const t0 = .9 + i * .62, k = seg(t, t0, t0 + .55, E.back), a = -Math.PI / 2 + i / n * TAU, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R + Math.sin(t * 1.5 + i) * 5; if (k <= 0) continue; const hot = Math.max(pulse(t, t0, t0 + .2, t0 + .5, t0 + 1.2), pulse(t, 5.9 + i * .38, 6.05 + i * .38, 6.3 + i * .38, 6.7 + i * .38)); line([[lerp(cx, x, .42), lerp(cy, y, .42)], [lerp(cx, x, .42 + .33 * clamp(k)), lerp(cy, y, .42 + .33 * clamp(k))]], rgba(C.gold, .4), 2); glow(x, y, 200, C.gold, .4 + .5 * hot); at(x, y, Math.max(0, k) * (t > 5.8 ? 1 + .14 * hot : 1), () => { circ(0, 0, 82, '#0a1428'); ctx.lineWidth = 5; ctx.strokeStyle = mix(C.gold, '#ffffff', hot * .7); ctx.stroke(); circ(0, 0, 70); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba(C.gold, .4); ctx.stroke(); icon(i + 1, 0, 0, .98, mix(C.gold, '#ffffff', hot * .6)); }); shock(x, y, (t - t0) / .8, C.goldL, 190, 6); burst(x, y, (t - t0) / 1, 12, C.goldL, 170, i); }
    const c = clamp(Math.floor((t - .9) / .62) + 1, 0, 7), p = 1 + .18 * (1 - clamp(((t - .9) / .62 % 1) * 2.2)) * (c < 7 ? 1 : 0);
    if (t > .9) at(cx, cy + 30, p, () => { glow(0, -40, 330, C.red, .35); text(String(c), 0, 62, 270, C.white, { w: 900, glow: '#ff2d3c', blur: 50 }); });
  });
  const k = seg(t, 1.1, 1.8, E.back);
  A(clamp(k), () => at(540, 330, lerp(.7, 1, k), () => { text('7 KHUSH NASEEB', 0, 0, 98, C.white, { w: 900, glow: 'rgba(0,0,0,.6)', blur: 20 }); text('LOG', 0, 112, 108, C.gold, { w: 900, glow: '#d08d1e', blur: 36, ls: 8 }); shine('7 KHUSH NASEEB', 0, 0, 98, 900, (t * .4) % 1.8); }));
  dust(t, 60, C.goldL, .55);
}

// ---------- persons ----------
function p1(t) { // just ruler
  const bal = seg(t, 4.0, 6.4, E.io), wob = Math.sin(t * 2.4) * .05 * (1 - bal * .8), tilt = lerp(.27, 0, bal) + wob, lit = seg(t, 5.6, 7.4, E.sine);
  cam = { x: Math.sin(t * .35) * 24, y: 0, z: lerp(1.0, 1.15, seg(t, 0, 9, E.sine)), r: 0 };
  layer(.25, () => { sky([[0, '#071024'], [.6, '#12264c'], [1, '#081022']]); for (let i = -1; i < 5; i++) { const x = i * 290 - 40; ctx.beginPath(); ctx.moveTo(x + 40, 1240); ctx.lineTo(x + 40, 620); ctx.quadraticCurveTo(x + 40, 500, x + 145, 410); ctx.quadraticCurveTo(x + 250, 500, x + 250, 620); ctx.lineTo(x + 250, 1240); ctx.fillStyle = lg(0, 420, 0, 1240, [[0, '#1c3a6c'], [1, '#0d1c3a']]); ctx.fill(); S(() => { ctx.clip(); stars(t, 60, 1000, .7, 5); glow(x + 145, 1200, 260, '#4a7fc8', .3); }); ctx.strokeStyle = rgba(C.gold, .55); ctx.lineWidth = 5; ctx.stroke(); } });
  layer(.5, () => { for (const x of [-10, 270, 810, 1090]) { ctx.fillStyle = lg(x - 34, 0, x + 34, 0, [[0, '#0a1530'], [.6, '#22407a'], [1, '#12264c']]); ctx.fillRect(x - 32, 380, 64, 870); ctx.fillStyle = C.gold; ctx.fillRect(x - 44, 376, 88, 16); ctx.fillRect(x - 44, 1226, 88, 20); } poly([[-300, 1240], [1400, 1240], [1400, 2300], [-300, 2300]], lg(0, 1240, 0, 1700, [[0, '#182c55'], [1, '#050a18']])); ctx.fillStyle = 'rgba(242,192,92,.5)'; ctx.fillRect(-300, 1238, 1700, 4); });
  layer(.6, () => { lantern(150, 560, 1, t, 0); lantern(930, 560, 1, t, 2); });
  glow(540, 760, 560, C.gold, .22 + .3 * lit); rays(540, 700, 16, 900, .16 * lit, C.goldL, t * .06);
  // dais + carpet
  layer(.8, () => { poly([[450, 1270], [630, 1270], [842, 1970], [238, 1970]], lg(0, 1270, 0, 1970, [[0, '#a11a29'], [1, '#22060b']])); line([[462, 1270], [258, 1970]], rgba(C.gold, .8), 4); line([[618, 1270], [822, 1970]], rgba(C.gold, .8), 4); rr(300, 1250, 480, 46, 6, lg(0, 1250, 0, 1296, [[0, '#30529a'], [1, '#152750']])); ctx.fillStyle = C.gold; ctx.fillRect(300, 1250, 480, 5); });
  layer(.9, () => {
    const up = seg(t, 3.9, 4.9); // raises the scale
    man(540, 1258, 1.08, { t, hat: 'turban', col: '#f0e8d6', robe: '#1d3b6e', leg: '#1a2440', hl: [lerp(-60, -128, up), lerp(-195, -248, up)], el: [lerp(-84, -98, up), -262], hr: [lerp(60, 128, up), lerp(-195, -248, up)], er: [lerp(84, 98, up), -262], look: Math.sin(t * .9) * .8 });
    // two petitioners walking in, very different means, same measure
    const w = seg(t, 1.7, 4.0, E.out), wk = w < 1 ? t * 9 : 0;
    man(lerp(-140, 178, w), 1400, 1.02, { t, walk: wk, col: '#7d1f3a', sash: C.gold, hat: 'turban', hatC: '#d9a441', look: 1, hl: [-50, -200], hr: [40, -205] });
    man(lerp(1220, 902, w), 1400, 1.02, { t, ph: 2, walk: wk, col: '#7c6b52', patch: 1, hatC: '#b9a98a', beard: '#8d857b', look: -1, hl: [-22, -238], hr: [22, -238], el: [-74, -238], er: [74, -238] });
  });
  // scale
  layer(1, () => { const y = 600, k = seg(t, 1.5, 2.5, E.back); at(540, y, Math.max(.01, k), () => { glow(0, 0, 430, C.gold, .3 + .3 * lit); for (let i = 0; i < 26; i++) ell(0, -46 - i * 24, i % 2 ? 4 : 8, 13, i % 2 ? '#a67c35' : C.gold); circ(0, -26, 18, C.goldL); S(() => { ctx.rotate(tilt); line([[-268, 0], [268, 0]], C.gold, 13); circ(0, 0, 14, '#8a5d17'); }); for (const sd of [-1, 1]) { const px = sd * 268 * Math.cos(tilt), py = sd * 268 * Math.sin(tilt); line([[px, py], [px - 66, py + 150]], rgba(C.goldL, .8), 3); line([[px, py], [px + 66, py + 150]], rgba(C.goldL, .8), 3); ctx.beginPath(); ctx.ellipse(px, py + 150, 82, 44, 0, 0, Math.PI); ctx.fillStyle = lg(px - 82, 0, px + 82, 0, [[0, '#8a5d17'], [.6, C.gold], [1, C.goldL]]); ctx.fill(); if (sd > 0) for (let i = 0; i < 6; i++) coin(px - 40 + i % 3 * 38, py + 138 - (i > 2 ? 22 : 0), 20, .95); else { const g = .5 + .5 * bal; glow(px, py + 118, 130, '#fff1c0', g); heart(px, py + 118, .95, mix('#c9a35a', '#fff0c0', bal)); } } }); });
  if (t > 6.2) { shock(540, 600, (t - 6.2) / 1.2, C.goldL, 620, 10); burst(540, 600, (t - 6.2) / 1.6, 30, C.goldL, 420, 4); }
  chip('BARABAR INSAF', 540, 1372, t, 6.5); dust(t, 40, C.goldL, .5);
}
const chip = (s, x, y, t, t0, col = C.gold) => { const k = seg(t, t0, t0 + .5, E.back); if (t <= t0) return; at(x, y, Math.max(.01, k), () => { font(800, 46); const w = ctx.measureText(s).width + 80; S(() => { ctx.shadowColor = col; ctx.shadowBlur = 28; rr(-w / 2, -42, w, 84, 42, 'rgba(5,11,26,.92)'); }); rr(-w / 2, -42, w, 84, 42); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); text(s, 0, 16, 46, C.white); const q = clamp((t - t0 - .5) / .9); if (q > 0 && q < 1) shine(s, 0, 16, 46, 800, q); }); };

function p2(t) { // young worshipper
  const dawn = seg(t, 1.5, 8, E.sine);
  cam = { x: lerp(-30, 24, seg(t, 0, 9, E.sine)), y: 20, z: lerp(1.02, 1.16, seg(t, 0, 9, E.sine)), r: 0 };
  layer(.35, () => {
    ctx.fillStyle = lg(0, 0, 0, 1300, [[0, '#0b1630'], [1, '#1b2f58']]); ctx.fillRect(-300, -300, 1700, 2500);
    // window with sunrise
    ctx.beginPath(); ctx.moveTo(250, 1000); ctx.lineTo(250, 660); ctx.quadraticCurveTo(255, 500, 540, 380); ctx.quadraticCurveTo(825, 500, 830, 660); ctx.lineTo(830, 1000); ctx.closePath();
    S(() => { ctx.clip(); ctx.fillStyle = lg(0, 380, 0, 1000, [[0, mix('#0a1b40', '#2c5a9c', dawn)], [.6, mix('#1f3768', '#e79a58', dawn)], [1, mix('#33466f', '#ffd98f', dawn)]]); ctx.fillRect(200, 300, 700, 800); stars(t, 60, 900, 1 - dawn, 7); const sy = lerp(1040, 880, dawn); glow(540, sy, 380, '#ffcf7a', .75 * dawn); circ(540, sy, 52, rgba('#fff1c4', dawn)); hills(980, 24, .012, '#132347', 2); at(700, 990, .24, () => mosque(1, { c: '#0f1d3d', lit: .8 })); for (let i = 0; i < 4; i++) { const bx = 260 + ((t * 46 + i * 60) % 640), by = 640 + i * 24 + Math.sin(t * 2 + i) * 12, f = Math.sin(t * 9 + i) * 9; line([[bx - 14, by - f], [bx, by], [bx + 14, by - f]], rgba('#0c1733', .8 * dawn), 4); } });
    ctx.strokeStyle = C.gold; ctx.lineWidth = 9; ctx.stroke(); line([[540, 384], [540, 1000]], '#0b1630', 9); line([[250, 740], [830, 740]], '#0b1630', 9); ctx.fillStyle = '#29457c'; ctx.fillRect(225, 1000, 630, 24);
    // shelf with books
    ctx.fillStyle = '#3a2a1a'; ctx.fillRect(900, 800, 190, 14); ['#8e1220', '#1f5a52', '#c9983e', '#334f8a', '#6b2f3c'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(912 + i * 30, 716 + i % 2 * 12, 24, 84 - i % 2 * 12); });
  });
  layer(.7, () => { poly([[-300, 1190], [1400, 1190], [1400, 2300], [-300, 2300]], lg(0, 1190, 0, 1750, [[0, '#2c2438'], [1, '#080a18']])); });
  S(() => { ctx.globalCompositeOperation = 'screen'; poly([[330, 1010], [750, 1010], [980, 1560], [180, 1560]], lg(0, 1010, 0, 1560, [[0, rgba('#ffcf7a', .34 * dawn)], [1, 'rgba(255,207,122,0)']])); });
  layer(.9, () => {
    // side table and phone that is left alone
    rr(76, 1190, 150, 18, 6, '#6b4a2a'); ctx.fillStyle = '#4d341d'; ctx.fillRect(92, 1208, 14, 130); ctx.fillRect(196, 1208, 14, 130); const on = 1 - seg(t, 2.9, 3.3), bz = on * Math.sin(t * 60) * 2; at(150 + bz, 1184, 1, () => { rr(-34, -10, 68, 12, 5, '#111a30'); glow(0, -12, 90, '#5fa8ff', .55 * on); }); A(on * seg(t, 1.6, 1.9), () => { rr(110, 1090 - Math.sin(t * 6) * 5, 66, 50, 14, '#ff2d3c'); text('99+', 143, 1125 - Math.sin(t * 6) * 5, 26, C.white); });
    // prayer mat unrolls
    const m = seg(t, 1.5, 2.6, E.io), x0 = 330, x1 = lerp(330, 830, m); poly([[x0, 1352], [x1, 1352], [x1 + 46 * m, 1428], [x0 - 46, 1428]], lg(0, 1352, 0, 1428, [[0, '#8e1220'], [1, '#5d0c17']])); if (m > .05) { S(() => { poly([[x0, 1352], [x1, 1352], [x1 + 46 * m, 1428], [x0 - 46, 1428]]); ctx.clip(); ctx.strokeStyle = C.gold; ctx.lineWidth = 4; for (const q of [12, 26]) { poly([[x0 + q, 1352 + q * .5], [x1 - q, 1352 + q * .5], [x1 + 46 - q * 1.4, 1428 - q * .5], [x0 - 46 + q * 1.4, 1428 - q * .5]]); ctx.stroke(); } poly([[700, 1390], [760, 1366], [800, 1390], [765, 1414]], C.gold); }); } if (m < 1) ell(x1 + 10, 1390, 18, 42, '#a81c2c');
    // prayer: stand -> ruku -> stand -> sujood -> sit
    const K = [[0, 'stand'], [3.5, 'stand'], [4.2, 'ruku'], [5.0, 'ruku'], [5.5, 'stand'], [5.7, 'stand'], [6.6, 'sujood'], [8.1, 'sujood'], [9.0, 'sit'], [20, 'sit']]; let P = POSE.stand; for (let i = 0; i < K.length - 1; i++) if (t >= K[i][0] && t < K[i + 1][0]) P = mixPose(POSE[K[i][1]], POSE[K[i + 1][1]], seg(t, K[i][0], K[i + 1][0]));
    const w = seg(t, 1.5, 3.0, E.out), X = lerp(180, 520, w); glow(X + 40, 1190, 330, C.gold, .16 + .3 * dawn);
    if (w < 1) side(X, 1392, 1.22, POSE.stand, { t, w: t * 8, col: '#e9e3d3', beard: null }); else side(X, 1392, 1.22, P, { t, col: '#e9e3d3', beard: null });
  });
  if (t > 6.7) { glow(700, 1340, 260 * seg(t, 6.6, 7.6, E.out), C.goldL, .4); for (let i = 0; i < 14; i++) { const q = ((t - 6.7) * .35 + rnd(i)) % 1; circ(560 + rnd(i * 3) * 260 + Math.sin(t + i) * 12, 1360 - q * 560, 3 + rnd(i) * 4, rgba(C.goldL, (1 - q) * seg(t, 6.7, 7.4))); } }
  dust(t, 40, '#ffe2ae', .6, { vx: 8, vy: -10 });
}

function p3(t, d) { // heart attached to mosques
  const X = lerp(110, 470, seg(t, 1.3, 7.4, k => k)), walking = t < 7.5;
  cam = { x: lerp(-70, 60, seg(t, 0, d, E.sine)), y: lerp(0, -30, seg(t, 0, d)), z: lerp(1, 1.2, seg(t, 0, d, E.sine)), r: 0 };
  layer(.1, () => { sky([[0, '#060d24'], [.45, '#1c3266'], [.62, '#7a4a62'], [.72, '#d98a52'], [1, '#1a1a30']]); stars(t, 110, 900, .9, 2); moon(190, 610, 58); });
  for (let i = 0; i < 4; i++) glow(((i * 420 + t * 14) % 1800) - 300, 900 + i * 40, 380, '#e8a27a', .13, .2);
  layer(.3, () => { hills(1190, 60, .007, '#1b2444', 2); }); 
  layer(.5, () => { glow(690, 960, 640, C.gold, .42); rays(690, 900, 20, 900, .12, C.goldL, t * .04); at(690, 1250, .96, () => mosque(1, { c: '#1d3564' })); });
  layer(.72, () => { poly([[-300, 1246], [1400, 1246], [1400, 2300], [-300, 2300]], lg(0, 1246, 0, 1750, [[0, '#2a3358'], [1, '#070b1a']])); poly([[640, 1246], [740, 1246], [760, 1760], [120, 1760]], lg(0, 1246, 0, 1700, [[0, 'rgba(255,217,138,.75)'], [1, 'rgba(255,217,138,.05)']])); for (const [x, h] of [[60, 300], [1010, 330]]) { ctx.fillStyle = '#0d1630'; ctx.fillRect(x - 9, 1290 - h * .5, 18, h * .5); for (let i = 0; i < 7; i++) S(() => { ctx.translate(x, 1290 - h * .5); ctx.rotate(-Math.PI + i * Math.PI / 6 + Math.sin(t * 1.1 + i) * .04); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(70, -44, 135, 20); ctx.quadraticCurveTo(66, -12, 0, 0); ctx.fillStyle = i % 2 ? '#17305a' : '#1f3d6e'; ctx.fill(); }); } });
  // pigeons
  for (let i = 0; i < 7; i++) { const q = clamp((t - 3.6 - i * .09) / 3); if (q <= 0) { if (t > 1.2) at(760 + i * 34, 1300 + i % 3 * 16, 1, () => { ell(0, 0, 13, 8, '#cfd6e4'); circ(11, -7 + Math.max(0, Math.sin(t * 5 + i)) * 5, 5, '#9fb0cc'); }); continue; } const x = 760 + i * 34 + q * (200 + i * 60) * (i % 2 ? 1 : -1), y = 1300 - E.in(q) * 500 - q * 420, f = Math.sin(t * 24 + i) * 20; A(1 - q * .8, () => { ctx.lineWidth = 6; line([[x - 26, y - f], [x, y], [x + 26, y - f]], '#e6ebf5', 6); ell(x, y + 2, 13, 6, '#e6ebf5'); }); }
  layer(.9, () => {
    const y = 1424 - seg(t, 1.3, 7.4, k => k) * 46, s = lerp(1.22, 1.04, seg(t, 1.3, 7.4)), hx = X + 6, hy = y - 262 * s, hk = seg(t, 3.0, 3.8, E.back), bt = 1 + .13 * Math.pow(Math.max(0, Math.sin(t * 5.2)), 6), link = seg(t, 4.0, 5.4);
    side(X, y, s, POSE.stand, walking ? { t, w: t * 5.6, col: '#dfe6ee', hatC: '#ffffff' } : { t, col: '#dfe6ee', hatC: '#ffffff' });
    if (link > 0) { const ex = 682, ey = 1080; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40 * link, x = lerp(hx, ex, q), yy = lerp(hy, ey, q) - Math.sin(q * Math.PI) * 130 + Math.sin(t * 4 + q * 12) * 7; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } S(() => { ctx.shadowColor = C.gold; ctx.shadowBlur = 26; ctx.strokeStyle = C.goldL; ctx.lineWidth = 6; ctx.stroke(); ctx.stroke(); }); for (let i = 0; i < 4; i++) { const q = ((t * .55 + i / 4) % 1) * link; const x = lerp(hx, ex, q), yy = lerp(hy, ey, q) - Math.sin(q * Math.PI) * 130; glow(x, yy, 44, '#ffffff', .9); } }
    if (hk > 0) { glow(hx, hy, 190 * bt, C.red, .6); heart(hx, hy, 1.0 * hk * bt, C.red); heart(hx - 3, hy - 4, .5 * hk * bt, rgba('#ff9aa2', .7)); }
  });
  dust(t, 45, C.goldL, .6);
}

function p4(t, d) { // two friends
  const w = seg(t, .9, 4.2, E.sine), meet = seg(t, 4.0, 5.0), shake = t > 4.9 && t < 6.6 ? Math.sin((t - 4.9) * 11) * 9 : 0, love = seg(t, 5.9, 6.9, E.back);
  cam = { x: Math.sin(t * .3) * 20, y: 10, z: lerp(1, 1.24, seg(t, 2, d, E.sine)), r: 0 };
  layer(.1, () => { sky([[0, '#0c1a3c'], [.4, '#2f4a7e'], [.6, '#c8775a'], [.7, '#ffc279'], [1, '#2a1c2c']]); glow(540, 1120, 760, '#ffb35e', .6); circ(830, 985, 92, '#ffe3a3'); glow(830, 985, 420, '#ffd08a', .6); });
  for (let i = 0; i < 6; i++) { const x = ((i * 290 + t * (9 + i)) % 1700) - 300; A(.5, () => { for (let j = 0; j < 4; j++) ell(x + j * 62, 640 + i * 52 + (j % 2) * 12, 78, 20, rgba('#f7b48a', .5)); }); }
  layer(.3, () => { hills(1180, 80, .006, '#4b3350', 5); }); layer(.45, () => { hills(1230, 46, .009, '#33253f', 1); at(860, 1220, .3, () => mosque(1, { c: '#33253f', g: '#5a4058', lit: .9 })); });
  layer(.7, () => { hills(1300, 14, .006, '#1d2036', 3); // tree
    limb([[120, 1330], [130, 1120], [165, 960]], [34, 24, 16], '#1a1424'); limb([[132, 1100], [40, 980]], [16, 9], '#1a1424'); for (let i = 0; i < 16; i++) { const a = rnd(i) * TAU, r = rnd(i * 2.2) * 165; circ(140 + Math.cos(a) * r * 1.35, 860 + Math.sin(a) * r * .8 + Math.sin(t * 1.2 + i) * 4, 66 + rnd(i * 4) * 34, i % 3 ? '#24324a' : '#2d4160'); } });
  for (let i = 0; i < 14; i++) { const q = (t * .13 + rnd(i * 3)) % 1; S(() => { ctx.translate(60 + rnd(i) * 420 + q * 420, 860 + q * 600); ctx.rotate(t * 2 + i); ell(0, 0, 11, 5, rgba('#ffb35e', .75 * Math.sin(q * Math.PI))); }); }
  layer(.9, () => {
    ctx.fillStyle = lg(0, 1370, 0, 1800, [[0, '#151a30'], [1, '#060914']]); ctx.fillRect(-300, 1384, 1700, 900); line([[-300, 1384], [1400, 1384]], rgba('#ffc279', .5), 4); for (let i = 0; i < 40; i++) { const x = i * 44 - 300; line([[x, 1386], [x + Math.sin(t * 2 + i) * 6 + 4, 1364 - rnd(i) * 16]], '#1d2036', 5); }
    glow(540, 1160, 380, C.gold, .25 + .3 * clamp(love));
    const xl = lerp(-120, 418, w), xr = lerp(1200, 662, w), wk = t * 6.2;
    const mk = (x, flip, col, hc) => { const o = { t, flip, col, hatC: hc, ph: flip ? 2 : 0 }; if (w < 1) o.w = wk; else { const h = [lerp(52, 100, meet), lerp(-196, -236, meet) + shake]; o.hand = h; o.elbow = [lerp(20, 52, meet), lerp(-238, -232, meet) + shake * .4]; } side(x, 1392, 1.2, POSE.stand, o); };
    mk(xl, 0, '#3e6fa8', '#f6f1e4'); mk(xr, 1, '#b98a3e', '#ffffff');
  });
  if (love > 0) { const b = 1 + .06 * Math.sin(t * 5); layer(.9, () => { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(540, 800, 130 + i * 58 + (t * 30) % 58, 0, TAU); ctx.strokeStyle = rgba(C.goldL, .34 * (1 - (i * 58 + (t * 30) % 58) / 190) * clamp(love)); ctx.lineWidth = 3; ctx.stroke(); } glow(540, 800, 300, C.gold, .65); heart(540, 806, 2.1 * love * b, lg(0, -50, 0, 40, [[0, '#ffe9b0'], [1, C.gold]])); }); shock(540, 800, (t - 6) / 1.2, C.goldL, 500, 9); burst(540, 800, (t - 6) / 1.7, 26, C.goldL, 380, 8); }
  if (t > 5) glow(540, 1130, 130 * seg(t, 4.9, 5.4), C.goldL, .8);
  chip('SIRF ALLAH KI RAZA', 540, 545, t, 7.1); dust(t, 45, '#ffe2ae', .6);
}

function p5(t, d) { // resisting temptation
  const say = seg(t, 6.35, 7.1), pull = seg(t, 2.6, 5.4, E.sine) * (1 - say), turn = seg(t, 7.9, 8.4), go = seg(t, 8.2, 11, E.sine);
  const jit = pull * 3; cam = { x: Math.sin(t * 17) * jit + lerp(-20, 30, say), y: Math.cos(t * 21) * jit, z: 1.03 + .1 * pull + .05 * say, r: 0 };
  layer(.15, () => { sky([[0, '#05070f'], [.55, mix('#2a0a16', '#13264c', say)], [1, '#04060d']]); });
  // left: symbolic dark doorway / right: path of light
  const dk = 1 - say * .75;
  layer(.6, () => {
    A(dk, () => { glow(200, 960, 560, C.red, .5 + .12 * Math.sin(t * 5)); ctx.beginPath(); ctx.moveTo(60, 1310); ctx.lineTo(60, 820); ctx.arc(200, 820, 140, Math.PI, 0); ctx.lineTo(340, 1310); ctx.closePath(); ctx.fillStyle = lg(0, 680, 0, 1310, [[0, '#ff4a4a'], [.5, '#8e1220'], [1, '#2a0409']]); ctx.fill(); S(() => { ctx.clip(); for (let i = 0; i < 9; i++) glow(200 + Math.sin(t * 1.3 + i * 2) * 110, 1280 - ((t * 90 + i * 90) % 640), 120, i % 2 ? '#ff7a4a' : '#5a0210', .5); }); ctx.strokeStyle = '#ff5a5f'; ctx.lineWidth = 9; S(() => { ctx.shadowColor = C.red; ctx.shadowBlur = 40; ctx.stroke(); }); for (let i = 0; i < 6; i++) coin(120 + i * 32, 1130 + Math.sin(t * 2.4 + i) * 26 - i % 2 * 130, 24, Math.cos(t * 3 + i)); });
    A(.12 + .88 * say, () => { glow(905, 940, 620, C.gold, .65); rays(905, 900, 18, 800, .2, C.goldL, t * .05); ctx.beginPath(); ctx.moveTo(770, 1310); ctx.lineTo(770, 830); ctx.quadraticCurveTo(775, 730, 900, 650); ctx.quadraticCurveTo(1025, 730, 1030, 830); ctx.lineTo(1030, 1310); ctx.closePath(); ctx.fillStyle = lg(0, 650, 0, 1310, [[0, '#fff6d8'], [1, C.gold]]); ctx.fill(); ctx.strokeStyle = C.goldL; ctx.lineWidth = 8; ctx.stroke(); });
    ctx.fillStyle = lg(0, 1300, 0, 1800, [[0, '#181526'], [1, '#04060d']]); ctx.fillRect(-300, 1306, 1700, 1000); A(dk, () => poly([[70, 1306], [330, 1306], [560, 1900], [-300, 1900]], lg(0, 1306, 0, 1800, [[0, 'rgba(255,45,60,.38)'], [1, 'rgba(255,45,60,0)']]))); A(say, () => poly([[775, 1306], [1025, 1306], [1250, 1900], [200, 1900]], lg(0, 1306, 0, 1800, [[0, 'rgba(255,217,138,.6)'], [1, 'rgba(255,217,138,0)']])));
  });
  layer(.9, () => {
    const X = lerp(560, 850, go), Y = lerp(1420, 1350, go), s = lerp(1.16, .9, go);
    // tendrils of temptation
    for (let i = 0; i < 6; i++) { const L = pull * (1.02 - i * .03); if (L <= .02) continue; ctx.beginPath(); for (let j = 0; j <= 30; j++) { const q = j / 30 * L; const x = lerp(230, 480, q), y = lerp(900 + i * 66, 1070 + i * 42, q) + Math.sin(q * 9 + t * 4 + i * 1.3) * 34 * (1 - q * .4); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } S(() => { ctx.shadowColor = C.red; ctx.shadowBlur = 24; ctx.strokeStyle = rgba('#ff3b48', .85); ctx.lineWidth = 11 - i; ctx.lineCap = 'round'; ctx.stroke(); }); }
    if (turn < .5) { const hk = seg(t, 6.2, 6.75, E.back); man(X, Y, [s * (1 - turn), s], { t, col: '#4a7a86', look: lerp(-1, 0, say), hl: [lerp(-66, -138, hk), lerp(-196, -292, hk)], el: [lerp(-86, -100, hk), lerp(-252, -262, hk)], hr: [lerp(66, 20, say), lerp(-196, -262, say)], er: [84, -238] }); if (hk > .3) glow(X - 150 * s, Y - 300 * s, 150, C.goldL, .85 * hk); }
    else side(X, Y, s, POSE.stand, { t, w: t * 6, col: '#4a7a86' });
    if (say > 0) { const f = 1 - seg(t, 8.0, 8.8); A(f, () => { ctx.beginPath(); ctx.arc(X, Y - 230, 300 * E.out(say), 0, TAU); ctx.fillStyle = rgba(C.gold, .1); ctx.fill(); S(() => { ctx.shadowColor = C.gold; ctx.shadowBlur = 50; ctx.strokeStyle = rgba(C.goldL, .95); ctx.lineWidth = 8; ctx.stroke(); }); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * .5; line([[X + Math.cos(a) * 312 * say, Y - 230 + Math.sin(a) * 312 * say], [X + Math.cos(a) * 340 * say, Y - 230 + Math.sin(a) * 340 * say]], rgba(C.gold, .7), 5); } }); shock(X, Y - 230, (t - 6.5) / 1.1, C.goldL, 900, 14); burst(300, 1050, (t - 6.5) / 1.4, 40, '#ff4b55', 420, 3); }
  });
  // stop sign badge
  const b = pulse(t, 6.5, 6.8, 8.1, 8.5); A(b, () => at(560, 760, .8 + .2 * b, () => { circ(0, 0, 86, 'rgba(5,11,26,.9)'); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.stroke(); icon(5, 0, 0, 1.15, C.gold); }));
  dust(t, 55, say > .5 ? C.goldL : '#ff6a5a', .6, { vx: say > .5 ? 20 : -50 });
}

function p6(t, d) { // secret charity
  const cut = 5.25;
  if (t < cut) { // wide: quiet alley at night
    cam = { x: lerp(-50, 40, seg(t, 0, cut, E.sine)), y: 10, z: lerp(1.02, 1.2, seg(t, 0, cut, E.sine)), r: 0 };
    layer(.1, () => { sky([[0, '#040817'], [.7, '#142650'], [1, '#0a1226']]); stars(t, 100, 900, 1, 9); moon(800, 560, 62); });
    layer(.35, () => { for (let i = 0; i < 8; i++) { const h = 260 + rnd(i * 4) * 260; ctx.fillStyle = '#0f1c3c'; ctx.fillRect(i * 170 - 180, 1300 - h - 160, 165, h + 400); for (let j = 0; j < 3; j++) if (rnd(i * 7 + j) > .45) rr(i * 170 - 130 + j % 2 * 56, 1300 - h - 100 + j * 90, 28, 42, 12, rgba('#ffcf7a', .55)); } });
    layer(.65, () => { ctx.fillStyle = lg(0, 700, 0, 1360, [[0, '#1c2a50'], [1, '#131c38']]); ctx.fillRect(-300, 760, 560, 700); ctx.fillStyle = lg(700, 0, 1300, 0, [[0, '#24345f'], [1, '#141d3a']]); ctx.fillRect(700, 700, 800, 760); for (let r = 0; r < 9; r++) for (let i = 0; i < 6; i++) if (rnd(r * 9 + i) > .6) { ctx.fillStyle = 'rgba(255,255,255,.035)'; ctx.fillRect(720 + i * 74, 730 + r * 66, 60, 26); } rr(806, 1010, 170, 350, [80, 80, 0, 0], '#0b1226'); rr(820, 1026, 142, 334, [70, 70, 0, 0], '#4a3220'); circ(940, 1200, 8, C.gold); line([[700, 838], [750, 838]], '#6d5428', 7); line([[260, 878], [200, 878]], '#6d5428', 7); lantern(745, 900, .9, t, 1, 62); lantern(205, 930, .8, t, 3, 52); });
    layer(.85, () => { ctx.fillStyle = lg(0, 1350, 0, 1800, [[0, '#1c2747'], [1, '#060a18']]); ctx.fillRect(-300, 1352, 1700, 1000); for (let i = 0; i < 16; i++) ell(i * 90 - 120, 1400 + i % 3 * 46, 34, 9, 'rgba(255,255,255,.035)'); glow(735, 1390, 420, '#ffb347', .35, .3); });
    layer(.9, () => { // elderly man in need sits by the door
      side(850, 1430, 1.08, POSE.sit, { t, flip: 1, col: '#6f6552', beard: '#d8d4cc', hatC: '#9c8f78', hand: [58, -84], elbow: [14, -122] });
      const w = seg(t, 1.0, 3.6, E.sine), give = seg(t, 3.4, 4.2); const X = lerp(-80, 560, w); side(X, 1424, 1.18, POSE.stand, w < 1 ? { t, w: t * 5.4, col: '#26365f', hatC: '#e8e2d2' } : { t, col: '#26365f', hatC: '#e8e2d2', hand: [lerp(50, 116, give), lerp(-205, -172, give)], elbow: [lerp(20, 58, give), lerp(-235, -212, give)] });
      const bx = w < 1 ? X + 60 + Math.sin(t * 5.4) * 40 : X + lerp(66, 142, give) , by = 1424 - (w < 1 ? 190 : lerp(225, 184, give)); glow(bx, by, 90 + 90 * give, C.gold, .7); limb([[bx, by], [bx, by + 16]], [15, 25], '#b57d1e'); line([[bx - 12, by - 4], [bx + 12, by - 4]], '#f6c550', 5); });
    vign(.5);
  } else { // close-up: right hand gives, left hand unaware
    const q = t - cut; cam = { x: Math.sin(q * .5) * 14, y: 0, z: lerp(1.04, 1.18, seg(q, 0, 5, E.sine)), r: 0 };
    layer(.2, () => { sky([[0, '#04070f'], [.5, '#14224a'], [1, '#05070f']]); for (let i = 0; i < 12; i++) glow(rnd(i) * 1080 + Math.sin(q + i) * 14, 420 + rnd(i * 3) * 900, 60 + rnd(i * 5) * 70, i % 3 ? '#ffb347' : '#5b8fe0', .16); });
    glow(500, 1060, 640, C.gold, .5 + .08 * Math.sin(q * 3)); rays(500, 1060, 20, 800, .13, C.goldL, q * .06);
    layer(.9, () => {
      const e = seg(q, 0, .9, E.out), sk = '#c9946a', sd = '#a9754c', b = Math.sin(q * 1.8) * 6;
      // receiving cupped hands (from lower left)
      S(() => { ctx.translate(-160 * (1 - e), 60 * (1 - e) + b); const hand = (dx, dy, c, c2) => { limb([[-60 + dx, 1500 + dy], [150 + dx, 1345 + dy]], [92, 66], '#6f6552'); limb([[150 + dx, 1345 + dy], [205 + dx, 1306 + dy]], [70, 62], '#8d8168'); limb([[210 + dx, 1300 + dy], [330 + dx, 1262 + dy], [430 + dx, 1262 + dy]], [48, 60, 44], c); for (let i = 0; i < 4; i++) limb([[432 + dx, 1240 + i * 17 + dy], [512 + dx - i * 5, 1226 + i * 17 + dy], [570 + dx - i * 9, 1180 + i * 20 + dy]], [20, 18, 14], i % 2 ? c2 : c); limb([[318 + dx, 1226 + dy], [372 + dx, 1160 + dy], [418 + dx, 1140 + dy]], [28, 22, 17], c2); }; hand(46, -34, sd, mix(sd, '#000000', .1)); hand(0, 14, sk, mix(sk, sd, .5)); });
      // giving hand (from upper right)
      S(() => { ctx.translate(170 * (1 - e), -120 * (1 - e) - b * .7); limb([[1180, 560], [905, 752]], [120, 88], '#26365f'); limb([[905, 752], [856, 786]], [92, 84], '#e8e2d2'); limb([[850, 792], [745, 862], [668, 900]], [54, 66, 48], C.skin); for (let i = 3; i >= 0; i--) limb([[690 - i * 13, 858 + i * 20], [604 - i * 4, 912 + i * 19], [566 + i * 12, 976 + i * 10]], [23, 20, 16], i % 2 ? '#cf9b6f' : C.skin); limb([[742, 910], [676, 962], [622, 986]], [28, 23, 17], '#c48f63'); });
      for (let i = 0; i < 7; i++) { const f = (q * .95 + i / 7) % 1; if (q < .5 + i * .12) continue; const x = 590 - f * 110 + Math.sin(i * 9) * 16, y = 1000 + f * f * 215; A(f > .93 ? (1 - f) / .07 : 1, () => { glow(x, y, 60, C.gold, .5); coin(x, y, 25, Math.cos(q * 7 + i * 2)); }); }
      for (let i = 0; i < 5; i++) coin(400 + i * 27, 1206 + (i % 2) * 13 + b, 24, .8);
    });
    // left hand doesn't know
    const k = seg(q, .45, 1.1, E.back); if (q > .45) at(250, 800, Math.max(.01, k), () => { S(() => { ctx.shadowColor = '#000'; ctx.shadowBlur = 40; circ(0, 0, 152, '#0a1428'); }); ctx.strokeStyle = rgba(C.white, .6); ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.stroke(); ctx.setLineDash([]); A(.55, () => at(-4, 34, .82, () => { limb([[0, 105], [0, 40]], [40, 44], '#8a93a8'); for (let i = 0; i < 4; i++) limb([[-33 + i * 22, 10], [-40 + i * 26, -66 - (i === 1 || i === 2 ? 20 : 0)]], [14, 11], '#8a93a8'); limb([[34, 44], [74, 4]], [15, 11], '#8a93a8'); })); const z = seg(q, 2.0, 2.4); line([[-100 * z, 100 * z], [100 * z, -100 * z]], C.red, 13); text('BAAYAN HAATH', 0, 204, 36, C.white, { w: 700 }); A(seg(q, 2.0, 2.4), () => text('BE-KHABAR', 0, 254, 42, C.red, { w: 900, glow: C.red, blur: 24 })); });
  }
  dust(t, 40, C.goldL, .55);
}

function p7(t, d) { // alone, remembering Allah
  const cut = 5.95;
  if (t < cut) {
    cam = { x: lerp(40, -20, seg(t, 0, cut, E.sine)), y: lerp(-40, 30, seg(t, 0, cut)), z: lerp(1, 1.3, seg(t, 0, cut, E.sine)), r: 0 };
    layer(.1, () => { sky([[0, '#030718'], [.6, '#122a5c'], [1, '#0a1430']]); stars(t, 220, 1250, 1, 12); S(() => { ctx.translate(540, 600); ctx.rotate(-.5); for (let i = 0; i < 7; i++) glow(-600 + i * 200, Math.sin(i) * 20, 260, '#6d8ede', .13, .4); }); const sh = (t - 2.2) / 1; if (sh > 0 && sh < 1) line([[900 - sh * 620, 430 + sh * 240], [980 - sh * 620, 398 + sh * 240]], rgba('#ffffff', 1 - sh), 5); });
    layer(.3, () => mountains(1240, 210, 150, '#122350', 21)); layer(.45, () => mountains(1290, 130, 110, '#0e1a3c', 33));
    beam(540, -100, 60, 1400, 330, '#dfe9ff', .55 + .06 * Math.sin(t)); 
    layer(.8, () => { ctx.beginPath(); ctx.moveTo(-300, 1700); ctx.lineTo(-300, 1500); ctx.quadraticCurveTo(200, 1400, 540, 1384); ctx.quadraticCurveTo(880, 1400, 1400, 1510); ctx.lineTo(1400, 2300); ctx.lineTo(-300, 2300); ctx.fillStyle = lg(0, 1380, 0, 1750, [[0, '#1b2c56'], [1, '#050916']]); ctx.fill(); for (let i = 0; i < 46; i++) { const x = i * 28 - 60, y = 1388 + Math.pow((x - 540) / 540, 2) * 52; line([[x, y + 4], [x + Math.sin(t * 1.6 + i * .6) * 7, y - 14 - rnd(i) * 14]], '#1b2c56', 4); } poly([[400, 1386], [690, 1386], [716, 1408], [372, 1408]], '#7a1220'); line([[388, 1398], [702, 1398]], C.gold, 2.5); });
    layer(.85, () => { const k = seg(t, 2.6, 3.8); glow(540, 1250, 330, C.gold, .25 + .15 * Math.sin(t * 1.5)); side(560, 1398, 1.16, mixPose(POSE.sit, POSE.dua, k), { t, col: '#d9dfe9', hatC: '#ffffff' }); if (k > .5) glow(650, 1190, 120, C.goldL, .6 * k); });
    for (let i = 0; i < 18; i++) { const q = (t * .16 + rnd(i * 2)) % 1; circ(590 + Math.sin(t + i * 2) * (30 + q * 90), 1180 - q * 720, 2 + rnd(i) * 3.4, rgba(C.goldL, Math.sin(q * Math.PI) * .9)); }
    dust(t, 26, '#cfe0ff', .5);
  } else {
    const q = t - cut; cam = { x: 0, y: 0, z: lerp(1, 1.09, seg(q, 0, 5, E.sine)), r: 0 };
    layer(.2, () => { sky([[0, '#040818'], [.6, '#13265220'.slice(0, 7)], [1, '#060a18']]); stars(q + 9, 80, 1500, .55, 15); glow(860, 700, 760, '#ffb866', .42); rays(1000, 420, 16, 1300, .1, C.goldL, q * .03); });
    layer(.85, () => at(470, 1000, 1.0, () => {
      const br = Math.sin(q * 1.9) * 5; ctx.translate(0, br);
      // shoulders
      ctx.beginPath(); ctx.moveTo(-620, 900); ctx.bezierCurveTo(-520, 420, -330, 330, -150, 300); ctx.lineTo(120, 330); ctx.bezierCurveTo(260, 420, 330, 600, 360, 900); ctx.fillStyle = lg(-500, 0, 360, 0, [[0, '#47536d'], [.7, '#aab4c6'], [1, '#e8dcc0']]); ctx.fill();
      poly([[-170, 120], [90, 180], [120, 350], [-190, 330]], '#a87750');
      // head profile, looking down
      S(() => { ctx.rotate(.13); ctx.beginPath(); ctx.moveTo(-60, -330); ctx.bezierCurveTo(110, -345, 205, -250, 214, -130); ctx.bezierCurveTo(216, -100, 206, -88, 214, -66); ctx.bezierCurveTo(232, -20, 268, 14, 274, 34); ctx.bezierCurveTo(276, 52, 244, 58, 232, 62); ctx.bezierCurveTo(226, 74, 240, 88, 238, 100); ctx.bezierCurveTo(236, 112, 228, 114, 230, 124); ctx.bezierCurveTo(232, 146, 214, 160, 200, 176); ctx.bezierCurveTo(120, 230, -40, 220, -130, 150); ctx.bezierCurveTo(-270, 40, -270, -310, -60, -330); ctx.fillStyle = lg(-230, 0, 270, 0, [[0, '#9c6b45'], [.55, '#d09a6e'], [1, '#f3c795']]); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-108, -46); ctx.bezierCurveTo(-60, 40, 10, 60, 90, 66); ctx.bezierCurveTo(140, 62, 190, 60, 228, 72); ctx.bezierCurveTo(200, 88, 190, 98, 226, 116); ctx.bezierCurveTo(262, 170, 230, 270, 150, 300); ctx.bezierCurveTo(20, 320, -110, 230, -150, 110); ctx.closePath(); ctx.fillStyle = lg(-150, 0, 240, 0, [[0, '#140d0b'], [1, '#3a2820']]); ctx.fill(); for (let i = 0; i < 16; i++) line([[-90 + i * 19, 90 + (i % 3) * 20], [-74 + i * 18, 170 + (i % 4) * 22]], 'rgba(255,220,170,.07)', 3);
        ell(-104, -44, 40, 58, '#b27d54', .1); ell(-100, -40, 22, 36, '#8f5f3c', .1);
        // closed eye, brow
        ctx.beginPath(); ctx.moveTo(108, -88); ctx.quadraticCurveTo(140, -66, 180, -84); ctx.strokeStyle = '#2b1a14'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.stroke(); for (let i = 0; i < 5; i++) line([[122 + i * 13, -76 + (i - 2) * (i - 2) * -1.4], [120 + i * 14, -56 - (i - 2) * (i - 2) * 1.2]], '#2b1a14', 4); ctx.beginPath(); ctx.moveTo(92, -134); ctx.quadraticCurveTo(140, -166, 196, -136); ctx.lineWidth = 15; ctx.stroke();
        // cap
        ctx.beginPath(); ctx.moveTo(-246, -152); ctx.bezierCurveTo(-268, -420, -90, -446, 10, -436); ctx.bezierCurveTo(150, -424, 214, -330, 210, -196); ctx.quadraticCurveTo(0, -236, -246, -152); ctx.fillStyle = lg(-240, 0, 210, 0, [[0, '#8b93a5'], [.7, '#ece6d8'], [1, '#fff4d8']]); ctx.fill(); line([[-240, -160], [-90, -200], [60, -212], [206, -200]], C.gold, 9); for (let i = 0; i < 9; i++) circ(-190 + i * 46, -262 - Math.sin(i / 8 * Math.PI) * 46, 7, '#c9983e');
        // tears
        const path = k => { const P = [[150, -68], [146, -20], [138, 24], [150, 66]]; const s = clamp(k) * 3, i = Math.min(2, Math.floor(s)); return [lerp(P[i][0], P[i + 1][0], s - i), lerp(P[i][1], P[i + 1][1], s - i)]; };
        const g0 = seg(q, .5, 1.3); glow(150, -70, 60, '#dff0ff', .8 * g0);
        for (const t0 of [1.2, 2.6, 3.9]) { const k = (q - t0) / 1.15; if (k < 0) continue; const e = path(Math.min(1, E.in(clamp(k)) * .4 + clamp(k) * .6)); const tr = []; for (let j = 0; j <= 10; j++) tr.push(path(j / 10 * Math.min(1, k))); A(.55 * (1 - seg(k, 1.2, 2.2)), () => line(tr, '#e6f4ff', 5)); if (k < 1) { glow(e[0], e[1], 50, '#ffffff', .9); drop(e[0], e[1], .72, lg(0, -30, 0, 34, [[0, '#ffffff'], [1, '#8fc8ff']])); } }
      });
      // raised hands
      const h = seg(q, 0, 1, E.out); S(() => { ctx.translate(40 * (1 - h), 160 * (1 - h) - br * .6); for (const [dx, dy, c, c2] of [[64, -26, '#b27d54', '#a06f49'], [0, 0, '#dba67a', '#cb966a']]) { limb([[150 + dx, 720 + dy], [262 + dx, 500 + dy]], [96, 60], dx ? '#8a93a8' : '#d8d3c4'); limb([[270 + dx, 480 + dy], [322 + dx, 392 + dy], [356 + dx, 326 + dy]], [46, 58, 46], c); for (let i = 0; i < 4; i++) limb([[330 + i * 24 + dx, 318 + i * 9 + dy], [356 + i * 25 + dx, 244 + i * 12 + dy], [384 + i * 24 + dx, 188 + i * 18 + dy]], [19, 17, 13], i % 2 ? c2 : c); limb([[300 + dx, 372 + dy], [282 + dx, 306 + dy], [296 + dx, 268 + dy]], [22, 19, 14], c2); } });
      const dq = (q - 2.35) / .55; if (dq > 0 && dq < 1) A(seg(dq, 0, .15), () => { glow(236 + dq * 78, 222 + dq * dq * 150, 46, '#ffffff', .7); drop(236 + dq * 78, 222 + dq * dq * 150, .7, '#cfe8ff'); });
    }));
    for (let i = 0; i < 2; i++) { const r = (q - 2.9 - i * .35) / 1.6; if (r > 0 && r < 1) S(() => { ctx.translate(850, 1310); ctx.scale(1, .34); ctx.beginPath(); ctx.arc(0, 0, r * 380, 0, TAU); ctx.strokeStyle = rgba(C.goldL, 1 - r); ctx.lineWidth = 9 * (1 - r) + 1; ctx.stroke(); }); }
    glow(850, 1300, 330 * seg(q, 2.85, 3.6, E.out), C.gold, .5); dust(q, 50, C.goldL, .75, { vx: 10, vy: -34 });
  }
}
const vign = a => { const g = ctx.createRadialGradient(540, 960, 520, 540, 960, 1180); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };

// ---------- recap ----------
function recap(t, d) {
  cam = { x: 0, y: 0, z: 1 + .05 * seg(t, 0, d), r: 0 }; layer(.2, () => { sky([[0, '#050a18'], [.5, '#12264c'], [1, '#04070f']]); stars(t, 90, 1800, .7, 6); }); beam(540, -60, 130, 1980, 760, '#ffd98a', .5); rays(540, 0, 24, 1600, .08, C.goldL, t * .04);
  A(seg(t, .2, .8), () => { text('YEH HAIN WOH', 540, 270, 64, C.white, { w: 800 }); text('7 KHUSH NASEEB', 540, 362, 92, C.gold, { w: 900, glow: '#c98a1c', blur: 34 }); });
  const pos = [[195, 575], [540, 575], [885, 575], [195, 925], [540, 925], [885, 925], [540, 1275]];
  pos.forEach(([x, y], i) => { const t0 = .5 + i * .3, k = seg(t, t0, t0 + .5, E.back); if (t <= t0) return; const fl = Math.cos((1 - clamp(k)) * Math.PI * .5); at(x, y + Math.sin(t * 1.6 + i) * 5, [Math.max(.03, fl) * Math.max(.6, k), Math.max(.6, k)], () => { const hot = pulse(t, t0, t0 + .15, t0 + .4, t0 + 1); glow(0, 0, 260, C.gold, .25 + .5 * hot); rr(-155, -160, 310, 320, 30, lg(0, -160, 0, 160, [[0, '#142a56'], [1, '#070e20']])); ctx.strokeStyle = mix(C.gold, '#ffffff', hot); ctx.lineWidth = 4; ctx.stroke(); icon(i + 1, 0, -40, 1.35, C.gold); text(NAMES[i + 1][0], 0, 72, 30, C.white, { w: 700 }); text(NAMES[i + 1][1], 0, 112, 34, C.goldL, { w: 800 }); circ(118, -128, 34, C.red); text(String(i + 1), 118, -113, 42, C.white, { w: 900 }); }); });
  A(seg(t, 2.9, 3.5), () => at(540, 1560, 1, () => { rr(-400, -62, 800, 124, 26, 'rgba(5,11,26,.88)'); ctx.strokeStyle = rgba(C.gold, .8); ctx.lineWidth = 3; ctx.stroke(); text('SAHIH AL-BUKHARI 660', 0, -4, 46, C.gold, { w: 800 }); text('Rawi: Abu Hurairah (RA)', 0, 40, 30, C.white, { w: 500 }); }));
  dust(t, 60, C.goldL, .6);
}
// ---------- ending ----------
function ending(t, d) {
  const lightUp = seg(t, 6.9, 8.6, E.sine), go = seg(t, 7.3, 12, E.sine), dark = seg(t, 10, d, E.sine);
  cam = { x: Math.sin(t * .25) * 16, y: 0, z: lerp(1, 1.17, seg(t, 0, d, E.sine)), r: 0 };
  layer(.1, () => { sky([[0, '#040817'], [.5, mix('#12224a', '#27437c', lightUp)], [.64, mix('#2b3560', '#e09a55', lightUp)], [1, '#070b1a']]); stars(t, 130, 1000, 1 - .5 * lightUp, 17); });
  layer(.25, () => { glow(540, 1130, lerp(300, 900, lightUp), '#ffc772', .3 + .55 * lightUp); rays(540, 1130, 24, 1300, .2 * lightUp, C.goldL, t * .03); });
  // seven lights in the sky
  const pts = [[150, 720], [270, 600], [400, 520], [540, 490], [680, 520], [810, 600], [930, 720]];
  layer(.4, () => { pts.forEach(([x, y], i) => { const k = seg(t, 1.5 + i * .22, 2.1 + i * .22, E.back); if (k <= 0) return; glow(x, y, 130, C.gold, .65 + .15 * Math.sin(t * 2 + i)); at(x, y + Math.sin(t + i) * 5, Math.max(.01, k), () => { circ(0, 0, 50, 'rgba(8,16,34,.9)'); ctx.strokeStyle = C.gold; ctx.lineWidth = 3.5; ctx.stroke(); icon(i + 1, 0, 0, .62, C.gold); }); }); });
  layer(.4, () => { mountains(1230, 120, 130, mix('#101b3a', '#4a3a55', lightUp), 40); }); layer(.6, () => hills(1275, 20, .006, '#141c36', 2));
  layer(.8, () => { ctx.fillStyle = lg(0, 1290, 0, 1800, [[0, '#1a2344'], [1, '#04060f']]); ctx.fillRect(-300, 1290, 1700, 1000); const k = lightUp; poly([[528, 1290], [552, 1290], [lerp(560, 860, k), 1900], [lerp(520, 220, k), 1900]], lg(0, 1290, 0, 1850, [[0, rgba('#ffe3a0', .9 * k)], [1, rgba('#f2c05c', .12 * k)]])); for (let i = 0; i < 6; i++) { const z = ((i / 6 + t * .06) % 1), y = 1300 + z * z * 520; A(k * .5, () => line([[540 - 22 - z * 230, y], [540 + 22 + z * 230, y]], C.goldL, 1 + z * 4)); } });
  layer(.95, () => { const s = lerp(1.18, .62, go), y = lerp(1430, 1322, go); glow(540, y - 230 * s, 330 * s, C.gold, .16 + .35 * lightUp); man(540, y, s, { t, back: 1, col: '#5b84b8', walk: go > 0 ? t * 5.5 : 0 }); const q = pulse(t, 2.0, 2.6, 6.2, 6.9); A(q, () => { glow(540, 820, 210, C.red, .5); text('?', 540, 890 + Math.sin(t * 2) * 8, 210, C.white, { w: 900, glow: C.red, blur: 50 }); }); });
  dust(t, 60, C.goldL, .6); ctx.fillStyle = `rgba(2,4,10,${dark * .75})`; ctx.fillRect(0, 0, W, H);
}
function dua(t, d) {
  sky([[0, '#02040a'], [.5, '#0a1530'], [1, '#02040a']]); const a = seg(t, 0, 1, E.sine), f = 1 - seg(t, d - 1.3, d - .15, E.sine);
  A(f, () => {
    stars(t, 70, 1900, .5, 22); glow(540, 900, 820, C.gold, (.34 + .05 * Math.sin(t * 1.6)) * a); rays(540, 900, 28, 1100, .1 * a, C.goldL, t * .035);
    A(a, () => { ctx.beginPath(); ctx.arc(540, 900, 455 + 5 * Math.sin(t * 1.4), 0, TAU); ctx.strokeStyle = rgba(C.gold, .5); ctx.lineWidth = 3; ctx.stroke(); for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + i / 7 * TAU + t * .07; circ(540 + Math.cos(an) * 455, 900 + Math.sin(an) * 455, 9, C.goldL); glow(540 + Math.cos(an) * 455, 900 + Math.sin(an) * 455, 60, C.goldL, .8); } });
    [['ALLAH', 770, 118, C.red, .3], ['HUMEIN BHI IN MEIN', 868, 66, C.white, .7], ['SHAMIL FARMAYE.', 962, 80, C.white, 1.1]].forEach(([s, y, z, c, t0], i) => { const k = seg(t, t0, t0 + .8, E.out); A(k, () => at(540, y + (1 - k) * 30, 1, () => { text(s, 0, 0, z, c, { w: 900, glow: i ? 'rgba(242,192,92,.7)' : '#ff1f30', blur: 40, glow2: !i }); if (!i) shine(s, 0, 0, z, 900, (t * .35) % 1.7); })); });
    const m = seg(t, 3.2, 4.0, E.back); if (t > 3.2) at(540, 1100, Math.max(.01, m), () => { text('AMEEN', -46, 0, 96, C.gold, { w: 900, glow: '#e8a62a', blur: 50, glow2: 1 }); const b = 1 + .1 * Math.pow(Math.max(0, Math.sin(t * 4.4)), 4); glow(196, -34, 110, C.red, .6); heart(196, -34, .98 * b, C.red); shine('AMEEN', -46, 0, 96, 900, clamp((t - 4) / 1.2) * 1.2); });
    if (t > 3.2) burst(540, 1080, (t - 3.2) / 2, 34, C.goldL, 480, 5);
    A(seg(t, 1.8, 2.6) * .8, () => text('Sahih al-Bukhari 660  •  Abu Hurairah (RA)', 540, 1560, 32, '#d8cfb8', { w: 500 })); dust(t, 60, C.goldL, .7, { vy: -34 });
  });
  const bk = seg(t, d - 1.1, d - .2, E.sine); if (bk > 0) { ctx.fillStyle = `rgba(0,0,0,${bk})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- overlay: number card, title, dots ----------
function numCard(k, t) { // t local, full-screen stinger 0..1.75
  if (t > 1.95) return; const inn = seg(t, 0, .32, E.out), out = seg(t, 1.45, 1.95, E.in), odd = k % 2;
  S(() => {
    ctx.translate(odd ? 0 : 0, 0); ctx.beginPath(); // iris / diagonal opening alternate
    if (k % 3 === 1) { const R = 1250 * (1 - out); ctx.arc(540, 860, Math.max(0, R), 0, TAU); } else if (k % 3 === 2) { const x = out * 1700; ctx.moveTo(x - 400, -10); ctx.lineTo(1500, -10); ctx.lineTo(1500, H + 10); ctx.lineTo(x - 800, H + 10); } else { const h = (1 - out) * 1000; ctx.rect(0, 900 - h, W, h * 2 + 60); }
    ctx.clip(); ctx.fillStyle = lg(0, 0, W, H, [[0, '#060c1c'], [.5, '#12244c'], [1, '#060a16']]); ctx.fillRect(0, 0, W, H);
    rays(540, 860, 20, 1400, .16, C.gold, t * .25 * (odd ? 1 : -1)); glow(540, 860, 620, C.red, .35); stars(t, 60, 1900, .5, k);
    for (let i = 0; i < 7; i++) { const q = (t * 1.5 + rnd(i + k * 9)) % 1; line([[q * 1700 - 500, 200 + i * 240], [q * 1700 - 180, 200 + i * 240 - 60]], rgba(C.goldL, .25 * Math.sin(q * Math.PI)), 3); }
    const s = seg(t, .12, .62, E.back); at(540, 860, Math.max(.01, lerp(2.2, 1, clamp(s, 0, 1.15))), () => { S(() => { ctx.globalAlpha = clamp(s); ctx.beginPath(); ctx.arc(0, 0, 268, -Math.PI / 2, -Math.PI / 2 + TAU * k / 7 * seg(t, .3, 1.1)); ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.red; ctx.shadowBlur = 40; ctx.stroke(); ctx.shadowBlur = 0; circ(0, 0, 240, 'rgba(4,9,22,.85)'); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.stroke(); text(String(k), 0, 118, 330, C.white, { w: 900, glow: C.gold, blur: 44 }); }); });
    shock(540, 860, (t - .5) / .9, C.goldL, 900, 14); burst(540, 860, (t - .5) / 1.1, 34, C.goldL, 620, k);
    const w = seg(t, .52, .9, E.back); A(clamp(w), () => at(540, 1270, lerp(.6, 1, w), () => { text(NUMW[k], 0, 0, 128, C.red, { w: 900, glow: '#ff1f30', blur: 46, glow2: 1, ls: 5 }); shine(NUMW[k], 0, 0, 128, 900, clamp((t - .75) / .7) * 1.2, 5); }));
    A(1 - inn, () => { ctx.fillStyle = '#fff3d0'; ctx.fillRect(0, 0, W, H); });
  });
}
function hud(k, t, d) {
  const a = seg(t, 1.8, 2.3) * (1 - seg(t, d - .35, d - .05)); if (a <= 0) return;
  A(a, () => { const sl = (1 - seg(t, 1.8, 2.4, E.out)) * -60; S(() => { const g = lg(0, 0, 0, 560, [[0, 'rgba(2,4,12,.72)'], [1, 'rgba(2,4,12,0)']]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 560); }); text(NAMES[k][0], 70 + sl, 236, 76, C.white, { al: 'left', w: 800, glow: 'rgba(0,0,0,.8)', blur: 16 }); text(NAMES[k][1], 70 + sl, 322, 84, C.gold, { al: 'left', w: 900, glow: 'rgba(0,0,0,.8)', blur: 16 }); rr(70, 350, 96 * seg(t, 2.1, 2.8, E.out), 9, 4, C.red);
    at(962, 262, 1, () => { circ(0, 0, 58, 'rgba(5,11,26,.85)'); ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.strokeStyle = rgba(C.gold, .35); ctx.lineWidth = 7; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 58, -Math.PI / 2, -Math.PI / 2 + TAU * k / 7); ctx.strokeStyle = C.gold; ctx.stroke(); text(k + '/7', 0, 15, 42, C.white, { w: 800 }); }); });
}

// ---------- captions ----------
function captions(T, groups) {
  for (const g of groups) { if (T < g.s || T > g.e) continue;
    const inn = seg(T, g.s, g.s + .16, E.back), out = 1 - seg(T, g.e - .1, g.e); const base = 58, key = 68, gap = 21;
    const ws = g.w.map(w => { const ar = w.w === 'ﷺ', sz = w.k ? key : base; font(w.k ? 900 : 700, ar ? 74 : sz, ar ? 'Amiri' : 'Poppins'); const s = w.k ? w.w.toUpperCase() : w.w; return { ...w, str: s, ar, sz: ar ? 74 : sz, wd: ctx.measureText(s).width }; });
    let tot = ws.reduce((a, w) => a + w.wd + (w.k ? 26 : 0), 0) + gap * (ws.length - 1); const f = Math.min(1, 900 / tot), bw = tot + 76;
    A(clamp(inn) * out, () => at(540, 1520 + (1 - clamp(inn)) * 22, lerp(.88, 1, inn) * f, () => {
      S(() => { ctx.shadowColor = 'rgba(0,0,0,.75)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 10; rr(-bw / 2, -66, bw, 126, 28, 'rgba(4,9,22,.9)'); }); rr(-bw / 2, -66, bw, 126, 28); ctx.strokeStyle = rgba(C.gold, .6); ctx.lineWidth = 2.5; ctx.stroke();
      let x = -tot / 2; for (const w of ws) { const pw = w.wd + (w.k ? 26 : 0), cx = x + pw / 2; const said = T >= w.s - .03, act = said && T < w.e + .02, pop = said ? 1 + .06 * (1 - clamp((T - w.s) / .22)) * (act ? 1 : 0) : 1;
        at(cx, 0, pop, () => { if (w.k) { const lit = seg(T, w.s - .05, w.s + .12); if (lit > 0) S(() => { ctx.globalAlpha *= lit; ctx.shadowColor = '#ff1f30'; ctx.shadowBlur = act ? 40 : 24; rr(-pw / 2 + 2, -43, pw - 4, 82, 16, 'rgba(120,8,22,.5)'); ctx.strokeStyle = '#ff4552'; ctx.lineWidth = 3.5; ctx.stroke(); }); S(() => { ctx.globalAlpha *= lerp(.45, 1, lit); text(w.str, 0, 24, w.sz, mix('#ff6a74', '#ff4a56', lit), { w: 900, glow: 'rgba(255,31,48,.95)', blur: 18 * lit }); }); const q = (T - w.s) / .75; if (q > 0 && q < 1) shine(w.str, 0, 24, w.sz, 900, q); }
          else S(() => { ctx.globalAlpha *= said ? 1 : .42; text(w.str, 0, w.ar ? 26 : 21, w.sz, C.white, { w: 700, f: w.ar ? 'Amiri' : 'Poppins', glow: 'rgba(0,0,0,.9)', blur: 8 }); }); });
        x += pw + gap; } })); }
}

// ---------- master ----------
const P = [, p1, p2, p3, p4, p5, p6, p7];
let noise; function grain(i) { if (!noise) { noise = document.createElement('canvas'); noise.width = noise.height = 512; const q = noise.getContext('2d'), d = q.createImageData(512, 512); for (let j = 0; j < 512 * 512; j++) { const v = rnd(j * .731) * 255; d.data.set([v, v, v, 255], j * 4); } q.putImageData(d, 0, 0); } S(() => { ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .06; ctx.translate(-(i * 197 % 512), -(i * 311 % 512)); ctx.fillStyle = ctx.createPattern(noise, 'repeat'); ctx.fillRect(0, 0, W + 512, H + 512); }); }
function draw(i) {
  const T = i / TL.fps; let s = 0; while (s < TL.scenes.length - 2 && T >= TL.scenes[s + 1]) s++; const t = T - TL.scenes[s], d = TL.scenes[s + 1] - TL.scenes[s];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const up = fn => { S(() => { ctx.translate(0, -75); fn(); }); ctx.fillStyle = lg(0, 1560, 0, 1845, [[0, 'rgba(3,6,14,0)'], [1, 'rgba(3,6,14,1)']]); ctx.fillRect(0, 1560, W, H - 1560); };
  if (s === 0) hook(t, d); else if (s === 1) intro(t, d); else if (s < 9) { up(() => P[s - 1](t, d)); vign(.45); hud(s - 1, t, d); numCard(s - 1, t); } else if (s === 9) recap(t, d); else if (s === 10) up(() => ending(t, d)); else dua(t, d);
  // gold light-streak on plain cuts + mid-scene cuts
  const cuts = [16.6, 93.7, 99.0, TL.scenes[7] + 5.25, TL.scenes[8] + 5.95]; for (const c of cuts) { const q = (T - c + .3) / .6; if (q > 0 && q < 1) { const a = 1 - Math.abs(q - .5) * 2, x = lerp(-900, 1980, q); ctx.fillStyle = `rgba(4,8,20,${E.out(a) * .85})`; ctx.fillRect(0, 0, W, H); S(() => { ctx.globalCompositeOperation = 'screen'; ctx.translate(x, 960); ctx.rotate(.3); ctx.fillStyle = lg(-420, 0, 420, 0, [[0, 'rgba(255,200,100,0)'], [.5, `rgba(255,235,185,${a})`], [1, 'rgba(255,200,100,0)']]); ctx.fillRect(-420, -1500, 840, 3000); }); } }
  if (s >= 2 && s < 9 && t > d - .22 && s < 8) { ctx.fillStyle = `rgba(255,243,208,${E.in((t - d + .22) / .22)})`; ctx.fillRect(0, 0, W, H); }
  captions(T, TL.groups); if (T > .6 && T < 119.8) grain(i);
}
