// app/ders/Mufredatoverviewclient.tsx

'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import { MobileAppHeader } from '@/app/src/components/MobileAppHeader';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useTopicMastery } from '@/app/src/hooks/useTopicMastery';
import { useTopicContentProgress } from '@/app/src/hooks/useTopicContentProgress';
import { useTeacherLessonsManager } from '@/app/src/components/teacher/useTeacherLessonsManager';
import {
  TeacherGradesNavPanel,
  TeacherLessonsNavPanel,
} from '@/app/src/components/teacher/TeacherCurriculumSidebars';
import type { TopicMastery } from '@/app/src/lib/topicMastery';
import { mergeWeekSpans, weekLabel, type WeekRange } from '@/app/src/lib/kazanimPlan';
import { usesNewCurriculum } from '@/app/src/lib/curriculumModel';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Layers,
  ListChecks,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export type UnitTopic = {
  id: number;
  loId?: number;
  title: string;
  slug: string | null;
  sectionAnchor?: string | null;
  order_no: number;
  sectionId: number | null;
  sectionTitle: string | null;
  sectionOrder: number | null;
  questionCount?: number;
  hasContent?: boolean;
  heroImageUrl?: string | null;
  weekSpan?: WeekRange | null;
};

export type Unit = {
  id: number;
  title: string;
  slug: string | null;
  order_no: number;
  start_week: number | null;
  end_week: number | null;
  is_active?: boolean;
  topicCount?: number | null;
  topics?: UnitTopic[];
  questionCount?: number;
};

export type GradeLessonOption = {
  id: number;
  name: string;
  slug: string | null;
  icon: string | null;
};

export type GradeOption = {
  id: number;
  name: string;
  slug: string | null;
  icon?: string | null;
  // Bu sınıfta gösterilecek ders slug'ı — şu an açık olan ders o sınıfta VARSA aynısı,
  // yoksa o sınıfta gerçekten var olan başka bir ders (server'da hesaplanıyor, bkz.
  // page.tsx). Sınıf değiştirince asla ölü bir "Ders bulunamadı" linkine düşülmesin diye.
  lessonSlug?: string | null;
};

interface MufredatOverviewClientProps {
  gradeName: string;
  lessonName: string;
  lessonIcon?: string | null;
  gradeSlug: string | null;
  lessonSlug: string | null;
  gradeId: string;
  lessonId: string;
  units: Unit[];
  currentWeek: number;
  totalWeeks?: number;
  gradeLessons?: GradeLessonOption[];
  allGrades?: GradeOption[];
  children?: React.ReactNode;
}

// Görünüm: "robotik kontrol paneli" teması (2026-10-20, anasayfa/İlerlemem ile aynı; bkz. robotic).
const FRAME = `rounded-[22px] ${r.panel}`;

function academicYearLabel(): string {
  const now = new Date();
  const y = now.getFullYear();
  return now.getMonth() >= 7 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}


