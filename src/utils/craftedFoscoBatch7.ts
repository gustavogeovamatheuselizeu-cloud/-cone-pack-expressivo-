import {
  chatBubblePath,
  roundedRectPath,
  superellipsePath,
} from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Google (com.google.android.googlequicksearchbox)
 * Redesign oficial 2025: "G" geométrico com gradiente fluido contínuo nas 4 cores Google
 * (vermelho, amarelo, verde e azul) sobre superelipse branca em vidro fosco.
 */
function renderGoogleApp(edge = 1024, uid = 'gapp'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const cx = 54;
  const cy = 54;
  const outerR = 30.5;
  const innerR = 18.8;
  const barTop = cy - 5.4;
  const barBot = cy + 5.4;
  // Interseção exata da barra horizontal com o círculo externo (r = 30.5)
  const sinTop = (barTop - cy) / outerR;
  const barRightX = cx + Math.sqrt(1 - sinTop * sinTop) * outerR;
  // Ponto final do arco superior direito em -43°
  const endRad = (-43 * Math.PI) / 180;
  const endOx = cx + outerR * Math.cos(endRad);
  const endOy = cy + outerR * Math.sin(endRad);
  const endIx = cx + innerR * Math.cos(endRad);
  const endIy = cy + innerR * Math.sin(endRad);
  // Ponto de junção inferior da barra com o círculo interno
  const sinBotIn = (barBot - cy) / innerR;
  const inBarX = cx + Math.sqrt(1 - sinBotIn * sinBotIn) * innerR;
  const f = (n: number) => Math.round(n * 100) / 100;

  const gPath = [
    `M ${f(endOx)} ${f(endOy)}`,
    `A ${outerR} ${outerR} 0 1 0 ${f(barRightX)} ${f(barTop)}`,
    `H ${cx - 0.5}`,
    `V ${f(barBot)}`,
    `H ${f(inBarX)}`,
    `A ${innerR} ${innerR} 0 1 1 ${f(endIx)} ${f(endIy)}`,
    'Z',
  ].join(' ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E8EDF5"/>
    </linearGradient>
    <radialGradient id="${uid}-red" cx="42%" cy="18%" r="54%">
      <stop offset="0%" stop-color="#FF3B30"/>
      <stop offset="55%" stop-color="#EA4335"/>
      <stop offset="100%" stop-color="#EA4335" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-yel" cx="16%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#FFD000"/>
      <stop offset="60%" stop-color="#FBBC05"/>
      <stop offset="100%" stop-color="#FBBC05" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-grn" cx="42%" cy="84%" r="54%">
      <stop offset="0%" stop-color="#34C759"/>
      <stop offset="60%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#34A853" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-blu" cx="84%" cy="58%" r="56%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="60%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#4285F4" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${uid}-gclip">
      <path d="${gPath}"/>
    </clipPath>
    <clipPath id="${uid}-pclip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.95"/>
  <circle cx="30" cy="24" r="40" fill="#FFFFFF" fill-opacity="0.7" clip-path="url(#${uid}-pclip)"/>
  <!-- Sombra tonal sutil sob o G -->
  <path d="${gPath}" fill="#0F172A" fill-opacity="0.09" transform="translate(0, 1.8)"/>
  <!-- G fluido oficial 2025 -->
  <path d="${gPath}" fill="#4285F4"/>
  <g clip-path="url(#${uid}-gclip)">
    <rect x="18" y="18" width="72" height="72" fill="url(#${uid}-red)"/>
    <rect x="18" y="18" width="72" height="72" fill="url(#${uid}-grn)"/>
    <rect x="18" y="18" width="72" height="72" fill="url(#${uid}-yel)"/>
    <rect x="18" y="18" width="72" height="72" fill="url(#${uid}-blu)"/>
    <circle cx="38" cy="34" r="26" fill="#FFFFFF" fill-opacity="0.16"/>
  </g>
</svg>`;
}

/**
 * 2. DeepSeek (com.deepseek.chat)
 * Silhueta oficial da baleia minimalista em azul DeepSeek (#4D6BFE)
 * sobre superelipse branca/gelo em vidro fosco.
 */
function renderDeepSeek(edge = 1024, uid = 'ds'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const whale = `M 20.5 34.5
    C 24.5 34.2, 28.8 36.8, 30.8 41.8
    C 31.6 43.8, 32.0 46.2, 32.8 47.4
    C 35.8 41.8, 42.6 37.8, 51.4 37.4
    C 66.2 36.8, 79.6 45.2, 83.2 58.6
    C 84.5 63.4, 83.2 68.4, 79.4 71.2
    C 74.8 74.6, 65.8 76.2, 55.6 75.8
    C 41.2 75.2, 30.2 68.2, 26.8 55.2
    C 24.2 55.8, 21.0 54.6, 19.6 51.8
    C 22.8 51.8, 25.0 50.8, 26.0 49.0
    C 23.0 45.4, 21.4 40.6, 20.5 34.5 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E6EEFF"/>
    </linearGradient>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#607DFF"/>
      <stop offset="100%" stop-color="#3552E8"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
    <clipPath id="${uid}-wclip">
      <path d="${whale}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Ondas suaves de fundo em vidro fosco azul -->
  <path d="M 8 76 Q 36 66 56 76 T 100 72 V 102 H 8 Z" fill="#DBEAFE" fill-opacity="0.65" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra tonal sob a baleia -->
  <path d="${whale}" fill="#1E3A8A" fill-opacity="0.16" transform="translate(0, 2.2)"/>
  <!-- Corpo principal da baleia DeepSeek -->
  <path d="${whale}" fill="url(#${uid}-blue)"/>
  <!-- Realce fosco dorsal -->
  <path d="M 33 48 C 40 39, 55 36, 70 43 C 77 46, 81 51, 82 56 C 72 48, 56 44, 42 48 Z" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-wclip)"/>
  <!-- Nadadeira ventral arredondada -->
  <path d="M 48.5 64.2 C 51.8 63.0, 56.8 64.6, 59.8 68.2 C 55.6 70.6, 50.8 70.8, 47.4 68.8 Z" fill="#DBEAFE" fill-opacity="0.92"/>
  <!-- Recorte suave de barriga / sorriso -->
  <path d="M 60.5 72.2 C 67.2 71.8, 74.2 70.0, 78.8 66.8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.88"/>
  <!-- Olho amigável -->
  <circle cx="71.2" cy="57.2" r="2.9" fill="#FFFFFF"/>
  <!-- Gota/borrifo minimalista acima -->
  <circle cx="51" cy="28" r="3.4" fill="#4D6BFE" fill-opacity="0.85"/>
  <circle cx="59.5" cy="23.5" r="2.2" fill="#93C5FD"/>
</svg>`;
}

/**
 * 3. Crunchyroll (com.crunchyroll.crunchyroid)
 * Círculo vibrante laranja oficial (#F47521) com o olho/crescente "C" branco 2024.
 */
function renderCrunchyroll(edge = 1024, uid = 'cr'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF8C24"/>
      <stop offset="100%" stop-color="#E65A00"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
    <mask id="${uid}-eyemask">
      <rect x="0" y="0" width="108" height="108" fill="#000000"/>
      <circle cx="54" cy="54" r="28.5" fill="#FFFFFF"/>
      <circle cx="59.2" cy="58.6" r="21.2" fill="#000000"/>
      <circle cx="59.5" cy="58.5" r="12.6" fill="#FFFFFF"/>
      <circle cx="65.2" cy="52.6" r="4.9" fill="#000000"/>
    </mask>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)"/>
  <circle cx="34" cy="26" r="38" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob o emblema -->
  <rect x="0" y="0" width="108" height="108" fill="#7C2D12" fill-opacity="0.16" mask="url(#${uid}-eyemask)" transform="translate(0, 1.8)"/>
  <!-- Olho/C oficial Crunchyroll (círculos perfeitamente concêntricos/deslocados) -->
  <rect x="0" y="0" width="108" height="108" fill="#FFFFFF" mask="url(#${uid}-eyemask)"/>
</svg>`;
}

