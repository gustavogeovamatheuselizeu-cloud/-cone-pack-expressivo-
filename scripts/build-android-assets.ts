import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { APP_SPECS } from '../src/data/iconCatalog.ts';
import { IconArtwork } from '../src/components/IconArtwork.tsx';
import { buildProceduralFoscoSvg } from '../src/utils/proceduralFoscoIcon.ts';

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
const MIPMAP_DIR = path.join(ANDROID_MAIN, 'res', 'mipmap-xxxhdpi');
const ASSETS_DIR = path.join(ANDROID_MAIN, 'assets');
const XML_DIR = path.join(ANDROID_MAIN, 'res', 'xml');
const BASE_JSON_PATH = path.join(ROOT, 'android', 'base-apps.json');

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
      entry.status ?? entry.mode ?? entry.mappingStatus ?? ''
    ).toLowerCase();
    const isManual = status.includes('manual') || status.includes('pending');
    const pkg = String(entry.packageName ?? entry.package ?? '').trim();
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
    if (!isManual && uniqueComps.length > 0) {
      records.push({
        name,
        resourceName,
        pngFilename: `${resourceName}.png`,
        packageName: pkg,
        components: uniqueComps,
        isManualPending: false,
      });
    }
  });

  return records;
}

function renderSvgToPng(svgMarkup: string, outPath: string, edge: number) {
  const tmpSvg = `${outPath}.tmp.svg`;
  fs.writeFileSync(tmpSvg, svgMarkup, 'utf8');
  execFileSync('rsvg-convert', ['-w', String(edge), '-h', String(edge), tmpSvg, '-o', outPath], {
    stdio: 'inherit',
  });
  fs.unlinkSync(tmpSvg);
}

function main() {
  fs.mkdirSync(DRAWABLE_DIR, { recursive: true });
  fs.mkdirSync(MIPMAP_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.mkdirSync(XML_DIR, { recursive: true });

  const handcraftedByRes = new Map(APP_SPECS.map((s) => [s.resourceName, s]));
  const handcraftedByPkg = new Map(APP_SPECS.map((s) => [s.packageName, s]));

  const baseRecords = parseBaseAppsJson(BASE_JSON_PATH);
  const resourceNames: string[] = [];
  const writtenSet = new Set<string>();
  const appfilterLines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <!-- Sem iconback, iconmask, iconupon ou scale global: apps fora da lista ficam originais -->',
  ];

  // Sempre renderiza os 18 ícones artesanais Vidro Fosco
  const renderHandcraftedSvg = (id: (typeof APP_SPECS)[number]['id'], edge: number): string => {
    const markup = renderToStaticMarkup(
      React.createElement(IconArtwork, { boardId: 'fosco', appId: id, size: edge })
    );
    return `<?xml version="1.0" encoding="UTF-8"?>\n${markup}`;
  };

  if (baseRecords.length > 0) {
    for (const rec of baseRecords) {
      if (!writtenSet.has(rec.resourceName)) {
        writtenSet.add(rec.resourceName);
        resourceNames.push(rec.resourceName);
        const hc =
          handcraftedByRes.get(rec.resourceName) ??
          (rec.packageName ? handcraftedByPkg.get(rec.packageName) : undefined);
        const svg = hc
          ? renderHandcraftedSvg(hc.id, 1024)
          : buildProceduralFoscoSvg(rec.name, rec.packageName, rec.resourceName, 1024);
        renderSvgToPng(svg, path.join(DRAWABLE_DIR, rec.pngFilename), 1024);
      }

      appfilterLines.push(`    <!-- ${xmlEscape(rec.name)} -->`);
      for (const comp of rec.components) {
        appfilterLines.push(
          `    <item component="${xmlEscape(comp)}" drawable="${xmlEscape(rec.resourceName)}" />`
        );
      }
    }
  } else {
    appfilterLines.push(
      '    <!-- Coloque android/base-apps.json no repositório para gerar automaticamente os 231 apps e 1089 ComponentInfo exatos -->'
    );
  }

  // Garante presença dos 18 ícones artesanais mesmo quando não estão no JSON
  for (const hc of APP_SPECS) {
    if (!writtenSet.has(hc.resourceName)) {
      writtenSet.add(hc.resourceName);
      resourceNames.push(hc.resourceName);
      renderSvgToPng(
        renderHandcraftedSvg(hc.id, 1024),
        path.join(DRAWABLE_DIR, hc.pngFilename),
        1024
      );
    }
  }

  // Ícone do próprio app (launcher icon 192×192)
  renderSvgToPng(
    renderHandcraftedSvg('camera', 192),
    path.join(MIPMAP_DIR, 'ic_launcher.png'),
    192
  );

  appfilterLines.push('</resources>');
  const appfilterXml = appfilterLines.join('\n');

  const drawableLines = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<resources>',
    '    <version>1</version>',
    '    <category title="Vidro Fosco" />',
    ...resourceNames.map((n) => `    <item drawable="${xmlEscape(n)}" />`),
    '</resources>',
  ];
  const drawableXml = drawableLines.join('\n');

  fs.writeFileSync(path.join(ASSETS_DIR, 'appfilter.xml'), appfilterXml, 'utf8');
  fs.writeFileSync(path.join(XML_DIR, 'appfilter.xml'), appfilterXml, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'drawable.xml'), drawableXml, 'utf8');
  fs.writeFileSync(path.join(XML_DIR, 'drawable.xml'), drawableXml, 'utf8');

  console.log(
    `Gerados ${resourceNames.length} ícones PNG 1024x1024 em android/app/src/main/res/drawable-nodpi/ (base JSON: ${baseRecords.length} apps automáticos)`
  );
}

main();
