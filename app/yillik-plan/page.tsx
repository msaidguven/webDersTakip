// MEB yıllık plan — herkese açık. Her sınıf ve dersin konularını hangi haftada işleneceğiyle gösterir.
// Veri lib/yillikPlanPage.ts'te (anonim okuma, ISR). Bu hafta vurgusu yalnızca dönem içindeyse görünür.
import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { createAnonClient } from '@/utils/supabase/server-anon';
import { getCurriculumCalendar } from '@/app/src/lib/curriculumCalendar';
import { getCurrentCurriculumWeek } from '@/app/src/lib/routeParsing';
import { istanbulToday } from '@/app/src/lib/progressActivity';
import { getYillikPlan } from '@/app/src/lib/yillikPlanPage';
import { PlanCard } from '@/app/src/components/yillikPlan/PlanCard';
import { OfficialSourceNotice } from '@/app/src/components/OfficialSourceNotice';
import { ChevronDown } from 'lucide-react';
import { SchoolTypeSelector } from '@/app/src/components/yillikPlan/SchoolTypeSelector';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

const YILLIK_PLAN_FAQ = [
  {
    q: 'Yıllık plan neye göre hazırlanıyor?',
    a: 'Haftalık konu dağılımları T.C. Millî Eğitim Bakanlığı (MEB) ve Türkiye Yüzyılı Maarif Modeli (TYMM) öğretim programları ile çerçeve yıllık planlar referans alınarak düzenlenir.',
  },
  {
    q: 'Okulumdaki konu sırası bir hafta önde veya geride olabilir mi?',
    a: 'Evet. Resmî tatiller, sınav haftaları ve zümre kararları nedeniyle okullar arasında 1-2 haftalık farklar oluşabilir. Listeden kendi sınıfınızın işlediği konuya doğrudan tıklayabilirsiniz.',
  },
  {
    q: 'Yıllık plandan konu anlatımı ve soru bankasına nasıl geçerim?',
    a: 'Sınıf kartını açıp ilgili dersin haftasındaki konu başlığına tıklayarak doğrudan konu anlatımına ve ilgili pekiştirme sorularına ulaşabilirsiniz.',
  },
];

const YILLIK_PLAN_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: YILLIK_PLAN_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

// 7 gün / haftalık ISR: kullanıcı onayı olmadan ASLA 3600 (1 saat) vb. kısa süreye düşürülmez
// (AGENTS.md kural 11). Pazartesi 00:01 TR'de weekly-cache-refresh + warmupCriticalPages yeniler.
export const revalidate = false;

export const metadata: Metadata = {
  title: 'Yıllık Plan (Hafta Hafta Konular)',
  description:
    'Ortaokul ve lise derslerinin haftalık yıllık planı: hangi konunun hangi haftada işlendiği. Her konunun anlatımına ve sorularına tek tıkla geç.',
  alternates: { canonical: '/yillik-plan' },
  robots: { index: true, follow: true },
};

