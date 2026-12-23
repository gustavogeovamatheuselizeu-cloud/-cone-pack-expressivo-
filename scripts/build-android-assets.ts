import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { APP_SPECS } from '../src/data/iconCatalog.ts';
import { IconArtwork } from '../src/components/IconArtwork.tsx';
import { CRAFTED_FOSCO_ICONS } from '../src/utils/craftedFoscoIcons.ts';

interface BaseRecord {
  name: string;
  resourceName: string;
  pngFilename: string;
  packageName: string;
  components: string[];
  isManualPending: boolean;
}

const ROOT = process.cwd();
const ANDROID_MAIN = path.join(ROOT, 'android', 'app', 'src', 'main');
const DRAWABLE_DIR = path.join(ANDROID_MAIN, 'res', 'drawable-nodpi');
const DRAWABLE_XXHDPI_DIR = path.join(ANDROID_MAIN, 'res', 'drawable-xxhdpi');
const MIPMAP_DIR = path.join(ANDROID_MAIN, 'res', 'mipmap-xxxhdpi');
const ASSETS_DIR = path.join(ANDROID_MAIN, 'assets');
const XML_DIR = path.join(ANDROID_MAIN, 'res', 'xml');
const BASE_JSON_PATH = path.join(ROOT, 'android', 'base-apps.json');

// Mapeamentos reais verificados dos 18 ícones principais (fallback imediato mesmo sem base-apps.json)
const BUILTIN_COMPONENTS: Record<(typeof APP_SPECS)[number]['id'], string[]> = {
  camera: [
    'ComponentInfo{com.sec.android.app.camera/com.sec.android.app.camera.Camera}',
  ],
  music: [
    'ComponentInfo{com.spotify.music/com.spotify.music.MainActivity}',
  ],
  messages: [
    'ComponentInfo{com.whatsapp/com.whatsapp.Main}',
    'ComponentInfo{com.whatsapp/com.whatsapp.HomeActivity}',
  ],
  maps: [
    'ComponentInfo{com.google.android.apps.maps/com.google.android.maps.MapsActivity}',
    'ComponentInfo{com.google.android.apps.maps/com.google.maps.MapsActivity}',
  ],
  weather: [
    'ComponentInfo{com.sec.android.daemonapp/com.sec.android.daemonapp.app.MainActivity}',
    'ComponentInfo{com.samsung.android.weather/com.samsung.android.weather.app.common.setting.AppIcon}',
  ],
  calendar: [
    'ComponentInfo{com.samsung.android.calendar/com.samsung.android.app.calendar.activity.MainActivity}',
    'ComponentInfo{com.samsung.android.calendar/com.samsung.android.calendar.main.CalendarActivity}',
  ],
  clock: [
    'ComponentInfo{com.sec.android.app.clockpackage/com.sec.android.app.clockpackage.ClockPackage}',
  ],
  calculator: [
    'ComponentInfo{com.sec.android.app.popupcalculator/com.sec.android.app.popupcalculator.Calculator}',
  ],
  gallery: [
    'ComponentInfo{com.sec.android.gallery3d/com.sec.android.gallery3d.app.GalleryOpaqueActivity}',
  ],
  folder: [
    'ComponentInfo{com.sec.android.app.myfiles/com.sec.android.app.myfiles.common.MainActivity}',
  ],
  phone: [
    'ComponentInfo{com.samsung.android.dialer/com.samsung.android.dialer.DialtactsActivity}',
  ],
  mail: [
    'ComponentInfo{com.google.android.gm/com.google.android.gm.ConversationListActivityGmail}',
  ],
  instagram: [
    'ComponentInfo{com.instagram.android/com.instagram.android.activity.MainTabActivity}',
  ],
  telegram: [
    'ComponentInfo{org.telegram.messenger/org.telegram.ui.LaunchActivity}',
  ],
  youtube: [
    'ComponentInfo{com.google.android.youtube/com.google.android.youtube.app.honeycomb.Shell$HomeActivity}',
    'ComponentInfo{com.google.android.youtube/com.google.android.youtube.HomeActivity}',
  ],
  chrome: [
    'ComponentInfo{com.android.chrome/com.google.android.apps.chrome.Main}',
  ],
  drive: [
    'ComponentInfo{com.google.android.apps.docs/com.google.android.apps.docs.app.NewMainProxyActivity}',
  ],
  playstore: [
    'ComponentInfo{com.android.vending/com.android.vending.AssetBrowserActivity}',
  ],
};

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sanitizeResourceName(raw: string, fallbackPkg: string, idx: number): string {
  const cleaned = raw
    .replace(/\.png$/i, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
  if (cleaned) return /^[0-9]/.test(cleaned) ? `ic_${cleaned}` : cleaned;
  const pkgClean = fallbackPkg
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return pkgClean ? `ic_${pkgClean}` : `ic_app_${idx + 1}`;
}

function componentInfoToSlash(compInfo: string): string {
  const trimmed = compInfo.trim();
  const match = /^ComponentInfo\{([^}]+)\}$/.exec(trimmed);
  return match ? match[1] : trimmed;
}

