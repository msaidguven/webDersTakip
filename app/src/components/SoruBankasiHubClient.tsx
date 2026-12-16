'use client';

// /soru-bankasi merkez (hub) istemci kabuğu:
// - Sınıf kartları (Ortaokul / Lise ayrımıyla)
// - Sınıf sekmeli "Derslere hızlı erişim" (doğrudan /soru-bankasi/[sinif]/[ders])
// - Sınıf sekmeli "Günün sorusu" (DailyQuestionOfTheDay — haftalık ISR seti, günlük tarayıcı seçimi)
// - Sağ sütun: "Bu haftanın kazanım testleri" ve "Yeni sorular eklenen konular" (sınıf sekmeli)
import { useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { ChevronRight } from 'lucide-react';
import type { SoruBankasiHubData } from '@/app/src/lib/soruBankasiHubData';
import { buildSoruBankasiGradePath } from '@/app/src/lib/soruBankasiPaths';
import { GradeMetalCard } from '@/app/src/components/GradeMetalCard';
import { DailyQuestionOfTheDay } from '@/app/src/components/home/DailyQuestionCard';
import { GradeTabs, TopicRow } from '@/app/src/components/home/HomeHighlightPrimitives';
import { NeonSubjectIcon } from '@/app/src/components/robotic/NeonSubjectIcon';
import { NeonCount } from '@/app/src/components/robotic/NeonCount';
import r from '@/app/src/components/robotic/robotic.module.css';

const RECENT_SHOW = 4;

export function SoruBankasiHubClient({ data }: { data: SoruBankasiHubData }) {
  const { grades, lessonsByGrade, dailyQuestionSets, thisWeek, recentByGrade } = data;

  const quickGrades = grades.filter((g) => (lessonsByGrade[g.id]?.length ?? 0) > 0);
  const dailyGrades = grades.filter((g) => (dailyQuestionSets[g.id]?.items.length ?? 0) > 0);
  const weekGrades = grades.filter((g) => (thisWeek.byGradeId[g.id]?.length ?? 0) > 0);
  const recentGrades = grades.filter((g) => (recentByGrade[g.id]?.length ?? 0) > 0);

  const [quickGradeId, setQuickGradeId] = useState<string>(() => quickGrades[0]?.id ?? '');
  const [dailyGradeId, setDailyGradeId] = useState<string>(() => dailyGrades[0]?.id ?? '');
  const [weekGradeId, setWeekGradeId] = useState<string>(() => weekGrades[0]?.id ?? '');
  const [recentGradeId, setRecentGradeId] = useState<string>(() => recentGrades[0]?.id ?? '');

  const activeQuickGrade = quickGrades.find((g) => g.id === quickGradeId) ?? quickGrades[0] ?? null;
  const activeDailyGrade = dailyGrades.find((g) => g.id === dailyGradeId) ?? dailyGrades[0] ?? null;
  const activeWeekGrade = weekGrades.find((g) => g.id === weekGradeId) ?? weekGrades[0] ?? null;
  const activeRecentGrade = recentGrades.find((g) => g.id === recentGradeId) ?? recentGrades[0] ?? null;

  const quickLessons = activeQuickGrade ? lessonsByGrade[activeQuickGrade.id] ?? [] : [];
  const dailySet = activeDailyGrade ? dailyQuestionSets[activeDailyGrade.id] ?? null : null;
  const weekTopics = activeWeekGrade ? thisWeek.byGradeId[activeWeekGrade.id] ?? [] : [];
  const recentTopics = activeRecentGrade ? (recentByGrade[activeRecentGrade.id] ?? []).slice(0, RECENT_SHOW) : [];

  return (
    <div className="mt-6 grid grid-cols-1 items-start gap-5 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-6">
      {/* Sol ana sütun: Sınıfını seç + Derslere hızlı erişim + Günün Sorusu */}
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
        {/* 1) Sınıfını seç */}
        <section aria-labelledby="sinifini-sec" className={`${r.panel} flex min-w-0 flex-col gap-5 p-5 sm:p-7`}>
          <div>
            <h2 id="sinifini-sec" className={`text-lg font-black tracking-tight text-default uppercase sm:text-xl ${r.display}`}>
              Sınıfını seç
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Sınıfına girip ders, ünite ve konu testlerini çözmeye başla.
            </p>
          </div>

          {grades.length ? (
            <div className="flex flex-col gap-5">
              {[
                { label: 'Ortaokul', items: grades.filter((g) => g.level <= 8) },
                { label: 'Lise', items: grades.filter((g) => g.level > 8) },
              ].map(({ label, items }) =>
                items.length === 0 ? null : (
                  <div key={label} className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-3">
                      <h3 className={`shrink-0 ${r.label}`}>
                        {label}
                      </h3>
                      <span className={`h-px flex-1 border-t ${r.divider}`} aria-hidden="true" />
                    </div>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {items.map((grade) => (
                        <li key={grade.slug}>
                          <GradeMetalCard href={buildSoruBankasiGradePath(grade.slug)} level={grade.level} title={grade.name}>
                            {grade.lessonCount > 0 ? `${grade.lessonCount} ders · ` : ''}
                            {`${grade.questionCount.toLocaleString('tr-TR')} soru`}
                          </GradeMetalCard>
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              )}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">Henüz sınıf eklenmemiş.</p>
          )}
        </section>

        {/* 2) Derslere hızlı erişim */}
        {activeQuickGrade && quickLessons.length > 0 && (
          <section aria-labelledby="derslere-hizli-erisim" className={`${r.panel} flex min-w-0 flex-col gap-4 p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="derslere-hizli-erisim" className="text-base font-black text-default sm:text-lg">
                  Derslere hızlı erişim
                </h2>
                <p className="text-xs text-muted-foreground">
                  Sınıf seç; doğrudan dersin soru bankasına geç.
                </p>
              </div>
              <GradeTabs
                grades={quickGrades}
                activeId={activeQuickGrade.id}
                onSelect={setQuickGradeId}
                label="Derslere hızlı erişim için sınıf"
              />
            </div>

            <ul className={`grid grid-cols-1 gap-2.5 ${quickLessons.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {quickLessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link
                    href={lesson.href}
                    aria-label={`${activeQuickGrade.name} ${lesson.name} Soru Bankası`}
                    className={`group flex items-center gap-3 rounded-xl p-3 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                  >
                    <NeonSubjectIcon lessonName={lesson.name} className="h-10 w-10 shrink-0" iconClassName="h-5 w-5" />
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm font-bold text-default ${r.groupHoverAccent}`}>
                        {lesson.name}
                      </span>
                      <span className="mt-0.5 block">
                        <NeonCount value={lesson.questionCount} unit="soru" />
                      </span>
                    </span>
                    <ChevronRight className={`h-4 w-4 shrink-0 ${r.muted} ${r.groupHoverAccent}`} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 3) Günün sorusu */}
        {dailySet && activeDailyGrade && (
          <div id="gunun-sorusu-bolumu" className="scroll-mt-24">
            <DailyQuestionOfTheDay
              set={dailySet}
              tabs={
                <GradeTabs
                  grades={dailyGrades}
                  activeId={activeDailyGrade.id}
                  onSelect={setDailyGradeId}
                  label="Günün sorusu için sınıf"
                />
              }
            />
          </div>
        )}
      </div>

      {/* Sağ yan sütun: En üstten başlar */}
      {(activeWeekGrade || activeRecentGrade) && (
        <aside className="flex flex-col gap-5">
          {activeWeekGrade && weekTopics.length > 0 && (
            <section aria-labelledby="bu-haftanin-testleri" className={`${r.panel} flex flex-col gap-4 p-5`}>
              <div>
                <h2 id="bu-haftanin-testleri" className="text-base font-black text-default">
                  Bu haftanın kazanım testleri
                </h2>
                <p className="text-xs text-muted-foreground">
                  {thisWeek.week}. hafta · müfredat takvimine göre sorulu konular
                </p>
              </div>
              <GradeTabs
                grades={weekGrades}
                activeId={activeWeekGrade.id}
                onSelect={setWeekGradeId}
                label="Bu haftanın testleri için sınıf"
                compact
              />
              <ul className="flex flex-col gap-2">
                {weekTopics.slice(0, 6).map((t) => (
                  <TopicRow
                    key={t.id}
                    title={t.title}
                    subtitle={`${t.lessonName} · ${t.questionCount} soru`}
                    href={t.href}
                    imageUrl={t.imageUrl}
                    lessonName={t.lessonName}
                  />
                ))}
              </ul>
            </section>
          )}

          {activeRecentGrade && recentTopics.length > 0 && (
            <section aria-labelledby="yeni-eklenen-sorular" className={`${r.panel} flex flex-col gap-4 p-5`}>
              <div>
                <h2 id="yeni-eklenen-sorular" className="text-base font-black text-default">
                  Yeni sorular eklenen konular
                </h2>
                <p className="text-xs text-muted-foreground">
                  En son güncellenen konu testleri
                </p>
              </div>
              <GradeTabs
                grades={recentGrades}
                activeId={activeRecentGrade.id}
                onSelect={setRecentGradeId}
                label="Yeni eklenen sorular için sınıf"
                compact
              />
              <ul className="flex flex-col gap-2">
                {recentTopics.map((t) => (
                  <TopicRow
                    key={t.id}
                    title={t.title}
                    subtitle={`${t.lessonName} · ${t.questionCount} soru`}
                    href={t.href}
                    imageUrl={t.imageUrl}
                    lessonName={t.lessonName}
                  />
                ))}
              </ul>
            </section>
          )}
        </aside>
      )}
    </div>
  );
}
