import {
  roundedPolygonPath,
  roundedRectPath,
  superellipsePath,
} from '../data/iconGeometry';

interface PalettePair {
  primary: string;
  secondary: string;
  accent: string;
}

const FOSCO_PALETTES: PalettePair[] = [
  { primary: '#2563EB', secondary: '#1D4ED8', accent: '#DBEAFE' },
  { primary: '#16A34A', secondary: '#15803D', accent: '#DCFCE7' },
  { primary: '#E11D48', secondary: '#BE123C', accent: '#FFE4E6' },
  { primary: '#EA580C', secondary: '#C2410C', accent: '#FFEDD5' },
  { primary: '#7C3AED', secondary: '#6D28D9', accent: '#EDE9FE' },
  { primary: '#0284C7', secondary: '#0369A1', accent: '#E0F2FE' },
  { primary: '#0D9488', secondary: '#0F766E', accent: '#CCFBF1' },
  { primary: '#D97706', secondary: '#B45309', accent: '#FEF3C7' },
  { primary: '#DB2777', secondary: '#BE185D', accent: '#FCE7F3' },
  { primary: '#4F46E5', secondary: '#4338CA', accent: '#E0E7FF' },
  { primary: '#334155', secondary: '#1E293B', accent: '#E2E8F0' },
  { primary: '#059669', secondary: '#047857', accent: '#D1FAE5' },
];

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pickPaletteByContext(name: string, pkg: string): PalettePair {
  const key = `${name} ${pkg}`.toLowerCase();
  if (/bank|banco|nubank|pix|inter|itau|bradesco|caixa|santander|picpay|mercadopago|pay|wallet|carteira/.test(key)) {
    if (/nubank|roxo|nu/.test(key)) return { primary: '#820AD1', secondary: '#5B0B91', accent: '#F3E8FF' };
    if (/inter|laranja/.test(key)) return { primary: '#FF7A00', secondary: '#EA580C', accent: '#FFEDD5' };
    if (/picpay|verde|money|cash|dindin|c6/.test(key)) return { primary: '#11C76F', secondary: '#059669', accent: '#D1FAE5' };
    return { primary: '#0F766E', secondary: '#115E59', accent: '#CCFBF1' };
  }
  if (/game|jogo|play|clash|pubg|roblox|minecraft|freefire|brawl|chess|arcade/.test(key)) {
    return FOSCO_PALETTES[stableHash(key) % 4 === 0 ? 4 : 3];
  }
  if (/music|musica|audio|sound|podcast|deezer|radio|voice|gravador/.test(key)) {
    return { primary: '#EC4899', secondary: '#BE185D', accent: '#FCE7F3' };
  }
  if (/video|tv|netflix|prime|disney|max|tiktok|kwai|stream|cine|filme/.test(key)) {
    return { primary: '#E11D48', secondary: '#9F1239', accent: '#FFE4E6' };
  }
  if (/shop|loja|mercado|shopee|amazon|aliexpress|magalu|shein|delivery|ifood|uber/.test(key)) {
    return { primary: '#F97316', secondary: '#C2410C', accent: '#FFEDD5' };
  }
  if (/note|nota|doc|pdf|office|word|excel|sheet|book|livro|kindle|reader|study|estudo/.test(key)) {
    return { primary: '#2563EB', secondary: '#1D4ED8', accent: '#DBEAFE' };
  }
  if (/config|setting|ajust|system|segur|lock|vault|vpn|wifi|bluetooth|device/.test(key)) {
    return { primary: '#334155', secondary: '#1E293B', accent: '#E2E8F0' };
  }
  if (/health|saude|fit|gym|sleep|med|agua|water|run|strava/.test(key)) {
    return { primary: '#059669', secondary: '#047857', accent: '#D1FAE5' };
  }
  if (/photo|foto|camera|edit|lightroom|snapseed|canva|design|draw|art/.test(key)) {
    return { primary: '#0284C7', secondary: '#0369A1', accent: '#E0F2FE' };
  }
  return FOSCO_PALETTES[stableHash(`${name}:${pkg}`) % FOSCO_PALETTES.length];
}

