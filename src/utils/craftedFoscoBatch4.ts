import { superellipsePath } from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Google Fotos (com.google.android.apps.photos)
 * Catavento oficial de 4 semicírculos exatos (r = 18.5) com rotação de 90° em (54, 54).
 */
function renderGooglePhotos(edge = 1024, uid = 'gp'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const r = 18.5;
  // Pétala base: reta vertical de (54, 17) até (54, 54) com arco semicircular voltado para a direita
  const petalPath = `M 54 ${54 - r * 2} A ${r} ${r} 0 0 1 54 54 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <!-- Pétala superior (vermelho) -->
  <path d="${petalPath}" fill="#EA4335"/>
  <!-- Pétala direita (azul) -->
  <path d="${petalPath}" fill="#4285F4" transform="rotate(90 54 54)"/>
  <!-- Pétala inferior (verde) -->
  <path d="${petalPath}" fill="#34A853" transform="rotate(180 54 54)"/>
  <!-- Pétala esquerda (amarelo) -->
  <path d="${petalPath}" fill="#FBBC04" transform="rotate(270 54 54)"/>
  <!-- Relevo suave de vidro fosco no miolo óptico -->
  <circle cx="54" cy="54" r="6" fill="#FFFFFF" fill-opacity="0.92"/>
  <circle cx="54" cy="54" r="37" fill="url(#${uid}-frost)" pointer-events="none"/>
</svg>`;
}

/**
 * 2. Threads (com.instagram.barcelona)
 * Traço contínuo oficial @ da Meta escalado uniformemente (0.35x) em superelipse escura fosca.
 */
function renderThreads(edge = 1024, uid = 'th'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  // Path oficial Meta Threads (viewBox original 192x192)
  const metaThreadsPath =
    'M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#222630"/>
      <stop offset="100%" stop-color="#090A0E"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.22"/>
  <circle cx="30" cy="26" r="44" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <g transform="translate(22.32, 22.32) scale(0.33)">
    <path d="${metaThreadsPath}" fill="#FFFFFF"/>
  </g>
</svg>`;
}

/**
 * 3. X (com.twitter.android)
 * Marca geométrica oficial double-struck (barra diagonal dupla vazada + traço diagonal simples).
 */
function renderXApp(edge = 1024, uid = 'xx'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  // X geométrico autêntico (sem fonte), proporção exata centralizada
  const xLogo =
    'M 68.5 27 H 78.2 L 57.0 51.2 L 82.0 81 H 62.4 L 47.0 61.0 L 29.5 81 H 19.8 L 42.4 55.2 L 18.5 27 H 38.6 L 52.5 45.3 Z M 65.1 75.5 H 70.5 L 35.6 32.2 H 29.8 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E212B"/>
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
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.22"/>
  <circle cx="76" cy="30" r="42" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <path d="${xLogo}" fill="#FFFFFF" fill-rule="evenodd"/>
</svg>`;
}

/**
 * 4. Facebook (com.facebook.katana)
 * Círculo perfeito Facebook Blue (#0866FF) com o "f" minúsculo oficial branco.
 */
function renderFacebook(edge = 1024, uid = 'fb'): string {
  const fGlyph = `M 60.2 95
    V 59.8
    H 71.4
    L 73.4 47.0
    H 60.2
    V 39.2
    C 60.2 35.4, 61.6 32.8, 67.2 32.8
    H 73.8
    V 21.8
    C 72.0 21.5, 67.8 21.0, 62.6 21.0
    C 51.6 21.0, 44.8 27.6, 44.8 39.6
    V 47.0
    H 34.4
    V 59.8
    H 44.8
    V 95
    Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E7DFF"/>
      <stop offset="100%" stop-color="#0553D6"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-blue)"/>
  <circle cx="36" cy="30" r="34" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <path d="${fGlyph}" fill="#FFFFFF" clip-path="url(#${uid}-clip)"/>
</svg>`;
}

