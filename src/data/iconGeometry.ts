/**
 * Primitivas matemáticas puras para construção vetorial de precisão (viewBox 108×108).
 * Todas as coordenadas são geradas em ponto flutuante arredondado a 2 casas decimais
 * para garantir simetria, curvas suaves contínuas e zero distorção.
 */

const fmt = (n: number): string => {
  const rounded = Math.round(n * 100) / 100;
  return Object.is(rounded, -0) ? '0' : String(rounded);
};

/**
 * Converte uma lista fechada de pontos (x, y) em curvas cúbicas Bézier suaves
 * usando interpolação Catmull-Rom fechada. Mantém simetria exata em formas polares.
 */
function smoothClosedPath(points: Array<[number, number]>, tension = 1): string {
  const len = points.length;
  if (len < 3) return '';
  let d = `M ${fmt(points[0][0])} ${fmt(points[0][1])}`;
  for (let i = 0; i < len; i++) {
    const p0 = points[(i - 1 + len) % len];
    const p1 = points[i];
    const p2 = points[(i + 1) % len];
    const p3 = points[(i + 2) % len];

    const cp1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension;
    const cp1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension;
    const cp2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension;
    const cp2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension;

    d += ` C ${fmt(cp1x)} ${fmt(cp1y)}, ${fmt(cp2x)} ${fmt(cp2y)}, ${fmt(p2[0])} ${fmt(p2[1])}`;
  }
  return `${d} Z`;
}

/**
 * Superelipse de Lamé (continuidade de curvatura G2, ideal para ícones Material 3).
 * |x/rx|^n + |y/ry|^n = 1
 */
export function superellipsePath(
  cx: number,
  cy: number,
  rx: number,
  ry: number = rx,
  exponent = 4.6,
  samples = 64
): string {
  const pts: Array<[number, number]> = [];
  const p = 2 / exponent;
  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const x = cx + Math.sign(cos) * Math.pow(Math.abs(cos), p) * rx;
    const y = cy + Math.sign(sin) * Math.pow(Math.abs(sin), p) * ry;
    pts.push([x, y]);
  }
  return smoothClosedPath(pts, 1);
}

/**
 * Forma harmônica "Cookie / Trevo" inspirada no Material 3 Expressive.
 * r(θ) = baseR + amp * cos(lobes * (θ - phase))
 */
export function harmonicCookiePath(
  cx: number,
  cy: number,
  baseR: number,
  amp: number,
  lobes: number,
  phaseDeg = 0,
  samplesPerLobe = 10
): string {
  const samples = Math.max(48, lobes * samplesPerLobe);
  const phase = (phaseDeg * Math.PI) / 180;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const r = baseR + amp * Math.cos(lobes * (theta - phase));
    pts.push([cx + Math.cos(theta) * r, cy + Math.sin(theta) * r]);
  }
  return smoothClosedPath(pts, 1);
}

/**
 * Polígono regular com cantos circulares verdadeiros tangentes aos lados.
 */
export function roundedPolygonPath(
  cx: number,
  cy: number,
  radius: number,
  sides: number,
  cornerR: number,
  rotationDeg = 0
): string {
  const rot = (rotationDeg * Math.PI) / 180;
  const verts: Array<[number, number]> = [];
  for (let i = 0; i < sides; i++) {
    const angle = rot + (i / sides) * Math.PI * 2;
    verts.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
  }

  let d = '';
  for (let i = 0; i < sides; i++) {
    const prev = verts[(i - 1 + sides) % sides];
    const curr = verts[i];
    const next = verts[(i + 1) % sides];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y);
    const u1x = v1x / l1;
    const u1y = v1y / l1;

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l2 = Math.hypot(v2x, v2y);
    const u2x = v2x / l2;
    const u2y = v2y / l2;

    const dot = Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y));
    const halfAngle = Math.acos(dot) / 2;
    const tangentDist = Math.min(cornerR / Math.tan(halfAngle), l1 / 2, l2 / 2);
    const actualR = tangentDist * Math.tan(halfAngle);

    const startX = curr[0] + u1x * tangentDist;
    const startY = curr[1] + u1y * tangentDist;
    const endX = curr[0] + u2x * tangentDist;
    const endY = curr[1] + u2y * tangentDist;

    d += i === 0 ? `M ${fmt(startX)} ${fmt(startY)}` : ` L ${fmt(startX)} ${fmt(startY)}`;
    d += ` A ${fmt(actualR)} ${fmt(actualR)} 0 0 1 ${fmt(endX)} ${fmt(endY)}`;
  }
  return `${d} Z`;
}

