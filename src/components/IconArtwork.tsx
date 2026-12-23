import React, { useId } from 'react';
import { AppIconId, BoardId } from '../data/iconCatalog';
import {
  arcPath,
  chatBubblePath,
  crispCloudPath,
  mapPinPath,
  roundedPolygonPath,
  roundedRectPath,
  sectorPath,
  superellipsePath,
} from '../data/iconGeometry';

interface IconArtworkProps {
  boardId: BoardId;
  appId: AppIconId;
  size?: number;
  showGrid?: boolean;
  className?: string;
}

/**
 * Traço geométrico limpo e simétrico para o numeral "20" no ícone de Calendário.
 */
function CalendarNumeral({
  cx,
  cy,
  scale = 1,
  color = '#18181B',
}: {
  cx: number;
  cy: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path
        d="M -12.5 -4.2 C -12.5 -8.5 -8.9 -10.8 -4.8 -10.8 C -0.6 -10.8 2.2 -8.4 2.2 -4.7 C 2.2 -1.2 -0.6 1.5 -5.8 5.2 L -11.4 9.2 H 2.6"
        fill="none"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="6.4"
        y="-10.8"
        width="12.2"
        height="20.4"
        rx="6.1"
        fill="none"
        stroke={color}
        strokeWidth="3.6"
      />
    </g>
  );
}

/**
 * Monofone clássico equilibrado com curvas Bézier contínuas e simetria diagonal.
 */
function HandsetGlyph({
  cx,
  cy,
  scale = 1,
  color = '#FFFFFF',
}: {
  cx: number;
  cy: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path
        d="M -9.2 -11.4 C -7.4 -12.9 -4.8 -12.5 -3.6 -10.4 L -1.8 -7.2 C -0.9 -5.5 -1.3 -3.5 -2.8 -2.3 L -4.1 -1.2 C -2.8 1.5 -0.8 3.6 1.9 4.9 L 3.1 3.6 C 4.4 2.2 6.5 1.8 8.2 2.8 L 11.2 4.7 C 13.2 5.9 13.6 8.6 12.1 10.4 L 10.5 12.2 C 8.4 14.5 4.8 14.9 1.6 13.4 C -4.4 10.6 -10.2 4.8 -13.1 -1.3 C -14.6 -4.5 -14.1 -8.1 -11.7 -10.1 Z"
        fill={color}
      />
    </g>
  );
}

/**
 * Ondas sonoras paralelas exatamente concêntricas (identidade Spotify).
 */
function AcousticWaves({
  cx,
  cy,
  color = '#FFFFFF',
  scale = 1,
  strokeScale = 1,
  rotateDeg = -7,
}: {
  cx: number;
  cy: number;
  color?: string;
  scale?: number;
  strokeScale?: number;
  rotateDeg?: number;
}) {
  const ox = 0;
  const oy = 32;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotateDeg}) scale(${scale})`}>
      <path
        d={arcPath(ox, oy, 41.5, -118, -62)}
        fill="none"
        stroke={color}
        strokeWidth={4.7 * strokeScale}
        strokeLinecap="round"
      />
      <path
        d={arcPath(ox, oy, 32.8, -117, -63)}
        fill="none"
        stroke={color}
        strokeWidth={4.2 * strokeScale}
        strokeLinecap="round"
      />
      <path
        d={arcPath(ox, oy, 24.4, -116, -64)}
        fill="none"
        stroke={color}
        strokeWidth={3.6 * strokeScale}
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Triângulo isósceles de base perfeitamente horizontal com vértices arredondados exatos.
 */
function roundedTrianglePath(
  apexX: number,
  apexY: number,
  leftX: number,
  rightX: number,
  baseY: number,
  r: number
): string {
  const verts: Array<[number, number]> = [
    [apexX, apexY],
    [rightX, baseY],
    [leftX, baseY],
  ];
  let d = '';
  for (let i = 0; i < 3; i++) {
    const prev = verts[(i + 2) % 3];
    const curr = verts[i];
    const next = verts[(i + 1) % 3];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y);
    const u1x = v1x / l1;
    const u1y = v1y / l1;

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l2 = Math.hypot(v2x, v2y);
    const u2x = v2x / l2;
    const u2y = v2y / l2;

    const dot = Math.max(-1, Math.min(1, u1x * u2x + u1y * u2y));
    const halfAngle = Math.acos(dot) / 2;
    const dist = Math.min(r / Math.tan(halfAngle), l1 * 0.45, l2 * 0.45);
    const cr = dist * Math.tan(halfAngle);

    const sx = curr[0] + u1x * dist;
    const sy = curr[1] + u1y * dist;
    const ex = curr[0] + u2x * dist;
    const ey = curr[1] + u2y * dist;

    d += i === 0 ? `M ${sx.toFixed(2)} ${sy.toFixed(2)}` : ` L ${sx.toFixed(2)} ${sy.toFixed(2)}`;
    d += ` A ${cr.toFixed(2)} ${cr.toFixed(2)} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  }
  return `${d} Z`;
}

/**
 * Retículo geométrico de construção (108 × 108) para inspeção óptica.
 */
