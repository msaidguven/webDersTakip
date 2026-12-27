'use client';

// Öğretmen Çalışma Paneli (sadeleştirildi):
// 1) Karşılama + okul + öğretim haftası + ana eylemler (Yazılı Hazırla, Soru Paketi, Görüş/Öneri)
// 2) 4 temel hızlı işlem (Yazılılar, Soru Paketlerim, Yıllık Plan, Takip Çizelgesi)
// 3) Çalışma Masam (Kayıtlı yazılı taslakları + Soru paketleri)
// 4) Derslerim & Bu haftanın konuları (TeacherLessonsQuick)
import Link from '@/app/src/components/AppLink';
import useSWR from 'swr';
import { useState, useSyncExternalStore } from 'react';
import {
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileText,
  MessageSquareHeart,
  Table2,
} from 'lucide-react';
import { TeacherVerifiedBadge } from '@/app/src/components/teacher/TeacherVerifiedBadge';
import { FeedbackSheet } from '@/app/src/components/feedback/FeedbackSheet';
import { istanbulToday } from '@/app/src/lib/progressActivity';
import r from '@/app/src/components/robotic/robotic.module.css';
import { TeacherLessonsQuick } from './TeacherLessonsQuick';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import type { TeacherDashboardSummary } from '@/app/api/ogretmen/ozet/route';

const QUICK_ACTIONS = [
  { href: '/yazili-sorulari', label: 'Yazılılar', desc: 'Soru seç & kâğıt indir', icon: ClipboardList },
  { href: '/yillik-plan', label: 'Yıllık Plan', desc: 'Haftalık müfredat akışı', icon: CalendarDays },
  { href: '/ders-takip-cizelgesi', label: 'Takip Çizelgesi', desc: 'Kazanım takip tablosu', icon: Table2 },
] as const;

const fetchTeacherSummary = async (): Promise<TeacherDashboardSummary> => {
  const res = await fetch('/api/ogretmen/ozet');
  if (!res.ok) throw new Error('Öğretmen özeti yüklenemedi');
  return (await res.json()) as TeacherDashboardSummary;
};

const noopSubscribe = () => () => {};

function formatTodayTr(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00+03:00`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
    timeZone: 'Europe/Istanbul',
  });
}

function formatRelativeTr(iso: string): string {
  const diffMs = Date.now() - Date.parse(iso);
  if (!Number.isFinite(diffMs) || diffMs < 0) return 'Az önce';
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return 'Az önce';
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} sa önce`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Dün';
  if (days < 7) return `${days} gün önce`;
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

export function TeacherHome({
  firstName,
  isVerified,
  grades,
  thisWeek,
}: {
  firstName: string | null;
  isVerified: boolean;
  grades: { id: string; slug?: string; name: string }[];
  thisWeek: { week: number; byGradeId: Record<string, ThisWeekTopicItem[]> };
}) {
  const { data: summary, error: summaryError, isLoading } = useSWR<TeacherDashboardSummary>(
    'teacher-home-summary',
    fetchTeacherSummary,
    { revalidateOnFocus: false }
  );

  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const today = isClient ? istanbulToday() : null;
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const drafts = summary?.drafts.slice(0, 4) ?? [];

  return (
    <section aria-labelledby="ogretmen-baslik" className="flex flex-col gap-5 sm:gap-6">
      {/* 1) Karşılama & Ana Eylemler */}
      <header className={`flex flex-col gap-4 rounded-[22px] p-5 sm:p-6 ${r.panel} ${r.hero}`}>
        <span className={r.scan} aria-hidden="true" />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className={`inline-flex items-center gap-1.5 ${r.label}`}>
                <span className={r.led} aria-hidden="true" />
                Öğretmen Paneli · {thisWeek.week}. hafta
              </span>
              {today && (
                <span className="text-xs font-medium text-muted-foreground">
                  · {formatTodayTr(today)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 id="ogretmen-baslik" className={`text-[22px] leading-tight sm:text-3xl ${r.chrome}`}>
                {firstName ? `Merhaba, ${firstName} Hocam` : 'Merhaba Hocam'}
              </h1>
              {isVerified && <TeacherVerifiedBadge verified />}
            </div>

            {summary?.schoolName && (
              <p className="text-sm font-medium text-muted-foreground">
                {summary.schoolName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${r.btnGhost}`}
            >
              <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
              Görüş / Öneri
            </button>
            <Link
              href="/yazili-sorulari"
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold ${r.btnNeon} ${r.btnText}`}
            >
              Yazılı Hazırla
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 2) 3 Temel Hızlı Erişim */}
        <nav aria-label="Öğretmen hızlı işlemleri" className={`grid grid-cols-1 gap-2.5 border-t pt-4 sm:grid-cols-3 ${r.divider}`}>
          {QUICK_ACTIONS.map(({ href, label, desc, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`group flex items-center gap-3 rounded-2xl p-3 transition-transform hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.chipBox}`} aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm font-bold text-default ${r.groupHoverAccent}`}>
                  {label}
                </span>
                <span className="block truncate text-[11px] text-muted-foreground">{desc}</span>
              </span>
            </Link>
          ))}
        </nav>

        {summaryError && (
          <p role="alert" className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Özet veriler şu an yüklenemedi; sayfa yenilendiğinde tekrar denenecek.
          </p>
        )}
      </header>

      {/* 3) Yazılı Taslaklarım */}
      <section aria-labelledby="taslaklar-baslik" className={`flex flex-col gap-3 rounded-[22px] p-5 ${r.panel}`}>
        <div className="flex items-center justify-between gap-3">
          <h2 id="taslaklar-baslik" className="flex items-center gap-2 text-sm font-bold text-default">
            <FileText className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
            Yazılı Taslaklarım
          </h2>
          <Link href="/yazili-sorulari" className={`text-xs font-semibold hover:underline ${r.accent}`}>
            Tüm yazılılar
          </Link>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-2" aria-busy="true" aria-label="Yazılı taslakları yükleniyor">
            <div className={`h-12 animate-pulse rounded-xl ${r.item}`} />
            <div className={`h-12 animate-pulse rounded-xl ${r.item}`} />
          </div>
        ) : drafts.length > 0 ? (
          <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
            {drafts.map((d) => (
              <li key={d.examId}>
                <Link
                  href={d.href}
                  className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${r.item} ${r.itemHover}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-default">{d.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {d.itemCount} soru seçili
                        {isClient ? ` · ${formatRelativeTr(d.updatedAt)}` : ''}
                      </span>
                    </span>
                  </span>
                  <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground ${r.groupHoverAccent}`} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className={`flex flex-col items-start gap-2 rounded-2xl p-4 ${r.item}`}>
            <p className="text-sm font-semibold text-default">Henüz kayıtlı yazılı taslağın yok</p>
            <Link
              href="/yazili-sorulari"
              className={`inline-flex items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
            >
              İlk yazılı taslağını oluştur
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* 4) Derslerim & Bu Haftanın Konuları */}
      <TeacherLessonsQuick grades={grades} thisWeek={thisWeek} />

      <FeedbackSheet
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        variant="teacher"
        source="teacher_home"
        isAuthenticated
      />
    </section>
  );
}
