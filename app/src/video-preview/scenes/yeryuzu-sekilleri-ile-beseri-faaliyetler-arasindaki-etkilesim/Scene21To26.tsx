'use client';

import React from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Compass,
  Construction,
  Hammer,
  Leaf,
  Mountain,
  Scale,
  ShieldCheck,
  Sparkles,
  Sprout,
  Waves,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { CenteredAtlasMap, projectCenteredMap, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, cueRemainingSec, easeOutCubic, hasReachedCue } from '../../timeline';
import { assetPath, CueReveal, GEO_COLORS, GeoPhotoCard, r2, ThinkTimerPill } from './shared';

/** SAHNE 21 – DOĞAL TOPOĞRAFYAYI KORUYARAK ULAŞIM (before-after) */
export function Scene21TunelVeViyaduk(props: PreviewSceneProps) {
  const showCozum = hasReachedCue(props, 'tünel veya viyadük', 0.34);
  const showAzaltma = hasReachedCue(props, 'müdahaleleri azaltmaya', 0.64);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Sürdürülebilir Mühendislik • Ulaşım"
      title="Doğal Topoğrafyayı Koruyarak Ulaşım"
      rightTag="Tünel &amp; Viyadük"
      caption="Tünel ve viyadükler dağlık arazide geniş kazıları önleyerek doğal çevre üzerindeki etkiyi azaltır."
      thumbnail={props.thumbnail}
      ariaLabel="Dağlık arazide tünel fotoğrafı ve yamaç kazısı ile tünel-viyadük karşılaştırması"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('12-daglik-tunel-viyaduk.jpg')}
            alt="Dağlık arazide doğaya uyumlu ulaşım tüneli"
            title="Dağlık Alanda Tünel Çözümü"
            badge="Gerçek Fotoğraf"
            subtitle="Yamacın tamamını kazmak yerine dağın içinden veya üzerinden geçiş"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showCozum}>
            <div className="p-5 rounded-2xl bg-rose-50/90 border border-rose-300 shadow-sm">
              <div className="text-[16px] font-black text-rose-950 mb-1">
                Klasik Yöntem: Geniş Yamaç Kazısı
              </div>
              <p className="text-[14px] font-semibold text-rose-900 leading-snug">
                Yüksek hacimli hafriyat, bitki örtüsü kaybı ve heyelan/erozyon riskini artırır.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showAzaltma}>
            <div className="p-5 rounded-2xl bg-emerald-50/95 border-2 border-emerald-500/50 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldCheck className="w-6 h-6 text-emerald-700" />
                <span className="text-[17px] font-black text-emerald-950">
                  Koruyucu Çözüm: Tünel &amp; Viyadük
                </span>
              </div>
              <p className="text-[14.5px] font-semibold text-emerald-900 leading-relaxed">
                Yamaç bütünlüğü korunur, yol kısalır ve doğal topoğrafyaya verilen zarar en aza iner.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 22 – İNSAN VE TOPOĞRAFYA ARASINDAKİ ÇİFT YÖNLÜ ETKİLEŞİM (process-flow) */