/**
 * 5. ChatGPT (com.openai.chatgpt)
 * Nó hexagonal simétrico (6 laços a cada 60°) sobre esmeralda oficial #10A37F.
 */
function renderChatGPT(edge = 1024, uid = 'cg'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const loop =
    'M 54 44.5 C 54 31.5, 42.5 24, 33.5 30 C 26 35, 25.5 45.5, 33 52.5 L 54 64.5';
  const petals = [0, 60, 120, 180, 240, 300]
    .map(
      (deg) =>
        `<path d="${loop}" fill="none" stroke="#FFFFFF" stroke-width="5.1" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${deg} 54 54)"/>`
    )
    .join('\n  ');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#19C398"/>
      <stop offset="100%" stop-color="#0B7A5E"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#D1FAE5" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="72" cy="30" r="38" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  ${petals}
  <circle cx="54" cy="54" r="7.5" fill="#10A37F"/>
</svg>`;
}

/**
 * 6. Claude (com.anthropic.claude)
 * Estrela radial orgânica em terracota oficial (#D97757) sobre base marfim fosca (#FAF9F5).
 */
function renderClaude(edge = 1024, uid = 'cl'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const rayAngles = [0, 29, 59, 91, 121, 151, 180, 209, 238, 270, 300, 331];
  const rayLengths = [30, 24, 31, 27, 29, 24, 31, 26, 30, 26, 29, 25];
  const rays = rayAngles
    .map((deg, idx) => {
      const len = rayLengths[idx];
      const rad = (deg * Math.PI) / 180;
      const x2 = (54 + Math.cos(rad) * len).toFixed(2);
      const y2 = (54 + Math.sin(rad) * len).toFixed(2);
      const w = idx % 2 === 0 ? '5.4' : '4.4';
      return `<line x1="54" y1="54" x2="${x2}" y2="${y2}" stroke="url(#${uid}-terra)" stroke-width="${w}" stroke-linecap="round"/>`;
    })
    .join('\n  ');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF9F5"/>
      <stop offset="100%" stop-color="#EAE4D9"/>
    </linearGradient>
    <linearGradient id="${uid}-terra" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E58465"/>
      <stop offset="100%" stop-color="#C86342"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  ${rays}
  <circle cx="54" cy="54" r="6.2" fill="#D97757"/>
</svg>`;
}

/**
 * 7. Meta AI (com.facebook.stella)
 * Anel luminoso contínuo em gradiente azul, ciano, violeta e rosa sobre base fosca profunda.
 */
function renderMetaAI(edge = 1024, uid = 'ma'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E2436"/>
      <stop offset="100%" stop-color="#0B0F19"/>
    </linearGradient>
    <linearGradient id="${uid}-ring1" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#06B6D4"/>
      <stop offset="45%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>
    <linearGradient id="${uid}-ring2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EC4899"/>
      <stop offset="55%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.18"/>
  <circle cx="54" cy="54" r="24" fill="none" stroke="url(#${uid}-ring1)" stroke-width="11"/>
  <circle cx="54" cy="54" r="24" fill="none" stroke="url(#${uid}-ring2)" stroke-width="11" stroke-dasharray="88 160" stroke-linecap="round" transform="rotate(-115 54 54)"/>
  <circle cx="44" cy="36" r="18" fill="#FFFFFF" fill-opacity="0.08"/>
</svg>`;
}

/**
 * 8. Grok (ai.x.grok)
 * Identidade 2025: singularidade / disco orbital com anel inclinado atravessando a lua/G.
 */
function renderGrok(edge = 1024, uid = 'gk'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E2028"/>
      <stop offset="100%" stop-color="#060709"/>
    </linearGradient>
    <linearGradient id="${uid}-slash" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="50%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.22"/>
  <circle cx="32" cy="28" r="42" fill="#FFFFFF" fill-opacity="0.08" clip-path="url(#${uid}-clip)"/>
  <!-- Anel principal com abertura superior-direita (conceito buraco negro / G) -->
  <path d="M 73.5 34.5 A 26.5 26.5 0 1 0 77.5 67.5" fill="none" stroke="#FFFFFF" stroke-width="7.8" stroke-linecap="round"/>
  <!-- Barra diagonal de acreção atravessando a esfera -->
  <path d="M 21 83 L 84 22" fill="none" stroke="url(#${uid}-slash)" stroke-width="6.8" stroke-linecap="round"/>
  <!-- Halo fosco sutil no corte central -->
  <circle cx="54" cy="54" r="14" fill="#FFFFFF" fill-opacity="0.07"/>
</svg>`;
}

