import { useEffect, useState } from 'react';
import { Check, Grid3X3, MessageSquare } from 'lucide-react';
import {
  APP_SPECS,
  AppIconId,
  BATCH2_APP_IDS,
  BATCH_GROUPS,
  BoardId,
  BoardIconSpec,
  CONCEPT_BOARDS,
  CORE_APP_IDS,
  HANDOFF_BASE_INFO,
  IconNote,
  QUALITY_CRITERIA,
  getAppById,
  getIconSpec,
} from './data/iconCatalog';
import { IconArtwork } from './components/IconArtwork';
import {
  IconInspectorModal,
  StageSurface,
} from './components/IconInspectorModal';
import {
  ApprovalSummaryModal,
  BatchDecision,
} from './components/ApprovalSummaryModal';
import { HomeScreenPreview } from './components/HomeScreenPreview';
import { GoLauncherGuide } from './components/GoLauncherGuide';
import { ApkExportSection } from './components/ApkExportSection';
import { BatchReviewSection } from './components/BatchReviewSection';

type WorkspaceMode = 'batches' | 'archive';
type PreviewSize = 100 | 64 | 48 | 24;

const STORAGE_KEY = 'traco_icon_review_v2';

interface PersistedReview {
  batch1Decision: BatchDecision;
  batch1Note: string;
  iconNotes: Record<string, IconNote>;
}

const DEFAULT_REVIEW: PersistedReview = {
  batch1Decision: 'pending',
  batch1Note: '',
  iconNotes: {},
};

const EMPTY_ICON_NOTE: IconNote = {
  status: 'pending',
  comment: '',
};

const PLATE_SURFACE: Record<StageSurface, string> = {
  light: 'bg-white border-[#141517]/8 text-[#141517]',
  fog: 'bg-[#E7EAEE] border-[#141517]/10 text-[#141517]',
  dark: 'bg-[#15181F] border-white/10 text-[#F4F6F9]',
};

const PLATE_SUBTEXT: Record<StageSurface, string> = {
  light: 'text-[#575B61]',
  fog: 'text-[#4B5058]',
  dark: 'text-[#9DA5B4]',
};