export function Scene22CiftYonluEtkilesim(props: PreviewSceneProps) {
  const showTopArc = hasReachedCue(props, 'Yeryüzü şekilleri insanların', 0.25);
  const showBottomArc = hasReachedCue(props, 'İnsanlar da yaptıkları', 0.58);

  const topP = cueProgress(props, 'Yeryüzü şekilleri insanların', 0.22, 0.54, 1.0);
  const botP = cueProgress(props, 'İnsanlar da yaptıkları', 0.55, 0.88, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Bütüncül Bakış"
      title="Çift Yönlü Etkileşim Döngüsü"
      rightTag="Sürekli Döngü"
      caption="Doğal topoğrafya ve beşerî faaliyetler birbirini karşılıklı olarak şekillendirir."
      thumbnail={props.thumbnail}
      ariaLabel="Doğal topoğrafya ve beşerî faaliyetler arasındaki çift yönlü etkileşim döngüsü"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex items-center justify-center min-h-0">
        <div className="w-full h-full rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden">
          <svg viewBox="0 0 1120 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect x="0" y="0" width="1120" height="400" fill="#F8F5EE" />
            {/* Left Node: Natural Topography */}
            <g transform="translate(110, 130)">
              <rect width="270" height="140" rx="22" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
              <text x="135" y="58" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="900">
                Doğal Topoğrafya
              </text>
              <text x="135" y="92" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="700">
                Ova, Dağ, Vadi, Kayaç
              </text>
            </g>

            {/* Right Node: Human Activities */}
            <g transform="translate(740, 130)">
              <rect width="270" height="140" rx="22" fill="#FFFBEB" stroke="#B45309" strokeWidth="3" />
              <text x="135" y="58" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900">
                Beşerî Faaliyetler
              </text>
              <text x="135" y="92" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="700">
                Yerleşme, Tarım, Ulaşım, Turizm
              </text>
            </g>

            {/* Top Curved Arrow: Nature -> Human */}
            {showTopArc && (
              <g>
                <path
                  d="M 380 165 Q 560 55 740 165"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="410"
                  strokeDashoffset={r2(410 * (1 - topP))}
                />
                <rect x="430" y="58" width="260" height="36" rx="18" fill="#059669" opacity={r2(topP)} />
                <text x="560" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" opacity={r2(topP)}>
                  Yerleşme ve Ekonomiyi Etkiler →
                </text>
              </g>
            )}

            {/* Bottom Curved Arrow: Human -> Nature */}
            {showBottomArc && (
              <g>
                <path
                  d="M 740 235 Q 560 345 380 235"
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="410"
                  strokeDashoffset={r2(410 * (1 - botP))}
                />
                <rect x="425" y="306" width="270" height="36" rx="18" fill="#B45309" opacity={r2(botP)} />
                <text x="560" y="330" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" opacity={r2(botP)}>
                  ← Yeryüzü Şekillerini Değiştirir
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 23 – KONU ÖZETİ: DOĞAL TOPOĞRAFYA VE EKONOMİ (data-visualization) */
export function Scene23OzetDogalEkonomi(props: PreviewSceneProps) {
  const showTarim = hasReachedCue(props, 'Nil Vadisi ve Çukurova', 0.16);
  const showHayvan = hasReachedCue(props, "Elevit ve Hakkâri'de", 0.38);
  const showTurizm = hasReachedCue(props, "Pamukkale'de doğal", 0.58);
  const showUlasim = hasReachedCue(props, "İstanbul Boğazı'nda ise", 0.78);

  const cLon = 34.5;
  const cLat = 36.2;
  const zoom = 3.1;
  const [nilX, nilY] = projectCenteredMap(31.2, 30.0, cLon, cLat, zoom);
  const [cukX, cukY] = projectCenteredMap(35.3, 36.9, cLon, cLat, zoom);
  const [elX, elY] = projectCenteredMap(41.0, 40.8, cLon, cLat, zoom);
  const [hakX, hakY] = projectCenteredMap(43.7, 37.5, cLon, cLat, zoom);
  const [pamX, pamY] = projectCenteredMap(29.1, 37.9, cLon, cLat, zoom);
  const [istX, istY] = projectCenteredMap(29.0, 41.0, cLon, cLat, zoom);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Konu Özeti • Bölüm 1"
      title="Doğal Topoğrafya ve Ekonomi"
      rightTag="Bölgesel Özet"
      caption="Her coğrafi alan kendi yeryüzü şekline uygun ekonomik faaliyetlerle öne çıkar."
      thumbnail={props.thumbnail}
      ariaLabel="Doğu Akdeniz ve Türkiye haritası üzerinde doğal topoğrafya ve ekonomi özeti"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: CenteredAtlasMap */}
        <div className="col-span-6 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] shadow-sm bg-[#D3E5F2]">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {showTarim && (
              <g>
                <circle cx={r2(nilX)} cy={r2(nilY)} r="7" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(nilX + 10)} y={r2(nilY + 4)} fill="#065F46" fontSize="13" fontWeight="900">Nil</text>
                <circle cx={r2(cukX)} cy={r2(cukY)} r="7" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(cukX)} y={r2(cukY - 12)} textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="900">Çukurova</text>
              </g>
            )}
            {showHayvan && (
              <g>
                <circle cx={r2(elX)} cy={r2(elY)} r="7" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(elX)} y={r2(elY - 12)} textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">Elevit</text>
                <circle cx={r2(hakX)} cy={r2(hakY)} r="7" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(hakX)} y={r2(hakY + 18)} textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">Hakkâri</text>
              </g>
            )}
            {showTurizm && (
              <g>
                <circle cx={r2(pamX)} cy={r2(pamY)} r="7" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(pamX)} y={r2(pamY + 18)} textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="900">Pamukkale</text>
              </g>
            )}
            {showUlasim && (
              <g>
                <circle cx={r2(istX)} cy={r2(istY)} r="7" fill="#B45309" stroke="#FFFFFF" strokeWidth="2" />
                <text x={r2(istX + 10)} y={r2(istY - 8)} fill="#78350F" fontSize="13" fontWeight="900">İstanbul</text>
              </g>
            )}
          </CenteredAtlasMap>
        </div>

        {/* Right: 4 Sequential Summary Cards */}
        <div className="col-span-6 flex flex-col justify-center gap-3 min-h-0">
          <CueReveal visible={showTarim}>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center gap-3">
              <Sprout className="w-6 h-6 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[16px] font-black text-emerald-950">Nil Vadisi &amp; Çukurova</div>
                <div className="text-[13.5px] font-semibold text-emerald-900">Verimli alüvyal ovalar → Yoğun tarım</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showHayvan}>
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-300 flex items-center gap-3">
              <Mountain className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <div className="text-[16px] font-black text-teal-950">Elevit &amp; Hakkâri</div>
                <div className="text-[13.5px] font-semibold text-teal-900">Yüksek ve engebeli arazi → Hayvancılık ve yaylacılık</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showTurizm}>
            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-300 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-sky-700 shrink-0" />
              <div>
                <div className="text-[16px] font-black text-sky-950">Pamukkale Travertenleri</div>
                <div className="text-[13.5px] font-semibold text-sky-900">Karstik doğal güzellik → Turizm ekonomisi</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showUlasim}>
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 flex items-center gap-3">
              <Compass className="w-6 h-6 text-amber-700 shrink-0" />
              <div>
                <div className="text-[16px] font-black text-amber-950">İstanbul Boğazı</div>
                <div className="text-[13.5px] font-semibold text-amber-900">Asma köprü → Kıtalar arası hızlı ulaşım</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24 – KONU ÖZETİ: İNSANIN TOPOĞRAFYAYA ETKİSİ (timeline-map) */