export default async function YillikPlanPage() {
  const supabase = createAnonClient();
  const [{ grades, maxWeek }, calendar] = await Promise.all([getYillikPlan(supabase), getCurriculumCalendar(supabase)]);

  // Dönem dışındaysa (yaz tatili gibi) hiçbir hafta "bu hafta" olmamalı.
  const today = istanbulToday();
  const inTerm =
    !!calendar.termStartDate && today >= calendar.termStartDate && (!calendar.termEndDate || today <= calendar.termEndDate);
  const currentWeek = inTerm ? getCurrentCurriculumWeek(maxWeek, calendar.termStartDate, calendar.breaks) : null;

  return (
    <div className={`${r.root} ${roboticFontVars}`}>
      <script
        id="structured-data-yillik-plan-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(YILLIK_PLAN_FAQ_JSON_LD).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-6 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8">
        <header className={`${r.panel} ${r.hero} p-5 sm:p-6`}>
          <div className={r.scan} aria-hidden="true" />
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className={r.led} aria-hidden="true" />
                  <span className={r.label}>Haftalık Müfredat Planı</span>
                </div>
                <h1 className={`text-2xl tracking-tight sm:text-4xl ${r.chrome}`}>Yıllık Plan</h1>
                <p className={`max-w-2xl text-sm leading-relaxed ${r.muted}`}>
                  Her sınıf ve dersin konularını hafta hafta gör; başlığa tıklayıp anlatıma ve sorulara geç.
                </p>
              </div>
              {currentWeek && (
                <div className={`${r.stat} flex shrink-0 flex-col items-center px-4 py-2`}>
                  <span className={r.label}>Bu Hafta</span>
                  <span className={`text-2xl leading-tight ${r.statValue}`}>
                    {currentWeek}<span className={`ml-0.5 text-xs font-semibold ${r.accent}`}>. hafta</span>
                  </span>
                </div>
              )}
            </div>

            <SchoolTypeSelector
              grades={grades.map((g) => ({
                slug: g.slug,
                name: g.name,
                lessons: g.lessons.map((l) => ({ slug: l.slug, name: l.name })),
              }))}
            />

            <OfficialSourceNotice
              sources={['tymm', 'mufredat']}
              description="Bu sayfadaki haftalık konu sıralaması, MEB tarafından yayımlanan öğretim programları ve taslak çerçeve yıllık planlar referans alınarak hazırlanmıştır."
            />
          </div>
        </header>

        {grades.length === 0 ? (
          <div className={`${r.item} rounded-2xl p-6 text-sm ${r.muted}`}>Yıllık plan henüz yayınlanmadı.</div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {grades.map((grade) => {
              const gradeNumber = grade.slug.match(/^(\d+)-sinif$/)?.[1];
              const totalTopics = grade.lessons.reduce((n, l) => n + l.topicCount, 0);
              return (
                <details
                  key={grade.slug}
                  id={`sinif-${grade.slug}`}
                  className={`group/grade flex scroll-mt-24 flex-col rounded-2xl ${r.item} open:border-[color-mix(in_srgb,var(--neon)_40%,var(--edge))]`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className={`${r.chipBox} h-10 w-10 shrink-0 text-base sm:h-11 sm:w-11 sm:text-lg`} aria-hidden="true">
                        {gradeNumber ?? '•'}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className={`text-lg font-bold tracking-tight sm:text-xl ${r.display} ${r.ink}`}>{grade.name}</span>
                        <span className={`text-xs font-medium tabular-nums ${r.muted}`}>
                          {grade.lessons.length} ders · {totalTopics} konu
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 ${r.muted} transition-transform duration-200 group-open/grade:rotate-180 group-open/grade:text-[var(--neon)]`}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className={`grid grid-cols-1 items-start gap-3 border-t p-4 sm:p-5 ${r.divider} ${grade.lessons.length > 1 ? 'md:grid-cols-2' : ''}`}>
                    {grade.lessons.map((lesson) => (
                      <PlanCard key={lesson.href} id={`plan-${grade.slug}-${lesson.slug}`} lesson={lesson} currentWeek={currentWeek} />
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        )}

        <section
          aria-labelledby="yillik-plan-rehber"
          className={`grid grid-cols-1 gap-6 rounded-2xl p-5 sm:p-6 lg:grid-cols-2 ${r.item}`}
        >
          <div className="flex flex-col gap-2.5">
            <span className={r.label}>Kullanım Rehberi</span>
            <h2 id="yillik-plan-rehber" className={`text-lg font-bold tracking-tight sm:text-xl ${r.display} ${r.ink}`}>
              Haftalık Yıllık Plan ile Nasıl Çalışılır?
            </h2>
            <p className={`text-sm leading-relaxed ${r.muted}`}>
              Yıllık plan, bir eğitim-öğretim yılı boyunca her derste hangi haftada hangi ünite ve konunun işleneceğini
              gösteren yol haritasıdır. Öğrenciler okulda işledikleri konuyu aynı hafta tekrar ederek bilgilerini kalıcı
              hâle getirebilir; veliler ve öğretmenler ise dönem içi ilerlemeyi tek ekrandan takip edebilir.
            </p>
            <p className={`text-sm leading-relaxed ${r.muted}`}>
              Düzenli takip için haftalık konularınızı okuduktan sonra{' '}
              <Link href="/soru-bankasi" className={`font-semibold underline ${r.accent}`}>
                soru bankası
              </Link>{' '}
              testlerini çözebilir, sınav dönemlerinde{' '}
              <Link href="/yazili-sorulari" className={`font-semibold underline ${r.accent}`}>
                yazılı soruları
              </Link>{' '}
              sayfasıyla prova yapabilirsiniz.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className={r.label}>SSS</span>
            <h2 className={`text-lg font-bold tracking-tight sm:text-xl ${r.display} ${r.ink}`}>Sık Sorulan Sorular</h2>
            <dl className={`flex flex-col divide-y ${r.divider}`}>
              {YILLIK_PLAN_FAQ.map((item, idx) => (
                <div key={item.q} className={idx === 0 ? 'pb-3' : 'py-3'}>
                  <dt className={`text-sm font-semibold ${r.ink}`}>{item.q}</dt>
                  <dd className={`mt-1 text-sm leading-relaxed ${r.muted}`}>{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