/**
 * 4. Google Play Games (com.google.android.play.games)
 * Triângulo Play verde em vidro fosco com silhueta branca do controle de jogos oficial.
 */
function renderPlayGames(edge = 1024, uid = 'pgames'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const playTri =
    'M 28 24.5 C 28 19.6 33.4 16.6 37.6 19.1 L 85.2 48.6 C 89.2 51.1 89.2 56.9 85.2 59.4 L 37.6 88.9 C 33.4 91.4 28 88.4 28 83.5 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E6F4EA"/>
    </linearGradient>
    <linearGradient id="${uid}-tri" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="48%" stop-color="#00C853"/>
      <stop offset="100%" stop-color="#00897B"/>
    </linearGradient>
    <clipPath id="${uid}-tclip">
      <path d="${playTri}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra suave do triângulo Play -->
  <path d="${playTri}" fill="#064E3B" fill-opacity="0.16" transform="translate(0, 2.2)"/>
  <path d="${playTri}" fill="url(#${uid}-tri)"/>
  <!-- Faixa diagonal fosca no topo do triângulo -->
  <polygon points="24,14 96,42 96,54 24,54" fill="#FFFFFF" fill-opacity="0.14" clip-path="url(#${uid}-tclip)"/>
  <!-- Controle de jogos geométrico centralizado no triângulo -->
  <g transform="translate(-1.5, 0)">
    <path d="M 41 44.5 H 63 A 9.5 9.5 0 0 1 72.5 54 L 74.2 64.5 A 5.2 5.2 0 0 1 65.2 68.5 L 59.8 62.2 H 44.2 L 38.8 68.5 A 5.2 5.2 0 0 1 29.8 64.5 L 31.5 54 A 9.5 9.5 0 0 1 41 44.5 Z" fill="#FFFFFF"/>
    <!-- D-pad esquerdo -->
    <rect x="37.5" y="51.6" width="9.2" height="3.2" rx="1.4" fill="#00A859"/>
    <rect x="40.5" y="48.6" width="3.2" height="9.2" rx="1.4" fill="#00A859"/>
    <!-- Botões direitos em losango exato -->
    <circle cx="62" cy="49.8" r="1.9" fill="#00A859"/>
    <circle cx="66.2" cy="53.4" r="1.9" fill="#00A859"/>
    <circle cx="62" cy="57.0" r="1.9" fill="#00A859"/>
    <circle cx="57.8" cy="53.4" r="1.9" fill="#00A859"/>
  </g>
</svg>`;
}

/**
 * 5. Google Authenticator (com.google.android.apps.authenticator2)
 * Asterisco multicolorido oficial (2023) formado por barras arredondadas entrelaçadas
 * nas 4 cores Google sobre superelipse branca em vidro fosco.
 */
function renderAuthenticator(edge = 1024, uid = 'auth'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <circle cx="30" cy="24" r="40" fill="#FFFFFF" fill-opacity="0.6" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob o asterisco -->
  <g stroke="#0F172A" stroke-opacity="0.1" stroke-width="13" stroke-linecap="round" transform="translate(0, 2.2)">
    <line x1="54" y1="24" x2="54" y2="84"/>
    <line x1="28" y1="39" x2="80" y2="69"/>
    <line x1="80" y1="39" x2="28" y2="69"/>
  </g>
  <!-- 6 hastes do asterisco oficial nas 4 cores Google -->
  <g stroke-width="13" stroke-linecap="round">
    <!-- Azul (topo + diagonal superior direita) -->
    <line x1="54" y1="54" x2="54" y2="24" stroke="#4285F4"/>
    <line x1="54" y1="54" x2="80" y2="39" stroke="#1A73E8"/>
    <!-- Vermelho (base + diagonal inferior esquerda) -->
    <line x1="54" y1="54" x2="28" y2="69" stroke="#EA4335"/>
    <line x1="54" y1="54" x2="54" y2="84" stroke="#D93025"/>
    <!-- Amarelo (diagonal superior esquerda) -->
    <line x1="54" y1="54" x2="28" y2="39" stroke="#FBBC05"/>
    <!-- Verde (diagonal inferior direita) -->
    <line x1="54" y1="54" x2="80" y2="69" stroke="#34A853"/>
  </g>
  <!-- Núcleo geométrico branco translúcido -->
  <circle cx="54" cy="54" r="8.2" fill="#FFFFFF" fill-opacity="0.96"/>
  <circle cx="54" cy="54" r="4.2" fill="#4285F4" fill-opacity="0.22"/>
</svg>`;
}

