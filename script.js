/* ═══════════════════════════════════════════════════════
   THEOPHILUS KORIR · MULTIVERSAL PORTFOLIO · SCRIPT
═══════════════════════════════════════════════════════ */

/* ── CURSOR ─────────────────────────────────────────── */
const CUR = document.getElementById('cursor');
const TRL = document.getElementById('cursor-trail');
let mx = 0, my = 0, inRick = false;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  CUR.style.left = mx + 'px'; CUR.style.top = my + 'px';
  setTimeout(() => { TRL.style.left = mx + 'px'; TRL.style.top = my + 'px'; }, 80);
});

function updateCursorStyle() {
  const c = inRick ? '#39ff14' : 'rgba(0,255,247,1)';
  CUR.style.borderColor = c;
  TRL.style.borderColor = inRick ? 'rgba(57,255,20,.22)' : 'rgba(0,255,247,.22)';
}

document.querySelectorAll('a,button,.pr,.rm-gadget,.scat-h,.rm-tcat-h,.clink,.rm-clink').forEach(el => {
  el.addEventListener('mouseenter', () => {
    CUR.style.width = '20px'; CUR.style.height = '20px';
    CUR.style.background = inRick ? 'rgba(57,255,20,.25)' : 'rgba(0,255,247,.25)';
  });
  el.addEventListener('mouseleave', () => {
    CUR.style.width = '12px'; CUR.style.height = '12px';
    CUR.style.background = 'transparent';
  });
});

/* ── STARFIELD (Cyberpunk background) ───────────────── */
const SC = document.getElementById('starfield');
const sx = SC.getContext('2d');
let stars = [];

function resizeStars() {
  SC.width = window.innerWidth; SC.height = window.innerHeight;
  stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * SC.width, y: Math.random() * SC.height,
    r: Math.random() * 1.5, a: Math.random(),
    spd: .002 + Math.random() * .006, drift: (Math.random() - .5) * .12
  }));
}
resizeStars();
window.addEventListener('resize', resizeStars);

function animStars() {
  sx.clearRect(0, 0, SC.width, SC.height);
  stars.forEach(s => {
    s.a += s.spd;
    const al = .3 + .7 * Math.abs(Math.sin(s.a));
    sx.beginPath(); sx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sx.fillStyle = `rgba(200,232,255,${al})`; sx.fill();
    s.x += s.drift;
    if (s.x < 0) s.x = SC.width;
    if (s.x > SC.width) s.x = 0;
  });
  requestAnimationFrame(animStars);
}
animStars();

/* ── R&M BACKGROUND STARS ───────────────────────────── */
const RBC = document.getElementById('rm-bg-cv');
const rbx = RBC.getContext('2d');
let rmStars = [];

function resizeRM() {
  RBC.width = window.innerWidth; RBC.height = window.innerHeight;
  rmStars = Array.from({ length: 180 }, () => ({
    x: Math.random() * RBC.width, y: Math.random() * RBC.height * .75,
    r: Math.random() * 1.8, a: Math.random(),
    spd: .001 + Math.random() * .004,
    col: Math.random() > .85 ? [200, 255, 150] : [255, 255, 200]
  }));
}
resizeRM();
window.addEventListener('resize', resizeRM);

function animRMBg() {
  rbx.clearRect(0, 0, RBC.width, RBC.height);
  rmStars.forEach(s => {
    s.a += s.spd;
    const al = .2 + .8 * Math.abs(Math.sin(s.a));
    rbx.beginPath(); rbx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    rbx.fillStyle = `rgba(${s.col[0]},${s.col[1]},${s.col[2]},${al})`; rbx.fill();
  });
  requestAnimationFrame(animRMBg);
}
animRMBg();

/* ── HERO 3D ORBITAL CANVAS (Cyberpunk) ─────────────── */
const HC = document.getElementById('hero-cv');
const hx = HC.getContext('2d');
let hW, hH, hparts = [], orings = [], onodes = [], ht = 0;

function resizeHero() {
  const p = HC.parentElement;
  hW = HC.width = p.offsetWidth; hH = HC.height = p.offsetHeight;
}
resizeHero();
window.addEventListener('resize', resizeHero);

hparts = Array.from({ length: 80 }, () => ({
  theta: Math.random() * Math.PI * 2, phi: Math.random() * Math.PI,
  r: 80 + Math.random() * 55, spd: (Math.random() - .5) * .008,
  sz: .5 + Math.random() * 1.5, br: .4 + Math.random() * .6
}));

