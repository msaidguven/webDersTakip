'use client';

// Admin anasayfası (2026-10-22). "Acil uyarılar" yalnız admin'in bir şey yapması gereken durumları gösterir;
// ilk kaynak onay bekleyen öğretmenler (/api/admin/alerts), satırdan onaylanır.
// "Öğrenci / Öğretmen anasayfası" düğmeleri header'daki rol menüsüyle aynı seçimi yapar (lib/viewAs.ts):
// admin'in kendi hesabıyla, değiştirilene kadar her sayfada o rolde görünüm.
import { useCallback, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { BellRing, Check, Clock, GraduationCap, LayoutDashboard, MessageSquareHeart, Presentation, UserCheck, Video, X } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import r from '@/app/src/components/robotic/robotic.module.css';
import { CollapsibleAdminSection } from './CollapsibleAdminSection';
import { AdminYaziliUsage } from './AdminYaziliUsage';
import { AdminDownloadStats } from './AdminDownloadStats';
import { AdminContentUsage } from './AdminContentUsage';
import { AdminInteractiveLessons } from './AdminInteractiveLessons';
import { GradeSelectSection, ThisWeekByGradeSection } from './GradeSelectPanel';
import { ADMIN_WEEK_CACHE_STORAGE_KEY, clearAdminWeekCache, getTopicsForWeekByGrade } from '@/app/src/lib/weekTopics';
import { findTopicVideoPreview } from '@/app/src/video-preview/topicVideoRegistry';
import { findNewVideoEntryByTopicRoute } from '@/app/src/videos/registry';
import type { Grade } from '@/app/src/models/homeTypes';
import type { HomeGradeSection } from '@/app/src/lib/homeStats';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';

export type HomePreview = 'student' | 'teacher';

const card = `rounded-[22px] ${r.panel}`;

type PendingTeacher = { id: string; name: string; email: string | null; emailVerified: boolean; signedUpAt: string | null; school: string | null; lessons: string[] };

function daysAgo(iso: string | null): string {
  if (!iso) return '';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return days <= 0 ? 'bugün' : `${days} gün önce`;
}

function AlertsSection() {
  const [loading, setLoading] = useState(false);
  const [teachers, setTeachers] = useState<PendingTeacher[] | null>(null);
  const [feedbackAlert, setFeedbackAlert] = useState<{ total: number; teacher: number }>({ total: 0, teacher: 0 });
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [approved, setApproved] = useState<string | null>(null);

  // Tasarruflu yapı: anasayfa açılışında 0 istek; yalnızca admin "Göster"e tıklayınca çekilir.
  const loadAlerts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/alerts');
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error || 'Uyarılar yüklenemedi');
      } else {
        setTeachers(data.pendingTeachers ?? []);
        setFeedbackAlert({ total: data.newFeedback ?? 0, teacher: data.newTeacherFeedback ?? 0 });
      }
    } catch {
      setError('Uyarılar yüklenemedi');
    } finally {
      setLoading(false);
    }
  }, []);

  async function approve(t: PendingTeacher) {
    if (!window.confirm(`${t.name} öğretmen olarak onaylansın mı?`)) return;
    setBusyId(t.id);
    setError(null);
    const res = await fetch('/api/admin/teachers/approve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: t.id }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);
    setBusyId(null);
    if (!res?.ok) {
      setError(data?.error || 'Onaylanamadı');
      return;
    }
    setTeachers((list) => list?.filter((x) => x.id !== t.id) ?? null);
    setApproved(t.name);
  }

  const totalAlerts = teachers !== null ? teachers.length + feedbackAlert.total : 0;

  return (
    <CollapsibleAdminSection
      id="uyarilar"
      icon={<BellRing className="h-5 w-5" aria-hidden="true" />}
      title="Acil uyarılar"
      summary="Öğretmen onayları ve okunmamış geri bildirimler — tıklayınca yüklenir."
      badge={
        teachers !== null && totalAlerts > 0 ? (
          <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">{totalAlerts}</span>
        ) : undefined
      }
      onFirstOpen={loadAlerts}
    >
      <div className="flex flex-col gap-3">
          {approved && (
            <p role="status" className="flex items-center gap-1.5 text-sm font-semibold text-emerald-500">
              <Check className="h-4 w-4" aria-hidden="true" /> {approved} onaylandı, kendisine bildirim gitti.
            </p>
          )}
          {error && <p role="alert" className="text-sm font-semibold text-red-500">{error}</p>}
          {feedbackAlert.total > 0 && (
            <div className={`flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between ${r.item}`}>
              <div className="flex items-start gap-3 text-sm">
                <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.chipBox}`} aria-hidden="true">
                  <MessageSquareHeart className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-default">
                    {feedbackAlert.total} okunmamış geri bildirim var
                    {feedbackAlert.teacher > 0 && (
                      <span className="ml-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {feedbackAlert.teacher} öğretmen
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Öğretmen, öğrenci ve iletişim sayfası mesajlarını inceleyip yanıtlayabilirsin.</p>
                </div>
              </div>
              <Link
                href="/admin/geri-bildirimler"
                className={`inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl px-4 text-sm font-bold ${r.btnNeon}`}
              >
                Mesajları Gör
              </Link>
            </div>
          )}
          {loading || (teachers === null && !error) ? (
            <div className={`h-16 animate-pulse rounded-xl ${r.item}`} aria-hidden="true" />
          ) : teachers && teachers.length > 0 ? (
            <div className="flex flex-col gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-default">
                <UserCheck className="h-4 w-4" aria-hidden="true" /> Onay bekleyen öğretmenler
              </h3>
              <ul className="flex flex-col gap-2">
                {teachers.map((t) => (
                  <li key={t.id} className={`flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between ${r.item}`}>
                    <div className="min-w-0 text-sm">
                      <p className="font-bold text-default">
                        {t.name} <span className="font-normal text-muted-foreground">· {daysAgo(t.signedUpAt)}</span>
                      </p>
                      <p className="truncate text-muted-foreground">
                        {t.email ?? 'e-posta yok'}
                        <span className={t.emailVerified ? 'text-emerald-500' : 'text-amber-500'}> · {t.emailVerified ? 'doğrulandı' : 'e-posta doğrulanmadı'}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.lessons.length ? t.lessons.join(', ') : 'Branş seçmemiş'}
                        {` · ${t.school || 'okul belirtmemiş'}`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => approve(t)}
                      disabled={busyId !== null || !t.emailVerified}
                      title={t.emailVerified ? undefined : 'E-postası doğrulanınca onaylanabilir'}
                      className={`inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold disabled:opacity-50 ${r.btnNeon}`}
                    >
                      {busyId === t.id ? 'Onaylanıyor…' : 'Onayla'}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">Şüpheli hesaplar için Admin paneli → Üyeler.</p>
            </div>
          ) : (
            !error &&
            feedbackAlert.total === 0 && (
              <p className="rounded-xl border border-dashed border-[var(--edge)] p-5 text-center text-sm text-muted-foreground">
                Şu an gösterilecek uyarı yok.
              </p>
            )
          )}
      </div>
    </CollapsibleAdminSection>
  );
}

// Admin için hafta değiştirmeli "Okulda bu hafta" kartı:
// Cloud Run CPU ve anasayfa ISR yükünü artırmamak için ek haftalar yalnızca admin
// tıkladığında doğrudan tarayıcıdan Supabase'e sorulur; hem oturum içi Map'te hem de
// localStorage'da (48 saat TTL) önbelleklenir ki sayfa yenilense/konu açıp dönülse bile
// tekrar Supabase sorgusu atılmasın.
const WEEK_CACHE_TTL_MS = 48 * 60 * 60 * 1000;

type StoredWeekCache = {
  publishedKeys?: string[];
  weeks: Record<string, { savedAt: number; byGradeId: Record<string, ThisWeekTopicItem[]> }>;
};

function readWeekCache(): StoredWeekCache {
  try {
    const raw = window.localStorage.getItem(ADMIN_WEEK_CACHE_STORAGE_KEY);
    if (!raw) return { weeks: {} };
    const parsed = JSON.parse(raw) as StoredWeekCache;
    if (!parsed || typeof parsed !== 'object' || !parsed.weeks) return { weeks: {} };
    return parsed;
  } catch {
    return { weeks: {} };
  }
}

function writeWeekCache(next: StoredWeekCache) {
  try {
    window.localStorage.setItem(ADMIN_WEEK_CACHE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Gizli sekme veya kota doluysa sessizce geç; bellek içi önbellek çalışmaya devam eder.
  }
}

function AdminWeekTopicsCard({
  grades,
  thisWeek,
}: {
  grades: Grade[];
  thisWeek: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
}) {
  const [selectedWeek, setSelectedWeek] = useState(thisWeek.week);
  const [overrideData, setOverrideData] = useState<{
    week: number;
    byGradeId: Record<string, ThisWeekTopicItem[]>;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cacheRef = useRef<Map<number, Record<string, ThisWeekTopicItem[]>>>(new Map());
  const publishedKeysRef = useRef<Set<string> | null>(null);
  const reqIdRef = useRef(0);

  const activeData =
    overrideData && overrideData.week === selectedWeek
      ? overrideData
      : selectedWeek === thisWeek.week
        ? thisWeek
        : { week: selectedWeek, byGradeId: {} };

  const loadWeek = useCallback(async (target: number, forceRefresh = false) => {
    const week = Math.max(1, Math.min(38, target));
    setSelectedWeek(week);
    setError(null);

    if (forceRefresh) {
      clearAdminWeekCache();
      cacheRef.current.clear();
    } else {
      if (week === thisWeek.week) {
        reqIdRef.current += 1;
        setLoading(false);
        setOverrideData(null);
        return;
      }

      const memCached = cacheRef.current.get(week);
      if (memCached) {
        reqIdRef.current += 1;
        setLoading(false);
        setOverrideData({ week, byGradeId: memCached });
        return;
      }

      const stored = readWeekCache();
      const entry = stored.weeks[String(week)];
      if (entry && Date.now() - entry.savedAt < WEEK_CACHE_TTL_MS) {
        if (!publishedKeysRef.current && stored.publishedKeys?.length) {
          publishedKeysRef.current = new Set(stored.publishedKeys);
        }
        cacheRef.current.set(week, entry.byGradeId);
        reqIdRef.current += 1;
        setLoading(false);
        setOverrideData({ week, byGradeId: entry.byGradeId });
        return;
      }
    }

    const reqId = ++reqIdRef.current;
    setLoading(true);
    try {
      const supabase = createClient();
      const { byGradeId, publishedKeys } = await getTopicsForWeekByGrade(
        supabase,
        week,
        forceRefresh ? null : publishedKeysRef.current,
      );
      publishedKeysRef.current = publishedKeys;
      cacheRef.current.set(week, byGradeId);

      const stored = readWeekCache();
      const now = Date.now();
      const weeks: StoredWeekCache['weeks'] = {};
      for (const [k, v] of Object.entries(stored.weeks)) {
        if (now - v.savedAt < WEEK_CACHE_TTL_MS) weeks[k] = v;
      }
      weeks[String(week)] = { savedAt: now, byGradeId };
      writeWeekCache({ publishedKeys: Array.from(publishedKeys), weeks });

      if (reqId === reqIdRef.current) {
        setOverrideData({ week, byGradeId });
        setLoading(false);
      }
    } catch {
      if (reqId === reqIdRef.current) {
        setLoading(false);
        setError('Konular yüklenemedi.');
      }
    }
  }, [thisWeek.week]);

  const handleSelectWeek = useCallback((target: number) => loadWeek(target, false), [loadWeek]);
  const handleRefreshWeek = useCallback((target: number) => loadWeek(target, true), [loadWeek]);

  // Sadece admin görünümünde 3 durumlu rozet:
  // - Yeşil: Canlıda video var (yayınlanmış yeni video_lessons, bölüm video_url veya eski registry)
  // - Sarı/Kehribar: Yeni sistemde taslak (draft) veya yerelde hazır (has_local_video=true)
  // - Kırmızı: Video yok
  const renderVideoBadge = useCallback((topic: ThisWeekTopicItem) => {
    const isLiveVideo = Boolean(topic.hasVideo || findTopicVideoPreview(topic.href));
    const hasNewDraft = !isLiveVideo && Boolean(topic.href && findNewVideoEntryByTopicRoute(topic.href));
    const isLocalReady = !isLiveVideo && (Boolean(topic.hasLocalVideo) || hasNewDraft);
    const label = isLiveVideo
      ? 'Video var (canlıda)'
      : hasNewDraft
        ? 'Yeni video taslakta (yayın bekliyor)'
        : isLocalReady
          ? 'Video hazır (push bekliyor)'
          : 'Video yok';
    const tone = isLiveVideo
      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
      : isLocalReady
        ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
        : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400';

    return (
      <span
        title={label}
        aria-label={label}
        className={`inline-flex shrink-0 items-center gap-0.5 rounded-full border px-1.5 py-0.5 ${tone}`}
      >
        <Video className="h-3.5 w-3.5" aria-hidden="true" />
        {isLiveVideo ? (
          <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
        ) : isLocalReady ? (
          <Clock className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
        ) : (
          <X className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
        )}
      </span>
    );
  }, []);

  return (
    <ThisWeekByGradeSection
      grades={grades}
      thisWeek={activeData}
      renderTopicBadge={renderVideoBadge}
      wide
      weekNav={{
        currentWeek: thisWeek.week,
        selectedWeek,
        minWeek: 1,
        maxWeek: 38,
        loading,
        error,
        onSelectWeek: handleSelectWeek,
        onRefreshWeek: handleRefreshWeek,
      }}
    />
  );
}

export function AdminHome({
  firstName,
  onPreview,
  grades,
  gradeSections,
  thisWeek,
}: {
  firstName: string | null;
  onPreview: (view: HomePreview) => void;
  grades: Grade[];
  gradeSections: Record<string, HomeGradeSection>;
  thisWeek: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
}) {
  return (
    <section aria-labelledby="admin-baslik" className="flex flex-col gap-6">
      <div className={`flex flex-col gap-5 p-5 sm:p-7 ${card} ${r.hero}`}>
        <span className={r.scan} aria-hidden="true" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={r.label}>Yönetim</p>
            <h1 id="admin-baslik" className={`mt-1 text-[26px] leading-tight sm:text-3xl ${r.chrome}`}>
              {firstName ? `Merhaba, ${firstName}` : 'Merhaba'}
            </h1>
          </div>
          <Link href="/admin" className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold ${r.btnNeon} ${r.btnText}`}>
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Admin paneli
          </Link>
        </div>
        <div className={`flex flex-col gap-2 border-t pt-5 ${r.divider}`}>
          <p className="text-sm text-muted-foreground">Anasayfayı kullanıcıların gördüğü gibi gör:</p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button type="button" onClick={() => onPreview('student')} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold hover:-translate-y-0.5 ${r.item}`}>
              <span className={`h-9 w-9 shrink-0 ${r.chipBox}`}><GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" /></span>
              Öğrenci anasayfası
            </button>
            <button type="button" onClick={() => onPreview('teacher')} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold hover:-translate-y-0.5 ${r.item}`}>
              <span className={`h-9 w-9 shrink-0 ${r.chipBox}`}><Presentation className="h-[18px] w-[18px]" aria-hidden="true" /></span>
              Öğretmen anasayfası
            </button>
          </div>
        </div>
      </div>

      {grades.length > 0 && (
        <>
          <AdminWeekTopicsCard grades={grades} thisWeek={thisWeek} />
          <GradeSelectSection grades={grades} gradeSections={gradeSections} />
        </>
      )}

      <AlertsSection />
      <AdminYaziliUsage />
      <AdminDownloadStats />
      <AdminInteractiveLessons />
      <AdminContentUsage />
    </section>
  );
}
