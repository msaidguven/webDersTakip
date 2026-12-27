'use client';

import React from 'react';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ArticulatedArmSvg,
  CueReveal,
  DHS_COLORS,
  DhsPhotoCard,
  DhsStage,
  FlowArrow,
  ThinkTimer,
  r2,
} from './shared';

/** SAHNE 15 — YOĞUN EGZERSİZ SONRASI KASLARDA NELER OLUR? */
export function DhsScene15EgzersizSonrasiKaslar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const painCue = hasReachedCue(props, 'kaslarında ağrı', 0.25);
  const lactateCue = hasReachedCue(props, 'laktat mıdır', 0.48);
  const microCue = hasReachedCue(props, 'mikroskobik yapısına', 0.78);

  const zoomP = easeInOutCubic(cueProgress(props, 'mikroskobik yapısına', 0.7, 1.0, 1.5));

  return (
    <DhsStage
      ariaLabel="Yoğun egzersiz sonrası kaslarda neler olur"
      title="Yoğun Egzersiz Sonrası Kaslarda Neler Olur?"
      rightTag="Merak ve Sorgulama"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DhsPhotoCard
            src="iskelet-kas-lifleri.jpg"
            alt="İskelet kası lifleri anatomik yapısı"
            label="İskelet Kası Lifleri (CC BY 4.0)"
            sublabel="Kas demetleri içindeki silindirik kas lifleri"
            accentColor={DHS_COLORS.rose}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-3 flex flex-col min-h-0">
          <div
            className="flex-1 min-h-0 transition-transform duration-500 flex flex-col"
            style={{ transform: `scale(${r2(lerp(1, 1.05, zoomP))})` }}
          >
            <DhsPhotoCard
              src="iskelet-kasi-mikroskopik.jpg"
              alt="İskelet kası boyuna mikroskopik kesiti"
              label="Mikroskobik Düzey"
              sublabel="Egzersiz sonrası liflerin mikroskobik görünümü"
              accentColor={DHS_COLORS.amber}
              imgHeightClass="h-[290px]"
              className="flex-1"
            />
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">
              Soru
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
              Kas ağrısının nedeni gerçekten laktat mı?
            </div>
          </div>

          <CueReveal visible={painCue}>
            <div className="rounded-xl bg-white/95 border border-slate-200 p-4 shadow-sm">
              <div className="text-[16px] font-bold text-slate-800">
                Egzersizden ertesi gün bile hissedilen kas hassasiyeti...
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={lactateCue && microCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-300 p-4 shadow-sm">
              <div className="text-[15px] font-extrabold text-teal-950">
                Yanıt için kas liflerinin mikroskobik yapısını inceleyelim.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 16 — KAS MİKRO HASARI VE AĞRI */
export function DhsScene16KasMikroHasari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const microCue = hasReachedCue(props, 'mikroskobik düzeyde', 0.25);
  const damageCue = hasReachedCue(props, 'yapısal hasarlar', 0.45);
  const repairCue = hasReachedCue(props, 'onarım ve yenilenme', 0.65);
  const painCue = hasReachedCue(props, 'kas ağrısıyla ilişkilidir', 0.82);

  return (
    <DhsStage
      ariaLabel="Kas mikro hasarı ve ağrı"
      title="Kas Mikro Hasarı ve Ağrı"
      rightTag="Yapısal Değişim ve Onarım"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="kas-lifleri-normal.jpg"
            alt="Sağlıklı kas lifleri mikroskobik görünümü"
            label="Sağlıklı Kas Lifleri (CC0)"
            sublabel="Düzenli dizilmiş sağlıklı miyofibril yapısı"
            accentColor={DHS_COLORS.teal}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="sarkomer-yapisi.svg"
            alt="Sarkomer yapısı bilimsel diyagramı"
            label="Sarkomer Birimi (CC BY-SA)"
            sublabel="Kasılma birimi olan sarkomerlerde mikroskobik zorlanma"
            accentColor={DHS_COLORS.rose}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-4 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="text-[16px] font-black text-rose-950 shrink-0">
            Kas Mikro Hasarı Süreci
          </div>

          <div className="flex-1 min-h-0 my-2 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
            <svg viewBox="0 0 320 220" className="w-full h-full">
              {/* Sarkomer Z çizgileri */}
              {[50, 120, 190, 260].map((zx, idx) => (
                <line
                  key={zx}
                  x1={zx}
                  y1="45"
                  x2={damageCue && idx === 2 ? zx + 7 : zx}
                  y2="145"
                  stroke={damageCue && idx === 2 ? '#E11D48' : '#0D9488'}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}
              {/* Aktin-miyozin bantları */}
              {[68, 95, 122].map((y) => (
                <line key={y} x1="50" y1={y} x2="260" y2={y} stroke="#FB7185" strokeWidth="6" strokeDasharray={damageCue ? '14 6' : undefined} />
              ))}

              {/* Hasar odak halkası */}
              {microCue && damageCue && (
                <circle cx="195" cy="95" r="32" fill="none" stroke="#E11D48" strokeWidth="3" strokeDasharray="6 4" />
              )}

              {/* Onarım etiketi */}
              <text x="160" y="185" textAnchor="middle" fill={repairCue ? '#059669' : '#475569'} fontSize="14" fontWeight="900">
                {repairCue ? 'Onarım ve Yenilenme Başlar' : 'Mikroskobik Yapısal Zedelenme'}
              </text>
            </svg>
          </div>

          <CueReveal visible={painCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[14px] font-bold text-rose-950 shrink-0">
              Hassasiyet ve doku onarımı egzersiz sonrası ağrıyla ilişkilidir.
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 17 — LAKTAT BİRİKİMİ YANILGISI */
export function DhsScene17LaktatYanigisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mythFade = hasReachedCue(props, 'doğru değildir', 0.25);
  const lactateDrop = hasReachedCue(props, 'laktat düzeyi', 0.45);
  const damageFact = hasReachedCue(props, 'mikroskobik yapısal hasarların', 0.65);
  const timelineDraw = easeOutCubic(cueProgress(props, 'daha uzun sürebilir', 0.72, 1.0, 1.5));

  return (
    <DhsStage
      ariaLabel="Laktat birikimi yanılgısı"
      title="Laktat Birikimi Yanılgısı"
      rightTag="Yanılgı Giderme"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Eski Yanılgı */}
        <div
          className={`col-span-5 rounded-2xl border-2 p-5 flex flex-col justify-between min-h-0 transition-all duration-500 ${
            mythFade ? 'bg-slate-100/80 border-slate-300 opacity-65' : 'bg-rose-50 border-rose-300 opacity-100'
          }`}
        >
          <div>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[13px] font-black">
              Yaygın Yanılgı
            </span>
            <div className="text-[26px] font-black text-slate-900 mt-3 line-through decoration-rose-500">
              Laktat Birikimi
            </div>
            <div className="text-[16px] font-medium text-slate-700 mt-2">
              Egzersiz sonrası ertesi gün oluşan ağrının günlerce kasta kalan laktik asitten kaynaklandığı sanılırdı.
            </div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-[15px] font-bold text-slate-800">
            Gerçek: Laktat düzeyi egzersizden kısa süre sonra normale döner.
          </div>
        </div>

        {/* Sağ: Güncel Bilimsel Açıklama + Zaman Çizelgesi */}
        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-emerald-400 p-5 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-[13px] font-black">
              Bilimsel Açıklama
            </span>
            <span className="text-[16px] font-black text-emerald-900">Kas Liflerinde Mikro Hasar</span>
          </div>

          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 580 240" className="w-full h-full">
              <line x1="60" y1="195" x2="530" y2="195" stroke="#334155" strokeWidth="3" />
              <line x1="60" y1="195" x2="60" y2="30" stroke="#334155" strokeWidth="3" />
              <text x="295" y="222" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
                Egzersiz Sonrası Geçen Süre →
              </text>

              {/* Laktat hızla düşer */}
              {lactateDrop && (
                <g>
                  <path
                    d="M 70 65 Q 115 70 155 185 L 510 188"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4"
                  />
                  <text x="175" y="68" fill="#B45309" fontSize="14" fontWeight="900">
                    Laktat kısa sürede normale döner
                  </text>
                </g>
              )}

              {/* Mikro hasar onarımı daha uzun sürer */}
              {damageFact && (
                <g>
                  <path
                    d={`M 70 180 Q 170 75 ${r2(lerp(200, 480, timelineDraw))} ${r2(lerp(95, 165, timelineDraw))}`}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <text x="345" y="92" fill="#065F46" fontSize="14" fontWeight="900">
                    Mikro hasar onarımı daha uzun sürer
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="text-[15px] font-bold text-emerald-950 shrink-0">
            Egzersiz sonrası ağrının temel nedeni kas dokusundaki mikro hasarlardır.
          </div>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 18 — BİLGİLERİ BİRLEŞTİRELİM: HAREKETTEN KAS FİZYOLOJİSİNE */
export function DhsScene18BilgileriBirlestirelim(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'somatik sinir sistemi', fallbackProgress: 0.14 },
    { phrase: 'Motor nöronlar', fallbackProgress: 0.28 },
    { phrase: 'Kaslar kuvvet üretir', fallbackProgress: 0.42 },
    { phrase: 'eşik şiddetine ulaşılması', fallbackProgress: 0.62 },
    { phrase: 'mikro hasarlar', fallbackProgress: 0.84 },
  ]);

  const showBiomech = stage <= 3;
  const showThreshold = stage === 4;
  const showMicro = stage >= 5;

  return (
    <DhsStage
      ariaLabel="Bilgileri birleştirelim: hareketten kas fizyolojisine"
      title="Bilgileri Birleştirelim: Hareketten Kas Fizyolojisine"
      rightTag="Bütüncül Sentez"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Üst: 5 adımlı sentez şeridi */}
        <div className="grid grid-cols-5 gap-3 shrink-0">
          {[
            { title: '1. Sinirsel Komut', active: stage >= 1 },
            { title: '2. Motor Nöron', active: stage >= 2 },
            { title: '3. Kasılma & Kaldıraç', active: stage >= 3 },
            { title: '4. Eşik Şiddeti', active: stage >= 4 },
            { title: '5. Mikro Hasar', active: stage >= 5 },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border-2 px-3 py-2.5 text-center transition-all ${
                item.active ? 'bg-teal-50 border-teal-500 text-teal-950' : 'bg-white/80 border-slate-200 text-slate-500'
              }`}
            >
              <div className="text-[14px] font-black">{item.title}</div>
            </div>
          ))}
        </div>

        {/* Alt: Aşamaya göre tek odaklı görsel sahne */}
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex items-center justify-center overflow-hidden">
          {showBiomech && (
            <svg viewBox="0 0 900 320" className="w-full h-full">
              <rect x="40" y="110" width="180" height="75" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <text x="130" y="152" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Somatik Sistem</text>
              <FlowArrow x1={225} y1={148} x2={290} y2={148} t={stage >= 2 ? 1 : 0.2} color={DHS_COLORS.amber} />

              <rect x="295" y="110" width="175" height="75" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" opacity={stage >= 2 ? 1 : 0.3} />
              <text x="382" y="152" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Motor Nöron</text>
              <FlowArrow x1={475} y1={148} x2={540} y2={148} t={stage >= 3 ? 1 : 0} color={DHS_COLORS.rose} />

              <ArticulatedArmSvg
                cx={660}
                cy={215}
                flexion={stage >= 3 ? 0.7 : 0.15}
                scale={0.85}
                highlightBone={stage >= 3}
                highlightJoint={stage >= 3}
                highlightBiceps={stage >= 3}
                showLeverOverlay={stage >= 3}
              />
            </svg>
          )}

          {showThreshold && (
            <svg viewBox="0 0 800 300" className="w-full h-full">
              <line x1="120" y1="240" x2="680" y2="240" stroke="#334155" strokeWidth="3" />
              <line x1="120" y1="240" x2="120" y2="40" stroke="#334155" strokeWidth="3" />
              <line x1="360" y1="45" x2="360" y2="240" stroke="#D97706" strokeWidth="3" strokeDasharray="8 6" />
              <rect x="200" y="232" width="70" height="8" rx="4" fill="#94A3B8" />
              <rect x="410" y="80" width="70" height="160" rx="8" fill="#0D9488" />
              <rect x="540" y="80" width="70" height="160" rx="8" fill="#0284C7" />
              <text x="490" y="62" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
                Eşik ve Üzerinde Tam Yanıt (Ya Hep Ya Hiç)
              </text>
            </svg>
          )}

          {showMicro && (
            <div className="w-full h-full grid grid-cols-12 gap-5 items-center min-h-0">
              <div className="col-span-6 h-full min-h-0">
                <DhsPhotoCard
                  src="kas-dokusu-enine.jpg"
                  alt="İskelet kası dokusu mikroskobik görünümü"
                  label="Kas Lifleri Mikroskobisi (CC0)"
                  sublabel="Yoğun egzersiz sonrası kas liflerinde mikroskobik onarım"
                  accentColor={DHS_COLORS.rose}
                  imgHeightClass="h-[225px]"
                  className="h-full"
                />
              </div>
              <div className="col-span-6 rounded-2xl bg-rose-50 border border-rose-200 p-6">
                <div className="text-[22px] font-black text-rose-950">Mikro Hasar ve Yenilenme</div>
                <div className="text-[16px] font-semibold text-slate-700 mt-2">
                  Yoğun kasılmalar sonrası oluşan mikroskobik yapısal zedelenmeler dokuda onarım sürecini başlatır.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 19 — KONTROL SORUSU 1: KAPI VE KOL MEKANİZMASI */
export function DhsScene19KontrolSorusu1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'doğru cevap B', 0.95);
  const remSec = cueRemainingSec(props, 'menteşeyi düşünelim', 0.42);
  const thinkingActive = !showAnswer && remSec > 0 && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  const options = [
    { id: 'A', text: 'A) Kas – Kemik – Eklem' },
    { id: 'B', text: 'B) Eklem – Kemik – Kas' },
    { id: 'C', text: 'C) Kemik – Kas – Eklem' },
    { id: 'D', text: 'D) Eklem – Kas – Kemik' },
  ];

  return (
    <DhsStage
      ariaLabel="Kontrol sorusu 1: kapı ve kol mekanizması"
      title="Kontrol Sorusu 1: Kapı ve Kol Mekanizması"
      rightTag="Soru 1"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="kapi-mentesesi.jpg"
            alt="Kapı menteşesi mekanik karşılaştırma"
            label="Kapı Mekanizması"
            sublabel="Menteşe · Kapı Kanadı · İten Kuvvet"
            accentColor={DHS_COLORS.sky}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-8 flex flex-col justify-between gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-sky-300 p-4 shadow-sm shrink-0">
            <div className="text-[20px] font-black text-slate-900 leading-snug">
              Bir kapının menteşesi, kapı kanadı ve kapıyı iten kuvvet düşünüldüğünde bunların insan kolundaki karşılıkları hangisidir?
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-3">
              {options.map((opt) => {
                const isCorrect = opt.id === 'B';
                return (
                  <div
                    key={opt.id}
                    className={`rounded-xl border-2 px-4 py-2.5 text-[16px] font-bold transition-all ${
                      showAnswer && isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    {opt.text}
                  </div>
                );
              })}
            </div>
          </div>

          {!showAnswer ? (
            <div className="flex-1 min-h-0 flex items-center justify-center">
              {thinkingActive ? (
                <svg viewBox="0 0 700 100" className="w-full h-[96px]">
                  <ThinkTimer y={50} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
                </svg>
              ) : (
                <div className="text-[17px] font-bold text-slate-500">Eşleştirmeyi dikkatle değerlendir...</div>
              )}
            </div>
          ) : (
            <CueReveal visible={showAnswer}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center justify-between gap-4 shadow-sm">
                <div className="text-[16px] font-bold text-emerald-950">
                  Menteşe → Eklem · Kapı kanadı → Kemik · Kuvvet → Kas
                </div>
                <div className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-[18px] font-black shrink-0">
                  Doğru cevap: B
                </div>
              </div>
            </CueReveal>
          )}
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 20 — KONTROL SORUSU 2: YA HEP YA HİÇ PRENSİBİ */
export function DhsScene20KontrolSorusu2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'doğru cevap B', 0.96);
  const remSec = cueRemainingSec(props, 'eşik altındaki uyarıyı', 0.45);
  const thinkingActive = !showAnswer && remSec > 0 && remSec <= 4.3;
  const timerProgress = Math.max(0, Math.min(1, 1 - remSec / 4));

  const subCue = hasReachedCue(props, 'eşik altındaki uyarıyı', 0.46);
  const threshCue = hasReachedCue(props, 'eşik değerine ulaştığımızı', 0.62);
  const overCue = hasReachedCue(props, 'uyaranı daha da artırdığımızda', 0.74);

  const options = [
    { id: 'A', text: 'A) Her uyarıda giderek daha güçlü kasılır.' },
    { id: 'B', text: 'B) Eşik altında yanıt vermez, eşik ve üzerinde tam yanıt oluşturur.' },
    { id: 'C', text: 'C) Eşik üzerindeki uyarılarda yanıt vermez.' },
    { id: 'D', text: 'D) Bütün uyarılarda aynı şiddette yanıt verir.' },
  ];

  return (
    <DhsStage
      ariaLabel="Kontrol sorusu 2: ya hep ya hiç prensibi"
      title="Kontrol Sorusu 2: Ya Hep Ya Hiç Prensibi"
      rightTag="Soru 2"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Canlı Grafik */}
        <div className="col-span-5 rounded-2xl bg-white/95 border border-slate-200/90 p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-violet-900 mb-2 shrink-0">
            Tek Kas Teli Uyarılma Grafiği
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 420 300" className="w-full h-full">
              <line x1="55" y1="250" x2="385" y2="250" stroke="#334155" strokeWidth="3" />
              <line x1="55" y1="250" x2="55" y2="35" stroke="#334155" strokeWidth="3" />
              <rect x="95" y="242" width="52" height="8" rx="4" fill={subCue ? '#94A3B8' : '#CBD5E1'} />
              <rect
                x="190"
                y={threshCue ? 85 : 242}
                width="52"
                height={threshCue ? 165 : 8}
                rx="6"
                fill="#7C3AED"
              />
              <rect
                x="285"
                y={overCue ? 85 : 242}
                width="52"
                height={overCue ? 165 : 8}
                rx="6"
                fill="#0D9488"
              />
              <text x="121" y="272" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">Altı</text>
              <text x="216" y="272" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="800">Eşik</text>
              <text x="311" y="272" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="800">Üstü</text>
            </svg>
          </div>
        </div>

        {/* Sağ: Soru, Şıklar, Sayaç ve Çözüm */}
        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-violet-300 p-4 shadow-sm shrink-0">
            <div className="text-[19px] font-black text-slate-900 leading-snug">
              Tek bir kas teline eşik şiddetinin altında ve üzerinde uyaran verildiğinde hangi durum gerçekleşir?
            </div>
            <div className="grid grid-cols-1 gap-2 mt-3">
              {options.map((opt) => {
                const isCorrect = opt.id === 'B';
                return (
                  <div
                    key={opt.id}
                    className={`rounded-xl border-2 px-3.5 py-2 text-[15px] font-bold transition-all ${
                      showAnswer && isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    {opt.text}
                  </div>
                );
              })}
            </div>
          </div>

          {!showAnswer ? (
            <div className="flex-1 min-h-0 flex items-center justify-center">
              {thinkingActive ? (
                <svg viewBox="0 0 700 90" className="w-full h-[84px]">
                  <ThinkTimer y={45} label="Düşün" value={Math.max(1, Math.ceil(remSec))} progress={timerProgress} />
                </svg>
              ) : (
                <div className="text-[16px] font-bold text-slate-500">Seçenekleri incele...</div>
              )}
            </div>
          ) : (
            <CueReveal visible={showAnswer}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-3.5 flex items-center justify-between gap-4 shadow-sm">
                <div className="text-[15px] font-bold text-emerald-950">
                  Eşik altı: Tepki yok · Eşik ve üzeri: Tam kasılma
                </div>
                <div className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-[17px] font-black shrink-0">
                  Doğru cevap: B
                </div>
              </div>
            </CueReveal>
          )}
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 21 — KAPANIŞ: BİR ROBOT TASARLASAYDIN? */
export function DhsScene21KapanisRobotTasarimi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bioCue = hasReachedCue(props, 'kemik, eklem ve kas', 0.32);
  const compareCue = hasReachedCue(props, 'birebir taklit etmek', 0.48);
  const altCue = hasReachedCue(props, 'farklı mekanik yapılar', 0.64);
  const evalCue = hasReachedCue(props, 'kendi tasarımını değerlendir', 0.82);

  return (
    <DhsStage
      ariaLabel="Kapanış: bir robot tasarlasaydın"
      title="Biyolojiden Teknolojiye: Sen Nasıl Bir Robot Tasarlardın?"
      rightTag="Tasarım Problemi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 rounded-2xl bg-white/95 border border-slate-200/90 p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[14px] font-extrabold text-teal-800 mb-1 shrink-0">
            İnsan Kolu (Biyolojik Model)
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 340 310" className="w-full h-full">
              <ArticulatedArmSvg
                cx={110}
                cy={205}
                flexion={0.65}
                scale={0.82}
                highlightBone={bioCue}
                highlightJoint={bioCue}
                highlightBiceps={bioCue}
              />
            </svg>
          </div>
        </div>

        <div className="col-span-3 flex flex-col min-h-0">
          <DhsPhotoCard
            src="robot-kolu-semasi.svg"
            alt="Robot kolu mekanik şeması"
            label="Mekanik Robot Kolu (PD)"
            sublabel="Bağlantılar, dönme noktaları ve motorlar"
            accentColor={DHS_COLORS.sky}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              Düşün ve Yorumla
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-1 leading-snug">
              Bir robot tasarlasaydın insan iskeletini birebir taklit eder miydin?
            </div>
          </div>

          <CueReveal visible={compareCue}>
            <div className="rounded-xl bg-white/95 border border-slate-200 p-4 shadow-sm">
              <div className="text-[16px] font-bold text-slate-900">
                • Biyolojik yapıların avantajları neler?
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={altCue || evalCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[16px] font-bold text-sky-950">
                • Farklı mekanik sistemler daha verimli olabilir mi?
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}
