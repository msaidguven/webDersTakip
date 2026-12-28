'use client';

import React from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Code2,
  Coins,
  FileText,
  Gamepad2,
  Lock,
  Scale,
  Sparkles,
  Unlock,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { StagePointerCursor } from '../../kit';
import { cueStage, hasReachedCue } from '../../timeline';
import { CueReveal, LicStage, useLicSfx } from './shared';

/* ============================================================================
 * SAHNE 06 — FREEWARE (before-after)
 * ========================================================================== */
export function Scene06Freeware(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cFree = hasReachedCue(props, 'herhangi bir ücret ödemeden', 0.14);
  const cZero = hasReachedCue(props, 'ücretsiz sunulur', 0.32);
  const cClosed = hasReachedCue(props, 'kaynak kodları genellikle kapalıdır', 0.52);
  const cNoInspect = hasReachedCue(props, 'kodlarını inceleyemez', 0.72);

  useLicSfx(cZero && !cClosed, isPlaying, 'soft-pop', 0.16);
  useLicSfx(cClosed, isPlaying, 'soft-alert', 0.16);

  return (
    <LicStage
      ariaLabel="Freeware yazılım modeli sahnesi"
      eyebrow="LİSANS TÜRLERİ • 3"
      title="Freeware"
      tag="Ücretsiz Kullanım"
      caption="Freeware ücretsiz kullanılır; ancak kaynak kodu genellikle kapalıdır."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-11 grid-rows-[minmax(0,1fr)] gap-4 items-center min-h-0">
        {/* Sol: Ücretsiz Kullanım (t=0 tam net) */}
        <div className="col-span-5 h-full rounded-2xl bg-white border-2 border-emerald-400 p-6 shadow-sm flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] font-black">
              FREEWARE
            </span>
            <span className="text-[28px] font-black text-emerald-700">
              {cZero ? '0 TL' : 'Ücretsiz'}
            </span>
          </div>

          <div className="my-auto py-4 space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="text-[24px] font-black text-slate-900">Ücretsiz Kullanım Açık</div>
            <p className="text-[17px] font-semibold text-slate-600">
              {cFree
                ? 'Herhangi bir ücret ödemeden programı indirip kullanabilirsin.'
                : 'Kullanıcılar programı ücretsiz edinir.'}
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[15px] font-bold text-emerald-900">
            Kullanım ücreti: Yok
          </div>
        </div>

        {/* Orta Ok */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600">
            <ArrowRight className="w-6 h-6" />
          </div>
        </div>

        {/* Sağ: Kaynak Kodu Erişimi (before-after: önce soluk önizleme, cue'da tam net) */}
        <div
          className={`col-span-5 h-full rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between min-h-0 transition-all duration-500 ${
            cClosed ? 'opacity-100 border-rose-400' : 'opacity-30 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[14px] font-black">
              KAYNAK KODU
            </span>
            <Lock className="w-6 h-6 text-rose-600" />
          </div>

          <div className="my-auto py-4 space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Code2 className="w-8 h-8" />
            </div>
            <div className="text-[24px] font-black text-slate-900">Kaynak Kodu Kapalı</div>
            <p className="text-[17px] font-semibold text-slate-600">
              {cNoInspect
                ? 'Kodları inceleyemez ve istediğin gibi değiştiremezsin.'
                : 'Ücretsiz olması açık kaynak olduğu anlamına gelmez.'}
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[15px] font-bold text-rose-900">
            Kod düzenleme: Devre dışı
          </div>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 07 — SHAREWARE (timeline-map)
 * ========================================================================== */
export function Scene07Shareware(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const c15Days = hasReachedCue(props, 'on beş gün boyunca', 0.28);
  const cExpired = hasReachedCue(props, 'Deneme süresi dolduğunda', 0.5);
  const cPaid = hasReachedCue(props, 'ücretli lisans alman gerekir', 0.68);
  const cPartial = hasReachedCue(props, 'belirli özellikler ücretsiz sunulur', 0.84);

  useLicSfx(cExpired && !cPaid, isPlaying, 'soft-alert', 0.16);
  useLicSfx(cPaid, isPlaying, 'soft-pop', 0.16);

  const daysLeft = cExpired ? 0 : c15Days ? 7 : 15;
  const fillPct = cExpired ? 100 : c15Days ? 55 : 10;

  return (
    <LicStage
      ariaLabel="Shareware deneme sürümü sahnesi"
      eyebrow="LİSANS TÜRLERİ • 4"
      title="Shareware"
      tag="Süre / Özellik Sınırı"
      caption="Shareware belirli bir süre veya sınırlı özelliklerle ücretsiz denenir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Sol: 15 Günlük Zaman Çizelgesi (t=0 tam net) */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <CalendarClock className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">15 Günlük Deneme Sürümü</div>
                <div className="text-[14px] font-semibold text-slate-600">Zaman Sınırlı Kullanım</div>
              </div>
            </div>
            <div
              className={`px-4 py-1.5 rounded-full text-[18px] font-black ${
                cExpired
                  ? 'bg-rose-100 text-rose-800 border border-rose-300'
                  : 'bg-amber-50 text-amber-900 border border-amber-300'
              }`}
            >
              {daysLeft} Gün Kaldı
            </div>
          </div>

          {/* Zaman Çubuğu */}
          <div className="my-4 space-y-2">
            <div className="flex justify-between text-[14px] font-bold text-slate-600">
              <span>1. Gün (Ücretsiz Başlangıç)</span>
              <span>15. Gün (Süre Sonu)</span>
            </div>
            <div className="h-5 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  cExpired ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </div>

          {/* Süre Dolunca Açılan Ekran */}
          <div
            className={`rounded-xl border-2 p-4 transition-all duration-500 ${
              cPaid ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-black text-slate-900">
                {cExpired ? 'Deneme Süresi Doldu' : 'Deneme Aktif'}
              </span>
              <span className="px-4 py-1.5 rounded-lg bg-sky-600 text-white text-[14px] font-bold">
                {cPaid ? 'Ücretli Lisans Al' : 'Kullanılıyor'}
              </span>
            </div>
          </div>
        </div>

        {/* Sağ: Sınırlı Özellikler */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={cPaid}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Süre Sınırı</div>
              <div className="text-[15px] font-semibold text-slate-600 mt-1">
                Süre bitince devam etmek için ücretli lisans gerekir.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cPartial}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-2.5">
              <div className="text-[18px] font-black text-slate-900">Özellik Sınırı</div>
              <div className="flex items-center gap-2 text-[15px] font-bold text-emerald-800 bg-emerald-50 px-3 py-2 rounded-lg">
                <Unlock className="w-4 h-4" />
                <span>Temel araçlar ücretsiz</span>
              </div>
              <div className="flex items-center gap-2 text-[15px] font-bold text-rose-800 bg-rose-50 px-3 py-2 rounded-lg">
                <Lock className="w-4 h-4" />
                <span>Gelişmiş özellikler kilitli</span>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 08 — UYGULAMA İÇİ SATIN ALMA (interface-simulation)
 * ========================================================================== */
export function Scene08InAppPurchase(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ücretsiz indirebiliriz', fallbackProgress: 0.1 },
    { phrase: 'ilk seviyeler ücretsiz olabilir', fallbackProgress: 0.42 },
    { phrase: 'Yeni seviyeleri veya özel nesneleri', fallbackProgress: 0.62 },
    { phrase: 'uygulama içinden ödeme', fallbackProgress: 0.78 },
    { phrase: 'uygulama içi satın alma denir', fallbackProgress: 0.9 },
  ]);

  useLicSfx(stage === 2, isPlaying, 'correct', 0.16);
  useLicSfx(stage === 4, isPlaying, 'soft-pop', 0.18);

  return (
    <LicStage
      ariaLabel="Uygulama içi satın alma sahnesi"
      eyebrow="LİSANS TÜRLERİ • 5"
      title="Uygulama İçi Satın Alma"
      tag="Ücretsiz İndirme + Ek Ücret"
      caption="Ücretsiz indirilen uygulamalarda bazı ek özellikler ücretli olabilir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Sol: Özgün Oyun Arayüzü (t=0 tam net) */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <Gamepad2 className="w-6 h-6 text-sky-700" />
              <span className="text-[20px] font-black text-slate-900">Uzay Macerası Oyunu</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-black">
              İndirme: Ücretsiz
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 my-auto py-4">
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-4 text-center">
              <Unlock className="w-7 h-7 text-emerald-700 mx-auto mb-2" />
              <div className="text-[17px] font-black text-slate-900">1. Seviye</div>
              <div className="text-[14px] font-bold text-emerald-800 mt-1">Ücretsiz Açık</div>
            </div>

            <div
              className={`rounded-xl border-2 p-4 text-center transition-all duration-300 ${
                stage >= 3 ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <Lock className="w-7 h-7 text-amber-700 mx-auto mb-2" />
              <div className="text-[17px] font-black text-slate-900">2. Seviye</div>
              <div className="text-[14px] font-bold text-amber-900 mt-1">Kilitli Bölüm</div>
            </div>

            <div
              className={`rounded-xl border-2 p-4 text-center transition-all duration-300 ${
                stage >= 3 ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <Sparkles className="w-7 h-7 text-amber-700 mx-auto mb-2" />
              <div className="text-[17px] font-black text-slate-900">Özel Nesne</div>
              <div className="text-[14px] font-bold text-amber-900 mt-1">Ek Paket</div>
            </div>
          </div>
        </div>

        {/* Sağ: Satın Alma Penceresi */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={stage >= 4}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-5 shadow-md space-y-3">
              <div className="flex items-center gap-2.5 text-sky-800">
                <Coins className="w-6 h-6" />
                <span className="text-[19px] font-black text-slate-900">Uygulama İçi Ödeme</span>
              </div>
              <p className="text-[16px] font-semibold text-slate-700">
                Yeni seviyeleri ve özel nesneleri açmak için uygulama içinden ödeme istenir.
              </p>
              <div className="px-4 py-2 rounded-xl bg-sky-600 text-white text-center text-[15px] font-black">
                Ek Paketi Aç (Ücretli)
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && (
        <StagePointerCursor
          x={stage >= 4 ? 860 : stage >= 3 ? 520 : 220}
          y={stage >= 4 ? 410 : 340}
          clicking={stage >= 4}
        />
      )}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 09 — LİSANS TÜRLERİNİN KARŞILAŞTIRILMASI (data-visualization)
 * ========================================================================== */
export function Scene09LicenseComparison(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cProp = hasReachedCue(props, 'Lisanslı yazılımlar', 0.16);
  const cOpen = hasReachedCue(props, 'Açık kaynak yazılımlarda', 0.34);
  const cFree = hasReachedCue(props, 'Freeware ücretsiz kullanılır', 0.54);
  const cShare = hasReachedCue(props, 'Shareware ise süre', 0.72);
  const cHighlight = hasReachedCue(props, 'ücretsiz olmak, açık kaynak olmakla aynı şey değildir', 0.88);

  useLicSfx(cOpen && !cFree, isPlaying, 'tick', 0.14);
  useLicSfx(cFree && !cShare, isPlaying, 'tick', 0.14);
  useLicSfx(cShare && !cHighlight, isPlaying, 'tick', 0.14);
  useLicSfx(cHighlight, isPlaying, 'soft-pop', 0.18);

  const rows = [
    {
      name: 'Lisanslı Yazılım',
      price: 'Genellikle Ücretli',
      code: 'Kapalı',
      duration: 'Lisans koşuluna göre',
      visible: true,
      highlight: false,
      badgeClass: 'bg-sky-50 text-sky-900 border-sky-200',
    },
    {
      name: 'Açık Kaynak',
      price: 'Genellikle Ücretsiz',
      code: 'Açık ve Değiştirilebilir',
      duration: 'Süresiz',
      visible: cOpen,
      highlight: cHighlight,
      badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    },
    {
      name: 'Freeware',
      price: 'Ücretsiz',
      code: 'Genellikle Kapalı',
      duration: 'Süresiz',
      visible: cFree,
      highlight: cHighlight,
      badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
    },
    {
      name: 'Shareware',
      price: 'Deneme Ücretsiz',
      code: 'Kapalı',
      duration: 'Süre / Özellik Sınırlı',
      visible: cShare,
      highlight: false,
      badgeClass: 'bg-slate-100 text-slate-900 border-slate-300',
    },
  ];

  return (
    <LicStage
      ariaLabel="Lisans türleri karşılaştırma tablosu sahnesi"
      eyebrow="BTY.6.4.4 • KARŞILAŞTIRMA"
      title="Lisans Türleri Arasındaki Farklar"
      tag={cProp ? '4 Model' : 'Karşılaştırma'}
      caption="Ücretsiz olmak ile açık kaynak olmak aynı şey değildir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center min-h-0">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 bg-slate-100 border-b border-slate-200 px-5 py-3 text-[15px] font-black text-slate-700 uppercase tracking-wider">
            <div className="col-span-3">Lisans Türü</div>
            <div className="col-span-3">Ücret</div>
            <div className="col-span-3">Kod Erişimi</div>
            <div className="col-span-3">Kullanım Süresi</div>
          </div>

          <div className="divide-y divide-slate-100">
            {rows.map((r) => (
              <div
                key={r.name}
                className={`grid grid-cols-12 px-5 py-4 items-center transition-all duration-500 ${
                  r.highlight ? 'bg-amber-50/70' : 'bg-white'
                }`}
                style={{
                  opacity: r.visible ? 1 : 0,
                  transform: r.visible ? 'translateX(0px)' : 'translateX(-16px)',
                }}
              >
                <div className="col-span-3">
                  <span className={`inline-block px-3 py-1 rounded-lg border text-[16px] font-black ${r.badgeClass}`}>
                    {r.name}
                  </span>
                </div>
                <div className="col-span-3 text-[17px] font-bold text-slate-800">{r.price}</div>
                <div className="col-span-3 text-[17px] font-bold text-slate-800">{r.code}</div>
                <div className="col-span-3 text-[17px] font-bold text-slate-800">{r.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 10 — LİSANS TÜRLERİNİN BENZERLİKLERİ (process-flow)
 * ========================================================================== */
export function Scene10LicenseSimilarities(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cRules = hasReachedCue(props, 'belirli kullanım koşullarına dayanır', 0.28);
  const cCopyright = hasReachedCue(props, 'telif haklarına saygı göstermelidir', 0.56);
  const cFreeNotRuleless = hasReachedCue(props, 'ücretsiz sunulan bir yazılım da kuralsız değildir', 0.8);

  useLicSfx(cRules && !cCopyright, isPlaying, 'whoosh', 0.16);
  useLicSfx(cFreeNotRuleless, isPlaying, 'soft-pop', 0.18);

  const types = ['Lisanslı', 'Açık Kaynak', 'Freeware', 'Shareware'];

  return (
    <LicStage
      ariaLabel="Lisans türlerinin ortak özellikleri sahnesi"
      eyebrow="BTY.6.4.4 • BENZERLİKLER"
      title="Ortak Özellikler"
      tag="Ortak Kurallar"
      caption="Ücretsiz sunulan bir yazılım da kuralsız değildir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0">
        {/* Sol: 4 Lisans Türü (t=0 tam net) */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          {types.map((t) => (
            <div
              key={t}
              className="rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between"
            >
              <span className="text-[18px] font-black text-slate-900">{t}</span>
              <ArrowRight className="w-5 h-5 text-sky-600" />
            </div>
          ))}
        </div>

        {/* Orta-Sağ: Ortak Sözleşme ve Telif Hakkı */}
        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={cRules}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">Kullanım Koşulları</div>
                <div className="text-[16px] font-semibold text-slate-600">
                  Tüm lisans türleri belirli kurallara ve şartlara dayanır.
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cCopyright}>
            <div className="rounded-2xl bg-white border-2 border-emerald-500 p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Scale className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">Telif Hakkına Saygı</div>
                <div className="text-[16px] font-semibold text-slate-600">
                  Geliştiricinin emeği ve yasal hakları her zaman korunur.
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cFreeNotRuleless}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-5 py-3 text-[18px] font-black text-amber-950 text-center">
              Ücretsiz = Kuralsız Değil
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}
