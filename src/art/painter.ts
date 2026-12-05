/** Original illustration system. Every shape and texture is authored in this file. */
export type BuildingArt = { x: number; y: number; w: number; h: number; kind: string; name?: string; variant?: number };
export type HumanKind = 'player' | 'vampire' | 'feral' | 'ruth';
type Ctx = CanvasRenderingContext2D;

const TAU = Math.PI * 2;
function rng(seed: number) { let s = seed | 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) | 0; return (s >>> 0) / 4294967296; }; }
function ellipse(c: Ctx, x: number, y: number, rx: number, ry: number, color: string) { c.fillStyle = color; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
function line(c: Ctx, x: number, y: number, x2: number, y2: number, color: string, width = 1) { c.strokeStyle = color; c.lineWidth = width; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); }
function rect(c: Ctx, x: number, y: number, w: number, h: number, color: string) { c.fillStyle = color; c.fillRect(x, y, w, h); }
function poly(c: Ctx, points: number[][], fill: string, stroke?: string, width = 1) { c.beginPath(); points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); } }
function round(c: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.5; c.stroke(); } }

/** Cache this once. Roads and sidewalks intentionally belong to the map renderer. */
export function drawGround(c: Ctx, worldWidth: number, worldHeight: number, seed: number) {
  const random = rng(seed);
  rect(c, 0, 0, worldWidth, worldHeight, '#343d3b');
  for (let i = 0; i < worldWidth * worldHeight / 1300; i++) {
    const x = random() * worldWidth, y = random() * worldHeight;
    ellipse(c, x, y, 12 + random() * 55, 8 + random() * 30, ['#39433e', '#313a39', '#3c463e', '#303a36'][i % 4]);
  }
  for (let i = 0; i < worldWidth * worldHeight / 120; i++) {
    const x = random() * worldWidth, y = random() * worldHeight;
    const color = ['#4a5347', '#53594a', '#29332e', '#414c40', '#62614e'][i % 5];
    if (i % 7 === 0) {
      line(c, x - 3, y + 3, x, y - 4 - random() * 5, color);
      line(c, x, y + 3, x + 4, y - 1, color);
    } else rect(c, x, y, 1 + random() * 3, 1 + random() * 2, color);
  }
}