orings = [
  { a: 0, b: .3, r: 110, spd: .006, col: [0, 255, 247], w: .7 },
  { a: Math.PI / 3, b: .6, r: 142, spd: -.004, col: [0, 128, 255], w: .5 },
  { a: Math.PI * .7, b: .2, r: 168, spd: .003, col: [255, 0, 170], w: .4 },
  { a: -Math.PI / 4, b: .8, r: 88, spd: -.009, col: [255, 170, 0], w: .5 }
];

onodes = orings.map((ring, i) => ({
  ring: i, angle: Math.random() * Math.PI * 2,
  label: ['WavLM', 'React', 'PyTorch', 'FastAPI', 'Kotlin', 'DAPT'][i % 6],
  pulse: Math.random() * Math.PI * 2
}));

function drawHero() {
  hx.clearRect(0, 0, hW, hH);
  const cx = hW / 2, cy = hH / 2;
  ht += .012;

  // Core glow
  const cg = hx.createRadialGradient(cx, cy, 0, cx, cy, 55);
  cg.addColorStop(0, 'rgba(0,255,247,.18)'); cg.addColorStop(.5, 'rgba(0,128,255,.08)'); cg.addColorStop(1, 'rgba(0,0,0,0)');
  hx.beginPath(); hx.arc(cx, cy, 55, 0, Math.PI * 2); hx.fillStyle = cg; hx.fill();
  hx.beginPath(); hx.arc(cx, cy, 52, 0, Math.PI * 2);
  hx.strokeStyle = 'rgba(0,255,247,.25)'; hx.lineWidth = 1; hx.stroke();

  // Orbit rings + nodes
  orings.forEach((ring, i) => {
    ring.a += ring.spd;
    const ca = Math.cos(ring.a), sa = Math.sin(ring.a), tf = .25 + ring.b * .4;
    hx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += .05) {
      const ex = cx + ring.r * Math.cos(a) * ca - ring.r * Math.sin(a) * sa * tf;
      const ey = cy + ring.r * Math.cos(a) * sa * .5 + ring.r * Math.sin(a) * ca * tf * .4;
      a === 0 ? hx.moveTo(ex, ey) : hx.lineTo(ex, ey);
    }
    hx.closePath();
    hx.strokeStyle = `rgba(${ring.col[0]},${ring.col[1]},${ring.col[2]},.3)`;
    hx.lineWidth = ring.w; hx.stroke();

    const nd = onodes[i]; nd.angle += ring.spd; nd.pulse += .05;
    const np = .6 + .4 * Math.sin(nd.pulse);
    const nx = cx + ring.r * Math.cos(nd.angle) * ca - ring.r * Math.sin(nd.angle) * sa * tf;
    const ny = cy + ring.r * Math.cos(nd.angle) * sa * .5 + ring.r * Math.sin(nd.angle) * ca * tf * .4;
    hx.beginPath(); hx.arc(nx, ny, 4 * np, 0, Math.PI * 2);
    hx.fillStyle = `rgba(${ring.col[0]},${ring.col[1]},${ring.col[2]},${np})`; hx.fill();
    hx.font = '9px Share Tech Mono,monospace';
    hx.fillStyle = `rgba(${ring.col[0]},${ring.col[1]},${ring.col[2]},${.7 * np})`;
    hx.fillText(nd.label, nx + 8, ny + 3);
  });

  // Particles
  hparts.forEach(p => {
    p.theta += p.spd;
    const px = cx + p.r * Math.sin(p.phi) * Math.cos(p.theta);
    const py = cy + p.r * Math.sin(p.phi) * Math.sin(p.theta) * .4;
    const df = .4 + .6 * (Math.sin(p.phi) * .5 + .5);
    hx.beginPath(); hx.arc(px, py, p.sz * df, 0, Math.PI * 2);
    hx.fillStyle = `rgba(200,232,255,${p.br * df * .7})`; hx.fill();
  });

  // Core sphere
  const sg = hx.createRadialGradient(cx - 8, cy - 8, 2, cx, cy, 30);
  sg.addColorStop(0, 'rgba(200,240,255,.9)'); sg.addColorStop(.4, 'rgba(0,200,220,.7)'); sg.addColorStop(1, 'rgba(0,80,120,.3)');
  hx.beginPath(); hx.arc(cx, cy, 30, 0, Math.PI * 2); hx.fillStyle = sg; hx.fill();

  // Lat lines
  for (let g = 0; g < 4; g++) {
    const ly = cy + (g - 1.5) * 14;
    if (Math.abs(ly - cy) < 30) {
      const hw = Math.sqrt(900 - (ly - cy) ** 2);
      hx.beginPath(); hx.moveTo(cx - hw, ly); hx.lineTo(cx + hw, ly);
      hx.strokeStyle = 'rgba(0,255,247,.2)'; hx.lineWidth = .5; hx.stroke();
    }
  }
  // Lon lines
  for (let l = 0; l < 4; l++) {
    hx.beginPath(); hx.ellipse(cx, cy, (l * 8) + 5, 30, ht * .2 + l * .4, 0, Math.PI * 2);
    hx.strokeStyle = 'rgba(0,255,247,.15)'; hx.lineWidth = .5; hx.stroke();
  }
  requestAnimationFrame(drawHero);
}
drawHero();