/**
 * 6. Carteira do Google / Google Wallet (com.google.android.apps.walletnfcrel)
 * Cartões empilhados nas 4 cores oficiais dentro de um bolso azul Google arredondado.
 */
function renderGoogleWallet(edge = 1024, uid = 'gwall'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const walletShell = roundedRectPath(16, 22, 76, 64, 15);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-pocket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1967D2"/>
    </linearGradient>
    <clipPath id="${uid}-wclip">
      <path d="${walletShell}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra sob o conjunto da carteira -->
  <path d="${roundedRectPath(16, 25, 76, 64, 15)}" fill="#1E3A8A" fill-opacity="0.16"/>
  <g clip-path="url(#${uid}-wclip)">
    <!-- 1º cartão: Verde -->
    <rect x="16" y="22" width="76" height="36" fill="#34A853"/>
    <!-- 2º cartão: Amarelo -->
    <rect x="16" y="31" width="76" height="34" rx="10" fill="#FBBC04"/>
    <!-- 3º cartão: Vermelho -->
    <rect x="16" y="40" width="76" height="32" rx="10" fill="#EA4335"/>
    <!-- Sombra suave acima do bolso frontal -->
    <path d="M 16 49.5 H 92 V 60 H 16 Z" fill="#0F172A" fill-opacity="0.16"/>
    <!-- Bolso frontal azul Google com recorte suave curvo no topo -->
    <path d="M 16 52 H 39 C 43 52, 46 57.5, 54 57.5 C 62 57.5, 65 52, 69 52 H 92 V 86 H 16 Z" fill="url(#${uid}-pocket)"/>
    <!-- Realce sutil de vidro fosco -->
    <circle cx="30" cy="58" r="34" fill="#FFFFFF" fill-opacity="0.16"/>
  </g>
</svg>`;
}

/**
 * 7. Google Mensagens (com.google.android.apps.messaging)
 * Balão de fala azul em gradiente oficial com linhas de mensagem foscas
 * sobre base circular branca em vidro fosco.
 */
function renderGoogleMessages(edge = 1024, uid = 'gmsg'): string {
  const bubble = chatBubblePath(55, 52, 31, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-bub" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="45%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <clipPath id="${uid}-bclip">
      <path d="${bubble}"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra tonal sob o balão -->
  <path d="${bubble}" fill="#1E3A8A" fill-opacity="0.18" transform="translate(0, 2.2)"/>
  <!-- Balão principal azul -->
  <path d="${bubble}" fill="url(#${uid}-bub)"/>
  <!-- Brilho sutil fosco no topo esquerdo -->
  <circle cx="42" cy="36" r="24" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-bclip)"/>
  <!-- 3 linhas brancas de mensagem -->
  <g fill="#FFFFFF" fill-opacity="0.96">
    <rect x="39" y="40.5" width="32" height="4.8" rx="2.4"/>
    <rect x="39" y="50" width="32" height="4.8" rx="2.4"/>
    <rect x="39" y="59.5" width="21" height="4.8" rx="2.4"/>
  </g>
</svg>`;
}

