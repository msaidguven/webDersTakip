'use client';

// /soru-bankasi/[sinif] sayfasının 2 sütunlu merkez kabuğu:
// - Giriş yapmış öğrenciye özel ince günlük durum + tekrar şeridi (ISR'ı bozmaz)
// - Sol ana sütun: Dersler + Günün Sorusu (yalnız bu sınıf)
// - Sağ yan sütun: Bu haftanın kazanım testleri + Yeni sorular eklenen konular (yalnız bu sınıf)
import Link from "@/app/src/components/AppLink";
import { ArrowRight, ChevronRight, RotateCcw } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { useStudentToday } from '@/app/src/hooks/useStudentToday';
import { buildSoruBankasiLessonPath } from '@/app/src/lib/soruBankasiPaths';
import type { SoruBankasiGradeHighlights } from '@/app/src/lib/soruBankasiHubData';
import { DailyQuestionOfTheDay } from '@/app/src/components/home/DailyQuestionCard';
import { TopicRow } from '@/app/src/components/home/HomeHighlightPrimitives';
import { NeonCount } from '@/app/src/components/robotic/NeonCount';
import { NeonSubjectIcon } from '@/app/src/components/robotic/NeonSubjectIcon';
import r from '@/app/src/components/robotic/robotic.module.css';

interface LessonCardItem {
  name: string;
  slug: string;
  questionCount: number;
}

export function SoruBankasiGradeHubClient({
  gradeSlug,
  gradeName,
  lessons,
  highlights,
}: {
  gradeSlug: string;
  gradeName: string;
  lessons: LessonCardItem[];
  highlights: SoruBankasiGradeHighlights;
}) {
  const { isAuthenticated } = useAuth();
  const role = useProfileRole();
  const isStudent = isAuthenticated && role === 'student';
  const { data: studentData } = useStudentToday();

  const { dailyQuestionSet, week, weekTopics, recentTopics } = highlights;
  const hasSidebar = weekTopics.length > 0 || recentTopics.length > 0;

  const remainingToday = studentData ? Math.max(0, studentData.dailyGoal - studentData.dailyProgress) : 0;

  return (
    <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:gap-6">
      {/* Giriş yapmış öğrenciye özel kişisel özet şeridi */}
      {isStudent && studentData && (
        <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 ${r.panel}`}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
            <span className="font-bold text-default">
              Bugün: <span className={r.accent}>{studentData.dailyProgress} / {studentData.dailyGoal} soru</span>
            </span>
            <span className="text-muted-foreground">
              {remainingToday === 0
                ? 'Günlük hedefin tamam ✓'
                : `Hedefe ${remainingToday} soru kaldı`}
            </span>
          </div>

          {studentData.dueSrs > 0 && (
            <Link
              href="/tekrar"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-white ${r.btnNeon} ${r.btnText}`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{studentData.dueSrs} tekrar sorusu</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}

      <div className={`grid grid-cols-1 items-start gap-5 lg:gap-6 ${hasSidebar ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : ''}`}>
        {/* Sol ana sütun: Dersler + Günün Sorusu */}
        <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
          <section aria-labelledby="dersler" className={`${r.panel} flex min-w-0 flex-col gap-4 p-5 sm:p-6`}>
            <div>
              <h2 id="dersler" className={`text-lg font-black tracking-tight text-default uppercase sm:text-xl ${r.display}`}>
                {gradeName} Dersleri
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                Bir ders seç; üniteleri ve konu testlerini gör.
              </p>
            </div>

            {lessons.length ? (
              <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${!hasSidebar ? 'lg:grid-cols-3' : ''}`}>
                {lessons.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link
                      href={buildSoruBankasiLessonPath(gradeSlug, lesson.slug)}
                      className={`group flex h-full items-center gap-3.5 rounded-2xl p-3.5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 ${r.item} ${r.itemHover}`}
                    >
                      <NeonSubjectIcon lessonName={lesson.name} className="h-11 w-11 shrink-0" iconClassName="h-5 w-5" />
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate font-bold leading-snug ${r.display} ${r.ink} ${r.groupHoverAccent}`}>
                          {lesson.name}
                        </span>
                        <span className="mt-1 block">
                          <NeonCount value={lesson.questionCount} unit="soru" />
                        </span>
                      </span>
                      <ChevronRight className={`h-5 w-5 shrink-0 ${r.muted} ${r.groupHoverAccent}`} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">Bu sınıfta henüz ders eklenmemiş.</p>
            )}
          </section>

          {dailyQuestionSet && (
            <div id="gunun-sorusu-bolumu" className="scroll-mt-24">
              <DailyQuestionOfTheDay set={dailyQuestionSet} />
            </div>
          )}
        </div>

        {/* Sağ yan sütun: Bu Haftanın Kazanım Testleri + Yeni Sorular Eklenen Konular */}
        {hasSidebar && (
          <aside className="flex flex-col gap-5">
            {weekTopics.length > 0 && (
              <section aria-labelledby="sinif-haftanin-testleri" className={`${r.panel} flex flex-col gap-3.5 p-5`}>
                <div>
                  <h2 id="sinif-haftanin-testleri" className="text-base font-black text-default">
                    Bu haftanın kazanım testleri
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {week}. hafta · {gradeName} müfredatına göre
                  </p>
                </div>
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

            {recentTopics.length > 0 && (
              <section aria-labelledby="sinif-yeni-sorular" className={`${r.panel} flex flex-col gap-3.5 p-5`}>
                <div>
                  <h2 id="sinif-yeni-sorular" className="text-base font-black text-default">
                    Yeni sorular eklenen konular
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {gradeName} için en son güncellenen testler
                  </p>
                </div>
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
    </div>
  );
}
