import {
  arcPath,
  chatBubblePath,
  superellipsePath,
} from '../data/iconGeometry';
import type { CraftedIconSpec } from './craftedFoscoIcons';

/**
 * 1. Samsung Mensagens (com.samsung.android.messaging)
 * Superelipse azul One UI com balão de fala branco e 3 pontos de digitação.
 */
function renderSamsungMessages(edge = 1024, uid = 'smsg'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const bubble = chatBubblePath(55, 51, 25.5, 9);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Sombra sutil sob o balão -->
  <path d="${bubble}" fill="#1E3A8A" fill-opacity="0.22" transform="translate(0, 2.2)"/>
  <!-- Balão branco principal -->
  <path d="${bubble}" fill="#FFFFFF"/>
  <!-- 3 pontos alinhados -->
  <circle cx="44" cy="51" r="3.9" fill="#2563EB"/>
  <circle cx="55" cy="51" r="3.9" fill="#3B82F6"/>
  <circle cx="66" cy="51" r="3.9" fill="#60A5FA"/>
</svg>`;
}

/**
 * 2. Samsung Gravador de Voz (com.sec.android.app.voicenote)
 * Superelipse coral-vermelho One UI com microfone branco de cápsula e ondas sonoras.
 */
function renderVoiceRecorder(edge = 1024, uid = 'vrec'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF6B6B"/>
      <stop offset="52%" stop-color="#EF4444"/>
      <stop offset="100%" stop-color="#BE123C"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="26" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Ondas sonoras laterais translúcidas -->
  <g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="3.4">
    <path d="${arcPath(54, 44, 27, -34, 34)}" stroke-opacity="0.5"/>
    <path d="${arcPath(54, 44, 27, 146, 214)}" stroke-opacity="0.5"/>
  </g>
  <!-- Cápsula do microfone em branco puro -->
  <rect x="44" y="25" width="20" height="34" rx="10" fill="#FFFFFF"/>
  <!-- Pequenas ranhuras sutis de áudio na cápsula -->
  <g stroke="#EF4444" stroke-opacity="0.26" stroke-width="2.2" stroke-linecap="round">
    <line x1="49" y1="36" x2="59" y2="36"/>
    <line x1="49" y1="42" x2="59" y2="42"/>
  </g>
  <!-- Suporte em U + haste + base -->
  <g fill="none" stroke="#FFFFFF" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 35.5 48 A 18.5 18.5 0 0 0 72.5 48"/>
    <line x1="54" y1="66.5" x2="54" y2="79"/>
    <line x1="42" y1="79" x2="66" y2="79"/>
  </g>
</svg>`;
}

/**
 * 3. Samsung Music (com.sec.android.app.music)
 * Superelipse violeta-azul One UI 7 com colcheia dupla branca minimalista.
 */
function renderSamsungMusic(edge = 1024, uid = 'smus'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="52%" stop-color="#6366F1"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="28" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Anel de harmonia fosco sutil -->
  <circle cx="54" cy="54" r="30" fill="#FFFFFF" fill-opacity="0.09"/>
  <!-- Sombra sutil da nota -->
  <g fill="#1E1B4B" fill-opacity="0.22" transform="translate(0, 2.2)">
    <circle cx="38.5" cy="69" r="9.2"/>
    <circle cx="66.5" cy="63" r="9.2"/>
    <path d="M 44 68 V 33 L 72 27 V 62 H 64.5 V 36.2 L 51.5 39 V 68 Z"/>
  </g>
  <!-- Nota dupla Samsung Music -->
  <g fill="#FFFFFF">
    <circle cx="38.5" cy="69" r="9.2"/>
    <circle cx="66.5" cy="63" r="9.2"/>
    <path d="M 44 69 V 33 L 75.7 26.2 V 63 H 68.5 V 35.8 L 47.7 40.2 V 69 Z"/>
    <path d="M 44 33 L 75.7 26.2 V 35.5 L 44 42.3 Z"/>
  </g>
</svg>`;
}

/**
 * 4. Samsung Video Player (com.samsung.android.video)
 * Superelipse magenta-violeta-índigo One UI com triângulo play branco centralizado.
 */
function renderSamsungVideo(edge = 1024, uid = 'svid'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F472B6"/>
      <stop offset="48%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#4F46E5"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="76" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-clip)"/>
  <!-- Disco fosco translúcido -->
  <circle cx="54" cy="54" r="27" fill="#FFFFFF" fill-opacity="0.18" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.38"/>
  <!-- Sombra e triângulo play opticamente centralizado -->
  <path d="M 46.5 40.8 C 46.5 38.2 49.4 36.6 51.6 38.0 L 70.6 51.2 C 72.6 52.6 72.6 55.4 70.6 56.8 L 51.6 70.0 C 49.4 71.4 46.5 69.8 46.5 67.2 Z" fill="#3B0764" fill-opacity="0.22" transform="translate(0, 2)"/>
  <path d="M 46.5 40.8 C 46.5 38.2 49.4 36.6 51.6 38.0 L 70.6 51.2 C 72.6 52.6 72.6 55.4 70.6 56.8 L 51.6 70.0 C 49.4 71.4 46.5 69.8 46.5 67.2 Z" fill="#FFFFFF"/>
</svg>`;
}