/**
 * 8. Google Tarefas / Tasks (com.google.android.apps.tasks)
 * Círculo azul Google com visto espesso recortando o canto superior direito
 * sobre superelipse branca em vidro fosco.
 */
function renderGoogleTasks(edge = 1024, uid = 'gtask'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E6EEFF"/>
    </linearGradient>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1967D2"/>
    </linearGradient>
    <clipPath id="${uid}-cclip">
      <circle cx="52" cy="56" r="29"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra tonal -->
  <circle cx="52" cy="58.2" r="29" fill="#1E3A8A" fill-opacity="0.16"/>
  <!-- Círculo azul principal -->
  <circle cx="52" cy="56" r="29" fill="url(#${uid}-blue)"/>
  <circle cx="38" cy="40" r="26" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-cclip)"/>
  <!-- Faixa do visto branco recortando o círculo -->
  <path d="M 38.5 56.5 L 49.5 67.5 L 86.5 30.5" fill="none" stroke="#FFFFFF" stroke-width="12.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Ponta superior direita em amarelo-ouro Google para acento Material Expressive -->
  <path d="M 71.5 45.5 L 86.5 30.5" fill="none" stroke="#FBBC04" stroke-width="9" stroke-linecap="round"/>
</svg>`;
}

/**
 * 9. Samsung SmartThings (com.samsung.android.oneconnect)
 * Superelipse azul-ciano One UI com diagrama hexagonal de nós conectados em branco puro.
 */
function renderSmartThings(edge = 1024, uid = 'sth'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const cx = 54;
  const cy = 54;
  const dist = 24.5;
  const nodes: Array<[number, number]> = [];
  for (let i = 0; i < 6; i++) {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    nodes.push([
      Math.round((cx + Math.cos(a) * dist) * 100) / 100,
      Math.round((cy + Math.sin(a) * dist) * 100) / 100,
    ]);
  }
  const spokes = nodes
    .map(([nx, ny]) => `<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"/>`)
    .join('');
  const outerRings = nodes
    .map(
      ([nx, ny], idx) =>
        `<circle cx="${nx}" cy="${ny}" r="6.8" fill="#0689D8" stroke="#FFFFFF" stroke-width="3.6"/>` +
        (idx % 2 === 0
          ? `<circle cx="${nx}" cy="${ny}" r="2.2" fill="#BAE6FD"/>`
          : '')
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="48%" stop-color="#0689D8"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Raios conectando o hub central aos 6 dispositivos -->
  <g stroke="#FFFFFF" stroke-width="4" stroke-linecap="round">
    ${spokes}
  </g>
  <!-- 6 nós externos em anéis exatos -->
  ${outerRings}
  <!-- Hub central destacado -->
  <circle cx="${cx}" cy="${cy}" r="9.6" fill="#0689D8" stroke="#FFFFFF" stroke-width="4.4"/>
  <circle cx="${cx}" cy="${cy}" r="3.4" fill="#FFFFFF"/>
</svg>`;
}

/**
 * 10. CAIXA Tem (br.gov.caixa.tem)
 * Superelipse azul CAIXA (#005CA9) com o "X" geométrico entrelaçado
 * em laranja vibrante (#F37021) e branco fosco.
 */
function renderCaixaTem(edge = 1024, uid = 'cxtem'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0072CE"/>
      <stop offset="100%" stop-color="#003E7E"/>
    </linearGradient>
    <linearGradient id="${uid}-org" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFA02E"/>
      <stop offset="100%" stop-color="#F37021"/>
    </linearGradient>
    <linearGradient id="${uid}-wht" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <polygon points="0,0 108,0 108,42 0,72" fill="#FFFFFF" fill-opacity="0.09" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil do X -->
  <g stroke="#00264D" stroke-opacity="0.28" stroke-width="16" stroke-linecap="round" transform="translate(0, 2.4)">
    <line x1="30" y1="30" x2="78" y2="78"/>
    <line x1="78" y1="30" x2="30" y2="78"/>
  </g>
  <!-- Haste branca inferior-esquerda -> superior-direita -->
  <line x1="78" y1="30" x2="30" y2="78" stroke="url(#${uid}-wht)" stroke-width="15.5" stroke-linecap="round"/>
  <!-- Sombra de cruzamento sobre a haste branca -->
  <line x1="44" y1="44" x2="64" y2="64" stroke="#00264D" stroke-opacity="0.26" stroke-width="17" stroke-linecap="round"/>
  <!-- Haste laranja CAIXA superior-esquerda -> inferior-direita -->
  <line x1="30" y1="30" x2="78" y2="78" stroke="url(#${uid}-org)" stroke-width="15.5" stroke-linecap="round"/>
  <!-- Relevo fosco no cruzamento central -->
  <circle cx="54" cy="54" r="7.5" fill="#FFFFFF" fill-opacity="0.2"/>
</svg>`;
}

