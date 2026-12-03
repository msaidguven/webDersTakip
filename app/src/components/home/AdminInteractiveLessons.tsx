'use client';

// Admin anasayfası "Etkileşimli dersler": üretim ilerlemesi, kullanım özeti (dönem filtreli),
// açılır/kapanır elle yazılmış örnekler, son üretilenler ve worker durum ayrıntıları.
// Veri: /api/admin/etkilesimli-ders (admin_interactive_lesson_stats RPC'si + konu linkleri).
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ExternalLink, Gamepad2, RefreshCw } from 'lucide-react';
import { HAND_WRITTEN_LESSON_TOPIC_IDS } from '@/app/src/lib/interactiveLesson/handWritten';
import r from '@/app/src/components/robotic/robotic.module.css';

type Usage = { opens: number; finishes: number; students: number; teachers: number; guests: number };
type Row = { topic_id: number; title: string; grade: string; lesson: string; href?: string | null };
type HandWrittenRow = Row & { version: number };
type SchemaVersion = '3.4' | '3.3' | '3.2' | '3.1' | '3' | '2' | '1' | null;
type Stats = {
  status: { visible: number; awaiting_voice: number; in_progress: number; given_up: number; queued: number };
  last7: { sections: number; lessons_done: number; quota_skips: number };
  usage: Record<'today' | 'd7' | 'd30' | 'all', Usage>;
  handwritten?: HandWrittenRow[];
  recent: (Row & {
    status: string;
    voice_done: boolean;
    updated_at: string;
    created_at?: string | null;
    attempts?: number;
    error_reason?: string | null;
    last_message?: string | null;
    next_action?: string;
    schema_version?: SchemaVersion;
  })[];
  top: (Row & { opens: number; finishes: number })[];
};

const LATEST_SCHEMA: SchemaVersion = '3.4';

const WINDOWS = [
  { key: 'today', label: 'Bugün' },
  { key: 'd7', label: '7 gün' },
  { key: 'd30', label: '30 gün' },
  { key: 'all', label: 'Tümü' },
] as const;

type StatusTone = 'ok' | 'info' | 'warn' | 'err' | 'muted';

function getRecentStatus(status: string, voiceDone: boolean): { text: string; tone: StatusTone } {
  if (status === 'ready') return voiceDone ? { text: 'Yayında', tone: 'ok' } : { text: 'Ses bekliyor', tone: 'info' };
  if (status === 'partial') return { text: 'Yarım', tone: 'warn' };
  if (status === 'generating') return { text: 'Üretiliyor', tone: 'warn' };
  if (status === 'failed') return { text: 'Hata', tone: 'err' };
  return { text: status, tone: 'muted' };
}

const TONE_CLASS: Record<StatusTone, string> = {
  ok: 'text-emerald-600 dark:text-emerald-400 font-semibold',
  info: 'text-sky-600 dark:text-sky-400 font-semibold',
  warn: 'text-amber-600 dark:text-amber-400 font-semibold',
  err: 'text-red-600 dark:text-red-400 font-semibold',
  muted: 'text-muted-foreground',
};