/**
 * 5. Assistência do Aparelho / Device Care (com.samsung.android.lool)
 * Superelipse azul-esmeralda One UI com anel de otimização e escudo/visto central.
 */
function renderDeviceCare(edge = 1024, uid = 'dcare'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Anel de fundo translúcido -->
  <circle cx="54" cy="54" r="27" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="8"/>
  <!-- Arco de otimização verde-esmeralda/branco -->
  <path d="${arcPath(54, 54, 27, -90, 195)}" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
  <!-- Ponto de destaque no fim da barra -->
  <circle cx="54" cy="27" r="4" fill="#6EE7B7"/>
  <!-- Escudo/check interno limpo -->
  <circle cx="54" cy="54" r="15.5" fill="#FFFFFF" fill-opacity="0.18"/>
  <path d="M 45.5 54.5 L 51.5 60.5 L 63.5 47.5" fill="none" stroke="#FFFFFF" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

/**
 * 6. Minha Claro (com.nvt.cs)
 * Vermelho oficial Claro (#EE2722) com o emblema solar (arco + 3 raios brancos).
 */
function renderMinhaClaro(edge = 1024, uid = 'claro'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF3B30"/>
      <stop offset="55%" stop-color="#EE2722"/>
      <stop offset="100%" stop-color="#B91C1C"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Base em anel/meia-lua branca estilo marca Claro -->
  <circle cx="48" cy="61" r="19" fill="none" stroke="#FFFFFF" stroke-width="9.5"/>
  <!-- 3 raios característicos do sol Claro apontando para o canto superior direito -->
  <g stroke="#FFFFFF" stroke-width="7.8" stroke-linecap="round">
    <line x1="65" y1="36" x2="65" y2="22"/>
    <line x1="74" y1="42" x2="84" y2="32"/>
    <line x1="77" y1="53" x2="90" y2="53"/>
  </g>
</svg>`;
}

/**
 * 7. ColorNote (com.socialnmobile.dictapps.notepad.color.note)
 * Bloco adesivo amarelo oficial com dobra no canto superior direito e linhas pautadas.
 */
function renderColorNote(edge = 1024, uid = 'cnote'): string {
  const note =
    'M 22 14 H 70 L 94 38 V 85 A 9 9 0 0 1 85 94 H 23 A 9 9 0 0 1 14 85 V 23 A 9 9 0 0 1 22 14 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFEE58"/>
      <stop offset="100%" stop-color="#F5C400"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${note}"/>
    </clipPath>
  </defs>
  <path d="${note}" fill="url(#${uid}-bg)"/>
  <!-- Faixa adesiva superior em tom âmbar -->
  <rect x="14" y="14" width="80" height="16" fill="#EAB308" fill-opacity="0.72" clip-path="url(#${uid}-clip)"/>
  <!-- Aba dobrada Material no canto superior direito -->
  <polygon points="70,14 70,38 94,38" fill="#CA8A04" fill-opacity="0.82"/>
  <polygon points="70,38 94,38 70,14" fill="#FEF08A" fill-opacity="0.45"/>
  <!-- Linhas de caderno limpas -->
  <g stroke="#78350F" stroke-opacity="0.34" stroke-width="3.6" stroke-linecap="round">
    <line x1="26" y1="44" x2="64" y2="44"/>
    <line x1="26" y1="56" x2="82" y2="56"/>
    <line x1="26" y1="68" x2="82" y2="68"/>
    <line x1="26" y1="80" x2="62" y2="80"/>
  </g>
</svg>`;
}

/**
 * 8. Material Files (me.zhanghai.android.files)
 * Pasta azul Material Design limpa com aba superior e folha branca espiando.
 */
function renderMaterialFiles(edge = 1024, uid = 'mfile'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const backFolder =
    'M 22 30 H 44 L 51 37 H 86 A 6 6 0 0 1 92 43 V 74 A 7 7 0 0 1 85 81 H 23 A 7 7 0 0 1 16 74 V 36 A 6 6 0 0 1 22 30 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E3F2FD"/>
    </linearGradient>
    <linearGradient id="${uid}-back" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2196F3"/>
      <stop offset="100%" stop-color="#1565C0"/>
    </linearGradient>
    <linearGradient id="${uid}-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64B5F6"/>
      <stop offset="100%" stop-color="#1E88E5"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <!-- Sombra tonal -->
  <path d="${backFolder}" fill="#0D47A1" fill-opacity="0.16" transform="translate(0, 2.2)"/>
  <!-- Aba traseira azul Material -->
  <path d="${backFolder}" fill="url(#${uid}-back)"/>
  <!-- Folha de documento branca interna -->
  <rect x="24" y="40.5" width="60" height="24" rx="4" fill="#FFFFFF" fill-opacity="0.92"/>
  <!-- Frente da pasta em azul luminoso -->
  <rect x="16" y="45" width="76" height="36" rx="7" fill="url(#${uid}-front)"/>
  <!-- Friso sutil fosco superior -->
  <line x1="23" y1="46.5" x2="85" y2="46.5" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;
}

/**
 * 9. Cx Explorador de Arquivos (com.cxinventor.file.explorer)
 * Pasta laranja vibrante sobre base azul-branca em vidro fosco (paleta oficial Cx).
 */
function renderCxFileExplorer(edge = 1024, uid = 'cxfe'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const backTab =
    'M 22 29 H 44 L 51 36 H 86 A 6 6 0 0 1 92 42 V 73 A 7 7 0 0 1 85 80 H 23 A 7 7 0 0 1 16 73 V 35 A 6 6 0 0 1 22 29 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#EFF6FF"/>
    </linearGradient>
    <linearGradient id="${uid}-blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${uid}-org" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDBA74"/>
      <stop offset="50%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.95"/>
  <path d="${backTab}" fill="#1E3A8A" fill-opacity="0.16" transform="translate(0, 2.2)"/>
  <!-- Corpo traseiro azul Cx -->
  <path d="${backTab}" fill="url(#${uid}-blue)"/>
  <!-- Documentos brancos internos -->
  <rect x="24" y="39" width="60" height="18" rx="3.8" fill="#FFFFFF" fill-opacity="0.92"/>
  <!-- Frente laranja vibrante característico do Cx -->
  <rect x="16" y="44" width="76" height="36" rx="7" fill="url(#${uid}-org)"/>
  <!-- Barra discreta de índice de armazenamento -->
  <rect x="26" y="58" width="56" height="6.5" rx="3.25" fill="#FFFFFF" fill-opacity="0.38"/>
  <rect x="26" y="58" width="34" height="6.5" rx="3.25" fill="#FFFFFF" fill-opacity="0.92"/>
</svg>`;
}

/**
 * 10. ES File Explorer (com.estrongs.android.pop)
 * Pasta azul elétrica clássica em vidro fosco com destaque ciano e marca geométrica de grade.
 */
function renderESFileExplorer(edge = 1024, uid = 'esfe'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  const folderBack =
    'M 22 30 H 45 L 52 37 H 86 A 6 6 0 0 1 92 43 V 74 A 7 7 0 0 1 85 81 H 23 A 7 7 0 0 1 16 74 V 36 A 6 6 0 0 1 22 30 Z';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#1E40AF"/>
    </linearGradient>
    <linearGradient id="${uid}-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <clipPath id="${uid}-clip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.18" clip-path="url(#${uid}-clip)"/>
  <!-- Pasta traseira translúcida -->
  <path d="${folderBack}" fill="#FFFFFF" fill-opacity="0.28"/>
  <!-- Frente da pasta em vidro fosco branco -->
  <rect x="16" y="45" width="76" height="36" rx="8" fill="url(#${uid}-front)"/>
  <!-- Ícones geométricos de organização 2x2 (sem letras genéricas) -->
  <g fill="#2563EB">
    <rect x="37" y="53.5" width="14" height="7" rx="2.8" fill-opacity="0.92"/>
    <rect x="57" y="53.5" width="14" height="7" rx="2.8" fill-opacity="0.58"/>
    <rect x="37" y="64.5" width="14" height="7" rx="2.8" fill-opacity="0.58"/>
    <rect x="57" y="64.5" width="14" height="7" rx="2.8" fill-opacity="0.92"/>
  </g>
</svg>`;
}

/**
 * 11. Kiwi Browser (com.kiwibrowser.browser)
 * Corte transversal oficial da fruta kiwi: casca marrom, polpa verde vibrante,
 * núcleo claro e 10 sementes simétricas.
 */
function renderKiwiBrowser(edge = 1024, uid = 'kiwi'): string {
  const seeds: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * 36 * Math.PI) / 180;
    const sx = Math.round((54 + Math.cos(a) * 16.2) * 100) / 100;
    const sy = Math.round((54 + Math.sin(a) * 16.2) * 100) / 100;
    seeds.push(`<circle cx="${sx}" cy="${sy}" r="2.35" fill="#1C1917"/>`);
  }
  // Raios claros sutis partindo do núcleo branco
  const rays: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 + 18) * Math.PI) / 180;
    const rx = Math.round((54 + Math.cos(a) * 19) * 100) / 100;
    const ry = Math.round((54 + Math.sin(a) * 19) * 100) / 100;
    rays.push(`<line x1="54" y1="54" x2="${rx}" y2="${ry}"/>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-skin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#713F12"/>
    </linearGradient>
    <radialGradient id="${uid}-pulp" cx="46%" cy="44%" r="54%">
      <stop offset="0%" stop-color="#BEF264"/>
      <stop offset="68%" stop-color="#65A30D"/>
      <stop offset="100%" stop-color="#3F6212"/>
    </radialGradient>
    <clipPath id="${uid}-clip">
      <circle cx="54" cy="54" r="35"/>
    </clipPath>
  </defs>
  <!-- Casca externa marrom exata -->
  <circle cx="54" cy="54" r="41" fill="url(#${uid}-skin)"/>
  <!-- Polpa verde vibrante -->
  <circle cx="54" cy="54" r="35" fill="url(#${uid}-pulp)"/>
  <!-- Brilho sutil fosco superior -->
  <circle cx="38" cy="34" r="30" fill="#FFFFFF" fill-opacity="0.16" clip-path="url(#${uid}-clip)"/>
  <!-- Fibras claras irradiando do centro -->
  <g stroke="#ECFCCB" stroke-opacity="0.65" stroke-width="2.2" stroke-linecap="round">
    ${rays.join('')}
  </g>
  <!-- Núcleo creme central -->
  <circle cx="54" cy="54" r="10.2" fill="#F7FEE7"/>
  <!-- 10 sementes simétricas -->
  ${seeds.join('')}
</svg>`;
}

