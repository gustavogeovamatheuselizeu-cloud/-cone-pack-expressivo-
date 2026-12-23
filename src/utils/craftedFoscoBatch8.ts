import {
  arcPath,
  roundedRectPath,
  sectorPath,
  superellipsePath,
} from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Brave Browser (com.brave.browser)
 * Cabeça geométrica simétrica do leão Brave no laranja oficial (#FB542B)
 * sobre superelipse branca em vidro fosco.
 */
function renderBrave(edge = 1024, uid = 'brv'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  // Silhueta facetada externa do leão (espelhamento exato em x = 54)
  const lionOuter = `M 54 19.5
    L 66.5 22.8 L 76.2 19.2 L 82.5 26.8 L 79.8 34.8
    L 84.5 42.5 L 80.2 58.2 L 73.2 71.5 L 62.5 82.8 L 54 88.2
    L 45.5 82.8 L 34.8 71.5 L 27.8 58.2 L 23.5 42.5 L 28.2 34.8
    L 25.5 26.8 L 31.8 19.2 L 41.5 22.8 Z`;
  // Máscara facial interna clara
  const lionFace = `M 54 27.5
    L 64.5 31.5 L 70.8 41.8 L 66.8 53.5 L 61.5 60.2 L 62.8 68.5 L 54 74.5
    L 45.2 68.5 L 46.5 60.2 L 41.2 53.5 L 37.2 41.8 L 43.5 31.5 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFF1ED"/>
    </linearGradient>
    <linearGradient id="${uid}-mane" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FF7A33"/>
      <stop offset="55%" stop-color="#FB542B"/>
      <stop offset="100%" stop-color="#D92D20"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${lionOuter}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra sutil sob o brasão -->
  <path d="${lionOuter}" fill="#9A3412" fill-opacity="0.18" transform="translate(0, 2.2)"/>
  <!-- Juba facetada simétrica -->
  <path d="${lionOuter}" fill="url(#${uid}-mane)"/>
  <!-- Plano tonal direito para profundidade geométrica -->
  <rect x="54" y="16" width="38" height="78" fill="#B91C1C" fill-opacity="0.14" clip-path="url(#${uid}-clip)"/>
  <!-- Rosto esculpido em branco fosco -->
  <path d="${lionFace}" fill="#FFFFFF"/>
  <!-- Sobrancelhas / olhos geométricos -->
  <polygon points="41.2,41.8 50.8,46.2 49.0,50.5 40.2,47.2" fill="#FB542B"/>
  <polygon points="66.8,41.8 57.2,46.2 59.0,50.5 67.8,47.2" fill="#E63919"/>
  <!-- Ponte nasal + focinho triangular -->
  <polygon points="54,48.5 58.6,59.5 54,62.8 49.4,59.5" fill="#FB542B"/>
  <!-- Queixo sutil -->
  <polygon points="54,66.2 59.6,69.8 54,73.2 48.4,69.8" fill="#FED7AA"/>
</svg>`;
}

/**
 * 2. Qwen (ai.qwenlm.chat.android)
 * Superelipse índigo-violeta (#6336E7) com hexágono de fita dobrada em 6 pontas (Alibaba Qwen).
 */
function renderQwen(edge = 1024, uid = 'qwn'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const cx = 54;
  const cy = 54;
  const rOuter = 27.5;
  const rInner = 11.5;
  // 6 vértices do hexágono estrelado Qwen em simetria polar exata
  const petals: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a0 = ((i * 60 - 90) * Math.PI) / 180;
    const a1 = ((i * 60 - 30) * Math.PI) / 180;
    const a2 = ((i * 60 + 18) * Math.PI) / 180;
    const p0x = Math.round((cx + Math.cos(a0) * rOuter) * 100) / 100;
    const p0y = Math.round((cy + Math.sin(a0) * rOuter) * 100) / 100;
    const p1x = Math.round((cx + Math.cos(a1) * (rOuter * 0.72)) * 100) / 100;
    const p1y = Math.round((cy + Math.sin(a1) * (rOuter * 0.72)) * 100) / 100;
    const p2x = Math.round((cx + Math.cos(a2) * rInner) * 100) / 100;
    const p2y = Math.round((cy + Math.sin(a2) * rInner) * 100) / 100;
    const p3x = Math.round((cx + Math.cos(a0) * rInner) * 100) / 100;
    const p3y = Math.round((cy + Math.sin(a0) * rInner) * 100) / 100;
    const fill = i % 2 === 0 ? '#FFFFFF' : '#DDD6FE';
    petals.push(
      `<polygon points="${p0x},${p0y} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="${fill}" fill-opacity="${i % 2 === 0 ? '0.96' : '0.88'}"/>`
    );
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#7C5CFC"/>
      <stop offset="52%" stop-color="#615CED"/>
      <stop offset="100%" stop-color="#4338CA"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob a estrela dobrada -->
  <circle cx="54" cy="56" r="24" fill="#1E1B4B" fill-opacity="0.22"/>
  <!-- 6 dobras simétricas da fita Qwen -->
  ${petals.join('')}
  <!-- Núcleo hexagonal/circular limpo -->
  <circle cx="54" cy="54" r="10.2" fill="#4F46E5"/>
  <circle cx="54" cy="54" r="5.2" fill="#C4B5FD" fill-opacity="0.9"/>
</svg>`;
}

/**
 * 3. Localizador / Google Find My Device (com.google.android.apps.adm)
 * Radar-retículo oficial nas 4 cores Google sobre superelipse branca em vidro fosco.
 */
function renderFindMyDevice(edge = 1024, uid = 'fmd'): string {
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
  <!-- Setores circulares do radar nas 4 cores oficiais Google -->
  <path d="${sectorPath(54, 54, 30, 19.5, -172, -98)}" fill="#EA4335"/>
  <path d="${sectorPath(54, 54, 30, 19.5, -82, -8)}" fill="#4285F4"/>
  <path d="${sectorPath(54, 54, 30, 19.5, 8, 82)}" fill="#34A853"/>
  <path d="${sectorPath(54, 54, 30, 19.5, 98, 172)}" fill="#FBBC05"/>
  <!-- Hastes de mira (retículo) precisas -->
  <g stroke-width="5.5" stroke-linecap="round">
    <line x1="54" y1="18" x2="54" y2="30" stroke="#4285F4"/>
    <line x1="54" y1="78" x2="54" y2="90" stroke="#34A853"/>
    <line x1="18" y1="54" x2="30" y2="54" stroke="#FBBC05"/>
    <line x1="78" y1="54" x2="90" y2="54" stroke="#4285F4"/>
  </g>
  <!-- Disco central em vidro fosco + ponto azul de sinal -->
  <circle cx="54" cy="54" r="14.5" fill="#DBEAFE"/>
  <circle cx="54" cy="54" r="8.2" fill="#4285F4"/>
  <circle cx="51.8" cy="51.8" r="2.6" fill="#FFFFFF" fill-opacity="0.85"/>
</svg>`;
}

/**
 * 4. Senhas / Google Password Manager (com.google.android.apps.credentialmanager)
 * Chave horizontal nas 4 cores oficiais Google sobre superelipse branca em vidro fosco.
 */
function renderPasswordManager(edge = 1024, uid = 'pwd'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <mask id="${uid}-kmask">
      <rect x="0" y="0" width="108" height="108" fill="#000000"/>
      <!-- Cabeça circular da chave -->
      <circle cx="36" cy="54" r="19" fill="#FFFFFF"/>
      <!-- Haste horizontal -->
      <rect x="49" y="47.5" width="42" height="13" rx="4" fill="#FFFFFF"/>
      <!-- Dois dentes geométricos -->
      <rect x="70" y="59" width="7.8" height="13.5" rx="2.8" fill="#FFFFFF"/>
      <rect x="81.2" y="59" width="7.8" height="10.2" rx="2.8" fill="#FFFFFF"/>
      <!-- Furo circular exato na cabeça -->
      <circle cx="36" cy="54" r="8.2" fill="#000000"/>
    </mask>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <circle cx="30" cy="24" r="40" fill="#FFFFFF" fill-opacity="0.6" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob a chave -->
  <rect x="0" y="0" width="108" height="108" fill="#0F172A" fill-opacity="0.1" mask="url(#${uid}-kmask)" transform="translate(0, 2.2)"/>
  <!-- Faixas de cores Google dentro da máscara única da chave -->
  <g mask="url(#${uid}-kmask)">
    <!-- Cabeça topo-esquerda vermelho / topo-direita azul / base amarelo -->
    <rect x="14" y="32" width="44" height="22" fill="#EA4335"/>
    <rect x="14" y="54" width="44" height="24" fill="#FBBC05"/>
    <!-- Haste azul e dentes verdes -->
    <rect x="46" y="44" width="48" height="16.5" fill="#4285F4"/>
    <rect x="66" y="58" width="28" height="18" fill="#34A853"/>
    <!-- Brilho superior em vidro fosco -->
    <rect x="14" y="32" width="80" height="22" fill="#FFFFFF" fill-opacity="0.14"/>
  </g>
</svg>`;
}

/**
 * 5. RAR (com.rarlab.rar)
 * Três livros empilhados (magenta, azul e verde) presos por cinto marrom e fivela metálica.
 */
function renderRAR(edge = 1024, uid = 'rar'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="${uid}-b1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#C026D3"/>
      <stop offset="100%" stop-color="#86198F"/>
    </linearGradient>
    <linearGradient id="${uid}-b2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${uid}-b3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="${uid}-belt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra sob a pilha de livros -->
  <rect x="24" y="75" width="60" height="10" rx="5" fill="#0F172A" fill-opacity="0.14"/>
  <!-- Livro 1 (Topo — Magenta / Roxo) -->
  <rect x="24" y="25" width="60" height="16.5" rx="4.5" fill="url(#${uid}-b1)"/>
  <rect x="66" y="28.2" width="14" height="10" rx="2.5" fill="#FEF3C7" fill-opacity="0.9"/>
  <!-- Livro 2 (Meio — Azul) -->
  <rect x="24" y="43.5" width="60" height="16.5" rx="4.5" fill="url(#${uid}-b2)"/>
  <rect x="66" y="46.7" width="14" height="10" rx="2.5" fill="#FEF3C7" fill-opacity="0.9"/>
  <!-- Livro 3 (Base — Verde) -->
  <rect x="24" y="62" width="60" height="16.5" rx="4.5" fill="url(#${uid}-b3)"/>
  <rect x="66" y="65.2" width="14" height="10" rx="2.5" fill="#FEF3C7" fill-opacity="0.9"/>
  <!-- Cinto vertical marrom prendendo os 3 volumes -->
  <rect x="46" y="21.5" width="14" height="60.5" rx="3.2" fill="url(#${uid}-belt)"/>
  <!-- Fivela metálica dourada/prata central -->
  <rect x="43" y="42.5" width="20" height="18.5" rx="4.2" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>
  <rect x="47.5" y="47" width="11" height="9.5" rx="2" fill="#1D4ED8"/>
  <rect x="46.5" y="50.5" width="9" height="2.6" rx="1.3" fill="#FEF3C7"/>
</svg>`;
}

/**
 * 6. Nova Launcher (com.teslacoilsw.launcher)
 * Superelipse vermelha vibrante com silhueta de casa minimalista e seta superior.
 */
function renderNova(edge = 1024, uid = 'nva'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const house = `M 54 24.5 L 82.5 48.5 H 73.5 V 79 A 4 4 0 0 1 69.5 83 H 38.5 A 4 4 0 0 1 34.5 79 V 48.5 H 25.5 Z`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF5A4E"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <polygon points="0,0 108,0 108,42 0,72" fill="#FFFFFF" fill-opacity="0.14" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob a casa -->
  <path d="${house}" fill="#7F1D1D" fill-opacity="0.22" transform="translate(0, 2.4)"/>
  <!-- Silhueta oficial da casa Nova -->
  <path d="${house}" fill="#FFFFFF"/>
  <!-- Porta / seta sutil apontando para cima -->
  <path d="M 46 83 V 61.5 H 62 V 83 Z" fill="#DC2626" fill-opacity="0.9"/>
  <path d="M 47 54 L 54 47 L 61 54" fill="none" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

/**
 * 7. Samsung Internet Browser (com.sec.android.app.sbrowser)
 * Planeta azul-violeta One UI com anel orbital inclinado (efeito Saturno em camadas).
 */
function renderSamsungBrowser(edge = 1024, uid = 'sbrw'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#818CF8"/>
      <stop offset="48%" stop-color="#6366F1"/>
      <stop offset="100%" stop-color="#4338CA"/>
    </linearGradient>
    <linearGradient id="${uid}-ring" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E0E7FF"/>
      <stop offset="50%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#C4B5FD"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
    <clipPath id="${uid}-front">
      <rect x="0" y="54" width="108" height="54"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Metade traseira do anel orbital -->
  <g transform="rotate(-24 54 54)">
    <ellipse cx="54" cy="54" rx="34.5" ry="12.5" fill="none" stroke="url(#${uid}-ring)" stroke-width="6.5" stroke-opacity="0.58"/>
  </g>
  <!-- Esfera central luminosa -->
  <circle cx="54" cy="54" r="22.5" fill="#4F46E5" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.45"/>
  <circle cx="46" cy="45" r="14.5" fill="#FFFFFF" fill-opacity="0.22"/>
  <!-- Metade frontal do anel sobrepondo o planeta -->
  <g transform="rotate(-24 54 54)" clip-path="url(#${uid}-front)">
    <ellipse cx="54" cy="54" rx="34.5" ry="12.5" fill="none" stroke="url(#${uid}-ring)" stroke-width="6.8"/>
  </g>
</svg>`;
}

/**
 * 8. Bixby (com.samsung.android.bixby.agent)
 * Superelipse azul-violeta One UI com o laço vocal geométrico "B" da Samsung.
 */
function renderBixby(edge = 1024, uid = 'bx'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="52%" stop-color="#6366F1"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="28" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Onda de voz sutil concêntrica -->
  <circle cx="54" cy="54" r="30.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.28"/>
  <!-- "B" geométrico arredondado contínuo (sem fonte) -->
  <path d="M 38.5 76 V 32 H 55 C 63.5 32 69 36.8 69 43.2 C 69 47.6 66.2 51.0 61.8 52.5 C 67.6 53.8 71.5 58.2 71.5 64.2 C 71.5 71.4 65.5 76 56.5 76 Z" fill="none" stroke="#FFFFFF" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- Esfera de escuta / pulso vocal no interior -->
  <circle cx="54" cy="64" r="4.4" fill="#E0E7FF"/>
  <circle cx="52.5" cy="43" r="3.4" fill="#FFFFFF" fill-opacity="0.88"/>
</svg>`;
}

/**
 * 9. Gaming Hub (com.samsung.android.game.gamehome)
 * Superelipse rosa-violeta-índigo One UI com emblema minimalista de controle/portal gamer.
 */
function renderGamingHub(edge = 1024, uid = 'ghub'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const padBody = roundedRectPath(22, 34, 64, 40, 20);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EC4899"/>
      <stop offset="50%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#4F46E5"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="28" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra tonal -->
  <path d="${padBody}" fill="#312E81" fill-opacity="0.24" transform="translate(0, 2.4)"/>
  <!-- Controle/visor estilizado em branco fosco -->
  <path d="${padBody}" fill="#FFFFFF"/>
  <!-- D-pad esquerdo -->
  <rect x="33.5" y="51.5" width="14" height="5" rx="2.5" fill="#7C3AED"/>
  <rect x="38" y="47" width="5" height="14" rx="2.5" fill="#7C3AED"/>
  <!-- 4 botões direitos em simetria -->
  <circle cx="67.5" cy="48.5" r="3.2" fill="#EC4899"/>
  <circle cx="74" cy="54" r="3.2" fill="#6366F1"/>
  <circle cx="67.5" cy="59.5" r="3.2" fill="#8B5CF6"/>
  <circle cx="61" cy="54" r="3.2" fill="#6366F1"/>
</svg>`;
}

/**
 * 10. Galaxy Store (com.sec.android.app.samsungapps)
 * Superelipse vermelho-magenta One UI com sacola de compras branca e alça em sorriso.
 */
function renderGalaxyStore(edge = 1024, uid = 'gstore'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const bag =
    'M 27 36 H 81 A 5 5 0 0 1 86 41 V 72 A 13 13 0 0 1 73 85 H 35 A 13 13 0 0 1 22 72 V 41 A 5 5 0 0 1 27 36 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="50%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Alça superior arqueada sutil -->
  <path d="M 40 36 V 31 A 14 14 0 0 1 68 31 V 36" fill="none" stroke="#FFFFFF" stroke-width="5.6" stroke-linecap="round"/>
  <!-- Sombra sob a sacola -->
  <path d="${bag}" fill="#881337" fill-opacity="0.22" transform="translate(0, 2.2)"/>
  <!-- Sacola branca principal -->
  <path d="${bag}" fill="#FFFFFF"/>
  <!-- Dois ilhós + alça em sorriso característico -->
  <circle cx="40.5" cy="49.5" r="3.4" fill="#E11D48"/>
  <circle cx="67.5" cy="49.5" r="3.4" fill="#E11D48"/>
  <path d="M 40.5 52 C 40.5 62.5, 67.5 62.5, 67.5 52" fill="none" stroke="#E11D48" stroke-width="5" stroke-linecap="round"/>
</svg>`;
}

/**
 * Gera uma engrenagem matematicamente exata de 8 dentes simétricos.
 */
function gearPath(cx: number, cy: number, rOuter: number, rRoot: number, teeth = 8): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  const toothHalf = step * 0.17;
  const valleyHalf = step * 0.25;
  const f = (n: number) => Math.round(n * 100) / 100;

  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const p1 = a - valleyHalf;
    const p2 = a - toothHalf;
    const p3 = a + toothHalf;
    const p4 = a + valleyHalf;
    pts.push(`${f(cx + Math.cos(p1) * rRoot)},${f(cy + Math.sin(p1) * rRoot)}`);
    pts.push(`${f(cx + Math.cos(p2) * rOuter)},${f(cy + Math.sin(p2) * rOuter)}`);
    pts.push(`${f(cx + Math.cos(p3) * rOuter)},${f(cy + Math.sin(p3) * rOuter)}`);
    pts.push(`${f(cx + Math.cos(p4) * rRoot)},${f(cy + Math.sin(p4) * rRoot)}`);
  }
  return `M ${pts.join(' L ')} Z`;
}

