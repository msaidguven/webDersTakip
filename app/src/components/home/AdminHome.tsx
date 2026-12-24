'use client';

// Admin anasayfası (2026-10-22). "Acil uyarılar" yalnız admin'in bir şey yapması gereken durumları gösterir;
// ilk kaynak onay bekleyen öğretmenler (/api/admin/alerts), satırdan onaylanır.
// "Öğrenci / Öğretmen anasayfası" düğmeleri header'daki rol menüsüyle aynı seçimi yapar (lib/viewAs.ts):
// admin'in kendi hesabıyla, değiştirilene kadar her sayfada o rolde görünüm.
import { useEffect, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { BellRing, Check, GraduationCap, LayoutDashboard, MessageSquareHeart, Presentation, UserCheck } from 'lucide-react';
import r from '@/app/src/components/robotic/robotic.module.css';
import { AdminYaziliUsage } from './AdminYaziliUsage';
import { AdminDownloadStats } from './AdminDownloadStats';
import { AdminContentUsage } from './AdminContentUsage';
import { AdminInteractiveLessons } from './AdminInteractiveLessons';
import { GradeSelectSection, ThisWeekByGradeSection } from './GradeSelectPanel';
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
  const [teachers, setTeachers] = useState<PendingTeacher[] | null>(null);
  const [feedbackAlert, setFeedbackAlert] = useState<{ total: number; teacher: number }>({ total: 0, teacher: 0 });
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [approved, setApproved] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/alerts')
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        if (!res.ok) setError(data?.error || 'Uyarılar yüklenemedi');
        else {
          setTeachers(data.pendingTeachers ?? []);
          setFeedbackAlert({ total: data.newFeedback ?? 0, teacher: data.newTeacherFeedback ?? 0 });
        }
      })
      .catch(() => !cancelled && setError('Uyarılar yüklenemedi'));
    return () => {
      cancelled = true;
    };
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

  const totalAlerts = (teachers?.length ?? 0) + feedbackAlert.total;

  return (
    <section aria-labelledby="uyarilar" className={`flex flex-col gap-3 p-5 sm:p-7 ${card}`}>
      <h2 id="uyarilar" className="flex items-center gap-2 text-lg font-extrabold text-default">
        <BellRing className="h-5 w-5" aria-hidden="true" /> Acil uyarılar
        {totalAlerts > 0 && <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">{totalAlerts}</span>}
      </h2>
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
      {teachers === null && !error ? (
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
    </section>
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
  const hasThisWeek = grades.some((g) => (thisWeek.byGradeId[g.id] ?? []).length > 0);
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
        <div className={`grid grid-cols-1 items-start gap-5 lg:gap-6 ${hasThisWeek ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : ''}`}>
          <GradeSelectSection grades={grades} gradeSections={gradeSections} />
          {hasThisWeek && (
            <aside className="flex flex-col gap-4">
              <ThisWeekByGradeSection grades={grades} thisWeek={thisWeek} />
            </aside>
          )}
        </div>
      )}

      <AlertsSection />
      <AdminYaziliUsage />
      <AdminDownloadStats />
      <AdminInteractiveLessons />
      <AdminContentUsage />
    </section>
  );
}