export default function App() {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('batches');
  const [previewSize, setPreviewSize] = useState<PreviewSize>(100);
  const [surface, setSurface] = useState<StageSurface>('dark');
  const [showGrid, setShowGrid] = useState(false);

  const [review, setReview] = useState<PersistedReview>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_REVIEW;
      const parsed = JSON.parse(raw) as Partial<PersistedReview>;
      return {
        batch1Decision: parsed.batch1Decision ?? 'pending',
        batch1Note: parsed.batch1Note ?? '',
        iconNotes: parsed.iconNotes ?? {},
      };
    } catch {
      return DEFAULT_REVIEW;
    }
  });

  const [noteOpen, setNoteOpen] = useState(false);
  const [inspectedSpec, setInspectedSpec] = useState<BoardIconSpec | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(review));
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }, [review]);

  const handleInspect = (boardId: BoardId, appId: AppIconId) => {
    setInspectedSpec(getIconSpec(boardId, appId));
  };

  const handleBatch1Decision = (decision: BatchDecision) => {
    setReview((prev) => ({
      ...prev,
      batch1Decision: prev.batch1Decision === decision ? 'pending' : decision,
    }));
  };

  const handleUpdateIconNote = (
    boardId: BoardId,
    appId: AppIconId,
    next: IconNote
  ) => {
    setReview((prev) => ({
      ...prev,
      iconNotes: {
        ...prev.iconNotes,
        [`${boardId}:${appId}`]: next,
      },
    }));
  };

  const handleResetAll = () => {
    setReview(DEFAULT_REVIEW);
    setNoteOpen(false);
  };

  const getIconNote = (boardId: BoardId, appId: AppIconId): IconNote => {
    return review.iconNotes[`${boardId}:${appId}`] ?? EMPTY_ICON_NOTE;
  };

  const totalMarkedCount = Object.values(review.iconNotes).filter(
    (n) => n.status !== 'pending' || n.comment.trim().length > 0
  ).length;

  const hasSummaryActivity =
    review.batch1Decision !== 'pending' ||
    review.batch1Note.trim().length > 0 ||
    totalMarkedCount > 0;

  const progressPct = Math.round(
    (APP_SPECS.length / HANDOFF_BASE_INFO.totalApps) * 1000
  ) / 10;

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#141517]">
      {/* Strictly compliant 3-zone top bar */}
      <header className="sticky top-0 z-30 border-b border-[#141517]/8 bg-[#F6F6F3]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#topo"
            className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#141517]"
          >
            Traço
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4A4E55] md:flex">
            <a
              href="#gerar-apk"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Gerar APK
            </a>
            <a
              href="#lotes"
              onClick={() => setWorkspaceMode('batches')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Ícones ({APP_SPECS.length})
            </a>
            <a
              href="#go-launcher"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              GO 3.42
            </a>
            <a
              href="#base"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#141517] hover:underline hover:underline-offset-4"
            >
              Base (236)
            </a>
          </nav>

          <a
            href="#gerar-apk"
            className="whitespace-nowrap shrink-0 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            Baixar ZIP / APK
          </a>
        </div>
      </header>

      <main id="topo">
        {/* Hero section */}
        <section className="mx-auto max-w-6xl px-6 pb-12 pt-14 lg:px-10 lg:pb-16 lg:pt-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-[#575B61]">
                Direção aprovada: Prancha 01 — Vidro Fosco · GO Launcher 3.42
              </p>
              <h1
                className="mt-3 font-display text-[clamp(2.2rem,3.9vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-[#141517]"
                style={{ textWrap: 'balance' }}
              >
                Pacote Vidro Fosco pronto para compilar o APK.
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#4A4E55]">
                Incluímos {APP_SPECS.length} ícones artesanais de alta precisão (Lotes 00, 01 e 02) mais um gerador automático Vidro Fosco para <strong>todos os 200+ aplicativos</strong> da sua <span className="font-mono text-sm">Base-236-apps-GO-Launcher.json</span>, gerando o projeto Android completo com PNGs 1024×1024 e workflow do GitHub Actions para baixar o <span className="font-mono text-sm">app-debug.apk</span>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#gerar-apk"
                  className="inline-flex whitespace-nowrap items-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                >
                  Gerar pacote de 200+ ícones (.zip)
                </a>
                <a
                  href="#lotes"
                  className="inline-flex whitespace-nowrap items-center rounded-lg px-4 py-2.5 text-sm font-medium text-[#3F434A] transition-colors hover:bg-[#141517]/5 hover:text-[#141517]"
                >
                  Ver {APP_SPECS.length} ícones artesanais
                </a>
              </div>
            </div>

            {/* Right specimen previewing the 6 new Lote 02 icons */}
            <div className="flex flex-col justify-center rounded-2xl bg-[#15181F] p-7 text-[#F4F6F9] lg:col-span-5 lg:p-8">
              <p className="text-xs font-medium text-[#9DA5B4]">
                Novo · Lote 02 (6 ícones incluídos no APK)
              </p>
              <div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-6">
                {BATCH2_APP_IDS.map((id) => {
                  const app = getAppById(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleInspect('fosco', id)}
                      className="group flex flex-col items-center gap-2 rounded-xl py-1 transition-transform duration-150 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                    >
                      <IconArtwork boardId="fosco" appId={id} size={62} />
                      <span className="truncate text-[11px] font-medium text-[#C8CED8] transition-colors group-hover:text-white">
                        {app.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#9DA5B4]">
                <span className="tabular-nums">{APP_SPECS.length} artesanais + 200+ via JSON</span>
                <span className="font-mono tabular-nums">1024 × 1024 alpha</span>
              </div>
            </div>
          </div>
        </section>

        {/* Prancha de correção prioritária — Lote 03 (12 ícones redesenhados) */}
        <BatchReviewSection />

        {/* Primary APK / 200+ icons ZIP exporter */}
        <ApkExportSection />

        {/* Controls toolbar */}
        <section id="lotes" className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#141517]/10 py-4">
            <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
              <button
                type="button"
                onClick={() => setWorkspaceMode('batches')}
                className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  workspaceMode === 'batches'
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#575B61] hover:text-[#141517]'
                }`}
              >
                Catálogo em lotes ({APP_SPECS.length})
              </button>
              <button
                type="button"
                onClick={() => setWorkspaceMode('archive')}
                className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  workspaceMode === 'archive'
                    ? 'bg-white text-[#141517] shadow-xs'
                    : 'text-[#575B61] hover:text-[#141517]'
                }`}
              >
                Arquivo de conceito (3 pranchas)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Surface backdrop */}
              <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
                {(
                  [
                    { id: 'dark', label: 'Escuro' },
                    { id: 'light', label: 'Claro' },
                    { id: 'fog', label: 'Névoa' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSurface(item.id)}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      surface === item.id
                        ? 'bg-white text-[#141517] shadow-xs'
                        : 'text-[#575B61] hover:text-[#141517]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Scale tester */}
              <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
                {([100, 64, 48, 24] as PreviewSize[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPreviewSize(sz)}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-xs tabular-nums transition-colors ${
                      previewSize === sz
                        ? 'bg-white font-medium text-[#141517] shadow-xs'
                        : 'text-[#575B61] hover:text-[#141517]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {/* Optical grid toggle */}
              <button
                type="button"
                onClick={() => setShowGrid((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  showGrid
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#E9EAE6] text-[#3F434A] hover:bg-[#DFE0DB]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                Malha óptica
              </button>
            </div>
          </div>

          {workspaceMode === 'batches' ? (
            <div className="space-y-16 py-12">
              {BATCH_GROUPS.map((batch) => {
                const isLote1 = batch.id === 'lote-01';
                const isApproved = isLote1 && review.batch1Decision === 'approved';
                const isAdjust = isLote1 && review.batch1Decision === 'adjust';

                return (
                  <article key={batch.id} className="space-y-6">
                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                      <div className="max-w-2xl">
                        <p className="text-xs font-medium text-[#575B61]">
                          {batch.number} ·{' '}
                          {isApproved
                            ? 'Aprovado por você'
                            : isAdjust
                              ? 'Ajustes solicitados'
                              : batch.statusLabel}
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
                          {batch.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A4E55]">
                          {batch.description}
                        </p>
                      </div>

                      {isLote1 && (
                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setNoteOpen((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#141517]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#141517] transition-colors hover:bg-[#141517]/4"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            {review.batch1Note.trim()
                              ? 'Editar observação'
                              : 'Pedir ajuste'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleBatch1Decision('approved')}
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                              isApproved
                                ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                                : 'bg-[#141517] text-white hover:bg-[#272B33]'
                            }`}
                          >
                            {isApproved && <Check className="h-3.5 w-3.5" />}
                            {isApproved ? 'Lote 01 aprovado' : 'Aprovar Lote 01'}
                          </button>
                        </div>
                      )}
                    </div>

                    {isLote1 && noteOpen && (
                      <div className="rounded-xl border border-[#141517]/10 bg-white p-4">
                        <label
                          htmlFor="note-lote-01"
                          className="block text-xs font-medium text-[#141517]"
                        >
                          Observações e ajustes para o Lote 01
                        </label>
                        <textarea
                          id="note-lote-01"
                          rows={2}
                          value={review.batch1Note}
                          onChange={(e) =>
                            setReview((prev) => ({
                              ...prev,
                              batch1Decision:
                                e.target.value.trim() && prev.batch1Decision === 'pending'
                                  ? 'adjust'
                                  : prev.batch1Decision,
                              batch1Note: e.target.value,
                            }))
                          }
                          placeholder="Ex.: gostei da Galeria, mas quero a aba do Meus Arquivos um pouco mais inclinada ou o Gmail menos translúcido..."
                          className="mt-2 w-full resize-none rounded-lg border border-[#141517]/12 bg-[#F8F8F6] px-3 py-2 text-xs leading-relaxed text-[#141517] placeholder:text-[#7A7F87] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                        />
                      </div>
                    )}

                    <div
                      className={`rounded-2xl border p-6 transition-colors duration-200 sm:p-10 ${PLATE_SURFACE[surface]}`}
                    >
                      <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
                        {batch.appIds.map((appId) => {
                          const app = getAppById(appId);
                          const note = getIconNote('fosco', appId);
                          return (
                            <button
                              key={appId}
                              type="button"
                              onClick={() => handleInspect('fosco', appId)}
                              className="group flex flex-col items-center rounded-xl px-2 py-3 text-center transition-transform duration-150 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                            >
                              <div className="flex h-[108px] w-[108px] items-center justify-center">
                                <IconArtwork
                                  boardId="fosco"
                                  appId={appId}
                                  size={previewSize}
                                  showGrid={showGrid}
                                />
                              </div>
                              <span className="mt-3 text-xs font-semibold">
                                {app.name}
                              </span>
                              <span
                                className={`mt-0.5 font-mono text-[10px] ${PLATE_SUBTEXT[surface]}`}
                              >
                                {note.status === 'approved'
                                  ? 'Aprovado'
                                  : note.status === 'adjust'
                                    ? 'Ajustar'
                                    : app.pngFilename}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div
                        className={`mt-8 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs ${
                          surface === 'dark'
                            ? 'border-white/10 text-[#9DA5B4]'
                            : 'border-[#141517]/8 text-[#575B61]'
                        }`}
                      >
                        <span>{batch.subtitle}</span>
                        <span>
                          Clique em qualquer ícone para inspecionar ou baixar PNG 1024 px
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Original 3-board concept archive */
            <div className="space-y-16 py-12">
              {CONCEPT_BOARDS.map((board) => (
                <article key={board.id} className="space-y-6">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium text-[#575B61]">
                      Prancha {board.number} · {board.referenceBasis}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
                      {board.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4E55]">
                      {board.summary}
                    </p>
                  </div>

                  <div
                    className={`rounded-2xl border p-6 transition-colors duration-200 sm:p-10 ${PLATE_SURFACE[surface]}`}
                  >
                    <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
                      {CORE_APP_IDS.map((appId) => {
                        const app = getAppById(appId);
                        return (
                          <button
                            key={appId}
                            type="button"
                            onClick={() => handleInspect(board.id, appId)}
                            className="group flex flex-col items-center rounded-xl px-2 py-3 text-center transition-transform duration-150 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                          >
                            <div className="flex h-[108px] w-[108px] items-center justify-center">
                              <IconArtwork
                                boardId={board.id}
                                appId={appId}
                                size={previewSize}
                                showGrid={showGrid}
                              />
                            </div>
                            <span className="mt-3 text-xs font-semibold">
                              {app.name}
                            </span>
                            <span
                              className={`mt-0.5 text-[11px] ${PLATE_SUBTEXT[surface]}`}
                            >
                              {app.category}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Home screen preview */}
        <HomeScreenPreview onInspect={handleInspect} />

        {/* Dedicated GO Launcher 3.42 integration guide */}
        <GoLauncherGuide />

        {/* Official Android Base (236 apps) & Lote 02 queue */}
        <section
          id="base"
          className="mx-auto max-w-6xl border-t border-[#141517]/8 px-6 py-20 lg:px-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#575B61]">
                {HANDOFF_BASE_INFO.device} · {HANDOFF_BASE_INFO.androidVersion} ·{' '}
                {HANDOFF_BASE_INFO.launcher} 3.42
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#141517] sm:text-3xl">
                Base oficial e próxima fila
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#575B61]">
                Contrato de entrega preservado: PNG 1024 × 1024 px com transparência em <span className="font-mono text-xs">{HANDOFF_BASE_INFO.drawableDir}</span>, sem máscara, fundo ou escala global.
              </p>
            </div>
            <p className="font-mono text-sm font-medium text-[#141517] tabular-nums">
              {APP_SPECS.length} / {HANDOFF_BASE_INFO.totalApps} ({progressPct}%)
            </p>
          </div>

          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#E5E6E1]">
            <div
              className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-bold text-[#141517] tabular-nums">
                {HANDOFF_BASE_INFO.totalApps}
              </p>
              <p className="mt-1 text-xs text-[#575B61]">Apps no catálogo</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#141517] tabular-nums">
                {HANDOFF_BASE_INFO.automaticApps}
              </p>
              <p className="mt-1 text-xs text-[#575B61]">Mapeamento automático</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#141517] tabular-nums">
                {HANDOFF_BASE_INFO.totalComponents}
              </p>
              <p className="mt-1 text-xs text-[#575B61]">ComponentInfo exatos</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#141517] tabular-nums">
                {HANDOFF_BASE_INFO.manualPendingApps}
              </p>
              <p className="mt-1 text-xs text-[#575B61]">Atividade pendente</p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#141517]/8 pt-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#141517]">
                Lote 02 sugerido (aguardando sua aprovação)
              </h3>
              <ul className="mt-3 divide-y divide-[#141517]/8 text-xs">
                {HANDOFF_BASE_INFO.nextBatchQueue.map((item) => (
                  <li
                    key={item.packageName}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <span className="font-medium text-[#141517]">
                      {item.name}
                    </span>
                    <span className="font-mono text-[#575B61]">
                      {item.pngFilename}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#141517]">
                5 apps manuais pendentes (sem inventar atividade)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#575B61]">
                Estes pacotes aguardam confirmação manual da activity real no aparelho antes de entrar no <span className="font-mono">appfilter.xml</span>:
              </p>
              <ul className="mt-3 divide-y divide-[#141517]/8 text-xs text-[#3F434A]">
                {HANDOFF_BASE_INFO.manualPendingNames.map((name) => (
                  <li key={name} className="py-2.5 font-medium">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Quality control criteria */}
        <section
          id="criterios"
          className="mx-auto max-w-6xl border-t border-[#141517]/8 px-6 py-20 lg:px-10"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#141517] sm:text-3xl">
              Critérios de qualidade
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#575B61]">
              Cada novo lote só avança após revisão visual e checagem de compatibilidade com a base oficial.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_CRITERIA.map((item) => (
              <div key={item.number} className="space-y-2">
                <p className="font-mono text-xs text-[#575B61] tabular-nums">
                  {item.number}
                </p>
                <h3 className="text-sm font-semibold text-[#141517]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#575B61]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#141517]/8 bg-[#F2F2EE]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-[#575B61] lg:px-10">
          <p>Traço · Estudo vetorial Vidro Fosco · GO Launcher 3.42</p>
          <div className="flex items-center gap-6">
            <a href="#lotes" className="transition-colors hover:text-[#141517]">
              Lotes
            </a>
            <a
              href="#go-launcher"
              className="transition-colors hover:text-[#141517]"
            >
              GO 3.42
            </a>
            <a href="#base" className="transition-colors hover:text-[#141517]">
              Base (236)
            </a>
            <button
              type="button"
              onClick={() => setSummaryOpen(true)}
              className="transition-colors hover:text-[#141517]"
            >
              Resumo
            </button>
          </div>
        </div>
      </footer>

      <IconInspectorModal
        spec={inspectedSpec}
        note={
          inspectedSpec
            ? getIconNote(inspectedSpec.boardId, inspectedSpec.appId)
            : EMPTY_ICON_NOTE
        }
        onUpdateNote={handleUpdateIconNote}
        onClose={() => setInspectedSpec(null)}
        initialSurface={surface}
        initialGrid={showGrid}
      />

      <ApprovalSummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        batch1Decision={review.batch1Decision}
        batch1Note={review.batch1Note}
        iconNotes={review.iconNotes}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