/**
 * 11. Configurações (com.android.settings)
 * Superelipse ardósia-azul One UI com engrenagem simétrica de 8 dentes.
 */
function renderSettings(edge = 1024, uid = 'cfg'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const gear = gearPath(54, 54, 30.5, 22.8, 8);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#64748B"/>
      <stop offset="52%" stop-color="#475569"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="${uid}-gear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#CBD5E1"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.16" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sob a engrenagem -->
  <path d="${gear}" fill="#0F172A" fill-opacity="0.28" transform="translate(0, 2.2)"/>
  <!-- Engrenagem exata de 8 dentes -->
  <path d="${gear}" fill="url(#${uid}-gear)" stroke="url(#${uid}-gear)" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Núcleo vazado perfeitamente concêntrico -->
  <circle cx="54" cy="54" r="12.2" fill="#475569"/>
  <circle cx="54" cy="54" r="12.2" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.35"/>
  <path d="${arcPath(54, 54, 17, -145, -35)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
}

/**
 * 12. Contatos (com.samsung.android.contacts)
 * Superelipse laranja-âmbar One UI com silhueta limpa de contato e abas laterais.
 */
function renderContacts(edge = 1024, uid = 'cnt'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="52%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="28" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.22" clip-path="url(#${uid}-clip)"/>
  <!-- Guias de agenda translúcidas na lateral direita -->
  <g fill="#FFFFFF" fill-opacity="0.34">
    <rect x="78" y="34" width="6.5" height="9" rx="3"/>
    <rect x="78" y="48.5" width="6.5" height="9" rx="3"/>
    <rect x="78" y="63" width="6.5" height="9" rx="3"/>
  </g>
  <!-- Halo fosco circular sob o contato -->
  <circle cx="51" cy="54" r="28" fill="#FFFFFF" fill-opacity="0.14"/>
  <!-- Cabeça perfeitamente circular -->
  <circle cx="51" cy="41.5" r="11.8" fill="#FFFFFF"/>
  <!-- Ombros arredondados simétricos -->
  <path d="M 30 74.5 C 30 61.5 39.2 56.5 51 56.5 C 62.8 56.5 72 61.5 72 74.5 A 5.5 5.5 0 0 1 66.5 80 H 35.5 A 5.5 5.5 0 0 1 30 74.5 Z" fill="#FFFFFF"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH8: Record<string, (edge?: number) => string> = {
  ic_brave: (edge = 1024) => renderBrave(edge),
  ic_qwen: (edge = 1024) => renderQwen(edge),
  ic_localizador: (edge = 1024) => renderFindMyDevice(edge),
  ic_senhas: (edge = 1024) => renderPasswordManager(edge),
  ic_rar: (edge = 1024) => renderRAR(edge),
  ic_nova: (edge = 1024) => renderNova(edge),
  ic_browser: (edge = 1024) => renderSamsungBrowser(edge),
  ic_bixby: (edge = 1024) => renderBixby(edge),
  ic_gaming_hub: (edge = 1024) => renderGamingHub(edge),
  ic_store: (edge = 1024) => renderGalaxyStore(edge),
  ic_configuracoes: (edge = 1024) => renderSettings(edge),
  ic_contatos: (edge = 1024) => renderContacts(edge),
};

export const BATCH8_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_brave',
    pngFilename: 'ic_brave.png',
    name: 'Brave',
    packageName: 'com.brave.browser',
    batch: 'lote-08',
    previousIssue: 'Antes caía em placeholder genérico sem o leão laranja Brave.',
    researchSummary:
      'Referência oficial Brave Browser: leão geométrico facetado no laranja oficial #FB542B sobre base clara.',
    geometryNote: 'Polígonos simétricos espelhados em x = 54 + planos tonais para profundidade.',
    palette: [
      { name: 'Brave Orange', hex: '#FB542B' },
      { name: 'Vermelho Escuro', hex: '#D92D20' },
      { name: 'Branco Fosco', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_qwen',
    pngFilename: 'ic_qwen.png',
    name: 'Qwen',
    packageName: 'ai.qwenlm.chat.android',
    batch: 'lote-08',
    previousIssue: 'Antes exibia monograma genérico sem a estrela dobrada em fita.',
    researchSummary:
      'Referência oficial Alibaba Qwen: paleta índigo-violeta (#615CED) com emblema hexagonal entrelaçado.',
    geometryNote: '6 dobras poligonais em simetria polar de 60° + núcleo circular em camadas.',
    palette: [
      { name: 'Qwen Violet', hex: '#615CED' },
      { name: 'Índigo', hex: '#4338CA' },
      { name: 'Lavanda', hex: '#DDD6FE' },
    ],
  },
  {
    resourceName: 'ic_localizador',
    pngFilename: 'ic_localizador.png',
    name: 'Localizador',
    packageName: 'com.google.android.apps.adm',
    batch: 'lote-08',
    previousIssue: 'Antes não trazia o novo radar multicolorido do Google Find My Device.',
    researchSummary:
      'Referência oficial Google Find My Device / Find Hub: retículo circular nas 4 cores Google.',
    geometryNote: '4 setores exatos separados por hastes de mira + disco central pulsante.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC05' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_senhas',
    pngFilename: 'ic_senhas.png',
    name: 'Senhas',
    packageName: 'com.google.android.apps.credentialmanager',
    batch: 'lote-08',
    previousIssue: 'Antes usava placeholder sem a chave multicolorida oficial.',
    researchSummary:
      'Referência oficial Google Password Manager: chave de segurança dividida nas 4 cores Google.',
    geometryNote: 'Máscara booleana única unindo cabeça circular, furo interno, haste e 2 dentes.',
    palette: [
      { name: 'Azul Google', hex: '#4285F4' },
      { name: 'Vermelho', hex: '#EA4335' },
      { name: 'Amarelo', hex: '#FBBC05' },
      { name: 'Verde', hex: '#34A853' },
    ],
  },
  {
    resourceName: 'ic_rar',
    pngFilename: 'ic_rar.png',
    name: 'RAR',
    packageName: 'com.rarlab.rar',
    batch: 'lote-08',
    previousIssue: 'Antes exibia letras genéricas em vez dos livros amarrados pelo cinto.',
    researchSummary:
      'Referência oficial RARLAB / WinRAR: 3 volumes (magenta, azul, verde) presos por cinto e fivela.',
    geometryNote: '3 blocos empilhados com páginas claras + cinto vertical e fivela dourada.',
    palette: [
      { name: 'Magenta', hex: '#C026D3' },
      { name: 'Azul', hex: '#3B82F6' },
      { name: 'Verde', hex: '#22C55E' },
      { name: 'Couro', hex: '#B45309' },
    ],
  },
  {
    resourceName: 'ic_nova',
    pngFilename: 'ic_nova.png',
    name: 'Nova Launcher',
    packageName: 'com.teslacoilsw.launcher',
    batch: 'lote-08',
    previousIssue: 'Antes exibia “NO” em octógono escuro sem a casa vermelha clássica.',
    researchSummary:
      'Referência clássica Nova Launcher: vermelho vibrante com silhueta de casa e seta ascendente.',
    geometryNote: 'Superelipse vermelha fosca + casa simétrica + recorte de porta e seta.',
    palette: [
      { name: 'Nova Red', hex: '#FF5A4E' },
      { name: 'Carmesim', hex: '#DC2626' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_browser',
    pngFilename: 'ic_browser.png',
    name: 'Samsung Internet',
    packageName: 'com.sec.android.app.sbrowser',
    batch: 'lote-08',
    previousIssue: 'Antes não trazia o planeta com anel orbital roxo-índigo.',
    researchSummary:
      'Referência oficial Samsung Internet (One UI): esfera azul-violeta envolvida por anel estilo Saturno.',
    geometryNote: 'Anel inclinado a -24° dividido em camada traseira e frontal via clipPath.',
    palette: [
      { name: 'Violeta', hex: '#818CF8' },
      { name: 'Índigo', hex: '#6366F1' },
      { name: 'Profundo', hex: '#4338CA' },
    ],
  },
  {
    resourceName: 'ic_bixby',
    pngFilename: 'ic_bixby.png',
    name: 'Bixby',
    packageName: 'com.samsung.android.bixby.agent',
    batch: 'lote-08',
    previousIssue: 'Antes caía em fallback sem o gradiente azul-violeta e símbolo vocal.',
    researchSummary:
      'Referência oficial Samsung Bixby (One UI): gradiente azul para roxo com emblema estilizado.',
    geometryNote: 'Superelipse One UI + “B” geométrico contínuo (sem fonte) e esferas de voz.',
    palette: [
      { name: 'Azul Bixby', hex: '#3B82F6' },
      { name: 'Índigo', hex: '#6366F1' },
      { name: 'Violeta', hex: '#A855F7' },
    ],
  },
  {
    resourceName: 'ic_gaming_hub',
    pngFilename: 'ic_gaming_hub.png',
    name: 'Gaming Hub',
    packageName: 'com.samsung.android.game.gamehome',
    batch: 'lote-08',
    previousIssue: 'Antes usava ícone genérico sem a paleta rosa-roxo-índigo da Samsung.',
    researchSummary:
      'Referência oficial Samsung Gaming Hub: gradiente neon violeta/pink com ícone de controle estilizado.',
    geometryNote: 'Pílula arredondada branca + D-pad em cruz + 4 botões em losango simétrico.',
    palette: [
      { name: 'Pink Neon', hex: '#EC4899' },
      { name: 'Violeta', hex: '#8B5CF6' },
      { name: 'Índigo', hex: '#4F46E5' },
    ],
  },
  {
    resourceName: 'ic_store',
    pngFilename: 'ic_store.png',
    name: 'Galaxy Store',
    packageName: 'com.sec.android.app.samsungapps',
    batch: 'lote-08',
    previousIssue: 'Antes não trazia a sacola de compras vermelha/magenta característica.',
    researchSummary:
      'Referência oficial Galaxy Store (One UI): sacola branca sobre gradiente vermelho/magenta.',
    geometryNote: 'Superelipse coral-carmesim + sacola simétrica + ilhós e alça em arco.',
    palette: [
      { name: 'Coral', hex: '#FB7185' },
      { name: 'Magenta Red', hex: '#E11D48' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_configuracoes',
    pngFilename: 'ic_configuracoes.png',
    name: 'Configurações',
    packageName: 'com.android.settings',
    batch: 'lote-08',
    previousIssue: 'Antes caía em ícone genérico em vez da engrenagem precisa One UI.',
    researchSummary:
      'Referência oficial Android / One UI Settings: engrenagem branca sobre fundo ardósia-azul.',
    geometryNote: '8 dentes trapezoidais gerados por trigonometria polar exata + centro concêntrico.',
    palette: [
      { name: 'Ardósia Clara', hex: '#64748B' },
      { name: 'Ardósia Base', hex: '#475569' },
      { name: 'Prata Fosca', hex: '#CBD5E1' },
    ],
  },
  {
    resourceName: 'ic_contatos',
    pngFilename: 'ic_contatos.png',
    name: 'Contatos',
    packageName: 'com.samsung.android.contacts',
    batch: 'lote-08',
    previousIssue: 'Antes não trazia o visual laranja One UI com abas de agenda.',
    researchSummary:
      'Referência oficial Samsung Contacts: laranja vibrante com silhueta branca e marcadores laterais.',
    geometryNote: 'Círculo perfeito para a cabeça + ombros simétricos + 3 abas translúcidas.',
    palette: [
      { name: 'Laranja Vivo', hex: '#FB923C' },
      { name: 'Âmbar', hex: '#F97316' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
];