/** x and y are top-left. roofAlpha permits the shelter's roof to dissolve. */
export function drawBuilding(c: Ctx, b: BuildingArt, time: number, roofAlpha = 1) {
  const { x, y, w, h } = b;
  const random = rng(Math.floor(x * 37 + y * 11 + (b.variant || 0)));
  const shelter = ['shelter', 'home', 'abrigo'].includes(b.kind);
  const civic = ['lab', 'clinic', 'hospital', 'library', 'biblioteca', 'laboratory'].includes(b.kind);
  const shop = ['store', 'market', 'shop', 'mercado', 'pharmacy'].includes(b.kind);
  const roof = shelter ? '#546467' : civic ? '#566162' : shop ? '#655b50' : ['#606958', '#5b6260', '#72675c', '#5a626b'][(b.variant || 0) % 4];
  c.save();
  c.globalAlpha *= roofAlpha;
  poly(c, [[x - 6, y + 7], [x + w + 22, y + 19], [x + w + 26, y + h + 27], [x + 18, y + h + 24]], '#16201ed0');
  rect(c, x - 5, y - 5, w + 10, h + 17, '#202a29');
  rect(c, x - 2, y, w + 4, h + 8, shelter ? '#b5ab8b' : '#a1a18b');
  rect(c, x + 3, y + h, w - 6, 7, '#6e7565');
  for (let bx = x + 8; bx < x + w - 8; bx += 23) { line(c, bx, y + h, bx, y + h + 6, '#565f53'); }
  const porchW = Math.min(69, w * .34);
  rect(c, x + w / 2 - porchW / 2 - 4, y + h + 8, porchW + 8, 22, '#242f2a');
  rect(c, x + w / 2 - porchW / 2, y + h + 5, porchW, 22, '#696b57');
  line(c, x + w / 2 - porchW / 2, y + h + 12, x + w / 2 + porchW / 2, y + h + 12, '#a09b7a');
  line(c, x + w / 2 - porchW / 2, y + h + 20, x + w / 2 + porchW / 2, y + h + 20, '#444e42');
  if (shelter) {
    const glow = c.createRadialGradient(x + w / 2, y + h + 12, 2, x + w / 2, y + h + 12, 85);
    glow.addColorStop(0, '#eab15c36'); glow.addColorStop(1, '#eab15c00');
    c.fillStyle = glow; c.fillRect(x + w / 2 - 85, y + h - 73, 170, 170);
  }
  // Two slopes, ridge caps, gutters and individual shingles establish roof volume.
  rect(c, x - 5, y - 8, w + 10, h + 8, roof);
  poly(c, [[x - 5, y - 8], [x + w + 5, y - 8], [x + w - 13, y + h * .45], [x + 13, y + h * .45]], civic ? '#6b7674' : shelter ? '#6d7b79' : '#77806c');
  poly(c, [[x - 5, y + h], [x + w + 5, y + h], [x + w - 13, y + h * .45], [x + 13, y + h * .45]], '#27353632');
  for (let ry = y - 3, row = 0; ry < y + h; ry += 9, row++) {
    line(c, x - 3, ry, x + w + 3, ry, '#1f302c45');
    for (let rx = x + (row % 2 ? 4 : 15); rx < x + w; rx += 23) {
      line(c, rx, ry, rx, ry + 8, '#22322e48');
      if (random() > .52) line(c, rx + 2, ry + 1, Math.min(rx + 19, x + w), ry + 1, '#c3c4a51a');
    }
  }
  line(c, x + 12, y + h * .45 - 1, x + w - 12, y + h * .45 - 1, '#a4ada06b', 5);
  line(c, x + 12, y + h * .45 + 2, x + w - 12, y + h * .45 + 2, '#26373190', 2);
  line(c, x - 5, y + h + 1, x + w + 5, y + h + 1, '#253532', 4);
  line(c, x - 4, y - 8, x + w + 4, y - 8, '#a6b0a371', 2);
  // Weather marks, patches, leaf piles and gutters.
  for (let i = 0; i < Math.floor(w * h / 800); i++) {
    const px = x + 9 + random() * (w - 18), py = y + 3 + random() * (h - 12);
    rect(c, px, py, 3 + random() * 12, 2 + random() * 5, i % 3 === 0 ? '#8a8e6535' : '#17292325');
  }
  if (civic) {
    round(c, x + w * .65, y + h * .24, 34, 27, 2, '#8b9387', '#384943');
    for (let i = 0; i < 5; i++) line(c, x + w * .65 + 5, y + h * .24 + 5 + i * 4, x + w * .65 + 29, y + h * .24 + 5 + i * 4, '#4e5d54', 2);
    rect(c, x + w * .65 + 4, y + h * .24 + 27, 30, 4, '#1a282880');
  } else {
    rect(c, x + w * .73 + 4, y + h * .22 + 5, 18, 27, '#1b282781');
    rect(c, x + w * .73, y + h * .22, 19, 22, '#997d68');
    rect(c, x + w * .73 - 2, y + h * .22 - 3, 23, 8, '#beb092');
    rect(c, x + w * .73 + 3, y + h * .22 - 1, 13, 4, '#263330');
    line(c, x + w * .73, y + h * .22 + 10, x + w * .73 + 19, y + h * .22 + 10, '#675e50');
  }
  // Windows form warm, small accents underneath the eaves.
  for (const wx of [x + w * .19, x + w * .73]) {
    rect(c, wx - 2, y + h - 5, 26, 13, '#232f2b');
    rect(c, wx + 1, y + h - 3, 20, 8, shelter ? '#d9a65d' : '#566e6c');
    line(c, wx + 11, y + h - 4, wx + 11, y + h + 6, '#2d3d33', 2);
    if (shelter) {
      line(c, wx - 3, y + h - 3, wx + 25, y + h + 6, '#75674c', 5);
      line(c, wx - 3, y + h - 4, wx + 25, y + h + 5, '#ba9c69', 2);
    }
  }
  if (shop) {
    rect(c, x + w * .15, y + h - 2, w * .7, 11, '#8b7158');
    for (let aw = x + w * .15; aw < x + w * .85; aw += 14) rect(c, aw, y + h - 2, 7, 11, '#c0ad84');
    line(c, x + w * .15, y + h + 9, x + w * .85, y + h + 9, '#28382f', 2);
  }
  if (shelter) {
    ellipse(c, x + w * .50, y + h + 1, 3, 3, '#f0d698');
    const flicker = .84 + Math.sin(time * 4) * .08;
    c.globalAlpha *= flicker;
    line(c, x + 2, y + h + 15, x + w * .24, y + h + 15, '#8e976b', 2);
    for (let i = 0; i < 7; i++) ellipse(c, x + 5 + i * w * .033, y + h + 18, 2.8, 4, '#cbc5a0');
  }
  c.restore();
}

