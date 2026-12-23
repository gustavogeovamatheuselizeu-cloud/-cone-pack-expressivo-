import React, { useRef, useState } from 'react';
import { Check, FileJson, PackageCheck, Upload } from 'lucide-react';
import { APP_SPECS } from '../data/iconCatalog';
import { IconArtwork } from './IconArtwork';
import {
  ParsedBaseMapping,
  exportAndroidProjectZip,
  parseOfficialBaseJson,
} from '../utils/androidProjectExporter';
import { CRAFTED_FOSCO_ICONS } from '../utils/craftedFoscoIcons';

const TOTAL_CURATED_ICONS =
  APP_SPECS.length + Object.keys(CRAFTED_FOSCO_ICONS).length;

export const ApkExportSection: React.FC = () => {
  const hiddenSvgsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [jsonName, setJsonName] = useState<string | null>(null);
  const [mapping, setMapping] = useState<ParsedBaseMapping | null>(null);
  const [jsonError, setJsonError] = useState<string | null>(null);

  const [exportState, setExportState] = useState<
    'idle' | 'working' | 'done' | 'error'
  >('idle');
  const [progress, setProgress] = useState<{
    current: number;
    total: number;
    label: string;
  }>({ current: 0, total: 0, label: '' });
  const [lastResult, setLastResult] = useState<{
    filename: string;
    iconCount: number;
    componentCount: number;
  } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setJsonError(null);
    setLastResult(null);
    try {
      const text = await file.text();
      const parsed = parseOfficialBaseJson(text);
      if (parsed.automaticApps.length === 0) {
        setJsonError(
          'Não encontrei aplicativos automáticos com ComponentInfo neste JSON. Verifique se é o Base-236-apps-GO-Launcher.json.'
        );
        return;
      }
      setJsonName(file.name);
      setMapping(parsed);
    } catch {
      setJsonError('Arquivo JSON inválido. Tente selecionar novamente.');
    }
  };

  const handleExportZip = async () => {
    if (exportState === 'working') return;
    setExportState('working');
    setProgress({
      current: 0,
      total: mapping?.handcraftedMatchedCount ?? TOTAL_CURATED_ICONS,
      label: 'Preparando...',
    });

    try {
      const svgByAppId: Record<string, SVGSVGElement | null> = {};
      if (hiddenSvgsRef.current) {
        APP_SPECS.forEach((app) => {
          const el = hiddenSvgsRef.current?.querySelector(
            `[data-export-app="${app.id}"] svg`
          ) as SVGSVGElement | null;
          svgByAppId[app.id] = el;
        });
      }

      const result = await exportAndroidProjectZip(
        svgByAppId,
        mapping,
        (current, total, label) => {
          setProgress({ current, total, label });
        }
      );

      setLastResult(result);
      setExportState('done');
    } catch {
      setExportState('error');
    }
  };

  const pct =
    progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0;

  return (
    <section
      id="gerar-apk"
      className="mx-auto max-w-6xl border-t border-[#141517]/8 px-6 py-20 lg:px-10"
    >
      {/* Hidden render host holding exact live SVG elements for 1024px rasterization */}
      <div
        ref={hiddenSvgsRef}
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0 opacity-0"
      >
        {APP_SPECS.map((app) => (
          <div key={app.id} data-export-app={app.id}>
            <IconArtwork boardId="fosco" appId={app.id} size={108} />
          </div>
        ))}
      </div>

      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#575B61]">
          Entrega final · Projeto Android + GitHub Actions
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
          Gerar APK pelo GitHub (automático ou via ZIP)
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4E55]">
          Este repositório já inclui a pasta <span className="font-mono text-xs">android/</span> e o workflow <span className="font-mono text-xs">.github/workflows/build-apk.yml</span>: ao clicar no botão <strong>GitHub</strong> do AI Studio, o GitHub Actions compila o <span className="font-mono text-xs">app-debug.apk</span> em <strong>modo curado</strong> com apenas os {TOTAL_CURATED_ICONS} ícones artesanais ({APP_SPECS.length} originais + {Object.keys(CRAFTED_FOSCO_ICONS).length} redesenhados). Todos os ícones genéricos foram removidos, e apps fora da lista permanecem 100% com o ícone original do sistema.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Step 1: JSON Upload */}
        <div className="rounded-2xl border border-[#141517]/10 bg-white p-6 lg:col-span-6">
          <p className="font-mono text-xs text-[#575B61] tabular-nums">01</p>
          <h3 className="mt-1 text-base font-semibold text-[#141517]">
            Anexar base oficial (236 apps)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#575B61]">
            O processamento acontece 100% no navegador. Os 5 apps manuais sem activity confirmada são mantidos de fora automaticamente.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#141517]/20 bg-[#F8F8F6] px-4 py-4 text-xs font-medium text-[#141517] transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF]"
          >
            {jsonName ? (
              <>
                <FileJson className="h-4 w-4 text-[#15803D]" />
                {jsonName} (trocar arquivo)
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 text-[#1D4ED8]" />
                Selecionar Base-236-apps-GO-Launcher.json
              </>
            )}
          </button>

          {jsonError && (
            <p className="mt-3 text-xs text-[#B91C1C]">{jsonError}</p>
          )}

          {mapping && (
            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[#141517]/8 pt-4 text-xs">
              <div>
                <p className="font-mono text-lg font-bold text-[#141517] tabular-nums">
                  {mapping.handcraftedMatchedCount}
                </p>
                <p className="text-[#575B61]">Curados no APK</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-[#141517] tabular-nums">
                  {mapping.automaticApps.length - mapping.handcraftedMatchedCount}
                </p>
                <p className="text-[#575B61]">Mantidos originais</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-[#141517] tabular-nums">
                  {mapping.totalComponents}
                </p>
                <p className="text-[#575B61]">Base total</p>
              </div>
            </div>
          )}
        </div>

        {/* Step 2: Export ZIP */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#15181F] p-6 text-[#F4F6F9] lg:col-span-6">
          <div>
            <p className="font-mono text-xs text-[#9DA5B4] tabular-nums">02</p>
            <h3 className="mt-1 text-base font-semibold text-white">
              Baixar projeto Android pronto (.zip)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9DA5B4]">
              Inclui Gradle, <span className="font-mono">AndroidManifest.xml</span> configurado para GO Launcher 3.42, código Kotlin, <span className="font-mono">appfilter.xml</span> + <span className="font-mono">drawable.xml</span> duplicados em <span className="font-mono">assets/</span> e <span className="font-mono">res/xml/</span>, PNGs 1024×1024 e workflow <span className="font-mono">build-apk.yml</span> para o GitHub Actions.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {exportState === 'working' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#CBD5E1]">
                  <span className="truncate pr-3">
                    Gerando PNG 1024 px: {progress.label}
                  </span>
                  <span className="font-mono tabular-nums">
                    {progress.current}/{progress.total} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#60A5FA] transition-all duration-150"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleExportZip}
              disabled={exportState === 'working'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] disabled:opacity-60"
            >
              {exportState === 'done' ? (
                <>
                  <Check className="h-4 w-4" />
                  ZIP baixado — gerar novamente
                </>
              ) : (
                <>
                  <PackageCheck className="h-4 w-4" />
                  {mapping
                    ? `Baixar ZIP curado (${mapping.handcraftedMatchedCount} ícones) + GitHub Actions`
                    : `Baixar ZIP curado (${TOTAL_CURATED_ICONS} ícones) + GitHub Actions`}
                </>
              )}
            </button>

            {lastResult && (
              <p className="text-xs text-[#86EFAC]">
                Salvo como <span className="font-mono">{lastResult.filename}</span> ({lastResult.iconCount} PNGs 1024×1024
                {lastResult.componentCount > 0
                  ? ` · ${lastResult.componentCount} mapeamentos exatos`
                  : ''}
                ). Envie o conteúdo ao GitHub e baixe o APK na aba Actions.
              </p>
            )}

            {exportState === 'error' && (
              <p className="text-xs text-[#FCA5A5]">
                Não foi possível gerar o arquivo ZIP agora. Tente novamente.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