function getSmartGlyphSvg(name: string, pkg: string): string {
  const key = `${name} ${pkg}`.toLowerCase();

  // Símbolos geométricos limpos por domínio funcional (sem precisar de fonte pesada)
  if (/settings|config|ajust/.test(key)) {
    return `<circle cx="54" cy="54" r="16" fill="none" stroke="#FFFFFF" stroke-width="5.2" />
      <circle cx="54" cy="54" r="5.2" fill="#FFFFFF" />
      <path d="M54 27V33 M54 75V81 M27 54H33 M75 54H81 M35 35L39.5 39.5 M68.5 68.5L73 73 M73 35L68.5 39.5 M39.5 68.5L35 73" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`;
  }
  if (/note|nota|doc|txt|memo|diario|journal/.test(key)) {
    return `<rect x="34" y="30" width="40" height="48" rx="9" fill="#FFFFFF" fill-opacity="0.96"/>
      <line x1="43" y1="45" x2="65" y2="45" stroke="#1E293B" stroke-opacity="0.6" stroke-width="4" stroke-linecap="round"/>
      <line x1="43" y1="55" x2="65" y2="55" stroke="#1E293B" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
      <line x1="43" y1="65" x2="57" y2="65" stroke="#1E293B" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round"/>`;
  }
  if (/music|musica|audio|sound|radio|podcast|deezer|voice|gravador/.test(key)) {
    return `<circle cx="43" cy="67" r="7.5" fill="#FFFFFF"/>
      <circle cx="66" cy="62" r="7" fill="#FFFFFF"/>
      <path d="M49.5 67V37L72 32V62" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (/video|tv|cine|filme|netflix|stream|player|play/.test(key)) {
    return `<path d="M44 37 C44 34 47.2 32.3 49.8 33.9 L73 48.2 C75.5 49.7 75.5 53.3 73 54.8 L49.8 69.1 C47.2 70.7 44 69 44 66 Z" fill="#FFFFFF"/>`;
  }
  if (/game|jogo|arcade|chess|clash|pubg|roblox|minecraft|brawl/.test(key)) {
    return `<rect x="28" y="39" width="52" height="30" rx="15" fill="#FFFFFF" fill-opacity="0.96"/>
      <line x1="39" y1="54" x2="49" y2="54" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round"/>
      <line x1="44" y1="49" x2="44" y2="59" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="63" cy="51" r="2.8" fill="#E11D48"/>
      <circle cx="69" cy="57" r="2.8" fill="#2563EB"/>`;
  }
  if (/bank|banco|pay|pix|wallet|carteira|card|cartao|inter|nubank|itau|caixa|bradesco/.test(key)) {
    return `<rect x="27" y="36" width="54" height="36" rx="9" fill="#FFFFFF" fill-opacity="0.96"/>
      <rect x="27" y="45" width="54" height="7" fill="#1E293B" fill-opacity="0.22"/>
      <rect x="36" y="59" width="16" height="5" rx="2.5" fill="#1E293B" fill-opacity="0.45"/>`;
  }
  if (/shop|loja|mercado|store|bag|sacola|shopee|amazon|shein|ali|magalu/.test(key)) {
    return `<path d="M34 45 H74 L70 76 A6 6 0 0 1 64 81 H44 A6 6 0 0 1 38 76 Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="M43 45 V38 A11 11 0 0 1 65 38 V45" fill="none" stroke="#FFFFFF" stroke-width="4.6" stroke-linecap="round"/>`;
  }
  if (/photo|foto|image|galeria|edit|canva|lightroom|design/.test(key)) {
    return `<rect x="29" y="32" width="50" height="44" rx="11" fill="#FFFFFF" fill-opacity="0.96"/>
      <circle cx="43" cy="46" r="5" fill="#F59E0B"/>
      <path d="M32 70 L48 53 L60 64 L68 56 L77 70 Z" fill="#0284C7" fill-opacity="0.82"/>`;
  }
  if (/book|livro|kindle|read|leitor|pdf/.test(key)) {
    return `<path d="M54 37 C46 33 36 33 30 37 V71 C36 67 46 67 54 71 C62 67 72 67 78 71 V37 C72 33 62 33 54 37 Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <line x1="54" y1="38" x2="54" y2="70" stroke="#1E293B" stroke-opacity="0.28" stroke-width="2.6"/>`;
  }
  if (/chat|msg|mensag|talk|discord|signal|slack|teams/.test(key)) {
    return `<path d="M31 44 A12 12 0 0 1 43 32 H65 A12 12 0 0 1 77 44 V56 A12 12 0 0 1 65 68 H48 L36 77 V68 H43 A12 12 0 0 1 31 56 Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <circle cx="45" cy="50" r="3" fill="#1E293B" fill-opacity="0.45"/>
      <circle cx="54" cy="50" r="3" fill="#1E293B" fill-opacity="0.45"/>
      <circle cx="63" cy="50" r="3" fill="#1E293B" fill-opacity="0.45"/>`;
  }
  if (/lock|vault|cofre|segur|vpn|shield|guard|pass/.test(key)) {
    return `<path d="M54 27 L75 36 V52 C75 66 65.5 76 54 81 C42.5 76 33 66 33 52 V36 Z" fill="#FFFFFF" fill-opacity="0.96"/>
      <circle cx="54" cy="52" r="6" fill="#334155"/>`;
  }
  if (/contact|contato|pessoa|people|profile|perfil/.test(key)) {
    return `<circle cx="54" cy="43" r="10.5" fill="#FFFFFF"/>
      <path d="M33 74 C33 61 42.5 56 54 56 C65.5 56 75 61 75 74 Z" fill="#FFFFFF"/>`;
  }
  if (/fit|health|saude|heart|coracao|med|gym|run|strava/.test(key)) {
    return `<path d="M54 75 C54 75 31 61 31 44 C31 36.5 36.8 31 44 31 C48.4 31 52 33.4 54 37 C56 33.4 59.6 31 64 31 C71.2 31 77 36.5 77 44 C77 61 54 75 54 75 Z" fill="#FFFFFF"/>`;
  }

  // Fallback tipográfico elegante e limpo (monograma de 1–2 letras)
  const words = name
    .replace(/[^a-zA-Z0-9À-ÿ\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const monogram =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : (words[0]?.slice(0, 2) ?? 'A').toUpperCase();

  return `<text x="54" y="65" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, DM Sans, system-ui, sans-serif" font-weight="800" font-size="${
    monogram.length === 1 ? 38 : 31
  }" letter-spacing="-0.03em">${escapeXml(monogram)}</text>`;
}

/**
 * Gera um SVG vetorial Vidro Fosco geometricamente preciso (108×108)
 * para qualquer aplicativo da base de 236 apps que ainda não tenha peça manual,
 * variando silhuetas puras + plano translúcido fosco calibrado.
 */
export function buildProceduralFoscoSvg(
  appName: string,
  packageName: string,
  resourceName: string,
  edge = 1024
): string {
  const hash = stableHash(`${resourceName}:${packageName}`);
  const pal = pickPaletteByContext(appName, packageName);
  const shapeIdx = hash % 4;
  const glassIdx = Math.floor(hash / 7) % 3;

  const basePath =
    shapeIdx === 0
      ? superellipsePath(54, 54, 40, 40, 4.4)
      : shapeIdx === 1
        ? roundedPolygonPath(54, 54, 43, 8, 10, -22.5)
        : shapeIdx === 2
          ? roundedRectPath(13, 17, 82, 74, 24)
          : '';

  const shapeEl =
    shapeIdx === 3
      ? `<circle cx="54" cy="54" r="41" fill="url(#g-base)"/>`
      : `<path d="${basePath}" fill="url(#g-base)"/>`;

  const clipEl =
    shapeIdx === 3
      ? `<circle cx="54" cy="54" r="41"/>`
      : `<path d="${basePath}"/>`;

  const glassPlane =
    glassIdx === 0
      ? `<circle cx="72" cy="36" r="36" fill="url(#g-frost)" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.55" clip-path="url(#c-main)"/>`
      : glassIdx === 1
        ? `<rect x="52" y="10" width="48" height="90" fill="url(#g-frost)" clip-path="url(#c-main)"/>
           <line x1="52" y1="12" x2="52" y2="96" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.45" clip-path="url(#c-main)"/>`
        : `<polygon points="10,10 98,10 98,58 10,82" fill="url(#g-frost)" clip-path="url(#c-main)"/>`;

  const glyph = getSmartGlyphSvg(appName, packageName);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="${edge}" height="${edge}">
  <defs>
    <linearGradient id="g-base" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.primary}"/>
      <stop offset="100%" stop-color="${pal.secondary}"/>
    </linearGradient>
    <linearGradient id="g-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="${pal.accent}" stop-opacity="0.08"/>
    </linearGradient>
    <clipPath id="c-main">
      ${clipEl}
    </clipPath>
  </defs>
  ${shapeEl}
  ${glassPlane}
  ${glyph}
</svg>`;
}

/**
 * Converte uma string SVG standalone em Blob PNG RGBA (1024 × 1024 px).
 */
export function svgStringToPngBlob(svgMarkup: string, edge = 1024): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = edge;
        canvas.height = edge;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas indisponível'));
          return;
        }
        ctx.clearRect(0, 0, edge, edge);
        ctx.drawImage(img, 0, 0, edge, edge);
        canvas.toBlob((pngBlob) => {
          URL.revokeObjectURL(url);
          if (!pngBlob) {
            reject(new Error('Falha ao gerar PNG'));
            return;
          }
          resolve(pngBlob);
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Erro ao rasterizar SVG'));
    };
    img.src = url;
  });
}