/* ── MINI PORTAL ANIMATION (R&M Contact) ────────────── */
const PMC = document.getElementById('portal-mini');
if (PMC) {
  PMC.width = 80; PMC.height = 80;
  const pmx = PMC.getContext('2d');
  let pt = 0;
  function animPortalMini() {
    pmx.clearRect(0, 0, 80, 80);
    const cx = 40, cy = 40;
    pmx.beginPath(); pmx.arc(cx, cy, 36, 0, Math.PI * 2);
    pmx.fillStyle = 'rgba(0,20,0,.8)'; pmx.fill();
    for (let arm = 0; arm < 4; arm++) {
      const off = (arm / 4) * Math.PI * 2;
      pmx.beginPath();
      for (let i = 0; i < 100; i++) {
        const prog = i / 100, angle = prog * Math.PI * 6 + off - pt * 3;
        const r = 36 * prog * .95, x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
        i === 0 ? pmx.moveTo(x, y) : pmx.lineTo(x, y);
      }
      pmx.strokeStyle = `rgba(57,255,20,${.7 - arm * .12})`; pmx.lineWidth = 1; pmx.stroke();
    }
    const ig = pmx.createRadialGradient(cx, cy, 0, cx, cy, 15);
    ig.addColorStop(0, 'rgba(200,255,150,.9)'); ig.addColorStop(.5, 'rgba(57,255,20,.3)'); ig.addColorStop(1, 'transparent');
    pmx.beginPath(); pmx.arc(cx, cy, 15, 0, Math.PI * 2); pmx.fillStyle = ig; pmx.fill();
    pt += .04;
    requestAnimationFrame(animPortalMini);
  }
  animPortalMini();
}

/* ── MATRIX STRIP ───────────────────────────────────── */
const MST = document.getElementById('mstrip');
const mtch = '01アイウエカキクサシスタチツテナニヌ';
setInterval(() => {
  let h = '';
  for (let i = 0; i < 5; i++) h += `<div style="position:absolute;top:${Math.random() * 100}%;opacity:${Math.random()}">${mtch[Math.floor(Math.random() * mtch.length)]}</div>`;
  MST.innerHTML = h;
}, 150);

/* ══════════════════════════════════════════════════════
   TRANSITION ENGINE
══════════════════════════════════════════════════════ */
const TC = document.getElementById('tc');
const tcx = TC.getContext('2d');
let switching = false;

function resizeTC() { TC.width = window.innerWidth; TC.height = window.innerHeight; }
resizeTC();
window.addEventListener('resize', resizeTC);

