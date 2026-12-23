import { roundedRectPath, superellipsePath } from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Notas do Keep (com.google.android.keep)
 * Nota amarela oficial (#FBBC04) com canto inferior dobrado + lâmpada branca esculpida.
 */
function renderGoogleKeep(edge = 1024, uid = 'kp'): string {
  const noteBody =
    'M 22 14 H 86 A 9 9 0 0 1 95 23 V 70 L 71 94 H 22 A 9 9 0 0 1 13 85 V 23 A 9 9 0 0 1 22 14 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFD033"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${noteBody}"/>
    </clipPath>
  </defs>
  <path d="${noteBody}" fill="url(#${uid}-bg)"/>
  <circle cx="28" cy="24" r="38" fill="#FFFFFF" fill-opacity="0.22" clip-path="url(#${uid}-clip)"/>
  <!-- Aba dobrada Material no canto inferior direito -->
  <polygon points="71,94 71,70 95,70" fill="#D97706" fill-opacity="0.7"/>
  <!-- Lâmpada oficial em vidro branco limpo -->
  <path d="M 54 27 C 42.5 27, 34.5 35.2, 34.5 45.6 C 34.5 52.8, 38.2 58.6, 43.4 62.2 C 44.4 62.9, 45.0 64.0, 45.0 65.2 V 68.0 H 63.0 V 65.2 C 63.0 64.0, 63.6 62.9, 64.6 62.2 C 69.8 58.6, 73.5 52.8, 73.5 45.6 C 73.5 35.2, 65.5 27, 54 27 Z" fill="#FFFFFF"/>
  <rect x="44.5" y="71.2" width="19" height="5.2" rx="2.6" fill="#FFFFFF" fill-opacity="0.92"/>
  <rect x="47.5" y="78.6" width="13" height="4.4" rx="2.2" fill="#FFFFFF" fill-opacity="0.78"/>
</svg>`;
}

/**
 * 2. Chrooma Keyboard (com.gamelounge.chroomakeyboard)
 * Teclado camaleão colorido em gradiente vivo + teclas fosca/translúcida Material.
 */
function renderChroomaKeyboard(edge = 1024, uid = 'ck'): string {
  const plate = roundedRectPath(12, 22, 84, 64, 17);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8B5CF6"/>
      <stop offset="35%" stop-color="#EC4899"/>
      <stop offset="68%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.06"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <rect x="12" y="22" width="84" height="32" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Linha superior de teclas -->
  <g fill="#FFFFFF" fill-opacity="0.95">
    <rect x="21" y="34" width="10" height="9.5" rx="3"/>
    <rect x="34.5" y="34" width="10" height="9.5" rx="3"/>
    <rect x="48" y="34" width="10" height="9.5" rx="3"/>
    <rect x="61.5" y="34" width="10" height="9.5" rx="3"/>
    <rect x="75" y="34" width="10" height="9.5" rx="3"/>
    <!-- Linha intermediária -->
    <rect x="26" y="47.5" width="10" height="9.5" rx="3"/>
    <rect x="39.5" y="47.5" width="10" height="9.5" rx="3"/>
    <rect x="53" y="47.5" width="10" height="9.5" rx="3"/>
    <rect x="66.5" y="47.5" width="13.5" height="9.5" rx="3"/>
    <!-- Barra de espaço inferior -->
    <rect x="21" y="61" width="13" height="9.5" rx="3" fill-opacity="0.82"/>
    <rect x="37.5" y="61" width="33" height="9.5" rx="4.75"/>
    <rect x="74" y="61" width="11" height="9.5" rx="3" fill-opacity="0.82"/>
  </g>
</svg>`;
}

/**
 * 3. Meu INSS (br.gov.dataprev.meuinss)
 * Escudo institucional em azul federal (#1351B4) com faixas verde/amarela e símbolo de proteção/previdência.
 */
function renderMeuINSS(edge = 1024, uid = 'inss'): string {
  const shield =
    'M 54 14 L 88 26 V 52 C 88 73.5 73.5 87.5 54 94 C 34.5 87.5 20 73.5 20 52 V 26 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E6AD6"/>
      <stop offset="100%" stop-color="#0D3B8A"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${shield}"/>
    </clipPath>
  </defs>
  <path d="${shield}" fill="url(#${uid}-bg)"/>
  <g clip-path="url(#${uid}-clip)">
    <!-- Faixas nacionais discretas no topo em estilo Material -->
    <polygon points="16,12 92,12 92,30 16,44" fill="#009C3B"/>
    <polygon points="16,24 92,14 92,26 16,38" fill="#FFDF00"/>
    <!-- Camada fosca lateral esquerda -->
    <rect x="16" y="12" width="38" height="86" fill="#FFFFFF" fill-opacity="0.1"/>
  </g>
  <!-- Ícone de cidadão protegido / check central -->
  <circle cx="54" cy="48" r="9.5" fill="#FFFFFF"/>
  <path d="M 38 72 C 38 62.5 45.2 58.5 54 58.5 C 62.8 58.5 70 62.5 70 72 Z" fill="#FFFFFF" fill-opacity="0.96"/>
  <path d="M 48 69 L 52.5 73.5 L 61.5 63.5" fill="none" stroke="#1351B4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

/**
 * 4. Picsart (com.picsart.studio)
 * Gradiente vibrante roxo-magenta (#7C3AED -> #C209C1) com o "P" em fita + acento ciano (#72FFEA).
 */
function renderPicsart(edge = 1024, uid = 'pa'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6D28D9"/>
      <stop offset="52%" stop-color="#C209C1"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="28" r="42" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- "P" geométrico em fita contínua Picsart -->
  <path d="M 38 78 V 45.5 A 19.5 19.5 0 1 1 57.5 65 H 50.5" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Ponto ciano característico da marca atual -->
  <circle cx="57.5" cy="45.5" r="7.2" fill="#72FFEA"/>
</svg>`;
}

/**
 * 5. Mercado Pago (com.mercadopago.wallet)
 * Círculo amarelo-ouro oficial (#FFE600) com selo azul-marinho (#2D3277) e aperto de mãos geométrico.
 */
function renderMercadoPago(edge = 1024, uid = 'mp'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF033"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)"/>
  <circle cx="34" cy="28" r="36" fill="url(#${uid}-frost)" clip-path="url(#${uid}-clip)"/>
  <!-- Óvalo horizontal do aperto de mãos oficial -->
  <ellipse cx="54" cy="54" rx="28" ry="18.5" fill="#FFFFFF" stroke="#2D3277" stroke-width="4.2"/>
  <!-- Braços estilizados entrelaçados -->
  <path d="M 30 49 L 47 45 C 51 44 55 46 58 50 L 70 59" fill="none" stroke="#2D3277" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 78 49 L 60 44 C 55 43 51 45 48 49 L 40 58" fill="none" stroke="#3483FA" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Dedos / união central limpa -->
  <line x1="46" y1="59" x2="54" y2="65" stroke="#2D3277" stroke-width="3.6" stroke-linecap="round"/>
  <line x1="53" y1="57" x2="61" y2="63" stroke="#2D3277" stroke-width="3.6" stroke-linecap="round"/>
</svg>`;
}

/**
 * 6. PicPay (com.picpay)
 * Superelipse verde oficial (#11C76F) com o "P" geométrico em camadas estilo carteira digital.
 */
function renderPicPay(edge = 1024, uid = 'pp'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#22E080"/>
      <stop offset="100%" stop-color="#05A358"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="30" r="40" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- "P" icônico quadrado/arredondado do PicPay -->
  <path d="M 33 82 V 29 H 58 C 69.5 29 76.5 35.5 76.5 46 C 76.5 56.5 69.5 63 58 63 H 44.5 V 82 Z M 44.5 39.5 V 52.5 H 57 C 62 52.5 65 49.8 65 46 C 65 42.2 62 39.5 57 39.5 Z" fill="#FFFFFF" fill-rule="evenodd"/>
  <!-- Pequeno canto geométrico superior direito estilo marca PicPay -->
  <rect x="65" y="21" width="12.5" height="12.5" rx="3.2" fill="#FFFFFF" fill-opacity="0.88"/>
  <rect x="68.5" y="24.5" width="5.5" height="5.5" rx="1.2" fill="#11C76F"/>
</svg>`;
}

/**
 * 7. Banco do Brasil (br.com.bb.android)
 * Amarelo institucional (#FEED08) com o monograma geométrico simétrico BB em azul (#0038A8).
 */
function renderBB(edge = 1024, uid = 'bb'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF22E"/>
      <stop offset="100%" stop-color="#F5D000"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.22" clip-path="url(#${uid}-clip)"/>
  <!-- Símbolo BB entrelaçado matematicamente simétrico -->
  <g fill="none" stroke="#0038A8" stroke-width="6.8" stroke-linejoin="round" stroke-linecap="round">
    <polygon points="54,23 76,39 54,55 32,39"/>
    <polygon points="54,53 76,69 54,85 32,69"/>
  </g>
  <!-- Espinha diagonal conectando os dois losangos -->
  <line x1="39" y1="45" x2="69" y2="63" stroke="#0038A8" stroke-width="6.8" stroke-linecap="round"/>
  <line x1="69" y1="45" x2="39" y2="63" stroke="#FEED08" stroke-width="5.2" stroke-linecap="round"/>
  <line x1="32" y1="39" x2="32" y2="69" stroke="#0038A8" stroke-width="6.8" stroke-linecap="round"/>
  <line x1="76" y1="39" x2="76" y2="69" stroke="#0038A8" stroke-width="6.8" stroke-linecap="round"/>
</svg>`;
}

/**
 * 8. Gov.br (br.gov.meugovbr)
 * Azul institucional (#1351B4) com fita diagonal verde (#009C3B) + amarela (#FFDF00) e esfera central.
 */
function renderGovBr(edge = 1024, uid = 'gb'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1A65DB"/>
      <stop offset="100%" stop-color="#0D3C8F"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <g clip-path="url(#${uid}-clip)">
    <!-- Fita inferior verde e amarela inspirada na identidade federal -->
    <path d="M 8 76 Q 54 50 100 72 V 100 H 8 Z" fill="#009C3B"/>
    <path d="M 8 70 Q 54 44 100 66 V 76 Q 54 54 8 80 Z" fill="#FFDF00"/>
    <circle cx="30" cy="28" r="36" fill="#FFFFFF" fill-opacity="0.14"/>
  </g>
  <!-- Arco / emblema branco minimalista de portal cidadão -->
  <circle cx="54" cy="46" r="18" fill="none" stroke="#FFFFFF" stroke-width="5.2"/>
  <path d="M 41 46 H 67" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
  <ellipse cx="54" cy="46" rx="9" ry="18" fill="none" stroke="#FFFFFF" stroke-width="3.2"/>
</svg>`;
}

/**
 * 9. 99 (com.taxis99)
 * Amarelo táxi vibrante (#FFD100) com os dois dígitos "99" desenhados por círculos e hastes puras (sem fonte).
 */
function renderApp99(edge = 1024, uid = 'a99'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFE033"/>
      <stop offset="100%" stop-color="#F5B800"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="26" r="42" fill="#FFFFFF" fill-opacity="0.24" clip-path="url(#${uid}-clip)"/>
  <!-- "99" geométrico puro (sem fonte) em alto contraste grafite-preto -->
  <g fill="none" stroke="#18181B" stroke-width="8.5" stroke-linecap="round">
    <circle cx="38" cy="46" r="12"/>
    <path d="M 50 46 V 58 C 50 66.5 44.5 72 36.5 72 C 33.5 72 30.8 71.2 28.8 69.8"/>
    <circle cx="70" cy="46" r="12"/>
    <path d="M 82 46 V 58 C 82 66.5 76.5 72 68.5 72 C 65.5 72 62.8 71.2 60.8 69.8"/>
  </g>
</svg>`;
}

/**
 * 10. Samsung Good Lock (com.samsung.android.goodlock)
 * Quatro peças coloridas de quebra-cabeça encaixadas (rosa, azul, amarelo e verde).
 */
function renderGoodLock(edge = 1024, uid = 'gl'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <!-- Peça superior esquerda (Rosa/Magenta) -->
  <rect x="18" y="18" width="35" height="35" rx="10" fill="#F43F5E"/>
  <circle cx="53" cy="35.5" r="7.5" fill="#F43F5E"/>
  <!-- Peça superior direita (Azul) -->
  <rect x="55" y="18" width="35" height="35" rx="10" fill="#3B82F6"/>
  <circle cx="72.5" cy="53" r="7.5" fill="#3B82F6"/>
  <!-- Peça inferior esquerda (Amarelo) -->
  <rect x="18" y="55" width="35" height="35" rx="10" fill="#FACC15"/>
  <circle cx="35.5" cy="55" r="7.5" fill="#FACC15"/>
  <!-- Peça inferior direita (Verde) -->
  <rect x="55" y="55" width="35" height="35" rx="10" fill="#22C55E"/>
  <circle cx="55" cy="72.5" r="7.5" fill="#22C55E"/>
  <!-- Relevo central sutil de vidro fosco -->
  <circle cx="54" cy="54" r="21" fill="url(#${uid}-frost)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.48"/>
</svg>`;
}

/**
 * 11. MX Player (com.mxtech.videoplayer.ad)
 * Círculo perfeito azul celeste/royal (#6BBAEF -> #1D4ED8) com triângulo play branco centralizado.
 */
function renderMXPlayer(edge = 1024, uid = 'mx'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6BBAEF"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1E40AF"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="41"/>
    </clipPath>
  </defs>
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-bg)"/>
  <circle cx="72" cy="34" r="36" fill="url(#${uid}-frost)" stroke="#FFFFFF" stroke-width="0.8" stroke-opacity="0.4" clip-path="url(#${uid}-clip)"/>
  <!-- Triângulo play MX centralizado opticamente -->
  <path d="M 43 37.5 C 43 34.4 46.4 32.5 49.0 34.1 L 72.8 49.6 C 75.3 51.2 75.3 54.8 72.8 56.4 L 49.0 71.9 C 46.4 73.5 43 71.6 43 68.5 Z" fill="#FFFFFF"/>
</svg>`;
}

/**
 * 12. ZArchiver (ru.zdevs.zarchiver)
 * Pasta/arquivo verde oficial com trilha de zíper vertical precisa e puxador metálico fosco.
 */
function renderZArchiver(edge = 1024, uid = 'za'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <rect x="54" y="12" width="46" height="86" fill="#064E3B" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Dentes simétricos do zíper -->
  <g fill="#FFFFFF" fill-opacity="0.95">
    <rect x="46" y="18" width="9" height="5" rx="2"/>
    <rect x="53" y="25" width="9" height="5" rx="2"/>
    <rect x="46" y="32" width="9" height="5" rx="2"/>
    <rect x="53" y="39" width="9" height="5" rx="2"/>
    <rect x="46" y="46" width="9" height="5" rx="2"/>
  </g>
  <!-- Puxador em vidro fosco do zíper -->
  <rect x="45.5" y="54" width="17" height="27" rx="6" fill="#FFFFFF"/>
  <rect x="50.5" y="64.5" width="7" height="10.5" rx="3" fill="#15803D"/>
  <!-- Emblema discreto "Z" geométrico lateral -->
  <path d="M 24 34 H 38 L 24 49 H 38" fill="none" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.88"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH5: Record<string, (edge?: number) => string> = {
  ic_notas_do_keep: (edge = 1024) => renderGoogleKeep(edge),
  ic_chrooma_keyboard: (edge = 1024) => renderChroomaKeyboard(edge),
  ic_meu_inss: (edge = 1024) => renderMeuINSS(edge),
  ic_picsart: (edge = 1024) => renderPicsart(edge),
  ic_mercado_pago: (edge = 1024) => renderMercadoPago(edge),
  ic_picpay: (edge = 1024) => renderPicPay(edge),
  ic_bb: (edge = 1024) => renderBB(edge),
  ic_gov_br: (edge = 1024) => renderGovBr(edge),
  ic_app_99: (edge = 1024) => renderApp99(edge),
  ic_good_lock: (edge = 1024) => renderGoodLock(edge),
  ic_mx_player: (edge = 1024) => renderMXPlayer(edge),
  ic_zarchiver: (edge = 1024) => renderZArchiver(edge),
};

export const BATCH5_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_notas_do_keep',
    pngFilename: 'ic_notas_do_keep.png',
    name: 'Notas do Keep',
    packageName: 'com.google.android.keep',
    batch: 'lote-05',
    previousIssue: 'Antes usava um bloco genérico de linhas em círculo azul.',
    researchSummary:
      'Referência oficial Google Keep: nota amarela #FBBC04 com canto dobrado e lâmpada branca.',
    geometryNote: 'Folha chanfrada em 45° no canto inferior direito + lâmpada Bézier simétrica.',
    palette: [
      { name: 'Keep Yellow', hex: '#FBBC04' },
      { name: 'Ouro', hex: '#F59E0B' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_chrooma_keyboard',
    pngFilename: 'ic_chrooma_keyboard.png',
    name: 'Chrooma Keyboard',
    packageName: 'com.gamelounge.chroomakeyboard',
    batch: 'lote-05',
    previousIssue: 'Antes exibia um controle de videogame (falso positivo do pacote “gamelounge”).',
    researchSummary:
      'Referência oficial Chrooma Keyboard: gradiente camaleão multicolorido representando teclado adaptativo.',
    geometryNote: 'Placa arredondada com gradiente espectral + 12 teclas simétricas foscas.',
    palette: [
      { name: 'Violeta', hex: '#8B5CF6' },
      { name: 'Magenta', hex: '#EC4899' },
      { name: 'Laranja', hex: '#FB923C' },
      { name: 'Verde', hex: '#22C55E' },
    ],
  },
  {
    resourceName: 'ic_meu_inss',
    pngFilename: 'ic_meu_inss.png',
    name: 'Meu INSS',
    packageName: 'br.gov.dataprev.meuinss',
    batch: 'lote-05',
    previousIssue: 'Antes exibia apenas “MI” em quadrado grafite.',
    researchSummary:
      'Referência oficial Governo Federal / Meu INSS: azul #1351B4 com acentos nacionais verde e amarelo.',
    geometryNote: 'Escudo simétrico com faixas superiores integradas e ícone de cidadão com visto.',
    palette: [
      { name: 'Azul Federal', hex: '#1351B4' },
      { name: 'Verde Brasil', hex: '#009C3B' },
      { name: 'Amarelo', hex: '#FFDF00' },
    ],
  },
  {
    resourceName: 'ic_picsart',
    pngFilename: 'ic_picsart.png',
    name: 'Picsart',
    packageName: 'com.picsart.studio',
    batch: 'lote-05',
    previousIssue: 'Antes usava placeholder genérico sem a identidade roxo-magenta e ciano.',
    researchSummary:
      'Referência oficial Picsart: gradiente roxo/magenta (#C209C1) com o “P” em fita e ponto ciano #72FFEA.',
    geometryNote: 'Superelipse vibrante + laço contínuo em arco circular puro + núcleo ciano.',
    palette: [
      { name: 'Roxo', hex: '#6D28D9' },
      { name: 'Magenta', hex: '#C209C1' },
      { name: 'Ciano', hex: '#72FFEA' },
    ],
  },
  {
    resourceName: 'ic_mercado_pago',
    pngFilename: 'ic_mercado_pago.png',
    name: 'Mercado Pago',
    packageName: 'com.mercadopago.wallet',
    batch: 'lote-05',
    previousIssue: 'Antes usava cartão de crédito genérico.',
    researchSummary:
      'Referência oficial Mercado Pago: amarelo #FFE600 e azul #2D3277 / #3483FA com o aperto de mãos.',
    geometryNote: 'Círculo amarelo perfeito + selo oval com mãos entrelaçadas geométricas.',
    palette: [
      { name: 'Amarelo MP', hex: '#FFE600' },
      { name: 'Azul Marinho', hex: '#2D3277' },
      { name: 'Azul Ação', hex: '#3483FA' },
    ],
  },
  {
    resourceName: 'ic_picpay',
    pngFilename: 'ic_picpay.png',
    name: 'PicPay',
    packageName: 'com.picpay',
    batch: 'lote-05',
    previousIssue: 'Antes usava cartão de crédito genérico.',
    researchSummary:
      'Referência oficial PicPay: verde vibrante #11C76F com o símbolo “P” e quadrado de destaque.',
    geometryNote: 'Superelipse esmeralda + “P” geométrico evenodd + selo quadrado superior direito.',
    palette: [
      { name: 'PicPay Green', hex: '#11C76F' },
      { name: 'Verde Fundo', hex: '#05A358' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_bb',
    pngFilename: 'ic_bb.png',
    name: 'BB',
    packageName: 'br.com.bb.android',
    batch: 'lote-05',
    previousIssue: 'Antes exibia monograma genérico sem os losangos entrelaçados.',
    researchSummary:
      'Referência oficial Banco do Brasil: amarelo institucional #FEED08 com monograma BB azul #0038A8.',
    geometryNote: 'Dois losangos exatos interligados por eixos simétricos em superelipse amarela.',
    palette: [
      { name: 'Amarelo BB', hex: '#FEED08' },
      { name: 'Azul BB', hex: '#0038A8' },
    ],
  },
  {
    resourceName: 'ic_gov_br',
    pngFilename: 'ic_gov_br.png',
    name: 'Gov.br',
    packageName: 'br.gov.meugovbr',
    batch: 'lote-05',
    previousIssue: 'Antes exibia monograma genérico.',
    researchSummary:
      'Referência oficial gov.br: azul #1351B4 aliado às cores nacionais verde e amarelo.',
    geometryNote: 'Superelipse azul com ondas verde/amarela inferiores + globo geométrico.',
    palette: [
      { name: 'Azul Gov.br', hex: '#1351B4' },
      { name: 'Verde', hex: '#009C3B' },
      { name: 'Amarelo', hex: '#FFDF00' },
    ],
  },
  {
    resourceName: 'ic_app_99',
    pngFilename: 'ic_app_99.png',
    name: '99',
    packageName: 'com.taxis99',
    batch: 'lote-05',
    previousIssue: 'Antes exibia monograma em fonte comum sobre fundo arbitrário.',
    researchSummary:
      'Referência oficial 99: amarelo táxi #FFD100 com os dígitos “99” em alto contraste preto.',
    geometryNote: 'Dígitos “99” desenhados por círculos exatos e hastes curvas (sem fonte).',
    palette: [
      { name: 'Amarelo 99', hex: '#FFD100' },
      { name: 'Grafite', hex: '#18181B' },
    ],
  },
  {
    resourceName: 'ic_good_lock',
    pngFilename: 'ic_good_lock.png',
    name: 'Good Lock',
    packageName: 'com.samsung.android.goodlock',
    batch: 'lote-05',
    previousIssue: 'Antes usava cadeado genérico sem as peças coloridas.',
    researchSummary:
      'Referência oficial Samsung Good Lock: 4 peças de quebra-cabeça encaixadas em rosa, azul, amarelo e verde.',
    geometryNote: 'Grade 2×2 simétrica com pinos circulares encaixados e núcleo fosco translúcido.',
    palette: [
      { name: 'Rosa', hex: '#F43F5E' },
      { name: 'Azul', hex: '#3B82F6' },
      { name: 'Amarelo', hex: '#FACC15' },
      { name: 'Verde', hex: '#22C55E' },
    ],
  },
  {
    resourceName: 'ic_mx_player',
    pngFilename: 'ic_mx_player.png',
    name: 'MX Player',
    packageName: 'com.mxtech.videoplayer.ad',
    batch: 'lote-05',
    previousIssue: 'Antes caía em play vermelho/genérico sem o azul oficial MX.',
    researchSummary:
      'Referência oficial MX Player: círculo azul (#6BBAEF -> #2563EB) com triângulo play branco.',
    geometryNote: 'Círculo perfeito r = 41 + plano fosco + triângulo play compensado opticamente.',
    palette: [
      { name: 'Azul Céu', hex: '#6BBAEF' },
      { name: 'Royal', hex: '#2563EB' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_zarchiver',
    pngFilename: 'ic_zarchiver.png',
    name: 'ZArchiver',
    packageName: 'ru.zdevs.zarchiver',
    batch: 'lote-05',
    previousIssue: 'Antes exibia monograma genérico sem o zíper verde característico.',
    researchSummary:
      'Referência oficial ZArchiver: verde esmeralda com mecanismo de zíper e referência ao Z.',
    geometryNote: 'Dentes alternados alinhados ao eixo central + puxador fosco + “Z” vetorial.',
    palette: [
      { name: 'Verde Vivo', hex: '#34D399' },
      { name: 'Esmeralda', hex: '#15803D' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
];
