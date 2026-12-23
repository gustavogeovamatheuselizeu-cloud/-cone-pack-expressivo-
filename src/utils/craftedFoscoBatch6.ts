import {
  arcPath,
  crispCloudPath,
  mapPinPath,
  roundedRectPath,
  superellipsePath,
} from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Samsung Notes (com.samsung.android.app.notes)
 * Superelipse coral-vermelho One UI + folha fosca pautada + caneta S Pen diagonal.
 */
function renderSamsungNotes(edge = 1024, uid = 'snote'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const page = roundedRectPath(26, 23, 44, 62, 7.5);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF6B5B"/>
      <stop offset="100%" stop-color="#E53935"/>
    </linearGradient>
    <linearGradient id="${uid}-page" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFE8E4"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <linearGradient id="${uid}-pen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
    <clipPath id="${uid}-pclip">
      <path d="${page}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="28" cy="24" r="42" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra suave Material atrás da folha -->
  <path d="${roundedRectPath(29, 26, 44, 62, 7.5)}" fill="#7F1D1D" fill-opacity="0.22"/>
  <!-- Folha em vidro fosco claro -->
  <path d="${page}" fill="url(#${uid}-page)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.9"/>
  <rect x="26" y="23" width="44" height="14" fill="#FEE2E2" fill-opacity="0.85" clip-path="url(#${uid}-pclip)"/>
  <!-- Pautas limpas -->
  <g stroke="#E53935" stroke-opacity="0.28" stroke-width="2.9" stroke-linecap="round">
    <line x1="34" y1="45" x2="60" y2="45"/>
    <line x1="34" y1="54.5" x2="56" y2="54.5"/>
    <line x1="34" y1="64" x2="52" y2="64"/>
    <line x1="34" y1="73.5" x2="48" y2="73.5"/>
  </g>
  <!-- Caneta / Stylus S Pen diagonal -->
  <g transform="rotate(36 66 56)">
    <rect x="61.5" y="24" width="10.5" height="47" rx="4" fill="#7F1D1D" fill-opacity="0.18" transform="translate(2, 2.5)"/>
    <rect x="61.5" y="24" width="10.5" height="47" rx="4" fill="url(#${uid}-pen)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.85"/>
    <rect x="61.5" y="29" width="10.5" height="6" fill="#F59E0B" fill-opacity="0.85"/>
    <polygon points="61.5,71 72,71 66.75,83.5" fill="#FFFFFF"/>
    <polygon points="64.5,78 69,78 66.75,83.5" fill="#B91C1C"/>
  </g>
</svg>`;
}

/**
 * 2. Samsung Health (com.sec.android.app.shealth)
 * Superelipse verde-esmeralda One UI com silhueta limpa de pessoa correndo.
 */
function renderSamsungHealth(edge = 1024, uid = 'shlth'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="52%" stop-color="#16A34A"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#CCFBF1" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="28" r="40" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Anel de atividade sutil em vidro fosco -->
  <circle cx="54" cy="54" r="30.5" fill="#FFFFFF" fill-opacity="0.1" stroke="#FFFFFF" stroke-width="1.1" stroke-opacity="0.28"/>
  <!-- Cabeça do corredor -->
  <circle cx="62.5" cy="28.5" r="7.4" fill="#FFFFFF"/>
  <!-- Corpo dinâmico em traços vetoriais puros com pontas arredondadas -->
  <g fill="none" stroke="#FFFFFF" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round">
    <!-- Braço traseiro -> ombro -> braço dianteiro -->
    <path d="M 33.5 46.5 L 44.5 39.5 L 55.5 40.5 L 63.5 48.5 L 74.5 45.0"/>
    <!-- Tronco inclinado para frente -->
    <path d="M 55.5 41.5 L 47.5 58.0"/>
    <!-- Perna dianteira impulsionando -->
    <path d="M 47.5 58.0 L 63.5 62.0 L 67.5 79.5"/>
    <!-- Perna traseira -->
    <path d="M 47.5 58.0 L 39.5 71.0 L 29.5 78.5"/>
  </g>
</svg>`;
}

/**
 * 3. Samsung Wallet (com.samsung.android.spay)
 * Superelipse azul-violeta One UI com leque de cartões coloridos empilhados em vidro fosco.
 */
