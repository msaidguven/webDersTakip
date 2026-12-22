'use client';

// Öğretmen Çalışma Paneli (2026-12-22): gerçek verilere dayalı modern öğretmen anasayfası.
// Bölümler:
// 1) Kişiselleştirilmiş karşılama + günün tarihi + okul + öğretim haftası + ana eylemler
// 2) Genel durum göstergeleri (seçili ders, soru paketi, yazılı taslağı, indirilen kağıt)
// 3) Hızlı işlemler (6 temel araç + geri bildirim)
// 4) Çalışma masam: Kayıtlı yazılı taslakları + Bulut soru paketleri
// 5) Yaklaşan yazılılar (branş bazlı) + Son aktiviteler (gerçek işlem geçmişi)
// 6) Derslerim & Bu haftanın konuları (TeacherLessonsQuick)
// 7) Kurucu notu (kapatılabilir)
import Link from '@/app/src/components/AppLink';
import useSWR from 'swr';
import { useState, useSyncExternalStore } from 'react';
import {
  Activity,
  BookOpen,
  CalendarClock,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileDown,
  FileText,
  FolderKanban,
  Layers,
  MessageSquareHeart,
  MonitorPlay,
  Plus,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import { TeacherVerifiedBadge } from '@/app/src/components/teacher/TeacherVerifiedBadge';
import { FeedbackSheet } from '@/app/src/components/feedback/FeedbackSheet';
import { istanbulToday } from '@/app/src/lib/progressActivity';
import { daysUntil, formatExamDate } from '@/app/src/components/yazili/ExamCountdown';
import r from '@/app/src/components/robotic/robotic.module.css';
import { TeacherLessonsQuick } from './TeacherLessonsQuick';
import type { ThisWeekTopicItem } from '@/app/src/lib/homeHighlights';
import type { TeacherDashboardSummary } from '@/app/api/ogretmen/ozet/route';

const QUICK_ACTIONS = [
  { href: '/ogretmen/yazili', label: 'Yazılı Hazırla', desc: 'Kağıt & cevap anahtarı', icon: FileText },
  { href: '/ogretmen/paketler', label: 'Soru Paketlerim', desc: 'Karışık test & tahta', icon: FolderKanban },
  { href: '/yazili-sorulari', label: 'Yazılı Soruları', desc: 'Açık uçlu soru havuzu', icon: ClipboardList },
  { href: '/yillik-plan', label: 'Yıllık Plan', desc: 'Haftalık müfredat akışı', icon: CalendarDays },
  { href: '/ders-takip-cizelgesi', label: 'Takip Çizelgesi', desc: 'Kazanım takip tablosu', icon: Table2 },
  { href: '/simulasyonlar', label: 'Simülasyonlar', desc: 'Etkileşimli ders araçları', icon: MonitorPlay },
] as const;

const fetchTeacherSummary = async (): Promise<TeacherDashboardSummary> => {
  const res = await fetch('/api/ogretmen/ozet');
  if (!res.ok) throw new Error('Öğretmen özeti yüklenemedi');
  return (await res.json()) as TeacherDashboardSummary;
};

const FOUNDER_NOTE_DISMISS_KEY = 'dt-teacher-founder-note-v1';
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
  const [dismissedInSession, setDismissedInSession] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const noteDismissed =
    !isClient ||
    dismissedInSession ||
    (() => {
      try {
        return localStorage.getItem(FOUNDER_NOTE_DISMISS_KEY) === '1';
      } catch {
        return false;
      }
    })();

  const dismissNote = () => {
    setDismissedInSession(true);
    try {
      localStorage.setItem(FOUNDER_NOTE_DISMISS_KEY, '1');
    } catch {
      /* yok say */
    }
  };

  const drafts = summary?.drafts.slice(0, 4) ?? [];
  const questionSets = summary?.questionSets.slice(0, 4) ?? [];
  const activities = summary?.activities.slice(0, 5) ?? [];

  const upcoming = today
    ? (summary?.upcomingExams ?? [])
        .map((e) => ({ ...e, days: daysUntil(e.examDate, today) }))
        .filter((e) => e.days >= 0)
        .sort((a, b) => a.days - b.days)
        .slice(0, 4)
    : [];

  const stats = summary?.stats;

  return (
    <section aria-labelledby="ogretmen-baslik" className="flex flex-col gap-6">
      {/* 1) Kişiselleştirilmiş Karşılama Alanı */}
      <header className={`flex flex-col gap-5 rounded-[22px] p-5 sm:p-7 ${r.panel} ${r.hero}`}>
        <span className={r.scan} aria-hidden="true" />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className={`inline-flex items-center gap-1.5 ${r.label}`}>
                <span className={r.led} aria-hidden="true" />
                Öğretmen Paneli · {thisWeek.week}. öğretim haftası
              </span>
              {today && (
                <span className="text-xs font-medium text-muted-foreground">
                  · {formatTodayTr(today)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <h1 id="ogretmen-baslik" className={`text-[24px] leading-tight sm:text-3xl ${r.chrome}`}>
                {firstName ? `Merhaba, ${firstName} Hocam` : 'Merhaba Hocam'}
              </h1>
              {isVerified && <TeacherVerifiedBadge verified />}
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {summary?.schoolName ? (
                <>
                  <span className="font-semibold text-default">{summary.schoolName}</span> ·{' '}
                </>
              ) : null}
              Bugünkü ders içeriklerin, yazılı taslakların ve soru paketlerin tek çalışma alanında.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            <Link
              href="/ogretmen/paketler"
              className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold ${r.item} ${r.itemHover}`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Soru Paketi
            </Link>
            <Link
              href="/ogretmen/yazili"
              className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 sm:px-5 text-sm font-bold ${r.btnNeon} ${r.btnText}`}
            >
              Yazılı Hazırla
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 2) Genel Durum & İstatistikler (Gerçek hesap verileri) */}
        <div className="grid grid-cols-2 gap-2.5 pt-1 sm:gap-3 lg:grid-cols-4">
          <a
            href="#dersler"
            className={`group flex items-center justify-between gap-3 p-3.5 transition-transform hover:-translate-y-0.5 ${r.stat} ${r.itemHover}`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Seçili Ders</p>
              <p className={`mt-0.5 text-2xl ${r.statValue}`}>
                {isLoading ? '–' : (stats?.lessonCount ?? 0)}
              </p>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
              <BookOpen className="h-4 w-4" />
            </span>
          </a>

          <Link
            href="/ogretmen/paketler"
            className={`group flex items-center justify-between gap-3 p-3.5 transition-transform hover:-translate-y-0.5 ${r.stat} ${r.itemHover}`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Soru Paketi</p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className={`text-2xl ${r.statValue}`}>
                  {isLoading ? '–' : (stats?.setCount ?? 0)}
                </span>
                {!isLoading && (stats?.setQuestionCount ?? 0) > 0 && (
                  <span className="truncate text-[11px] font-medium text-muted-foreground">
                    · {stats?.setQuestionCount} soru
                  </span>
                )}
              </div>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
              <Layers className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/ogretmen/yazili"
            className={`group flex items-center justify-between gap-3 p-3.5 transition-transform hover:-translate-y-0.5 ${r.stat} ${r.itemHover}`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Yazılı Taslağı</p>
              <p className={`mt-0.5 text-2xl ${r.statValue}`}>
                {isLoading ? '–' : (stats?.draftCount ?? 0)}
              </p>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
              <FileText className="h-4 w-4" />
            </span>
          </Link>

          <div className={`flex items-center justify-between gap-3 p-3.5 ${r.stat}`}>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">İndirilen Kağıt</p>
              <p className={`mt-0.5 text-2xl ${r.statValue}`}>
                {isLoading ? '–' : (stats?.downloadCount ?? 0)}
              </p>
            </div>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
              <FileDown className="h-4 w-4" />
            </span>
          </div>
        </div>

        {summaryError && (
          <p role="alert" className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Özet veriler şu an yüklenemedi; sayfa yenilendiğinde tekrar denenecek.
          </p>
        )}
      </header>

      {/* 3) Hızlı İşlemler */}
      <section aria-labelledby="hizli-erisim-baslik" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="hizli-erisim-baslik" className={`text-lg font-bold text-default ${r.display}`}>
            Hızlı İşlemler
          </h2>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${r.btnGhost}`}
          >
            <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
            Görüş / Öneri
          </button>
        </div>

        <nav aria-label="Öğretmen hızlı işlemleri" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK_ACTIONS.map(({ href, label, desc, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`group flex flex-col gap-2.5 rounded-2xl p-3.5 transition-transform hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${r.chipBox}`} aria-hidden="true">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center justify-between gap-1 text-sm font-bold text-default group-hover:text-[var(--neon)]">
                  <span className="truncate">{label}</span>
                  <ChevronRight className={`h-3.5 w-3.5 shrink-0 text-muted-foreground ${r.groupHoverAccent}`} aria-hidden="true" />
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{desc}</span>
              </span>
            </Link>
          ))}
        </nav>
      </section>

      {/* 4) Çalışma Masam: Yazılı Taslaklarım & Soru Paketlerim */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <section aria-labelledby="taslaklar-baslik" className={`flex flex-col gap-3 rounded-[22px] p-5 ${r.panel}`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="taslaklar-baslik" className="flex items-center gap-2 text-sm font-bold text-default">
              <FileText className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
              Yazılı Taslaklarım
            </h2>
            <Link href="/ogretmen/yazili" className={`text-xs font-semibold hover:underline ${r.accent}`}>
              Yazılı paneli
            </Link>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-2" aria-busy="true" aria-label="Yazılı taslakları yükleniyor">
              <div className={`h-14 animate-pulse rounded-xl ${r.item}`} />
              <div className={`h-14 animate-pulse rounded-xl ${r.item}`} />
            </div>
          ) : drafts.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {drafts.map((d) => (
                <li key={d.examId}>
                  <Link
                    href={`/ogretmen/yazili?yazili=${d.examId}`}
                    className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${r.item}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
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
            <div className={`flex flex-col items-start gap-2.5 rounded-2xl p-4 ${r.item}`}>
              <p className="text-sm font-semibold text-default">Henüz kayıtlı yazılı taslağın yok</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Branşındaki yazılı havuzundan soru seçip kağıdını oluşturduğunda taslağın hesabında saklanır.
              </p>
              <Link
                href="/ogretmen/yazili"
                className={`mt-0.5 inline-flex min-h-9 items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
              >
                İlk yazılı taslağını oluştur
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>

        <section aria-labelledby="paketler-baslik" className={`flex flex-col gap-3 rounded-[22px] p-5 ${r.panel}`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="paketler-baslik" className="flex items-center gap-2 text-sm font-bold text-default">
              <FolderKanban className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
              Soru Paketlerim
            </h2>
            <Link href="/ogretmen/paketler" className={`text-xs font-semibold hover:underline ${r.accent}`}>
              Tüm paketler
            </Link>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-2" aria-busy="true" aria-label="Soru paketleri yükleniyor">
              <div className={`h-14 animate-pulse rounded-xl ${r.item}`} />
              <div className={`h-14 animate-pulse rounded-xl ${r.item}`} />
            </div>
          ) : questionSets.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {questionSets.map((s) => {
                const scope = [s.gradeName, s.lessonName].filter(Boolean).join(' · ');
                return (
                  <li key={s.id}>
                    <Link
                      href="/ogretmen/paketler"
                      className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${r.item}`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
                          <Layers className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-default">{s.title}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {scope ? `${scope} · ` : ''}
                            {s.questionCount} soru
                            {isClient ? ` · ${formatRelativeTr(s.updatedAt)}` : ''}
                          </span>
                        </span>
                      </span>
                      <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground ${r.groupHoverAccent}`} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className={`flex flex-col items-start gap-2.5 rounded-2xl p-4 ${r.item}`}>
              <p className="text-sm font-semibold text-default">Henüz bulut soru paketin yok</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Farklı soru tiplerinden karışık paketler hazırlayıp PDF/Word alabilir veya akıllı tahtada açabilirsin.
              </p>
              <Link
                href="/ogretmen/paketler"
                className={`mt-0.5 inline-flex min-h-9 items-center gap-1 text-xs font-bold hover:underline ${r.accent}`}
              >
                İlk soru paketini oluştur
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* 5) Yaklaşan Yazılılar & Son Aktiviteler */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <section aria-labelledby="brans-yazililar" className={`flex flex-col gap-3 rounded-[22px] p-5 ${r.panel}`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="brans-yazililar" className="flex items-center gap-2 text-sm font-bold text-default">
              <CalendarClock className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
              Yaklaşan Yazılılar
            </h2>
            <Link href="/yazili-sorulari" className={`text-xs font-semibold hover:underline ${r.accent}`}>
              Yazılı takvimi
            </Link>
          </div>

          {isLoading ? (
            <div className={`h-24 animate-pulse rounded-xl ${r.item}`} aria-busy="true" aria-label="Yaklaşan yazılılar yükleniyor" />
          ) : upcoming.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {upcoming.map((e) => (
                <li key={e.id}>
                  <Link
                    href={`/ogretmen/yazili?yazili=${e.id}`}
                    className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${r.item}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className={`flex h-10 w-11 shrink-0 flex-col items-center justify-center leading-none ${r.chipBox}`} aria-hidden="true">
                        {e.days === 0 ? (
                          <b className="text-[11px]">Bugün</b>
                        ) : e.days === 1 ? (
                          <b className="text-[11px]">Yarın</b>
                        ) : (
                          <>
                            <b className="text-sm">{e.days}</b>
                            <span className="text-[10px]">gün</span>
                          </>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-default">
                          {e.gradeName} {e.lessonName} · {e.label}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {formatExamDate(e.examDate)}
                        </span>
                      </span>
                    </span>
                    <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground ${r.groupHoverAccent}`} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className={`rounded-2xl p-4 text-xs leading-relaxed text-muted-foreground ${r.item}`}>
              Seçili branşlarında yaklaşan tarihli yazılı bulunmuyor. Ders seçimini aşağıdan güncelleyebilirsin.
            </div>
          )}
        </section>

        <section aria-labelledby="son-aktiviteler-baslik" className={`flex flex-col gap-3 rounded-[22px] p-5 ${r.panel}`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="son-aktiviteler-baslik" className="flex items-center gap-2 text-sm font-bold text-default">
              <Activity className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
              Son Aktiviteler
            </h2>
            <span className="text-[11px] font-medium text-muted-foreground">Gerçek hesap geçmişi</span>
          </div>

          {isLoading ? (
            <div className={`h-24 animate-pulse rounded-xl ${r.item}`} aria-busy="true" aria-label="Son aktiviteler yükleniyor" />
          ) : activities.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {activities.map((act) => {
                const Icon = act.kind === 'download' ? FileDown : act.kind === 'set' ? FolderKanban : FileText;
                return (
                  <li key={act.id}>
                    <Link
                      href={act.href}
                      className={`group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 ${r.item}`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${r.chipBox}`} aria-hidden="true">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-default">{act.title}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {act.subtitle}
                            {isClient ? ` · ${formatRelativeTr(act.at)}` : ''}
                          </span>
                        </span>
                      </span>
                      <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground ${r.groupHoverAccent}`} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className={`flex items-start gap-3 rounded-2xl p-4 ${r.item}`}>
              <Sparkles className={`mt-0.5 h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                Henüz kayıtlı bir işlemin yok. Yazılı kağıdı indirdiğinde, taslak kaydettiğinde veya soru paketi oluşturduğunda son işlemlerin burada görünecek.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* 6) Derslerim & Bu Haftanın Konuları */}
      <TeacherLessonsQuick grades={grades} thisWeek={thisWeek} />

      {/* 7) Kurucu Notu (kapatılabilir) */}
      {!noteDismissed && (
        <aside
          aria-label="Kurucu notu"
          className={`flex flex-col gap-3 rounded-[22px] p-5 sm:flex-row sm:items-center sm:justify-between ${r.panel}`}
        >
          <div className="flex items-start gap-3.5">
            <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${r.chipBox}`} aria-hidden="true">
              <MessageSquareHeart className="h-5 w-5" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className={r.label}>Kurucu notu · Birlikte geliştirelim</p>
              <p className="text-sm leading-relaxed text-default">
                {firstName ? `Merhaba ${firstName} Hocam — ` : 'Merhaba Hocam — '}
                Ders Takip henüz yeni ve siteyi doğrudan öğretmenlerimizin gözüyle şekillendirmek istiyorum. Yazılı aracında, kazanım uyumunda veya konu anlatımlarında{' '}
                <span className="font-semibold">“keşke şu da olsa”</span> ya da{' '}
                <span className="font-semibold">“burası eksik/hatalı”</span> dediğiniz ne varsa tek tıkla yazabilirsiniz; her mesajı bizzat okuyorum.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold sm:text-sm ${r.btnGhost}`}
            >
              Görüş / Öneri Yaz
            </button>
            <button
              type="button"
              onClick={dismissNote}
              aria-label="Kurucu notunu gizle"
              title="Gizle"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:text-default"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      )}

      <FeedbackSheet
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        variant="teacher"
        source="teacher_home"
        isAuthenticated
        onSubmitted={dismissNote}
      />
    </section>
  );
}
