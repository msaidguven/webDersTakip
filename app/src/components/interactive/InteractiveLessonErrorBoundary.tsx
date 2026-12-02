'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Loader2, RefreshCw, RotateCcw, X } from 'lucide-react';
import { isChunkLoadError, triggerOneTimeChunkReload } from '@/app/src/lib/dynamicRetry';

type Props = {
  children: ReactNode;
  onClose: () => void;
  resetKey?: string | number;
  label?: string;
};

type State = {
  error: Error | null;
  reloading: boolean;
  retryNonce: number;
};

export class InteractiveLessonErrorBoundary extends Component<Props, State> {
  state: State = {
    error: null,
    reloading: false,
    retryNonce: 0,
  };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[InteractiveLessonErrorBoundary]', error, info.componentStack);
    if (isChunkLoadError(error) && triggerOneTimeChunkReload()) {
      this.setState({ reloading: true });
    }
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null, reloading: false });
    }
  }

  private handleRetry = () => {
    this.setState((prev) => ({
      error: null,
      reloading: false,
      retryNonce: prev.retryNonce + 1,
    }));
  };

  private handleReload = () => {
    this.setState({ reloading: true });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    const { error, reloading, retryNonce } = this.state;
    const { children, onClose, label = 'Etkileşimli ders' } = this.props;

    if (!error) {
      return <div key={retryNonce} className="contents">{children}</div>;
    }

    const chunkError = isChunkLoadError(error);

    return (
      <div
        className="fixed inset-0 z-[125] flex flex-col items-center justify-center bg-[#171440] p-6 text-white"
        role="dialog"
        aria-modal="true"
        aria-label={`${label} yükleme hatası`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {reloading ? (
          <div className="flex max-w-md flex-col items-center gap-3 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-sky-300" aria-label="Yükleniyor" />
            <p className="text-base font-extrabold text-white">Güncel sürüm yükleniyor…</p>
            <p className="text-xs font-medium text-sky-100/80">
              Sayfa otomatik yenileniyor, lütfen birkaç saniye bekle.
            </p>
          </div>
        ) : (
          <div className="w-full max-w-md space-y-5 rounded-3xl border border-white/15 bg-white/10 p-6 text-center shadow-2xl backdrop-blur-md">
            <div className="space-y-2">
              <h2 className="m-0 text-lg font-extrabold text-white">
                {chunkError ? 'Site güncellendi, sayfayı yenile' : `${label} şu an açılamadı`}
              </h2>
              <p className="m-0 text-sm leading-relaxed text-sky-100/85">
                {chunkError
                  ? 'Etkileşimli dersin yeni sürümü yayınlandı. Sayfayı yenilediğinde ders sorunsuz açılacak.'
                  : 'Beklenmeyen bir tarayıcı hatası oluştu. Tekrar deneyebilir veya sayfayı yenileyebilirsin.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-sky-300"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Sayfayı Yenile</span>
              </button>
              {!chunkError && (
                <button
                  type="button"
                  onClick={this.handleRetry}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Tekrar Dene</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-bold text-sky-100 transition hover:bg-white/10"
              >
                <span>Kapat</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }
}