export function drawTree(c: Ctx, x: number, y: number, scale = 1, seed = 1) {
  const random = rng(seed);
  c.save(); c.translate(x, y); c.scale(scale, scale);
  ellipse(c, 12, 15, 36, 27, '#13221c65');
  line(c, 3, 18, 0, -12, '#252d25', 9);
  line(c, 0, 7, -20, -8, '#3c4231', 5); line(c, 0, 0, 21, -13, '#3c4231', 4);
  for (let i = 0; i < 13; i++) {
    const a = random() * TAU, d = random() * 25, r = 14 + random() * 9;
    const xx = Math.cos(a) * d, yy = Math.sin(a) * d;
    const points: number[][] = [];
    for (let j = 0; j < 9; j++) { const rad = r * (.78 + random() * .28); points.push([xx + Math.cos(j / 9 * TAU) * rad, yy + Math.sin(j / 9 * TAU) * rad]); }
    poly(c, points, ['#283b30', '#334638', '#3e503e', '#485842', '#536148'][i % 5], '#24382b66');
    for (let j = 0; j < 4; j++) { const lx = xx - r / 2 + random() * r, ly = yy - r / 2 + random() * r; line(c, lx, ly, lx + 4, ly - 2, '#8e987b40', 2); }
  }
  ellipse(c, -9, -11, 9, 5, '#75816235');
  c.restore();
}

export function drawCar(c: Ctx, x: number, y: number, angle: number, color = '#927b60') {
  c.save(); c.translate(x, y); c.rotate(angle);
  round(c, -32, -16, 75, 40, 8, '#12211d80');
  for (const tx of [-24, 21]) { round(c, tx, -20, 12, 8, 2, '#182522'); round(c, tx, 12, 12, 8, 2, '#182522'); }
  round(c, -36, -16, 73, 32, 7, '#26332e', '#1a2924');
  round(c, -34, -14, 69, 28, 5, color, '#b3ac8670');
  rect(c, 20, -12, 12, 24, '#c3b99422'); line(c, 21, -12, 21, 12, '#324137', 1.5);
  poly(c, [[-16, -12], [12, -12], [18, -8], [18, 8], [12, 12], [-16, 12], [-20, 8], [-20, -8]], '#3c534f', '#263c35');
  poly(c, [[10, -11], [16, -7], [16, 7], [10, 11]], '#72908a');
  poly(c, [[-15, -11], [-19, -7], [-19, 7], [-15, 11]], '#516e66');
  rect(c, -13, -11, 22, 22, color);
  line(c, -12, -9, 7, -9, '#d0cab450'); line(c, -12, 10, 7, 10, '#293e3640');
  line(c, -1, -14, -1, -11, '#374a3e'); line(c, -1, 11, -1, 14, '#374a3e');
  rect(c, -4, -15, 6, 2, '#d0c39e'); rect(c, -4, 13, 6, 2, '#d0c39e');
  round(c, 34, -11, 4, 7, 1, '#c8c3a5'); round(c, 34, 4, 4, 7, 1, '#a0a99b');
  rect(c, -36, -10, 3, 6, '#a05e49'); rect(c, -36, 5, 3, 6, '#a05e49');
  line(c, -37, -12, -37, 12, '#9e9e86', 2); line(c, 38, -11, 38, 11, '#a2a68e', 2);
  // Chips, cracked windscreen and a dented hood.
  line(c, 11, -9, 14, -1, '#c1cdb890'); line(c, 14, -1, 11, 4, '#c1cdb890');
  line(c, 25, 4, 29, 8, '#4a57443f', 2); rect(c, -27, -8, 5, 3, '#4d5442'); rect(c, 2, 4, 6, 2, '#685a46');
  c.restore();
}

