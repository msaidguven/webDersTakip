'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Leaf,
  Package,
  Recycle,
  ShieldCheck,
  Sprout,
  ThermometerSun,
  Truck,
  Utensils,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, PhotoCard, QuizSceneView, r2, TarimFrame } from './shared';

/* SAHNE 09 – İklim Değişikliği ve Su Stresi (Data Visualization) */
export function Scene09ClimateAndWater(props: PreviewSceneProps) {
  const threatCue = hasReachedCue(props, 'iklim değişikliğiyle birlikte', 0.28);
  const priceCue = hasReachedCue(props, 'verim düşer', 0.62);

  const drawT = easeOutCubic(cueProgress(props, 'iklim değişikliğiyle', 0.25, 0.85));
  const yieldLen = 340;
  const yieldOffset = r2(yieldLen * (1 - drawT));

  return (
    <TarimFrame
      eyebrow="Bölüm 4 · Riskler"
      title="İklim Değişikliği ve Su Stresi"
      rightTag="Veri Analizi"
      caption="Tatlı suyun yaklaşık %70’i tarımda kullanılır; kuraklık verimi düşürür."
      thumbnail={props.thumbnail}
      ariaLabel="İklim Değişikliği ve Su Stresi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Real drought photo + 70% water stat */}
        <div className="col-span-5 min-h-0 flex flex-col gap-3">
          <PhotoCard
            src={asset('drought-soil.jpg')}
            alt="Kuraklık nedeniyle çatlamış tarım toprağı"
            label="Kuraklık ve Toprak Nemi Kaybı"
            sublabel="Küresel tatlı su kullanımının ~%70’i tarımsal sulamaya gider"
            heightClass="h-[245px]"
            accent="border-rose-300"
          />
        </div>

        {/* Right: Live SVG Line Chart */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[16px] font-extrabold text-slate-900">
                <ThermometerSun className="w-5 h-5 text-rose-600" />
                <span>Kuraklık Şiddeti ve Tarımsal Verim İlişkisi</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[13px] font-bold text-rose-900">
                Su Stresi Etkisi
              </span>
            </div>

            <svg viewBox="0 0 460 200" className="w-full h-[185px]" aria-hidden="true">
              {/* Grid lines */}
              {[40, 85, 130, 170].map((y) => (
                <line key={y} x1="48" y1={y} x2="435" y2={y} stroke="#E2E8F0" strokeWidth="1.5" />
              ))}
              {/* Axes */}
              <line x1="48" y1="20" x2="48" y2="170" stroke="#64748B" strokeWidth="2" />
              <line x1="48" y1="170" x2="435" y2="170" stroke="#64748B" strokeWidth="2" />

              {/* Axis labels */}
              <text x="14" y="96" fontSize="12" fontWeight="700" fill="#475569" transform="rotate(-90 14 96)" textAnchor="middle">
                Verim (%)
              </text>
              <text x="240" y="194" fontSize="12" fontWeight="700" fill="#475569" textAnchor="middle">
                Sıcaklık Artışı ve Kuraklık Süresi →
              </text>

              {/* Yield drop curve */}
              <path
                d="M 60 45 C 150 48, 220 75, 290 118 C 340 145, 385 155, 420 160"
                fill="none"
                stroke="#E11D48"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={yieldLen}
                strokeDashoffset={yieldOffset}
              />

              {/* Critical threshold marker */}
              {threatCue && (
                <g>
                  <circle cx="290" cy="118" r="7" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x="245" y="76" width="145" height="26" rx="13" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
                  <text x="317" y="93" fontSize="11" fontWeight="800" fill="#881337" textAnchor="middle">
                    Kritik Verim Kaybı
                  </text>
                </g>
              )}
            </svg>
          </div>

          <CueReveal visible={priceCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-5 py-3 text-[16px] font-bold text-rose-950 flex items-center justify-between">
              <span>Arz daralması → Gıda fiyatlarında hızlı artış ve erişim krizi</span>
              <span className="text-rose-700 font-black">Yüksek Risk</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 10 – Gıda İsrafı ve Zincir Kayıpları (Data Visualization) */
export function Scene10FoodWaste(props: PreviewSceneProps) {
  const wasteCue = hasReachedCue(props, 'yaklaşık yüzde otuzu', 0.28);
  const devCue = hasReachedCue(props, 'soğuk zincir eksikliği', 0.56);
  const consCue = hasReachedCue(props, 'perakende ve evsel', 0.72);

  const ringT = easeOutCubic(cueProgress(props, 'yaklaşık yüzde otuzu', 0.25, 0.75));
  const ringCircum = 276;
  const ringOffset = r2(ringCircum * (1 - 0.3 * ringT));
  const pctLabel = Math.round(30 * ringT);

  const stages = [
    {
      title: 'Hasat ve Depolama',
      desc: 'Uygun olmayan silolar ve soğuk zincir eksikliği',
      Icon: Package,
      vis: devCue,
      cls: 'bg-amber-50 border-amber-300 text-amber-950',
    },
    {
      title: 'Taşıma ve Lojistik',
      desc: 'Uzun tedarik hatlarında bozulma ve fire',
      Icon: Truck,
      vis: devCue,
      cls: 'bg-sky-50 border-sky-300 text-sky-950',
    },
    {
      title: 'Perakende ve Tüketim',
      desc: 'Plansız alışveriş ve evsel gıda israfı',
      Icon: Utensils,
      vis: consCue,
      cls: 'bg-rose-50 border-rose-300 text-rose-950',
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 4 · Tedarik Zinciri"
      title="Gıda İsrafı ve Zincir Kayıpları"
      rightTag="Küresel Kayıp"
      caption="Üretilen gıdanın yaklaşık %30’u sofraya ulaşamadan ya da tüketimde kaybolur."
      thumbnail={props.thumbnail}
      ariaLabel="Gıda İsrafı ve Zincir Kayıpları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 items-center">
        {/* Left: 30% animated ring chart */}
        <div className="col-span-5 min-h-0 flex flex-col items-center justify-center gap-4">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-6 shadow-sm flex flex-col items-center gap-3 w-full">
            <div className="relative w-[200px] h-[200px] flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="44" fill="#FFFBEB" stroke="#E2E8F0" strokeWidth="12" />
                <circle
                  cx="60"
                  cy="60"
                  r="44"
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCircum}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[38px] font-black text-amber-900">%{pctLabel}</span>
                <span className="text-[13px] font-extrabold text-slate-700">Kayıp & İsraf</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-[17px] font-extrabold text-slate-900">
                Üretilen Her 3 Gıdadan 1’i Kayboluyor
              </div>
              <div className="text-[14px] font-medium text-slate-600 mt-0.5">
                {wasteCue ? 'Gıda güvencesini zayıflatan görünmez açık' : 'Küresel gıda zinciri analizi'}
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3 stages of loss */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
          {stages.map((s) => (
            <CueReveal key={s.title} visible={s.vis} fromY={10}>
              <div className={`rounded-2xl border p-4 shadow-sm flex items-center gap-4 ${s.cls}`}>
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <s.Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[18px] font-extrabold leading-tight">{s.title}</div>
                  <div className="text-[14px] font-semibold opacity-85 mt-0.5">{s.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 11 – Sürdürülebilir ve Akıllı Tarım (Interface Simulation) */
export function Scene11SmartAgriculture(props: PreviewSceneProps) {
  const sensorCue = hasReachedCue(props, 'Uydu görüntüleri', 0.30);
  const dripCue = hasReachedCue(props, 'Damla sulama ile', 0.62);

  const cursorMoveT = easeOutCubic(cueProgress(props, 'Damla sulama', 0.45, 0.65));
  const cursorX = lerp(220, 415, cursorMoveT);
  const cursorY = lerp(195, 292, cursorMoveT);
  const clicking = props.progress >= 0.58 && props.progress <= 0.66;

  const moisture = dripCue ? 58 : 24;
  const waterSaved = dripCue ? 45 : 0;

  return (
    <TarimFrame
      eyebrow="Bölüm 4 · Çözümler"
      title="Sürdürülebilir ve Akıllı Tarım"
      rightTag="Hassas Tarım Paneli"
      caption="Sensör verisi ve damla sulama ile %45’e varan su tasarrufu sağlanır."
      thumbnail={props.thumbnail}
      ariaLabel="Sürdürülebilir ve Akıllı Tarım"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Live Interactive Smart Farm Dashboard */}
        <div className="col-span-7 relative min-h-0 rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-[17px] font-extrabold text-slate-900">
              <Sprout className="w-5 h-5 text-emerald-600" />
              <span>Akıllı Tarla Kontrol Paneli</span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-[13px] font-extrabold ${
                dripCue
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-300'
                  : 'bg-amber-50 text-amber-900 border border-amber-300'
              }`}
            >
              {dripCue ? 'Damla Sulama Aktif' : 'Sensör İzleme'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[13px] font-bold text-slate-600">Toprak Nem Sensörü</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">%{moisture}</div>
              <div className="text-[13px] font-semibold text-teal-800 mt-0.5">
                {dripCue ? 'İdeal nem dengesi sağlandı' : 'Su ihtiyacı tespit edildi'}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[13px] font-bold text-slate-600">Su Tasarrufu</div>
              <div className="text-[28px] font-black text-emerald-700 mt-1">%{waterSaved}</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-0.5">
                {dripCue ? 'Buharlaşma kaybı en aza indi' : 'Optimizasyon bekleniyor'}
              </div>
            </div>
          </div>

          {/* Interactive action button */}
          <div className="flex items-center justify-between pt-1">
            <div className="text-[14px] font-semibold text-slate-700 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>{sensorCue ? 'Nöbetleşe ekim + yerel tohum planı hazır' : 'Uydu verisi yükleniyor'}</span>
            </div>
            <div
              className={`px-4 py-2.5 rounded-xl font-extrabold text-[14px] flex items-center gap-2 transition-all ${
                dripCue
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-teal-50 text-teal-950 border border-teal-300'
              }`}
            >
              <Droplets className="w-4 h-4" />
              <span>{dripCue ? 'Damla Sulama Açık' : 'Damla Sulamayı Başlat'}</span>
            </div>
          </div>

          {!props.thumbnail && (
            <StagePointerCursor x={cursorX} y={cursorY} clicking={clicking} opacity={sensorCue ? 1 : 0} />
          )}
        </div>

        {/* Right: Real irrigation photo */}
        <div className="col-span-5 min-h-0">
          <PhotoCard
            src={asset('drip-irrigation.jpg')}
            alt="Modern sulama sistemi"
            label="Verimli ve Ekolojik Üretim"
            sublabel="Toprağı yormadan uzun vadeli gıda güvencesi"
            heightClass="h-[260px]"
            accent="border-emerald-300"
          />
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 12 – Kontrol Sorusu 1 */
export function Scene12Quiz1(props: PreviewSceneProps) {
  const answered = hasReachedCue(props, 'Doğru cevap B', 0.77);
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm 5 · Bilgi Kontrolü"
      title="Kendini Dene · Soru 1"
      question="Bir ülkede market rafları gıdayla dolu olmasına rağmen, dar gelirli aileler yüksek fiyatlar nedeniyle ürün satın alamıyorsa gıda güvencesinin hangi boyutu zayıflamıştır?"
      options={[
        { key: 'A', text: 'Bulunabilirlik' },
        { key: 'B', text: 'Erişilebilirlik' },
        { key: 'C', text: 'Kullanılabilirlik' },
        { key: 'D', text: 'Tarımsal çeşitlilik' },
      ]}
      correctKey="B"
      answerPhrase="Doğru cevap B"
      fallbackAnswerProgress={0.77}
      steps={[
        'Ürün raflarda bulunduğu için bulunabilirlik (arz) sorunu yoktur.',
        'Fiyatlar nedeniyle satın alma gücü yetmediğinden ekonomik erişilebilirlik zayıflamıştır.',
      ]}
      stepCues={[
        { phrase: 'Ürün raflarda bulunsa bile', fallback: 0.80 },
        { phrase: 'ekonomik güç yetmiyorsa', fallback: 0.88 },
      ]}
      visualSlot={
        <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3.5 text-[14px] font-bold text-teal-950">
          {answered
            ? 'Sonuç: Ekonomik erişim olmadığında arz tek başına gıda güvencesi sağlamaz.'
            : 'İpucu: FAO’ya göre gıda güvencesinin 4 boyutu: Bulunabilirlik, Erişilebilirlik, Kullanılabilirlik ve İstikrar.'}
        </div>
      }
    />
  );
}

/* SAHNE 13 – Kontrol Sorusu 2 */
export function Scene13Quiz2(props: PreviewSceneProps) {
  const answered = hasReachedCue(props, 'Doğru cevap C', 0.77);
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm 5 · Bilgi Kontrolü"
      title="Kendini Dene · Soru 2"
      question="Yağışların azaldığı ve yer altı su seviyesinin düştüğü bir tarım havzasında, uzun vadeli gıda güvencesini korumak için hangi uygulama en doğrudur?"
      options={[
        { key: 'A', text: 'Çok su isteyen ürünlere geçmek' },
        { key: 'B', text: 'Vahşi salma sulamayı artırmak' },
        { key: 'C', text: 'Damla sulama ve kuraklığa dayanıklı türler' },
        { key: 'D', text: 'Meraları yapılaşmaya açmak' },
      ]}
      correctKey="C"
      answerPhrase="Doğru cevap C"
      fallbackAnswerProgress={0.77}
      steps={[
        'Damla sulama buharlaşma ve akış kaybını azaltarak suyu korur.',
        'Kuraklığa dayanıklı türler iklim riskine karşı üretimi sürdürür.',
      ]}
      stepCues={[
        { phrase: 'Damla sulama su kaybını', fallback: 0.80 },
        { phrase: 'kuraklığa dayanıklı türler ise', fallback: 0.88 },
      ]}
      visualSlot={
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-[14px] font-bold text-amber-950">
          {answered
            ? 'Sonuç: Sürdürülebilir su yönetimi kurak havzalarda üretimin devamlılığını sağlar.'
            : 'İpucu: Tatlı suyun yaklaşık %70’i tarımda kullanıldığı için su verimliliği kritik öneme sahiptir.'}
        </div>
      }
    />
  );
}

/* SAHNE 14 – Büyük Özet ve Kapanış */
export function Scene14Summary(props: PreviewSceneProps) {
  const p1 = hasReachedCue(props, 'Verimli ve akıllı üretimi', 0.25);
  const p2 = hasReachedCue(props, 'adil ve sürekli erişimi', 0.36);
  const p3 = hasReachedCue(props, 'israfın önlenmesini', 0.48);
  const p4 = hasReachedCue(props, 'su ile toprağın korunmasını', 0.60);
  const goalCue = hasReachedCue(props, 'güvence altına alabiliriz', 0.78);

  const pillars = [
    { title: 'Verimli ve Akıllı Üretim', Icon: Sprout, vis: p1, cls: 'bg-teal-50 border-teal-300 text-teal-950' },
    { title: 'Adil ve Sürekli Erişim', Icon: CheckCircle2, vis: p2, cls: 'bg-sky-50 border-sky-300 text-sky-950' },
    { title: 'Kayıp ve İsrafın Önlenmesi', Icon: Recycle, vis: p3, cls: 'bg-amber-50 border-amber-300 text-amber-950' },
    { title: 'Su ve Toprak Koruması', Icon: Droplets, vis: p4, cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 5 · Bütüncül Özet"
      title="Geleceğin Gıda Güvencesi"
      rightTag="COĞ.11.5.1"
      caption="Sürdürülebilir tarım politikaları bugünün ve yarının sofralarını korur."
      thumbnail={props.thumbnail}
      ariaLabel="Geleceğin Gıda Güvencesi Özeti"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 items-center">
        {/* Left: 4 pillars */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3">
          {pillars.map((p) => (
            <CueReveal key={p.title} visible={p.vis} fromY={10}>
              <div className={`rounded-2xl border px-4 py-3 shadow-sm flex items-center gap-3.5 ${p.cls}`}>
                <p.Icon className="w-6 h-6 shrink-0" />
                <span className="text-[18px] font-extrabold">{p.title}</span>
              </div>
            </CueReveal>
          ))}
        </div>

        {/* Center arrow */}
        <div className="col-span-1 min-h-0 flex items-center justify-center">
          <ArrowRight className={`w-8 h-8 ${goalCue ? 'text-teal-700' : 'text-slate-400'}`} />
        </div>

        {/* Right: Synthesis goal */}
        <div className="col-span-5 min-h-0 flex items-center justify-center">
          <CueReveal visible={goalCue} fromY={10}>
            <div className="rounded-2xl bg-white border-2 border-teal-600 p-6 shadow-md flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="text-[24px] font-black text-slate-900">Güçlü Gıda Güvencesi</div>
              <p className="text-[15px] font-semibold text-slate-700 leading-relaxed">
                Üretim, erişim, koruma ve sürdürülebilirlik bir arada olduğunda herkes için yeterli ve sağlıklı gıda sağlanır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </TarimFrame>
  );
}
