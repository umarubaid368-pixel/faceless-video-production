// ---------- core helpers ----------
const W = 1080, H = 1920, TAU = Math.PI * 2;
const cv = document.getElementById('c'); let ctx = cv.getContext('2d');
const C = { navy: '#0a1730', deep: '#050b1a', black: '#02040a', gold: '#f2c05c', goldL: '#ffe3a0', red: '#ff2d3c', dred: '#8e1220', white: '#f7f4ec', skin: '#d9a578', skinD: '#b98257' };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const E = { out: k => 1 - Math.pow(1 - k, 3), in: k => k * k * k, io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, sine: k => .5 - .5 * Math.cos(Math.PI * k), back: k => 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2) };
const seg = (t, a, b, e = E.io) => e(clamp((t - a) / (b - a)));
const pulse = (t, a, b, c, d) => seg(t, a, b, E.sine) * (1 - seg(t, c, d, E.sine));
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const mix = (h1, h2, k) => { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16); const f = s => Math.round(lerp(a >> s & 255, b >> s & 255, k)); return '#' + ((1 << 24) + (f(16) << 16) + (f(8) << 8) + f(0)).toString(16).slice(1); };
const S = fn => { ctx.save(); fn(); ctx.restore(); };
const at = (x, y, s, fn, r = 0) => S(() => { ctx.translate(x, y); if (r) ctx.rotate(r); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); });
const A = (a, fn) => { if (a <= .003) return; S(() => { ctx.globalAlpha *= clamp(a); fn(); }); };
const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (f) { ctx.fillStyle = f; ctx.fill(); } };
const ell = (x, y, rx, ry, f, r = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), r, 0, TAU); if (f) { ctx.fillStyle = f; ctx.fill(); } };
const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (f) { ctx.fillStyle = f; ctx.fill(); } };
const poly = (p, f) => { ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); if (f) { ctx.fillStyle = f; ctx.fill(); } };
const line = (p, c, w, cap = 'round') => { ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
const lg = (x0, y0, x1, y1, st) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
const glow = (x, y, r, col, a = 1, sy = 1) => { if (a <= 0 || r <= 0) return; S(() => { ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y); ctx.scale(1, sy); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); [[0, 1], [.15, .72], [.35, .36], [.6, .12], [.8, .035], [1, 0]].forEach(([o, k]) => g.addColorStop(o, rgba(col, a * k))); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r); }); };
const sky = st => { ctx.fillStyle = lg(0, 0, 0, H, st); ctx.fillRect(-300, -300, W + 600, H + 600); };
const font = (w, s, f = 'Poppins') => ctx.font = `${w} ${s}px ${f}`;
const text = (s, x, y, size, col, o = {}) => S(() => { font(o.w || 800, size, o.f); ctx.textAlign = o.al || 'center'; ctx.textBaseline = o.bl || 'alphabetic'; if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur || 30; } ctx.fillStyle = col; ctx.fillText(s, x, y); if (o.glow2) ctx.fillText(s, x, y); });

// camera with depth: layer(p) with p 0 (far) .. 1 (near)
let cam = { x: 0, y: 0, z: 1, r: 0 };
const layer = (p, fn) => S(() => { const z = 1 + (cam.z - 1) * p; ctx.translate(540, 1300); ctx.rotate(cam.r * p); ctx.scale(z, z); ctx.translate(-540 - cam.x * p, -1300 - cam.y * p); fn(); });

