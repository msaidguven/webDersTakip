'use client';

import React from 'react';
import { ArrowRight, BookOpen, Building2, Coins, Landmark, Languages, Scale, Sparkles } from 'lucide-react';
import { EurasiaAtlasMap, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, GeoArcRoute, GeoMarker, HIST_COLORS, MuseumPhotoCard, r2 } from './shared';

/** SAHNE 26 — Emevîler: İlk Müstakil İslam Parası (macro-focus) */
export function S26UmayyadCoinage(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const umayyadReached = hasReachedCue(props, 'Emevîler döneminde', 0.14);
  const abdulmelikReached = hasReachedCue(props, 'Abdülmelik döneminde', 0.34);
  const coinP = easeInOutCubic(cueProgress(props, 'ilk müstakil İslam parası', 0.45, 0.74, 0.9));
  const langReached = hasReachedCue(props, 'Arapça devletin resmî dili', 0.78);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İlk İslam Parası" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/emeviler-dinari.jpg`} alt="Emevi altın dinarı" title="İlk İslam Parası" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Emevîler: İlk Müstakil İslam Parası"
      eyebrow="Bölüm 5 • Emevîler Dönemi"
      title="Abdülmelik: İlk Müstakil İslam Parası ve Resmî Dil"
      rightTag="Ekonomi & Yönetim"
      caption="Abdülmelik döneminde ilk müstakil İslam parası bastırıldı, Arapça resmî dil oldu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/emeviler-dinari.jpg`}
            alt="Halife Abdülmelik dönemine ait ilk müstakil İslam altın dinarı"
            title="İlk Müstakil İslam Altın Dinarı (695)"
            subtitle="Wikimedia Commons • Gerçek tarihî sikke"
            badge="Altın Dinar"
            zoom={lerp(1.0, 1.16, coinP)}
            imgHeight={290}
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal show={umayyadReached || abdulmelikReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-md" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="flex items-center gap-2.5 text-amber-800">
                <Coins className="w-6 h-6" />
                <span className="text-[14px] font-extrabold uppercase">Ekonomik Bağımsızlık</span>
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Halife Abdülmelik Dönemi</div>
              <p className="text-[15.5px] font-semibold text-slate-600 mt-1">
                Bizans ve Sasani paraları yerine tamamen İslam devletine özgü altın dinar bastırıldı.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={langReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-md" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="flex items-center gap-2.5 text-teal-800">
                <Languages className="w-6 h-6" />
                <span className="text-[14px] font-extrabold uppercase">İdarî Birlik</span>
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Arapça Resmî Devlet Dili Oldu</div>
              <p className="text-[15.5px] font-semibold text-slate-600 mt-1">
                Devlet yazışmaları ve kayıtlar tek resmî dilde düzenlenmeye başlandı.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 27 — Mevali Politikası (before-after) */
export function S27MawaliPolicy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const nonArabReached = hasReachedCue(props, 'Arap olmayan Müslümanlara', 0.14);
  const secondClassReached = hasReachedCue(props, 'ikinci sınıf vatandaş', 0.34);
  const mevaliReached = hasReachedCue(props, 'mevali politikası', 0.52);
  const eqP = easeInOutCubic(cueProgress(props, 'eşitlik anlayışı', 0.7, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Mevali Politikası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Mevali → Eşitlik Anlayışı
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mevali Politikası Karşılaştırması"
      eyebrow="Bölüm 5 • Toplumsal Politika"
      title="Mevali Politikası: Emevîler ve Abbâsîler Farkı"
      rightTag="Karşılaştırma"
      caption="Emevîlerin ayrımcı mevali politikası, Abbâsîler döneminde yerini eşitliğe bıraktı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 rounded-2xl bg-white border-2 p-6 shadow-md flex flex-col justify-between" style={{ borderColor: nonArabReached || secondClassReached || mevaliReached ? '#E11D48' : '#CBD5E1' }}>
          <div>
            <span className="px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-[13px] font-extrabold">Emevîler Dönemi</span>
            <h3 className="text-[26px] font-black text-slate-900 mt-3">Mevali Politikası</h3>
            <p className="text-[16px] font-semibold text-slate-700 mt-2 leading-relaxed">
              Arap olmayan Müslümanlara ikinci sınıf vatandaş muamelesi yapıldı.
            </p>
          </div>
          <div className="space-y-2.5">
            <svg viewBox="0 0 420 42" className="w-full h-[38px]">
              <line x1="20" y1="21" x2="400" y2="21" stroke="#E11D48" strokeWidth="3" strokeDasharray="6 4" />
              <circle cx="210" cy="21" r="14" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
              <text x="210" y="26" textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="900">≠</text>
            </svg>
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-[15.5px] font-bold text-rose-950">
              1. Arap Müslümanlar (Üstün konum)
            </div>
            <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-300 text-[15.5px] font-bold text-slate-700">
              2. Mevali / Arap Olmayanlar (İkinci sınıf)
            </div>
          </div>
        </div>

        <CueReveal show={eqP > 0.1} className="col-span-6">
          <div className="rounded-2xl bg-white border-2 p-6 shadow-md flex flex-col justify-between h-full" style={{ borderColor: '#059669' }}>
            <div>
              <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[13px] font-extrabold">Abbâsîler Dönemi</span>
              <h3 className="text-[26px] font-black text-slate-900 mt-3">Eşitlik Anlayışı</h3>
              <p className="text-[16px] font-semibold text-slate-700 mt-2 leading-relaxed">
                Mevali politikası terk edildi; tüm Müslümanlar eşit kabul edildi ve ümmet bilinci güçlendi.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-center">
              <div className="text-[19px] font-black text-emerald-900">Arap Müslümanlar = Diğer Müslümanlar</div>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 28 — Endülüs Emevîleri ve Kurtuba Ulu Camii (timeline-map) */
export function S28AndalusiaCordoba(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const spainReached = hasReachedCue(props, "İspanya'da", 0.14);
  const andalusP = easeOutCubic(cueProgress(props, 'Endülüs Emevî Devleti', 0.28, 0.5, 0.9));
  const libReached = hasReachedCue(props, 'zengin kütüphaneleri', 0.54);
  const cordobaP = easeInOutCubic(cueProgress(props, 'Kurtuba Ulu Camii', 0.68, 0.92, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kurtuba Ulu Camii" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/kurtuba-ulu-camii.jpg`} alt="Kurtuba Ulu Camii" title="Kurtuba Ulu Camii" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Endülüs Emevîleri ve Kurtuba Ulu Camii"
      eyebrow="Bölüm 5 • Endülüs Medeniyeti"
      title="Endülüs: Bilim, Kütüphaneler ve Mimari"
      rightTag="İspanya • Kurtuba"
      caption="Endülüs Emevîleri kütüphaneleri ve Kurtuba Ulu Camii ile Avrupa'ya ilham verdi."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="relative col-span-5 rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white min-h-0">
          <EurasiaAtlasMap cameraScale={lerp(1.2, 1.55, Math.max(0.4, andalusP))} cameraOriginX={280} cameraOriginY={430}>
            <GeoArcRoute from={[36.3, 33.5]} to={[26.5, 38.5]} t={Math.max(0.3, andalusP)} color={HIST_COLORS.amber} strokeWidth={3.5} />
            <GeoMarker lon={26.5} lat={38.5} label="Batı Akdeniz → Endülüs" sublabel="Kurtuba Yönü" t={1} color={HIST_COLORS.teal} dyLabel={-24} pulse />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-3.5 min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/kurtuba-ulu-camii.jpg`}
            alt="Kurtuba Ulu Camii tarihî kemerli iç mekânı"
            title="Kurtuba Ulu Camii (Mezquita)"
            subtitle="Endülüs mimarisinin dünyaca ünlü kemer ve sütun düzeni"
            badge="Mimari Miras"
            zoom={lerp(1.0, 1.12, cordobaP)}
            imgHeight={225}
          />
          <CueReveal show={libReached || cordobaP > 0.1}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm flex items-center justify-between" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[16px] font-black text-slate-900">Zengin Kütüphaneler ve Bilim Merkezi</div>
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[13px] font-extrabold">Avrupa’ya Katkı</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 29 — Beytülhikme: Bilginin Yolculuğu (process-flow) */
export function S29BaytAlHikma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const abbasidReached = hasReachedCue(props, 'Abbâsîler döneminde', 0.12);
  const baghdadReached = hasReachedCue(props, "Bağdat'ta", 0.28);
  const baytReached = hasReachedCue(props, 'Beytülhikme', 0.44);
  const transP = easeInOutCubic(cueProgress(props, 'Arapçaya çevrildi', 0.56, 0.78, 0.9));
  const keptReached = hasReachedCue(props, 'bilgi birikimi korundu', 0.82);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Beytülhikme" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/abbasi-beytulhikme-tasvir.jpg`} alt="Bağdat bilim kütüphanesi" title="Beytülhikme" imgHeight={480} isRepresentative />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Beytülhikme: Bilginin Yolculuğu"
      eyebrow="Bölüm 5 • Abbâsîler ve Bilim"
      title="Beytülhikme: Bilginin Buluşma Noktası"
      rightTag="Bağdat • Çeviri Merkezi"
      caption="Antik Yunan ve Hint eserleri Arapçaya çevrilerek insanlığın ortak birikimi korundu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-4 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/abbasi-beytulhikme-tasvir.jpg`}
            alt="Abbâsî dönemi Bağdat kütüphanesi tarihî minyatür tasviri"
            title="Bağdat Kütüphanesi"
            subtitle="Vâsıtî minyatürü (temsili)"
            zoom={lerp(1.0, 1.1, transP)}
            imgHeight={345}
            isRepresentative
          />
        </div>

        <div className="col-span-8 rounded-2xl bg-white border border-slate-300 shadow-md p-6 flex flex-col justify-center gap-5 min-h-0">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-extrabold uppercase text-teal-800">Çeviri ve İlim Süreci</span>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[13px] font-extrabold">
              {abbasidReached || baghdadReached ? 'Bağdat • Abbâsîler' : 'İlim Merkezi'}
            </span>
          </div>

          <div className="grid grid-cols-11 gap-3 items-center my-2">
            <div className="col-span-4 space-y-2.5">
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-[15.5px] font-black text-sky-950">Antik Yunan Eserleri</div>
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[15.5px] font-black text-amber-950">Hint ve İran Kaynakları</div>
            </div>

            <div className="col-span-3 flex flex-col items-center justify-center text-center">
              <ArrowRight className="w-8 h-8 text-teal-700" />
              <div className="text-[13px] font-extrabold text-teal-800 mt-1">Arapçaya Çeviri</div>
            </div>

            <div className="col-span-4 p-4 rounded-2xl border-2 text-center" style={{ borderColor: baytReached || transP > 0.2 ? HIST_COLORS.teal : '#CBD5E1', backgroundColor: '#F0FDFA' }}>
              <BookOpen className="w-8 h-8 text-teal-700 mx-auto mb-1" />
              <div className="text-[20px] font-black text-slate-900">Beytülhikme</div>
              <div className="text-[13.5px] font-bold text-teal-800 mt-0.5">Bilim ve Araştırma</div>
            </div>
          </div>

          <CueReveal show={keptReached}>
            <div className="p-4 rounded-xl border-2 text-[15.5px] font-extrabold" style={{ borderColor: '#047857', backgroundColor: '#ECFDF5', color: '#065F46' }}>
              ✓ Farklı medeniyetlerin bilgi birikimi korundu ve geliştirildi.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 30 — İbn-i Sina ve el-Kânûn fi't-Tıbb (macro-focus) */
export function S30IbnSinaMedicine(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ibnReached = hasReachedCue(props, "İbn-i Sina'dır", 0.14);
  const kanunP = easeInOutCubic(cueProgress(props, "el-Kânûn fi't-Tıbb", 0.3, 0.56, 0.9));
  const sysReached = hasReachedCue(props, 'tıp bilgilerini sistemli', 0.58);
  const eurReached = hasReachedCue(props, 'Avrupa üniversitelerinde', 0.78);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İbn-i Sina" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/ibni-sina-kanun.jpg`} alt="el-Kanun fi't-Tıbb" title="İbn-i Sina" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İbn-i Sina ve el-Kânûn fi't-Tıbb"
      eyebrow="Bölüm 5 • Tıp Bilimi"
      title="İbn-i Sina – el-Kânûn fi't-Tıbb"
      rightTag="Avrupa'da Ders Kitabı"
      caption="İbn-i Sina'nın tıp alanındaki eseri Avrupa üniversitelerinde uzun yıllar okutuldu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-4 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/ibni-sina-portre.jpg`}
            alt="İbn-i Sina tarihî minyatür portresi"
            title="İbn-i Sina (980–1037)"
            subtitle="Tarihî minyatür"
            badge={ibnReached ? 'Büyük Bilgin' : 'Tıp Âlimi'}
            imgHeight={345}
          />
        </div>

        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/ibni-sina-kanun.jpg`}
            alt="el-Kânûn fi't-Tıbb el yazması"
            title="el-Kânûn fi't-Tıbb (Tıbbın Kanunu)"
            subtitle="Hastalıklar, teşhis ve tedavi yöntemlerini sistemli ele alan eser"
            zoom={lerp(1.0, 1.15, kanunP)}
            imgHeight={195}
          />
          <div className="grid grid-cols-2 gap-3">
            <CueReveal show={sysReached}>
              <div className="p-3.5 rounded-xl bg-white border-2" style={{ borderColor: HIST_COLORS.teal }}>
                <div className="text-[15px] font-black text-slate-900">Sistemli Tıp Bilgisi</div>
                <div className="text-[13.5px] font-semibold text-slate-600">Gözlem ve deney temelli anlatım</div>
              </div>
            </CueReveal>
            <CueReveal show={eurReached}>
              <div className="p-3.5 rounded-xl bg-white border-2" style={{ borderColor: HIST_COLORS.emerald }}>
                <div className="text-[15px] font-black text-slate-900">Avrupa Üniversiteleri</div>
                <div className="text-[13.5px] font-semibold text-slate-600">Yüzyıllarca temel ders kitabı</div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 31 — Samerra Ulu Camii ve Mimari (spatial-transformation) */
export function S31SamarraMosque(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const abbasidReached = hasReachedCue(props, 'Abbâsîler döneminin', 0.14);
  const photoP = easeOutCubic(cueProgress(props, 'Samerra Ulu Camii', 0.28, 0.5, 0.9));
  const spiralP = easeInOutCubic(cueProgress(props, 'sarmal minaresidir', 0.52, 0.78, 0.9));
  const archReached = hasReachedCue(props, 'sanat ve inşa anlayışını', 0.8);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Samerra Ulu Camii" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/samerra-ulu-camii.jpg`} alt="Samerra Ulu Camii" title="Samerra Ulu Camii" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Samerra Ulu Camii ve Sarmal Minare"
      eyebrow="Bölüm 5 • Abbâsî Mimarisi"
      title="Samerra Ulu Camii: Sarmal Minare"
      rightTag="Mimari Miras"
      caption="Dıştan dolanan sarmal merdivenli minaresiyle Abbâsî mimarisinin özgün örneğidir."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/samerra-ulu-camii.jpg`}
            alt="Samerra Ulu Camii ve sarmal Melviye minaresi"
            title="Samerra Ulu Camii (Melviye Minaresi)"
            subtitle="Wikimedia Commons • Gerçek tarihî yapı"
            badge={abbasidReached ? 'Abbâsî Eseri' : 'Mimari'}
            zoom={lerp(1.0, 1.14, Math.max(photoP * 0.4, spiralP))}
            panY={lerp(0, -14, spiralP)}
            imgHeight={290}
          />
        </div>

        <div className="col-span-5 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-amber-800 text-[15px] font-extrabold uppercase">
            <Building2 className="w-5 h-5" />
            <span>Sarmal Yapı Kesiti</span>
          </div>
          <svg viewBox="0 0 360 220" className="w-full h-[200px]">
            <polygon points="180,25 110,195 250,195" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <path
              d="M 118 182 Q 180 172 240 160 Q 180 148 130 136 Q 180 124 226 112 Q 180 100 145 88 Q 180 76 210 64 Q 180 52 165 40"
              fill="none"
              stroke="#0F766E"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="520"
              strokeDashoffset={r2(520 * (1 - Math.max(0.25, spiralP)))}
            />
          </svg>
          <CueReveal show={archReached}>
            <div className="p-3.5 rounded-xl border-2 text-[15px] font-bold" style={{ borderColor: HIST_COLORS.teal, backgroundColor: '#F0FDFA', color: '#0F766E' }}>
              Dışarıdan yukarı tırmanan sarmal rampa, dönemin ileri inşa tekniğini gösterir.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 32 — Hüsn-ü Hat ve Tezhip (before-after) */
export function S32IslamicBookArts(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const artsReached = hasReachedCue(props, 'kitap ve süsleme sanatları', 0.14);
  const hatP = easeOutCubic(cueProgress(props, 'hüsn-ü hat denir', 0.3, 0.54, 0.9));
  const tezhipP = easeOutCubic(cueProgress(props, 'tezhip adı verilir', 0.56, 0.8, 0.9));
  const valueReached = hasReachedCue(props, 'estetik bir değer', 0.82);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hüsn-ü Hat ve Tezhip" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/tezhip.jpg`} alt="Tezhip sanatı" title="Hüsn-ü Hat & Tezhip" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hüsn-ü Hat ve Tezhip Sanatları"
      eyebrow="Bölüm 5 • Kitap ve Süsleme Sanatları"
      title="Hüsn-ü Hat: Güzel Yazı | Tezhip: Altınlama"
      rightTag="Estetik Miras"
      caption="Hüsn-ü hat güzel yazı yazma, tezhip ise altın kullanarak süsleme sanatıdır."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/husnu-hat.jpg`}
            alt="Klasik hüsn-ü hat levhası"
            title="Hüsn-ü Hat (Güzel Yazı Sanatı)"
            subtitle="Ölçülü, ritmik ve estetik yazı sanatı"
            badge={hatP > 0.2 ? 'Güzel Yazı' : 'Kitap Sanatı'}
            accentColor={HIST_COLORS.teal}
            zoom={lerp(1.0, 1.1, hatP)}
            imgHeight={265}
          />
          <div className="p-3.5 rounded-xl bg-white border-2 text-[15px] font-bold text-slate-800" style={{ borderColor: artsReached || hatP > 0.2 ? HIST_COLORS.teal : '#CBD5E1' }}>
            Kamış kalem ve mürekkeple yazılan sanatsal yazı geleneğidir.
          </div>
        </div>

        <CueReveal show={tezhipP > 0.1} className="col-span-6 min-h-0">
          <div className="flex flex-col gap-3 min-h-0 h-full">
            <MuseumPhotoCard
              src={`${ASSET_BASE}/tezhip.jpg`}
              alt="Altın bezemeli klasik tezhip sanatı"
              title="Tezhip (Altınlama Sanatı)"
              subtitle="El yazmalarını altın ve renklerle süsleme sanatı"
              badge="Altın Süsleme"
              accentColor={HIST_COLORS.amber}
              zoom={lerp(1.0, 1.1, tezhipP)}
              imgHeight={265}
            />
            <div className="p-3.5 rounded-xl bg-white border-2 text-[15px] font-bold text-slate-800 flex items-center gap-2" style={{ borderColor: valueReached || tezhipP > 0.2 ? HIST_COLORS.amber : '#CBD5E1' }}>
              <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
              <span>İki sanat birlikte el yazmalarına eşsiz bir estetik değer kazandırdı.</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 33 — Abbâsîlerde Kâdı'l-Kudâtlık (interface-simulation) */
export function S33QadiAlQudat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const abbasidReached = hasReachedCue(props, 'Abbâsîler döneminde', 0.14);
  const treeP = easeOutCubic(cueProgress(props, 'adalet teşkilatı', 0.3, 0.54, 0.9));
  const chiefP = easeOutCubic(cueProgress(props, "kâdı'l-kudâtlık", 0.54, 0.78, 0.9));
  const instReached = hasReachedCue(props, 'kurumsal bir yapıya', 0.8);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kâdı'l-Kudâtlık" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Kâdı&apos;l-Kudât: Başkadılık
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Abbâsîlerde Kâdı'l-Kudâtlık"
      eyebrow="Bölüm 5 • Adalet Teşkilatı"
      title="Kâdı'l-Kudât: Başkadılık Makamı"
      rightTag="Hukuk Kurumsallaşması"
      caption="Abbâsîler döneminde başkadılık makamı oluşturularak yargı sistemi kurumsallaştı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex items-center justify-center">
        <div className="w-full max-w-[940px] rounded-2xl bg-white border-2 border-slate-300 shadow-lg p-7 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-teal-50 border border-teal-300 text-teal-900 text-[14px] font-extrabold">
              {abbasidReached ? 'Abbâsîler Dönemi Yargı Yapısı' : 'Adalet Teşkilatı'}
            </span>
            <span className="text-[14.5px] font-extrabold text-emerald-800">
              {instReached ? '✓ Kurumsal Hukuk Yönetimi' : 'Merkezî Yargı Düzeni'}
            </span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div
              className="w-full max-w-[520px] p-5 rounded-2xl border-2 text-center shadow-sm transition-all duration-300"
              style={{
                borderColor: chiefP > 0.2 ? HIST_COLORS.amber : '#CBD5E1',
                backgroundColor: chiefP > 0.2 ? '#FEF3C7' : '#F8FAFC',
              }}
            >
              <Landmark className="w-8 h-8 text-amber-800 mx-auto mb-1" />
              <div className="text-[26px] font-black text-slate-900">Kâdı&apos;l-Kudât (Başkadı)</div>
              <div className="text-[15px] font-bold text-amber-900">Ülkedeki tüm kadıların başındaki en yüksek yargı makamı</div>
            </div>

            <svg viewBox="0 0 600 44" className="w-full h-[40px]">
              <line x1="300" y1="2" x2="300" y2="22" stroke="#0F766E" strokeWidth="3" />
              <line x1="100" y1="22" x2="500" y2="22" stroke="#0F766E" strokeWidth="3" />
              <line x1="100" y1="22" x2="100" y2="42" stroke="#0F766E" strokeWidth="3" />
              <line x1="300" y1="22" x2="300" y2="42" stroke="#0F766E" strokeWidth="3" />
              <line x1="500" y1="22" x2="500" y2="42" stroke="#0F766E" strokeWidth="3" />
            </svg>

            <CueReveal show={treeP > 0.15} className="w-full">
              <div className="grid grid-cols-3 gap-4 w-full">
                {['Eyalet Kadısı', 'Şehir Kadısı', 'Bölge Mahkemeleri'].map((role) => (
                  <div
                    key={role}
                    className="p-4 rounded-xl bg-slate-50 border-2 text-center"
                    style={{ borderColor: HIST_COLORS.teal }}
                  >
                    <Scale className="w-6 h-6 text-teal-700 mx-auto mb-1" />
                    <div className="text-[17px] font-black text-slate-900">{role}</div>
                  </div>
                ))}
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
