import { useState } from 'react';
import { Download, Grid3X3, X } from 'lucide-react';
import {
  BATCH3_REVIEW_SPECS,
  BATCH4_REVIEW_SPECS,
  BATCH5_REVIEW_SPECS,
  BATCH6_REVIEW_SPECS,
  BATCH7_REVIEW_SPECS,
  BATCH8_REVIEW_SPECS,
  BATCH9_REVIEW_SPECS,
  CRAFTED_FOSCO_ICONS,
  CraftedIconSpec,
} from '../utils/craftedFoscoIcons';
import {
  buildProceduralFoscoSvg,
  svgStringToPngBlob,
} from '../utils/proceduralFoscoIcon';

type CompareMode = 'after' | 'side' | 'before';
type BoardSurface = 'dark' | 'light' | 'fog';

const SURFACE_BG: Record<BoardSurface, string> = {
  dark: 'bg-[#15181F] border-white/10 text-[#F4F6F9]',
  light: 'bg-white border-[#141517]/10 text-[#141517]',
  fog: 'bg-[#E7EAEE] border-[#141517]/12 text-[#141517]',
};

const SURFACE_MUTED: Record<BoardSurface, string> = {
  dark: 'text-[#9DA5B4]',
  light: 'text-[#575B61]',
  fog: 'text-[#4B5058]',
};

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function OpticalGridSvgOverlay() {
  return (
    <svg
      viewBox="0 0 108 108"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="106"
        height="106"
        fill="none"
        stroke="#3B82F6"
        strokeWidth="0.6"
        strokeOpacity="0.45"
        strokeDasharray="2 2"
      />
      <line x1="54" y1="0" x2="54" y2="108" stroke="#3B82F6" strokeWidth="0.55" strokeOpacity="0.55" />
      <line x1="0" y1="54" x2="108" y2="54" stroke="#3B82F6" strokeWidth="0.55" strokeOpacity="0.55" />
      <circle cx="54" cy="54" r="41" fill="none" stroke="#3B82F6" strokeWidth="0.55" strokeOpacity="0.5" />
      <rect
        x="14"
        y="14"
        width="80"
        height="80"
        rx="18"
        fill="none"
        stroke="#EF4444"
        strokeWidth="0.5"
        strokeOpacity="0.45"
        strokeDasharray="2 2"
      />
      <circle cx="54" cy="54" r="1.4" fill="#3B82F6" />
    </svg>
  );
}