function renderSamsungWallet(edge = 1024, uid = 'swlt'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const pocket =
    'M 21 50 H 87 A 5 5 0 0 1 92 55 V 74 A 11 11 0 0 1 81 85 H 27 A 11 11 0 0 1 16 74 V 55 A 5 5 0 0 1 21 50 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="55%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#7C3AED"/>
    </linearGradient>
    <linearGradient id="${uid}-card1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
    <linearGradient id="${uid}-card2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#22D3EE"/>
    </linearGradient>
    <linearGradient id="${uid}-card3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#C084FC"/>
    </linearGradient>
    <linearGradient id="${uid}-pocket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
    <clipPath id="${uid}-pkclip">
      <path d="${pocket}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Cartões empilhados em camadas tonais -->
  <rect x="26" y="23" width="56" height="32" rx="7" fill="url(#${uid}-card1)"/>
  <rect x="22" y="31.5" width="64" height="32" rx="7" fill="url(#${uid}-card2)"/>
  <rect x="19" y="40.5" width="70" height="32" rx="7" fill="url(#${uid}-card3)" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.5"/>
  <!-- Sombra sutil e bolso frontal em vidro fosco -->
  <path d="M 16 53 H 92 V 60 H 16 Z" fill="#1E1B4B" fill-opacity="0.18"/>
  <path d="${pocket}" fill="url(#${uid}-pocket)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.95"/>
  <!-- Recorte central estilo carteira -->
  <path d="M 41 50 H 67 A 6 6 0 0 1 61 56 H 47 A 6 6 0 0 1 41 50 Z" fill="#4F46E5" clip-path="url(#${uid}-pkclip)"/>
  <!-- Detalhes sutis de chip/barra -->
  <rect x="27" y="64" width="16" height="10" rx="3" fill="#6366F1" fill-opacity="0.22"/>
  <rect x="65" y="67.5" width="16" height="3.6" rx="1.8" fill="#4F46E5" fill-opacity="0.25"/>
</svg>`;
}

/**
 * 4. Samsung Members (com.samsung.android.voc)
 * Superelipse azul One UI com "M" geométrico espesso e contínuo em branco puro.
 */
function renderSamsungMembers(edge = 1024, uid = 'smem'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="48%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <!-- Camada diagonal de vidro fosco -->
  <polygon points="0,0 108,0 108,44 0,74" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra tonal do M -->
  <path d="M 27 76 V 34 L 54 60 L 81 34 V 76" fill="none" stroke="#0C4A6E" stroke-opacity="0.22" stroke-width="11.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0, 2.5)"/>
  <!-- M geométrico Samsung Members (sem fonte) -->
  <path d="M 27 76 V 34 L 54 60 L 81 34 V 76" fill="none" stroke="#FFFFFF" stroke-width="11.2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Brilho sutil de comunidade na base -->
  <circle cx="54" cy="83" r="3.4" fill="#BAE6FD" fill-opacity="0.9"/>
</svg>`;
}

/**
 * 5. Samsung Pass (com.samsung.android.samsungpass)
 * Superelipse ciano-azul One UI com símbolo biométrico "P" / chave de segurança.
 */
function renderSamsungPass(edge = 1024, uid = 'spass'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="48%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="28" r="42" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Arcos biométricos sutis ao fundo -->
  <circle cx="54" cy="54" r="30" fill="#FFFFFF" fill-opacity="0.09" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.28"/>
  <!-- Símbolo minimalista Samsung Pass: "P" + anéis de impressão digital/chave -->
  <g fill="none" stroke="#FFFFFF" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 41 79 V 32 H 57 A 16 16 0 0 1 57 64 H 49"/>
  </g>
  <!-- Arco interno biométrico dentro do laço do P -->
  <path d="${arcPath(55.5, 48, 8.2, -135, 110)}" fill="none" stroke="#CFFAFE" stroke-width="4.2" stroke-linecap="round"/>
  <circle cx="55.5" cy="48" r="3.4" fill="#FFFFFF"/>
</svg>`;
}

/**
 * 6. Samsung Cloud (com.samsung.android.scloud)
 * Superelipse azul One UI + nuvem geométrica crispCloudPath + setas de sincronização.
 */
function renderSamsungCloud(edge = 1024, uid = 'scloud'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const cloud = crispCloudPath(21, 71, 66, 40);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${uid}-cloud" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil Material sob a nuvem -->
  <path d="${crispCloudPath(21, 74, 66, 40)}" fill="#1E3A8A" fill-opacity="0.22"/>
  <!-- Nuvem principal em vidro fosco claro -->
  <path d="${cloud}" fill="url(#${uid}-cloud)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.95"/>
  <!-- Duas setas discretas de sincronização (subir / descer) -->
  <g fill="none" stroke="#2563EB" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 46.5 61 V 46"/>
    <path d="M 41.5 51 L 46.5 46 L 51.5 51"/>
    <path d="M 60.5 46 V 61"/>
    <path d="M 55.5 56 L 60.5 61 L 65.5 56"/>
  </g>
</svg>`;
}