// ---------- atmosphere ----------
const stars = (t, n, yMax, a = 1, seed = 1) => { for (let i = 0; i < n; i++) { const x = rnd(i + seed * 50) * 1300 - 110, y = rnd(i * 3.3 + seed) * yMax, r = .8 + rnd(i * 7.7) * 2.1; circ(x, y, r, rgba('#fff6dc', a * (.25 + .6 * Math.abs(Math.sin(t * (.6 + rnd(i) * 1.6) + i))))); } };
const dust = (t, n, col, a = .6, o = {}) => { const vx = o.vx ?? 14, vy = o.vy ?? -26; for (let i = 0; i < n; i++) { const d = .4 + rnd(i * 5.1); const x = ((rnd(i * 1.7) * 1240 + t * vx * d + Math.sin(t * .9 + i) * 18) % 1240 + 1240) % 1240 - 80, y = ((rnd(i * 2.9) * 2000 + t * vy * d) % 2000 + 2000) % 2000 - 40; const r = (1.2 + rnd(i * 9.1) * 3.2) * d * (o.s || 1); circ(x, y, r, rgba(col, a * (.3 + .7 * Math.abs(Math.sin(t * 1.1 + i * 2.1))))); } };
const rays = (x, y, n, len, a, col, rot = 0, spread = .5) => S(() => { ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y); ctx.rotate(rot); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, len); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.28, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; for (let i = 0; i < n; i++) { const b = i / n * TAU, w = TAU / n * spread / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, len, b - w, b + w); ctx.fill(); } });
const beam = (x, y0, w0, y1, w1, col, a) => S(() => { ctx.globalCompositeOperation = 'screen'; for (let j = 0; j < 12; j++) { const k = 1 - j / 13, q = .13; poly([[x - w0 * k, y0], [x + w0 * k, y0], [x + w1 * k, y1], [x - w1 * k, y1]]); ctx.fillStyle = lg(0, y0, 0, y1, [[0, rgba(col, a * q)], [1, rgba(col, a * q * .12)]]); ctx.fill(); } });
const shock = (x, y, t, col, R = 700, w = 8) => { if (t <= 0 || t >= 1) return; ctx.beginPath(); ctx.arc(x, y, E.out(t) * R, 0, TAU); ctx.strokeStyle = rgba(col, (1 - t) * .8); ctx.lineWidth = w * (1 - t) + .5; ctx.stroke(); };
const burst = (x, y, t, n, col, R = 300, sd = 1) => { if (t <= 0 || t >= 1) return; for (let i = 0; i < n; i++) { const a = rnd(i * 3.1 + sd) * TAU, d = E.out(t) * R * (.35 + rnd(i * 5.7 + sd)); circ(x + Math.cos(a) * d, y + Math.sin(a) * d + t * t * 90, (2 + rnd(i) * 5) * (1 - t), rgba(col, 1 - t)); } };
const hills = (y, amp, f, col, sd = 0) => { ctx.beginPath(); ctx.moveTo(-300, H + 400); for (let x = -300; x <= W + 300; x += 14) ctx.lineTo(x, y - amp * (.5 + .5 * Math.sin(x * f + sd)) - amp * .45 * Math.sin(x * f * 2.3 + sd * 2)); ctx.lineTo(W + 300, H + 400); ctx.fillStyle = col; ctx.fill(); };
const mountains = (y, amp, step, col, sd) => { ctx.beginPath(); ctx.moveTo(-300, H + 400); let i = 0; for (let x = -300; x <= W + 300 + step; x += step) { ctx.lineTo(x, y - amp * (.25 + .75 * rnd(i + sd)) * (i % 2 ? 1 : .45)); i++; } ctx.lineTo(W + 300, H + 400); ctx.fillStyle = col; ctx.fill(); };
const moon = (x, y, r) => { glow(x, y, r * 5, '#cfe0ff', .35); S(() => { ctx.beginPath(); ctx.arc(x, y, r, .35 * Math.PI, 1.65 * Math.PI); ctx.bezierCurveTo(x - r * .35, y - r * .75, x - r * .35, y + r * .75, x + r * Math.cos(.35 * Math.PI), y + r * Math.sin(.35 * Math.PI)); ctx.fillStyle = '#f8efce'; ctx.fill(); }); };
const shadow = (x, y, rx, a = .5) => S(() => { ctx.translate(x, y); ctx.scale(1, .16); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); });

// ---------- characters ----------
const hull = (x1, y1, r1, x2, y2, r2) => { const d = Math.hypot(x2 - x1, y2 - y1); ctx.beginPath(); if (d <= Math.abs(r1 - r2) + .01) { r1 > r2 ? ctx.arc(x1, y1, r1, 0, TAU) : ctx.arc(x2, y2, r2, 0, TAU); } else { const a = Math.atan2(y2 - y1, x2 - x1), b = Math.acos((r1 - r2) / d); ctx.arc(x1, y1, r1, a + b, a - b + TAU); ctx.arc(x2, y2, r2, a - b, a + b); ctx.closePath(); } ctx.fill(); };
const limb = (p, r, f) => { ctx.fillStyle = f; for (let i = 0; i < p.length - 1; i++) hull(p[i][0], p[i][1], r[i], p[i + 1][0], p[i + 1][1], r[i + 1]); };
const handAt = (x, y, r, o) => { circ(x, y, r, o.skin || C.skin); };

