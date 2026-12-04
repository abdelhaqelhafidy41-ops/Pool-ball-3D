import { LogOut, X } from 'lucide-react';
import { soundEngine } from '../game/utils/SoundEngine';
import { useTranslation } from '../i18n';

interface ExitConfirmModalProps {
  open: boolean;
  onStay: () => void;
  onConfirmExit: () => void;
}

export function ExitConfirmModal({ open, onStay, onConfirmExit }: ExitConfirmModalProps) {
  const { t } = useTranslation();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="android-exit-dialog-title"
    >
      <div className="w-full max-w-sm rounded-2xl border border-amber-400/30 bg-[#0d131a] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 text-amber-300">
              <LogOut className="h-4.5 w-4.5" />
            </span>
            <h2 id="android-exit-dialog-title" className="text-base font-extrabold text-white">
              {t('androidExit.title')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onStay();
            }}
            aria-label={t('androidExit.stayButton')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">{t('androidExit.message')}</p>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onStay();
            }}
            className="rounded-xl border border-white/15 bg-white/8 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
          >
            {t('androidExit.stayButton')}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onConfirmExit();
            }}
            className="rounded-xl border border-rose-400/50 bg-rose-500/20 px-4 py-2 text-xs font-bold text-rose-100 hover:bg-rose-500/30 transition-colors cursor-pointer"
          >
            {t('androidExit.exitButton')}
          </button>
        </div>
      </div>
    </div>
  );
}
