import {
  roundedRectPath,
  sectorPath,
  superellipsePath,
} from '../data/iconGeometry';
import {
  BATCH4_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH4,
} from './craftedFoscoBatch4';
import {
  BATCH5_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH5,
} from './craftedFoscoBatch5';
import {
  BATCH6_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH6,
} from './craftedFoscoBatch6';
import {
  BATCH7_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH7,
} from './craftedFoscoBatch7';
import {
  BATCH8_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH8,
} from './craftedFoscoBatch8';
import {
  BATCH9_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH9,
} from './craftedFoscoBatch9';

export interface CraftedIconSpec {
  resourceName: string;
  pngFilename: string;
  name: string;
  packageName: string;
  batch: 'lote-03' | 'lote-04' | 'lote-05' | 'lote-06' | 'lote-07' | 'lote-08' | 'lote-09';
  previousIssue: string;
  researchSummary: string;
  geometryNote: string;
  palette: Array<{ name: string; hex: string }>;
}

/**
 * Gera o "G" geométrico oficial do Google (sem fonte) usando setores circulares exatos.
 */
function buildGoogleGMarkup(
  cx: number,
  cy: number,
  outerR: number,
  thickness: number,
  _clipId: string,
  monoColor?: string
): string {
  const innerR = outerR - thickness;
  const barHalf = thickness * 0.48;
  const barLeft = cx - innerR * 0.08;
  const barRightX = cx + Math.sqrt(Math.max(0, outerR * outerR - barHalf * barHalf));
  const barPath = `M ${barLeft.toFixed(2)} ${(cy - barHalf).toFixed(2)} L ${barRightX.toFixed(2)} ${(cy - barHalf).toFixed(2)} A ${outerR.toFixed(2)} ${outerR.toFixed(2)} 0 0 1 ${barRightX.toFixed(2)} ${(cy + barHalf).toFixed(2)} L ${barLeft.toFixed(2)} ${(cy + barHalf).toFixed(2)} Z`;

  if (monoColor) {
    return `<g>
      <path d="${sectorPath(cx, cy, outerR, innerR, -145, -45)}" fill="${monoColor}" />
      <path d="${sectorPath(cx, cy, outerR, innerR, 145, -145)}" fill="${monoColor}" />
      <path d="${sectorPath(cx, cy, outerR, innerR, 45, 145)}" fill="${monoColor}" />
      <path d="${sectorPath(cx, cy, outerR, innerR, -6, 45)}" fill="${monoColor}" />
      <path d="${barPath}" fill="${monoColor}" />
    </g>`;
  }

  return `<g>
    <path d="${sectorPath(cx, cy, outerR, innerR, 143, -143)}" fill="#FBBC05" />
    <path d="${sectorPath(cx, cy, outerR, innerR, -146, -42)}" fill="#EA4335" />
    <path d="${sectorPath(cx, cy, outerR, innerR, 42, 146)}" fill="#34A853" />
    <path d="${sectorPath(cx, cy, outerR, innerR, -7, 45)}" fill="#4285F4" />
    <path d="${barPath}" fill="#4285F4" />
  </g>`;
}

/**
 * 1. Gboard (com.google.android.inputmethod.latin)
 * Base de teclado em vidro fosco claro + teclas inferiores sutilmente rebaixadas
 * + "G" oficial 4 cores construído por setores circulares exatos.
 */
