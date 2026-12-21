import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Grid3X3, ImageDown, X } from 'lucide-react';
import {
  BoardId,
  BoardIconSpec,
  IconNote,
  getAppById,
  getBoardById,
} from '../data/iconCatalog';
import {
  IconArtwork,
  downloadSvgAsPng1024,
  serializeSvgElement,
} from './IconArtwork';

export type StageSurface = 'light' | 'fog' | 'dark';

interface IconInspectorModalProps {
  spec: BoardIconSpec | null;
  note: IconNote;
  onUpdateNote: (
    boardId: BoardId,
    appId: BoardIconSpec['appId'],
    next: IconNote
  ) => void;
  onClose: () => void;
  initialSurface: StageSurface;
  initialGrid: boolean;
}

const SURFACE_CLASSES: Record<StageSurface, string> = {
  light: 'bg-[#FFFFFF] studio-grid-light text-[#141517]',
  fog: 'bg-[#E7EAEE] studio-grid-light text-[#141517]',
  dark: 'bg-[#12151B] studio-grid-dark text-[#F5F7FA]',
};

const STRIP_SURFACE_CLASSES: Record<StageSurface, string> = {
  light: 'bg-[#FFFFFF] border-[#141517]/8 text-[#575B61]',
  fog: 'bg-[#E7EAEE] border-[#141517]/10 text-[#3F434A]',
  dark: 'bg-[#12151B] border-white/10 text-[#B4BAC4]',
};