/**
 * 9. Apple Music (com.apple.android.music)
 * Gradiente vibrante vermelho-rosa (#FB5C74 -> #FA243C) + colcheia dupla oficial.
 */
function renderAppleMusic(edge = 1024, uid = 'am'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB5C74"/>
      <stop offset="52%" stop-color="#FA2D48"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFE4E6" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="28" r="44" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Nota musical dupla inclinada oficial -->
  <g fill="#FFFFFF">
    <path d="M 41 34.5 L 74.5 27.5 C 76.8 27.0 79 28.8 79 31.2 V 66.5 C 79 73.2 73.8 78.2 67.2 78.2 C 61.8 78.2 58 74.8 58 70.0 C 58 64.5 62.6 61.0 69.2 61.0 C 71.2 61.0 72.5 61.2 73.5 61.5 V 41.2 L 46.5 47.0 V 72.2 C 46.5 78.9 41.3 83.9 34.7 83.9 C 29.3 83.9 25.5 80.5 25.5 75.7 C 25.5 70.2 30.1 66.7 36.7 66.7 C 38.7 66.7 40.0 66.9 41.0 67.2 V 34.5 Z"/>
  </g>
</svg>`;
}

/**
 * 10. Tumblr (com.tumblr)
 * Superelipse azul-marinho oficial (#35465C -> #1D2C40) com o "t" minúsculo clássico branco.
 */
function renderTumblr(edge = 1024, uid = 'tb'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  // "t" Tumblr clássico com curvas mais expressivas e equilíbrio óptico
  const tGlyph = `M 60.0 85.2
    C 47.4 85.2, 41.2 78.2, 41.2 66.2
    V 47.6
    H 32.0
    V 38.4
    C 40.4 35.4, 44.8 28.4, 45.8 20.6
    H 55.8
    V 35.8
    H 71.0
    V 47.6
    H 55.8
    V 64.8
    C 55.8 70.6, 58.6 73.4, 63.8 73.4
    C 66.8 73.4, 69.4 72.4, 71.4 71.0
    V 82.0
    C 68.2 84.0, 64.4 85.2, 60.0 85.2 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3A5F"/>
      <stop offset="55%" stop-color="#0F2544"/>
      <stop offset="100%" stop-color="#001935"/>
    </linearGradient>
    <linearGradient id="${uid}-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#529ECC" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#1D4ED8" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="${uid}-tfill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <!-- Camada Material Expressive: folha tonal elevada deslocada -->
  <g clip-path="url(#${uid}-clip)">
    <rect x="34" y="10" width="66" height="66" rx="22" fill="url(#${uid}-card)" stroke="#7DD3FC" stroke-width="0.9" stroke-opacity="0.38" transform="rotate(14 67 43)"/>
    <!-- Faixa diagonal sutil de elevação inferior -->
    <polygon points="10,74 98,42 98,100 10,100" fill="#0B1F3A" fill-opacity="0.55"/>
    <line x1="10" y1="74" x2="98" y2="42" stroke="#7DD3FC" stroke-width="0.9" stroke-opacity="0.28"/>
    <!-- Acento pílula azul Tumblr atrás da travessa -->
    <rect x="29" y="34.5" width="46" height="14.5" rx="7.25" fill="#38BDF8" fill-opacity="0.22"/>
  </g>
  <!-- Borda especular sutil de vidro -->
  <path d="${plate}" fill="none" stroke="#FFFFFF" stroke-width="0.85" stroke-opacity="0.18"/>
  <!-- Sombra de elevação Material sutil deslocada sob o glifo -->
  <path d="${tGlyph}" fill="#001024" fill-opacity="0.38" transform="translate(1.8, 2.6)"/>
  <path d="${tGlyph}" fill="url(#${uid}-tfill)"/>
</svg>`;
}

/**
 * 11. VK (com.vkontakte.android)
 * Superelipse azul oficial #0077FF com monograma geométrico VK branco (sem fonte).
 */
function renderVK(edge = 1024, uid = 'vk'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  // Letra "V" geométrica
  const vPath = 'M 25 36 H 35.5 L 43 60 L 50.5 36 H 60.5 L 48.2 72 H 37.8 Z';
  // Letra "K" geométrica integrada à direita
  const kPath = 'M 60.5 36 H 70.5 V 51 L 80.5 36 H 91.5 L 78.8 53.6 L 92.2 72 H 81.0 L 70.5 56.5 V 72 H 60.5 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E88FF"/>
      <stop offset="100%" stop-color="#005CE0"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="32" cy="28" r="40" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <g transform="translate(-4.5, 0)">
    <path d="${vPath}" fill="#FFFFFF"/>
    <path d="${kPath}" fill="#FFFFFF" fill-opacity="0.96"/>
  </g>
</svg>`;
}

