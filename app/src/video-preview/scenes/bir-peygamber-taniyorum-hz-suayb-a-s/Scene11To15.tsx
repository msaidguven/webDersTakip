'use client';

import React from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, MessageSquareWarning, Mic2, ShieldCheck, XCircle } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueCard, PhotoFrame, r2, useSceneSfx } from './shared';

/** SAHNE 11 — MEDYEN HALKININ TEPKİSİ (timeline-map) */
export function SuaybScene11Reaction(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'tamamı olumlu cevap vermedi', fallbackProgress: 0.16 },
    { phrase: 'kabul etmedi', fallbackProgress: 0.45 },
    { phrase: 'inananlara engel olmaya çalıştı', fallbackProgress: 0.72 },
  ]);

  const splitT = easeInOutCubic(cueProgress(props, 'tamamı olumlu cevap vermedi', 0.14, 0.42, 0.75));
  const opposeShow = hasReachedCue(props, 'kabul etmedi', 0.44);
  const opposeT = easeOutCubic(cueProgress(props, 'kabul etmedi', 0.44, 0.7, 0.7));
  const barrierShow = hasReachedCue(props, 'inananlara engel olmaya çalıştı', 0.7);
  const barrierT = easeOutCubic(cueProgress(props, 'inananlara engel olmaya çalıştı', 0.7, 0.94, 0.75));

  useSceneSfx(stage === 2, props.isPlaying, 'impact', 0.16, 0.72);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medyen Halkının Tepkisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="col-yerlesimi.jpg"
            alt="Tarihî çöl yerleşimi"
            footer="Medyen Halkının Tepkisi"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medyen Halkının Tepkisi"
      eyebrow="Toplumsal Tepki"
      title="Medyen Halkının Tepkisi"
      rightTag="Davete Karşı Çıkış"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Çöl Yerleşimi Fotoğrafı */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="col-yerlesimi.jpg"
            alt="Tarihî çöl yerleşimi ve kerpiç yapılar"
            badge="Medyen Yerleşimi"
            footer="Tarihî çöl yerleşim dokusu"
            imgHeightClass="h-[340px]"
            zoomT={splitT}
          />
        </div>

        {/* Sağ: Soyut Toplumsal Ayrışma Şeması + Kartlar */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] p-4 h-[215px] shrink-0">
            <svg viewBox="0 0 560 180" className="w-full h-full" aria-hidden="true">
              {/* İnananlar (Sakin Sol Bölge) */}
              <rect
                x="24"
                y="26"
                width="210"
                height="128"
                rx="16"
                fill="#ECFDF5"
                stroke="#0F766E"
                strokeWidth="2.5"
              />
              <text x="129" y="64" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0F766E">
                İnananlar
              </text>
              <circle cx="95" cy="108" r="14" fill="#0F766E" opacity="0.85" />
              <circle cx="129" cy="108" r="14" fill="#0F766E" opacity="0.85" />
              <circle cx="163" cy="108" r="14" fill="#0F766E" opacity="0.85" />

              {/* Baskı Bariyeri */}
              {barrierShow && (
                <line
                  x1="280"
                  y1={r2(lerp(90, 20, barrierT))}
                  x2="280"
                  y2={r2(lerp(90, 160, barrierT))}
                  stroke="#991B1B"
                  strokeWidth="6"
                  strokeDasharray="10 6"
                />
              )}

              {/* Karşı Çıkanlar (Sağ Bölge) */}
              <rect
                x={r2(lerp(280, 326, splitT))}
                y="26"
                width="210"
                height="128"
                rx="16"
                fill={opposeShow ? '#FFF1F2' : '#F8FAFC'}
                stroke={opposeShow ? '#E11D48' : '#94A3B8'}
                strokeWidth="2.5"
              />
              <text
                x={r2(lerp(385, 431, splitT))}
                y="64"
                textAnchor="middle"
                fontSize="17"
                fontWeight="900"
                fill={opposeShow ? '#991B1B' : '#334155'}
              >
                Karşı Çıkanlar
              </text>
              <circle cx={r2(lerp(350, 396, splitT))} cy="108" r="14" fill={opposeShow ? '#E11D48' : '#64748B'} />
              <circle cx={r2(lerp(385, 431, splitT))} cy="108" r="14" fill={opposeShow ? '#E11D48' : '#64748B'} />
              <circle cx={r2(lerp(420, 466, splitT))} cy="108" r="14" fill={opposeShow ? '#E11D48' : '#64748B'} />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-4 shrink-0">
            <CueCard visible={opposeShow} t={opposeT}>
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
                <div className="text-[17px] font-black text-amber-950">Davete Karşı Çıkış</div>
                <p className="text-[14px] font-semibold text-amber-900 mt-1">
                  Halkın tamamı çağrıyı kabul etmedi.
                </p>
              </div>
            </CueCard>

            <CueCard visible={barrierShow} t={barrierT}>
              <div className="rounded-xl bg-rose-50 border border-rose-300 p-4 shadow-sm">
                <div className="text-[17px] font-black text-rose-950">İnananlara Baskı</div>
                <p className="text-[14px] font-semibold text-rose-900 mt-1">
                  İnananlara engel olmaya çalıştılar.
                </p>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — ALAY VE İNKÂRCILARIN TUTUMU (before-after) */
