// Kavram Avı — herkese açık kelime oyunu: tanımdan kavramı bul, harf çemberinden kelimeleri kur.
// Veri: app/src/data/kavramlar.json · mantık: app/src/hooks/useKavramOyunu.ts
// Görünüm: anasayfayla aynı "robotik kontrol paneli" teması (bkz. app/src/components/robotic).
import type { Metadata } from 'next';
import Link from "@/app/src/components/AppLink";
import { BookOpen, ClipboardList, HelpCircle } from 'lucide-react';
import { KavramAvi } from '@/app/src/components/kavram-avi/KavramAvi';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import kavramData from '@/app/src/data/kavramlar.json';

export const metadata: Metadata = {
  title: 'Kavram Avı — Kavramları Oyunla Öğren',
  description:
    'Tanımı oku, harf çemberinden kelimeleri kur, kavramı bul! 5-6. sınıf öğrencileri için ders kavramlarını aktif hatırlama yöntemiyle öğreten ücretsiz kelime oyunu.',
  alternates: { canonical: '/kavram-avi' },
  robots: { index: true, follow: true },
};

export default function KavramAviPage() {
  const { ders, sinif, unite, kavramlar } = kavramData;

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      <div className="px-4 pb-6 pt-3 sm:px-8 sm:pb-12 sm:pt-10">
        <div className="mx-auto flex max-w-2xl flex-col gap-4 sm:gap-6">
          <KavramAvi
            baslik={
              <header className={`${r.panel} ${r.hero} flex flex-col gap-3 p-5 sm:p-7`}>
                <span className={r.scan} aria-hidden="true" />
                <span className={`inline-flex w-fit items-center gap-2 ${r.label}`}>
                  <i className={r.led} aria-hidden="true" />
                  {sinif}. sınıf · Kelime oyunu
                </span>
                <h1 className={`text-[28px] leading-tight sm:text-4xl ${r.chrome}`}>Kavram Avı</h1>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  Tanımı oku, harflerin üzerinden parmağını kaydırarak kelimeleri kur ve gizli kavramı yakala!
                </p>
              </header>
            }
          />

          <section aria-labelledby="kavram-avi-rehber" className={`${r.panel} flex flex-col gap-5 p-5 sm:p-7`}>
            <div>
              <p className={r.label}>Oyun rehberi ve öğrenme yöntemi</p>
              <h2 id="kavram-avi-rehber" className={`mt-1 text-lg font-bold text-default sm:text-xl ${r.display}`}>
                Kavram Avı Nasıl Oynanır?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Kavram Avı, öğrencilerin ders kavramlarını ezberlemek yerine tanımdan yola çıkarak zihinlerinden aktif
                biçimde geri çağırmalarını (active recall) destekleyen ücretsiz bir kelime oyunudur. Her turda verilen
                tanımı dikkatle okuyup harf çemberindeki harfleri sırayla birleştirerek doğru kavramı bulabilirsiniz.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <li className={`rounded-2xl p-3.5 ${r.item}`}>
                <span className={`text-xs font-bold ${r.accent} ${r.mono}`}>01 · OKU</span>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Ekrandaki kavram tanımını ve varsa ipucu cümlesini dikkatle inceleyin.
                </p>
              </li>
              <li className={`rounded-2xl p-3.5 ${r.item}`}>
                <span className={`text-xs font-bold ${r.accent} ${r.mono}`}>02 · BİRLEŞTİR</span>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Harf çemberinde parmağınızı veya farenizi harfler arasında kaydırarak kelimeyi kurun.
                </p>
              </li>
              <li className={`rounded-2xl p-3.5 ${r.item}`}>
                <span className={`text-xs font-bold ${r.accent} ${r.mono}`}>03 · PEKİŞTİR</span>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Doğru kavramı buldukça ünite sözlüğünüzü tamamlayın ve yanlış yaptığınız kavramları tekrar edin.
                </p>
              </li>
            </ol>

            <div className={`border-t pt-4 ${r.divider}`}>
              <h3 className={`text-sm font-bold text-default sm:text-base ${r.display}`}>
                Kapsanan Ünite: {sinif}. Sınıf {ders} — {unite}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Bu sette <strong>{sinif}. sınıf {ders}</strong> dersinin <strong>{unite}</strong> ünitesinden{' '}
                <strong>{kavramlar.length} temel kavram</strong> yer alır. Yerleşme türleri, harita ve ölçek okuryazarlığı,
                yön bulma araçları, iklim ile hava durumu farkı, doğal afetler ve göç gibi ünite kazanımlarını oyun
                sırasında tekrar edebilirsiniz.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                <Link
                  href="/5-sinif/sosyal-bilgiler"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  5. Sınıf Sosyal Bilgiler Konuları
                </Link>
                <Link
                  href="/soru-bankasi/5-sinif/sosyal-bilgiler"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${r.btnGhost} ${r.btnText}`}
                >
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                  Sosyal Bilgiler Soru Bankası
                </Link>
              </div>
            </div>

            <details className={`rounded-2xl p-4 ${r.item}`}>
              <summary className="flex cursor-pointer items-center gap-2 text-xs font-bold text-default sm:text-sm">
                <HelpCircle className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                Çalışma ipuçları: Bu sette sorulan {kavramlar.length} kavram tanımı
              </summary>
              <ul className="mt-3 space-y-2 border-t pt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm border-slate-500/15">
                {kavramlar.map((item, idx) => (
                  <li key={item.id}>
                    <span className={`font-bold text-default ${r.mono}`}>{idx + 1}.</span> {item.tanim}
                    {item.ek ? ` ${item.ek}` : ''}
                  </li>
                ))}
              </ul>
            </details>
          </section>
        </div>
      </div>
    </div>
  );
}