/**
 * 7. Samsung Find (com.samsung.android.app.find)
 * Superelipse azul One UI + ondas de radar concêntricas + pino mapPinPath exato.
 */
function renderSamsungFind(edge = 1024, uid = 'sfind'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const pin = mapPinPath(54, 45, 19.5, 81);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1E40AF"/>
    </linearGradient>
    <linearGradient id="${uid}-pin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="26" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Arcos de radar concêntricos em azul celeste / vidro fosco -->
  <g fill="none" stroke="#BAE6FD" stroke-linecap="round">
    <path d="${arcPath(54, 45, 31, -48, 48)}" stroke-width="3.6" stroke-opacity="0.58"/>
    <path d="${arcPath(54, 45, 31, 132, 228)}" stroke-width="3.6" stroke-opacity="0.58"/>
    <path d="${arcPath(54, 45, 25, -36, 36)}" stroke-width="3.2" stroke-opacity="0.82"/>
    <path d="${arcPath(54, 45, 25, 144, 216)}" stroke-width="3.2" stroke-opacity="0.82"/>
  </g>
  <!-- Disco de base sob a ponta do pino -->
  <circle cx="54" cy="80.5" r="7" fill="#93C5FD" fill-opacity="0.45"/>
  <!-- Sombra e pino principal tangente -->
  <path d="${mapPinPath(54, 47.5, 19.5, 83.5)}" fill="#1E3A8A" fill-opacity="0.22"/>
  <path d="${pin}" fill="url(#${uid}-pin)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.95"/>
  <!-- Lente circular interna -->
  <circle cx="54" cy="45" r="8.8" fill="#2563EB"/>
  <circle cx="54" cy="45" r="4.2" fill="#BAE6FD"/>
</svg>`;
}

/**
 * 8. TikTok Lite (com.zhiliaoapp.musically.go)
 * Identidade invertida oficial: superelipse branca em vidro fosco + nota musical
 * preta com deslocamento cromático em ciano (#25F4EE) e magenta (#FE2C55).
 */
function renderTikTokLite(edge = 1024, uid = 'ttlite'): string {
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
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#CBD5E1" stroke-width="1"/>
  <circle cx="30" cy="24" r="40" fill="#FFFFFF" fill-opacity="0.72" clip-path="url(#${uid}-clip)"/>
  <path d="${notePath}" fill="#25F4EE" transform="translate(-3.1, -2.7)"/>
  <path d="${notePath}" fill="#FE2C55" transform="translate(3.1, 2.7)"/>
  <path d="${notePath}" fill="#111318"/>
</svg>`;
}

/**
 * 9. Grindr (com.grindrapp.android)
 * Superelipse amarelo vibrante (#FFCA00) + máscara minimalista escura (#231F20)
 * com dois recortes circulares simétricos para os olhos e boca horizontal.
 */