function parseBaseAppsJson(filePath: string): BaseRecord[] {
  if (!fs.existsSync(filePath)) return [];
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Record<string, unknown>;
  const rawApps = (
    Array.isArray(raw.apps)
      ? raw.apps
      : Array.isArray(raw.items)
        ? raw.items
        : Array.isArray(raw.entries)
          ? raw.entries
          : Array.isArray(raw)
            ? (raw as unknown[])
            : []
  ) as Array<Record<string, unknown>>;

  const records: BaseRecord[] = [];
  rawApps.forEach((entry, idx) => {
    const status = String(
      entry.mappingMode ?? entry.status ?? entry.mode ?? entry.mappingStatus ?? ''
    ).toLowerCase();
    const isManual = status.includes('manual') || status.includes('pending');
    const pkgArray = Array.isArray(entry.packageNames)
      ? entry.packageNames.map((p) => String(p ?? '').trim()).filter(Boolean)
      : [];
    const pkg = String(entry.packageName ?? entry.package ?? pkgArray[0] ?? '').trim();
    const name = String(
      entry.appName ?? entry.label ?? entry.name ?? pkg ?? `App ${idx + 1}`
    ).trim();
    const rawRes = String(
      entry.resourceName ?? entry.resource ?? entry.drawable ?? entry.pngFilename ?? name
    ).trim();
    const resourceName = sanitizeResourceName(rawRes, pkg, idx);

    const rawComps = Array.isArray(entry.components)
      ? entry.components
      : Array.isArray(entry.componentInfos)
        ? entry.componentInfos
        : Array.isArray(entry.activities)
          ? entry.activities
          : [];

    const comps: string[] = [];
    for (const c of rawComps) {
      if (typeof c === 'string' && c.trim()) {
        const s = c.trim();
        comps.push(
          s.startsWith('ComponentInfo{')
            ? s
            : pkg && !s.includes('/')
              ? `ComponentInfo{${pkg}/${s}}`
              : `ComponentInfo{${s}}`
        );
      } else if (c && typeof c === 'object') {
        const obj = c as Record<string, unknown>;
        const direct = String(obj.componentInfo ?? obj.component ?? obj.value ?? '').trim();
        const act = String(obj.activity ?? obj.className ?? obj.name ?? '').trim();
        const cPkg = String(obj.packageName ?? pkg).trim();
        if (direct) {
          comps.push(direct.startsWith('ComponentInfo{') ? direct : `ComponentInfo{${direct}}`);
        } else if (cPkg && act) {
          comps.push(`ComponentInfo{${cPkg}/${act}}`);
        }
      }
    }

    const uniqueComps = Array.from(new Set(comps));
    records.push({
      name,
      resourceName,
      pngFilename: `${resourceName}.png`,
      packageName: pkg,
      components: isManual ? [] : uniqueComps,
      isManualPending: isManual || uniqueComps.length === 0,
    });
  });

  return records;
}

function renderSvgToPng(svgMarkup: string, outPath: string, width: number, height = width) {
  const tmpSvg = `${outPath}.tmp.svg`;
  fs.writeFileSync(tmpSvg, svgMarkup, 'utf8');
  execFileSync(
    'rsvg-convert',
    ['-w', String(width), '-h', String(height), tmpSvg, '-o', outPath],
    { stdio: 'inherit' }
  );
  fs.unlinkSync(tmpSvg);
}

function writeDualIconPng(svgMarkup: string, pngFilename: string) {
  // 512px em drawable-nodpi (compatível com launchers modernos) e 256px em drawable-xxhdpi (exigido por builds legados do GO Launcher)
  renderSvgToPng(svgMarkup, path.join(DRAWABLE_DIR, pngFilename), 512);
  renderSvgToPng(svgMarkup, path.join(DRAWABLE_XXHDPI_DIR, pngFilename), 256);
}