function OpticalGridOverlay({ boardId }: { boardId: BoardId }) {
  return (
    <g className="pointer-events-none" opacity={0.9}>
      <rect
        x="1"
        y="1"
        width="106"
        height="106"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="0.6"
        strokeOpacity="0.45"
        strokeDasharray="2 2"
      />
      <line x1="54" y1="0" x2="54" y2="108" stroke="#1D4ED8" strokeWidth="0.55" strokeOpacity="0.55" />
      <line x1="0" y1="54" x2="108" y2="54" stroke="#1D4ED8" strokeWidth="0.55" strokeOpacity="0.55" />
      <line x1="0" y1="0" x2="108" y2="108" stroke="#1D4ED8" strokeWidth="0.4" strokeOpacity="0.32" />
      <line x1="108" y1="0" x2="0" y2="108" stroke="#1D4ED8" strokeWidth="0.4" strokeOpacity="0.32" />
      <circle cx="54" cy="54" r="45" fill="none" stroke="#1D4ED8" strokeWidth="0.55" strokeOpacity="0.45" />
      <circle cx="54" cy="54" r="34" fill="none" stroke="#1D4ED8" strokeWidth="0.5" strokeOpacity="0.5" strokeDasharray="2.2 1.8" />
      <circle cx="54" cy="54" r="21" fill="none" stroke="#1D4ED8" strokeWidth="0.45" strokeOpacity="0.4" />
      {boardId === 'poliedro' && (
        <path
          d={roundedPolygonPath(54, 54, 46, 8, 10.5, 22.5)}
          fill="none"
          stroke="#DC2626"
          strokeWidth="0.65"
          strokeOpacity="0.65"
        />
      )}
      {boardId === 'fosco' && (
        <rect
          x="16"
          y="16"
          width="76"
          height="76"
          rx="18"
          fill="none"
          stroke="#DC2626"
          strokeWidth="0.5"
          strokeOpacity="0.4"
          strokeDasharray="2 2"
        />
      )}
      <circle cx="54" cy="54" r="1.4" fill="#1D4ED8" />
    </g>
  );
}

/**
 * Gera os nós SVG internos de todas as peças (12 em Vidro Fosco + 6 em Dobra + 6 em Poliedro = 24 peças).
 */