function renderGrindr(edge = 1024, uid = 'grnd'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const mask = `M 54 22
    C 72.5 22, 81.5 32.5, 81.5 47.5
    C 81.5 62.5, 74.5 78.5, 59.5 84.5
    C 56.2 85.8, 51.8 85.8, 48.5 84.5
    C 33.5 78.5, 26.5 62.5, 26.5 47.5
    C 26.5 32.5, 35.5 22, 54 22 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFE03D"/>
      <stop offset="100%" stop-color="#F5B800"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="32" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.24" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra tonal sob a máscara -->
  <path d="${mask}" fill="#92400E" fill-opacity="0.18" transform="translate(0, 2.2)"/>
  <!-- Máscara minimalista oficial em alto contraste -->
  <path d="${mask}" fill="#231F20"/>
  <!-- Brilho sutil fosco na metade superior da máscara -->
  <path d="M 32 42 C 34 31, 43 26, 54 26 C 65 26, 74 31, 76 42 C 66 37, 42 37, 32 42 Z" fill="#FFFFFF" fill-opacity="0.08"/>
  <!-- Olhos e boca geométricos simétricos -->
  <circle cx="42" cy="49.5" r="7.2" fill="#FFCA00"/>
  <circle cx="66" cy="49.5" r="7.2" fill="#FFCA00"/>
  <line x1="46.5" y1="69" x2="61.5" y2="69" stroke="#FFCA00" stroke-width="5.2" stroke-linecap="round"/>
</svg>`;
}

/**
 * 10. Next (br.com.bradesco.next)
 * Superelipse escura em grafite fosco + "n" geométrico contínuo em verde neon (#00FF5F).
 */
function renderNext(edge = 1024, uid = 'nxt'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E2430"/>
      <stop offset="100%" stop-color="#090C10"/>
    </linearGradient>
    <linearGradient id="${uid}-neon" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3DFF87"/>
      <stop offset="100%" stop-color="#00D950"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <!-- Plano diagonal sutil em vidro escuro -->
  <polygon points="0,0 108,0 108,38 0,72" fill="#FFFFFF" fill-opacity="0.06" clip-path="url(#${uid}-clip)"/>
  <!-- Halo suave esmeralda atrás da curva -->
  <circle cx="54" cy="54" r="30" fill="#00FF5F" fill-opacity="0.1"/>
  <!-- Curva "n" geométrica oficial do banco Next (sem fonte) -->
  <path d="M 33 75 V 47 C 33 35.5 42.2 28.5 54 28.5 C 65.8 28.5 75 35.5 75 47 V 75" fill="none" stroke="url(#${uid}-neon)" stroke-width="14.5" stroke-linecap="round"/>
  <!-- Realce sutil de vidro fosco acompanhando o arco -->
  <path d="M 33 64 V 47 C 33 35.5 42.2 28.5 54 28.5 C 60.5 28.5 66.2 30.8 70.0 34.8" fill="none" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;
}

/**
 * 11. e-Título (br.jus.tse.eleitoral.etitulo)
 * Cartão digital eleitoral em azul federal (#124E9E) com faixas verde/amarelo Brasil
 * e elemento de identificação cidadã em vidro fosco.
 */