export function SuaybScene12Mockery(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yalancılıkla suçladılar', fallbackProgress: 0.14 },
    { phrase: 'namaz ve yaptığı ibadetlerle', fallbackProgress: 0.36 },
    { phrase: 'alay ettiler', fallbackProgress: 0.56 },
    { phrase: 'inanan insanların değerlerine', fallbackProgress: 0.76 },
  ]);

  const accuseShow = hasReachedCue(props, 'yalancılıkla suçladılar', 0.12);
  const accuseT = easeOutCubic(cueProgress(props, 'yalancılıkla suçladılar', 0.12, 0.34, 0.7));
  const worshipT = easeOutCubic(cueProgress(props, 'namaz ve yaptığı ibadetlerle', 0.34, 0.54, 0.7));
  const mockeryShow = hasReachedCue(props, 'alay ettiler', 0.54);
  const mockeryT = easeOutCubic(cueProgress(props, 'alay ettiler', 0.54, 0.74, 0.7));
  const valuesShow = hasReachedCue(props, 'inanan insanların değerlerine', 0.74);
  const valuesT = easeOutCubic(cueProgress(props, 'inanan insanların değerlerine', 0.74, 0.96, 0.7));

  useSceneSfx(stage === 2, props.isPlaying, 'impact', 0.16, 0.72);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Alay ve İnkârcıların Tutumu" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[28px] font-black text-slate-900">
          İnkâr • Alay • Saygısızlık
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Alay ve İnkârcıların Tutumu"
      eyebrow="Saygısız Tutum"
      title="Alay ve İnkârcıların Tutumu"
      rightTag="Değerlere Saygısızlık"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col gap-4 min-h-0 overflow-hidden">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          {/* Sol: İnanç ve İbadet (t=0'da net görünür) */}
          <div className="col-span-5 rounded-2xl bg-white border-2 border-teal-600/40 p-6 shadow-sm flex flex-col justify-center min-h-0 overflow-hidden">
            <div className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-extrabold w-fit mb-3">
              İnanç ve İbadet Değeri
            </div>
            <div
              className="rounded-xl bg-teal-50/70 border border-teal-200 p-5"
              style={{ transform: `scale(${r2(lerp(1, 1.03, worshipT))})` }}
            >
              <div className="text-[24px] font-black text-teal-950">Namaz ve İbadet</div>
              <p className="text-[16px] font-semibold text-teal-900 mt-1.5">
                Allah’a bağlılığın ve kulluğun saygıyla yaşanan ifadesi.
              </p>
            </div>
          </div>

          {/* Orta Ok */}
          <div className="col-span-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-300 flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-rose-700" />
            </div>
          </div>

          {/* Sağ: İnkârcıların Tutumları (before-after: soluk önizleme -> cue'da net) */}
          <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0 overflow-hidden">
            <div
              className="rounded-2xl bg-white border-2 border-rose-300 p-4 shadow-sm flex items-center gap-3"
              style={{ opacity: r2(accuseShow ? lerp(0.3, 1, accuseT) : 0.3) }}
            >
              <XCircle className="w-6 h-6 text-rose-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-rose-950">İnkâr ve Suçlama</div>
                <div className="text-[14px] font-semibold text-slate-700">
                  Hz. Şuayb’ı yalancılıkla suçladılar.
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl bg-white border-2 border-amber-300 p-4 shadow-sm flex items-center gap-3"
              style={{ opacity: r2(mockeryShow ? lerp(0.3, 1, mockeryT) : 0.3) }}
            >
              <MessageSquareWarning className="w-6 h-6 text-amber-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-amber-950">Alay Etme</div>
                <div className="text-[14px] font-semibold text-slate-700">
                  Kıldığı namaz ve ibadetlerle alay ettiler.
                </div>
              </div>
            </div>

            <CueCard visible={valuesShow} t={valuesT}>
              <div className="rounded-2xl bg-rose-50 border-2 border-rose-400 p-4 shadow-sm flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-rose-800 shrink-0" />
                <div>
                  <div className="text-[19px] font-black text-rose-950">Değerlere Saygısızlık</div>
                  <div className="text-[14px] font-semibold text-rose-900">
                    İnanan insanların değerlerine saygısızlık gösterdiler.
                  </div>
                </div>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — ATALARIN GELENEĞİ VE MALLAR ÜZERİNDEKİ İDDİA (process-flow) */