export function Scene24OzetInsanEtkisi(props: PreviewSceneProps) {
  const showBaraj = hasReachedCue(props, 'barajlar', 0.14);
  const showMaden = hasReachedCue(props, 'maden ocakları', 0.28);
  const showYol = hasReachedCue(props, 'yollar', 0.42);
  const showPolder = hasReachedCue(props, 'polder arazileri', 0.62);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Konu Özeti • Bölüm 2"
      title="İnsanın Topoğrafyaya Etkisi"
      rightTag="4 Temel Dönüşüm"
      caption="Barajlar, maden ocakları, yollar ve polder arazileri insanın yeryüzündeki izleridir."
      thumbnail={props.thumbnail}
      ariaLabel="İnsanın topoğrafyaya etkisini özetleyen 4 adım"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 overflow-hidden">
        <CueReveal visible={showBaraj} offsetY={0} className="h-full min-h-0">
          <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-sky-500/45 shadow-sm flex flex-col justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Waves className="w-6 h-6" />
            </div>
            <div className="text-[18px] font-black text-slate-900">1. Barajlar</div>
            <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
              Vadi tabanları su altında kalarak yapay rezervuarlara dönüşür.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={showMaden} className="h-full min-h-0">
          <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-amber-500/45 shadow-sm flex flex-col justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Hammer className="w-6 h-6" />
            </div>
            <div className="text-[18px] font-black text-slate-900">2. Maden Ocakları</div>
            <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
              Basamaklı açık kazılar arazi profilinde kalıcı çukurlar oluşturur.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={showYol} className="h-full min-h-0">
          <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-slate-400/50 shadow-sm flex flex-col justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
              <Construction className="w-6 h-6" />
            </div>
            <div className="text-[18px] font-black text-slate-900">3. Yollar &amp; Tüneller</div>
            <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
              Yarma, dolgu, tünel ve viyadüklerle dağlık hatlar aşılır.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={showPolder} className="h-full min-h-0">
          <div className="h-full p-5 rounded-2xl bg-emerald-50/95 border-2 border-emerald-500/55 shadow-sm flex flex-col justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Sprout className="w-6 h-6" />
            </div>
            <div className="text-[18px] font-black text-emerald-950">4. Polder Arazileri</div>
            <p className="text-[14px] font-semibold text-emerald-900 leading-relaxed">
              Hollanda’da set ve kanallarla denizden kazanılan beşerî tarım arazileri.
            </p>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 25 – ÇÖZÜMLÜ KONTROL SORUSU (knowledge-challenge) */
export function Scene25KontrolSorusu(props: PreviewSceneProps) {
  const showA = hasReachedCue(props, 'A) Yüksek', 0.24);
  const showB = hasReachedCue(props, 'B) Geniş', 0.34);
  const showC = hasReachedCue(props, 'C) Soğuk', 0.44);
  const showD = hasReachedCue(props, 'D) Yoğun', 0.52);
  const showAnswer = hasReachedCue(props, 'Doğru cevap B', 0.66);

  const pauseRem = cueRemainingSec(props, 'Doğru cevap B', 0.66);
  const showTimer = hasReachedCue(props, 'orman örtüsü', 0.56) && !showAnswer;

  const options = [
    { key: 'A', text: 'Yüksek ve engebeli arazi', visible: showA, correct: false },
    { key: 'B', text: 'Geniş ve verimli alüvyal ova', visible: showB, correct: true },
    { key: 'C', text: 'Soğuk iklim koşulları', visible: showC, correct: false },
    { key: 'D', text: 'Yoğun orman örtüsü', visible: showD, correct: false },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Öğrenme Kontrolü"
      title="Çözümlü Kontrol Sorusu"
      rightTag="COĞ.10.3.5"
      caption={
        showAnswer
          ? 'Doğru cevap B: Çukurova akarsuların taşıdığı verimli alüvyonlarla oluşmuş düz bir ovadır.'
          : 'Seçenekleri dikkatle incele ve doğru cevabı belirle.'
      }
      thumbnail={props.thumbnail}
      ariaLabel="Çukurova pamuk tarımı kontrol sorusu ve adım adım çözümü"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Question Box */}
        <div className="p-5 rounded-2xl bg-white/95 border-2 border-teal-600/40 shadow-sm flex items-center justify-between gap-4 shrink-0">
          <div className="text-[20px] font-black text-slate-900 leading-snug">
            Çukurova&apos;da pamuk tarımının gelişmesinde aşağıdaki özelliklerden hangisi daha belirleyicidir?
          </div>
          {showTimer && <ThinkTimerPill remainingSec={pauseRem} progress={1 - pauseRem / 3} label="Düşün" />}
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-2 gap-4 shrink-0">
          {options.map((opt) => {
            const isHighlighted = showAnswer && opt.correct;
            const isDimmed = showAnswer && !opt.correct;
            return (
              <CueReveal key={opt.key} visible={opt.visible}>
                <div
                  className={`p-4 rounded-2xl border-2 shadow-sm flex items-center justify-between gap-3 transition-colors duration-300 ${
                    isHighlighted
                      ? 'bg-emerald-50 border-emerald-600'
                      : isDimmed
                        ? 'bg-white/70 border-slate-200 opacity-55'
                        : 'bg-white/95 border-[#D6CCB8]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-xl font-black text-[17px] flex items-center justify-center shrink-0 ${
                        isHighlighted ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[17px] font-extrabold text-slate-900">{opt.text}</span>
                  </div>
                  {isHighlighted && <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />}
                </div>
              </CueReveal>
            );
          })}
        </div>

        {/* Solution Explanation */}
        <CueReveal visible={showAnswer} className="shrink-0">
          <div className="p-4 rounded-2xl bg-emerald-50/95 border-2 border-emerald-500/50 shadow-sm">
            <div className="text-[16px] font-black text-emerald-950 mb-1">
              Adım Adım Çözüm
            </div>
            <p className="text-[14.5px] font-semibold text-emerald-900 leading-relaxed">
              Seyhan ve Ceyhan nehirlerinin taşıdığı verimli alüvyonlar Çukurova’yı geniş ve düz bir delta ovasına dönüştürmüştür. Bu topoğrafik yapı tarımsal üretimi kolaylaştırır.
            </p>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 26 – KAPANIŞ ETKİNLİĞİ: SÜRDÜRÜLEBİLİRLİK (knowledge-challenge) */
export function Scene26Surdurulebilirlik(props: PreviewSceneProps) {
  const showDenge = hasReachedCue(props, 'doğal çevreyi koruyacak', 0.45);
  const showSoru = hasReachedCue(props, 'hangi doğal özellikler', 0.72);
  const balP = cueProgress(props, 'doğal çevreyi koruyacak', 0.4, 0.75, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Kapanış &amp; Sürdürülebilirlik"
      title="Gelecek İçin Denge"
      rightTag="Sorgulama"
      caption="Doğal çevreyi korumak, sürdürülebilir arazi kullanımının temelidir."
      thumbnail={props.thumbnail}
      ariaLabel="İnsan ihtiyaçları ve doğal çevreyi koruma dengesi sürdürülebilirlik kapanış etkinliği"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5 min-h-0 overflow-hidden">
        {/* Main Question Card */}
        <div className="p-6 rounded-2xl bg-white/95 border-2 border-teal-600/40 shadow-sm text-center">
          <div className="text-[21px] font-black text-slate-900 leading-snug">
            İnsanların doğal topoğrafyayı değiştirerek yeni yerleşme ve tarım alanları kazanması, doğaya zarar vermeden sürdürülebilir biçimde gerçekleştirilebilir mi?
          </div>
        </div>

        {/* Balance Visualization */}
        <div className="grid grid-cols-3 gap-5 items-center">
          <div className="p-5 rounded-2xl bg-amber-50/95 border border-amber-300 shadow-sm text-center">
            <Construction className="w-8 h-8 text-amber-700 mx-auto mb-2" />
            <div className="text-[17px] font-black text-amber-950">İnsan İhtiyaçları</div>
            <div className="text-[13.5px] font-semibold text-amber-900 mt-1">
              Barınma, tarım ve güvenli ulaşım
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-500"
              style={{
                backgroundColor: showDenge ? '#ECFDF5' : '#FEF3C7',
                borderColor: showDenge ? '#059669' : '#D97706',
                transform: `rotate(${r2((1 - balP) * -8)}deg)`,
              }}
            >
              <Scale className={`w-8 h-8 ${showDenge ? 'text-emerald-700' : 'text-amber-700'}`} />
            </div>
            <span className="text-[14px] font-black text-slate-800">
              {showDenge ? 'Sürdürülebilir Denge' : 'Denge Arayışı'}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/95 border border-emerald-300 shadow-sm text-center">
            <Leaf className="w-8 h-8 text-emerald-700 mx-auto mb-2" />
            <div className="text-[17px] font-black text-emerald-950">Doğal Çevreyi Koruma</div>
            <div className="text-[13.5px] font-semibold text-emerald-900 mt-1">
              Bitki örtüsü, su yatakları ve verimli toprak
            </div>
          </div>
        </div>

        {/* Final Discussion Prompt */}
        <CueReveal visible={showSoru}>
          <div className="p-4 rounded-2xl bg-teal-50/95 border-2 border-teal-600/50 shadow-sm text-center">
            <span className="text-[17px] font-black text-teal-950">
              Sence yeni bir yerleşme alanı oluştururken hangi doğal özellikler mutlaka korunmalıdır?
            </span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