function buildThemePreviewSvg(
  renderInner: (id: (typeof APP_SPECS)[number]['id']) => string
): string {
  const sample = APP_SPECS.slice(0, 12);
  const cols = 3;
  const cell = 132;
  const startX = 72;
  const startY = 235;
  const iconSize = 104;

  const placed = sample
    .map((app, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * cell + 14;
      const y = startY + row * 146;
      const raw = renderInner(app.id).replace(/^<\?xml[^>]*\?>\s*/i, '');
      const ids = Array.from(
        new Set(Array.from(raw.matchAll(/\bid="([^"]+)"/g), (m) => m[1]))
      );
      let scoped = raw.replace(
        /<svg\b([^>]*)>/,
        (_m, attrs: string) =>
          `<svg${attrs
            .replace(/\swidth="[^"]*"/, ` width="${iconSize}"`)
            .replace(/\sheight="[^"]*"/, ` height="${iconSize}"`)}>`
      );
      const prefix = `p${i}_`;
      for (const id of ids) {
        const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        scoped = scoped
          .replace(new RegExp(`\\bid="${escaped}"`, 'g'), `id="${prefix}${id}"`)
          .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${prefix}${id})`)
          .replace(new RegExp(`(xlink:)?href="#${escaped}"`, 'g'), `$1href="#${prefix}${id}"`);
      }
      return `<g transform="translate(${x}, ${y})">${scoped}</g>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 960" width="540" height="960">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#171A21"/>
      <stop offset="100%" stop-color="#0F1218"/>
    </linearGradient>
  </defs>
  <rect width="540" height="960" fill="url(#bg)"/>
  <text x="270" y="128" text-anchor="middle" fill="#F8FAFC" font-family="sans-serif" font-size="34" font-weight="700">Traço</text>
  <text x="270" y="166" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="18">Vidro Fosco · GO Launcher</text>
  ${placed}
</svg>`;
}

function main() {
  fs.mkdirSync(DRAWABLE_DIR, { recursive: true });
  fs.mkdirSync(DRAWABLE_XXHDPI_DIR, { recursive: true });
  fs.mkdirSync(MIPMAP_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.mkdirSync(XML_DIR, { recursive: true });

  // Remove PNGs antigos (incluindo antigos ícones genéricos) antes de gerar apenas os artesanais
  for (const dir of [DRAWABLE_DIR, DRAWABLE_XXHDPI_DIR]) {
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith('.png') && file !== 'themepreview.png') {
        fs.unlinkSync(path.join(dir, file));
      }
    }
  }

  const handcraftedByRes = new Map(APP_SPECS.map((s) => [s.resourceName, s]));
  const handcraftedByPkg = new Map(APP_SPECS.map((s) => [s.packageName, s]));

  const baseRecords = parseBaseAppsJson(BASE_JSON_PATH);
  const resourceNames: string[] = [];
  const writtenSet = new Set<string>();
  const mappedCompSet = new Set<string>();
  const appfilterLines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <!-- Modo curado (somente ícones artesanais): sem iconback, iconmask, iconupon ou scale global -->',
    '    <!-- Qualquer app fora desta lista permanece 100% com o ícone original do sistema -->',
  ];
  const themeResourcesLines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<Theme version="1">',
    '    <Label value="Traço — Vidro Fosco" />',
    '    <Wallpaper image="themepreview" />',
  ];

  const pushMapping = (comp: string, drawableName: string) => {
    const key = `${comp}=>${drawableName}`;
    if (mappedCompSet.has(key)) return;
    mappedCompSet.add(key);
    appfilterLines.push(
      `    <item component="${xmlEscape(comp)}" drawable="${xmlEscape(drawableName)}" />`
    );
    const slash = componentInfoToSlash(comp);
    themeResourcesLines.push(
      `    <AppIcon name="${xmlEscape(slash)}" image="${xmlEscape(drawableName)}" />`
    );
  };

  const renderHandcraftedSvg = (id: (typeof APP_SPECS)[number]['id'], edge: number): string => {
    const markup = renderToStaticMarkup(
      React.createElement(IconArtwork, { boardId: 'fosco', appId: id, size: edge })
    );
    return `<?xml version="1.0" encoding="UTF-8"?>\n${markup}`;
  };

  let skippedGenericCount = 0;

  if (baseRecords.length > 0) {
    for (const rec of baseRecords) {
      const hc =
        handcraftedByRes.get(rec.resourceName) ??
        (rec.packageName ? handcraftedByPkg.get(rec.packageName) : undefined);
      const craftedRenderer = CRAFTED_FOSCO_ICONS[rec.resourceName];

      // Exclui automaticamente qualquer app que ainda não tenha ícone artesanal redesenhado
      if (!hc && !craftedRenderer) {
        skippedGenericCount += 1;
        continue;
      }

      if (!writtenSet.has(rec.resourceName)) {
        writtenSet.add(rec.resourceName);
        resourceNames.push(rec.resourceName);
        const svg = hc ? renderHandcraftedSvg(hc.id, 512) : craftedRenderer(512);
        writeDualIconPng(svg, rec.pngFilename);
      }

      if (!rec.isManualPending && rec.components.length > 0) {
        appfilterLines.push(`    <!-- ${xmlEscape(rec.name)} -->`);
        for (const comp of rec.components) {
          pushMapping(comp, rec.resourceName);
        }
      } else {
        appfilterLines.push(`    <!-- ${xmlEscape(rec.name)} (manual: disponível no seletor) -->`);
      }
    }
  } else {
    appfilterLines.push(
      '    <!-- Fallback embutido somente com ícones artesanais (18 originais) -->'
    );
    for (const hc of APP_SPECS) {
      if (!writtenSet.has(hc.resourceName)) {
        writtenSet.add(hc.resourceName);
        resourceNames.push(hc.resourceName);
        writeDualIconPng(renderHandcraftedSvg(hc.id, 512), hc.pngFilename);
      }
      const builtins = BUILTIN_COMPONENTS[hc.id] ?? [];
      if (builtins.length > 0) {
        appfilterLines.push(`    <!-- ${xmlEscape(hc.name)} (builtin) -->`);
        for (const comp of builtins) {
          pushMapping(comp, hc.resourceName);
        }
      }
    }
  }

  // Ícone do próprio app (launcher icon 192×192)
  renderSvgToPng(
    renderHandcraftedSvg('camera', 192),
    path.join(MIPMAP_DIR, 'ic_launcher.png'),
    192
  );

  // Miniatura oficial exibida dentro de Temas > Instalados do GO Launcher
  const previewSvg = buildThemePreviewSvg((id) => renderHandcraftedSvg(id, 104));
  renderSvgToPng(
    previewSvg,
    path.join(DRAWABLE_DIR, 'themepreview.png'),
    540,
    960
  );
  renderSvgToPng(
    previewSvg,
    path.join(DRAWABLE_XXHDPI_DIR, 'themepreview.png'),
    540,
    960
  );

  appfilterLines.push('</resources>');
  themeResourcesLines.push('</Theme>');
  const appfilterXml = appfilterLines.join('\n');
  const themeResourcesXml = themeResourcesLines.join('\n');

  const drawableXml = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <version>1</version>',
    '    <category title="Vidro Fosco" />',
    ...resourceNames.map((n) => `    <item drawable="${xmlEscape(n)}" />`),
    '</resources>',
  ].join('\n');

  // Arquivos obrigatórios específicos do GO Launcher EX / Z / 3.42
  const themecfgXml = `<?xml version="1.0" encoding="utf-8"?>
<themecfg>
    <preview thumb="themepreview" img1="themepreview" />
    <info title="Traço — Vidro Fosco" author="Traço" version="2.1.0" />
</themecfg>
`;

  const appFuncThemeXml = `<?xml version="1.0" encoding="utf-8"?>
<Theme version="1">
    <Wallpaper image="themepreview" />
</Theme>
`;

  const deskXml = `<?xml version="1.0" encoding="utf-8"?>
<Theme version="1">
    <Screen />
</Theme>
`;

  fs.writeFileSync(path.join(ASSETS_DIR, 'appfilter.xml'), appfilterXml, 'utf8');
  fs.writeFileSync(path.join(XML_DIR, 'appfilter.xml'), appfilterXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'drawable.xml'), drawableXml, 'utf8');
  fs.writeFileSync(path.join(XML_DIR, 'drawable.xml'), drawableXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'theme_resources.xml'), themeResourcesXml, 'utf8');
  fs.writeFileSync(path.join(XML_DIR, 'theme_resources.xml'), themeResourcesXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'themecfg.xml'), themecfgXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'app_func_theme.xml'), appFuncThemeXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'desk.xml'), deskXml, 'utf8');

  console.log(
    `Modo curado ativo: gerados ${resourceNames.length} ícones artesanais (nodpi 512px + xxhdpi 256px) · ${mappedCompSet.size} mapeamentos ComponentInfo · ${skippedGenericCount} apps sem arte excluídos (ficam com ícone original)`
  );
}

main();
