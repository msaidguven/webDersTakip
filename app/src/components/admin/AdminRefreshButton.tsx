'use client';

import { RefreshCw } from 'lucide-react';

type AdminRefreshButtonProps = {
  onClick: () => void;
  refreshing?: boolean;
  lastUpdated?: Date | null;
  label?: string;
  title?: string;
};

// Admin izleme/liste panelleri için tek kaynaklı ortak Yenile butonu.
// Tüm sayfayı (F5) yenilemek yerine yalnızca ilgili panelin API/RPC verisini tazeler.
export default function AdminRefreshButton({
  onClick,
  refreshing = false,
  lastUpdated = null,
  label = 'Yenile',
  title = 'Yalnızca bu panelin verisini yeniden yükle',
}: AdminRefreshButtonProps) {
  return (
    <div className="inline-flex shrink-0 items-center gap-2">
      {lastUpdated && (
        <span className="hidden text-xs tabular-nums text-muted-foreground sm:inline">
          Son güncelleme: {lastUpdated.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
        </span>
      )}
      <button
        type="button"
        onClick={onClick}
        disabled={refreshing}
        title={title}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>{refreshing ? 'Yenileniyor…' : label}</span>
      </button>
    </div>
  );
}
