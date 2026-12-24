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

// Plan haftada bir değişir; gün içinde yenileme gerekmez.
export const revalidate = 86400;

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
    <div className="min-h-screen bg-background">
      <script
        id="structured-data-yillik-plan-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(YILLIK_PLAN_FAQ_JSON_LD).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-black tracking-tight text-default sm:text-5xl">Yıllık Plan</h1>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Her sınıf ve dersin konularının hangi haftada işleneceğini gösterir. Bir konu başlığına tıklayarak anlatımına ve sorularına
            geçebilirsin.
            {currentWeek && (
              <>
                {' '}
                Şu an <strong className="text-default">{currentWeek}. hafta</strong>.
              </>
            )}
          </p>
          <OfficialSourceNotice
            sources={['tymm', 'mufredat']}
            description="Bu sayfadaki haftalık konu sıralaması, MEB tarafından yayımlanan öğretim programları ve taslak çerçeve yıllık planlar referans alınarak hazırlanmıştır."
            className="mt-1"
          />
          <SchoolTypeSelector />
        </header>

        {grades.length === 0 ? (
          <p className="text-sm text-muted-foreground">Yıllık plan henüz yayınlanmadı.</p>
        ) : (
          grades.map((grade) => (
            <details key={grade.name} className="group flex flex-col gap-5 rounded-3xl border border-default bg-surface p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight text-default">{grade.name}</span>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {grade.lessons.length} ders · {grade.lessons.reduce((n, l) => n + l.topicCount, 0)} konu
                  </span>
                </span>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className={`grid grid-cols-1 items-start gap-5 ${grade.lessons.length > 1 ? 'lg:grid-cols-2' : ''}`}>
                {grade.lessons.map((lesson) => (
                  <PlanCard key={lesson.href} lesson={lesson} currentWeek={currentWeek} />
                ))}
              </div>
            </details>
          ))
        )}

        <section
          aria-labelledby="yillik-plan-rehber"
          className="grid grid-cols-1 gap-6 rounded-3xl border border-default bg-surface p-5 sm:p-7 lg:grid-cols-2"
        >
          <div className="flex flex-col gap-3">
            <h2 id="yillik-plan-rehber" className="text-xl font-black tracking-tight text-default">
              Haftalık Yıllık Plan ile Nasıl Çalışılır?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Yıllık plan, bir eğitim-öğretim yılı boyunca her derste hangi haftada hangi ünite ve konunun işleneceğini
              gösteren yol haritasıdır. Öğrenciler okulda işledikleri konuyu aynı hafta tekrar ederek bilgilerini kalıcı
              hâle getirebilir; veliler ve öğretmenler ise dönem içi ilerlemeyi tek ekrandan takip edebilir.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Düzenli takip için haftalık konularınızı okuduktan sonra{' '}
              <Link href="/soru-bankasi" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
                soru bankası
              </Link>{' '}
              testlerini çözebilir, sınav dönemlerinde{' '}
              <Link href="/yazili-sorulari" className="font-semibold text-indigo-600 underline dark:text-indigo-400">
                yazılı soruları
              </Link>{' '}
              sayfasıyla prova yapabilirsiniz.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-black tracking-tight text-default">Sık Sorulan Sorular</h2>
            <dl className="flex flex-col divide-y divide-default">
              {YILLIK_PLAN_FAQ.map((item, idx) => (
                <div key={item.q} className={idx === 0 ? 'pb-3' : 'py-3'}>
                  <dt className="text-sm font-bold text-default">{item.q}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