/* Draw the spaceship (faces left, mirrored scale) */
function drawShip(ctx, x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(-scale, scale);

  // Engine trail
  const tg = ctx.createLinearGradient(62, 0, 180, 0);
  tg.addColorStop(0, 'rgba(255,120,0,.9)'); tg.addColorStop(.4, 'rgba(255,60,0,.4)'); tg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.moveTo(64, -9); ctx.lineTo(180, 0); ctx.lineTo(64, 9); ctx.fillStyle = tg; ctx.fill();
  ctx.beginPath(); ctx.moveTo(66, -14); ctx.lineTo(150, -9); ctx.lineTo(66, -16); ctx.fillStyle = 'rgba(255,150,0,.25)'; ctx.fill();

  // Hull
  ctx.beginPath(); ctx.moveTo(-72, 0); ctx.quadraticCurveTo(-36, -22, 28, -15); ctx.quadraticCurveTo(58, -6, 66, 0); ctx.quadraticCurveTo(58, 6, 28, 15); ctx.quadraticCurveTo(-36, 22, -72, 0);
  ctx.fillStyle = '#0d1f3c'; ctx.fill(); ctx.strokeStyle = '#00fff7'; ctx.lineWidth = 1.5 / scale; ctx.stroke();

  // Top wing
  ctx.beginPath(); ctx.moveTo(-12, -15); ctx.lineTo(-32, -52); ctx.lineTo(-58, -17); ctx.lineTo(-12, -15);
  ctx.fillStyle = '#091428'; ctx.fill(); ctx.strokeStyle = '#0080cc'; ctx.lineWidth = 1 / scale; ctx.stroke();

  // Bottom wing
  ctx.beginPath(); ctx.moveTo(-12, 15); ctx.lineTo(-32, 52); ctx.lineTo(-58, 17); ctx.lineTo(-12, 15);
  ctx.fillStyle = '#091428'; ctx.fill(); ctx.strokeStyle = '#0080cc'; ctx.lineWidth = 1 / scale; ctx.stroke();

  // Cockpit dome
  ctx.beginPath(); ctx.ellipse(14, -4, 24, 11, .1, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,180,255,.35)'; ctx.fill(); ctx.strokeStyle = '#00e0ff'; ctx.lineWidth = 1 / scale; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(8, -7, 12, 5, .2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,240,255,.2)'; ctx.fill();

  // Panel lines
  ctx.beginPath(); ctx.moveTo(-52, -6); ctx.lineTo(18, -6); ctx.strokeStyle = 'rgba(0,255,247,.2)'; ctx.lineWidth = .5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-52, 6); ctx.lineTo(18, 6); ctx.stroke();

  // Engine
  ctx.beginPath(); ctx.ellipse(66, 0, 7, 5, 0, 0, Math.PI * 2); ctx.fillStyle = '#ff6600'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(66, 0, 4, 3, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffee88'; ctx.fill();

  // Nav lights
  ctx.beginPath(); ctx.arc(-62, -2, 3, 0, Math.PI * 2); ctx.fillStyle = '#ff4444'; ctx.fill();
  ctx.beginPath(); ctx.arc(-62, 2, 3, 0, Math.PI * 2); ctx.fillStyle = '#44ff88'; ctx.fill();

  ctx.restore();
}

