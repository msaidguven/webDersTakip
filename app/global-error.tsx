'use client';

import { useEffect } from 'react';
import { isChunkLoadError, triggerOneTimeChunkReload } from './src/lib/dynamicRetry';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const chunkError = isChunkLoadError(error);

  useEffect(() => {
    console.error('[GlobalError]', error);
    if (chunkError) {
      triggerOneTimeChunkReload('global');
    }
  }, [chunkError, error]);

  return (
    <html lang="tr">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          background: '#0f172a',
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 440,
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(30,41,59,0.9)',
            padding: 28,
            textAlign: 'center',
          }}
        >
          <h1 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>
            {chunkError ? 'Yeni sürüm yüklendi' : 'Beklenmeyen bir hata oluştu'}
          </h1>
          <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.6, color: '#cbd5e1' }}>
            {chunkError
              ? 'Site güncellendiği için sayfa parçası yenileniyor. Otomatik açılmazsa aşağıdaki düğmeye dokun.'
              : 'Sayfa yüklenirken bir sorun oluştu. Sayfayı yenileyerek devam edebilirsin.'}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                border: 0,
                borderRadius: 12,
                background: '#38bdf8',
                color: '#0f172a',
                fontWeight: 800,
                fontSize: 14,
                padding: '10px 18px',
                cursor: 'pointer',
              }}
            >
              Sayfayı Yenile
            </button>
            <button
              type="button"
              onClick={reset}
              style={{
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 12,
                background: 'transparent',
                color: '#f8fafc',
                fontWeight: 700,
                fontSize: 14,
                padding: '10px 18px',
                cursor: 'pointer',
              }}
            >
              Tekrar Dene
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
