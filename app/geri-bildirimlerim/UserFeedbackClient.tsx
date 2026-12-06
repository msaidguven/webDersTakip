'use client';

import { useState } from 'react';
import useSWR from 'swr';
import {
  CheckCircle2,
  Clock,
  Loader2,
  MessageSquareHeart,
  MessageSquarePlus,
  Trash2,
} from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { FeedbackSheet } from '@/app/src/components/feedback/FeedbackSheet';
import {
  AREA_LABEL,
  CATEGORY_LABEL,
  type FeedbackArea,
  type FeedbackCategory,
  type FeedbackStatus,
} from '@/app/src/lib/siteFeedback';

type UserFeedbackItem = {
  id: number;
  category: FeedbackCategory;
  area: FeedbackArea | null;
  message: string | null;
  status: FeedbackStatus;
  admin_reply: string | null;
  replied_at: string | null;
  created_at: string;
};

type UserFeedbackResponse = {
  items: UserFeedbackItem[];
};

const fetchMyFeedback = async (url: string): Promise<UserFeedbackResponse> => {
  const res = await fetch(url);
  const data = (await res.json().catch(() => null)) as (UserFeedbackResponse & { error?: string }) | null;
  if (!res.ok || !data) {
    throw new Error(data?.error || 'Geri bildirimler yüklenemedi');
  }
  return data;
};

function getDisplayStatus(item: UserFeedbackItem): { label: string; badgeClass: string; isReplied: boolean } {
  if (item.admin_reply) {
    return {
      label: 'Yanıtlandı',
      badgeClass: 'border-indigo-500/30 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
      isReplied: true,
    };
  }
  if (item.status === 'resolved') {
    return {
      label: 'Tamamlandı',
      badgeClass: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      isReplied: false,
    };
  }
  if (item.status === 'read') {
    return {
      label: 'İncelendi',
      badgeClass: 'border-sky-500/30 bg-sky-500/15 text-sky-700 dark:text-sky-300',
      isReplied: false,
    };
  }
  return {
    label: 'İletildi',
    badgeClass: 'border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300',
    isReplied: false,
  };
}

export default function UserFeedbackClient() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const isTeacher = useProfileRole() === 'teacher';
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const { data, error, isLoading, mutate } = useSWR<UserFeedbackResponse, Error>(
    isAuthenticated ? '/api/feedback' : null,
    fetchMyFeedback,
    { revalidateOnFocus: false },
  );

  async function handleDelete(id: number) {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/feedback?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setConfirmDeleteId(null);
        await mutate(
          (prev) => (prev ? { items: prev.items.filter((x) => x.id !== id) } : prev),
          { revalidate: false },
        );
      }
    } finally {
      setDeletingId(null);
    }
  }

  if (authLoading) {
    return (
      <div className="mx-auto flex max-w-3xl items-center justify-center px-4 py-16 text-sm text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Yükleniyor…
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <AuthPrompt message="Gönderdiğin görüş, öneri ve bildirimleri buradan takip edebilir, gelen yanıtları görebilirsin." />
      </div>
    );
  }

  const items = data?.items ?? [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Geri Bildirimlerim</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gönderdiğin görüş, öneri ve hata bildirimleri ile ekip yanıtlarını buradan takip edebilirsin.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 active:scale-[0.98]"
        >
          <MessageSquarePlus className="h-4 w-4" />
          Yeni Bildirim Gönder
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {isLoading && (
          <div className="flex items-center justify-center rounded-2xl border border-border bg-card py-12 text-sm text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Geri bildirimlerin yükleniyor…
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300">
            {error.message}
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-foreground">Henüz gönderdiğin bir geri bildirim yok</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Beğendiğin bir özelliği, önerini veya karşılaştığın bir sorunu bizimle paylaşabilirsin.
            </p>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold text-indigo-600 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              İlk Bildirimini Gönder
            </button>
          </div>
        )}

        {items.map((item) => {
          const status = getDisplayStatus(item);
          const isConfirming = confirmDeleteId === item.id;
          const isDeleting = deletingId === item.id;

          return (
            <article
              key={item.id}
              className={`rounded-2xl border bg-card p-4 transition-colors sm:p-5 ${
                status.isReplied ? 'border-indigo-500/35' : 'border-border'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-bold ${status.badgeClass}`}>
                    {status.isReplied || item.status === 'resolved' ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    {status.label}
                  </span>
                  <span className="rounded-lg border border-border bg-accent px-2 py-0.5 text-xs font-semibold text-foreground">
                    {CATEGORY_LABEL[item.category] ?? item.category}
                  </span>
                  {item.area && (
                    <span className="rounded-lg border border-border px-2 py-0.5 text-xs text-muted-foreground">
                      {AREA_LABEL[item.area] ?? item.area}
                    </span>
                  )}
                </div>

                <time className="text-xs text-muted-foreground">
                  {new Date(item.created_at).toLocaleString('tr-TR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </time>
              </div>

              {item.message ? (
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">{item.message}</p>
              ) : (
                <p className="mt-3 text-xs italic text-muted-foreground">
                  Not eklenmedi (yalnızca kategori seçildi).
                </p>
              )}

              {item.admin_reply && (
                <div className="mt-3 rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                    <span>Ders Takip Ekibi Yanıtı</span>
                    {item.replied_at && (
                      <span className="font-normal text-muted-foreground">
                        {new Date(item.replied_at).toLocaleString('tr-TR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-foreground">{item.admin_reply}</p>
                </div>
              )}

              <div className="mt-3 flex items-center justify-end gap-2 border-t border-border/60 pt-2.5">
                {isConfirming ? (
                  <>
                    <span className="text-xs text-muted-foreground">Bu kaydı silmek istediğine emin misin?</span>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
                    >
                      Vazgeç
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => void handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-50"
                    >
                      {isDeleting ? 'Siliniyor…' : 'Evet, Sil'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-rose-500/10 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Sil
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <FeedbackSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        variant={isTeacher ? 'teacher' : 'student'}
        source="header_menu"
        isAuthenticated={isAuthenticated}
        onSubmitted={() => void mutate()}
      />
    </div>
  );
}