/**
 * 12. VSCO (com.vsco.cam)
 * Abertura/sunburst minimalista monocromática oficial (16 raios externos + anel interno preciso).
 */
function renderVSCO(edge = 1024, uid = 'vs'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const outerTicks = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const x1 = (54 + Math.cos(a) * 23).toFixed(2);
    const y1 = (54 + Math.sin(a) * 23).toFixed(2);
    const x2 = (54 + Math.cos(a) * 32).toFixed(2);
    const y2 = (54 + Math.sin(a) * 32).toFixed(2);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }).join('\n    ');
  const innerTicks = Array.from({ length: 8 }, (_, i) => {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const x1 = (54 + Math.cos(a) * 9.5).toFixed(2);
    const y1 = (54 + Math.sin(a) * 9.5).toFixed(2);
    const x2 = (54 + Math.cos(a) * 16.5).toFixed(2);
    const y2 = (54 + Math.sin(a) * 16.5).toFixed(2);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }).join('\n    ');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E5E7EB"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.9"/>
  <g stroke="#141517" stroke-width="2.6" stroke-linecap="round">
    ${outerTicks}
  </g>
  <circle cx="54" cy="54" r="19.5" fill="none" stroke="#141517" stroke-width="1.8" stroke-opacity="0.88"/>
  <g stroke="#141517" stroke-width="2.3" stroke-linecap="round">
    ${innerTicks}
  </g>
  <circle cx="54" cy="54" r="4.8" fill="#141517"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH4: Record<string, (edge?: number) => string> = {
  ic_google_photos: (edge = 1024) => renderGooglePhotos(edge),
  ic_threads: (edge = 1024) => renderThreads(edge),
  ic_x: (edge = 1024) => renderXApp(edge),
  ic_facebook: (edge = 1024) => renderFacebook(edge),
  ic_chatgpt: (edge = 1024) => renderChatGPT(edge),
  ic_claude: (edge = 1024) => renderClaude(edge),
  ic_meta_ai: (edge = 1024) => renderMetaAI(edge),
  ic_grok: (edge = 1024) => renderGrok(edge),
  ic_apple_music: (edge = 1024) => renderAppleMusic(edge),
  ic_tumblr: (edge = 1024) => renderTumblr(edge),
  ic_vk: (edge = 1024) => renderVK(edge),
  ic_vsco: (edge = 1024) => renderVSCO(edge),
};