/**
 * 12. Sticker.ly (com.snowcorp.stickerly.android)
 * Superelipse azul-ciano oficial com adesivo branco circular de ponta dobrada e carinha feliz.
 */
function renderStickerLy(edge = 1024, uid = 'stly'): string {
  const plate = superellipsePath(54, 54, 40, 40, 4.6);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="52%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <clipPath id="${uid}-sclip">
      <path d="M 54 24 A 30 30 0 1 1 54 84 L 78 60 A 30 30 0 0 0 54 24 Z"/>
    </clipPath>
    <clipPath id="${uid}-pclip">
      <path d="${plate}"/>
    </clipPath>
  </defs>
  <path d="${plate}" fill="url(#${uid}-bg)"/>
  <circle cx="30" cy="24" r="42" fill="#FFFFFF" fill-opacity="0.2" clip-path="url(#${uid}-pclip)"/>
  <!-- Sombra suave sob o adesivo -->
  <circle cx="54" cy="56" r="29.5" fill="#0C4A6E" fill-opacity="0.22"/>
  <!-- Adesivo branco recortado no canto inferior direito -->
  <path d="M 84 54 A 30 30 0 1 0 54 84 L 84 54 Z" fill="#FFFFFF"/>
  <!-- Aba dobrada (efeito sticker descolando) -->
  <path d="M 54 84 A 26 26 0 0 1 62 62 A 26 26 0 0 1 84 54 Z" fill="#DBEAFE"/>
  <path d="M 54 84 A 26 26 0 0 1 62 62 A 26 26 0 0 1 84 54" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.8"/>
  <!-- Expressão sorridente minimalista -->
  <circle cx="43.5" cy="46.5" r="3.8" fill="#0284C7"/>
  <circle cx="62" cy="46.5" r="3.8" fill="#0284C7"/>
  <path d="M 41 56 C 44.5 64.5, 58.5 64.5, 62.5 56" fill="none" stroke="#0284C7" stroke-width="4.2" stroke-linecap="round"/>
</svg>`;
}

export const CRAFTED_FOSCO_BATCH9: Record<string, (edge?: number) => string> = {
  ic_mensagens: (edge = 1024) => renderSamsungMessages(edge),
  ic_gravador_de_voz: (edge = 1024) => renderVoiceRecorder(edge),
  ic_music: (edge = 1024) => renderSamsungMusic(edge),
  ic_video: (edge = 1024) => renderSamsungVideo(edge),
  ic_assistencia_do_aparelho: (edge = 1024) => renderDeviceCare(edge),
  ic_minha_claro: (edge = 1024) => renderMinhaClaro(edge),
  ic_colornote: (edge = 1024) => renderColorNote(edge),
  ic_material_files: (edge = 1024) => renderMaterialFiles(edge),
  ic_cx_explorador_de_arquivos: (edge = 1024) => renderCxFileExplorer(edge),
  ic_es_file_explorer: (edge = 1024) => renderESFileExplorer(edge),
  ic_kiwi_browser: (edge = 1024) => renderKiwiBrowser(edge),
  ic_sticker_ly: (edge = 1024) => renderStickerLy(edge),
};

export const BATCH9_REVIEW_SPECS: CraftedIconSpec[] = [
  {
    resourceName: 'ic_mensagens',
    pngFilename: 'ic_mensagens.png',
    name: 'Samsung Mensagens',
    packageName: 'com.samsung.android.messaging',
    batch: 'lote-09',
    previousIssue: 'Antes caía em ícone genérico sem diferenciar da versão Google.',
    researchSummary:
      'Referência oficial Samsung Messages (One UI): fundo azul vibrante com balão branco e 3 pontos.',
    geometryNote: 'Superelipse One UI + chatBubblePath com cauda integrada e 3 círculos exatos.',
    palette: [
      { name: 'Azul Celeste', hex: '#38BDF8' },
      { name: 'Azul Samsung', hex: '#2563EB' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_gravador_de_voz',
    pngFilename: 'ic_gravador_de_voz.png',
    name: 'Gravador de Voz',
    packageName: 'com.sec.android.app.voicenote',
    batch: 'lote-09',
    previousIssue: 'Antes não trazia o microfone vermelho característico da Samsung.',
    researchSummary:
      'Referência oficial Samsung Voice Recorder: acento vermelho vivo com microfone branco centralizado.',
    geometryNote: 'Cápsula simétrica + berço em U perfeito + dois arcos sonoros laterais.',
    palette: [
      { name: 'Coral Vivo', hex: '#FF6B6B' },
      { name: 'Vermelho Gravação', hex: '#EF4444' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_music',
    pngFilename: 'ic_music.png',
    name: 'Samsung Music',
    packageName: 'com.sec.android.app.music',
    batch: 'lote-09',
    previousIssue: 'Antes caía em fallback sem o gradiente roxo-azul da One UI 7.',
    researchSummary:
      'Referência oficial Samsung Music (One UI 7): gradiente violeta-azul com nota musical branca.',
    geometryNote: 'Duas cabeças circulares exatas + hastes verticais e barra inclinada contínua.',
    palette: [
      { name: 'Violeta', hex: '#A855F7' },
      { name: 'Índigo', hex: '#6366F1' },
      { name: 'Azul', hex: '#2563EB' },
    ],
  },
  {
    resourceName: 'ic_video',
    pngFilename: 'ic_video.png',
    name: 'Samsung Video Player',
    packageName: 'com.samsung.android.video',
    batch: 'lote-09',
    previousIssue: 'Antes exibia botão play laranja genérico sem identidade One UI.',
    researchSummary:
      'Direção visual One UI multimídia: gradiente pink/violeta/índigo com símbolo play branco minimalista.',
    geometryNote: 'Superelipse em gradiente suave + halo fosco circular + play compensado opticamente.',
    palette: [
      { name: 'Pink', hex: '#F472B6' },
      { name: 'Violeta', hex: '#A855F7' },
      { name: 'Índigo', hex: '#4F46E5' },
    ],
  },
  {
    resourceName: 'ic_assistencia_do_aparelho',
    pngFilename: 'ic_assistencia_do_aparelho.png',
    name: 'Assistência do Aparelho',
    packageName: 'com.samsung.android.lool',
    batch: 'lote-09',
    previousIssue: 'Antes não trazia o anel de otimização azul-verde da Samsung.',
    researchSummary:
      'Referência oficial Samsung Device Care: gradiente azul-esmeralda com indicador circular de saúde.',
    geometryNote: 'Arco circular exato sobre trilho translúcido + visto de proteção central.',
    palette: [
      { name: 'Azul Céu', hex: '#38BDF8' },
      { name: 'Azul Base', hex: '#0284C7' },
      { name: 'Esmeralda', hex: '#059669' },
    ],
  },
  {
    resourceName: 'ic_minha_claro',
    pngFilename: 'ic_minha_claro.png',
    name: 'Minha Claro',
    packageName: 'com.nvt.cs',
    batch: 'lote-09',
    previousIssue: 'Antes exibia apenas monograma genérico sem os raios solares da Claro.',
    researchSummary:
      'Referência oficial Claro Brasil: vermelho vibrante #EE2722 com emblema branco solar de 3 raios.',
    geometryNote: 'Anel circular perfeito + 3 hastes radiais simétricas em pontas arredondadas.',
    palette: [
      { name: 'Claro Red', hex: '#EE2722' },
      { name: 'Carmesim', hex: '#B91C1C' },
      { name: 'Branco Puro', hex: '#FFFFFF' },
    ],
  },
  {
    resourceName: 'ic_colornote',
    pngFilename: 'ic_colornote.png',
    name: 'ColorNote',
    packageName: 'com.socialnmobile.dictapps.notepad.color.note',
    batch: 'lote-09',
    previousIssue: 'Antes usava bloco genérico em vez do clássico post-it amarelo.',
    researchSummary:
      'Referência oficial ColorNote: nota adesiva amarela com canto superior dobrado e pautas.',
    geometryNote: 'Folha chanfrada a 45° + faixa adesiva superior + 4 pautas alinhadas.',
    palette: [
      { name: 'Amarelo Nota', hex: '#FFEE58' },
      { name: 'Ouro', hex: '#F5C400' },
      { name: 'Âmbar', hex: '#CA8A04' },
    ],
  },
  {
    resourceName: 'ic_material_files',
    pngFilename: 'ic_material_files.png',
    name: 'Material Files',
    packageName: 'me.zhanghai.android.files',
    batch: 'lote-09',
    previousIssue: 'Antes usava ícone genérico sem a estética Material Design em camadas.',
    researchSummary:
      'Referência oficial Material Files: pasta azul limpa com aba superior e folha branca interna.',
    geometryNote: 'Duas placas de pasta sobrepostas + documento interno em vidro fosco.',
    palette: [
      { name: 'Azul Claro', hex: '#64B5F6' },
      { name: 'Material Blue', hex: '#1E88E5' },
      { name: 'Azul Fundo', hex: '#1565C0' },
    ],
  },
  {
    resourceName: 'ic_cx_explorador_de_arquivos',
    pngFilename: 'ic_cx_explorador_de_arquivos.png',
    name: 'Cx Explorador de Arquivos',
    packageName: 'com.cxinventor.file.explorer',
    batch: 'lote-09',
    previousIssue: 'Antes não trazia o contraste azul + laranja característico do Cx.',
    researchSummary:
      'Referência oficial Cx File Explorer: pasta com base azul e frente laranja/âmbar de armazenamento.',
    geometryNote: 'Pasta em 3 camadas tonais + barra horizontal limpa indicando uso de espaço.',
    palette: [
      { name: 'Laranja Cx', hex: '#FB923C' },
      { name: 'Âmbar', hex: '#EA580C' },
      { name: 'Azul Cx', hex: '#3B82F6' },
    ],
  },
  {
    resourceName: 'ic_es_file_explorer',
    pngFilename: 'ic_es_file_explorer.png',
    name: 'ES File Explorer',
    packageName: 'com.estrongs.android.pop',
    batch: 'lote-09',
    previousIssue: 'Antes exibia “EF” em octógono escuro sem a pasta azul clássica.',
    researchSummary:
      'Referência oficial ES File Explorer: pasta azul elétrica com organização clara de arquivos.',
    geometryNote: 'Superelipse azul fosca + frente branca translúcida + grade 2×2 geométrica (sem letras).',
    palette: [
      { name: 'Azul Céu', hex: '#38BDF8' },
      { name: 'Azul Elétrico', hex: '#2563EB' },
      { name: 'Branco Fosco', hex: '#DBEAFE' },
    ],
  },
  {
    resourceName: 'ic_kiwi_browser',
    pngFilename: 'ic_kiwi_browser.png',
    name: 'Kiwi Browser',
    packageName: 'com.kiwibrowser.browser',
    batch: 'lote-09',
    previousIssue: 'Antes caía em fallback sem o corte transversal da fruta kiwi.',
    researchSummary:
      'Referência oficial Kiwi Browser: fruta kiwi com casca marrom, polpa verde e anel de sementes.',
    geometryNote: 'Círculos perfeitamente concêntricos + 10 raios e 10 sementes em ângulos de 36°.',
    palette: [
      { name: 'Casca Marrom', hex: '#B45309' },
      { name: 'Lima Vivo', hex: '#BEF264' },
      { name: 'Verde Kiwi', hex: '#65A30D' },
    ],
  },
  {
    resourceName: 'ic_sticker_ly',
    pngFilename: 'ic_sticker_ly.png',
    name: 'Sticker.ly',
    packageName: 'com.snowcorp.stickerly.android',
    batch: 'lote-09',
    previousIssue: 'Antes exibia “SL” em quadrado azul sem o adesivo sorridente.',
    researchSummary:
      'Referência oficial Sticker.ly: paleta azul/ciano com adesivo branco circular de ponta dobrada.',
    geometryNote: 'Disco recortado a 45° + dobra côncava simulando adesivo descolando + sorriso simétrico.',
    palette: [
      { name: 'Ciano', hex: '#38BDF8' },
      { name: 'Azul Sticker', hex: '#0EA5E9' },
      { name: 'Azul Fundo', hex: '#2563EB' },
    ],
  },
];
