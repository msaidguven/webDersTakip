'use client';

import React from 'react';
import {
  cueProgress,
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
  r2,
} from './shared';

/** SAHNE 08 — İSTEMLİ HAREKETLERİ SOMATİK SİNİR SİSTEMİ YÖNETİR */
export function DhsScene08SomatikSinirSistemi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const speakCue = hasReachedCue(props, 'Konuşmak', 0.08);
  const writeCue = hasReachedCue(props, 'yazı yazmak', 0.22);
  const walkCue = hasReachedCue(props, 'yürümek', 0.36);
  const somaticCue = hasReachedCue(props, 'somatik sinir sistemi', 0.55);

  const penX = lerp(120, 290, easeInOutCubic(cueProgress(props, 'yazı yazmak', 0.18, 0.55, 1.8)));

  return (
    <DhsStage
      ariaLabel="İstemli hareketleri somatik sinir sistemi yönetir"
      title="İstemli Hareketleri Somatik Sinir Sistemi Yönetir"
      rightTag="Bilinçli Kontrol"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Arayüz Simülasyonu — İstemli Hareket Paneli */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-3 shrink-0">
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              Somatik Kontrol Simülasyonu
            </span>
            <span className="text-[14px] font-bold text-slate-600">İskelet Kasları</span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-3 shrink-0">
            <div
              className={`rounded-xl border-2 p-3 text-center transition-all ${
                speakCue ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200 opacity-50'
              }`}
            >
              <div className="text-[17px] font-black text-slate-900">1. Konuşma</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-0.5">Yüz & dil kasları</div>
            </div>
            <div
              className={`rounded-xl border-2 p-3 text-center transition-all ${
                writeCue ? 'bg-teal-50 border-teal-400' : 'bg-slate-50 border-slate-200 opacity-40'
              }`}
            >
              <div className="text-[17px] font-black text-slate-900">2. Yazma</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-0.5">El & ön kol kasları</div>
            </div>
            <div
              className={`rounded-xl border-2 p-3 text-center transition-all ${
                walkCue ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200 opacity-40'
              }`}
            >
              <div className="text-[17px] font-black text-slate-900">3. Yürüme</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-0.5">Bacak kasları</div>
            </div>
          </div>

          {/* Canlı yazı yazma / ön kol kası simülasyonu */}
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
            <svg viewBox="0 0 560 220" className="w-full h-full">
              {/* Defter sayfası */}
              <rect x="70" y="130" width="420" height="65" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <line
                x1="115"
                y1="162"
                x2={r2(penX)}
                y2="162"
                stroke="#0284C7"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Kalem ucu */}
              <g transform={`translate(${r2(penX)}, 155)`}>
                <polygon points="0,7 -8,-14 8,-14" fill="#F59E0B" />
                <rect x="-8" y="-75" width="16" height="61" rx="4" fill="#0F766E" />
              </g>
              {/* Somatik sinir sinyali */}
              {somaticCue && (
                <g>
                  <path
                    d="M 80 46 Q 210 20 330 62"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4"
                    strokeDasharray="8 6"
                  />
                  <rect x="110" y="14" width="210" height="30" rx="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <text x="215" y="34" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="900">
                    Bilinçli Sinirsel Komut
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Sağ: Somatik Sinir Sistemi Özeti */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-sky-400 p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-800">
              Çevresel Sinir Sistemi
            </div>
            <div className="text-[24px] font-black text-slate-900 mt-1">Somatik Sinir Sistemi</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-2">
              İstemli hareketlerin kontrolü
            </div>
          </div>

          <CueReveal visible={somaticCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm">
              <div className="text-[16px] font-extrabold text-teal-950">
                İskelet kaslarına doğrudan komut gönderir
              </div>
              <div className="text-[14px] font-medium text-teal-900 mt-1">
                Çevreyle etkileşim kurmamızı ve tehditlerden hızla uzaklaşmamızı sağlar.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 09 — KAPI MEKANİZMASIYLA BİYOLOJİK HAREKETİ KARŞILAŞTIR */
export function DhsScene09KapiMekanizmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hingeCue = hasReachedCue(props, 'menteşesi', 0.16);
  const leafCue = hasReachedCue(props, 'Kapı kanadı', 0.34);
  const pushCue = hasReachedCue(props, 'kuvvet uygular', 0.5);
  const armCue = hasReachedCue(props, 'İnsan kolunda', 0.68);

  const doorAngle = lerp(0, -35, easeInOutCubic(cueProgress(props, 'kuvvet uygular', 0.48, 0.8, 1.5)));

  return (
    <DhsStage
      ariaLabel="Kapı mekanizmasıyla biyolojik hareketi karşılaştır"
      title="Kapı Mekanizmasıyla Biyolojik Hareketi Karşılaştır"
      rightTag="Mekanik Benzerlik Modeli"
      caption={armCue ? 'Menteşe = Eklem · Kapı kanadı = Kemik · Kuvvet = Kas' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* Sol: Gerçek Kapı Menteşesi Fotoğrafı */}
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="kapi-mentesesi.jpg"
            alt="Gerçek kapı menteşesi"
            label="1. Kapı Menteşesi (CC0)"
            sublabel="Dönme noktasını oluşturan mekanik bağlantı"
            accentColor={DHS_COLORS.amber}
            imgHeightClass="h-[250px]"
            className="flex-1"
          />
        </div>

        {/* Orta: Hareket Eden Kapı Şeması */}
        <div className="col-span-4 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[14px] font-extrabold text-amber-800 mb-1 shrink-0">Kapı Modeli</div>
          <div className="flex-1 min-h-0 rounded-xl bg-amber-50/40 border border-amber-200/70 flex items-center justify-center">
            <svg viewBox="0 0 340 300" className="w-full h-full">
              {/* Duvar */}
              <rect x="45" y="130" width="32" height="50" rx="4" fill="#94A3B8" />
              {/* Menteşe */}
              <circle cx="77" cy="155" r={hingeCue ? 13 : 9} fill={DHS_COLORS.amber} stroke="#FFFFFF" strokeWidth="2.5" />
              {/* Kapı kanadı */}
              <g transform={`translate(77, 155) rotate(${r2(doorAngle)})`}>
                <rect
                  x="0"
                  y="-7"
                  width="175"
                  height="14"
                  rx="4"
                  fill={leafCue ? '#D97706' : '#CBD5E1'}
                />
                {pushCue && (
                  <g transform="translate(145, 0)">
                    <line x1="0" y1="55" x2="0" y2="12" stroke={DHS_COLORS.rose} strokeWidth="4" strokeLinecap="round" />
                    <polygon points="0,4 -7,17 7,17" fill={DHS_COLORS.rose} />
                  </g>
                )}
              </g>
              <text x="170" y="255" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">
                Menteşe → Kapı Kanadı → İtme
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: İnsan Kolu Karşılığı */}
        <div
          className={`col-span-4 rounded-2xl bg-white/95 border-2 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden transition-all duration-500 ${
            armCue ? 'opacity-100 border-teal-400' : 'opacity-30 border-slate-200'
          }`}
        >
          <div className="text-[14px] font-extrabold text-teal-800 mb-1 shrink-0">Biyolojik Karşılık</div>
          <div className="flex-1 min-h-0 rounded-xl bg-teal-50/30 border border-teal-200/70 flex items-center justify-center">
            <svg viewBox="0 0 340 300" className="w-full h-full">
              <ArticulatedArmSvg
                cx={105}
                cy={195}
                flexion={armCue ? 0.65 : 0.2}
                scale={0.78}
                highlightJoint={armCue}
                highlightBone={armCue}
                highlightBiceps={armCue}
              />
            </svg>
          </div>
          <div className="mt-2 text-[14px] font-bold text-teal-900 shrink-0">
            Eklem · Kemik · Kas Kuvveti
          </div>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 10 — KAS LİFİNİN UYARILABİLMESİ İÇİN EŞİK ŞİDDETİ */
export function DhsScene10EsikSiddeti(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stimCue = easeOutCubic(cueProgress(props, 'belirli bir uyarı şiddetine', 0.05, 0.35, 1.4));
  const threshLineCue = hasReachedCue(props, 'eşik şiddeti denir', 0.38);
  const subCue = hasReachedCue(props, 'altındaki uyarılar', 0.62);
  const respCue = hasReachedCue(props, 'kasılma tepkisi verir', 0.82);

  const curveP = easeOutCubic(cueProgress(props, 'kasılma tepkisi verir', 0.78, 1.0, 1.2));

  return (
    <DhsStage
      ariaLabel="Kas lifinin uyarılabilmesi için eşik şiddeti"
      title="Kas Lifinin Uyarılabilmesi İçin Eşik Şiddeti"
      rightTag="Veri Görselleştirme"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[16px] font-extrabold text-slate-800 mb-2 shrink-0">
            Tek Kas Teli: Uyaran Şiddeti – Kasılma Yanıtı Grafiği
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
            <svg viewBox="0 0 700 360" className="w-full h-full">
              {/* Eksenler */}
              <line x1="90" y1="295" x2="640" y2="295" stroke="#334155" strokeWidth="3" />
              <line x1="90" y1="295" x2="90" y2="45" stroke="#334155" strokeWidth="3" />
              <text x="365" y="335" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
                Uyaran Şiddeti (Artıyor →)
              </text>
              <text x="42" y="170" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800" transform="rotate(-90 42 170)">
                Kas Teli Yanıtı
              </text>

              {/* Eşik çizgisi */}
              {threshLineCue && (
                <g>
                  <line x1="340" y1="55" x2="340" y2="295" stroke="#D97706" strokeWidth="3" strokeDasharray="8 6" />
                  <rect x="275" y="32" width="130" height="28" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <text x="340" y="51" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="900">
                    Eşik Şiddeti
                  </text>
                </g>
              )}

              {/* Eşik altı bölge */}
              {subCue && (
                <rect x="92" y="65" width="246" height="228" fill="#FEE2E2" opacity="0.35" />
              )}

              {/* Eşik altı barlar (0 yanıt) */}
              <rect x="145" y="287" width="44" height="8" rx="4" fill="#94A3B8" opacity={r2(stimCue)} />
              <rect x="235" y="287" width="44" height="8" rx="4" fill="#94A3B8" opacity={r2(stimCue)} />
              {subCue && (
                <text x="215" y="268" textAnchor="middle" fill="#B91C1C" fontSize="15" fontWeight="800">
                  Eşik Altı: Tepki Yok
                </text>
              )}

              {/* Eşik ve eşik üstü yanıt barları */}
              {respCue && (
                <g>
                  <rect
                    x="375"
                    y={r2(lerp(295, 105, curveP))}
                    width="56"
                    height={r2(lerp(0, 190, curveP))}
                    rx="8"
                    fill="#0284C7"
                  />
                  <rect
                    x="495"
                    y={r2(lerp(295, 105, curveP))}
                    width="56"
                    height={r2(lerp(0, 190, curveP))}
                    rx="8"
                    fill="#0D9488"
                  />
                  <text x="403" y="92" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">
                    Eşik (Tam)
                  </text>
                  <text x="523" y="92" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="900">
                    Eşik Üstü (Tam)
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-sky-400 p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-800">Tanım</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">Eşik Şiddeti</div>
            <div className="text-[16px] font-medium text-slate-700 mt-2">
              Kasılmayı başlatan en düşük uyaran şiddetidir.
            </div>
          </div>

          <CueReveal visible={subCue}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 shadow-sm">
              <div className="text-[16px] font-black text-rose-950">Eşik Altı Uyaran</div>
              <div className="text-[14px] font-medium text-rose-900 mt-1">
                Kas telinde kasılma tepkisi oluşturmaz.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 11 — YA HEP YA HİÇ PRENSİBİ */
export function DhsScene11YaHepYaHic(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zeroCue = hasReachedCue(props, 'tepki vermez', 0.16);
  const fullCue = hasReachedCue(props, 'eşik değerine ulaşıldığında', 0.38);
  const sameCue = hasReachedCue(props, 'daha fazla büyümez', 0.64);
  const principleCue = hasReachedCue(props, 'ya hep ya hiç prensibi', 0.84);

  return (
    <DhsStage
      ariaLabel="Ya hep ya hiç prensibi"
      title="Ya Hep Ya Hiç Prensibi"
      rightTag="Tek Bir Kas Teli"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-violet-900 mb-2 shrink-0">
            Üç Uyaranın Karşılaştırılması (Tek Kas Teli)
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
            <svg viewBox="0 0 620 340" className="w-full h-full">
              <line x1="75" y1="280" x2="575" y2="280" stroke="#334155" strokeWidth="3" />
              <line x1="75" y1="280" x2="75" y2="40" stroke="#334155" strokeWidth="3" />

              {/* Eşit tavan çizgisi */}
              {sameCue && (
                <line x1="75" y1="100" x2="565" y2="100" stroke="#7C3AED" strokeWidth="2.5" strokeDasharray="8 6" />
              )}

              {/* 1: Eşik altı */}
              <rect x="130" y="272" width="76" height="8" rx="4" fill="#94A3B8" opacity={zeroCue ? 1 : 0.35} />
              <text x="168" y="305" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">Eşik Altı</text>

              {/* 2: Eşik */}
              <rect
                x="275"
                y={fullCue ? 100 : 272}
                width="76"
                height={fullCue ? 180 : 8}
                rx="8"
                fill="#7C3AED"
                opacity={fullCue ? 1 : 0.2}
              />
              <text x="313" y="305" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="800">Eşik</text>

              {/* 3: Eşik üstü */}
              <rect
                x="420"
                y={sameCue ? 100 : 272}
                width="76"
                height={sameCue ? 180 : 8}
                rx="8"
                fill="#0D9488"
                opacity={sameCue ? 1 : 0.2}
              />
              <text x="458" y="305" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="800">Eşik Üstü</text>

              {sameCue && (
                <text x="385" y="84" textAnchor="middle" fill="#6D28D9" fontSize="15" fontWeight="900">
                  Yanıt Büyüklüğü Aynı Kalır
                </text>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="rounded-2xl bg-violet-50 border-2 border-violet-400 p-4 shadow-sm">
            <div className="text-[22px] font-black text-violet-950">Ya Hep Ya Hiç</div>
            <div className="text-[15px] font-bold text-slate-700 mt-1.5">
              Eşik altı: Yanıt yok · Eşik ve üzeri: Tam yanıt
            </div>
          </div>

          <CueReveal visible={principleCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">
                Bilimsel Not
              </div>
              <div className="text-[15px] font-semibold text-slate-800 mt-1">
                Bu ilke tek bir kas teli için geçerlidir. Bütün bir kasın kuvveti ise devreye giren lif sayısına göre dereceli olarak artabilir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 12 — MOTOR NÖRON İLE KAS HÜCRESİ ARASINDAKİ BAĞLANTI */
export function DhsScene12NoromuskulerKavsak(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const axonCue = hasReachedCue(props, 'akson ucu', 0.35);
  const memCue = hasReachedCue(props, 'kas hücresi zarı', 0.55);
  const nmjCue = hasReachedCue(props, 'nöromüsküler kavşak', 0.72);

  return (
    <DhsStage
      ariaLabel="Motor nöron ile kas hücresi arasındaki bağlantı"
      title="Motor Nöron ile Kas Hücresi Arasındaki Bağlantı"
      rightTag="Nöromüsküler Kavşak"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="noromuskuler-kavsak-em.jpg"
            alt="Nöromüsküler kavşak elektron mikroskobu görüntüsü"
            label="Elektron Mikroskobu (PD)"
            sublabel="Sinir ucu ile kas hücresi arasındaki gerçek kesit"
            accentColor={DHS_COLORS.teal}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="noromuskuler-kavsak.png"
            alt="Nöromüsküler kavşak anatomik şeması"
            label="Anatomik Şema (CC BY 4.0)"
            sublabel="Motor nöron akson ucu, sinaptik aralık ve kas zarı"
            accentColor={DHS_COLORS.sky}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3.5 min-h-0">
          <CueReveal visible={axonCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5">
              <div className="text-[17px] font-black text-amber-950">1. Motor Nöron Akson Ucu</div>
              <div className="text-[14px] font-medium text-slate-700">Sinirsel uyarıyı taşır.</div>
            </div>
          </CueReveal>
          <CueReveal visible={nmjCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-300 p-3.5">
              <div className="text-[17px] font-black text-teal-950">2. Sinaptik Aralık</div>
              <div className="text-[14px] font-medium text-slate-700">Kimyasal iletimin gerçekleştiği boşluk.</div>
            </div>
          </CueReveal>
          <CueReveal visible={memCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-300 p-3.5">
              <div className="text-[17px] font-black text-rose-950">3. Kas Hücresi Zarı</div>
              <div className="text-[14px] font-medium text-slate-700">Reseptörlerle uyarıyı alır.</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 13 — ASETİLKOLİN İLE KASIN UYARILMASI */
export function DhsScene13AsetilkolinUyarim(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const signalCue = hasReachedCue(props, 'akson ucuna ulaştığında', 0.14);
  const achCue = hasReachedCue(props, 'asetilkolin', 0.34);
  const cleftCue = hasReachedCue(props, 'sinaptik aralığı geçerek', 0.52);
  const recCue = hasReachedCue(props, 'reseptörlere bağlanır', 0.68);
  const elecCue = hasReachedCue(props, 'elektriksel uyarı başlatılır', 0.84);

  const cleftP = easeOutCubic(cueProgress(props, 'sinaptik aralığı geçerek', 0.5, 0.72, 1.2));

  return (
    <DhsStage
      ariaLabel="Asetilkolin ile kasın uyarılması"
      title="Asetilkolin ile Kasın Uyarılması"
      rightTag="Kimyasal İletim"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 flex flex-col min-h-0">
          <DhsPhotoCard
            src="asetilkolin-salinimi.png"
            alt="Asetilkolin salınımı bilimsel şeması"
            label="Asetilkolin Yolağı (CC BY-SA)"
            sublabel="Asetilkolin keseciklerden salınan kimyasal habercidir"
            accentColor={DHS_COLORS.emerald}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[16px] font-extrabold text-emerald-900 mb-2 shrink-0">
            Adım Adım Sinaptik İletim Animasyonu
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
            <svg viewBox="0 0 660 340" className="w-full h-full">
              {/* Motor nöron akson ucu */}
              <path
                d="M 220 20 L 220 80 Q 150 105 150 140 Q 150 175 330 175 Q 510 175 510 140 Q 510 105 440 80 L 440 20 Z"
                fill="#FEF3C7"
                stroke={signalCue ? '#F59E0B' : '#D97706'}
                strokeWidth={signalCue ? 4.5 : 3}
              />
              <text x="330" y="62" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">
                Motor Nöron Akson Ucu
              </text>

              {/* Kesecikler ve Asetilkolin molekülleri */}
              {[250, 330, 410].map((vx, i) => {
                const dropY = cleftCue ? lerp(135, 222, cleftP) : 135;
                return (
                  <g key={vx}>
                    <circle cx={vx} cy="126" r="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
                    {achCue && (
                      <circle cx={vx + (i - 1) * 4} cy={r2(dropY)} r="7" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}

              {/* Kas hücresi zarı ve reseptörler */}
              <path
                d="M 60 235 L 600 235 L 600 315 L 60 315 Z"
                fill={elecCue ? '#FECDD3' : '#FFE4E6'}
                stroke={elecCue ? '#E11D48' : '#FB7185'}
                strokeWidth={elecCue ? 4.5 : 3}
              />
              {/* Reseptörler */}
              {[250, 330, 410].map((rx) => (
                <rect
                  key={rx}
                  x={rx - 14}
                  y="222"
                  width="28"
                  height="16"
                  rx="5"
                  fill={recCue ? '#0284C7' : '#94A3B8'}
                />
              ))}
              <text x="330" y="280" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="900">
                {elecCue ? 'Elektriksel Uyarı Kas Zarında Başladı!' : 'Kas Hücresi Zarı (Reseptörler)'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </DhsStage>
  );
}

/** SAHNE 14 — BOTOKS KASILMAYI NASIL ENGELLER? */
export function DhsScene14BotoksEtkisi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const normalCue = hasReachedCue(props, 'Normal koşullarda', 0.22);
  const exciteCue = hasReachedCue(props, 'asetilkolin kas hücresini uyarır', 0.36);
  const botoxCue = hasReachedCue(props, 'Botoks etkisinde', 0.52);
  const blockCue = hasReachedCue(props, 'kimyasal iletişim engellendiği', 0.68);
  const relaxCue = hasReachedCue(props, 'kasılma tepkisi', 0.84);

  return (
    <DhsStage
      ariaLabel="Botoks kasılmayı nasıl engeller"
      title="Botoks Kasılmayı Nasıl Engeller?"
      rightTag="Karşılaştırma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Normal Sinir-Kas İletişimi */}
        <div
          className={`rounded-2xl bg-white/95 border-2 p-5 flex flex-col justify-between min-h-0 overflow-hidden transition-all ${
            normalCue ? 'border-emerald-400 shadow-sm' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-[14px] font-black">
              Normal Durum
            </span>
            <span className="text-[14px] font-bold text-emerald-800">Asetilkolin Salınır</span>
          </div>

          <div className="flex-1 min-h-0 my-3 rounded-xl bg-emerald-50/40 border border-emerald-200 flex items-center justify-center">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x="130" y="20" width="200" height="75" rx="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="230" y="62" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">Akson Ucu</text>
              {/* Salınan asetilkolin */}
              {[180, 230, 280].map((x) => (
                <circle key={x} cx={x} cy={exciteCue ? 150 : 112} r="8" fill="#059669" />
              ))}
              <rect x="60" y="165" width="340" height="60" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
              <text x="230" y="200" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">
                Kas Hücresi Uyarılır → Kasılma
              </text>
            </svg>
          </div>

          <div className="text-[15px] font-bold text-slate-700 shrink-0">
            Uyarı → Asetilkolin salınımı → Kas kasılır
          </div>
        </div>

        {/* Sağ: Botoks Etkisi */}
        <div
          className={`rounded-2xl bg-white/95 border-2 p-5 flex flex-col justify-between min-h-0 overflow-hidden transition-all duration-500 ${
            botoxCue ? 'opacity-100 border-rose-400 shadow-sm' : 'opacity-30 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-950 text-[14px] font-black">
              Botoks Etkisi
            </span>
            <span className="text-[14px] font-bold text-rose-800">Salınım Engellenir</span>
          </div>

          <div className="flex-1 min-h-0 my-3 rounded-xl bg-rose-50/40 border border-rose-200 flex items-center justify-center">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x="130" y="20" width="200" height="75" rx="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="230" y="62" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">Akson Ucu</text>
              {/* Engelleme bariyeri */}
              {blockCue && (
                <g>
                  <line x1="150" y1="112" x2="310" y2="112" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" />
                  <rect x="155" y="122" width="150" height="26" rx="13" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
                  <text x="230" y="140" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">
                    Salınım Engellendi
                  </text>
                </g>
              )}
              <rect x="60" y="165" width="340" height="60" rx="12" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="3" />
              <text x="230" y="200" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="900">
                {relaxCue ? 'Uyarı İletilemez → Kas Gevşek Kalır' : 'Kas Hücresi Uyarılamaz'}
              </text>
            </svg>
          </div>

          <div className="text-[15px] font-bold text-rose-900 shrink-0">
            Asetilkolin çıkamaz → Kasılma tepkisi azalır
          </div>
        </div>
      </div>
    </DhsStage>
  );
}