export function drawHuman(c: Ctx, x: number, y: number, angle: number, kind: HumanKind, time: number, moving: boolean, hit = false) {
  const player = kind === 'player', ruth = kind === 'ruth', feral = kind === 'feral';
  const stride = moving ? Math.sin(time * (feral ? 17 : 11)) * 4 : Math.sin(time * 2) * .5;
  c.save(); c.translate(x, y);
  ellipse(c, 3, 5, player ? 15 : 14, 12, '#0c1c1a85');
  c.rotate(angle);
  const coat = hit ? '#d8a38a' : player ? '#ba9b60' : ruth ? '#928678' : feral ? '#6a7465' : '#626f71';
  const shadow = player ? '#6e6040' : ruth ? '#5d5750' : '#334c46';
  const skin = player ? '#d3b897' : ruth ? '#c9b7a1' : '#99a08d';
  // Boots emerge alternately beneath the coat.
  round(c, -10 + stride, -8, 11, 6, 2, '#252d2a');
  round(c, -10 - stride, 3, 11, 6, 2, '#252d2a');
  line(c, -8 + stride, -6, -3 + stride, -6, '#66715c', 1.5);
  line(c, -8 - stride, 5, -3 - stride, 5, '#66715c', 1.5);
  round(c, -11, -10, 20, 21, 6, shadow, '#25372d');
  round(c, -10, -10, 19, 18, 5, coat);
  line(c, -8, -7, -2, -8, player ? '#e0c18a' : '#a6af9560', 2);
  line(c, -7, 8, 6, 7, '#2e433b55', 2);
  // The backpack, shoulder seam and rolled sleeve keep Neville readable at small size.
  if (player) {
    round(c, -14, -7, 8, 14, 3, '#59644b', '#354333');
    line(c, -12, -6, -12, 6, '#a5a078', 1.5);
    line(c, -6, -9, 4, -6, '#574f3a', 2);
    line(c, -6, 8, 5, 5, '#574f3a', 2);
  }
  const reach = feral ? 8 : 4;
  round(c, 1 + stride * .2, -13, 13 + reach, 6, 3, shadow);
  round(c, 1 - stride * .2, 7, 13 + reach, 6, 3, coat);
  ellipse(c, 12 + reach, -10, 3.2, 3, skin); ellipse(c, 12 + reach, 10, 3.2, 3, skin);
  if (player) {
    // Ash stake and hand flashlight, authored shapes, no external sprites.
    line(c, 10, 10, 26, 9, '#332e23', 4);
    line(c, 10, 9, 25, 8, '#ceb888', 2);
    poly(c, [[25, 6], [31, 8], [25, 10]], '#e3d1a4');
    round(c, 11, -12, 11, 5, 1, '#33443b'); rect(c, 21, -12, 3, 5, '#cfca9c');
  }
  ellipse(c, 7, 0, 8.1, 7.6, '#26392e');
  ellipse(c, 8, 0, 7, 6.5, skin);
  ellipse(c, 4.5, -1, 6.4, 6.3, player ? '#4c4435' : ruth ? '#674d3e' : '#566555');
  ellipse(c, 2.7, -2, 3.5, 3.5, player ? '#65543c' : ruth ? '#8b6347' : '#788271');
  if (ruth) { ellipse(c, -1, 0, 6, 5.7, '#59483c'); ellipse(c, -5, 1, 4, 3, '#6c5140'); }
  if (!player && !ruth) { rect(c, 13, -3, 2, 1.5, '#da9b77'); rect(c, 13, 2, 2, 1.5, '#da9b77'); }
  if (player) line(c, 9, 5, 3, 7, '#674e34', 2);
  c.restore();
}

export function drawDog(c: Ctx, x: number, y: number, angle: number, time: number, moving: boolean) {
  c.save(); c.translate(x, y); ellipse(c, 2, 4, 14, 8, '#15251b75'); c.rotate(angle);
  const step = moving ? Math.sin(time * 15) * 3 : 0;
  line(c, -9, 0, -18, Math.sin(time * 9) * 5, '#6b6451', 3);
  for (const sy of [-1, 1]) { line(c, -7 + step * sy, sy * 3, -10 + step * sy, sy * 7, '#a39776', 3); line(c, 5 - step * sy, sy * 3, 8 - step * sy, sy * 7, '#a39776', 3); }
  ellipse(c, -2, 0, 12, 6, '#b0a282'); ellipse(c, -4, -1, 7, 4, '#5b5d4f');
  ellipse(c, 9, 0, 6.5, 5.2, '#baa583');
  poly(c, [[6, -3], [3, -8], [10, -5]], '#5f5b4c'); poly(c, [[6, 3], [3, 8], [10, 5]], '#5f5b4c');
  round(c, 11, -3, 7, 6, 2, '#c5b999'); ellipse(c, 18, 0, 2, 2.5, '#283a31');
  line(c, 5, -5, 5, 5, '#bc7754', 2); c.restore();
}