const capShape = (o) => { // drawn at head centre, r=36
  if (o.hat === 'turban') { ctx.fillStyle = o.hatC || '#efe6d0'; ell(0, -20, 45, 24, o.hatC || '#efe6d0'); ell(3, -36, 33, 19, o.hatC || '#efe6d0'); line([[-40, -18], [0, -34], [36, -40]], 'rgba(120,90,40,.45)', 3); line([[-36, -8], [6, -22], [42, -26]], 'rgba(120,90,40,.45)', 3); }
  else if (o.hat === 'hair') { ctx.beginPath(); ctx.arc(0, -5, 38, Math.PI * .98, TAU * 1.01); ctx.quadraticCurveTo(20, -22, -10, -18); ctx.quadraticCurveTo(-30, -14, -38, 0); ctx.fillStyle = '#1d1512'; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-37, -8); ctx.bezierCurveTo(-38, -46, -18, -50, 0, -50); ctx.bezierCurveTo(18, -50, 38, -46, 37, -8); ctx.quadraticCurveTo(0, -17, -37, -8); ctx.fillStyle = o.hatC || '#f6f1e4'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-37, -10); ctx.quadraticCurveTo(0, -19, 37, -10); ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.stroke(); for (let i = -2; i <= 2; i++) circ(i * 13, -30 + Math.abs(i) * 2, 2.4, '#d9a441'); }
};
// front / back view. origin = feet centre, height ~ 420
function man(x, y, s, o = {}) {
  const t = o.t || 0, br = Math.sin(t * 2 + (o.ph || 0)) * 1.8, col = o.col || '#5b84b8', dk = mix(col, '#0a1226', .35), lt = mix(col, '#ffffff', .12), back = o.back, w = o.walk, step = w ? Math.sin(w) : 0, bob = w ? -Math.abs(Math.cos(w)) * 6 : 0;
  at(x, y, Array.isArray(s) ? s : [s, s], () => {
    if (!o.noSh) shadow(0, 2, 105, .55);
    const leg = o.leg || '#232c44';
    limb([[-24, -150], [-23, -10 - Math.max(0, step) * 20]], [19, 13], leg); limb([[24, -150], [23, -10 - Math.max(0, -step) * 20]], [19, 13], mix(leg, '#000000', .2));
    ell(-26, -5 - Math.max(0, step) * 20, 22, 10, '#14100e'); ell(26, -5 - Math.max(0, -step) * 20, 22, 10, '#14100e');
    ctx.translate(0, bob);
    const arm = (sd) => { const h = (sd < 0 ? o.hl : o.hr) || [sd * 74, -190], el = (sd < 0 ? o.el : o.er) || [sd * 82, -255]; limb([[sd * 52, -314 + br], el, h], [23, 21, 17], sd < 0 ? dk : col); limb([[lerp(el[0], h[0], .92), lerp(el[1], h[1], .92)], h], [18, 18], o.cuff || '#f1e8d2'); const a = Math.atan2(h[1] - el[1], h[0] - el[0]); limb([[h[0], h[1]], [h[0] + Math.cos(a) * 15, h[1] + Math.sin(a) * 15]], [13, 12], o.skin || C.skin); };
    if (o.armsBack || back) { arm(-1); arm(1); }
    // torso
    ctx.beginPath(); ctx.moveTo(-58, -326 + br); ctx.quadraticCurveTo(0, -348 + br, 58, -326 + br); ctx.quadraticCurveTo(74, -318 + br, 72, -290); ctx.lineTo(78 + step * 3, -112); ctx.quadraticCurveTo(0, -102, -78 + step * 3, -112); ctx.lineTo(-72, -290); ctx.quadraticCurveTo(-74, -318 + br, -58, -326 + br); ctx.closePath();
    ctx.fillStyle = lg(-78, 0, 78, 0, [[0, dk], [.42, col], [1, lt]]); ctx.fill();
    if (o.robe) { poly([[-58, -326], [-20, -336], [-34, -108], [-84, -108]], o.robe); poly([[58, -326], [20, -336], [34, -108], [84, -108]], mix(o.robe, '#ffffff', .08)); line([[-20, -334], [-34, -108]], C.gold, 5); line([[20, -334], [34, -108]], C.gold, 5); }
    if (!back) { if (!o.robe) { ctx.fillStyle = '#efe4c9'; ctx.fillRect(-8, -336 + br, 16, 150); for (let i = 0; i < 3; i++) circ(0, -300 + i * 42, 4, C.gold); } if (o.patch) { S(() => { ctx.translate(34, -165); ctx.rotate(.1); rr(-16, -16, 32, 32, 4, mix(col, '#000000', .35)); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#d9c9a0'; ctx.lineWidth = 2; ctx.strokeRect(-14, -14, 28, 28); }); } if (o.sash) { ctx.fillStyle = o.sash; ctx.fillRect(-76, -215, 152, 18); } }
    else { line([[0, -320], [0, -125]], rgba('#000000', .16), 3); }
    // head
    const hy = -386 + br * 1.2;
    limb([[0, -335 + br], [0, -352 + br]], [17, 17], o.skinD || C.skinD);
    at(o.look ? o.look * 4 : 0, hy, 1, () => {
      if (!back) { circ(-35, 4, 8, C.skinD); circ(35, 4, 8, C.skinD); ell(0, 0, 35, 41, o.skin || C.skin); const bc = o.beard === undefined ? '#2a1c16' : o.beard; if (bc) { ctx.beginPath(); ctx.moveTo(-35, 0); ctx.bezierCurveTo(-37, 46, -18, 58, 0, 60); ctx.bezierCurveTo(18, 58, 37, 46, 35, 0); ctx.quadraticCurveTo(28, 16, 15, 15); ctx.quadraticCurveTo(0, 9, -15, 15); ctx.quadraticCurveTo(-28, 16, -35, 0); ctx.fillStyle = bc; ctx.fill(); ell(o.look ? o.look * 5 : 0, 24, 9, 3.2, '#a8604a'); } ctx.beginPath(); ctx.moveTo(o.look ? o.look * 6 : 0, -4); ctx.lineTo((o.look ? o.look * 6 : 0) + 4, 9); ctx.strokeStyle = rgba('#8a5a38', .7); ctx.lineWidth = 3; ctx.stroke(); const lx = (o.look || 0) * 6; line([[-21 + lx, -9], [-9 + lx, -8]], '#33211a', 3.6); line([[9 + lx, -8], [21 + lx, -9]], '#33211a', 3.6); }
      else { ell(0, 0, 35, 40, '#241a16'); }
      capShape(o);
    });
    if (!o.armsBack && !back) { arm(-1); arm(1); }
  });
}
const POSE = {
  stand: { foot: [0, -6], knee: [6, -98], hip: [0, -188], neck: [6, -322], head: [12, -378], elbow: [30, -248], hand: [48, -262], ha: .12 },
  ruku: { foot: [0, -6], knee: [-6, -98], hip: [-30, -190], neck: [104, -214], head: [158, -212], elbow: [62, -148], hand: [10, -106], ha: 1.35 },
  sujood: { foot: [-88, -12], knee: [2, -18], hip: [-34, -120], neck: [84, -62], head: [130, -40], elbow: [78, -20], hand: [126, -8], ha: 1.95 },
  sit: { foot: [-84, -12], knee: [48, -24], hip: [-44, -58], neck: [-20, -196], head: [-10, -250], elbow: [2, -120], hand: [44, -64], ha: .25 },
  dua: { foot: [-84, -12], knee: [48, -24], hip: [-44, -58], neck: [-20, -196], head: [-8, -250], elbow: [22, -112], hand: [62, -176], ha: .3 },
};
const mixPose = (a, b, k) => { const o = {}; for (const q in a) o[q] = q === 'ha' ? lerp(a.ha, b.ha, k) : [lerp(a[q][0], b[q][0], k), lerp(a[q][1], b[q][1], k)]; return o; };
// side view, faces right
function side(x, y, s, P, o = {}) {
  const t = o.t || 0, br = Math.sin(t * 2 + (o.ph || 0)) * 1.6, col = o.col || '#e8e2d2', leg = o.leg || mix(col, '#0a1226', .28), dk = mix(col, '#0a1226', .32);
  const f = o.flip ? -1 : 1;
  at(x, y, [s * f, s], () => {
    if (!o.noSh) shadow((P.foot[0] + P.neck[0]) * .4, 2, 120, .55);
    const g = lg(-70, 0, 80, 0, [[0, dk], [.55, col], [1, mix(col, '#ffffff', .1)]]);
    const n = [P.neck[0], P.neck[1] + br];
    if (o.w !== undefined) { // walking legs + far arm
      const sw = Math.sin(o.w), b = Math.abs(Math.cos(o.w)) * -7;
      ctx.translate(0, b);
      const L = (ph, c) => { const q = Math.sin(ph), lift = Math.max(0, Math.cos(ph)) * 26; const fx = q * 52, kx = q * 26 + 12; limb([[0, -185], [kx, -98], [fx, -8 - lift - b]], [30, 24, 14], c); S(() => { ctx.translate(fx + 8, -5 - lift - b); ctx.rotate(-q * .25 + lift * .012); ell(2, 0, 25, 9, '#17110f'); }); };
      limb([[n[0], n[1] + 18], [-sw * 30, -245], [-sw * 46 + 12, -188]], [18, 16, 14], dk); handAt(-sw * 48 + 14, -178, 12, { skin: C.skinD });
      L(o.w + Math.PI, mix(leg, '#000000', .2)); L(o.w, leg);
      limb([[n[0], n[1] + 12], [P.hip[0], P.hip[1]], [sw * 10 + 4, -112]], [36, 46, 54], g);
    } else {
      limb([P.hip, P.knee, P.foot], [42, 28, 15], leg); ell(P.foot[0] + 14, P.foot[1] + 5, 24, 9, P.hip[1] < -150 ? '#17110f' : C.skinD);
      const th = [lerp(P.hip[0], P.knee[0], .78), lerp(P.hip[1], P.knee[1], .78)];
      limb([[n[0], n[1] + 10], P.hip, th], [37, 48, 40], g);
    }
    // head
    limb([n, [lerp(n[0], P.head[0], .5), lerp(n[1], P.head[1], .5)]], [18, 17], C.skinD);
    at(P.head[0], P.head[1] + br, 1, () => {
      ell(0, 0, 35, 40, C.skin); poly([[33, -6], [44, 8], [32, 12]], C.skin); circ(-6, 6, 7, C.skinD);
      if (o.beard !== null) { ctx.beginPath(); ctx.moveTo(-6, 12); ctx.bezierCurveTo(-4, 44, 14, 58, 34, 52); ctx.quadraticCurveTo(44, 36, 35, 20); ctx.quadraticCurveTo(20, 20, 8, 12); ctx.closePath(); ctx.fillStyle = o.beard || '#2a1c16'; ctx.fill(); }
      line([[18, -9], [30, -7]], '#33211a', 3.4);
      capShape(o);
    }, P.ha);
    // near arm
    if (o.w !== undefined && !o.hand) { const sw = Math.sin(o.w); limb([[n[0], n[1] + 18], [sw * 32 - 2, -245], [sw * 50 + 14, -188]], [20, 18, 15], mix(col, '#0a1226', .14)); handAt(sw * 52 + 17, -176, 12, {}); }
    else { const h = o.hand || P.hand, e = o.elbow || P.elbow; limb([[n[0], n[1] + 18], e, h], [21, 19, 15], mix(col, '#0a1226', .14)); const a = Math.atan2(h[1] - e[1], h[0] - e[0]); limb([h, [h[0] + Math.cos(a) * 16, h[1] + Math.sin(a) * 16]], [12, 11], C.skin); }
  });
}
// tiny crowd person
const mini = (x, y, s, i, k = 1, colr) => at(x, y, s, () => { const cs = ['#38547a', '#6b2f3c', '#4a5a66', '#7a6238', '#2f5c5c', '#574766']; const c = colr || cs[i % 6]; const f = i % 4 === 1; ell(0, 0, 26, 6, 'rgba(0,0,0,.35)'); poly(f ? [[-13, -70], [13, -70], [25, 0], [-25, 0]] : [[-17, -72], [17, -72], [20, -22], [-20, -22]], c); if (!f) { ctx.fillStyle = '#141a2b'; ctx.fillRect(-14, -24, 11, 24); ctx.fillRect(3, -24, 11, 24); } const sk = colr ? mix(colr, '#000000', .25) : C.skin; circ(0, -86, 14, sk); if (f) { ctx.beginPath(); ctx.arc(0, -86, 17, Math.PI * .85, Math.PI * 2.15); ctx.lineTo(16, -66); ctx.lineTo(-16, -66); ctx.fillStyle = mix(c, '#ffffff', .15); ctx.fill(); circ(0, -84, 10, sk); } else { ctx.beginPath(); ctx.arc(0, -89, 14.5, Math.PI, TAU); ctx.fillStyle = colr ? mix(colr, '#ff8a4a', .16) : i % 3 ? '#f1ebdc' : '#241a16'; ctx.fill(); } });

// ---------- props ----------
function mosque(s, o = {}) { // origin: bottom centre, ~ 760 wide
  const c = o.c || '#16284a', d = mix(c, '#000000', .35), l = mix(c, '#ffffff', .1), g = o.g || C.gold, lit = o.lit ?? 1;
  S(() => {
    ctx.scale(s, s);
    const minar = x => { ctx.fillStyle = lg(x - 26, 0, x + 26, 0, [[0, d], [.6, c], [1, l]]); ctx.fillRect(x - 24, -560, 48, 560); ctx.fillStyle = l; ctx.fillRect(x - 34, -420, 68, 14); ctx.fillRect(x - 34, -562, 68, 14); ctx.fillStyle = c; ctx.fillRect(x - 17, -640, 34, 80); rr(x - 9, -625, 18, 50, 9, rgba(C.goldL, .85 * lit)); ctx.beginPath(); ctx.moveTo(x - 22, -640); ctx.quadraticCurveTo(x - 20, -690, x, -725); ctx.quadraticCurveTo(x + 20, -690, x + 22, -640); ctx.fillStyle = g; ctx.fill(); line([[x, -725], [x, -752]], g, 4); circ(x, -757, 6, g); for (const y of [-500, -350, -220]) rr(x - 7, y, 14, 40, 7, rgba(C.goldL, .7 * lit)); };
    minar(-400); minar(400);
    const dome = (x, y, r) => { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.bezierCurveTo(x - r * 1.25, y - r * .75, x - r * .5, y - r * 1.15, x, y - r * 1.55); ctx.bezierCurveTo(x + r * .5, y - r * 1.15, x + r * 1.25, y - r * .75, x + r, y); ctx.closePath(); ctx.fillStyle = lg(x - r, 0, x + r, 0, [[0, mix(g, '#000000', .55)], [.6, mix(g, '#000000', .2)], [1, g]]); ctx.fill(); line([[x, y - r * 1.55], [x, y - r * 1.55 - 30]], g, 5); S(() => { ctx.translate(x, y - r * 1.55 - 44); ctx.rotate(-Math.PI / 2); ctx.beginPath(); ctx.arc(0, 0, 13, .3, TAU - .3); ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.stroke(); }); };
    dome(-250, -270, 74); dome(250, -270, 74);
    ctx.fillStyle = lg(-360, 0, 360, 0, [[0, d], [.5, c], [1, l]]); ctx.fillRect(-350, -270, 700, 270);
    ctx.fillStyle = c; ctx.fillRect(-160, -350, 320, 90); dome(0, -345, 142);
    ctx.fillStyle = l; ctx.fillRect(-360, -282, 720, 14); ctx.fillRect(-170, -358, 340, 12);
    const arch = (x, w, h, f) => { ctx.beginPath(); ctx.moveTo(x - w, 0); ctx.lineTo(x - w, -h); ctx.quadraticCurveTo(x - w, -h - w * .8, x, -h - w * 1.35); ctx.quadraticCurveTo(x + w, -h - w * .8, x + w, -h); ctx.lineTo(x + w, 0); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
    for (const x of [-275, -175, 175, 275]) { arch(x, 34, 110, rgba(C.goldL, .75 * lit)); arch(x, 34, 110, 'rgba(120,60,10,.25)'); }
    arch(0, 78, 150, l); arch(0, 66, 145, '#fff0bf');
  });
}
const lantern = (x, y, s, t, i = 0, rope = 400) => { const sw = Math.sin(t * 1.3 + i) * .07; S(() => { ctx.translate(x, y); ctx.rotate(sw); line([[0, -rope], [0, 0]], '#6d5428', 3); ctx.scale(s, s); glow(0, 45, 190, '#ffb347', .55 + .08 * Math.sin(t * 7 + i)); poly([[-14, 0], [14, 0], [30, 24], [-30, 24]], '#a67c35'); poly([[-30, 24], [30, 24], [22, 78], [-22, 78]], '#ffd98a'); line([[-10, 24], [-7, 78]], '#a67c35', 3); line([[10, 24], [7, 78]], '#a67c35', 3); poly([[-22, 78], [22, 78], [10, 92], [-10, 92]], '#a67c35'); }); };
const heart = (x, y, s, f) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 34); ctx.bezierCurveTo(-62, -8, -34, -52, 0, -22); ctx.bezierCurveTo(34, -52, 62, -8, 0, 34); ctx.fillStyle = f; ctx.fill(); });
const drop = (x, y, s, f) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(6, -12, 20, 0, 20, 14); ctx.arc(0, 14, 20, 0, Math.PI); ctx.bezierCurveTo(-20, 0, -6, -12, 0, -30); ctx.fillStyle = f; ctx.fill(); });
const coin = (x, y, r, sq = 1) => { S(() => { ctx.translate(x, y); ctx.scale(Math.max(.12, Math.abs(sq)), 1); circ(0, 0, r, '#b57d1e'); circ(0, 0, r * .86, '#f6c550'); ctx.beginPath(); ctx.arc(0, 0, r * .6, 0, TAU); ctx.strokeStyle = '#b57d1e'; ctx.lineWidth = r * .1; ctx.stroke(); }); };
function icon(k, x, y, s, f) {
  at(x, y, s, () => {
    ctx.fillStyle = f; ctx.strokeStyle = f; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (k === 1) { line([[0, -40], [0, 38]], f, 6); line([[-42, -26], [42, -26]], f, 6); line([[-20, 40], [20, 40]], f, 7); circ(0, -42, 6, f); for (const d of [-40, 40]) { line([[d, -26], [d - 16, 8]], f, 3); line([[d, -26], [d + 16, 8]], f, 3); ctx.beginPath(); ctx.arc(d, 8, 18, 0, Math.PI); ctx.fill(); } }
    if (k === 2) { circ(32, 22, 11, f); limb([[-30, 28], [-14, -6], [20, 14]], [9, 14, 9], f); limb([[-30, 28], [2, 30]], [8, 7], f); line([[-48, 42], [50, 42]], f, 5); }
    if (k === 3) { ctx.fillRect(-32, 4, 64, 34); ctx.beginPath(); ctx.moveTo(-26, 4); ctx.bezierCurveTo(-34, -22, -8, -30, 0, -42); ctx.bezierCurveTo(8, -30, 34, -22, 26, 4); ctx.fill(); for (const d of [-46, 46]) { ctx.fillRect(d - 5, -26, 10, 64); poly([[d - 7, -26], [d + 7, -26], [d, -44]], f); } }
    if (k === 4) { for (const d of [-26, 26]) { circ(d, -6, 13, f); ctx.beginPath(); ctx.arc(d, 40, 24, Math.PI, TAU); ctx.fill(); } heart(0, -34, .38, f); }
    if (k === 5) { ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(36, -30); ctx.quadraticCurveTo(36, 22, 0, 44); ctx.quadraticCurveTo(-36, 22, -36, -30); ctx.closePath(); ctx.lineWidth = 7; ctx.stroke(); line([[-14, -14], [14, 14]], f, 7); line([[14, -14], [-14, 14]], f, 7); }
    if (k === 6) { circ(0, -22, 17, f); limb([[-44, 24], [-10, 26], [34, 12]], [9, 12, 6], f); limb([[-10, 30], [26, 26]], [10, 7], f); }
    if (k === 7) drop(0, 2, 1.25, f);
  });
}