function renderArtworkBody(boardId: BoardId, appId: AppIconId, uid: string): React.ReactNode {
  const frostedGrad = `${uid}-frost`;
  const frostedLight = `${uid}-frost-lt`;
  const clipA = `${uid}-clip-a`;
  const clipB = `${uid}-clip-b`;

  // =========================================================================
  // PRANCHA 01 — VIDRO FOSCO (Direção Aprovada — Lote 00 + Lote 01)
  // =========================================================================
  if (boardId === 'fosco') {
    // --- LOTE 00: CÂMERA ---
    if (appId === 'camera') {
      const body = superellipsePath(54, 56, 37, 33, 4.4);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id={frostedLight} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          <path d={body} fill="#2563EB" />
          <clipPath id={clipA}>
            <path d={body} />
          </clipPath>
          <rect x="14" y="64" width="80" height="30" fill="#1D4ED8" clipPath={`url(#${clipA})`} />
          <rect
            x="38"
            y="14"
            width="32"
            height="14"
            rx="6"
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.7"
            strokeOpacity="0.65"
          />
          <circle cx="77" cy="36" r="4.8" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="54" cy="56" r="20.5" fill="#FFFFFF" />
          <circle
            cx="54"
            cy="56"
            r="15.2"
            fill={`url(#${frostedLight})`}
            stroke="#93C5FD"
            strokeWidth="1.2"
          />
          <circle cx="54" cy="56" r="10.2" fill="#1E40AF" fillOpacity="0.22" />
          <circle cx="48.5" cy="50.5" r="2.6" fill="#FFFFFF" fillOpacity="0.9" />
        </g>
      );
    }

    // --- LOTE 00: SPOTIFY ---
    if (appId === 'music') {
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.46" />
            </linearGradient>
          </defs>
          <circle
            cx="63"
            cy="49"
            r="30"
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.8"
            strokeOpacity="0.65"
          />
          <circle cx="48" cy="57" r="33" fill="#1DB954" />
          <clipPath id={clipA}>
            <circle cx="48" cy="57" r="33" />
          </clipPath>
          <circle
            cx="63"
            cy="49"
            r="30"
            fill="#FFFFFF"
            fillOpacity="0.18"
            clipPath={`url(#${clipA})`}
          />
          <AcousticWaves cx={48} cy={55.5} color="#FFFFFF" scale={0.94} rotateDeg={-8} />
        </g>
      );
    }

    // --- LOTE 00: WHATSAPP ---
    if (appId === 'messages') {
      const backBubble = roundedRectPath(16, 20, 56, 46, 14);
      const frontBubble = roundedRectPath(34, 38, 58, 46, 14);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.68" />
            </linearGradient>
          </defs>
          <path d={backBubble} fill="#16A34A" />
          <path d="M 24 62 L 17 75 L 33 65 Z" fill="#16A34A" />
          <path
            d={frontBubble}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.8"
          />
          <clipPath id={clipA}>
            <path d={frontBubble} />
          </clipPath>
          <path d={backBubble} fill="#22C55E" fillOpacity="0.45" clipPath={`url(#${clipA})`} />
          <circle cx="63" cy="61" r="14" fill="#15803D" fillOpacity="0.14" />
          <HandsetGlyph cx={63} cy={61} scale={0.98} color="#14532D" />
        </g>
      );
    }

    // --- LOTE 00: MAPS ---
    if (appId === 'maps') {
      const pin = mapPinPath(54, 41, 27, 86);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.58" />
            </linearGradient>
          </defs>
          <ellipse
            cx="54"
            cy="83"
            rx="22"
            ry="10"
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.7"
            strokeOpacity="0.7"
          />
          <clipPath id={clipA}>
            <path d={pin} />
          </clipPath>
          <path d={pin} fill="#2563EB" />
          <rect x="20" y="10" width="34" height="31" fill="#EF4444" clipPath={`url(#${clipA})`} />
          <rect x="20" y="41" width="34" height="50" fill="#F59E0B" clipPath={`url(#${clipA})`} />
          <rect x="54" y="41" width="36" height="50" fill="#10B981" clipPath={`url(#${clipA})`} />
          <polygon
            points="54,10 90,10 90,46 54,46"
            fill="#FFFFFF"
            fillOpacity="0.1"
            clipPath={`url(#${clipA})`}
          />
          <circle cx="54" cy="41" r="11.5" fill="#FFFFFF" />
          <circle cx="54" cy="41" r="6.2" fill={`url(#${frostedGrad})`} />
        </g>
      );
    }

    // --- LOTE 00: CLIMA ---
    if (appId === 'weather') {
      const cloud = crispCloudPath(16, 77, 68, 43);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          <circle cx="66" cy="39" r="20.5" fill="#F59E0B" />
          <circle cx="66" cy="39" r="14" fill="#FCD34D" fillOpacity="0.45" />
          <path
            d={cloud}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.85"
            strokeOpacity="0.85"
          />
          <clipPath id={clipA}>
            <path d={cloud} />
          </clipPath>
          <circle cx="66" cy="39" r="20.5" fill="#F59E0B" fillOpacity="0.28" clipPath={`url(#${clipA})`} />
          <rect x="14" y="70" width="76" height="8" fill="#FFFFFF" fillOpacity="0.55" clipPath={`url(#${clipA})`} />
        </g>
      );
    }

    // --- LOTE 00: CALENDÁRIO ---
    if (appId === 'calendar') {
      const frontSheet = roundedRectPath(24, 38, 60, 48, 13);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#D7E0EA" stopOpacity="0.78" />
            </linearGradient>
          </defs>
          <path d={roundedRectPath(20, 22, 68, 56, 15)} fill="#DC2626" />
          <path
            d={frontSheet}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <clipPath id={clipA}>
            <path d={frontSheet} />
          </clipPath>
          <rect x="20" y="22" width="68" height="20" fill="#DC2626" fillOpacity="0.16" clipPath={`url(#${clipA})`} />
          <rect x="36" y="14" width="8.5" height="17" rx="4.25" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
          <rect x="63.5" y="14" width="8.5" height="17" rx="4.25" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
          <CalendarNumeral cx={51.5} cy={63.5} scale={1.12} color="#18181B" />
        </g>
      );
    }

    // --- LOTE 01: RELÓGIO (ic_relogio.png) ---
    if (appId === 'clock') {
      const wedge = sectorPath(54, 54, 36.5, 0, -90, 40);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.54" />
            </linearGradient>
          </defs>
          {/* Mostrador circular perfeito laranja-solar */}
          <circle cx="54" cy="54" r="41" fill="#F97316" />
          {/* Aro interno tonal sutil */}
          <circle cx="54" cy="54" r="35.5" fill="#EA580C" fillOpacity="0.24" />
          {/* Setor em vidro fosco translúcido (12h até ~4h) */}
          <path
            d={wedge}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />
          {/* Quatro marcadores cardeais discretos */}
          <circle cx="54" cy="21.5" r="1.8" fill="#FFFFFF" fillOpacity="0.88" />
          <circle cx="86.5" cy="54" r="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="54" cy="86.5" r="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="21.5" cy="54" r="1.8" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Ponteiro dos minutos (12h exato) */}
          <line
            x1="54"
            y1="54"
            x2="54"
            y2="29"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          {/* Ponteiro das horas (~4:20, alinhado ao setor fosco) */}
          <line
            x1="54"
            y1="54"
            x2="69.5"
            y2="67"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          {/* Pino central concêntrico */}
          <circle cx="54" cy="54" r="4.2" fill="#FFFFFF" />
          <circle cx="54" cy="54" r="1.9" fill="#EA580C" />
        </g>
      );
    }

    // --- LOTE 01: CALCULADORA (ic_calculadora.png) ---
    if (appId === 'calculator') {
      const body = superellipsePath(50, 50, 34, 34, 4.6);
      const eqTile = roundedRectPath(51, 55, 42, 36, 11);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          {/* Corpo principal em grafite-ardósia */}
          <path d={body} fill="#334155" />
          <clipPath id={clipA}>
            <path d={body} />
          </clipPath>
          <rect x="14" y="14" width="72" height="36" fill="#475569" fillOpacity="0.35" clipPath={`url(#${clipA})`} />

          {/* Operador − (superior esquerdo) */}
          <line x1="27" y1="35" x2="41" y2="35" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" />

          {/* Operador × (superior direito) */}
          <g stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round">
            <line x1="60.5" y1="29.5" x2="71.5" y2="40.5" />
            <line x1="71.5" y1="29.5" x2="60.5" y2="40.5" />
          </g>

          {/* Operador + (inferior esquerdo) */}
          <g stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round">
            <line x1="27" y1="65" x2="41" y2="65" />
            <line x1="34" y1="58" x2="34" y2="72" />
          </g>

          {/* Placa "=" sobreposta em vidro fosco translúcido */}
          <path
            d={eqTile}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <clipPath id={clipB}>
            <path d={eqTile} />
          </clipPath>
          {/* Sombra interna sutil onde o corpo passa sob o vidro */}
          <path d={body} fill="#1E293B" fillOpacity="0.18" clipPath={`url(#${clipB})`} />

          {/* Sinal "=" em coral vibrante de alto contraste */}
          <g stroke="#F43F5E" strokeWidth="4.8" strokeLinecap="round">
            <line x1="63" y1="68.5" x2="81" y2="68.5" />
            <line x1="63" y1="77.5" x2="81" y2="77.5" />
          </g>
        </g>
      );
    }

    // --- LOTE 01: GALERIA (ic_galeria.png) ---
    if (appId === 'gallery') {
      const peakBack = roundedTrianglePath(64, 34, 34, 94, 81, 6);
      const peakFront = roundedTrianglePath(40, 26, 12, 68, 81, 6);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          {/* Sol circular puro no topo direito */}
          <circle cx="77" cy="28" r="9.5" fill="#FDE047" />
          <circle cx="77" cy="28" r="6" fill="#FFFFFF" fillOpacity="0.35" />

          {/* Pico traseiro em vidro fosco translúcido */}
          <path
            d={peakBack}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.85"
            strokeOpacity="0.8"
          />

          {/* Pico frontal vibrante em framboesa-magenta */}
          <path d={peakFront} fill="#E11D48" />

          {/* Interseção translúcida criando terceira tonalidade */}
          <clipPath id={clipA}>
            <path d={peakFront} />
          </clipPath>
          <path d={peakBack} fill="#FFFFFF" fillOpacity="0.26" clipPath={`url(#${clipA})`} />

          {/* Base horizontal de acabamento tonal sutil */}
          <rect x="10" y="74" width="88" height="9" fill="#BE123C" fillOpacity="0.22" clipPath={`url(#${clipA})`} />
        </g>
      );
    }

    // --- LOTE 01: MEUS ARQUIVOS (ic_meus_arquivos.png) ---
    if (appId === 'folder') {
      const backFolder =
        'M 14 31 A 9 9 0 0 1 23 22 H 41 C 45 22 47 28 52 28 H 81 A 9 9 0 0 1 90 37 V 73 A 9 9 0 0 1 81 82 H 23 A 9 9 0 0 1 14 73 Z';
      const frontPocket =
        'M 21 43 A 8 8 0 0 1 29 36 H 89 A 7 7 0 0 1 95.8 44.5 L 89.2 75.5 A 8 8 0 0 1 81.4 82 H 21 A 7 7 0 0 1 14.2 73.5 Z';
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          {/* Aba traseira em amarelo-ouro solar */}
          <path d={backFolder} fill="#EAB308" />
          {/* Folha de papel discreta espreitando dentro da pasta */}
          <rect x="24" y="32" width="58" height="22" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
          {/* Bolso frontal inclinado em vidro fosco translúcido */}
          <path
            d={frontPocket}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <clipPath id={clipA}>
            <path d={frontPocket} />
          </clipPath>
          {/* Reflexo quente dourado atravessando a translucidez do vidro */}
          <rect x="14" y="35" width="76" height="47" fill="#FACC15" fillOpacity="0.22" clipPath={`url(#${clipA})`} />
          <line x1="26" y1="36.6" x2="90" y2="36.6" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" clipPath={`url(#${clipA})`} />
        </g>
      );
    }

    // --- LOTE 01: TELEFONE (ic_telefone.png) ---
    if (appId === 'phone') {
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {/* Disco de apoio sutil em vidro fosco atrás do auricular */}
          <circle
            cx="63"
            cy="63"
            r="26"
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.8"
            strokeOpacity="0.7"
          />
          {/* Monofone escultural em ciano-azul vivo */}
          <HandsetGlyph cx={51} cy={51} scale={2.45} color="#0284C7" />
          {/* Interseção fosca translúcida na curva inferior do monofone */}
          <clipPath id={clipA}>
            <g transform="translate(51, 51) scale(2.45)">
              <path d="M -9.2 -11.4 C -7.4 -12.9 -4.8 -12.5 -3.6 -10.4 L -1.8 -7.2 C -0.9 -5.5 -1.3 -3.5 -2.8 -2.3 L -4.1 -1.2 C -2.8 1.5 -0.8 3.6 1.9 4.9 L 3.1 3.6 C 4.4 2.2 6.5 1.8 8.2 2.8 L 11.2 4.7 C 13.2 5.9 13.6 8.6 12.1 10.4 L 10.5 12.2 C 8.4 14.5 4.8 14.9 1.6 13.4 C -4.4 10.6 -10.2 4.8 -13.1 -1.3 C -14.6 -4.5 -14.1 -8.1 -11.7 -10.1 Z" />
            </g>
          </clipPath>
          <circle
            cx="63"
            cy="63"
            r="26"
            fill="#FFFFFF"
            fillOpacity="0.34"
            clipPath={`url(#${clipA})`}
          />
          <circle
            cx="37"
            cy="35"
            r="15"
            fill="#0369A1"
            fillOpacity="0.22"
            clipPath={`url(#${clipA})`}
          />
        </g>
      );
    }

    // --- LOTE 01: GMAIL (ic_gmail.png) ---
    if (appId === 'mail') {
      const envBody = roundedRectPath(14, 25, 80, 58, 12);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          {/* Corpo branco-fosco do envelope */}
          <path
            d={envBody}
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
          <clipPath id={clipA}>
            <path d={envBody} />
          </clipPath>

          {/* Perna esquerda azul oficial Gmail */}
          <rect x="14" y="25" width="18" height="58" fill="#4285F4" clipPath={`url(#${clipA})`} />
          {/* Perna direita verde oficial Gmail */}
          <rect x="76" y="25" width="18" height="58" fill="#34A853" clipPath={`url(#${clipA})`} />
          {/* Canto superior esquerdo vermelho / transição suave */}
          <polygon points="14,25 32,25 32,46 14,32" fill="#C5221F" clipPath={`url(#${clipA})`} />
          {/* Canto superior direito âmbar oficial */}
          <polygon points="94,25 76,25 76,46 94,32" fill="#FBBC04" clipPath={`url(#${clipA})`} />

          {/* Fita diagonal em "M" vermelho vivo (símbolo icônico Gmail) */}
          <path
            d="M 14 33 L 54 63 L 94 33 V 49 L 54 79 L 14 49 Z"
            fill="#EA4335"
            clipPath={`url(#${clipA})`}
          />
          {/* Plano triangular superior direito em âmbar translúcido */}
          <polygon
            points="54,63 94,33 94,49 54,79"
            fill="#FBBC04"
            fillOpacity="0.34"
            clipPath={`url(#${clipA})`}
          />
          {/* Aba superior translúcida de vidro fosco fechando o envelope */}
          <polygon
            points="14,25 94,25 54,55"
            fill="#FFFFFF"
            fillOpacity="0.56"
            clipPath={`url(#${clipA})`}
          />
          <line
            x1="16"
            y1="26.5"
            x2="54"
            y2="55"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.7"
            clipPath={`url(#${clipA})`}
          />
          <line
            x1="92"
            y1="26.5"
            x2="54"
            y2="55"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.7"
            clipPath={`url(#${clipA})`}
          />
        </g>
      );
    }

    // --- LOTE 02: INSTAGRAM (ic_instagram.png) ---
    if (appId === 'instagram') {
      const body = superellipsePath(54, 54, 39, 39, 4.6);
      const igGrad = `${uid}-ig`;
      return (
        <g>
          <defs>
            <linearGradient id={igGrad} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="48%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d={body} fill={`url(#${igGrad})`} />
          <clipPath id={clipA}>
            <path d={body} />
          </clipPath>
          <circle
            cx="28"
            cy="26"
            r="48"
            fill={`url(#${frostedGrad})`}
            clipPath={`url(#${clipA})`}
          />
          <rect
            x="28"
            y="28"
            width="52"
            height="52"
            rx="15"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.2"
          />
          <circle
            cx="54"
            cy="54"
            r="12.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5.2"
          />
          <circle cx="68.5" cy="39.5" r="3.4" fill="#FFFFFF" />
        </g>
      );
    }

    // --- LOTE 02: TELEGRAM (ic_telegram.png) ---
    if (appId === 'telegram') {
      const tgGrad = `${uid}-tg`;
      return (
        <g>
          <defs>
            <linearGradient id={tgGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <circle cx="54" cy="54" r="41" fill={`url(#${tgGrad})`} />
          <clipPath id={clipA}>
            <circle cx="54" cy="54" r="41" />
          </clipPath>
          <circle
            cx="71"
            cy="37"
            r="35"
            fill={`url(#${frostedGrad})`}
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.55"
            clipPath={`url(#${clipA})`}
          />
          <polygon points="75,34 26,53 43,59" fill="#FFFFFF" />
          <polygon points="75,34 43,59 48,74" fill="#CBD5E1" />
          <polygon points="75,34 48,74 56,65" fill="#94A3B8" />
          <polygon points="75,34 50,62 67,74" fill="#FFFFFF" />
        </g>
      );
    }

    // --- LOTE 02: YOUTUBE (ic_youtube.png) ---
    if (appId === 'youtube') {
      const ytGrad = `${uid}-yt`;
      const body = roundedRectPath(12, 24, 84, 60, 19);
      const playTri =
        'M 44.5 41.2 C 44.5 38.4 47.6 36.7 50.0 38.1 L 70.4 50.9 C 72.7 52.3 72.7 55.7 70.4 57.1 L 50.0 69.9 C 47.6 71.3 44.5 69.6 44.5 66.8 Z';
      return (
        <g>
          <defs>
            <linearGradient id={ytGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF1A1A" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path d={body} fill={`url(#${ytGrad})`} />
          <clipPath id={clipA}>
            <path d={body} />
          </clipPath>
          <rect
            x="54"
            y="24"
            width="42"
            height="60"
            fill={`url(#${frostedGrad})`}
            clipPath={`url(#${clipA})`}
          />
          <line
            x1="54"
            y1="24"
            x2="54"
            y2="84"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.38"
            clipPath={`url(#${clipA})`}
          />
          <path d={playTri} fill="#FFFFFF" />
        </g>
      );
    }

    // --- LOTE 02: CHROME (ic_chrome.png) ---
    if (appId === 'chrome') {
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <clipPath id={clipA}>
            <circle cx="54" cy="54" r="41" />
          </clipPath>
          <circle cx="54" cy="54" r="41" fill="#34A853" />
          <polygon
            points="13,18 99,18 99,35 54,35 37.5,63.5 13,29"
            fill="#EA4335"
            clipPath={`url(#${clipA})`}
          />
          <polygon
            points="54,35 99,35 99,99 48,99 70.5,63.5"
            fill="#FBBC04"
            clipPath={`url(#${clipA})`}
          />
          <ellipse
            cx="54"
            cy="26"
            rx="44"
            ry="22"
            fill={`url(#${frostedGrad})`}
            clipPath={`url(#${clipA})`}
          />
          <circle cx="54" cy="54" r="19" fill="#FFFFFF" />
          <circle cx="54" cy="54" r="14.2" fill="#2563EB" />
          <circle cx="50" cy="49.5" r="4.5" fill="#93C5FD" fillOpacity="0.42" />
        </g>
      );
    }

    // --- LOTE 02: GOOGLE DRIVE (ic_google_drive.png) ---
    if (appId === 'drive') {
      const triOuter = roundedTrianglePath(54, 16, 12, 96, 80, 7.5);
      return (
        <g>
          <defs>
            <linearGradient id={frostedGrad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <clipPath id={clipA}>
            <path d={triOuter} />
          </clipPath>
          <polygon points="54,14 10,82 32,82 65,33" fill="#34A853" clipPath={`url(#${clipA})`} />
          <polygon points="54,14 98,82 76,82 43,33" fill="#FBBC04" clipPath={`url(#${clipA})`} />
          <polygon points="10,82 98,82 86,62 22,62" fill="#2563EB" clipPath={`url(#${clipA})`} />
          <polygon points="73,62 98,62 98,82 79,82" fill="#EA4335" clipPath={`url(#${clipA})`} />
          <polygon points="54,14 66,34 42,34" fill="#16A34A" clipPath={`url(#${clipA})`} />
          <polygon
            points="54,40 39,63 69,63"
            fill="#F8FAFC"
            fillOpacity="0.95"
            stroke="#FFFFFF"
            strokeWidth="0.9"
          />
          <polygon
            points="54,14 98,82 54,62"
            fill={`url(#${frostedGrad})`}
            clipPath={`url(#${clipA})`}
          />
        </g>
      );
    }

    // --- LOTE 02: PLAY STORE (ic_play_store.png) ---
    const playRight =
      'M 25 22.5 C 25 17.5 30.4 14.4 34.8 16.9 L 86.2 47.4 C 90.6 50 90.6 56.2 86.2 58.8 L 34.8 89.3 C 30.4 91.8 25 88.7 25 83.7 Z';
    return (
      <g>
        <defs>
          <linearGradient id={frostedGrad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path d={playRight} fill="#0284C7" />
        <clipPath id={clipA}>
          <path d={playRight} />
        </clipPath>
        <polygon points="22,12 96,12 64,53 22,12" fill="#22C55E" clipPath={`url(#${clipA})`} />
        <polygon points="22,94 96,94 64,53 22,94" fill="#EA4335" clipPath={`url(#${clipA})`} />
        <polygon points="64,53 96,26 96,80" fill="#FBBC04" clipPath={`url(#${clipA})`} />
        <polygon
          points="56,14 96,53 56,92 48,84 80,53 48,22"
          fill={`url(#${frostedGrad})`}
          clipPath={`url(#${clipA})`}
        />
      </g>
    );
  }

  // =========================================================================
  // PRANCHA 02 — DOBRA EXPRESSIVA (Arquivo de conceito)
  // =========================================================================
  if (boardId === 'dobra') {
    if (appId === 'camera') {
      const body = roundedRectPath(14, 24, 80, 62, 18);
      return (
        <g>
          <clipPath id={clipA}>
            <path d={body} />
          </clipPath>
          <rect x="27" y="16" width="16" height="12" rx="4" fill="#F43F5E" />
          <path d={body} fill="#E5E7EB" />
          <rect x="14" y="24" width="40" height="62" fill="#F3F4F6" clipPath={`url(#${clipA})`} />
          <rect x="14" y="24" width="80" height="20" fill="#1F2937" clipPath={`url(#${clipA})`} />
          <rect x="24" y="24" width="6" height="20" fill="#F43F5E" clipPath={`url(#${clipA})`} />
          <rect x="30" y="24" width="6" height="20" fill="#F59E0B" clipPath={`url(#${clipA})`} />
          <rect x="36" y="24" width="6" height="20" fill="#10B981" clipPath={`url(#${clipA})`} />
          <circle cx="80" cy="34" r="4" fill="#FFFFFF" />
          <circle cx="54" cy="59" r="22" fill="#FFFFFF" />
          <circle cx="54" cy="59" r="17.5" fill="#1F2937" />
          <circle cx="54" cy="59" r="11.2" fill="#2563EB" />
          <circle cx="54" cy="59" r="5.4" fill="#0F172A" />
          <circle cx="49" cy="54" r="2.4" fill="#FFFFFF" />
        </g>
      );
    }

    if (appId === 'music') {
      return (
        <g>
          <clipPath id={clipA}>
            <circle cx="54" cy="54" r="42" />
          </clipPath>
          <circle cx="54" cy="54" r="42" fill="#16A34A" />
          <polygon points="10,10 98,10 10,98" fill="#22C55E" clipPath={`url(#${clipA})`} />
          <line x1="22" y1="86" x2="86" y2="22" stroke="#15803D" strokeWidth="1" strokeOpacity="0.22" clipPath={`url(#${clipA})`} />
          <AcousticWaves cx={54} cy={52.5} color="#FFFFFF" scale={1.15} strokeScale={0.96} rotateDeg={-8} />
        </g>
      );
    }

    if (appId === 'messages') {
      const bubble = chatBubblePath(55, 51, 37, 14);
      return (
        <g>
          <clipPath id={clipA}>
            <path d={bubble} />
          </clipPath>
          <path d={bubble} fill="#16A34A" />
          <rect x="10" y="10" width="45" height="90" fill="#22C55E" clipPath={`url(#${clipA})`} />
          <HandsetGlyph cx={55} cy={51.5} scale={1.55} color="#FFFFFF" />
        </g>
      );
    }

    if (appId === 'maps') {
      const pin = mapPinPath(54, 41, 22, 77);
      return (
        <g>
          <path d="M 16 62 L 42 54 L 54 60 L 54 88 L 42 82 L 16 90 Z" fill="#10B981" />
          <path d="M 54 60 L 66 54 L 92 62 L 92 90 L 66 82 L 54 88 Z" fill="#2563EB" />
          <path d="M 16 74 L 42 66 L 54 72 L 66 66 L 92 74 L 92 80 L 66 72 L 54 78 L 42 72 L 16 80 Z" fill="#FBBF24" />
          <clipPath id={clipA}>
            <path d={pin} />
          </clipPath>
          <path d={pin} fill="#DC2626" />
          <rect x="30" y="16" width="24" height="64" fill="#EF4444" clipPath={`url(#${clipA})`} />
          <circle cx="54" cy="41" r="9.2" fill="#FFFFFF" />
        </g>
      );
    }

    if (appId === 'weather') {
      const cloud = crispCloudPath(16, 77, 68, 42);
      return (
        <g>
          <clipPath id={clipB}>
            <circle cx="65" cy="39" r="20.5" />
          </clipPath>
          <circle cx="65" cy="39" r="20.5" fill="#FACC15" />
          <polygon points="40,65 92,13 92,65" fill="#F59E0B" clipPath={`url(#${clipB})`} />
          <clipPath id={clipA}>
            <path d={cloud} />
          </clipPath>
          <path d={cloud} fill="#FFFFFF" />
          <rect x="14" y="67" width="76" height="12" fill="#BAE6FD" clipPath={`url(#${clipA})`} />
        </g>
      );
    }

    const sheet = roundedRectPath(18, 22, 72, 68, 16);
    return (
      <g>
        <clipPath id={clipA}>
          <path d={sheet} />
        </clipPath>
        <path d={sheet} fill="#FFFFFF" />
        <rect x="18" y="22" width="72" height="22" fill="#DC2626" clipPath={`url(#${clipA})`} />
        <rect x="18" y="22" width="36" height="22" fill="#EF4444" clipPath={`url(#${clipA})`} />
        <polygon points="70,90 90,70 90,90" fill="#FEE2E2" clipPath={`url(#${clipA})`} />
        <polygon points="70,90 70,70 90,70" fill="#FCA5A5" clipPath={`url(#${clipA})`} />
        <rect x="35" y="13" width="8.5" height="18" rx="4.25" fill="#18181B" />
        <rect x="64.5" y="13" width="8.5" height="18" rx="4.25" fill="#18181B" />
        <CalendarNumeral cx={49.5} cy={66.5} scale={1.18} color="#18181B" />
      </g>
    );
  }

  // =========================================================================
  // PRANCHA 03 — POLIEDRO TONAL (Arquivo de conceito)
  // =========================================================================
  const octOuter = roundedPolygonPath(54, 54, 46, 8, 10.5, 22.5);
  const octInner = roundedPolygonPath(54, 54, 37.5, 8, 8.5, 22.5);

  if (appId === 'camera') {
    return (
      <g>
        <clipPath id={clipA}>
          <path d={octOuter} />
        </clipPath>
        <path d={octOuter} fill="#1E293B" />
        <polygon points="0,0 108,0 0,108" fill="#334155" clipPath={`url(#${clipA})`} />
        <path d={octInner} fill="#0F172A" />
        <circle cx="72" cy="36" r="3.4" fill="#F43F5E" />
        <circle cx="54" cy="54" r="21" fill="#E2E8F0" />
        <circle cx="54" cy="54" r="16.5" fill="#1E293B" />
        <circle cx="54" cy="54" r="11.2" fill="#3B82F6" />
        <circle cx="54" cy="54" r="5.5" fill="#0F172A" />
        <circle cx="49.5" cy="49.5" r="2.2" fill="#FFFFFF" />
      </g>
    );
  }

  if (appId === 'music') {
    return (
      <g>
        <clipPath id={clipA}>
          <path d={octOuter} />
        </clipPath>
        <path d={octOuter} fill="#14532D" />
        <polygon points="0,0 108,0 0,108" fill="#166534" clipPath={`url(#${clipA})`} />
        <circle cx="54" cy="54" r="30.5" fill="#1DB954" />
        <AcousticWaves cx={54} cy={53} color="#FFFFFF" scale={0.92} strokeScale={1} rotateDeg={-8} />
      </g>
    );
  }

  if (appId === 'messages') {
    return (
      <g>
        <clipPath id={clipA}>
          <path d={octOuter} />
        </clipPath>
        <path d={octOuter} fill="#16A34A" />
        <polygon points="0,0 108,0 0,108" fill="#22C55E" clipPath={`url(#${clipA})`} />
        <path d={chatBubblePath(54.5, 53, 24.5, 9)} fill="#FFFFFF" />
        <HandsetGlyph cx={54.5} cy={53.2} scale={1.06} color="#15803D" />
      </g>
    );
  }

  if (appId === 'maps') {
    const pin = mapPinPath(54, 45, 19.5, 76);
    return (
      <g>
        <clipPath id={clipA}>
          <path d={octOuter} />
        </clipPath>
        <path d={octOuter} fill="#E2E8F0" />
        <polygon points="0,0 108,0 0,108" fill="#F8FAFC" clipPath={`url(#${clipA})`} />
        <clipPath id={clipB}>
          <path d={octInner} />
        </clipPath>
        <path d={octInner} fill="#EEF2F6" />
        <line x1="16" y1="64" x2="92" y2="38" stroke="#FFFFFF" strokeWidth="7" clipPath={`url(#${clipB})`} />
        <line x1="40" y1="16" x2="68" y2="92" stroke="#DBEAFE" strokeWidth="7" clipPath={`url(#${clipB})`} />
        <clipPath id={`${uid}-pin`}>
          <path d={pin} />
        </clipPath>
        <path d={pin} fill="#2563EB" />
        <rect x="30" y="20" width="24" height="25" fill="#EF4444" clipPath={`url(#${uid}-pin)`} />
        <rect x="30" y="45" width="24" height="36" fill="#F59E0B" clipPath={`url(#${uid}-pin)`} />
        <rect x="54" y="45" width="26" height="36" fill="#10B981" clipPath={`url(#${uid}-pin)`} />
        <circle cx="54" cy="45" r="8" fill="#FFFFFF" />
      </g>
    );
  }

  if (appId === 'weather') {
    const cloud = crispCloudPath(27, 70, 50, 31);
    return (
      <g>
        <clipPath id={clipA}>
          <path d={octOuter} />
        </clipPath>
        <path d={octOuter} fill="#1D4ED8" />
        <polygon points="0,0 108,0 0,108" fill="#0EA5E9" clipPath={`url(#${clipA})`} />
        <circle cx="62" cy="43" r="15.5" fill="#FACC15" />
        <clipPath id={clipB}>
          <path d={cloud} />
        </clipPath>
        <path d={cloud} fill="#FFFFFF" />
        <rect x="25" y="63" width="54" height="9" fill="#DBEAFE" clipPath={`url(#${clipB})`} />
      </g>
    );
  }

  return (
    <g>
      <clipPath id={clipA}>
        <path d={octOuter} />
      </clipPath>
      <path d={octOuter} fill="#991B1B" />
      <polygon points="0,0 108,0 0,108" fill="#DC2626" clipPath={`url(#${clipA})`} />
      <path d={roundedRectPath(28, 30, 52, 50, 12)} fill="#FFFFFF" />
      <clipPath id={clipB}>
        <path d={roundedRectPath(28, 30, 52, 50, 12)} />
      </clipPath>
      <rect x="28" y="30" width="52" height="14" fill="#FEE2E2" clipPath={`url(#${clipB})`} />
      <rect x="40" y="23" width="6.5" height="13" rx="3.25" fill="#18181B" />
      <rect x="61.5" y="23" width="6.5" height="13" rx="3.25" fill="#18181B" />
      <CalendarNumeral cx={52} cy={61.5} scale={0.95} color="#18181B" />
    </g>
  );
}

export const IconArtwork: React.FC<IconArtworkProps> = ({
  boardId,
  appId,
  size = 88,
  showGrid = false,
  className = '',
}) => {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const uid = `tr-${boardId}-${appId}-${reactId}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 108 108"
      width={size}
      height={size}
      role="img"
      aria-label={`Ícone ${appId} — ${boardId}`}
      className={`icon-art select-none shrink-0 ${className}`}
    >
      {renderArtworkBody(boardId, appId, uid)}
      {showGrid && <OpticalGridOverlay boardId={boardId} />}
    </svg>
  );
};

/**
 * Serializa o elemento SVG real em arquivo vetorial standalone (1024 × 1024 px).
 */
export function serializeSvgElement(
  svgEl: SVGSVGElement | null,
  title: string,
  edge = 1024
): string {
  if (!svgEl) return '';
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('viewBox', '0 0 108 108');
  clone.setAttribute('width', String(edge));
  clone.setAttribute('height', String(edge));
  clone.setAttribute('aria-label', title);
  clone.removeAttribute('class');
  return `<?xml version="1.0" encoding="UTF-8"?>\n${clone.outerHTML}`;
}

/**
 * Rasteriza o SVG exato em Blob PNG (padrão 1024 × 1024 px com transparência alpha),
 * pronto para empacotamento em res/drawable-nodpi/ ou download direto.
 */
export function svgElementToPngBlob(
  svgEl: SVGSVGElement | null,
  title: string,
  edge = 1024
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const markup = serializeSvgElement(svgEl, title, edge);
    if (!markup) {
      reject(new Error('SVG vazio'));
      return;
    }
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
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
      reject(new Error('Erro ao carregar SVG no canvas'));
    };
    img.src = url;
  });
}

/**
 * Rasteriza o SVG exato em PNG 1024 × 1024 px com canal alpha transparente,
 * atendendo diretamente ao contrato da base Android / GO Launcher.
 */
export async function downloadSvgAsPng1024(
  svgEl: SVGSVGElement | null,
  filename: string,
  title: string
): Promise<void> {
  const pngBlob = await svgElementToPngBlob(svgEl, title, 1024);
  const pngUrl = URL.createObjectURL(pngBlob);
  const link = document.createElement('a');
  link.href = pngUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(pngUrl);
}