export function drawLoot(c: Ctx, x: number, y: number, kind: string, time: number) {
  c.save(); c.translate(x, y);
  const pulse = .65 + Math.sin(time * 2.3) * .12;
  c.strokeStyle = `rgba(210,191,133,${pulse * .4})`; c.lineWidth = 1; c.setLineDash([3, 5]); c.beginPath(); c.ellipse(0, 3, 17, 10, 0, 0, TAU); c.stroke(); c.setLineDash([]);
  ellipse(c, 2, 6, 12, 6, '#14251b80');
  const k = kind.toLowerCase();
  if (/wood|madeira|scrap|material/.test(k)) {
    for (let i = 0; i < 3; i++) { c.save(); c.rotate(-.3 + i * .25); rect(c, -11, -6 + i * 4, 24, 4, '#b29767'); line(c, -8, -4 + i * 4, 9, -4 + i * 4, '#dfc38970'); c.restore(); }
    line(c, -3, -8, -3, 8, '#546447', 2);
  } else if (/research|sample|science|amostra|pesquisa/.test(k)) {
    round(c, -8, -10, 15, 20, 2, '#b1b394', '#4e6955');
    rect(c, -6, -7, 11, 4, '#e1d9ad');
    for (let i = 0; i < 3; i++) line(c, -5, i * 3, 2, i * 3, '#6b7f67');
    round(c, 5, -7, 5, 15, 2, '#6a9990', '#bad0b1'); rect(c, 4, -8, 7, 3, '#b6b596');
  } else if (/med|health|cura/.test(k)) {
    round(c, -10, -7, 20, 15, 3, '#c1b9a1', '#6d7b65'); rect(c, -2, -4, 4, 10, '#9c654f'); rect(c, -5, -1, 10, 4, '#9c654f');
    line(c, -5, -10, 5, -10, '#a49d85', 2); line(c, -5, -10, -5, -7, '#a49d85', 2); line(c, 5, -10, 5, -7, '#a49d85', 2);
  } else if (/ammo|muni|bullet/.test(k)) {
    round(c, -10, -7, 20, 15, 2, '#6d7961', '#263c2e'); rect(c, -9, -7, 18, 4, '#959e79');
    for (let i = 0; i < 3; i++) { rect(c, -5 + i * 5, -1, 3, 7, '#d3b87e'); ellipse(c, -3.5 + i * 5, -1, 1.5, 2, '#dbcb9f'); }
  } else if (/garlic|alho/.test(k)) {
    for (let i = 0; i < 3; i++) { ellipse(c, -6 + i * 6, i % 2 * 4 - 1, 5, 6, '#ded6b3'); line(c, -6 + i * 6, -7, -5 + i * 6, -11, '#8a9773'); }
  } else {
    round(c, -9, -9, 17, 19, 3, '#92764d', '#4d5d42'); rect(c, -8, -3, 15, 8, '#acac7b'); ellipse(c, -.5, -9, 8, 3, '#b5b396'); ellipse(c, -.5, -9, 4, 1.5, '#75826a');
  }
  c.restore();
}

export function drawLamp(c: Ctx, x: number, y: number, time: number) {
  c.save();
  const pulse = .90 + Math.sin(time * 1.7 + x) * .04;
  const glow = c.createRadialGradient(x, y - 20, 2, x, y - 20, 68);
  glow.addColorStop(0, `rgba(240,192,105,${.18 * pulse})`); glow.addColorStop(.4, `rgba(238,178,92,${.08 * pulse})`); glow.addColorStop(1, 'rgba(238,178,92,0)');
  c.fillStyle = glow; c.fillRect(x - 68, y - 88, 136, 136);
  ellipse(c, x + 6, y + 6, 7, 4, '#10241980');
  line(c, x + 4, y + 5, x + 4, y - 20, '#1a2925', 5); line(c, x, y, x, y - 25, '#89907d', 3);
  line(c, x, y - 25, x - 9, y - 25, '#989d85', 3);
  round(c, x - 16, y - 29, 13, 8, 2, '#a4a488', '#374a36');
  rect(c, x - 14, y - 24, 9, 3, '#e5c98d'); c.restore();
}

/** Transparent vignette; call after world rendering and before the HUD. */
export function drawVignette(c: Ctx, w: number, h: number, night: number) {
  c.save();
  const g = c.createRadialGradient(w * .5, h * .48, h * .22, w * .5, h * .48, Math.max(w, h) * .68);
  g.addColorStop(0, 'rgba(8,17,20,0)'); g.addColorStop(.55, `rgba(8,17,20,${.08 + night * .12})`); g.addColorStop(1, `rgba(5,12,17,${.43 + night * .28})`);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.restore();
}
