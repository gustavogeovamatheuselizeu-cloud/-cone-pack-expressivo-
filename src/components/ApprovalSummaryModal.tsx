import React, { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  APP_SPECS,
  AppIconId,
  BATCH1_APP_IDS,
  BoardId,
  HANDOFF_BASE_INFO,
  IconNote,
} from '../data/iconCatalog';
import { IconArtwork } from './IconArtwork';

export type BatchDecision = 'pending' | 'approved' | 'adjust';

interface ApprovalSummaryModalProps {
  open: boolean;
  onClose: () => void;
  batch1Decision: BatchDecision;
  batch1Note: string;
  iconNotes: Record<string, IconNote>;
  onResetAll: () => void;
}

export const ApprovalSummaryModal: React.FC<ApprovalSummaryModalProps> = ({
  open,
  onClose,
  batch1Decision,
  batch1Note,
  iconNotes,
  onResetAll,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const notedIcons: Array<{
    boardId: BoardId;
    appId: AppIconId;
    appName: string;
    pngFilename: string;
    batchLabel: string;
    note: IconNote;
  }> = [];

  for (const app of APP_SPECS) {
    const key = `fosco:${app.id}`;
    const note = iconNotes[key];
    if (note && (note.status !== 'pending' || note.comment.trim().length > 0)) {
      notedIcons.push({
        boardId: 'fosco',
        appId: app.id,
        appName: app.name,
        pngFilename: app.pngFilename,
        batchLabel: app.batch === 'lote-01' ? 'Lote 01' : 'Lote 00',
        note,
      });
    }
  }

  const decisionLabel =
    batch1Decision === 'approved'
      ? 'Aprovado — liberar Lote 02'
      : batch1Decision === 'adjust'
        ? 'Solicitar ajustes antes do Lote 02'
        : 'Em revisão';

  const buildBriefText = () => {
    const lines: string[] = [];
    lines.push('Parecer de revisão — Lote 01 (Prancha 01: Vidro Fosco)');
    lines.push('Alvo: GO Launcher 3.42 · PNG 1024×1024 alpha · res/drawable-nodpi/');
    lines.push('');
    lines.push(`Decisão do Lote 01: ${decisionLabel}`);
    if (batch1Note.trim()) {
      lines.push(`Observação geral do lote: ${batch1Note.trim()}`);
    }

    if (notedIcons.length > 0) {
      lines.push('');
      lines.push('Anotações por ícone:');
      for (const item of notedIcons) {
        const statusLabel =
          item.note.status === 'approved'
            ? 'Aprovado'
            : item.note.status === 'adjust'
              ? 'Ajustar'
              : 'Comentário';
        const suffix = item.note.comment.trim()
          ? ` — ${item.note.comment.trim()}`
          : '';
        lines.push(
          `- ${item.batchLabel} / ${item.appName} (${item.pngFilename}): ${statusLabel}${suffix}`
        );
      }
    }

    lines.push('');
    lines.push(
      `Próxima fila sugerida (Lote 02): ${HANDOFF_BASE_INFO.nextBatchQueue
        .map((q) => q.name)
        .join(', ')}.`
    );

    return lines.join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Sem ação se clipboard não estiver disponível
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resumo de revisão do Lote 01"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-[#F8F8F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#141517]/8 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#141517]">
              Resumo de revisão · Lote 01
            </h2>
            <p className="mt-0.5 text-xs text-[#575B61]">
              Direção aprovada: Prancha 01 — Vidro Fosco · GO Launcher 3.42
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resumo"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#3F434A] transition-colors hover:bg-[#141517]/6"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <div>
            <h3 className="text-xs font-medium text-[#575B61]">
              Situação do Lote 01 (6 novos ícones)
            </h3>
            <div className="mt-2 rounded-xl border border-[#141517]/10 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#141517]">
                    {decisionLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#575B61]">
                    Relógio, Calculadora, Galeria, Meus Arquivos, Telefone e Gmail
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {BATCH1_APP_IDS.map((id) => (
                    <IconArtwork
                      key={id}
                      boardId="fosco"
                      appId={id}
                      size={28}
                    />
                  ))}
                </div>
              </div>
              {batch1Note.trim() && (
                <p className="mt-3 border-t border-[#141517]/8 pt-3 text-xs leading-relaxed text-[#3F434A]">
                  {batch1Note}
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-[#575B61]">
              Anotações por ícone ({notedIcons.length})
            </h3>
            {notedIcons.length === 0 ? (
              <p className="mt-2 text-xs text-[#6B7078]">
                Clique em qualquer um dos 12 ícones desenhados para marcar aprovação ou anotar ajustes específicos antes do Lote 02.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-[#141517]/8 rounded-xl border border-[#141517]/8 bg-white">
                {notedIcons.map((item) => (
                  <li
                    key={`${item.boardId}:${item.appId}`}
                    className="flex items-start gap-3 px-4 py-3"
                  >
                    <IconArtwork
                      boardId={item.boardId}
                      appId={item.appId}
                      size={32}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#141517]">
                        <span>{item.appName}</span>
                        <span className="text-[#8A8F98]">·</span>
                        <span className="font-mono font-normal text-[#575B61]">
                          {item.pngFilename}
                        </span>
                        {item.note.status !== 'pending' && (
                          <>
                            <span className="text-[#8A8F98]">·</span>
                            <span
                              className={
                                item.note.status === 'approved'
                                  ? 'text-[#15803D]'
                                  : 'text-[#B45309]'
                              }
                            >
                              {item.note.status === 'approved'
                                ? 'Aprovado'
                                : 'Ajustar'}
                            </span>
                          </>
                        )}
                      </p>
                      {item.note.comment.trim() && (
                        <p className="mt-1 text-xs leading-relaxed text-[#45494F]">
                          {item.note.comment}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-[#141517]/8 pt-4 text-xs text-[#575B61]">
            <p className="font-medium text-[#141517]">
              Próxima fila sugerida (Lote 02)
            </p>
            <p className="mt-1">
              {HANDOFF_BASE_INFO.nextBatchQueue.map((q) => q.name).join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#141517]/8 px-6 py-4">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#575B61] transition-colors hover:bg-[#141517]/6 hover:text-[#141517]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpar escolhas
          </button>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Parecer copiado
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar parecer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