/**
 * Arco circular exato (para ondas sonoras concêntricas, indicadores e retículos).
 * Ângulo 0° = direita (eixo +X), crescendo no sentido horário.
 */
export function arcPath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  const delta = ((endDeg - startDeg) % 360 + 360) % 360;
  const largeArc = delta > 180 ? 1 : 0;
  return `M ${fmt(x1)} ${fmt(y1)} A ${fmt(r)} ${fmt(r)} 0 ${largeArc} 1 ${fmt(x2)} ${fmt(y2)}`;
}

/**
 * Setor circular (fatia) exato para íris de câmera e segmentos cromáticos.
 */
export function sectorPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startDeg: number,
  endDeg: number
): string {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const ox1 = cx + outerR * Math.cos(s);
  const oy1 = cy + outerR * Math.sin(s);
  const ox2 = cx + outerR * Math.cos(e);
  const oy2 = cy + outerR * Math.sin(e);
  const ix1 = cx + innerR * Math.cos(e);
  const iy1 = cy + innerR * Math.sin(e);
  const ix2 = cx + innerR * Math.cos(s);
  const iy2 = cy + innerR * Math.sin(s);
  const largeArc = ((endDeg - startDeg) % 360 + 360) % 360 > 180 ? 1 : 0;
  return [
    `M ${fmt(ox1)} ${fmt(oy1)}`,
    `A ${fmt(outerR)} ${fmt(outerR)} 0 ${largeArc} 1 ${fmt(ox2)} ${fmt(oy2)}`,
    `L ${fmt(ix1)} ${fmt(iy1)}`,
    `A ${fmt(innerR)} ${fmt(innerR)} 0 ${largeArc} 0 ${fmt(ix2)} ${fmt(iy2)}`,
    'Z',
  ].join(' ');
}

/**
 * Pino de mapa construído por tangência geométrica exata entre círculo superior (cx, cy, r)
 * e ponta inferior arredondada (cx, apexY). Zero ondulação lateral.
 */
export function mapPinPath(cx: number, cy: number, r: number, apexY: number): string {
  const tipR = Math.max(1.2, r * 0.085);
  const effectiveApex = apexY - tipR;
  const d = effectiveApex - cy;
  const sinAlpha = Math.min(0.95, r / d);
  const cosAlpha = Math.sqrt(1 - sinAlpha * sinAlpha);

  const txRight = cx + r * cosAlpha;
  const tyRight = cy + r * sinAlpha;
  const txLeft = cx - r * cosAlpha;
  const tyLeft = cy + r * sinAlpha;

  // Pequena suavização tangente na ponta inferior
  const bxRight = cx + tipR * cosAlpha;
  const byRight = effectiveApex + tipR * sinAlpha * 0.45;
  const bxLeft = cx - tipR * cosAlpha;
  const byLeft = effectiveApex + tipR * sinAlpha * 0.45;

  return [
    `M ${fmt(txLeft)} ${fmt(tyLeft)}`,
    `A ${fmt(r)} ${fmt(r)} 0 1 1 ${fmt(txRight)} ${fmt(tyRight)}`,
    `L ${fmt(bxRight)} ${fmt(byRight)}`,
    `Q ${fmt(cx)} ${fmt(apexY)} ${fmt(bxLeft)} ${fmt(byLeft)}`,
    'Z',
  ].join(' ');
}

/**
 * Balão de mensagem circular com cauda inferior esquerda perfeitamente integrada e suave.
 */
export function chatBubblePath(cx: number, cy: number, r: number, tailSize = 11): string {
  const xStart = cx - r * 0.56;
  const yStart = cy + r * 0.828;
  const xEnd = cx - r * 0.86;
  const yEnd = cy + r * 0.51;
  const tailX = cx - r * 0.96 - tailSize * 0.14;
  const tailY = cy + r * 0.96 + tailSize * 0.1;

  return [
    `M ${fmt(xEnd)} ${fmt(yEnd)}`,
    `A ${fmt(r)} ${fmt(r)} 0 1 1 ${fmt(xStart)} ${fmt(yStart)}`,
    `L ${fmt(tailX + 1.8)} ${fmt(tailY - 0.5)}`,
    `Q ${fmt(tailX - 1.5)} ${fmt(tailY + 0.6)} ${fmt(tailX - 0.4)} ${fmt(tailY - 2.8)}`,
    'Z',
  ].join(' ');
}