export function BatchReviewSection() {
  const [activeBatch, setActiveBatch] = useState<'lote-09' | 'lote-08' | 'lote-07' | 'lote-06' | 'lote-05' | 'lote-04' | 'lote-03'>('lote-09');
  const [compareMode, setCompareMode] = useState<CompareMode>('side');
  const [surface, setSurface] = useState<BoardSurface>('dark');
  const [showGrid, setShowGrid] = useState(false);
  const [selected, setSelected] = useState<CraftedIconSpec | null>(null);
  const [downloading, setDownloading] = useState(false);

  const currentSpecs =
    activeBatch === 'lote-09'
      ? BATCH9_REVIEW_SPECS
      : activeBatch === 'lote-08'
        ? BATCH8_REVIEW_SPECS
        : activeBatch === 'lote-07'
          ? BATCH7_REVIEW_SPECS
          : activeBatch === 'lote-06'
            ? BATCH6_REVIEW_SPECS
            : activeBatch === 'lote-05'
              ? BATCH5_REVIEW_SPECS
              : activeBatch === 'lote-04'
                ? BATCH4_REVIEW_SPECS
                : BATCH3_REVIEW_SPECS;
  const activeLabel =
    activeBatch === 'lote-09'
      ? 'Lote 09'
      : activeBatch === 'lote-08'
        ? 'Lote 08'
        : activeBatch === 'lote-07'
          ? 'Lote 07'
          : activeBatch === 'lote-06'
            ? 'Lote 06'
            : activeBatch === 'lote-05'
              ? 'Lote 05'
              : activeBatch === 'lote-04'
                ? 'Lote 04'
                : 'Lote 03';

  const handleDownloadPng = async (spec: CraftedIconSpec) => {
    const renderer = CRAFTED_FOSCO_ICONS[spec.resourceName];
    if (!renderer) return;
    setDownloading(true);
    try {
      const svg = renderer(1024);
      const blob = await svgStringToPngBlob(svg, 1024);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = spec.pngFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="revisao-lote-03"
      className="mx-auto max-w-6xl px-6 pb-16 pt-4 lg:px-10"
    >
      <div className="flex flex-col justify-between gap-6 border-t border-[#141517]/10 pt-12 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8]">
            Modo curado ativo · {activeLabel} (84 redesenhados · 102 ícones artesanais no APK)
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
            {activeBatch === 'lote-09'
              ? '12 novos ícones redesenhados (Lote 09 · meta 100+ atingida)'
              : activeBatch === 'lote-08'
                ? '12 ícones redesenhados (Lote 08)'
                : activeBatch === 'lote-07'
                  ? '12 ícones redesenhados (Lote 07)'
                  : activeBatch === 'lote-06'
                    ? '12 ícones redesenhados (Lote 06)'
                    : activeBatch === 'lote-05'
                      ? '12 ícones redesenhados (Lote 05)'
                      : activeBatch === 'lote-04'
                        ? '12 ícones (Lote 04 · Tumblr revisado)'
                        : '12 ícones redesenhados (Lote 03)'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A4E55]">
            {activeBatch === 'lote-09'
              ? 'Samsung Mensagens, Gravador de Voz, Music, Video Player, Assistência do Aparelho, Minha Claro, ColorNote, Material Files, Cx Explorador, ES File Explorer, Kiwi Browser e Sticker.ly — todos os placeholders genéricos foram removidos do APK.'
              : activeBatch === 'lote-08'
                ? 'Brave, Qwen, Localizador, Senhas, RAR, Nova Launcher, Samsung Internet, Bixby, Gaming Hub, Galaxy Store, Configurações e Contatos — todos pesquisados e desenhados em SVG vetorial exato.'
                : activeBatch === 'lote-07'
                  ? 'Google, DeepSeek, Crunchyroll, Play Games, Authenticator, Carteira do Google, Google Mensagens, Google Tarefas, SmartThings, CAIXA Tem, Opera Mini e Meu SUS Digital — todos pesquisados e desenhados em SVG vetorial exato.'
                  : activeBatch === 'lote-06'
                    ? 'Samsung Notes, Health, Wallet, Members, Pass, Cloud, Find, TikTok Lite, Grindr, Next, e-Título e Chrome Beta — todos pesquisados e desenhados em SVG vetorial exato.'
                    : activeBatch === 'lote-05'
                      ? 'Notas do Keep, Chrooma Keyboard, Meu INSS, Picsart, Mercado Pago, PicPay, BB, Gov.br, 99, Good Lock, MX Player e ZArchiver — todos pesquisados e desenhados em SVG vetorial exato.'
                      : activeBatch === 'lote-04'
                        ? 'Tumblr refeito com camadas tonais e elevação Material Expressive, junto a Fotos, Threads, X, Facebook, ChatGPT, Claude, Meta AI, Grok, Apple Music, VK e VSCO.'
                        : 'Gboard, Snapseed, Dropbox, Bluesky, Gemini, Copilot, Pinterest, Facebook Lite, Zoom, TikTok, Tradutor e Google One — zero letras genéricas e zero falsos positivos.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
            {(
              [
                { id: 'lote-09', label: 'Lote 09 (novo)' },
                { id: 'lote-08', label: 'Lote 08' },
                { id: 'lote-07', label: 'Lote 07' },
                { id: 'lote-06', label: 'Lote 06' },
                { id: 'lote-05', label: 'Lote 05' },
                { id: 'lote-04', label: 'Lote 04' },
                { id: 'lote-03', label: 'Lote 03' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveBatch(opt.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  activeBatch === opt.id
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'text-[#575B61] hover:text-[#141517]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
            {(
              [
                { id: 'side', label: 'Antes / Depois' },
                { id: 'after', label: 'Só novos' },
                { id: 'before', label: 'Só antigos' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCompareMode(opt.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  compareMode === opt.id
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#575B61] hover:text-[#141517]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
            {(
              [
                { id: 'dark', label: 'Escuro' },
                { id: 'light', label: 'Claro' },
                { id: 'fog', label: 'Névoa' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSurface(opt.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  surface === opt.id
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#575B61] hover:text-[#141517]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
              showGrid
                ? 'bg-[#1D4ED8] text-white'
                : 'bg-[#E9EAE6] text-[#3F434A] hover:bg-[#DFE0DB]'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            Malha
          </button>
        </div>
      </div>

      <div
        className={`mt-6 rounded-2xl border p-5 transition-colors duration-200 sm:p-8 ${SURFACE_BG[surface]}`}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {currentSpecs.map((spec) => {
            const afterSvg = CRAFTED_FOSCO_ICONS[spec.resourceName](256);
            const beforeSvg = buildProceduralFoscoSvg(
              spec.name,
              spec.packageName,
              spec.resourceName,
              256
            );

            return (
              <button
                key={spec.resourceName}
                type="button"
                onClick={() => setSelected(spec)}
                className={`group flex flex-col items-center rounded-xl border p-4 text-center transition-colors ${
                  surface === 'dark'
                    ? 'border-white/8 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                    : 'border-[#141517]/8 bg-[#F6F6F3]/60 hover:border-[#1D4ED8]/40 hover:bg-[#F6F6F3]'
                }`}
              >
                {compareMode === 'side' ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex flex-col items-center gap-1.5">
                      <img
                        src={svgToDataUri(beforeSvg)}
                        alt={`${spec.name} anterior`}
                        width={54}
                        height={54}
                        className="h-[54px] w-[54px] opacity-65"
                      />
                      <span className={`text-[10px] ${SURFACE_MUTED[surface]}`}>
                        Antes
                      </span>
                    </div>
                    <span className={`text-xs ${SURFACE_MUTED[surface]}`}>→</span>
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="relative h-[74px] w-[74px]">
                        <img
                          src={svgToDataUri(afterSvg)}
                          alt={`${spec.name} redesenhado`}
                          width={74}
                          height={74}
                          className="h-[74px] w-[74px] transition-transform duration-150 group-hover:scale-105"
                        />
                        {showGrid && <OpticalGridSvgOverlay />}
                      </div>
                      <span className="text-[10px] font-medium text-[#60A5FA]">
                        Novo
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-[96px] w-[96px] items-center justify-center">
                    <img
                      src={svgToDataUri(compareMode === 'after' ? afterSvg : beforeSvg)}
                      alt={spec.name}
                      width={92}
                      height={92}
                      className="h-[92px] w-[92px] transition-transform duration-150 group-hover:scale-105"
                    />
                    {showGrid && compareMode === 'after' && <OpticalGridSvgOverlay />}
                  </div>
                )}

                <span className="mt-3 text-sm font-semibold">{spec.name}</span>
                <span className={`mt-0.5 font-mono text-[10px] ${SURFACE_MUTED[surface]}`}>
                  {spec.pngFilename}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs ${
            surface === 'dark'
              ? 'border-white/10 text-[#9DA5B4]'
              : 'border-[#141517]/8 text-[#575B61]'
          }`}
        >
          <span>Clique em qualquer ícone para ampliar, ver a pesquisa e baixar PNG 1024 px.</span>
          <span>O APK inclui apenas os 102 ícones artesanais — apps fora da lista permanecem originais no celular.</span>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#141517]/10 bg-white p-6 text-[#141517] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  {activeLabel} · Revisão individual
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold">
                  {selected.name}
                </h3>
                <p className="font-mono text-[11px] text-[#575B61]">
                  {selected.packageName} · {selected.pngFilename}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#575B61] hover:bg-[#141517]/6 hover:text-[#141517]"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[#15181F] p-5 text-white">
              <div className="flex flex-col items-center gap-2">
                <img
                  src={svgToDataUri(
                    buildProceduralFoscoSvg(
                      selected.name,
                      selected.packageName,
                      selected.resourceName,
                      256
                    )
                  )}
                  alt={`${selected.name} anterior`}
                  className="h-24 w-24 opacity-80"
                />
                <span className="text-[11px] text-[#9DA5B4]">Anterior (genérico)</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="relative h-24 w-24">
                  <img
                    src={svgToDataUri(CRAFTED_FOSCO_ICONS[selected.resourceName](256))}
                    alt={`${selected.name} redesenhado`}
                    className="h-24 w-24"
                  />
                  {showGrid && <OpticalGridSvgOverlay />}
                </div>
                <span className="text-[11px] font-medium text-[#60A5FA]">
                  Redesenhado (Vidro Fosco)
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-xs leading-relaxed text-[#4A4E55]">
              <p>
                <strong className="text-[#141517]">Problema anterior:</strong>{' '}
                {selected.previousIssue}
              </p>
              <p>
                <strong className="text-[#141517]">Pesquisa de identidade:</strong>{' '}
                {selected.researchSummary}
              </p>
              <p>
                <strong className="text-[#141517]">Geometria:</strong>{' '}
                {selected.geometryNote}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {selected.palette.map((sw) => (
                <div
                  key={sw.hex}
                  className="flex items-center gap-2 rounded-lg border border-[#141517]/10 px-2.5 py-1.5 text-[11px]"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/10"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span className="font-medium text-[#141517]">{sw.name}</span>
                  <span className="font-mono text-[#575B61]">{sw.hex}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleDownloadPng(selected)}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
              >
                <Download className="h-3.5 w-3.5" />
                {downloading ? 'Gerando...' : 'Baixar PNG 1024 px'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