// useSearchParams() bir bileşeni statik/ISR render'da Suspense'e sokup client-only render'a
// zorluyor (Next kısıtlaması). Bunu, içeriğin TAMAMINI (bütün konu/ünite listesini) taşıyan
// ana bileşenin dışına, tek satırlık bu yardımcıya izole ediyoruz — böylece sayfa içeriği
// sunucuda/statik olarak tam üretilir, sadece URL'deki ?hafta= parametresi (varsa) hydration
// sonrası bir state güncellemesiyle uygulanır (bkz. page.tsx'teki not).
function SearchParamsSync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  React.useEffect(() => {
    onChange(new URLSearchParams(searchParams?.toString()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams?.toString()]);
  return null;
}

export default function MufredatOverviewClient({
  gradeName,
  lessonName,
  lessonIcon,
  gradeSlug,
  lessonSlug,
  gradeId,
  lessonId,
  units,
  currentWeek,
  gradeLessons = [],
  allGrades = [],
  children,
}: MufredatOverviewClientProps) {
  const router = useRouter();
  const { user } = useAuth();
  const role = useProfileRole();
  const isStudent = Boolean(user && role !== null && role !== 'teacher');
  const isTeacher = Boolean(user && role === 'teacher');
  const teacherCurriculum = useTeacherLessonsManager({
    enabled: isTeacher,
    currentGradeId: gradeId,
    currentGradeSlug: gradeSlug,
    currentLessonId: lessonId,
    currentLessonSlug: lessonSlug,
    allGrades,
  });
  const { data: mastery } = useTopicMastery();
  const { data: contentProgressMap } = useTopicContentProgress();

  const masteryByTopicId = useMemo(() => {
    const map = new Map<number, TopicMastery>();
    if (!mastery) return map;
    for (const lesson of mastery.lessons) {
      for (const unit of lesson.units) {
        for (const tp of unit.topics) {
          map.set(tp.id, tp);
        }
      }
    }
    return map;
  }, [mastery]);
  // useSearchParams() burada DEĞİL, SearchParamsSync (Suspense'e alınmış küçük bir alt
  // bileşen) içinde çağrılıyor — böylece bu bileşenin asıl içerik render'ı statik/ISR
  // kalabiliyor, sadece bu state hydration sonrası bir kez güncelleniyor (bkz. yukarıdaki
  // SearchParamsSync tanımı). currentWeek prop'u sunucunun hesapladığı VARSAYILAN; URL'de
  // ?hafta= varsa onu tercih ediyoruz.
  const [searchParams, setSearchParams] = useState<URLSearchParams>(() => new URLSearchParams());
  const [mobilePicker, setMobilePicker] = useState<'grade' | 'lesson' | null>(null);
  const mobilePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobilePicker) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (mobilePickerRef.current && !mobilePickerRef.current.contains(e.target as Node)) {
        setMobilePicker(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobilePicker(null);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobilePicker]);
  // Konu satırı artık akordeon DEĞİL, doğrudan konu anlatımına giden bir link (kullanıcının
  // 2026-09-25 kararı: "ünite ve konular iç içe girmiş"). Eski akordeon konuya ulaşmayı iki
  // tığa çıkarıyor, üstelik üniteyle aynı kartta iki farklı tıklama davranışı oluşturuyordu.
  const haftaParam = searchParams.get('hafta');
  const effectiveWeek = haftaParam ? parseInt(haftaParam, 10) || currentWeek : currentWeek;

  const goToWeek = (weekNo: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('hafta', String(weekNo));

    if (gradeSlug && lessonSlug) {
      router.push(`/${gradeSlug}/${lessonSlug}/icerik?${params.toString()}`);
    } else {
      params.set('sinif', gradeId);
      params.set('ders', lessonId);
      router.push(`/ders/icerik?${params.toString()}`);
    }
  };

  const changeLessonsHref = gradeSlug ? `/${gradeSlug}` : '/';

  const showLessonDropdown = !!gradeSlug && gradeLessons.filter((l) => l.slug).length > 1;
  const showGradeDropdown = allGrades.filter((g) => g.slug).length > 1;

  const totalTopics = units.reduce((sum, u) => sum + (u.topics?.length ?? u.topicCount ?? 0), 0);
  const totalQuestions = units.reduce((sum, u) => sum + (u.questionCount ?? 0), 0);

  return (
    <div className={`${roboticFontVars} ${r.root} antialiased`}>
      <Suspense fallback={null}>
        <SearchParamsSync onChange={setSearchParams} />
      </Suspense>

      {/* Mobil/Tablet uygulama üst çubuğu: ← Geri + Ders adı + sağda ders/sınıf değiştirici */}
      <div ref={mobilePickerRef} className="relative sticky top-0 z-40 lg:hidden">
        <MobileAppHeader
          title={lessonName}
          subtitle={`${gradeName} · ${units.length} ünite · ${totalTopics} konu`}
          backHref={changeLessonsHref}
          backLabel={`${gradeName} derslerine dön`}
          rightSlot={
            isTeacher ? undefined : (
              <>
                {showLessonDropdown ? (
                  <button
                    type="button"
                    onClick={() => setMobilePicker((prev) => (prev === 'lesson' ? null : 'lesson'))}
                    aria-expanded={mobilePicker === 'lesson'}
                    aria-haspopup="menu"
                    className={`inline-flex min-h-9 max-w-[125px] items-center gap-1 rounded-xl px-2.5 text-xs font-bold active:scale-[0.98] ${r.iconBtn} ${r.ink} ${mobilePicker === 'lesson' ? r.neonBorder : ''}`}
                  >
                    <span className="truncate">Dersler</span>
                    <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ${mobilePicker === 'lesson' ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    href={changeLessonsHref}
                    className={`flex min-h-9 shrink-0 items-center gap-1 px-2.5 rounded-xl text-xs font-bold ${r.iconBtn}`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Değiştir</span>
                  </Link>
                )}
                {!isStudent && showGradeDropdown && (
                  <button
                    type="button"
                    onClick={() => setMobilePicker((prev) => (prev === 'grade' ? null : 'grade'))}
                    aria-expanded={mobilePicker === 'grade'}
                    aria-haspopup="menu"
                    className={`inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-bold active:scale-[0.98] ${r.iconBtn} ${r.ink} ${mobilePicker === 'grade' ? r.neonBorder : ''}`}
                  >
                    <span className="truncate">{gradeName}</span>
                    <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ${mobilePicker === 'grade' ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </>
            )
          }
        />

        {mobilePicker === 'lesson' && showLessonDropdown && (
            <div
              role="menu"
              aria-label={isTeacher ? 'Derslerim' : `${gradeName} Dersleri`}
              className={`absolute left-3 right-3 top-full z-40 mt-1.5 overflow-y-auto max-h-[70vh] rounded-2xl border border-[var(--edge)] p-2.5 ${r.menu}`}
            >
              {isTeacher ? (
                <TeacherLessonsNavPanel
                  bare
                  lessons={teacherCurriculum.teacherLessons}
                  addableLessons={teacherCurriculum.addableLessons}
                  loading={teacherCurriculum.loading}
                  saving={teacherCurriculum.saving}
                  error={teacherCurriculum.error}
                  atLimit={teacherCurriculum.atLessonLimit}
                  isCurrentLessonSelected={teacherCurriculum.isCurrentLessonSelected}
                  currentLessonId={teacherCurriculum.currentLessonNum}
                  onAddLesson={teacherCurriculum.addLesson}
                  onRemoveLesson={teacherCurriculum.removeLesson}
                  onClearError={teacherCurriculum.clearError}
                  onNavigate={() => setMobilePicker(null)}
                />
              ) : (
                <div className="flex flex-col gap-0.5">
                  {gradeLessons.filter((l) => l.slug).map((l) => {
                    const active = l.slug === lessonSlug;
                    return (
                      <Link
                        key={l.id}
                        href={`/${gradeSlug}/${l.slug}`}
                        onClick={() => setMobilePicker(null)}
                        className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                          active ? r.navActive : 'text-default hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base leading-none shrink-0">{l.icon || '📘'}</span>
                          <span className="truncate">{l.name}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {mobilePicker === 'grade' && !isStudent && showGradeDropdown && (
            <div
              role="menu"
              aria-label={isTeacher ? 'Sınıflarım' : 'Sınıf Değiştir'}
              className={`absolute left-0 right-0 top-full z-40 mt-2 overflow-y-auto max-h-[70vh] rounded-2xl border border-[var(--edge)] p-2.5 ${r.menu}`}
            >
              {isTeacher ? (
                <TeacherGradesNavPanel
                  bare
                  grades={teacherCurriculum.teacherGrades}
                  addableGrades={teacherCurriculum.addableGrades}
                  loading={teacherCurriculum.loading}
                  saving={teacherCurriculum.saving}
                  error={teacherCurriculum.error}
                  isCurrentLessonSelected={teacherCurriculum.isCurrentLessonSelected}
                  onAddGrade={teacherCurriculum.addGrade}
                  onRemoveGrade={teacherCurriculum.removeGrade}
                  onClearError={teacherCurriculum.clearError}
                  onNavigate={() => setMobilePicker(null)}
                />
              ) : (
                <div className="flex flex-col gap-0.5">
                  {allGrades.filter((g) => g.slug).map((g) => {
                    const active = g.slug === gradeSlug;
                    const targetLessonSlug = g.lessonSlug ?? lessonSlug;
                    return (
                      <Link
                        key={g.id}
                        href={targetLessonSlug ? `/${g.slug}/${targetLessonSlug}` : `/${g.slug}`}
                        onClick={() => setMobilePicker(null)}
                        className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                          active ? r.navActive : 'text-default hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base leading-none shrink-0">{g.icon || '📘'}</span>
                          <span className="truncate">{g.name}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-6 pt-3 pb-4 sm:py-6">

        <div
          className={
            isStudent || isTeacher
              ? 'lg:grid lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_240px] xl:gap-6 lg:items-start'
              : 'lg:grid lg:grid-cols-[210px_minmax(0,1fr)_210px] xl:grid-cols-[240px_minmax(0,1fr)_240px] lg:gap-6 lg:items-start'
          }
        >

          {/* Ana İçerik */}
          <div className="min-w-0">

            {/* Ders başlığı — mobilde başlık üst barda (MobileAppHeader) olduğu için gizlenir, masaüstünde kokpit kartı. */}
            <div className={`${FRAME} ${r.hero} mb-3 hidden p-3 sm:mb-5 sm:p-5 lg:block`}>
              <span className={r.scan} aria-hidden="true" />
              <div className="relative flex items-center gap-3 sm:gap-5">
                <div className={`h-11 w-11 shrink-0 text-xl sm:h-[4.5rem] sm:w-[4.5rem] sm:text-4xl ${r.chipBox}`}>
                  {lessonIcon || '📘'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 hidden flex-wrap items-center gap-2 sm:flex">
                    <span className={`inline-flex items-center gap-2 ${r.label}`}>
                      <span className={r.led} aria-hidden="true" /> {gradeName}
                    </span>
                    <span className={`${r.badge}`}>{academicYearLabel()}</span>
                  </div>
                  {/* H1'de sınıf+ders+müfredat etiketi — 8 ve 12. sınıflar henüz yeni müfredata
                      geçmediği için bu 2 sınıfta "Yeni Müfredat" / TYMM yerine "MEB Müfredatı"
                      ve güncel MEB öğretim programı gösterilir. */}
                  {(() => {
                    const isNewCurriculum = usesNewCurriculum(gradeSlug || gradeName);
                    return (
                      <>
                        <h1 className="text-base leading-tight sm:text-3xl">
                          <span className={r.chrome}>{gradeName} {lessonName}</span>{' '}
                          <span className={`hidden sm:inline ${r.display} font-bold uppercase ${r.accent}`}>
                            {isNewCurriculum ? 'Yeni Müfredat' : 'MEB Müfredatı'}
                          </span>
                        </h1>
                        <p className={`mt-1 hidden text-sm sm:block ${r.muted}`}>
                          {isNewCurriculum
                            ? `${lessonName} dersi Türkiye Yüzyılı Maarif Modeli'ne (TYMM) uygun konu anlatımları, testler ve sorularla burada.`
                            : `${lessonName} dersi güncel MEB öğretim programına uygun konu anlatımları, testler ve sorularla burada.`}
                        </p>
                      </>
                    );
                  })()}
                  {/* Mobil tek satır özet şeridi */}
                  <div className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold sm:hidden ${r.muted}`}>
                    <span>{units.length} ünite</span>
                    <span aria-hidden="true">·</span>
                    <span>{totalTopics} konu</span>
                    <span aria-hidden="true">·</span>
                    {totalQuestions > 0 && gradeSlug && lessonSlug ? (
                      <Link
                        href={`/soru-bankasi/${gradeSlug}/${lessonSlug}`}
                        className={`inline-flex items-center gap-0.5 font-bold ${r.accent}`}
                      >
                        <span>{totalQuestions} soru</span>
                        <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span>{totalQuestions} soru</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative mt-6 hidden grid-cols-3 gap-3 sm:grid">
                {[
                  { icon: Layers, value: units.length, label: 'Ünite' },
                  { icon: BookOpen, value: totalTopics, label: 'Konu' },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label} className={`flex flex-col items-center justify-center gap-1 px-2 py-3 text-center ${r.stat}`}>
                    <Icon className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
                    <span className={`text-xl ${r.statValue}`}>{value}</span>
                    <span className={`${r.mono} whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.14em] ${r.muted}`}>{label}</span>
                  </div>
                ))}
                {totalQuestions > 0 && gradeSlug && lessonSlug ? (
                  <Link
                    href={`/soru-bankasi/${gradeSlug}/${lessonSlug}`}
                    className={`group flex flex-col items-center justify-center gap-1 px-2 py-3 text-center transition-transform hover:-translate-y-0.5 ${r.stat} ${r.itemHover}`}
                  >
                    <ListChecks className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
                    <span className={`text-xl ${r.statValue}`}>{totalQuestions}</span>
                    <span className={`inline-flex items-center justify-center gap-1 whitespace-nowrap ${r.mono} text-[10.5px] font-semibold uppercase tracking-[0.14em] ${r.accent}`}>
                      <span>Soru Bankası</span>
                      <ArrowRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ) : (
                  <div className={`flex flex-col items-center justify-center gap-1 px-2 py-3 text-center ${r.stat}`}>
                    <ListChecks className={`h-4 w-4 ${r.accent}`} aria-hidden="true" />
                    <span className={`text-xl ${r.statValue}`}>{totalQuestions}</span>
                    <span className={`${r.mono} whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.14em] ${r.muted}`}>Soru</span>
                  </div>
                )}
              </div>
            </div>

            {/* Ünite Kartları + 2 Satırlı Mini Konu Kartları */}
            {units.length > 0 ? (
              <div className="space-y-4">
                {units.map((unit, unitIdx) => {
                  const displayNo = unitIdx + 1;
                  const anchorId = unit.slug ?? `unit-${unit.id}`;
                  const topics = unit.topics ?? [];
                  const hasSectionGroups = topics.some((topic) => topic.sectionId != null);
                  const groupedTopics = new Map<number | null, {
                    title: string | null;
                    order: number | null;
                    items: { topic: UnitTopic; index: number }[];
                  }>();
                  topics.forEach((topic, index) => {
                    const key = topic.sectionId ?? null;
                    const group = groupedTopics.get(key) ?? {
                      title: topic.sectionTitle,
                      order: topic.sectionOrder,
                      items: [],
                    };
                    group.items.push({ topic, index });
                    groupedTopics.set(key, group);
                  });
                  const topicGroups = [...groupedTopics.entries()]
                    .sort(([aId, a], [bId, b]) => {
                      if (aId == null) return 1;
                      if (bId == null) return -1;
                      return (a.order ?? 999) - (b.order ?? 999);
                    })
                    .map(([sectionId, group]) => ({
                      id: sectionId == null ? 'unassigned' : `section-${sectionId}`,
                      order: group.order,
                      title: sectionId == null
                        ? (hasSectionGroups ? 'Diğer konular' : null)
                        : group.title,
                      items: group.items,
                    }));
                  // Ünitenin kendi haftası yoksa konularının haftaları birleştirilir (İlerlemem ders raporundaki gibi).
                  const topicWeeks = mergeWeekSpans(topics.map((t) => t.weekSpan));
                  const start = unit.start_week ?? topicWeeks?.start ?? null;
                  const end = unit.end_week ?? topicWeeks?.end ?? null;
                  const isCurrentUnit =
                    start != null && end != null && effectiveWeek >= start && effectiveWeek <= end;
                  const isDraftUnit = unit.is_active === false;

                  return (
                    <section
                      key={unit.id}
                      id={anchorId}
                      className={`${FRAME} scroll-mt-24 overflow-hidden ${
                        isDraftUnit ? 'bg-amber-50/40 dark:bg-amber-500/5' : ''
                      }`}
                    >
                      {/* Ünite Başlık Bandı */}
                      <div
                        className={
                          isTeacher
                            ? `border-b px-4 py-3.5 sm:px-5 sm:py-4 ${r.divider}`
                            : `flex flex-col gap-2.5 border-b px-4 py-3.5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-3 sm:px-5 sm:py-4 ${r.divider}`
                        }
                      >
                        <div className={`flex min-w-0 items-center gap-3 ${isTeacher ? 'w-full' : ''}`}>
                          <span className={`h-10 w-10 shrink-0 text-sm ${r.chipBox}`}>
                            {String(displayNo).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            {isTeacher ? (
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                  <span className={r.label}>{displayNo}. Ünite</span>
                                  {isCurrentUnit && (
                                    <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${r.mono} ${r.tint}`}>
                                      <span className={r.led} aria-hidden="true" />
                                      Bu Hafta
                                    </span>
                                  )}
                                  {isDraftUnit && (
                                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                                      Taslak
                                    </span>
                                  )}
                                </div>
                                {start != null && end != null && (
                                  <span className={`shrink-0 gap-1 whitespace-nowrap ${r.badge}`}>
                                    <Calendar className="h-3 w-3" aria-hidden="true" />
                                    Hafta {start}–{end}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={r.label}>{displayNo}. Ünite</span>
                                {isCurrentUnit && (
                                  <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${r.mono} ${r.tint}`}>
                                    <span className={r.led} aria-hidden="true" />
                                    Bu Hafta
                                  </span>
                                )}
                                {isDraftUnit && (
                                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                                    Taslak
                                  </span>
                                )}
                              </div>
                            )}
                            <h3 className={`mt-0.5 text-base sm:text-lg font-bold leading-snug text-balance ${r.display} ${r.ink}`}>
                              {!isDraftUnit && unit.slug && gradeSlug && lessonSlug ? (
                                <Link
                                  href={`/${gradeSlug}/${lessonSlug}/${unit.slug}`}
                                  className={`transition-colors ${r.hoverAccent}`}
                                >
                                  {unit.title}
                                </Link>
                              ) : (
                                unit.title
                              )}
                            </h3>
                          </div>
                        </div>

                        {/* Ünite Meta Rozetleri — öğretmen görünümünde hafta sağ üste alındı, konu/soru satırı kaldırıldı */}
                        {!isTeacher && (
                          <div className="flex flex-wrap items-center gap-1.5 pl-[52px] sm:shrink-0 sm:pl-0">
                            <span className={`gap-1.5 ${r.badge}`}>
                              {start != null && end != null && (
                                <>
                                  <Calendar className="h-3 w-3" aria-hidden="true" /> Hafta {start}–{end}
                                  <span>·</span>
                                </>
                              )}
                              <span className="normal-case">
                                {(!isDraftUnit && unit.slug && gradeSlug && lessonSlug) || !(unit.questionCount ?? 0)
                                  ? `${topics.length} konu`
                                  : `${topics.length} konu · ${unit.questionCount} soru`}
                              </span>
                            </span>
                            {!isDraftUnit && unit.slug && gradeSlug && lessonSlug && (unit.questionCount ?? 0) > 0 && (
                              <Link
                                href={`/soru-bankasi/${gradeSlug}/${lessonSlug}/${unit.slug}`}
                                aria-label={`${unit.title} ünitesi soru bankası (${unit.questionCount} soru)`}
                                className={`group/sb gap-1 transition-colors ${r.badge} ${r.hoverAccent}`}
                              >
                                <ListChecks className="h-3 w-3" aria-hidden="true" />
                                <span className="normal-case">{unit.questionCount} soru</span>
                                <ChevronRight
                                  className="h-3 w-3 transition-transform group-hover/sb:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Konular — tek sütun, ince ayırıcılı sade liste */}
                      {topics.length === 0 ? (
                        <div className={`px-4 py-3 text-xs sm:px-5 ${r.muted}`}>
                          Henüz konu eklenmemiş.
                        </div>
                      ) : (
                        <div>
                          {topicGroups.map((topicGroup, groupIndex) => (
                            <div key={topicGroup.id} className={groupIndex > 0 ? `border-t ${r.divider}` : ''}>
                              {topicGroup.title && (
                                <h4 className={`flex items-center gap-2.5 bg-[color-mix(in_srgb,var(--neon)_4%,transparent)] px-4 py-2.5 sm:px-5 ${r.ink}`}>
                                  {topicGroup.order != null && (
                                    <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-[10px] font-bold ${r.mono} ${r.tint}`}>
                                      {topicGroup.order}
                                    </span>
                                  )}
                                  <span className="text-xs font-semibold leading-snug tracking-normal sm:text-[13px]">
                                    {topicGroup.title}
                                  </span>
                                </h4>
                              )}
                              <div
                                className={
                                  isStudent
                                    ? 'grid grid-cols-1 gap-2 bg-zinc-100/80 p-2.5 dark:bg-black/20 sm:grid-cols-2 sm:gap-2.5 sm:p-3.5'
                                    : `divide-y ${r.divider}`
                                }
                              >
                          {topicGroup.items.map(({ topic, index: idx }) => {
                            const hasContent = topic.hasContent !== false;
                            const rowKey = topic.loId ? `${topic.id}-lo-${topic.loId}` : topic.id;
                            const anchor = topic.sectionAnchor ? `#${topic.sectionAnchor}` : '';
                            const topicHref = gradeSlug && lessonSlug && unit.slug && topic.slug
                              ? `/${gradeSlug}/${lessonSlug}/${unit.slug}/${topic.slug}${anchor}`
                              : null;
                            const isCurrentTopic =
                              topic.weekSpan != null &&
                              effectiveWeek >= topic.weekSpan.start &&
                              effectiveWeek <= topic.weekSpan.end;
                            const topicCode = `${displayNo}.${idx + 1}`;
                            const hasQuestions = (topic.questionCount ?? 0) > 0;

                            if (isStudent) {
                              const mt = masteryByTopicId.get(topic.id);
                              const cp = contentProgressMap?.[topic.id];
                              const solved = mt?.solved ?? 0;
                              const totalQ = mt?.total ?? topic.questionCount ?? 0;
                              const accuracyPct =
                                solved > 0 && mt?.correct != null
                                  ? Math.round((mt.correct / solved) * 100)
                                  : mt?.accuracy ?? null;
                              const correctCount =
                                solved > 0
                                  ? mt?.correct != null
                                    ? Math.min(solved, Math.max(0, mt.correct))
                                    : mt?.accuracy != null
                                      ? Math.round((mt.accuracy / 100) * solved)
                                      : 0
                                  : 0;
                              const wrongCount = Math.max(0, solved - correctCount);
                              const correctPct = totalQ > 0 ? Math.min(100, (correctCount / totalQ) * 100) : 0;
                              const wrongPct = totalQ > 0 ? Math.min(100 - correctPct, (wrongCount / totalQ) * 100) : 0;
                              const accuracyTextClass =
                                accuracyPct == null
                                  ? r.muted
                                  : accuracyPct >= 80
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : accuracyPct >= 60
                                      ? 'text-amber-600 dark:text-amber-400'
                                      : 'text-rose-600 dark:text-rose-400';

                              const cardBody = (
                                <>
                                  <div className="flex items-center justify-between gap-2">
                                    <span className={`text-[11px] font-bold ${r.mono} ${hasContent ? r.accent : r.muted}`}>
                                      Konu {topicCode}
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                      {topic.weekSpan && (
                                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${r.mono} ${r.tint}`}>
                                          {weekLabel(topic.weekSpan)}
                                        </span>
                                      )}
                                      {!hasContent ? (
                                        <span className={`rounded border px-1.5 py-0.5 text-[9.5px] font-semibold uppercase ${r.mono} ${r.divider} ${r.muted}`}>
                                          Yakında
                                        </span>
                                      ) : (
                                        <ChevronRight className={`h-3.5 w-3.5 opacity-45 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`} />
                                      )}
                                    </div>
                                  </div>

                                  <p className={`mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug sm:mt-1.5 sm:min-h-[2.5rem] sm:text-[14px] ${r.ink} ${hasContent ? 'transition-colors group-hover:text-[var(--neon)]' : 'opacity-80'}`}>
                                    {topic.title}
                                  </p>

                                  <div className="mt-2 sm:mt-2.5">
                                    <div className="mb-1 flex items-center justify-between gap-2 text-[10px] sm:mb-1.5 sm:text-[10.5px]">
                                      <span className="font-semibold text-muted-foreground tabular-nums">
                                        {solved > 0
                                          ? `${solved}/${totalQ} çözüldü`
                                          : totalQ === 0 && cp?.isCompleted
                                            ? 'Konu tamamlandı'
                                            : totalQ > 0
                                              ? 'Henüz çözülmedi'
                                              : 'Henüz başlanmadı'}
                                      </span>
                                      {solved > 0 && (
                                        <span className={`flex items-center gap-1.5 font-bold tabular-nums ${r.mono}`}>
                                          <span className="text-emerald-600 dark:text-emerald-400" title="Doğru">{correctCount}D</span>
                                          <span className="text-rose-600 dark:text-rose-400" title="Yanlış">{wrongCount}Y</span>
                                          {accuracyPct != null && (
                                            <span className={accuracyTextClass}>%{accuracyPct}</span>
                                          )}
                                        </span>
                                      )}
                                    </div>
                                    <div
                                      className="flex h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10 sm:h-2"
                                      role="img"
                                      aria-label={
                                        solved > 0
                                          ? `${correctCount} doğru, ${wrongCount} yanlış, ${Math.max(0, totalQ - solved)} çözülmemiş`
                                          : totalQ === 0 && cp?.isCompleted
                                            ? 'Konu tamamlandı'
                                            : 'Henüz çözülmedi'
                                      }
                                    >
                                      {solved > 0 ? (
                                        <>
                                          {correctPct > 0 && (
                                            <div
                                              className="h-full bg-emerald-500 transition-all duration-300"
                                              style={{ width: `${correctPct}%` }}
                                            />
                                          )}
                                          {wrongPct > 0 && (
                                            <div
                                              className="h-full bg-rose-500 transition-all duration-300"
                                              style={{ width: `${wrongPct}%` }}
                                            />
                                          )}
                                        </>
                                      ) : totalQ === 0 && cp?.isCompleted ? (
                                        <div className={`h-full w-full transition-all duration-300 ${r.fill}`} />
                                      ) : null}
                                    </div>
                                  </div>
                                </>
                              );

                              const cardClasses = `group relative flex flex-col justify-between rounded-xl border p-2.5 shadow-sm shadow-zinc-900/[0.04] transition-all dark:shadow-none sm:rounded-2xl sm:p-3.5 ${
                                isCurrentTopic
                                  ? 'border-[var(--neon)]/60 bg-[color-mix(in_srgb,var(--neon)_7%,var(--panel-solid))] shadow-[inset_3px_0_0_var(--neon)]'
                                  : `border-zinc-200 bg-[var(--panel-solid)] dark:border-white/15 ${solved > 0 ? 'border-l-[3px] border-l-[var(--neon)]' : ''} ${hasContent ? 'hover:-translate-y-0.5 hover:border-[var(--neon)]/60 hover:shadow-md' : 'opacity-65'}`
                              }`;

                              if (!hasContent) {
                                return (
                                  <div key={rowKey} className={cardClasses}>
                                    {cardBody}
                                  </div>
                                );
                              }

                              if (topicHref) {
                                return (
                                  <Link key={rowKey} href={topicHref} className={cardClasses}>
                                    {cardBody}
                                  </Link>
                                );
                              }

                              return (
                                <button
                                  key={rowKey}
                                  type="button"
                                  onClick={() => goToWeek(start ?? effectiveWeek)}
                                  className={`${cardClasses} text-left`}
                                >
                                  {cardBody}
                                </button>
                              );
                            }

                            const leftInner = (
                              <>
                                <span className={`w-8 shrink-0 text-xs font-bold ${r.mono} ${hasContent ? r.accent : r.muted}`}>
                                  {topicCode}
                                </span>
                                {topic.heroImageUrl && (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={topic.heroImageUrl}
                                    alt=""
                                    className="h-7 w-7 shrink-0 rounded-md border border-[var(--edge)] object-cover"
                                  />
                                )}
                              </>
                            );

                            const questionMeta = hasQuestions ? (
                              <span
                                className={`hidden sm:inline-flex shrink-0 whitespace-nowrap text-[11px] font-medium ${r.mono} ${r.muted}`}
                              >
                                {topic.questionCount} soru
                              </span>
                            ) : null;

                            const weekBadge = topic.weekSpan ? (
                              <span
                                className={`hidden sm:inline-flex shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-semibold ${r.mono} ${r.tint}`}
                              >
                                {weekLabel(topic.weekSpan)}
                              </span>
                            ) : null;

                            const mobileSubMeta = (topic.weekSpan || hasQuestions) ? (
                              <span className={`mt-0.5 block text-[11px] font-medium sm:hidden ${r.mono} ${r.muted}`}>
                                {[
                                  topic.weekSpan ? weekLabel(topic.weekSpan) : null,
                                  hasQuestions ? `${topic.questionCount} soru` : null,
                                ].filter(Boolean).join(' · ')}
                              </span>
                            ) : null;

                            if (!hasContent) {
                              return (
                                <div
                                  key={rowKey}
                                  className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3"
                                >
                                  <div className="flex min-w-0 flex-1 items-center gap-3">
                                    {leftInner}
                                    <span className={`min-w-0 flex-1 text-[14px] font-medium leading-snug ${r.ink}`}>
                                      {topic.title}
                                      {mobileSubMeta}
                                    </span>
                                  </div>
                                  <div className="flex shrink-0 items-center gap-2.5">
                                    {questionMeta}
                                    {weekBadge}
                                    <span className={`rounded border px-1.5 py-0.5 text-[9.5px] font-semibold uppercase ${r.mono} ${r.divider} ${r.muted}`}>
                                      Yakında
                                    </span>
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <div
                                key={rowKey}
                                className={`group relative flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3 transition-colors ${
                                  isCurrentTopic
                                    ? 'bg-[color-mix(in_srgb,var(--neon)_8%,transparent)] shadow-[inset_3px_0_0_var(--neon)]'
                                    : 'hover:bg-[color-mix(in_srgb,var(--panel-solid)_75%,transparent)]'
                                }`}
                              >
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                  {leftInner}
                                  {topicHref ? (
                                    <Link
                                      href={topicHref}
                                      className={`min-w-0 flex-1 text-[14px] sm:text-[14.5px] font-semibold leading-snug ${r.ink} transition-colors group-hover:text-[var(--neon)] after:absolute after:inset-0`}
                                    >
                                      {topic.title}
                                      {mobileSubMeta}
                                    </Link>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => goToWeek(start ?? effectiveWeek)}
                                      className={`min-w-0 flex-1 text-left text-[14px] sm:text-[14.5px] font-semibold leading-snug ${r.ink} transition-colors group-hover:text-[var(--neon)] after:absolute after:inset-0`}
                                    >
                                      {topic.title}
                                      {mobileSubMeta}
                                    </button>
                                  )}
                                </div>
                                <div className="flex shrink-0 items-center gap-2.5">
                                  {questionMeta}
                                  {weekBadge}
                                  <ChevronRight className={`h-4 w-4 shrink-0 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 ${r.accent}`} />
                                </div>
                              </div>
                            );
                          })}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className={`${FRAME} text-center py-12`}>
                <Sparkles className={`h-8 w-8 mx-auto mb-3 ${r.accent}`} />
                <p className={`text-sm ${r.muted}`}>Bu ders için henüz ünite bulunamadı.</p>
              </div>
            )}

            <p className={`mt-8 text-center text-xs ${r.muted}`}>
              Hafta aralıkları MEB takvimine göredir ve değişiklik gösterebilir.
            </p>

          </div>
          {/* Sol Sidebar (Masaüstü): Yalnız misafir/adminde Dersler (öğrenci/öğretmende zaten sol ana panel var) */}
          {!isStudent && !isTeacher && (
          <aside className="hidden lg:block lg:order-first sticky top-24 self-start" aria-label="Dersler">
            <div className={`${FRAME} p-3`}>
              <h2 className={`mb-2 flex items-center gap-2 px-2 ${r.label}`}>
                <BookOpen className="h-4 w-4" /> Dersler
              </h2>
              <nav className="space-y-0.5">
                {gradeLessons.filter((l) => l.slug).map((l) => {
                  const active = l.slug === lessonSlug;
                  return (
                    <Link
                      key={l.id}
                      href={`/${gradeSlug}/${l.slug}`}
                      className={`!flex items-center gap-2.5 px-3 py-2 text-sm font-bold ${r.navLink} !normal-case !tracking-normal !whitespace-normal ${active ? r.navActive : ''}`}
                    >
                      <span className="text-base leading-none shrink-0">{l.icon || '📘'}</span>
                      <span className="truncate">{l.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
          )}
          {/* Sağ Sidebar (Masaüstü): Öğrencide Dersler, öğretmende Derslerim + Sınıflarım alt alta, misafir/adminde Sınıflar */}
          <aside
            className={
              isStudent || isTeacher
                ? 'hidden xl:block sticky top-24 self-start space-y-4'
                : 'hidden lg:block sticky top-24 self-start'
            }
            aria-label={isStudent ? 'Dersler' : isTeacher ? 'Derslerim ve Sınıflarım' : 'Sınıflar'}
          >
            {isStudent && showLessonDropdown && (
              <div className={`${FRAME} p-3`}>
                <h2 className={`mb-2 flex items-center gap-2 px-2 ${r.label}`}>
                  <BookOpen className="h-4 w-4" /> Dersler
                </h2>
                <nav className="space-y-0.5">
                  {gradeLessons.filter((l) => l.slug).map((l) => {
                    const active = l.slug === lessonSlug;
                    return (
                      <Link
                        key={l.id}
                        href={`/${gradeSlug}/${l.slug}`}
                        className={`!flex items-center gap-2.5 px-3 py-2 text-sm font-bold ${r.navLink} !normal-case !tracking-normal !whitespace-normal ${active ? r.navActive : ''}`}
                      >
                        <span className="text-base leading-none shrink-0">{l.icon || '📘'}</span>
                        <span className="truncate">{l.name}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            )}
            {isTeacher && (
              <>
                <TeacherLessonsNavPanel
                  lessons={teacherCurriculum.teacherLessons}
                  addableLessons={teacherCurriculum.addableLessons}
                  loading={teacherCurriculum.loading}
                  saving={teacherCurriculum.saving}
                  error={teacherCurriculum.error}
                  atLimit={teacherCurriculum.atLessonLimit}
                  isCurrentLessonSelected={teacherCurriculum.isCurrentLessonSelected}
                  currentLessonId={teacherCurriculum.currentLessonNum}
                  onAddLesson={teacherCurriculum.addLesson}
                  onRemoveLesson={teacherCurriculum.removeLesson}
                  onClearError={teacherCurriculum.clearError}
                />
                <TeacherGradesNavPanel
                  grades={teacherCurriculum.teacherGrades}
                  addableGrades={teacherCurriculum.addableGrades}
                  loading={teacherCurriculum.loading}
                  saving={teacherCurriculum.saving}
                  error={teacherCurriculum.error}
                  isCurrentLessonSelected={teacherCurriculum.isCurrentLessonSelected}
                  onAddGrade={teacherCurriculum.addGrade}
                  onRemoveGrade={teacherCurriculum.removeGrade}
                  onClearError={teacherCurriculum.clearError}
                />
              </>
            )}
            {!isStudent && !isTeacher && (
            <div className={`${FRAME} p-3`}>
              <h2 className={`mb-2 flex items-center gap-2 px-2 ${r.label}`}>
                <GraduationCap className="h-4 w-4" /> Sınıflar
              </h2>
              <nav className="space-y-0.5">
                {allGrades.filter((g) => g.slug).map((g) => {
                  const active = g.slug === gradeSlug;
                  const targetLessonSlug = g.lessonSlug ?? lessonSlug;
                  return (
                    <Link
                      key={g.id}
                      href={targetLessonSlug ? `/${g.slug}/${targetLessonSlug}` : `/${g.slug}`}
                      className={`!flex items-center gap-2.5 px-3 py-2 text-sm font-bold ${r.navLink} !normal-case !tracking-normal !whitespace-normal ${active ? r.navActive : ''}`}
                    >
                      <span className="text-base leading-none shrink-0">{g.icon || '📘'}</span>
                      <span className="truncate">{g.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            )}
          </aside>
        </div>
        {children}
      </div>
    </div>
  );
}
