import React, { useState } from 'react';
import {
  APP_SPECS,
  AppIconId,
  BoardId,
  CONCEPT_BOARDS,
  CORE_APP_IDS,
  getAppById,
} from '../data/iconCatalog';
import { IconArtwork } from './IconArtwork';

interface HomeScreenPreviewProps {
  onInspect: (boardId: BoardId, appId: AppIconId) => void;
}

export const HomeScreenPreview: React.FC<HomeScreenPreviewProps> = ({
  onInspect,
}) => {
  const [mode, setMode] = useState<'fosco12' | 'archive'>('fosco12');

  return (
    <section
      id="tela-inicial"
      className="mx-auto max-w-6xl border-t border-[#141517]/8 px-6 py-20 lg:px-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#141517] sm:text-3xl">
            Simulação de tela inicial
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#575B61]">
            Verifique a harmonia dos 18 ícones artesanais (Lotes 00, 01 e 02) no tamanho real de uso (52 px) sobre fundos escuro e claro.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#E9EAE6] p-1">
          <button
            type="button"
            onClick={() => setMode('fosco12')}
            className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              mode === 'fosco12'
                ? 'bg-white text-[#141517] shadow-xs'
                : 'text-[#575B61] hover:text-[#141517]'
            }`}
          >
            18 ícones Vidro Fosco
          </button>
          <button
            type="button"
            onClick={() => setMode('archive')}
            className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              mode === 'archive'
                ? 'bg-white text-[#141517] shadow-xs'
                : 'text-[#575B61] hover:text-[#141517]'
            }`}
          >
            Comparar 3 pranchas (6 base)
          </button>
        </div>
      </div>

      {mode === 'fosco12' ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Dark wallpaper */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="text-sm font-semibold text-[#141517]">
                Fundo escuro
              </h3>
              <span className="font-mono text-xs text-[#575B61] tabular-nums">
                6 × 3 · 52 px
              </span>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-[#171A21] via-[#1C212A] to-[#111419] p-6 text-[#F1F3F5] sm:p-8">
              <div className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-6">
                {APP_SPECS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => onInspect('fosco', app.id)}
                    className="group flex flex-col items-center gap-2 rounded-xl py-1 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                  >
                    <IconArtwork boardId="fosco" appId={app.id} size={48} />
                    <span className="max-w-full truncate text-[10px] font-medium tracking-tight text-[#DCE1E8]">
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Light wallpaper */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="text-sm font-semibold text-[#141517]">
                Fundo claro
              </h3>
              <span className="font-mono text-xs text-[#575B61] tabular-nums">
                6 × 3 · 52 px
              </span>
            </div>
            <div className="rounded-2xl border border-[#141517]/8 bg-gradient-to-b from-[#FFFFFF] via-[#F2F5F8] to-[#E6ECF2] p-6 text-[#141517] sm:p-8">
              <div className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-6">
                {APP_SPECS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => onInspect('fosco', app.id)}
                    className="group flex flex-col items-center gap-2 rounded-xl py-1 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <IconArtwork boardId="fosco" appId={app.id} size={48} />
                    <span className="max-w-full truncate text-[10px] font-medium tracking-tight text-[#2B3038]">
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CONCEPT_BOARDS.map((board) => (
            <div key={board.id} className="flex flex-col">
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-[#141517]">
                  {board.number}. {board.name}
                </h3>
                <span className="font-mono text-xs text-[#575B61] tabular-nums">
                  52 px
                </span>
              </div>

              <div className="rounded-2xl bg-gradient-to-b from-[#171A21] via-[#1C212A] to-[#111419] p-6 text-[#F1F3F5]">
                <div className="grid grid-cols-3 gap-x-4 gap-y-6">
                  {CORE_APP_IDS.map((id) => {
                    const app = getAppById(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onInspect(board.id, id)}
                        className="group flex flex-col items-center gap-2 rounded-xl py-1 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
                      >
                        <IconArtwork boardId={board.id} appId={id} size={52} />
                        <span className="text-[11px] font-medium tracking-tight text-[#DCE1E8]">
                          {app.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
