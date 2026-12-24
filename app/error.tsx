'use client';

import { useEffect, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { Home, Loader2, RefreshCw, RotateCcw } from 'lucide-react';
import { isChunkLoadError, triggerOneTimeChunkReload } from './src/lib/dynamicRetry';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [reloading, setReloading] = useState(false);
  const chunkError = isChunkLoadError(error);

  useEffect(() => {
    console.error('[AppError]', error);
    if (chunkError) {
      triggerOneTimeChunkReload();
    }
  }, [chunkError, error]);

  const handleReload = () => {
    setReloading(true);
    window.location.reload();
  };

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      {reloading ? (
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-9 w-9 animate-spin text-sky-600 dark:text-sky-400" aria-label="Yükleniyor" />
          <h1 className="m-0 text-lg font-extrabold text-slate-900 dark:text-white">
            Güncel sürüm yükleniyor…
          </h1>
          <p className="m-0 text-sm text-slate-600 dark:text-slate-300">
            Sayfa otomatik yenileniyor, lütfen birkaç saniye bekle.
          </p>
        </div>
      ) : (
        <div className="w-full space-y-5 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-2">
            <h1 className="m-0 text-xl font-extrabold text-slate-900 dark:text-white">
              {chunkError ? 'Yeni sürüm yüklendi' : 'Sayfa yüklenirken bir hata oluştu'}
            </h1>
            <p className="m-0 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {chunkError
                ? 'Site kısa süre önce güncellendiği için eski sayfa parçası açılamadı. Sayfayı yenileyerek kaldığın yerden devam edebilirsin.'
                : 'Beklenmeyen bir istemci hatası oluştu. Tekrar deneyebilir veya sayfayı yenileyebilirsin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleReload}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Sayfayı Yenile</span>
            </button>
            {!chunkError && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tekrar Dene</span>
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Ana Sayfa</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
