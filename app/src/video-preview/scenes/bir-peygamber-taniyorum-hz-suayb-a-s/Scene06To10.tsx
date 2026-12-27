'use client';

import React from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Handshake,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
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
  BalanceScaleDiagram,
  CueCard,
  PhotoFrame,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 06 — HZ. ŞUAYB'IN TEVHİT ÇAĞRISI (process-flow) */
export function SuaybScene06TawhidCall(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yalnızca Allah’a kulluk etmeye', fallbackProgress: 0.15 },
    { phrase: 'sahte ilahlardan uzaklaşmasını', fallbackProgress: 0.45 },
    { phrase: 'tevhit inancına yeniden dönmesini', fallbackProgress: 0.72 },
  ]);

  const centerT = easeOutCubic(cueProgress(props, 'yalnızca Allah’a kulluk etmeye', 0.12, 0.4, 0.75));
  const clearT = easeInOutCubic(cueProgress(props, 'sahte ilahlardan uzaklaşmasını', 0.42, 0.7, 0.8));
  const convergeT = easeInOutCubic(cueProgress(props, 'tevhit inancına yeniden dönmesini', 0.68, 0.95, 0.8));

  useSceneSfx(stage === 2, props.isPlaying, 'victory', 0.2);

  const idolOpacity = r2(lerp(0.85, 0.12, clearT));
  const dashOffset = r2(lerp(180, 0, convergeT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hz. Şuayb’ın Tevhit Çağrısı" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[32px] font-black text-teal-900">
          Tevhit • Yalnızca Allah’a Kulluk
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. Şuayb’ın Tevhit Çağrısı"
      eyebrow="İlk Çağrı"
      title="Hz. Şuayb’ın Tevhit Çağrısı"
      rightTag="Yalnızca Allah’a Kulluk"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Süreç Akışı Diyagramı */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-4 flex items-center justify-center min-h-0 overflow-hidden">
          <svg viewBox="0 0 600 420" className="w-full h-full" aria-hidden="true">
            {/* Dışarıdaki sahte semboller (clearT ile geri çekilir) */}
            <g opacity={idolOpacity}>
              <rect x="44" y="42" width="110" height="44" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
              <text x="99" y="69" textAnchor="middle" fontSize="14" fontWeight="800" fill="#991B1B">
                Sahte İlah
              </text>

              <rect x="446" y="42" width="110" height="44" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
              <text x="501" y="69" textAnchor="middle" fontSize="14" fontWeight="800" fill="#991B1B">
                Sahte İlah
              </text>

              <rect x="44" y="334" width="110" height="44" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
              <text x="99" y="361" textAnchor="middle" fontSize="14" fontWeight="800" fill="#991B1B">
                Batıl İnanç
              </text>

              <rect x="446" y="334" width="110" height="44" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
              <text x="501" y="361" textAnchor="middle" fontSize="14" fontWeight="800" fill="#991B1B">
                Kör Taklit
              </text>
            </g>

            {/* Merkeze Yakınsayan Akış Çizgileri */}
            <line
              x1="154"
              y1="64"
              x2="242"
              y2="165"
              stroke="#0F766E"
              strokeWidth="3"
              strokeDasharray="180"
              strokeDashoffset={dashOffset}
            />
            <line
              x1="446"
              y1="64"
              x2="358"
              y2="165"
              stroke="#0F766E"
              strokeWidth="3"
              strokeDasharray="180"
              strokeDashoffset={dashOffset}
            />
            <line
              x1="154"
              y1="356"
              x2="242"
              y2="255"
              stroke="#0F766E"
              strokeWidth="3"
              strokeDasharray="180"
              strokeDashoffset={dashOffset}
            />
            <line
              x1="446"
              y1="356"
              x2="358"
              y2="255"
              stroke="#0F766E"
              strokeWidth="3"
              strokeDasharray="180"
              strokeDashoffset={dashOffset}
            />

            {/* Merkezdeki Tevhit Odağı */}
            <circle
              cx="300"
              cy="210"
              r={r2(lerp(82, 98, centerT))}
              fill="#ECFDF5"
              stroke="#0F766E"
              strokeWidth="4"
            />
            <circle cx="300" cy="210" r="70" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
            <text x="300" y="204" textAnchor="middle" fontSize="26" fontWeight="900" fill="#0F766E">
              TEVHİT
            </text>
            <text x="300" y="232" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0F172A">
              Yalnızca Allah’a Kulluk
            </text>
          </svg>
        </div>

        {/* Sağ: Sıralı Açılan İlkeler */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
              Temel Mesaj
            </div>
            <div className="text-[24px] font-black text-slate-900 mt-1">
              Yalnızca Allah’a Kulluk
            </div>
            <p className="text-[16px] font-semibold text-slate-700 mt-1.5 leading-snug">
              Hz. Şuayb (a.s.) halkını öncelikle tevhit inancına davet etti.
            </p>
          </div>

          <CueCard visible={stage >= 1} t={clearT}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-amber-950">Sahte İlahlardan Uzaklaşma</div>
              <p className="text-[15px] font-semibold text-amber-900 mt-1">
                Putlara ve batıl inançlara yönelişin terk edilmesini istedi.
              </p>
            </div>
          </CueCard>

          <CueCard visible={stage >= 2} t={convergeT}>
            <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-teal-950">Tevhide Yeniden Dönüş</div>
                <p className="text-[14px] font-semibold text-teal-900">
                  İnançta birlik ve arınma
                </p>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — ÖLÇÜ VE TARTIDA ADALET (interface-simulation) */
export function SuaybScene07JusticeScale(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ölçü ve tartıda adaletli', fallbackProgress: 0.12 },
    { phrase: 'ürünün miktarını eksiltmemelerini', fallbackProgress: 0.38 },
    { phrase: 'dürüst davranmalarını', fallbackProgress: 0.62 },
    { phrase: 'kimsenin hakkına girmemelerini', fallbackProgress: 0.82 },
  ]);

  const loadT = easeOutCubic(cueProgress(props, 'ölçü ve tartıda adaletli', 0.08, 0.36, 0.75));
  const exactShow = hasReachedCue(props, 'ürünün miktarını eksiltmemelerini', 0.36);
  const exactT = easeOutCubic(cueProgress(props, 'ürünün miktarını eksiltmemelerini', 0.36, 0.6, 0.75));
  const levelShow = hasReachedCue(props, 'dürüst davranmalarını', 0.6);
  const levelT = easeOutCubic(cueProgress(props, 'dürüst davranmalarını', 0.6, 0.8, 0.7));
  const rightShow = hasReachedCue(props, 'kimsenin hakkına girmemelerini', 0.8);
  const rightT = easeOutCubic(cueProgress(props, 'kimsenin hakkına girmemelerini', 0.8, 0.96, 0.7));

  useSceneSfx(stage === 2, props.isPlaying, 'victory', 0.2);

  const tiltDeg = levelShow ? 0 : lerp(8, 0, loadT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ölçü ve Tartıda Adalet" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="tarihi-ticaret-terazisi.jpg"
            alt="Tarihî ticaret terazisi"
            footer="Ölçü ve Tartıda Adalet"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ölçü ve Tartıda Adalet"
      eyebrow="Ticari Ahlak"
      title="Ölçü ve Tartıda Adalet"
      rightTag="Doğru Ölçü"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Gerçek Tarihî Ticaret Terazisi */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="tarihi-ticaret-terazisi.jpg"
            alt="Tarihî pirinç ticaret terazisi"
            badge="Tarihî Terazi"
            footer="Ölçü ve tartıda tam denge"
            imgHeightClass="h-[340px]"
            zoomT={loadT}
          />
        </div>

        {/* Sağ: Canlı Denge Arayüzü + 3 Sıralı İlke */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border-2 border-teal-600/40 shadow-sm p-4 h-[240px] shrink-0">
            <BalanceScaleDiagram
              tiltDeg={tiltDeg}
              leftLabel={exactShow ? 'Tam Ürün (1000 g)' : 'Ürün'}
              rightLabel="Doğru Ağırlık (1000 g)"
              statusColor="#0F766E"
              statusText={levelShow ? 'Adil Tartı • 0° Denge' : 'Dengeleniyor...'}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <CueCard visible={exactShow} t={exactT}>
              <div className="rounded-xl bg-white border border-teal-300 px-3.5 py-3 text-center shadow-sm">
                <Scale className="w-5 h-5 text-teal-700 mx-auto mb-1" />
                <div className="text-[15px] font-black text-slate-900">Doğru Ölçü</div>
                <div className="text-[12px] font-semibold text-slate-600">Miktar eksiltilmez</div>
              </div>
            </CueCard>

            <CueCard visible={levelShow} t={levelT}>
              <div className="rounded-xl bg-white border border-teal-300 px-3.5 py-3 text-center shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-700 mx-auto mb-1" />
                <div className="text-[15px] font-black text-slate-900">Adil Tartı</div>
                <div className="text-[12px] font-semibold text-slate-600">Dürüst alışveriş</div>
              </div>
            </CueCard>

            <CueCard visible={rightShow} t={rightT}>
              <div className="rounded-xl bg-teal-50 border border-teal-400 px-3.5 py-3 text-center shadow-sm">
                <ShieldCheck className="w-5 h-5 text-teal-800 mx-auto mb-1" />
                <div className="text-[15px] font-black text-teal-950">Kul Hakkını Koru</div>
                <div className="text-[12px] font-semibold text-teal-900">Kimsenin hakkı yenmez</div>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — YERYÜZÜNDE BOZGUNCULUK YAPMAMAK (data-visualization) */
export function SuaybScene08SocialOrder(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'toplumun düzeni', fallbackProgress: 0.12 },
    { phrase: 'haklarını korumalarını', fallbackProgress: 0.4 },
    { phrase: 'bozgunculuk yapmamalarını', fallbackProgress: 0.65 },
    { phrase: 'güveni ve huzuru zedeler', fallbackProgress: 0.85 },
  ]);

  const dropT = easeInOutCubic(cueProgress(props, 'haklarını korumalarını', 0.35, 0.65, 0.8));
  const islahT = easeInOutCubic(cueProgress(props, 'bozgunculuk yapmamalarını', 0.6, 0.85, 0.8));
  const trustT = easeOutCubic(cueProgress(props, 'güveni ve huzuru zedeler', 0.8, 0.98, 0.7));

  useSceneSfx(stage === 2, props.isPlaying, 'pop', 0.2);

  const bozgunculukPct = Math.round(lerp(82, 16, dropT));
  const islahPct = Math.round(lerp(24, 92, islahT));
  const guvenPct = Math.round(lerp(20, 95, Math.max(islahT * 0.6, trustT)));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Toplumsal Islah" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[30px] font-black text-slate-900">
          Toplumsal Islah • Güven ve Huzur
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yeryüzünde Bozgunculuk Yapmamak"
      eyebrow="Toplumsal Düzen"
      title="Toplumsal Islah"
      rightTag="Güven ve Huzur"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Karşılaştırmalı Çubuk Grafik */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-6 flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-slate-600">
              Toplumsal Etki Göstergesi
            </div>
            <h3 className="text-[22px] font-black text-slate-900 mt-0.5">
              Haksızlık Azaldıkça Güven Artar
            </h3>
          </div>

          <div className="space-y-5 my-auto">
            <div>
              <div className="flex justify-between text-[16px] font-extrabold mb-1.5">
                <span className="text-rose-900">Haksızlık ve Bozgunculuk</span>
                <span className="text-rose-700">%{bozgunculukPct}</span>
              </div>
              <div className="w-full h-7 rounded-full bg-rose-100 overflow-hidden border border-rose-200">
                <div
                  className="h-full rounded-full bg-rose-600"
                  style={{ width: `${bozgunculukPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[16px] font-extrabold mb-1.5">
                <span className="text-teal-950">Hakların Korunması (Islah)</span>
                <span className="text-teal-800">%{islahPct}</span>
              </div>
              <div className="w-full h-7 rounded-full bg-teal-100 overflow-hidden border border-teal-200">
                <div
                  className="h-full rounded-full bg-teal-600"
                  style={{ width: `${islahPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[16px] font-extrabold mb-1.5">
                <span className="text-amber-950">Toplumsal Güven ve Huzur</span>
                <span className="text-amber-800">%{guvenPct}</span>
              </div>
              <div className="w-full h-7 rounded-full bg-amber-100 overflow-hidden border border-amber-200">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${guvenPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-[14px] font-bold text-slate-600">
            Hz. Şuayb, yeryüzünde bozgunculuk yapılmamasını öğütledi.
          </div>
        </div>

        {/* Sağ: Sıralı Açıklama Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[18px] font-black text-slate-900">Düzen ve Hakkaniyet</div>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              Uyarılar yalnızca inancı değil, toplumun bütün düzenini kapsar.
            </p>
          </div>

          <CueCard visible={stage >= 2} t={islahT}>
            <div className="rounded-2xl bg-teal-50 border border-teal-300 p-5 shadow-sm">
              <div className="text-[18px] font-black text-teal-950">Bozgunculuktan Kaçınmak</div>
              <p className="text-[15px] font-semibold text-teal-900 mt-1">
                İnsanların haklarını korumak ve bozgunculuk yapmamak esastır.
              </p>
            </div>
          </CueCard>

          <CueCard visible={stage >= 3} t={trustT}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 shadow-sm flex items-center gap-3">
              <Handshake className="w-7 h-7 text-amber-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-amber-950">Güven ve Huzur</div>
                <p className="text-[14px] font-semibold text-amber-900">
                  Haksızlık toplumdaki güveni zedeler.
                </p>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — MUTAFFİFİN SURESİ VE TARTIDA HİLE (macro-focus) */
export function SuaybScene09Mutaffifin(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Mutaffifin suresinde', fallbackProgress: 0.1 },
    { phrase: 'ölçü ve tartıda hile yapanlar', fallbackProgress: 0.35 },
    { phrase: 'ahirette yeniden diriltilecekleri', fallbackProgress: 0.62 },
    { phrase: 'sorumlu olacakları', fallbackProgress: 0.82 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'ölçü ve tartıda hile yapanlar', 0.3, 0.62, 0.85));
  const showHereafter = hasReachedCue(props, 'ahirette yeniden diriltilecekleri', 0.6);
  const hereafterT = easeOutCubic(cueProgress(props, 'ahirette yeniden diriltilecekleri', 0.6, 0.8, 0.7));
  const showAccount = hasReachedCue(props, 'sorumlu olacakları', 0.8);
  const accountT = easeOutCubic(cueProgress(props, 'sorumlu olacakları', 0.8, 0.96, 0.7));

  useSceneSfx(stage === 0, props.isPlaying, 'impact', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Mutaffifin Suresi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="geleneksel-terazi.jpg"
            alt="Geleneksel terazi ve ağırlıklar"
            footer="Mutaffifin Suresi"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mutaffifin Suresi ve Tartıda Hile"
      eyebrow="Kur’an-ı Kerim’den Uyarı"
      title="Mutaffifin Suresi ve Tartıda Hile"
      rightTag="Ahiret Sorumluluğu"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Geleneksel Terazi Makro Fotoğraf */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="geleneksel-terazi.jpg"
            alt="Geleneksel pirinç terazi ve ağırlık takımı"
            badge="Ölçü ve Tartı"
            footer="Ölçüde ve tartıda hile yapmama uyarısı"
            imgHeightClass="h-[340px]"
            zoomT={zoomT}
          />
        </div>

        {/* Sağ: Mutaffifin Suresi ve Ahiret Sorumluluğu Kartları */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white border-2 border-teal-600/40 p-5 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
              <BookOpenCheck className="w-6 h-6 text-teal-800" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
                Kur’an-ı Kerim
              </div>
              <div className="text-[24px] font-black text-slate-900">Mutaffifin Suresi</div>
              <p className="text-[16px] font-semibold text-slate-700 mt-1">
                Ölçü ve tartıda hile yapanlar açıkça uyarılır.
              </p>
            </div>
          </div>

          <CueCard visible={showHereafter} t={hereafterT}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-amber-950">Yeniden Diriliş Hatırlatması</div>
              <p className="text-[15px] font-semibold text-amber-900 mt-1">
                Bu kişilere ahirette yeniden diriltilecekleri hatırlatılır.
              </p>
            </div>
          </CueCard>

          <CueCard visible={showAccount} t={accountT}>
            <div className="rounded-2xl bg-rose-50 border border-rose-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-rose-950">Ahiret Sorumluluğu</div>
              <p className="text-[15px] font-semibold text-rose-900 mt-1">
                İnsanlar yaptıklarından dolayı sorumlu olacaktır.
              </p>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — GÜNLÜK HAYATTA TİCARİ DÜRÜSTLÜK (knowledge-challenge) */
export function SuaybScene10DailyHonesty(props: PreviewSceneProps) {
  const { thumbnail } = props;

  cueStage(props, [
    { phrase: 'tartının doğru tartması', fallbackProgress: 0.16 },
    { phrase: 'ürünün kusurlarının gizlenmemesi', fallbackProgress: 0.36 },
    { phrase: 'Dürüst davranıldığında', fallbackProgress: 0.56 },
    { phrase: 'Doğru cevap şu', fallbackProgress: 0.68 },
  ]);

  const scaleT = easeOutCubic(cueProgress(props, 'tartının doğru tartması', 0.14, 0.34, 0.7));
  const checkShow = hasReachedCue(props, 'ürünün kusurlarının gizlenmemesi', 0.34);
  const checkT = easeOutCubic(cueProgress(props, 'ürünün kusurlarının gizlenmemesi', 0.34, 0.54, 0.7));
  const showTimer = hasReachedCue(props, 'Dürüst davranıldığında', 0.54);
  const answerShow = hasReachedCue(props, 'Doğru cevap şu', 0.68);
  const answerT = easeOutCubic(cueProgress(props, 'Doğru cevap şu', 0.68, 0.9, 0.75));

  const remSec = Math.ceil(cueRemainingSec(props, 'Doğru cevap şu', 0.68));
  const timerProgress = clamp01(1 - remSec / 4);

  useSceneSfx(answerShow, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Günlük Hayatta Dürüst Alışveriş" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[30px] font-black text-slate-900">
          Dürüst Alışveriş • Güven ve Huzur
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Günlük Hayatta Ticari Dürüstlük"
      eyebrow="Düşünme Etkinliği • Okul Kantini"
      title="Günlük Hayatta Dürüst Alışveriş"
      rightTag="Güven ve Huzur"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Üst Panel: Okul Kantini Tartı & Ürün Kontrolü (figürsüz) */}
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          <div className="col-span-6 rounded-2xl bg-white border-2 border-teal-600/40 p-4 shadow-sm flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between mb-1 shrink-0">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[14px] font-extrabold text-teal-900">
                Okul Kantini • Doğru Tartı
              </span>
              <ShoppingBag className="w-5 h-5 text-teal-700" />
            </div>
            <div className="flex-1 min-h-0">
              <BalanceScaleDiagram
                tiltDeg={0}
                leftLabel="Kantin Ürünü"
                rightLabel="Tam Ölçü"
                statusColor="#0F766E"
                statusText={scaleT > 0.2 ? 'Doğru Ölçüm' : 'Hazır'}
              />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
            <CueCard visible={checkShow} t={checkT}>
              <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[19px] font-black text-slate-900">Şeffaf Ürün Bilgisi</div>
                  <p className="text-[15px] font-semibold text-slate-700 mt-1">
                    Satılan ürünün kusurları gizlenmez, olduğu gibi gösterilir.
                  </p>
                </div>
              </div>
            </CueCard>

            <CueCard visible={answerShow} t={answerT}>
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-md flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-teal-800 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
                    Doğru Cevap
                  </div>
                  <div className="text-[19px] font-black text-slate-900 mt-0.5">
                    Güven ve Toplumsal Huzur
                  </div>
                  <p className="text-[15px] font-semibold text-teal-950 mt-1">
                    Dürüst ticaret insanlar arasında güven oluşturur.
                  </p>
                </div>
              </div>
            </CueCard>
          </div>
        </div>

        {/* Alt Soru Bandı ve Düşünme Sayacı */}
        <div className="shrink-0 flex items-center justify-between gap-4 rounded-2xl bg-white border-l-4 border-amber-600 border border-[#D6CCB8] px-6 py-3 shadow-sm">
          <div className="min-w-0">
            <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-amber-800">
              {answerShow ? 'Sonuç' : 'Soru'}
            </div>
            <div className="text-[21px] font-black text-slate-900 truncate">
              {answerShow
                ? 'Dürüstlük hem güveni hem de huzuru güçlendirir.'
                : 'Alışverişte doğru tartı ve açıklık neden önemlidir?'}
            </div>
          </div>

          {showTimer && !answerShow && (
            <div className="shrink-0">
              <ThinkTimerPill label="Düşün" secondsLeft={remSec} progress={timerProgress} />
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