export function AdminInteractiveLessons() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [requeueingId, setRequeueingId] = useState<number | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [windowKey, setWindowKey] = useState<(typeof WINDOWS)[number]['key']>('d7');
  const [showHandwritten, setShowHandwritten] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/etkilesimli-ders', { cache: 'no-store' })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        if (!res.ok) setError(data?.error || 'Etkileşimli ders raporu yüklenemedi');
        else {
          setError(null);
          setStats(data);
        }
      })
      .catch(() => !cancelled && setError('Etkileşimli ders raporu yüklenemedi'));
    return () => {
      cancelled = true;
    };
  }, [reloadTick]);

  const handleRegenerate = async (topicId: number, title: string) => {
    if (requeueingId !== null) return;
    setRequeueingId(topicId);
    setNotice(null);
    setError(null);
    try {
      const res = await fetch('/api/admin/etkilesimli-ders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'regenerate_v33', topicId }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || 'v3.3 yenileme sırasına alınamadı');
      } else {
        setNotice(`"${title}" v3.3 ile yeniden üretim sırasına alındı.`);
        setReloadTick((n) => n + 1);
      }
    } catch {
      setError('v3.3 yenileme isteği başarısız oldu');
    } finally {
      setRequeueingId(null);
    }
  };

  const u = stats?.usage[windowKey];
  const st = stats?.status;
  const handwrittenCount = HAND_WRITTEN_LESSON_TOPIC_IDS.length;
  const visibleTotal = st ? st.visible + handwrittenCount : 0;
  const grandTotal = st ? visibleTotal + st.awaiting_voice + st.in_progress + st.queued + st.given_up : 0;
  const progressPct = grandTotal > 0 ? Math.round((visibleTotal / grandTotal) * 100) : 0;

  const tiles = st
    ? [
        { label: 'Yayında', value: visibleTotal, sub: `${handwrittenCount} elle yazılmış`, accent: false },
        { label: 'Ses bekliyor', value: st.awaiting_voice, sub: 'Metin hazır, ses üretiliyor', accent: false },
        { label: 'Üretiliyor', value: st.in_progress, sub: 'Devam ediyor', accent: false },
        {
          label: 'Sırada',
          value: st.queued,
          sub: st.given_up ? `${st.given_up} konu hatalı` : 'Henüz başlanmadı',
          accent: st.given_up > 0,
        },
      ]
    : [];

  return (
    <section aria-labelledby="etkilesimli-dersler" className={`flex flex-col gap-5 p-5 sm:p-7 ${r.panel} rounded-[22px]`}>
      {/* Başlık + genel ilerleme */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="etkilesimli-dersler" className="flex items-center gap-2 text-lg font-extrabold text-default">
            <Gamepad2 className="h-5 w-5" aria-hidden="true" /> Etkileşimli dersler
          </h2>
          {st && (
            <span className="text-xs font-semibold text-muted-foreground">
              <strong className="text-default">{visibleTotal}</strong> / {grandTotal} konu yayında (%{progressPct})
            </span>
          )}
        </div>
        {st && (
          <div className={r.track} role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100} aria-label="Yayındaki ders oranı">
            <div className={r.fill} style={{ width: `${progressPct}%` }} />
          </div>
        )}
      </div>

      {error && <p role="alert" className="text-sm font-semibold text-red-500">{error}</p>}
      {notice && <p role="status" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{notice}</p>}
      {!stats && !error && <div className={`h-24 animate-pulse rounded-xl ${r.item}`} aria-hidden="true" />}

      {stats && (
        <>
          {/* Üretim durumu sayaçları + son 7 gün hız özeti */}
          <div className="flex flex-col gap-2">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {tiles.map((t) => (
                <div key={t.label} className={`flex flex-col gap-0.5 px-3.5 py-2.5 text-center ${r.stat}`}>
                  <dt className={r.label}>{t.label}</dt>
                  <dd className={`text-2xl ${r.statValue}`}>{t.value}</dd>
                  <dd className={`text-xs ${t.accent ? 'font-semibold text-red-500' : 'text-muted-foreground'}`}>{t.sub}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">
              Son 7 gün: <strong className="text-default">{stats.last7.lessons_done}</strong> ders ({stats.last7.sections} bölüm) üretildi
              {stats.last7.quota_skips > 0 ? ` · ${stats.last7.quota_skips} kez Gemini kotası beklendi` : ''}.
            </p>
          </div>

          {/* Kullanım özeti — dönem seçici yalnızca bu bloğu filtrelediği için burada */}
          {u && (
            <div className={`flex flex-col gap-2.5 px-4 py-3 ${r.stat}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={r.label}>Kullanım</p>
                <div className={r.tabs} role="group" aria-label="Kullanım dönemi">
                  {WINDOWS.map((w) => (
                    <button
                      key={w.key}
                      type="button"
                      aria-pressed={windowKey === w.key}
                      onClick={() => setWindowKey(w.key)}
                      className={`cursor-pointer ${r.tab} ${windowKey === w.key ? r.tabActive : ''}`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-default">
                <span>
                  <strong className={`text-xl ${r.statValue}`}>{u.opens}</strong> açılış
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {u.opens > 0 ? `%${Math.round((u.finishes / u.opens) * 100)} bitirme (${u.finishes})` : 'Henüz kullanım yok'}
                </span>
                {u.opens > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {u.students} öğrenci · {u.teachers} öğretmen · {u.guests} misafir
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Son üretilenler & En çok açılanlar */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <List
              title="Son üretilenler"
              rows={stats.recent.map((x) => {
                const ver = x.schema_version ?? null;
                const isLatest = ver === LATEST_SCHEMA;
                const isBusy = x.status === 'generating' || x.status === 'partial';
                const isFailed = x.status === 'failed';
                const canRegen = !isBusy && (!isLatest || isFailed);
                const stInfo = getRecentStatus(x.status, x.voice_done);
                return {
                  key: x.topic_id,
                  label: x.title,
                  sub: `${x.grade} ${x.lesson}`,
                  versionBadge: ver ? `v${ver}` : undefined,
                  isLatestVersion: isLatest && !isFailed,
                  right: stInfo.text,
                  rightTone: stInfo.tone,
                  href: x.href,
                  onRegenerate: canRegen ? () => void handleRegenerate(x.topic_id, x.title) : undefined,
                  regenLabel: isFailed ? 'Tekrar' : `v${LATEST_SCHEMA}`,
                  regenTitle: isFailed
                    ? 'Hatalı dersi v3.2 ile tekrar üretim sırasına al'
                    : `v${LATEST_SCHEMA} sürümüne yükseltmek için sıraya al`,
                  regenerating: requeueingId === x.topic_id,
                  details: [
                    `Sürüm: ${ver ? `v${ver}` : 'henüz oluşmadı'}`,
                    `Üretim kaydı: ${formatDate(x.created_at)}`,
                    `Son işlem: ${formatDate(x.updated_at)}`,
                    `Deneme: ${x.attempts ?? 0}`,
                    x.error_reason ? `Hata nedeni: ${x.error_reason}` : x.last_message ? `Worker mesajı: ${x.last_message}` : '',
                    `Sonraki adım: ${x.next_action ?? 'Worker sırası bekleniyor.'}`,
                  ].filter(Boolean),
                };
              })}
              empty="Henüz üretilen ders yok."
            />
            <List
              title="En çok açılanlar (tüm zamanlar)"
              rows={stats.top.map((x) => ({
                key: x.topic_id,
                label: x.title,
                sub: `${x.grade} ${x.lesson}`,
                right: `${x.opens} açılış · ${x.finishes} bitiş`,
                rightTone: 'muted',
                href: x.href,
              }))}
              empty="Henüz açılan ders yok."
            />
          </div>

          {/* Elle yazılmış referans dersler — sabit liste olduğu için varsayılan kapalı */}
          {!!stats.handwritten?.length && (
            <div className={`rounded-xl ${r.item}`}>
              <button
                type="button"
                aria-expanded={showHandwritten}
                onClick={() => setShowHandwritten((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold text-default"
              >
                <span className="flex items-center gap-2">
                  <span className={r.label}>Elle yazılmış örnek dersler</span>
                  <span className="text-muted-foreground">({stats.handwritten.length})</span>
                </span>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${showHandwritten ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {showHandwritten && (
                <div className="grid grid-cols-1 gap-1.5 border-t border-[var(--edge)] p-2.5 sm:grid-cols-2">
                  {stats.handwritten.map((x) => {
                    const badge = x.version === 3 ? 'v3' : x.version === 2 ? 'v2' : 'v1';
                    const content = (
                      <>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-default">
                            <span className="truncate">{x.title}</span>
                            {x.href && <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">{`${x.grade} ${x.lesson}`.trim()}</span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            x.version >= 3
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : x.version === 2
                                ? 'bg-orange-500/15 text-orange-700 dark:text-orange-300'
                                : 'bg-slate-500/15 text-muted-foreground'
                          }`}
                        >
                          {badge}
                        </span>
                      </>
                    );
                    return x.href ? (
                      <Link key={x.topic_id} href={x.href} className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition hover:-translate-y-0.5 ${r.item}`}>
                        {content}
                      </Link>
                    ) : (
                      <div key={x.topic_id} className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 ${r.item}`}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      <div className={`flex flex-col gap-1.5 rounded-xl px-3.5 py-3 text-xs ${r.stat}`}>
        <strong className="text-default">Worker’ın bundan sonraki sırası</strong>
        <span className="text-muted-foreground">Önce v3.2 üretimi atlanarak eski v1, v3.0 ve v3.1 dersleri işlenir; hafta önceliği 11’den 1’e doğrudur.</span>
        <span className="text-muted-foreground">Her ders tamamlanınca önce Azure sesleri üretilir. Ses tamamlanmadan ders öğrenciye açılmaz. Hatalı derslerde son hata nedeni kartın ayrıntısında görünür.</span>
      </div>
      <p className="text-xs text-muted-foreground">Admin ve test hesapları kullanımda sayılmaz.</p>
    </section>
  );
}

type ListRow = {
  key: number;
  label: string;
  sub: string;
  right: string;
  rightTone: StatusTone;
  href?: string | null;
  versionBadge?: string;
  isLatestVersion?: boolean;
  onRegenerate?: () => void;
  regenLabel?: string;
  regenTitle?: string;
  regenerating?: boolean;
  details?: string[];
};

function formatDate(value?: string | null): string {
  if (!value) return '—';
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
}

function List({ title, rows, empty }: { title: string; rows: ListRow[]; empty: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className={r.label}>{title}</h3>
      {rows.length ? (
        <ol className="flex flex-col gap-1.5">
          {rows.map((row) => {
            const leftContent = (
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-semibold text-default">
                  <span className="truncate">{row.label}</span>
                  {row.versionBadge && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold leading-none ${
                        row.isLatestVersion
                          ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {row.versionBadge}
                    </span>
                  )}
                  {row.href && <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />}
                </span>
                <span className="block truncate text-xs text-muted-foreground">{row.sub}</span>
              </span>
            );

            const rightContent = (
              <span className="flex shrink-0 items-center gap-2">
                <span className={`shrink-0 text-right text-xs ${TONE_CLASS[row.rightTone]}`}>{row.right}</span>
                {row.onRegenerate && (
                  <button
                    type="button"
                    disabled={row.regenerating}
                    onClick={row.onRegenerate}
                    title={row.regenTitle}
                    className={`inline-flex min-h-7 cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition disabled:opacity-50 ${r.btnGhost}`}
                  >
                    <RefreshCw className={`h-3 w-3 ${row.regenerating ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>{row.regenLabel}</span>
                  </button>
                )}
              </span>
            );

            return (
              <li key={row.key}>
                {row.href && !row.onRegenerate ? (
                  <Link href={row.href} className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition hover:-translate-y-0.5 ${r.item}`}>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      {leftContent}
                      {row.details?.map((detail) => <span key={detail} className="text-[11px] leading-snug text-muted-foreground">{detail}</span>)}
                    </div>
                    {rightContent}
                  </Link>
                ) : (
                  <div className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm ${r.item}`}>
                    {row.href ? (
                      <Link href={row.href} className="min-w-0 flex-1 transition hover:opacity-80">
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          {leftContent}
                          {row.details?.map((detail) => <span key={detail} className="text-[11px] leading-snug text-muted-foreground">{detail}</span>)}
                        </div>
                      </Link>
                    ) : (
                      leftContent
                    )}
                    {rightContent}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="rounded-xl border border-dashed border-[var(--edge)] p-4 text-center text-sm text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}