/**
 * 11. Opera Mini (com.opera.mini.android)
 * Anel "O" 3D vermelho oficial (#FF1B2D -> #A70014) + selo compacto "mini"
 * no canto inferior direito (sem <text>).
 */
function renderOperaMini(edge = 1024, uid = 'omini'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FF3B47"/>
      <stop offset="52%" stop-color="#E61022"/>
      <stop offset="100%" stop-color="#9B0014"/>
    </linearGradient>
    <linearGradient id="${uid}-inner" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B00018"/>
      <stop offset="100%" stop-color="#FF4757"/>
    </linearGradient>
    <linearGradient id="${uid}-badge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <mask id="${uid}-omask">
      <rect x="0" y="0" width="108" height="108" fill="#000000"/>
      <circle cx="54" cy="52" r="39" fill="#FFFFFF"/>
      <ellipse cx="59.5" cy="52" rx="18.2" ry="25.5" fill="#000000"/>
    </mask>
    <clipPath id="${uid}-oclip">
      <circle cx="54" cy="52" r="39"/>
    </clipPath>
  </defs>
  <!-- Corpo 3D do O vermelho Opera -->
  <g mask="url(#${uid}-omask)">
    <circle cx="54" cy="52" r="39" fill="url(#${uid}-red)"/>
    <!-- Relevo lateral esquerdo mais claro em vidro fosco -->
    <circle cx="32" cy="40" r="34" fill="#FFFFFF" fill-opacity="0.16" clip-path="url(#${uid}-oclip)"/>
    <!-- Profundidade interna direita -->
    <ellipse cx="56" cy="52" rx="23" ry="30" fill="none" stroke="url(#${uid}-inner)" stroke-width="6.5"/>
  </g>
  <!-- Selo compacto "Mini" no canto inferior direito -->
  <rect x="61" y="69" width="33" height="21" rx="6.5" fill="#0F172A" fill-opacity="0.28" transform="translate(0, 1.8)"/>
  <rect x="61" y="69" width="33" height="21" rx="6.5" fill="url(#${uid}-badge)" stroke="#E2E8F0" stroke-width="1"/>
  <!-- "M" geométrico puro (sem fonte) + barras de indicação Mini -->
  <path d="M 67.5 84 V 74.5 L 72.5 80.2 L 77.5 74.5 V 84" fill="none" stroke="#E61022" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="81.5" y="75.2" width="7.2" height="2.6" rx="1.3" fill="#E61022" fill-opacity="0.88"/>
  <rect x="81.5" y="80.2" width="5.2" height="2.6" rx="1.3" fill="#64748B" fill-opacity="0.72"/>
</svg>`;
}

/**
 * 12. Meu SUS Digital (br.gov.datasus.cnsdigital)
 * Identidade oficial SUS / Ministério da Saúde: azul federal (#1351B4) com
 * curva verde saúde (#00A859) e cruz médica branca arredondada com pulso digital.
 */
function renderMeuSusDigital(edge = 1024, uid = 'sus'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E6AD6"/>
      <stop offset="100%" stop-color="#0D3B8A"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <g clip-path="url(#${uid}-clip)">
    <!-- Arco inferior verde/amarelo remetendo ao SUS / Governo Federal -->
    <path d="M 8 78 Q 54 54 100 76 V 102 H 8 Z" fill="#00A859"/>
    <path d="M 8 73 Q 54 49 100 71 V 77 Q 54 55 8 79 Z" fill="#FFDF00" fill-opacity="0.92"/>
    <circle cx="30" cy="24" r="40" fill="#FFFFFF" fill-opacity="0.16"/>
  </g>
  <!-- Halo fosco circular sob a cruz -->
  <circle cx="54" cy="48" r="24" fill="#FFFFFF" fill-opacity="0.14"/>
  <!-- Cruz médica SUS arredondada em branco puro -->
  <g fill="#FFFFFF">
    <rect x="45.5" y="27" width="17" height="42" rx="5.5"/>
    <rect x="33" y="39.5" width="42" height="17" rx="5.5"/>
  </g>
  <!-- Traço de pulso cardíaco digital azul no centro da cruz -->
  <path d="M 38.5 48 H 46 L 49.5 41.5 L 54.5 54.5 L 58.2 45.5 L 60.8 48 H 69.5" fill="none" stroke="#1351B4" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH7: Record<string, (edge?: number) => string> = {
  ic_google: (edge = 1024) => renderGoogleApp(edge),
  ic_deepseek: (edge = 1024) => renderDeepSeek(edge),
  ic_crunchyroll: (edge = 1024) => renderCrunchyroll(edge),
  ic_play_games: (edge = 1024) => renderPlayGames(edge),
  ic_authenticator: (edge = 1024) => renderAuthenticator(edge),
  ic_carteira: (edge = 1024) => renderGoogleWallet(edge),
  ic_google_mensagens: (edge = 1024) => renderGoogleMessages(edge),
  ic_google_tasks: (edge = 1024) => renderGoogleTasks(edge),
  ic_smartthings: (edge = 1024) => renderSmartThings(edge),
  ic_caixa_tem: (edge = 1024) => renderCaixaTem(edge),
  ic_opera_mini: (edge = 1024) => renderOperaMini(edge),
  ic_meu_sus_digital: (edge = 1024) => renderMeuSusDigital(edge),
};

export const BATCH7_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_google',
    pngFilename: 'ic_google.png',
    name: 'Google',
    packageName: 'com.google.android.googlequicksearchbox',
    batch: 'lote-07',
    previousIssue: 'Antes caía no gerador automático em vez do novo “G” em gradiente oficial.',
    researchSummary:
      'Redesign oficial Google 2025: “G” geométrico com transição fluida entre vermelho, amarelo, verde e azul.',
    geometryNote: 'Contorno único contínuo com interseções circulares exatas + 4 gradientes radiais suaves.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC05' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_deepseek',
    pngFilename: 'ic_deepseek.png',
    name: 'DeepSeek',
    packageName: 'com.deepseek.chat',
    batch: 'lote-07',
    previousIssue: 'Antes exibia monograma genérico sem a baleia azul da marca.',
    researchSummary:
      'Referência oficial DeepSeek: silhueta minimalista de baleia no azul #4D6BFE sobre base clara.',
    geometryNote: 'Curvas Bézier contínuas + ondas foscas inferiores + nadadeira e borrifo minimalistas.',
    palette: [
      { name: 'DeepSeek Blue', hex: '#4D6BFE' },
      { name: 'Azul Profundo', hex: '#3552E8' },
      { name: 'Gelo', hex: '#E6EEFF' },
    ],
  },
  {
    resourceName: 'ic_crunchyroll',
    pngFilename: 'ic_crunchyroll.png',
    name: 'Crunchyroll',
    packageName: 'com.crunchyroll.crunchyroid',
    batch: 'lote-07',
    previousIssue: 'Antes exibia fallback genérico sem o emblema laranja característico.',
    researchSummary:
      'Referência oficial Crunchyroll (2024): círculo laranja #F47521 com o olho/crescente “C” branco.',
    geometryNote: 'Máscara booleana de 4 círculos perfeitamente calibrados sobre base circular r = 41.',
    palette: [
      { name: 'Crunchyroll Orange', hex: '#F47521' },
      { name: 'Laranja Vivo', hex: '#FF8C24' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_play_games',
    pngFilename: 'ic_play_games.png',
    name: 'Play Games',
    packageName: 'com.google.android.play.games',
    batch: 'lote-07',
    previousIssue: 'Antes usava controle genérico sem o triângulo verde Google Play.',
    researchSummary:
      'Referência oficial Google Play Games: triângulo Play em verde com silhueta branca de controle.',
    geometryNote: 'Triângulo de cantos arredondados + D-pad em cruz e botões em losango simétrico.',
    palette: [
      { name: 'Play Green', hex: '#00C853' },
      { name: 'Esmeralda', hex: '#00897B' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_authenticator',
    pngFilename: 'ic_authenticator.png',
    name: 'Authenticator',
    packageName: 'com.google.android.apps.authenticator2',
    batch: 'lote-07',
    previousIssue: 'Antes exibia cadeado/letras genéricas sem o asterisco colorido oficial.',
    researchSummary:
      'Referência oficial Google Authenticator (2023): asterisco de 6 hastes nas 4 cores Google.',
    geometryNote: 'Raios espaçados em 60° exatos + núcleo circular translúcido em vidro fosco.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC05' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_carteira',
    pngFilename: 'ic_carteira.png',
    name: 'Carteira do Google',
    packageName: 'com.google.android.apps.walletnfcrel',
    batch: 'lote-07',
    previousIssue: 'Antes usava cartão simples sem a pilha multicolorida Google Wallet.',
    researchSummary:
      'Referência oficial Google Wallet: cartões empilhados (verde, amarelo, vermelho) dentro de bolso azul.',
    geometryNote: 'Recorte arredondado único abrigando 4 camadas tonais com elevação sutil.',
    palette: [
      { name: 'Azul Wallet', hex: '#4285F4' },
      { name: 'Verde', hex: '#34A853' },
      { name: 'Amarelo', hex: '#FBBC04' },
      { name: 'Vermelho', hex: '#EA4335' },
    ],
  },
  {
    resourceName: 'ic_google_mensagens',
    pngFilename: 'ic_google_mensagens.png',
    name: 'Google Mensagens',
    packageName: 'com.google.android.apps.messaging',
    batch: 'lote-07',
    previousIssue: 'Antes usava ícone genérico sem o balão azul gradiente oficial.',
    researchSummary:
      'Referência oficial Google Messages: balão azul gradiente com 3 linhas brancas sobre disco claro.',
    geometryNote: 'Círculo perfeito r = 41 + chatBubblePath com cauda integrada + 3 traços alinhados.',
    palette: [
      { name: 'Azul Céu', hex: '#60A5FA' },
      { name: 'Messages Blue', hex: '#2563EB' },
      { name: 'Cobalto', hex: '#1D4ED8' },
    ],
  },
  {
    resourceName: 'ic_google_tasks',
    pngFilename: 'ic_google_tasks.png',
    name: 'Google Tarefas',
    packageName: 'com.google.android.apps.tasks',
    batch: 'lote-07',
    previousIssue: 'Antes caía em fallback sem o círculo azul com visto atravessado.',
    researchSummary:
      'Referência oficial Google Tasks: círculo azul #4285F4 com visto espesso e acento amarelo.',
    geometryNote: 'Círculo perfeito r = 29 + traço angular contínuo com ponta dourada Material.',
    palette: [
      { name: 'Azul Tasks', hex: '#4285F4' },
      { name: 'Cobalto', hex: '#1967D2' },
      { name: 'Amarelo Google', hex: '#FBBC04' },
    ],
  },
  {
    resourceName: 'ic_smartthings',
    pngFilename: 'ic_smartthings.png',
    name: 'SmartThings',
    packageName: 'com.samsung.android.oneconnect',
    batch: 'lote-07',
    previousIssue: 'Antes não trazia a constelação hexagonal de anéis da Samsung.',
    researchSummary:
      'Referência oficial Samsung SmartThings: fundo azul-ciano One UI com hub central conectado a 6 nós.',
    geometryNote: '6 raios simétricos em 60° exatos + anéis duplos em branco puro.',
    palette: [
      { name: 'Cyan One UI', hex: '#38BDF8' },
      { name: 'SmartThings Blue', hex: '#0689D8' },
      { name: 'Azul Profundo', hex: '#1D4ED8' },
    ],
  },
  {
    resourceName: 'ic_caixa_tem',
    pngFilename: 'ic_caixa_tem.png',
    name: 'CAIXA Tem',
    packageName: 'br.gov.caixa.tem',
    batch: 'lote-07',
    previousIssue: 'Antes exibia monograma genérico sem o “X” azul e laranja da CAIXA.',
    researchSummary:
      'Referência oficial CAIXA Tem: azul institucional (#005CA9) com o “X” sobreposto em laranja e branco.',
    geometryNote: 'Duas diagonais espessas a 90° com sombra de entrelaçamento dimensional.',
    palette: [
      { name: 'Azul CAIXA', hex: '#005CA9' },
      { name: 'Laranja CAIXA', hex: '#F37021' },
      { name: 'Branco Fosco', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_opera_mini',
    pngFilename: 'ic_opera_mini.png',
    name: 'Opera Mini',
    packageName: 'com.opera.mini.android',
    batch: 'lote-07',
    previousIssue: 'Antes não trazia o “O” 3D vermelho nem a identificação visual Mini.',
    researchSummary:
      'Referência oficial Opera Mini: anel “O” dimensional em vermelho (#FF1B2D) com selo “mini”.',
    geometryNote: 'Máscara de anel assimétrico em profundidade + badge inferior com “M” vetorial (sem fonte).',
    palette: [
      { name: 'Opera Red', hex: '#FF3B47' },
      { name: 'Carmesim', hex: '#9B0014' },
      { name: 'Branco Selo', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_meu_sus_digital',
    pngFilename: 'ic_meu_sus_digital.png',
    name: 'Meu SUS Digital',
    packageName: 'br.gov.datasus.cnsdigital',
    batch: 'lote-07',
    previousIssue: 'Antes exibia letras genéricas sem referência ao sistema de saúde.',
    researchSummary:
      'Referência oficial Ministério da Saúde / SUS: azul federal, curva verde/amarela e cruz médica digital.',
    geometryNote: 'Superelipse institucional + cruz simétrica com linha de pulso cardíaco vetorial.',
    palette: [
      { name: 'Azul SUS', hex: '#1351B4' },
      { name: 'Verde Saúde', hex: '#00A859' },
      { name: 'Amarelo Brasil', hex: '#FFDF00' },
    ],
  },
];