function renderETitulo(edge = 1024, uid = 'etit'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const card = roundedRectPath(20, 31, 68, 46, 8.5);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E64C8"/>
      <stop offset="100%" stop-color="#0B2E6E"/>
    </linearGradient>
    <linearGradient id="${uid}-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
    <clipPath id="${uid}-cclip">
      <path d="${card}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <g clip-path="url(#${uid}-clip)">
    <!-- Faixas nacionais integradas ao fundo -->
    <polygon points="0,12 108,0 108,22 0,46" fill="#009C3B" fill-opacity="0.88"/>
    <polygon points="0,34 108,14 108,24 0,48" fill="#FFDF00" fill-opacity="0.95"/>
    <circle cx="28" cy="24" r="38" fill="#FFFFFF" fill-opacity="0.12"/>
  </g>
  <!-- Cartão do e-Título levemente elevado -->
  <g transform="rotate(-6 54 54)">
    <path d="${roundedRectPath(21.5, 34, 68, 46, 8.5)}" fill="#08204D" fill-opacity="0.32"/>
    <path d="${card}" fill="url(#${uid}-card)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.95"/>
    <!-- Barra superior azul institucional dentro do cartão -->
    <rect x="20" y="31" width="68" height="10.5" fill="#124E9E" clip-path="url(#${uid}-cclip)"/>
    <rect x="20" y="40.5" width="68" height="2.4" fill="#009C3B" clip-path="url(#${uid}-cclip)"/>
    <!-- Avatar cidadão (círculo + ombros) -->
    <rect x="26.5" y="47.5" width="18" height="22" rx="4.5" fill="#DBEAFE"/>
    <circle cx="35.5" cy="54.8" r="4.2" fill="#1E40AF"/>
    <path d="M 29.5 66 C 29.5 61.5 32.2 59.8 35.5 59.8 C 38.8 59.8 41.5 61.5 41.5 66 Z" fill="#1E40AF"/>
    <!-- Linhas digitais do título -->
    <g fill="#1E3A8A" fill-opacity="0.72">
      <rect x="50" y="49" width="30" height="4.2" rx="2.1"/>
      <rect x="50" y="56.8" width="23" height="3.6" rx="1.8" fill-opacity="0.45"/>
      <rect x="50" y="63.8" width="15" height="3.6" rx="1.8" fill="#009C3B"/>
    </g>
    <!-- Selo circular amarelo de validação -->
    <circle cx="77" cy="66" r="4.6" fill="#FFDF00"/>
    <path d="M 74.8 66 L 76.4 67.6 L 79.4 64.4" fill="none" stroke="#1E3A8A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;
}

/**
 * Gera uma lâmina exata de 120° do círculo Chrome usando tangência analítica
 * sobre o anel central (zero fendas e zero sobreposição entre cores).
 */
function chromeBladePath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startTangentDeg: number,
  endTangentDeg: number
): string {
  const tLen = Math.sqrt(outerR * outerR - innerR * innerR);
  const rad = (d: number) => (d * Math.PI) / 180;

  const s = rad(startTangentDeg);
  const sxInner = cx + innerR * Math.cos(s);
  const syInner = cy + innerR * Math.sin(s);
  // Direção tangente (+90° horário em coordenadas SVG)
  const sxOuter = sxInner + tLen * Math.cos(s + Math.PI / 2);
  const syOuter = syInner + tLen * Math.sin(s + Math.PI / 2);

  const e = rad(endTangentDeg);
  const exInner = cx + innerR * Math.cos(e);
  const eyInner = cy + innerR * Math.sin(e);
  const exOuter = exInner + tLen * Math.cos(e + Math.PI / 2);
  const eyOuter = eyInner + tLen * Math.sin(e + Math.PI / 2);

  const f = (n: number) => Math.round(n * 100) / 100;
  return [
    `M ${f(sxInner)} ${f(syInner)}`,
    `L ${f(sxOuter)} ${f(syOuter)}`,
    `A ${f(outerR)} ${f(outerR)} 0 0 1 ${f(exOuter)} ${f(eyOuter)}`,
    `L ${f(exInner)} ${f(eyInner)}`,
    `A ${f(innerR)} ${f(innerR)} 0 0 0 ${f(sxInner)} ${f(syInner)}`,
    'Z',
  ].join(' ');
}

/**
 * 12. Chrome Beta (com.chrome.beta)
 * Roda geométrica oficial Chrome (120° exatos) + selo inferior direito BETA
 * com letra "B" puramente vetorial (sem <text>).
 */