/**
 * Ponto superior de interseção entre dois círculos (x0,y0,r0) e (x1,y1,r1).
 */
function upperCircleIntersection(
  x0: number,
  y0: number,
  r0: number,
  x1: number,
  y1: number,
  r1: number
): [number, number] {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const d = Math.hypot(dx, dy);
  const a = (r0 * r0 - r1 * r1 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r0 * r0 - a * a));
  const xm = x0 + (a * dx) / d;
  const ym = y0 + (a * dy) / d;
  // Escolhe sempre a interseção com menor Y (mais alta no sistema SVG)
  const p1y = ym + (h * dx) / d;
  const p2y = ym - (h * dx) / d;
  if (p1y <= p2y) {
    return [xm - (h * dy) / d, p1y];
  }
  return [xm + (h * dy) / d, p2y];
}

/**
 * Retorna 1 se o arco anti-horário (sweep=0 em SVG) de (x0,y0) até (x1,y1)
 * ao redor de (cx,cy) percorre mais de 180°.
 */
function ccwLargeArc(
  cx: number,
  cy: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): 0 | 1 {
  const a0 = Math.atan2(y0 - cy, x0 - cx);
  const a1 = Math.atan2(y1 - cy, x1 - cx);
  // Em coordenadas SVG (+Y para baixo), anti-horário reduz o ângulo
  const delta = ((a0 - a1) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  return delta > Math.PI ? 1 : 0;
}

/**
 * Nuvem arquitetônica exata de base perfeitamente horizontal.
 * Construída pelas interseções analíticas de três círculos tangentes à base reta,
 * com cálculo exato de large-arc-flag para cada arco circular.
 */
export function crispCloudPath(
  baseX: number,
  baseY: number,
  width: number,
  height: number
): string {
  const rLeft = Math.min(height * 0.34, width * 0.24);
  const rRight = Math.min(height * 0.3, width * 0.22);
  const rMain = Math.min(height * 0.54, width * 0.34);

  const c1x = baseX + rLeft;
  const c1y = baseY - rLeft;

  const c3x = baseX + width - rRight;
  const c3y = baseY - rRight;

  const c2x = baseX + width * 0.45;
  const c2y = baseY - height + rMain;

  const [i12x, i12y] = upperCircleIntersection(c1x, c1y, rLeft, c2x, c2y, rMain);
  const [i23x, i23y] = upperCircleIntersection(c2x, c2y, rMain, c3x, c3y, rRight);

  const laRight = ccwLargeArc(c3x, c3y, c3x, baseY, i23x, i23y);
  const laMain = ccwLargeArc(c2x, c2y, i23x, i23y, i12x, i12y);
  const laLeft = ccwLargeArc(c1x, c1y, i12x, i12y, c1x, baseY);

  return [
    `M ${fmt(c1x)} ${fmt(baseY)}`,
    `L ${fmt(c3x)} ${fmt(baseY)}`,
    `A ${fmt(rRight)} ${fmt(rRight)} 0 ${laRight} 0 ${fmt(i23x)} ${fmt(i23y)}`,
    `A ${fmt(rMain)} ${fmt(rMain)} 0 ${laMain} 0 ${fmt(i12x)} ${fmt(i12y)}`,
    `A ${fmt(rLeft)} ${fmt(rLeft)} 0 ${laLeft} 0 ${fmt(c1x)} ${fmt(baseY)}`,
    'Z',
  ].join(' ');
}

/**
 * Retângulo arredondado simétrico em string path (útil para clipPaths e composição).
 */
export function roundedRectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): string {
  const cr = Math.min(r, w / 2, h / 2);
  return [
    `M ${fmt(x + cr)} ${fmt(y)}`,
    `H ${fmt(x + w - cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x + w)} ${fmt(y + cr)}`,
    `V ${fmt(y + h - cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x + w - cr)} ${fmt(y + h)}`,
    `H ${fmt(x + cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x)} ${fmt(y + h - cr)}`,
    `V ${fmt(y + cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x + cr)} ${fmt(y)}`,
    'Z',
  ].join(' ');
}