/* Draw swirling portal */
function drawPortal(ctx, cx, cy, radius, t, isGreen) {
  const c1 = isGreen ? [57, 255, 20] : [0, 255, 247];
  const c2 = isGreen ? [20, 180, 0] : [0, 128, 255];

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = isGreen ? 'rgba(0,8,0,.97)' : 'rgba(0,0,18,.97)'; ctx.fill();

  for (let arm = 0; arm < 5; arm++) {
    const off = (arm / 5) * Math.PI * 2;
    ctx.beginPath();
    for (let i = 0; i < 280; i++) {
      const prog = i / 280, angle = prog * Math.PI * 8 + off - t * 3.5;
      const r = radius * prog * .96, x = cx + r * Math.cos(angle), y = cy + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${c1[0]},${c1[1]},${c1[2]},${.7 - arm * .1})`;
    ctx.lineWidth = Math.max(.5, 2.2 - arm * .3); ctx.stroke();
  }

  const ig = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * .38);
  ig.addColorStop(0, `rgba(${c2[0]},${c2[1]},${c2[2]},.9)`);
  ig.addColorStop(.5, `rgba(${c1[0]},${c1[1]},${c1[2]},.2)`);
  ig.addColorStop(1, 'transparent');
  ctx.beginPath(); ctx.arc(cx, cy, radius * .38, 0, Math.PI * 2); ctx.fillStyle = ig; ctx.fill();
  ctx.restore();
}

/* Draw old-school portal gun */
function drawPortalGun(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.roundRect(-90, -10, 110, 20, 5);
  ctx.fillStyle = '#909090'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-20, 10, 28, 40, 5);
  ctx.fillStyle = '#707070'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(-65, 0, 16, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(57,255,20,.85)'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(-68, -4, 7, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,255,150,.9)'; ctx.fill();
  ctx.beginPath(); ctx.roundRect(-12, 8, 12, 18, 3);
  ctx.fillStyle = '#333'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-40, -22, 30, 12, 3);
  ctx.fillStyle = '#606060'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/* Apply glitch scanline effect */
function glitchOverlay(ctx, W, H, intensity) {
  for (let g = 0; g < 8; g++) {
    const y = Math.random() * H, h = Math.random() * 20 + 2;
    const offset = (Math.random() - .5) * intensity;
    ctx.drawImage(TC, 0, y, W, h, offset, y, W, h);
  }
}

/* ── TRANSITION: Cyberpunk → Rick & Morty ─────────── */
/* Phase 0: Ship flies in from right
   Phase 1: Ship hovers briefly
   Phase 2: Green beam fires downward
   Phase 3: Green portal expands from beam impact
   Phase 4: Flash, universe swap, fade out            */
function transitionToRick(callback) {
  TC.style.opacity = '1'; TC.style.pointerEvents = 'all';
  const W = TC.width, H = TC.height;
  let shipX = W + 120, shipT = 0, phase = 0, beamLen = 0, portalR = 0, portalT = 0, flashA = 0, called = false;
  const maxR = Math.sqrt(W * W + H * H);
  const beamX = W * .52, beamImpactY = H * .62;

  function frame() {
    tcx.clearRect(0, 0, W, H);
    shipT += .016;

    if (phase === 0) { shipX -= 20; if (shipX < W * .55) phase = 1; }
    else if (phase === 1) { if (shipT > .4) { phase = 2; shipT = 0; } }
    else if (phase === 2) {
      beamLen = Math.min(beamImpactY - H * .32, beamLen + H * .045);
      if (beamLen >= beamImpactY - H * .32) { phase = 3; shipT = 0; }
    }
    else if (phase === 3) {
      portalT += .016; portalR = Math.min(maxR, portalR + 38);
      if (portalR > maxR * .45 && !called) { called = true; callback(); }
      if (portalR >= maxR) { phase = 4; flashA = 1; }
    }
    else if (phase === 4) {
      flashA = Math.max(0, flashA - .04);
      if (flashA <= 0) {
        tcx.clearRect(0, 0, W, H);
        TC.style.opacity = '0'; TC.style.pointerEvents = 'none';
        return;
      }
    }

    if (phase < 3) { tcx.fillStyle = 'rgba(0,0,0,.25)'; tcx.fillRect(0, 0, W, H); }
    if (phase <= 2) drawShip(tcx, shipX, H * .32, 1.5);

    // Green beam
    if (phase >= 2 && phase < 3) {
      const bg = tcx.createLinearGradient(beamX, H * .32, beamX, H * .32 + beamLen);
      bg.addColorStop(0, 'rgba(57,255,20,.9)'); bg.addColorStop(1, 'rgba(57,255,20,.2)');
      tcx.beginPath(); tcx.moveTo(beamX - 3, H * .32); tcx.lineTo(beamX + 3, H * .32);
      tcx.lineTo(beamX + 6, H * .32 + beamLen); tcx.lineTo(beamX - 6, H * .32 + beamLen);
      tcx.fillStyle = bg; tcx.fill();
    }

    if (phase >= 3) drawPortal(tcx, beamX, beamImpactY, portalR, portalT, true);
    if (phase === 3 && portalR < 150) drawShip(tcx, shipX, H * .32, 1.5);
    if (phase === 4) { tcx.fillStyle = `rgba(57,255,20,${flashA * .6})`; tcx.fillRect(0, 0, W, H); }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ── TRANSITION: Rick & Morty → Cyberpunk ─────────── */
/* Phase 0: Portal gun charges up (glow grows)
   Phase 1: Gun fires beam toward screen centre
   Phase 2: Cyan (cyberpunk) portal expands + glitch
   Phase 3: Flash, universe swap, fade out            */
function transitionToCyber(callback) {
  TC.style.opacity = '1'; TC.style.pointerEvents = 'all';
  const W = TC.width, H = TC.height;
  let phase = 0, gunT = 0, glowR = 0, portalR = 0, portalT = 0, flashA = 0, called = false;
  const maxR = Math.sqrt(W * W + H * H);
  const gunX = W * .15, gunY = H * .78, impactX = W * .5, impactY = H * .45;

  function frame() {
    tcx.clearRect(0, 0, W, H);
    gunT += .016;

    if (phase === 0) { glowR = Math.min(35, glowR + 2); if (glowR >= 35) { phase = 1; gunT = 0; } }
    else if (phase === 1) { if (gunT > .3) { phase = 2; gunT = 0; } }
    else if (phase === 2) {
      portalT += .016; portalR = Math.min(maxR, portalR + 40);
      if (portalR > maxR * .45 && !called) { called = true; callback(); }
      if (portalR >= maxR) { phase = 3; flashA = 1; }
    }
    else if (phase === 3) {
      flashA = Math.max(0, flashA - .04);
      if (flashA <= 0) {
        tcx.clearRect(0, 0, W, H);
        TC.style.opacity = '0'; TC.style.pointerEvents = 'none';
        return;
      }
    }

    tcx.fillStyle = 'rgba(0,0,0,.35)'; tcx.fillRect(0, 0, W, H);

    if (phase < 2) {
      const gg = tcx.createRadialGradient(gunX - 55, gunY, 0, gunX - 55, gunY, glowR * 2);
      gg.addColorStop(0, 'rgba(57,255,20,.6)'); gg.addColorStop(1, 'transparent');
      tcx.fillStyle = gg; tcx.beginPath(); tcx.arc(gunX - 55, gunY, glowR * 2, 0, Math.PI * 2); tcx.fill();
      drawPortalGun(tcx, gunX, gunY);
    }

    if (phase === 1) {
      tcx.beginPath(); tcx.moveTo(gunX - 90, gunY); tcx.lineTo(impactX, impactY);
      tcx.strokeStyle = 'rgba(57,255,20,.8)'; tcx.lineWidth = 3; tcx.stroke();
      tcx.strokeStyle = 'rgba(200,255,150,.4)'; tcx.lineWidth = 1; tcx.stroke();
    }

    if (phase >= 2) drawPortal(tcx, impactX, impactY, portalR, portalT, false);
    if (phase === 2 && portalR > maxR * .3 && portalR < maxR * .6) glitchOverlay(tcx, W, H, 30);
    if (phase === 3) { tcx.fillStyle = `rgba(0,255,247,${flashA * .5})`; tcx.fillRect(0, 0, W, H); }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ══════════════════════════════════════════════════════
   UNIVERSE SWITCHER
══════════════════════════════════════════════════════ */
const UCY = document.getElementById('u-cyber');
const URI = document.getElementById('u-rick');
const USW = document.getElementById('usw');
const SWTXT = document.getElementById('sw-txt');

function switchUniverse() {
  if (switching) return;
  switching = true;

  if (!inRick) {
    transitionToRick(() => {
      UCY.classList.remove('active'); URI.classList.add('active');
      inRick = true; updateCursorStyle();
      USW.classList.add('rick-mode');
      SWTXT.textContent = '◈ RETURN TO CYBERSPACE';
      document.title = 'Theophilus Korir · Dimension C-137-T';
      SC.style.display = 'none';
      // Re-run reveals for R&M sections
      document.querySelectorAll('#u-rick .reveal').forEach(el => {
        el.classList.remove('visible');
        setTimeout(() => obs.observe(el), 100);
      });
    });
    setTimeout(() => { switching = false; }, 4500);
  } else {
    transitionToCyber(() => {
      URI.classList.remove('active'); UCY.classList.add('active');
      inRick = false; updateCursorStyle();
      USW.classList.remove('rick-mode');
      SWTXT.textContent = '⬡ OPEN PORTAL — DIMENSION C-137';
      document.title = 'Theophilus Korir · AI Systems Engineer';
      SC.style.display = 'block';
    });
    setTimeout(() => { switching = false; }, 4500);
  }
}

/* ══════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════ */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: .1, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

/* ── SKILL BARS ─────────────────────────────────────── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sbar-f,.rm-sbar-f').forEach(bar => {
        const w = bar.getAttribute('data-width');
        setTimeout(() => bar.style.width = w + '%', 200);
      });
    }
  });
}, { threshold: .3 });
document.querySelectorAll('.sbars,.rm-sbars').forEach(el => barObs.observe(el));

/* ── ACCORDIONS ─────────────────────────────────────── */
function toggleCat(h) { h.parentElement.classList.toggle('open'); }
function rmToggleCat(h) { h.parentElement.classList.toggle('open'); }

/* ── NAV ACTIVE STATE ───────────────────────────────── */
const cyNavLinks = document.querySelectorAll('.cy-nav a');
const rmNavLinks = document.querySelectorAll('.rm-nav a');
window.addEventListener('scroll', () => {
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) cur = s.id;
  });
  cyNavLinks.forEach(a => { a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--cy-cyan)' : ''; });
  rmNavLinks.forEach(a => { a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--rm-green)' : ''; });
});