export const IconInspectorModal: React.FC<IconInspectorModalProps> = ({
  spec,
  note,
  onUpdateNote,
  onClose,
  initialSurface,
  initialGrid,
}) => {
  const [surface, setSurface] = useState<StageSurface>(initialSurface);
  const [showGrid, setShowGrid] = useState<boolean>(initialGrid);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [pngState, setPngState] = useState<'idle' | 'saving' | 'done' | 'error'>(
    'idle'
  );
  const previewWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSurface(initialSurface);
  }, [initialSurface, spec]);

  useEffect(() => {
    setShowGrid(initialGrid);
  }, [initialGrid, spec]);

  useEffect(() => {
    setPngState('idle');
  }, [spec]);

  useEffect(() => {
    if (!spec) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [spec, onClose]);

  if (!spec) return null;

  const board = getBoardById(spec.boardId);
  const app = getAppById(spec.appId);

  const getSvgElement = () => previewWrapRef.current?.querySelector('svg') ?? null;

  const getCleanSvgMarkup = () => {
    const svgEl = getSvgElement();
    if (!svgEl) return '';
    return serializeSvgElement(svgEl, `${app.name} — ${board.name}`, 1024);
  };

  const handleCopySvg = async () => {
    const markup = getCleanSvgMarkup();
    if (!markup) return;
    try {
      await navigator.clipboard.writeText(markup);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 1800);
    } catch {
      // Silencioso caso clipboard seja bloqueado
    }
  };

  const handleDownloadSvg = () => {
    const markup = getCleanSvgMarkup();
    if (!markup) return;
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${app.resourceName}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async () => {
    const svgEl = getSvgElement();
    if (!svgEl || pngState === 'saving') return;
    setPngState('saving');
    try {
      await downloadSvgAsPng1024(
        svgEl,
        app.pngFilename,
        `${app.name} — ${board.name}`
      );
      setPngState('done');
      setTimeout(() => setPngState('idle'), 2000);
    } catch {
      setPngState('error');
      setTimeout(() => setPngState('idle'), 2500);
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      // Ignora erro de permissão
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspeção do ícone ${app.name}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#F8F8F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top modal header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#141517]/8 px-6 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold tracking-tight text-[#141517]">
              {app.name}
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#575B61]">
              <span>
                {board.name} ·{' '}
                {app.batch === 'lote-02'
                  ? 'Lote 02'
                  : app.batch === 'lote-01'
                    ? 'Lote 01'
                    : 'Lote 00'}
              </span>
              <span aria-hidden="true">/</span>
              <span className="font-mono">{app.pngFilename}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">
                {app.componentCount}{' '}
                {app.componentCount === 1 ? 'componente' : 'componentes'}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar inspeção"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#3F434A] transition-colors hover:bg-[#141517]/6 hover:text-[#141517] focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          {/* Left stage */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div
              className={`relative flex min-h-[296px] flex-col items-center justify-center rounded-xl border border-[#141517]/8 p-8 transition-colors duration-200 ${SURFACE_CLASSES[surface]}`}
            >
              <div ref={previewWrapRef} className="flex items-center justify-center">
                <IconArtwork
                  boardId={spec.boardId}
                  appId={spec.appId}
                  size={208}
                  showGrid={showGrid}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-[#141517]/6 p-1">
                  {(['light', 'fog', 'dark'] as StageSurface[]).map((mode) => {
                    const labels: Record<StageSurface, string> = {
                      light: 'Claro',
                      fog: 'Névoa',
                      dark: 'Escuro',
                    };
                    const active = surface === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSurface(mode)}
                        className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-white text-[#141517] shadow-xs'
                            : surface === 'dark'
                              ? 'text-[#D0D5DD] hover:text-white'
                              : 'text-[#575B61] hover:text-[#141517]'
                        }`}
                      >
                        {labels[mode]}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowGrid((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    showGrid
                      ? 'bg-[#1D4ED8] text-white'
                      : surface === 'dark'
                        ? 'bg-white/10 text-[#F5F7FA] hover:bg-white/15'
                        : 'bg-[#141517]/6 text-[#3F434A] hover:bg-[#141517]/10'
                  }`}
                >
                  <Grid3X3 className="h-3.5 w-3.5" />
                  Malha óptica
                </button>
              </div>
            </div>

            {/* Real-scale legibility strip */}
            <div
              className={`rounded-xl border px-5 py-4 ${STRIP_SURFACE_CLASSES[surface]}`}
            >
              <p className="mb-3 text-xs font-medium">
                Legibilidade em tamanhos reais
              </p>
              <div className="flex flex-wrap items-end justify-between gap-4">
                {[96, 64, 48, 32, 24].map((sz) => (
                  <div key={sz} className="flex flex-col items-center gap-2">
                    <IconArtwork
                      boardId={spec.boardId}
                      appId={spec.appId}
                      size={sz}
                    />
                    <span className="font-mono text-[11px] tabular-nums opacity-80">
                      {sz} px
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Android mapping metadata */}
            <div className="border-t border-[#141517]/8 pt-3 text-xs text-[#575B61]">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-[#141517]">Pacote:</span>
                <span className="font-mono text-[#3F434A]">{app.packageName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#141517]">Destino:</span>
                <span className="font-mono text-[#3F434A]">
                  res/drawable-nodpi/{app.pngFilename}
                </span>
              </p>
            </div>
          </div>

          {/* Right specs & review */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <h3 className="text-sm font-semibold text-[#141517]">
                Conceito visual
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#45494F]">
                {spec.rationale}
              </p>
            </div>

            <div className="border-t border-[#141517]/8 pt-4">
              <h3 className="text-sm font-semibold text-[#141517]">
                Construção geométrica
              </h3>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[#45494F] tabular-nums">
                {spec.geometry}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#575B61]">
                {spec.contrastNote}
              </p>
            </div>

            <div className="border-t border-[#141517]/8 pt-4">
              <h3 className="mb-2.5 text-sm font-semibold text-[#141517]">
                Paleta cromática
              </h3>
              <div className="grid grid-cols-1 gap-1.5">
                {spec.palette.map((swatch) => (
                  <button
                    key={`${swatch.name}-${swatch.hex}`}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#141517]/5"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 rounded-sm border border-[#141517]/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-xs font-medium text-[#1F2328]">
                        {swatch.name}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[#575B61] tabular-nums">
                      {copiedHex === swatch.hex ? 'Copiado' : swatch.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Individual approval note */}
            <div className="border-t border-[#141517]/8 pt-4">
              <h3 className="mb-2 text-sm font-semibold text-[#141517]">
                Avaliação da peça
              </h3>
              <div className="flex items-center gap-1 rounded-lg bg-[#141517]/6 p-1">
                {(
                  [
                    { key: 'pending', label: 'Sem marcação' },
                    { key: 'approved', label: 'Aprovado' },
                    { key: 'adjust', label: 'Ajustar' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      onUpdateNote(spec.boardId, spec.appId, {
                        ...note,
                        status: item.key,
                      })
                    }
                    className={`flex-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      note.status === item.key
                        ? item.key === 'approved'
                          ? 'bg-[#15803D] text-white'
                          : item.key === 'adjust'
                            ? 'bg-[#B45309] text-white'
                            : 'bg-white text-[#141517] shadow-xs'
                        : 'text-[#575B61] hover:text-[#141517]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <textarea
                rows={2}
                value={note.comment}
                onChange={(e) =>
                  onUpdateNote(spec.boardId, spec.appId, {
                    ...note,
                    comment: e.target.value,
                  })
                }
                placeholder="Ex.: ajustar a curva do monofone ou aumentar um pouco a área fosca..."
                className="mt-2.5 w-full resize-none rounded-lg border border-[#141517]/12 bg-white px-3 py-2 text-xs leading-relaxed text-[#141517] placeholder:text-[#7A7F87] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            {/* Export actions */}
            <div className="mt-auto space-y-2 pt-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={pngState === 'saving'}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
              >
                {pngState === 'done' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    PNG salvo ({app.pngFilename})
                  </>
                ) : pngState === 'error' ? (
                  <>Não foi possível gerar o PNG — tente novamente</>
                ) : (
                  <>
                    <ImageDown className="h-3.5 w-3.5" />
                    {pngState === 'saving'
                      ? 'Exportando PNG 1024 px...'
                      : 'Baixar PNG 1024 px (alpha)'}
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#141517] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#272A30]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Baixar SVG
                </button>
                <button
                  type="button"
                  onClick={handleCopySvg}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#141517]/15 bg-white px-4 py-2.5 text-xs font-medium text-[#141517] transition-colors hover:bg-[#141517]/4"
                >
                  {copiedSvg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" />
                      SVG copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar código SVG
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