function renderGboard(edge = 1024, uid = 'gb'): string {
  const plate = roundedRectPath(13, 21, 82, 66, 16);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.28"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${roundedRectPath(17, 17, 78, 66, 16)}" fill="#CBD5E1" fill-opacity="0.45"/>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <rect x="13" y="66" width="82" height="21" fill="#CBD5E1" fill-opacity="0.42" clip-path="url(#${uid}-clip)"/>
  <line x1="13" y1="66" x2="95" y2="66" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.85" clip-path="url(#${uid}-clip)"/>
  <g fill="#94A3B8" fill-opacity="0.58">
    <rect x="22" y="72.5" width="9.5" height="6.5" rx="2.6"/>
    <rect x="34.5" y="72.5" width="39" height="6.5" rx="2.6"/>
    <rect x="76.5" y="72.5" width="9.5" height="6.5" rx="2.6"/>
  </g>
  <g fill="#CBD5E1" fill-opacity="0.62">
    <rect x="22" y="31" width="7" height="5.5" rx="2.2"/>
    <rect x="79" y="31" width="7" height="5.5" rx="2.2"/>
    <rect x="22" y="40.5" width="7" height="5.5" rx="2.2"/>
    <rect x="79" y="40.5" width="7" height="5.5" rx="2.2"/>
    <rect x="22" y="50" width="7" height="5.5" rx="2.2"/>
    <rect x="79" y="50" width="7" height="5.5" rx="2.2"/>
  </g>
  <circle cx="54" cy="43.5" r="19" fill="url(#${uid}-frost)"/>
  ${buildGoogleGMarkup(54, 43.5, 16.5, 5.4, `${uid}-gclip`)}
</svg>`;
}

/**
 * 2. Snapseed (com.niksoftware.snapseed)
 * Folha verde dobrada oficial (Nik/Google) em duas tonalidades harmônicas
 * sobre base clara em vidro fosco, com nervura central limpa e reflexo suave.
 */
function renderSnapseed(edge = 1024, uid = 'sn'): string {
  const base = superellipsePath(54, 54, 40, 40, 4.6);
  const leafFull =
    'M 30 78 C 25 56 36 33 77 24 C 74 56 61 77 33 80 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-leaf-lt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A3E635"/>
      <stop offset="100%" stop-color="#4ADE80"/>
    </linearGradient>
    <linearGradient id="${uid}-leaf-dk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <clipPath id="${uid}-lclip">
      <path d="${leafFull}"/>
    </clipPath>
  </defs>
  <path d="${base}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <path d="M 33 78 L 25 86" stroke="#15803D" stroke-width="5.2" stroke-linecap="round"/>
  <path d="${leafFull}" fill="url(#${uid}-leaf-lt)"/>
  <path d="M 77 24 C 74 56 61 77 33 80 L 30 78 C 44 63 60 44 77 24 Z" fill="url(#${uid}-leaf-dk)"/>
  <path d="M 33 78 C 47 61 61 44 75 27" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-opacity="0.72"/>
  <path d="M 45 64 L 41 48 M 55 52 L 53 38" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.45"/>
  <path d="M 52 57 L 65 56 M 61 46 L 71 45" fill="none" stroke="#DCFCE7" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.5"/>
  <path d="M 28 52 C 36 35 55 25 76 24 L 68 38 C 52 40 38 46 28 52 Z" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-lclip)"/>
</svg>`;
}

/**
 * 3. Dropbox (com.dropbox.android)
 * Cinco losangos isométricos exatos formando a caixa aberta oficial (#0061FE)
 * sem caixa externa, com dobra superior/lateral em vidro fosco translúcido.
 */
function renderDropbox(edge = 1024, uid = 'db'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-main" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2580FF"/>
      <stop offset="100%" stop-color="#0055E0"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#93C5FD" stop-opacity="0.16"/>
    </linearGradient>
  </defs>
  <!-- Aba traseira esquerda -->
  <polygon points="34.5,19 52.8,30.4 34.5,41.8 16.2,30.4" fill="#0061FE"/>
  <!-- Aba traseira direita -->
  <polygon points="73.5,19 91.8,30.4 73.5,41.8 55.2,30.4" fill="#0052D9"/>
  <!-- Aba frontal esquerda -->
  <polygon points="34.5,44.4 52.8,55.8 34.5,67.2 16.2,55.8" fill="url(#${uid}-main)"/>
  <!-- Aba frontal direita -->
  <polygon points="73.5,44.4 91.8,55.8 73.5,67.2 55.2,55.8" fill="#0061FE"/>
  <!-- Sobreposição sutil de vidro fosco na aba direita superior + frontal esquerda -->
  <polygon points="73.5,19 91.8,30.4 73.5,41.8 55.2,30.4" fill="url(#${uid}-frost)" stroke="#FFFFFF" stroke-width="0.65" stroke-opacity="0.55"/>
  <polygon points="34.5,44.4 52.8,55.8 34.5,67.2 16.2,55.8" fill="#FFFFFF" fill-opacity="0.16"/>
  <!-- Base inferior central (5º losango oficial) -->
  <polygon points="54,62.4 72.3,73.8 54,85.2 35.7,73.8" fill="#0061FE"/>
  <polygon points="54,62.4 72.3,73.8 54,85.2 35.7,73.8" fill="url(#${uid}-frost)" fill-opacity="0.65" stroke="#FFFFFF" stroke-width="0.65" stroke-opacity="0.5"/>
</svg>`;
}

/**
 * 4. Bluesky (xyz.blueskyweb.app)
 * Borboleta geométrica perfeitamente simétrica no azul oficial (#1185FE)
 * sem caixa externa, com dobra translúcida de vidro fosco na asa direita.
 */
function renderBluesky(edge = 1024, uid = 'bs'): string {
  const butterfly = `M 54 48.5
    C 48.5 36.2, 34.8 20.8, 22.4 20.8
    C 17.5 20.8, 15.6 25.0, 17.2 31.4
    C 18.7 37.6, 22.4 49.0, 24.4 52.8
    C 26.8 57.2, 33.8 58.6, 40.2 57.6
    C 31.2 59.4, 24.5 64.2, 29.8 72.8
    C 35.2 81.4, 41.6 86.2, 46.8 81.8
    C 50.6 78.5, 52.8 70.4, 54 64.2
    C 55.2 70.4, 57.4 78.5, 61.2 81.8
    C 66.4 86.2, 72.8 81.4, 78.2 72.8
    C 83.5 64.2, 76.8 59.4, 67.8 57.6
    C 74.2 58.6, 81.2 57.2, 83.6 52.8
    C 85.6 49.0, 89.3 37.6, 90.8 31.4
    C 92.4 25.0, 90.5 20.8, 85.6 20.8
    C 73.2 20.8, 59.5 36.2, 54 48.5 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2FA0FF"/>
      <stop offset="100%" stop-color="#0B6CE3"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.46"/>
      <stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.1"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${butterfly}"/>
    </clipPath>
  </defs>
  <path d="${butterfly}" fill="url(#${uid}-blue)"/>
  <rect x="54" y="14" width="44" height="78" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <line x1="54" y1="44" x2="54" y2="70" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.55" clip-path="url(#${uid}-clip)"/>
  <path d="M 18 28 C 28 24 44 36 54 49" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.38" clip-path="url(#${uid}-clip)"/>
</svg>`;
}

/**
 * 5. Gemini (com.google.android.apps.bard)
 * Estrela de quatro pontas arredondada oficial (2025/2026) nas 4 cores Google
 * (azul à direita, vermelho, amarelo e verde à esquerda), com halo em vidro fosco.
 */
function renderGemini(edge = 1024, uid = 'gm'): string {
  const star = `M 54 13.5
    C 56.2 13.5, 57.6 14.9, 58.6 18.6
    C 63.4 36.2, 71.8 44.6, 89.4 49.4
    C 93.1 50.4, 94.5 51.8, 94.5 54
    C 94.5 56.2, 93.1 57.6, 89.4 58.6
    C 71.8 63.4, 63.4 71.8, 58.6 89.4
    C 57.6 93.1, 56.2 94.5, 54 94.5
    C 51.8 94.5, 50.4 93.1, 49.4 89.4
    C 44.6 71.8, 36.2 63.4, 18.6 58.6
    C 14.9 57.6, 13.5 56.2, 13.5 54
    C 13.5 51.8, 14.9 50.4, 18.6 49.4
    C 36.2 44.6, 44.6 36.2, 49.4 18.6
    C 50.4 14.9, 51.8 13.5, 54 13.5 Z`;
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <radialGradient id="${uid}-blue" cx="76%" cy="50%" r="58%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="55%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-red" cx="30%" cy="22%" r="48%">
      <stop offset="0%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#EA4335" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-yellow" cx="20%" cy="54%" r="44%">
      <stop offset="0%" stop-color="#FBBC04"/>
      <stop offset="100%" stop-color="#FBBC04" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-green" cx="34%" cy="84%" r="48%">
      <stop offset="0%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#34A853" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${uid}-sclip">
      <path d="${star}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <path d="${star}" fill="#4285F4"/>
  <g clip-path="url(#${uid}-sclip)">
    <rect x="10" y="10" width="88" height="88" fill="url(#${uid}-red)"/>
    <rect x="10" y="10" width="88" height="88" fill="url(#${uid}-yellow)"/>
    <rect x="10" y="10" width="88" height="88" fill="url(#${uid}-green)"/>
    <rect x="10" y="10" width="88" height="88" fill="url(#${uid}-blue)"/>
    <circle cx="44" cy="40" r="30" fill="#FFFFFF" fill-opacity="0.16"/>
  </g>
</svg>`;
}

/**
 * 6. Microsoft Copilot (com.microsoft.copilot / officehubrow)
 * Fita dupla entrelaçada multicolorida oficial (azul/ciano/verde + âmbar/coral/rosa)
 * em silhueta livre, com brilho sutil de vidro fosco no cruzamento central.
 */
function renderCopilot(edge = 1024, uid = 'cp'): string {
  // Fita esquerda-superior em arco contínuo (azul -> ciano -> verde)
  const leftRibbon = `M 38 19
    C 21 19, 13 33, 17 50
    C 20 62, 29 69, 41 69
    C 48 69, 53 65, 56 58
    L 62 42
    C 65 34, 61 25, 52 21
    C 47 19.5, 42 19, 38 19 Z
    M 39 34
    C 45 34, 49 38, 46 45
    L 42 54
    C 40 58, 35 59, 31 55
    C 27 50, 27 41, 32 36
    C 34 34.6, 36.5 34, 39 34 Z`;

  // Fita direita-inferior em arco espelhado (âmbar -> coral -> magenta)
  const rightRibbon = `M 70 89
    C 87 89, 95 75, 91 58
    C 88 46, 79 39, 67 39
    C 60 39, 55 43, 52 50
    L 46 66
    C 43 74, 47 83, 56 87
    C 61 88.5, 66 89, 70 89 Z
    M 69 74
    C 63 74, 59 70, 62 63
    L 66 54
    C 68 50, 73 49, 77 53
    C 81 58, 81 67, 76 72
    C 74 73.4, 71.5 74, 69 74 Z`;

  // Ponte superior ligando os arcos (azul-violeta)
  const topCap = `M 38 19 C 52 19, 69 22, 79 36 C 83 41, 80 48, 73 49 C 66 50, 61 45, 57 38 C 52 29, 46 21, 38 19 Z`;
  // Ponte inferior ligando os arcos (amarelo-coral)
  const botCap = `M 70 89 C 56 89, 39 86, 29 72 C 25 67, 28 60, 35 59 C 42 58, 47 63, 51 70 C 56 79, 62 87, 70 89 Z`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-cool" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="${uid}-warm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="50%" stop-color="#F43F5E"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
    <linearGradient id="${uid}-top" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
    <linearGradient id="${uid}-bot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FACC15"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
  </defs>
  <path d="${topCap}" fill="url(#${uid}-top)"/>
  <path d="${botCap}" fill="url(#${uid}-bot)"/>
  <path d="${leftRibbon}" fill="url(#${uid}-cool)" fill-rule="evenodd"/>
  <path d="${rightRibbon}" fill="url(#${uid}-warm)" fill-rule="evenodd"/>
  <circle cx="54" cy="54" r="10.5" fill="#FFFFFF" fill-opacity="0.24" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.6"/>
</svg>`;
}

/**
 * 7. Pinterest (com.pinterest)
 * Círculo perfeito Pinterest Red (#E60023) com o "P" em formato de alfinete
 * desenhado em curvas Bézier precisas, mais leve plano fosco superior.
 */
function renderPinterest(edge = 1024, uid = 'pi'): string {
  const pCutout = `M 54.4 24.5
    C 37.8 24.5, 29.0 35.8, 29.0 46.8
    C 29.0 53.0, 32.1 58.6, 37.1 60.8
    C 38.0 61.2, 38.5 60.8, 38.8 59.8
    C 39.0 59.0, 39.8 55.6, 40.2 54.2
    C 40.4 53.4, 40.2 52.8, 39.6 52.0
    C 38.2 50.2, 37.2 47.7, 37.2 44.6
    C 37.2 37.0, 42.9 30.2, 52.6 30.2
    C 61.0 30.2, 66.2 35.6, 66.2 43.2
    C 66.2 52.0, 61.9 58.8, 56.2 58.8
    C 53.1 58.8, 50.8 56.2, 51.5 53.0
    C 52.4 49.2, 54.2 45.2, 54.2 42.4
    C 54.2 40.0, 52.9 38.0, 50.2 38.0
    C 47.0 38.0, 44.4 41.3, 44.4 45.8
    C 44.4 48.6, 45.4 50.5, 45.4 50.5
    L 41.2 68.4
    C 40.1 73.2, 40.8 79.4, 41.1 80.2
    C 41.3 80.8, 41.8 81.0, 42.1 80.5
    C 42.7 79.8, 48.6 72.2, 50.4 65.4
    L 52.0 59.4
    C 53.4 62.0, 57.3 64.2, 61.4 64.2
    C 72.8 64.2, 79.6 54.0, 79.6 42.2
    C 79.6 32.0, 70.6 24.5, 54.4 24.5 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F41232"/>
      <stop offset="100%" stop-color="#C8001D"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-red)"/>
  <circle cx="38" cy="34" r="34" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <path d="${pCutout}" fill="#FFFFFF" clip-path="url(#${uid}-clip)"/>
</svg>`;
}

/**
 * 8. Facebook Lite (com.facebook.lite)
 * Identidade invertida oficial: superelipse branca em vidro fosco
 * com o "f" minúsculo geométrico oficial no azul #0866FF.
 */
function renderFacebookLite(edge = 1024, uid = 'fl'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const fGlyph = `M 60.2 94
    V 59.5
    H 71.2
    L 73.2 47.0
    H 60.2
    V 39.2
    C 60.2 35.4, 61.6 32.8, 67.2 32.8
    H 73.8
    V 21.8
    C 72.0 21.5, 67.8 21.0, 62.6 21.0
    C 51.6 21.0, 44.8 27.6, 44.8 39.6
    V 47.0
    H 34.4
    V 59.5
    H 44.8
    V 94
    Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1877F2"/>
      <stop offset="100%" stop-color="#065AD8"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <circle cx="78" cy="28" r="32" fill="#DBEAFE" fill-opacity="0.55" clip-path="url(#${uid}-clip)"/>
  <path d="${fGlyph}" fill="url(#${uid}-blue)" clip-path="url(#${uid}-clip)"/>
</svg>`;
}

/**
 * 9. Zoom (us.zoom.videomeetings)
 * Círculo perfeito Zoom Blue (#2D8CFF) com a silhueta oficial da câmera de vídeo
 * (corpo com cantos assimétricos + lente trapezoidal direita).
 */
function renderZoom(edge = 1024, uid = 'zm'): string {
  const camBody =
    'M 23 45.5 A 9 9 0 0 1 32 36.5 H 55 A 10 10 0 0 1 65 46.5 V 66.5 A 5 5 0 0 1 60 71.5 H 33 A 10 10 0 0 1 23 61.5 Z';
  const camLens =
    'M 68.5 47.6 L 82.0 38.6 A 3.4 3.4 0 0 1 87.3 41.4 V 66.6 A 3.4 3.4 0 0 1 82.0 69.4 L 68.5 60.4 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B9DFF"/>
      <stop offset="100%" stop-color="#0B5CFF"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#E0F2FE" stop-opacity="0.06"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)"/>
  <circle cx="69" cy="34" r="35" fill="url(#${uid}-frost)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.45" clip-path="url(#${uid}-clip)"/>
  <path d="${camBody}" fill="#FFFFFF"/>
  <path d="${camLens}" fill="#FFFFFF" fill-opacity="0.96"/>
</svg>`;
}

/**
 * 10. TikTok (com.zhiliaoapp.musically)
 * Superelipse preta/grafite com a nota musical oficial e deslocamento cromático
 * exato em ciano (#25F4EE) e magenta (#FE2C55), sem usar fonte.
 */
function renderTikTok(edge = 1024, uid = 'tt'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const notePath = `M 59.5 23
    H 69.2
    C 70.0 31.4, 74.8 36.8, 82.8 37.8
    V 47.4
    C 77.6 47.2, 73.0 45.6, 69.2 42.8
    V 64.5
    C 69.2 76.2, 60.2 85.0, 48.6 85.0
    C 37.0 85.0, 28.2 76.2, 28.2 64.5
    C 28.2 53.0, 37.0 44.2, 48.6 44.2
    C 50.2 44.2, 51.8 44.4, 53.2 44.8
    V 54.6
    C 51.8 54.0, 50.2 53.8, 48.6 53.8
    C 42.6 53.8, 37.8 58.6, 37.8 64.5
    C 37.8 70.6, 42.6 75.4, 48.6 75.4
    C 54.8 75.4, 59.5 70.6, 59.5 63.8
    Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1A1D26"/>
      <stop offset="100%" stop-color="#050608"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="32" cy="28" r="42" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <path d="${notePath}" fill="#25F4EE" transform="translate(-3.1, -2.7)"/>
  <path d="${notePath}" fill="#FE2C55" transform="translate(3.1, 2.7)"/>
  <path d="${notePath}" fill="#FFFFFF"/>
</svg>`;
}

/**
 * 11. Google Tradutor (com.google.android.apps.translate)
 * Duas placas arredondadas sobrepostas em vidro fosco:
 * placa traseira clara com caractere geométrico "文" e placa frontal azul #4285F4 com "G".
 */
function renderGoogleTranslate(edge = 1024, uid = 'gt'): string {
  const backTile = roundedRectPath(40, 15, 53, 53, 12);
  const frontTile = roundedRectPath(15, 40, 53, 53, 12);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-back" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <linearGradient id="${uid}-front" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <clipPath id="${uid}-frontclip">
      <path d="${frontTile}"/>
    </clipPath>
  </defs>
  <path d="${backTile}" fill="url(#${uid}-back)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.9"/>
  <!-- Caractere geométrico "文" -->
  <g stroke="#475569" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <line x1="68.5" y1="25" x2="68.5" y2="30"/>
    <line x1="55" y1="31.5" x2="82" y2="31.5"/>
    <path d="M 75.5 32 C 74 42, 67 51, 56 56"/>
    <path d="M 61.5 35 C 64 43, 71 50, 81 55"/>
  </g>
  <!-- Dobra sutil de conexão entre os dois cartões -->
  <polygon points="40,68 68,68 68,40" fill="#1E3A8A" fill-opacity="0.24"/>
  <path d="${frontTile}" fill="url(#${uid}-front)"/>
  <circle cx="24" cy="48" r="28" fill="#FFFFFF" fill-opacity="0.16" clip-path="url(#${uid}-frontclip)"/>
  ${buildGoogleGMarkup(41.5, 66.5, 16.5, 5.2, `${uid}-gclip`, '#FFFFFF')}
</svg>`;
}

/**
 * 12. Google One (com.google.android.apps.subscriptions.red)
 * Numeral "1" geométrico oficial em quatro segmentos arredondados (azul, vermelho, amarelo e verde)
 * flutuando sobre halo translúcido em vidro fosco.
 */
function renderGoogleOne(edge = 1024, uid = 'go'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <clipPath id="${uid}-oneclip">
      <path d="M 61 16 C 65.8 16 69.6 19.8 69.6 24.6 V 83.4 C 69.6 88.2 65.8 92 61 92 C 56.2 92 52.4 88.2 52.4 83.4 V 38.6 L 40.6 48.2 C 36.8 51.2 31.3 50.6 28.3 46.8 C 25.3 43.0 25.9 37.5 29.7 34.5 L 54.4 18.2 C 56.4 16.7 58.7 16 61 16 Z"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <g clip-path="url(#${uid}-oneclip)">
    <!-- Haste principal azul -->
    <rect x="52.4" y="14" width="26" height="50" fill="#4285F4"/>
    <!-- Vermelho no canto superior do braço diagonal -->
    <polygon points="22,14 58,14 52.4,38 22,38" fill="#EA4335"/>
    <!-- Amarelo no ombro inferior esquerdo do braço -->
    <rect x="22" y="36" width="30.8" height="20" fill="#FBBC04"/>
    <!-- Verde na base vertical -->
    <rect x="46" y="61" width="32" height="36" fill="#34A853"/>
    <!-- Brilho translúcido em vidro fosco -->
    <circle cx="66" cy="30" r="22" fill="#FFFFFF" fill-opacity="0.18"/>
  </g>
</svg>`;
}

export const CRAFTED_FOSCO_ICONS: Record<string, (edge?: number) => string> = {
  ic_gboard: (edge = 1024) => renderGboard(edge),
  ic_snapseed: (edge = 1024) => renderSnapseed(edge),
  ic_dropbox: (edge = 1024) => renderDropbox(edge),
  ic_bluesky: (edge = 1024) => renderBluesky(edge),
  ic_gemini: (edge = 1024) => renderGemini(edge),
  ic_copilot: (edge = 1024) => renderCopilot(edge),
  ic_pinterest: (edge = 1024) => renderPinterest(edge),
  ic_facebook_lite: (edge = 1024) => renderFacebookLite(edge),
  ic_zoom: (edge = 1024) => renderZoom(edge),
  ic_tiktok: (edge = 1024) => renderTikTok(edge),
  ic_google_translate: (edge = 1024) => renderGoogleTranslate(edge),
  ic_google_one: (edge = 1024) => renderGoogleOne(edge),
  ...CRAFTED_FOSCO_BATCH4,
  ...CRAFTED_FOSCO_BATCH5,
  ...CRAFTED_FOSCO_BATCH6,
  ...CRAFTED_FOSCO_BATCH7,
  ...CRAFTED_FOSCO_BATCH8,
  ...CRAFTED_FOSCO_BATCH9,
};

export {
  BATCH4_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH4,
  BATCH5_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH5,
  BATCH6_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH6,
  BATCH7_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH7,
  BATCH8_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH8,
  BATCH9_REVIEW_SPECS,
  CRAFTED_FOSCO_BATCH9,
};

export const BATCH3_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_gboard',
    pngFilename: 'ic_gboard.png',
    name: 'Gboard',
    packageName: 'com.google.android.inputmethod.latin',
    batch: 'lote-03',
    previousIssue: 'Antes exibia apenas as letras genéricas “GB” sobre um círculo azul.',
    researchSummary:
      'Referência oficial Google Keyboard: “G” multicolor (#4285F4, #EA4335, #FBBC05, #34A853) sobre base clara.',
    geometryNote: 'Teclado em vidro fosco + barra de espaço inferior + G em setores exatos (sem fonte).',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC05' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_snapseed',
    pngFilename: 'ic_snapseed.png',
    name: 'Snapseed',
    packageName: 'com.niksoftware.snapseed',
    batch: 'lote-03',
    previousIssue: 'Antes exibia apenas as letras “SN” em quadrado azul.',
    researchSummary:
      'Referência oficial Nik/Google Snapseed: folha verde dobrada com nervura central sobre base clara.',
    geometryNote: 'Superelipse fosca clara + folha bipartida em curvas Bézier suaves.',
    palette: [
      { name: 'Lima Vivo', hex: '#A3E635' },
      { name: 'Folha Verde', hex: '#22C55E' },
      { name: 'Esmeralda', hex: '#15803D' },
      { name: 'Vidro Claro', hex: '#E2E8F0' },
    ],
  },
  {
    resourceName: 'ic_dropbox',
    pngFilename: 'ic_dropbox.png',
    name: 'Dropbox',
    packageName: 'com.dropbox.android',
    batch: 'lote-03',
    previousIssue: 'Antes exibia “DR” em quadrado arredondado azul.',
    researchSummary:
      'Referência oficial Dropbox: caixa aberta composta por 5 losangos isométricos no azul #0061FE.',
    geometryNote: 'Silhueta livre sem contêiner + planos foscos translúcidos nas abas.',
    palette: [
      { name: 'Dropbox Blue', hex: '#0061FE' },
      { name: 'Azul Fundo', hex: '#0052D9' },
      { name: 'Brilho Fosco', hex: '#93C5FD' },
    ],
  },
  {
    resourceName: 'ic_bluesky',
    pngFilename: 'ic_bluesky.png',
    name: 'Bluesky',
    packageName: 'xyz.blueskyweb.app',
    batch: 'lote-03',
    previousIssue: 'Antes exibia “BL” em quadrado laranja — sem qualquer relação com a marca.',
    researchSummary:
      'Referência oficial Bluesky: borboleta geométrica simétrica no azul vivo #1185FE.',
    geometryNote: 'Espelhamento matemático exato em x = 54 + dobra translúcida na asa direita.',
    palette: [
      { name: 'Bluesky Azure', hex: '#2FA0FF' },
      { name: 'Azul Oficial', hex: '#0B6CE3' },
      { name: 'Névoa Azul', hex: '#BAE6FD' },
    ],
  },
  {
    resourceName: 'ic_gemini',
    pngFilename: 'ic_gemini.png',
    name: 'Gemini',
    packageName: 'com.google.android.apps.bard',
    batch: 'lote-03',
    previousIssue: 'Antes exibia “GE” dentro de um octógono roxo.',
    researchSummary:
      'Identidade atual Google Gemini (2025/2026): estrela de 4 pontas arredondada com gradiente nas 4 cores Google.',
    geometryNote: 'Simetria radial de 4 eixos + pontas suavizadas + base clara fosca.',
    palette: [
      { name: 'Azul Gemini', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC04' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_copilot',
    pngFilename: 'ic_copilot.png',
    name: 'Copilot',
    packageName: 'com.microsoft.copilot',
    batch: 'lote-03',
    previousIssue: 'Antes exibia “CO” em octógono azul.',
    researchSummary:
      'Referência oficial Microsoft Copilot: laço de fita entrelaçado multicolorido (azul, ciano, verde, âmbar e rosa).',
    geometryNote: 'Silhueta livre de fitas Bézier contínuas + disco central fosco translúcido.',
    palette: [
      { name: 'Ciano', hex: '#38BDF8' },
      { name: 'Verde Vivo', hex: '#22C55E' },
      { name: 'Coral', hex: '#F43F5E' },
      { name: 'Âmbar', hex: '#FB923C' },
    ],
  },
  {
    resourceName: 'ic_pinterest',
    pngFilename: 'ic_pinterest.png',
    name: 'Pinterest',
    packageName: 'com.pinterest',
    batch: 'lote-03',
    previousIssue: 'Antes exibia um cartão de crédito laranja (falso positivo de regex “inter”).',
    researchSummary:
      'Referência oficial Pinterest: círculo vermelho #E60023 com o “P” em silhueta de alfinete.',
    geometryNote: 'Círculo perfeito r = 41 + recorte Bézier do alfinete P.',
    palette: [
      { name: 'Pinterest Red', hex: '#E60023' },
      { name: 'Carmesim', hex: '#C8001D' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_facebook_lite',
    pngFilename: 'ic_facebook_lite.png',
    name: 'Facebook Lite',
    packageName: 'com.facebook.lite',
    batch: 'lote-03',
    previousIssue: 'Antes exibia um livro aberto azul (falso positivo de regex “book”).',
    researchSummary:
      'Referência oficial Facebook Lite: paleta invertida com fundo branco e “f” minúsculo azul #0866FF.',
    geometryNote: 'Superelipse fosca clara + “f” vetorial recortado na base inferior.',
    palette: [
      { name: 'Meta Blue', hex: '#1877F2' },
      { name: 'Azul Fundo', hex: '#065AD8' },
      { name: 'Branco Fosco', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_zoom',
    pngFilename: 'ic_zoom.png',
    name: 'Zoom',
    packageName: 'us.zoom.videomeetings',
    batch: 'lote-03',
    previousIssue: 'Antes exibia um botão play rosa genérico (falso positivo de regex “video”).',
    researchSummary:
      'Referência oficial Zoom Workplace: círculo azul #2D8CFF com a câmera estilizada branca.',
    geometryNote: 'Círculo perfeito r = 41 + corpo de câmera assimétrico + lente trapezoidal.',
    palette: [
      { name: 'Zoom Blue', hex: '#2D8CFF' },
      { name: 'Azul Profundo', hex: '#0B5CFF' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_tiktok',
    pngFilename: 'ic_tiktok.png',
    name: 'TikTok',
    packageName: 'com.zhiliaoapp.musically',
    batch: 'lote-03',
    previousIssue: 'Antes exibia uma nota musical genérica rosa (regex “musically”).',
    researchSummary:
      'Referência oficial TikTok: nota musical em fundo preto com deslocamento ciano #25F4EE e magenta #FE2C55.',
    geometryNote: 'Superelipse escura + 3 camadas deslocadas em (±3,1; ±2,7) sem fonte.',
    palette: [
      { name: 'Preto Grafite', hex: '#1A1D26' },
      { name: 'TikTok Cyan', hex: '#25F4EE' },
      { name: 'TikTok Red', hex: '#FE2C55' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_google_translate',
    pngFilename: 'ic_google_translate.png',
    name: 'Tradutor',
    packageName: 'com.google.android.apps.translate',
    batch: 'lote-03',
    previousIssue: 'Antes exibia “TR” em octógono verde.',
    researchSummary:
      'Referência clássica Google Tradutor: duas placas sobrepostas — clara com 文 e azul #4285F4 com G.',
    geometryNote: 'Duas placas arredondadas + dobra diagonal + “G” e “文” puramente vetoriais.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Cobalto', hex: '#1D4ED8' },
      { name: 'Vidro Claro', hex: '#F8FAFC' },
      { name: 'Ardósia', hex: '#475569' },
    ],
  },
  {
    resourceName: 'ic_google_one',
    pngFilename: 'ic_google_one.png',
    name: 'Google One',
    packageName: 'com.google.android.apps.subscriptions.red',
    batch: 'lote-03',
    previousIssue: 'Antes exibia apenas “GO” em quadrado verde.',
    researchSummary:
      'Referência oficial Google One: numeral “1” arredondado nas quatro cores Google (#4285F4, #EA4335, #FBBC04, #34A853).',
    geometryNote: 'Base clara fosca + “1” geométrico contínuo colorido por planos exatos.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC04' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
];