function renderChromeBeta(edge = 1024, uid = 'cbeta'): string {
  const rOuter = 40;
  const rInner = 19.6;
  const redBlade = chromeBladePath(54, 54, rOuter, rInner, 150, -90);
  const yellowBlade = chromeBladePath(54, 54, rOuter, rInner, -90, 30);
  const greenBlade = chromeBladePath(54, 54, rOuter, rInner, 30, 150);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F85149"/>
      <stop offset="100%" stop-color="#D93025"/>
    </linearGradient>
    <linearGradient id="${uid}-yel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFD43B"/>
      <stop offset="100%" stop-color="#F4B400"/>
    </linearGradient>
    <linearGradient id="${uid}-grn" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34A853"/>
      <stop offset="100%" stop-color="#1E8E3E"/>
    </linearGradient>
    <linearGradient id="${uid}-core" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4285F4"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${uid}-badge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="${rOuter}"/>
    </clipPath>
  </defs>
  <!-- Roda Chrome exata em 3 lâminas tangentes de 120° -->
  <path d="${redBlade}" fill="url(#${uid}-red)"/>
  <path d="${yellowBlade}" fill="url(#${uid}-yel)"/>
  <path d="${greenBlade}" fill="url(#${uid}-grn)"/>
  <!-- Brilho sutil superior em vidro fosco -->
  <circle cx="40" cy="30" r="34" fill="#FFFFFF" fill-opacity="0.14" clip-path="url(#${uid}-clip)"/>
  <!-- Anel branco + núcleo azul perfeito -->
  <circle cx="54" cy="54" r="${rInner}" fill="#FFFFFF"/>
  <circle cx="54" cy="54" r="15.2" fill="url(#${uid}-core)"/>
  <!-- Selo Beta flutuante no canto inferior direito (fora do núcleo azul) -->
  <rect x="64" y="67.5" width="32" height="22" rx="6.2" fill="#0F172A" fill-opacity="0.34" transform="translate(0, 1.8)"/>
  <rect x="64" y="67.5" width="32" height="22" rx="6.2" fill="url(#${uid}-badge)" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.92"/>
  <!-- "B" geométrico puro (sem fonte) + barras de indicação Beta -->
  <path d="M 70.5 83.7 V 73.3 H 75.1 C 77.2 73.3 78.5 74.4 78.5 75.9 C 78.5 77.1 77.8 77.9 76.7 78.2 C 78.1 78.5 79.0 79.5 79.0 80.9 C 79.0 82.6 77.6 83.7 75.3 83.7 Z M 73.1 77.4 H 74.9 C 75.6 77.4 76.0 77.0 76.0 76.3 C 76.0 75.6 75.6 75.2 74.9 75.2 H 73.1 Z M 73.1 81.7 H 75.1 C 75.9 81.7 76.4 81.3 76.4 80.5 C 76.4 79.8 75.9 79.3 75.1 79.3 H 73.1 Z" fill="#FFFFFF" fill-rule="evenodd"/>
  <rect x="82.2" y="74.4" width="8.0" height="2.6" rx="1.3" fill="#FFD43B"/>
  <rect x="82.2" y="79.2" width="5.8" height="2.6" rx="1.3" fill="#94A3B8"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH6: Record<string, (edge?: number) => string> = {
  ic_samsung_notes: (edge = 1024) => renderSamsungNotes(edge),
  ic_samsung_health: (edge = 1024) => renderSamsungHealth(edge),
  ic_samsung_wallet: (edge = 1024) => renderSamsungWallet(edge),
  ic_samsung_members: (edge = 1024) => renderSamsungMembers(edge),
  ic_samsung_pass: (edge = 1024) => renderSamsungPass(edge),
  ic_samsung_cloud: (edge = 1024) => renderSamsungCloud(edge),
  ic_samsung_find: (edge = 1024) => renderSamsungFind(edge),
  ic_tiktok_lite: (edge = 1024) => renderTikTokLite(edge),
  ic_grindr: (edge = 1024) => renderGrindr(edge),
  ic_next: (edge = 1024) => renderNext(edge),
  ic_e_titulo: (edge = 1024) => renderETitulo(edge),
  ic_chrome_beta: (edge = 1024) => renderChromeBeta(edge),
};

export const BATCH6_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_samsung_notes',
    pngFilename: 'ic_samsung_notes.png',
    name: 'Samsung Notes',
    packageName: 'com.samsung.android.app.notes',
    batch: 'lote-06',
    previousIssue: 'Antes usava placeholder genérico sem a identidade coral/vermelha e caneta S Pen.',
    researchSummary:
      'Referência oficial Samsung Notes (One UI): ícone coral-vermelho com caderno pautado e caneta estilizada.',
    geometryNote: 'Superelipse One UI + folha em vidro fosco com sombra tonal + stylus diagonal.',
    palette: [
      { name: 'Coral One UI', hex: '#FF6B5B' },
      { name: 'Vermelho Notas', hex: '#E53935' },
      { name: 'Âmbar S Pen', hex: '#FDE68A' },
    ],
  },
  {
    resourceName: 'ic_samsung_health',
    pngFilename: 'ic_samsung_health.png',
    name: 'Samsung Health',
    packageName: 'com.sec.android.app.shealth',
    batch: 'lote-06',
    previousIssue: 'Antes usava símbolo genérico sem a silhueta oficial do corredor.',
    researchSummary:
      'Referência oficial Samsung Health: gradiente verde-esmeralda para teal com silhueta branca em corrida.',
    geometryNote: 'Superelipse verde-teal + anel fosco translúcido + figura humana em traços simétricos.',
    palette: [
      { name: 'Verde Vivo', hex: '#4ADE80' },
      { name: 'Esmeralda', hex: '#16A34A' },
      { name: 'Teal', hex: '#0D9488' },
    ],
  },
  {
    resourceName: 'ic_samsung_wallet',
    pngFilename: 'ic_samsung_wallet.png',
    name: 'Samsung Wallet',
    packageName: 'com.samsung.android.spay',
    batch: 'lote-06',
    previousIssue: 'Antes caía em ícone genérico de cartão único sem camadas.',
    researchSummary:
      'Referência oficial Samsung Wallet: base azul-violeta com leque colorido de cartões empilhados.',
    geometryNote: '3 cartões em camadas tonais + bolso frontal branco fosco com recorte superior.',
    palette: [
      { name: 'Azul Wallet', hex: '#3B82F6' },
      { name: 'Índigo', hex: '#4F46E5' },
      { name: 'Coral', hex: '#FB7185' },
      { name: 'Ciano', hex: '#38BDF8' },
    ],
  },
  {
    resourceName: 'ic_samsung_members',
    pngFilename: 'ic_samsung_members.png',
    name: 'Samsung Members',
    packageName: 'com.samsung.android.voc',
    batch: 'lote-06',
    previousIssue: 'Antes exibia monograma genérico sem a linguagem One UI.',
    researchSummary:
      'Referência oficial Samsung Members: azul vibrante One UI com o “M” geométrico espesso em branco.',
    geometryNote: 'Superelipse azul em camadas + “M” vetorial contínuo com pontas arredondadas (sem fonte).',
    palette: [
      { name: 'Azul Celeste', hex: '#38BDF8' },
      { name: 'Samsung Blue', hex: '#0284C7' },
      { name: 'Cobalto', hex: '#1D4ED8' },
    ],
  },
  {
    resourceName: 'ic_samsung_pass',
    pngFilename: 'ic_samsung_pass.png',
    name: 'Samsung Pass',
    packageName: 'com.samsung.android.samsungpass',
    batch: 'lote-06',
    previousIssue: 'Antes caía em fallback sem identidade biométrica.',
    researchSummary:
      'Referência oficial Samsung Pass: gradiente ciano-azul com símbolo de segurança/chave em “P”.',
    geometryNote: 'Superelipse ciano-azul + anel biométrico + arco circular interno preciso.',
    palette: [
      { name: 'Ciano Pass', hex: '#22D3EE' },
      { name: 'Azul Claro', hex: '#0EA5E9' },
      { name: 'Azul Profundo', hex: '#0369A1' },
    ],
  },
  {
    resourceName: 'ic_samsung_cloud',
    pngFilename: 'ic_samsung_cloud.png',
    name: 'Samsung Cloud',
    packageName: 'com.samsung.android.scloud',
    batch: 'lote-06',
    previousIssue: 'Antes exibia fallback genérico sem nuvem de sincronização.',
    researchSummary:
      'Referência oficial Samsung Cloud: azul One UI com nuvem branca minimalista e foco em sincronização.',
    geometryNote: 'Nuvem construída por interseções analíticas de 3 círculos + setas duplas simétricas.',
    palette: [
      { name: 'Azul Céu', hex: '#60A5FA' },
      { name: 'Cloud Blue', hex: '#2563EB' },
      { name: 'Branco Fosco', hex: '#DBEAFE' },
    ],
  },
  {
    resourceName: 'ic_samsung_find',
    pngFilename: 'ic_samsung_find.png',
    name: 'Samsung Find',
    packageName: 'com.samsung.android.app.find',
    batch: 'lote-06',
    previousIssue: 'Antes não trazia o pino combinado com ondas de localização.',
    researchSummary:
      'Referência oficial Samsung Find: pino de localização branco cercado por arcos de radar azul celeste.',
    geometryNote: 'mapPinPath tangente exato + 4 arcos concêntricos simétricos em vidro fosco.',
    palette: [
      { name: 'Azul Radar', hex: '#38BDF8' },
      { name: 'Azul Find', hex: '#2563EB' },
      { name: 'Névoa Celeste', hex: '#BAE6FD' },
    ],
  },
  {
    resourceName: 'ic_tiktok_lite',
    pngFilename: 'ic_tiktok_lite.png',
    name: 'TikTok Lite',
    packageName: 'com.zhiliaoapp.musically.go',
    batch: 'lote-06',
    previousIssue: 'Antes caía em nota musical genérica rosa (regex “musically”).',
    researchSummary:
      'Referência oficial TikTok Lite: identidade invertida em fundo branco com nota preta e glitch ciano/magenta.',
    geometryNote: 'Superelipse branca fosca + 3 camadas da nota oficial deslocadas em (±3,1; ±2,7).',
    palette: [
      { name: 'Branco Fosco', hex: '#FFFFFF' },
      { name: 'TikTok Cyan', hex: '#25F4EE' },
      { name: 'TikTok Red', hex: '#FE2C55' },
      { name: 'Grafite', hex: '#111318' },
    ],
  },
  {
    resourceName: 'ic_grindr',
    pngFilename: 'ic_grindr.png',
    name: 'Grindr',
    packageName: 'com.grindrapp.android',
    batch: 'lote-06',
    previousIssue: 'Antes exibia monograma genérico sem a máscara amarela e preta.',
    researchSummary:
      'Referência oficial Grindr: fundo amarelo vibrante #FFCA00 com máscara escura minimalista.',
    geometryNote: 'Superelipse amarela + máscara Bézier simétrica com olhos circulares exatos.',
    palette: [
      { name: 'Amarelo Grindr', hex: '#FFCA00' },
      { name: 'Preto Máscara', hex: '#231F20' },
    ],
  },
  {
    resourceName: 'ic_next',
    pngFilename: 'ic_next.png',
    name: 'Next',
    packageName: 'br.com.bradesco.next',
    batch: 'lote-06',
    previousIssue: 'Antes exibia monograma genérico sem o contraste preto + verde neon.',
    researchSummary:
      'Referência oficial banco Next: fundo grafite/preto com destaque característico em verde neon #00FF5F.',
    geometryNote: 'Superelipse escura em vidro fosco + curva “n” contínua sem fonte.',
    palette: [
      { name: 'Grafite Next', hex: '#1E2430' },
      { name: 'Preto Base', hex: '#090C10' },
      { name: 'Neon Green', hex: '#00FF5F' },
    ],
  },
  {
    resourceName: 'ic_e_titulo',
    pngFilename: 'ic_e_titulo.png',
    name: 'e-Título',
    packageName: 'br.jus.tse.eleitoral.etitulo',
    batch: 'lote-06',
    previousIssue: 'Antes exibia apenas letras genéricas sem referência ao documento digital.',
    researchSummary:
      'Referência oficial TSE e-Título: cartão de identificação eleitoral com azul institucional, verde e amarelo.',
    geometryNote: 'Superelipse federal + cartão inclinado com avatar cidadão e selo circular de validação.',
    palette: [
      { name: 'Azul TSE', hex: '#124E9E' },
      { name: 'Verde Brasil', hex: '#009C3B' },
      { name: 'Amarelo Ouro', hex: '#FFDF00' },
    ],
  },
  {
    resourceName: 'ic_chrome_beta',
    pngFilename: 'ic_chrome_beta.png',
    name: 'Chrome Beta',
    packageName: 'com.chrome.beta',
    batch: 'lote-06',
    previousIssue: 'Antes não trazia a roda oficial de 120° com o selo Beta.',
    researchSummary:
      'Referência oficial Google Chrome Beta: roda tricolor clássica com badge escuro de versão Beta.',
    geometryNote: '3 lâminas tangentes analíticas exatas (120°) + selo inferior com “B” puramente vetorial.',
    palette: [
      { name: 'Vermelho', hex: '#D93025' },
      { name: 'Amarelo', hex: '#F4B400' },
      { name: 'Verde', hex: '#34A853' },
      { name: 'Azul Core', hex: '#4285F4' },
    ],
  },
];