export const BATCH4_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_google_photos',
    pngFilename: 'ic_google_photos.png',
    name: 'Fotos',
    packageName: 'com.google.android.apps.photos',
    batch: 'lote-04',
    previousIssue: 'Antes usava um placeholder genérico de paisagem em círculo azul.',
    researchSummary:
      'Referência oficial Google Photos: catavento de 4 semicírculos exatos nas cores Google (#EA4335, #4285F4, #34A853, #FBBC04).',
    geometryNote: '4 arcos semicirculares r = 18,5 com rotação exata de 90° em torno de (54, 54).',
    palette: [
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Azul', hex: '#4285F4' },
      { name: 'Verde', hex: '#34A853' },
      { name: 'Amarelo', hex: '#FBBC04' },
    ],
  },
  {
    resourceName: 'ic_threads',
    pngFilename: 'ic_threads.png',
    name: 'Threads',
    packageName: 'com.instagram.barcelona',
    batch: 'lote-04',
    previousIssue: 'Antes caía em monograma genérico sem o símbolo @ contínuo.',
    researchSummary:
      'Referência oficial Meta Threads: espiral contínua @ em alto contraste sobre fundo escuro.',
    geometryNote: 'Curva oficial escalada em proporção 1:1 dentro de superelipse escura fosca.',
    palette: [
      { name: 'Grafite Escuro', hex: '#222630' },
      { name: 'Preto', hex: '#090A0E' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_x',
    pngFilename: 'ic_x.png',
    name: 'X',
    packageName: 'com.twitter.android',
    batch: 'lote-04',
    previousIssue: 'Antes exibia um círculo azul com a letra “X” em fonte comum.',
    researchSummary:
      'Referência oficial X: monograma geométrico double-struck em alto contraste preto e branco.',
    geometryNote: 'Vetor evenodd com diagonal vazada precisa (sem fonte) em superelipse escura.',
    palette: [
      { name: 'Obsidiana', hex: '#1E212B' },
      { name: 'Preto', hex: '#050608' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_facebook',
    pngFilename: 'ic_facebook.png',
    name: 'Facebook',
    packageName: 'com.facebook.katana',
    batch: 'lote-04',
    previousIssue: 'Antes exibia um livro aberto (falso positivo de regex “book”).',
    researchSummary:
      'Referência oficial Facebook: círculo azul #0866FF com o “f” minúsculo branco.',
    geometryNote: 'Círculo perfeito r = 41 com plano fosco sutil e “f” recortado na base.',
    palette: [
      { name: 'Facebook Blue', hex: '#1E7DFF' },
      { name: 'Azul Fundo', hex: '#0553D6' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_chatgpt',
    pngFilename: 'ic_chatgpt.png',
    name: 'ChatGPT',
    packageName: 'com.openai.chatgpt',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem a flor/nó geométrico.',
    researchSummary:
      'Referência oficial OpenAI / ChatGPT: nó hexagonal de 6 laços simétricos em #10A37F.',
    geometryNote: '6 curvas idênticas rotacionadas a cada 60° exatos em torno de (54, 54).',
    palette: [
      { name: 'ChatGPT Green', hex: '#10A37F' },
      { name: 'Esmeralda Fundo', hex: '#0B7A5E' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_claude',
    pngFilename: 'ic_claude.png',
    name: 'Claude',
    packageName: 'com.anthropic.claude',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem o sunburst terracota.',
    researchSummary:
      'Referência oficial Anthropic Claude: estrela radial orgânica em terracota #D97757 sobre marfim #FAF9F5.',
    geometryNote: '12 raios arredondados calibrados em comprimentos alternados sobre base fosca clara.',
    palette: [
      { name: 'Terracota', hex: '#D97757' },
      { name: 'Argila Escura', hex: '#C86342' },
      { name: 'Marfim', hex: '#FAF9F5' },
    ],
  },
  {
    resourceName: 'ic_meta_ai',
    pngFilename: 'ic_meta_ai.png',
    name: 'Meta AI',
    packageName: 'com.facebook.stella',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem o anel luminoso.',
    researchSummary:
      'Referência oficial Meta AI: anel contínuo em gradiente ciano, azul, violeta e rosa.',
    geometryNote: 'Círculos concêntricos exatos com transição luminosa sobre vidro escuro.',
    palette: [
      { name: 'Ciano', hex: '#06B6D4' },
      { name: 'Azul Meta', hex: '#2563EB' },
      { name: 'Violeta', hex: '#8B5CF6' },
      { name: 'Rosa', hex: '#EC4899' },
    ],
  },
  {
    resourceName: 'ic_grok',
    pngFilename: 'ic_grok.png',
    name: 'Grok',
    packageName: 'ai.x.grok',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem o conceito orbital/slash.',
    researchSummary:
      'Referência atual Grok (xAI): singularidade circular aberta cortada por barra diagonal luminosa.',
    geometryNote: 'Arco r = 26,5 com abertura orientada + linha diagonal limpa sobre superelipse escura.',
    palette: [
      { name: 'Obsidiana', hex: '#1E2028' },
      { name: 'Prata', hex: '#94A3B8' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_apple_music',
    pngFilename: 'ic_apple_music.png',
    name: 'Apple Music',
    packageName: 'com.apple.android.music',
    batch: 'lote-04',
    previousIssue: 'Antes usava a nota musical genérica sem o gradiente e traço característico.',
    researchSummary:
      'Referência oficial Apple Music: gradiente vermelho-rosa (#FB5C74 -> #FA243C) com colcheia dupla branca.',
    geometryNote: 'Superelipse vibrante + colcheia dupla inclinada construída por vetor único contínuo.',
    palette: [
      { name: 'Rosa Coral', hex: '#FB5C74' },
      { name: 'Apple Red', hex: '#FA2D48' },
      { name: 'Carmesim', hex: '#E11D48' },
    ],
  },
  {
    resourceName: 'ic_tumblr',
    pngFilename: 'ic_tumblr.png',
    name: 'Tumblr',
    packageName: 'com.tumblr',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem o “t” característico.',
    researchSummary:
      'Referência oficial Tumblr (#001935 / #529ECC) reinterpretada com camadas tonais e elevação Material Expressive.',
    geometryNote: 'Superelipse marinho + placa diagonal elevada em vidro fosco + acento pílula + “t” esculpido com sombra tonal.',
    palette: [
      { name: 'Azul Índigo', hex: '#1E3A5F' },
      { name: 'Tumblr Navy', hex: '#001935' },
      { name: 'Azul Acento', hex: '#529ECC' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_vk',
    pngFilename: 'ic_vk.png',
    name: 'VK',
    packageName: 'com.vkontakte.android',
    batch: 'lote-04',
    previousIssue: 'Antes exibia as letras “VK” em fonte de sistema sobre quadrado azul simples.',
    researchSummary:
      'Referência oficial VK: azul vibrante #0077FF com monograma geométrico branco.',
    geometryNote: 'V e K desenhados por polígonos vetoriais limpos (sem fonte) em superelipse azul.',
    palette: [
      { name: 'VK Blue', hex: '#1E88FF' },
      { name: 'Azul Fundo', hex: '#005CE0' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_vsco',
    pngFilename: 'ic_vsco.png',
    name: 'VSCO',
    packageName: 'com.vsco.cam',
    batch: 'lote-04',
    previousIssue: 'Antes exibia monograma genérico sem o obturador/sunburst minimalista.',
    researchSummary:
      'Referência oficial VSCO: abertura fotográfica monocromática formada por círculos e raios segmentados.',
    geometryNote: '16 raios externos + aro circular + 8 raios internos em ângulos matematicamente exatos.',
    palette: [
      { name: 'Grafite Puro', hex: '#141517' },
      { name: 'Vidro Claro', hex: '#FFFFFF' },
      { name: 'Cinza Suave', hex: '#E5E7EB' },
    ],
  },
];