export function SuaybScene13AncestorsClaim(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'atalarının taptığı putlardan', fallbackProgress: 0.14 },
    { phrase: 'mallarını diledikleri gibi harcayabileceklerini', fallbackProgress: 0.45 },
    { phrase: 'inanç ve ahlak ilkelerine', fallbackProgress: 0.74 },
  ]);

  const tradT = easeOutCubic(cueProgress(props, 'atalarının taptığı putlardan', 0.1, 0.38, 0.75));
  const wealthShow = hasReachedCue(props, 'mallarını diledikleri gibi harcayabileceklerini', 0.44);
  const wealthT = easeOutCubic(cueProgress(props, 'mallarını diledikleri gibi harcayabileceklerini', 0.44, 0.7, 0.75));
  const moralShow = hasReachedCue(props, 'inanç ve ahlak ilkelerine', 0.72);
  const moralT = easeOutCubic(cueProgress(props, 'inanç ve ahlak ilkelerine', 0.72, 0.95, 0.75));

  useSceneSfx(stage === 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ataların Geleneği ve Mal İddiası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="medyen-kalintilari.jpg"
            alt="Medyen bölgesi tarihî dokusu"
            footer="Gelenek ve Ahlaki Sorumluluk"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ataların Geleneği ve Mallar Üzerindeki İddia"
      eyebrow="Düşünce Çatışması"
      title="Gelenek ve Ahlaki Sorumluluk"
      rightTag="Sorumlu Davranış"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Medyen Bölgesi Fotoğrafı */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="medyen-kalintilari.jpg"
            alt="Medyen bölgesi tarihî coğrafyası"
            badge="Tarihî Bağlam • Medyen"
            footer="Eski gelenekler ve ekonomik iddialar"
            imgHeightClass="h-[340px]"
            zoomT={tradT}
          />
        </div>

        {/* Sağ: 3 Adımlı Süreç Akışı */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border-2 border-amber-400/60 p-4 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-amber-800">
              1. İddia • Kör Taklit
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">Ataların Geleneği</div>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              Atalarının taptığı putlardan vazgeçmek istemiyorlardı.
            </p>
          </div>

          <CueCard visible={wealthShow} t={wealthT}>
            <div className="rounded-2xl bg-white border-2 border-rose-400/60 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-rose-800">
                2. İddia • Sınırsızlık
              </div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">
                Mallar Üzerinde İddia
              </div>
              <p className="text-[15px] font-semibold text-slate-700 mt-1">
                Mallarını diledikleri gibi harcayabileceklerini savunuyorlardı.
              </p>
            </div>
          </CueCard>

          <CueCard visible={moralShow} t={moralT}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-teal-800 shrink-0" />
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
                  Hz. Şuayb’ın İlkesi
                </div>
                <div className="text-[20px] font-black text-teal-950">Ahlaki Sorumluluk</div>
                <p className="text-[14px] font-semibold text-teal-900">
                  Davranışlar inanç ve ahlak ilkelerine uygun olmalıdır.
                </p>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — TOPLUMSAL ISLAH VE SABIRLI MÜCADELE (spatial-transformation) */
export function SuaybScene14Islah(props: PreviewSceneProps) {
  const { thumbnail } = props;

  cueStage(props, [
    { phrase: 'yanlışları düzeltmek', fallbackProgress: 0.25 },
    { phrase: 'iyiliğe yönlendirmek', fallbackProgress: 0.55 },
    { phrase: 'toplumsal ıslah', fallbackProgress: 0.78 },
  ]);

  const alignT = easeInOutCubic(cueProgress(props, 'yanlışları düzeltmek', 0.2, 0.58, 0.85));
  const linksShow = hasReachedCue(props, 'iyiliğe yönlendirmek', 0.52);
  const linksT = easeOutCubic(cueProgress(props, 'iyiliğe yönlendirmek', 0.52, 0.78, 0.75));
  const conceptShow = hasReachedCue(props, 'toplumsal ıslah', 0.76);
  const conceptT = easeOutCubic(cueProgress(props, 'toplumsal ıslah', 0.76, 0.96, 0.7));

  useSceneSfx(conceptShow, props.isPlaying, 'victory', 0.2);

  // 6 nodes moving from scattered positions to an organized 3x2 grid
  const scattered: Array<[number, number]> = [
    [95, 70],
    [290, 52],
    [475, 88],
    [130, 275],
    [325, 295],
    [455, 240],
  ];
  const aligned: Array<[number, number]> = [
    [120, 110],
    [280, 110],
    [440, 110],
    [120, 250],
    [280, 250],
    [440, 250],
  ];

  const nodes = scattered.map(([sx, sy], i) => {
    const [ax, ay] = aligned[i];
    return [
      Number(lerp(sx, ax, alignT).toFixed(1)),
      Number(lerp(sy, ay, alignT).toFixed(1)),
    ] as [number, number];
  });

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Toplumsal Islah" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[32px] font-black text-teal-900">
          Toplumsal Islah
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Toplumsal Islah ve Sabırlı Mücadele"
      eyebrow="Sabırlı Mücadele"
      title="Toplumsal Islah"
      rightTag="İyiliğe Yönelmek"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Düzensizden Düzenliye Dönüşüm Ağı */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-4 flex items-center justify-center min-h-0 overflow-hidden">
          <svg viewBox="0 0 560 360" className="w-full h-full" aria-hidden="true">
            {/* Düzenli bağlantılar */}
            {linksShow && (
              <g opacity={r2(linksT)}>
                <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[1][0]} y2={nodes[1][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[2][0]} y2={nodes[2][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[3][0]} y1={nodes[3][1]} x2={nodes[4][0]} y2={nodes[4][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[4][0]} y1={nodes[4][1]} x2={nodes[5][0]} y2={nodes[5][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[3][0]} y2={nodes[3][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[4][0]} y2={nodes[4][1]} stroke="#0F766E" strokeWidth="3.5" />
                <line x1={nodes[2][0]} y1={nodes[2][1]} x2={nodes[5][0]} y2={nodes[5][1]} stroke="#0F766E" strokeWidth="3.5" />
              </g>
            )}

            {/* Düğümler */}
            {nodes.map(([nx, ny], idx) => (
              <g key={idx}>
                <circle
                  cx={nx}
                  cy={ny}
                  r="24"
                  fill={alignT > 0.6 ? '#ECFDF5' : '#FFF1F2'}
                  stroke={alignT > 0.6 ? '#0F766E' : '#E11D48'}
                  strokeWidth="3"
                />
                <circle
                  cx={nx}
                  cy={ny}
                  r="9"
                  fill={alignT > 0.6 ? '#0F766E' : '#E11D48'}
                />
              </g>
            ))}

            <rect x="165" y="306" width="230" height="36" rx="18" fill="#FAF6EE" stroke="#D6CCB8" strokeWidth="2" />
            <text x="280" y="329" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F172A">
              {conceptShow ? 'Toplumsal Islah Düzeni' : alignT > 0.5 ? 'Düzen Kuruluyor...' : 'Düzensiz Ortam'}
            </text>
          </svg>
        </div>

        {/* Sağ: Sıralı Kavram Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm">
            <div className="text-[18px] font-black text-slate-900">Yanlışı Düzeltmek</div>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              Amaç tartışmak veya çıkar sağlamak değil, gücü yettiğince düzeltmektir.
            </p>
          </div>

          <CueCard visible={linksShow} t={linksT}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">İyiliğe Yönelmek</div>
              <p className="text-[15px] font-semibold text-amber-900 mt-1">
                İnsanları adalete ve iyiliğe yönlendirmek hedeflenir.
              </p>
            </div>
          </CueCard>

          <CueCard visible={conceptShow} t={conceptT}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-teal-800 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-teal-950">Toplumsal Islah</div>
                <div className="text-[14px] font-semibold text-teal-900">
                  Toplumu iyileştirme ve düzeltme çabası
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — HATÎBU'L-ENBİYA UNVANI (data-visualization) */
export function SuaybScene15HatibTitle(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;

  cueStage(props, [
    { phrase: 'güzel ve etkili konuşma', fallbackProgress: 0.14 },
    { phrase: 'Hatîbu’l-Enbiya', fallbackProgress: 0.45 },
    { phrase: 'peygamberlerin hatibi', fallbackProgress: 0.74 },
  ]);

  const waveT = easeOutCubic(cueProgress(props, 'güzel ve etkili konuşma', 0.1, 0.45, 0.8));
  const titleShow = hasReachedCue(props, 'Hatîbu’l-Enbiya', 0.44);
  const titleT = easeOutCubic(cueProgress(props, 'Hatîbu’l-Enbiya', 0.44, 0.72, 0.75));
  const meaningShow = hasReachedCue(props, 'peygamberlerin hatibi', 0.72);
  const meaningT = easeOutCubic(cueProgress(props, 'peygamberlerin hatibi', 0.72, 0.96, 0.75));

  useSceneSfx(titleShow, props.isPlaying, 'pop', 0.2);

  // 15 deterministic harmonic bars with rounded trig (zero UNROUNDED_TRIG)
  const bars = Array.from({ length: 15 }, (_, i) => {
    const distFromCenter = Math.abs(i - 7);
    const envelope = Math.max(0.25, 1 - distFromCenter * 0.1);
    const osc = Number(Math.sin(sceneTime * 3.2 + i * 0.65).toFixed(2));
    const h = Math.round(lerp(24, 130 * envelope * (0.65 + 0.35 * Math.abs(osc)), waveT));
    return h;
  });

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hatîbu’l-Enbiya" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[34px] font-black text-teal-900">
          Hatîbu’l-Enbiya
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hatîbu’l-Enbiya Unvanı"
      eyebrow="Hitabet Yeteneği"
      title="Hatîbu’l-Enbiya Unvanı"
      rightTag="Peygamberlerin Hatibi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col justify-center gap-6 min-h-0 overflow-hidden">
        {/* Ses Dalgası Görselleştirmesi */}
        <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-6 flex flex-col items-center justify-center h-[230px] shrink-0">
          <div className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-[0.14em] text-teal-800 mb-3">
            <Mic2 className="w-4 h-4" />
            <span>Güzel ve Etkili Konuşma</span>
          </div>
          <svg viewBox="0 0 620 150" className="w-full max-w-[620px] h-[145px]" aria-hidden="true">
            {bars.map((h, i) => {
              const x = 42 + i * 36;
              const y = Math.round((150 - h) / 2);
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="18"
                  height={h}
                  rx="9"
                  fill={i % 2 === 0 ? '#0F766E' : '#B45309'}
                />
              );
            })}
          </svg>
        </div>

        {/* Unvan ve Anlamı (sıralı açılır) */}
        <div className="grid grid-cols-2 gap-5 shrink-0">
          <CueCard visible={titleShow} t={titleT}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-6 shadow-sm text-center">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
                Unvanı
              </div>
              <div className="text-[34px] font-black text-teal-950 mt-1">Hatîbu’l-Enbiya</div>
            </div>
          </CueCard>

          <CueCard visible={meaningShow} t={meaningT}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-6 shadow-sm text-center">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-amber-800">
                Anlamı
              </div>
              <div className="text-[30px] font-black text-amber-950 mt-1">
                Peygamberlerin Hatibi
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}
