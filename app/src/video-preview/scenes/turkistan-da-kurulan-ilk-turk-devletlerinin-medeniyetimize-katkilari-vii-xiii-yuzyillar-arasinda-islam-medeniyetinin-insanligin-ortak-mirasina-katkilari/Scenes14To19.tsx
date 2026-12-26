'use client';

import React from 'react';
import { ArrowRight, Hammer, MapPin, Palette, Swords, Tent, Users } from 'lucide-react';
import { EurasiaAtlasMap, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, GeoArcRoute, GeoMarker, HIST_COLORS, MuseumPhotoCard, r2 } from './shared';

/** SAHNE 14 — Oguş ve Türk Toplumunun Yapısı (process-flow) */
export function S14OgushSocialStructure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ogusReached = hasReachedCue(props, 'Aileye oguş denirdi', 0.14);
  const sulaleP = easeOutCubic(cueProgress(props, 'sülaleler', 0.34, 0.52, 0.8));
  const boyP = easeOutCubic(cueProgress(props, 'boylar', 0.52, 0.72, 0.8));
  const ilP = easeOutCubic(cueProgress(props, 'devlet oluşurdu', 0.72, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Oguş ve Sosyal Yapı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Oguş → Sülale → Boy → Millet → Devlet
        </div>
      </VideoStageFrame>
    );
  }

  const steps = [
    { name: 'Oguş', sub: 'Aile', active: ogusReached || true, color: '#0F766E' },
    { name: 'Urug', sub: 'Sülale', active: sulaleP > 0.15, color: '#0D9488' },
    { name: 'Boy', sub: 'Kabile', active: boyP > 0.15, color: '#0369A1' },
    { name: 'Budun', sub: 'Millet', active: ilP > 0.15, color: '#B45309' },
    { name: 'İl', sub: 'Devlet', active: ilP > 0.45, color: '#047857' },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Oguş ve Türk Toplumunun Yapısı"
      eyebrow="Bölüm 3 • Sosyal Yapı"
      title="Oguş → Sülale → Boy → Millet → Devlet"
      rightTag="Toplum Örgütlenmesi"
      caption="Aileden başlayarak büyüyen dayanışma ağı, güçlü bir devlet yapısını oluştururdu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-6">
        <div className="flex items-center justify-between gap-3">
          {steps.map((st, idx) => (
            <React.Fragment key={st.name}>
              <CueReveal show={idx === 0 || st.active} className="flex-1">
                <div
                  className="p-5 rounded-2xl bg-white border-2 shadow-md text-center"
                  style={{ borderColor: st.color }}
                >
                  <Users className="w-7 h-7 mx-auto mb-2" style={{ color: st.color }} />
                  <div className="text-[24px] font-black text-slate-900">{st.name}</div>
                  <div className="text-[15px] font-bold text-slate-600 mt-0.5">{st.sub}</div>
                </div>
              </CueReveal>
              {idx < steps.length - 1 && (
                <ArrowRight className="w-6 h-6 text-slate-500 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-300 shadow-sm flex items-center justify-between gap-4">
          <div className="text-[17px] font-bold text-slate-800 shrink-0">
            Temel: <span className="text-teal-800 font-black">Oguş (Aile)</span>
          </div>
          <svg viewBox="0 0 520 34" className="w-[460px] h-[30px]">
            <line x1="20" y1="17" x2="500" y2="17" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="20" y1="17" x2={r2(lerp(90, 500, ilP))} y2="17" stroke="#0F766E" strokeWidth="4" />
          </svg>
          <div className="text-[17px] font-bold text-slate-800 shrink-0">
            Sonuç: <span className="text-emerald-800 font-black">İl (Devlet)</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — Balbal Taşları (macro-focus) */
export function S15Balbal(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const memoryReached = hasReachedCue(props, 'Ölen savaşçıların anısına', 0.14);
  const zoomP = easeInOutCubic(cueProgress(props, 'balbal denirdi', 0.25, 0.55, 1.0));
  const stoneReached = hasReachedCue(props, 'anıt taşlara', 0.58);
  const artP = easeOutCubic(cueProgress(props, 'Türk heykel sanatının', 0.72, 0.95, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Balbal Taşları" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/balbal.jpg`} alt="Balbal taşları" title="Balbal Taşları" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Balbal Taşları"
      eyebrow="Bölüm 3 • Anıt ve Sanat"
      title="Balbal: Türk Heykel Sanatının Eski Örnekleri"
      rightTag="Anıt Taşları"
      caption="Savaşçıların anısına dikilen balballar, eski Türk heykel sanatının öncü örnekleridir."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/balbal.jpg`}
            alt="Türkistan bozkırlarında tarihî balbal anıt taşları"
            title="Tarihî Balbal Anıt Taşları"
            subtitle="Wikimedia Commons • Gerçek tarihî anıt"
            badge="Heykel Sanatı"
            zoom={lerp(1.0, 1.14, zoomP)}
            panY={lerp(0, -10, artP)}
            imgHeight={345}
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal show={memoryReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[13px] font-extrabold uppercase text-teal-800">Anma ve Hatıra Kültürü</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">Ölen Savaşçıların Anısına</div>
              <p className="text-[14.5px] font-semibold text-slate-600 mt-1">
                Sağlığında öldürdüğü düşman sayısıyla ilişkilendirilen dikili anıt taşlardır.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={stoneReached}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="text-[13px] font-extrabold uppercase text-amber-800">Sanat Değeri</div>
              <div className="text-[18px] font-black text-slate-900 mt-1">İnsan Biçimli Taş İşçiliği</div>
              <p className="text-[14.5px] font-semibold text-slate-600 mt-1">
                Türk heykel sanatının bilinen en eski örnekleri arasında yer alır.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={artP > 0.15}>
            <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 font-extrabold text-[15px]">
              ✓ Ölüm, hatıra ve taş yontu kültürünün birleşimi
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — Konargöçer Yaşam ve Hayvancılık (before-after) */
export function S16NomadicLife(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const steppeReached = hasReachedCue(props, 'Bozkır iklimi', 0.14);
  const routeP = easeInOutCubic(cueProgress(props, 'At ve koyun yetiştiriciliğine', 0.3, 0.56, 0.9));
  const herdReached = hasReachedCue(props, 'hayvancılık', 0.58);
  const tentReached = hasReachedCue(props, 'çadırlar ve taşınabilir eşyalar', 0.78);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Konargöçer Yaşam" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/otuken-vadi.jpg`} alt="Bozkır coğrafyası" title="Konargöçer Yaşam" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konargöçer Yaşam ve Hayvancılık"
      eyebrow="Bölüm 3 • Ekonomi ve Yaşam"
      title="Bozkır Yaşamı: Hayvancılık ve Konargöçerlik"
      rightTag="Yaylak – Kışlak"
      caption="Bozkır iklimi hayvancılığı ve taşınabilir eşyalara dayalı konargöçer yaşamı şekillendirdi."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/otuken-vadi.jpg`}
            alt="Orta Asya bozkır coğrafyası"
            title="Orta Asya Bozkır Coğrafyası"
            subtitle="Geniş otlaklar ve mevsimsel yaşam alanı"
            badge="Bozkır İklimi"
            zoom={lerp(1.0, 1.1, routeP)}
            imgHeight={290}
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal show={steppeReached}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[14px] font-extrabold uppercase text-teal-800">Mevsimsel Hareket Döngüsü</div>
              <div className="mt-3 flex items-center justify-between gap-3 p-3 rounded-xl bg-teal-50 border border-teal-200">
                <div className="text-center">
                  <div className="text-[13px] font-bold text-slate-600">Yaz Dönemi</div>
                  <div className="text-[20px] font-black text-teal-900">Yaylak</div>
                </div>
                <div className="text-[22px] font-black text-amber-700">⇄</div>
                <div className="text-center">
                  <div className="text-[13px] font-bold text-slate-600">Kış Dönemi</div>
                  <div className="text-[20px] font-black text-sky-900">Kışlak</div>
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal show={herdReached}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="text-[18px] font-black text-slate-900">Temel Geçim: At ve Koyun Yetiştiriciliği</div>
              <p className="text-[14.5px] font-semibold text-slate-600 mt-1">Et, süt, yün ve deri üretimi ekonominin temelini oluşturdu.</p>
            </div>
          </CueReveal>

          <CueReveal show={tentReached}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm flex items-center gap-3" style={{ borderColor: HIST_COLORS.sky }}>
              <Tent className="w-7 h-7 text-sky-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-slate-900">Çadırlar ve Taşınabilir Eşyalar</div>
                <div className="text-[14px] font-semibold text-slate-600">Göçebe yaşama uygun pratik el sanatları</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — Madencilik ve Temren (process-flow) */
export function S17Metalworking(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const oreReached = hasReachedCue(props, 'madencilik ve demircilikte', 0.14);
  const weaponsP = easeOutCubic(cueProgress(props, 'kılıç, mızrak ve ok uçları', 0.3, 0.54, 0.9));
  const temrenP = easeOutCubic(cueProgress(props, 'temren denirdi', 0.55, 0.76, 0.9));
  const tradeP = easeOutCubic(cueProgress(props, 'canlı hayvan ihraç ederek', 0.78, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Madencilik ve Temren" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Demircilik ve Temren
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Madencilik ve Temren"
      eyebrow="Bölüm 3 • Zanaat ve Ticaret"
      title="Temren: Okun Sivri Metal Ucu"
      rightTag="Madencilik & İhracat"
      caption="Demiri ustalıkla işleyen Türkler temren üretiyor, canlı hayvan ihraç ediyordu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/temren-ok-ucu.jpg`}
            alt="Antik demir ok uçları (temren) ve mızrak uçları müze koleksiyonu"
            title="Demir Ok Uçları (Temren) ve Mızrak Uçları"
            subtitle="Wikimedia Commons • Gerçek müze koleksiyonu"
            badge="Demir İşçiliği"
            zoom={lerp(1.0, 1.15, temrenP)}
            imgHeight={290}
          />
        </div>

        <div className="col-span-6 flex flex-col justify-between gap-3 min-h-0">
          <CueReveal show={oreReached || weaponsP > 0.1}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm flex items-start gap-3" style={{ borderColor: HIST_COLORS.teal }}>
              <Hammer className="w-6 h-6 text-teal-700 mt-0.5 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Madencilik ve Demircilik</div>
                <p className="text-[14.5px] font-semibold text-slate-600 mt-0.5">
                  Demiri işleyerek kılıç, mızrak ve ok uçları üretiyorlardı.
                </p>
              </div>
            </div>
          </CueReveal>

          <CueReveal show={temrenP > 0.15}>
            <div className="p-4 rounded-2xl border-2 shadow-sm flex items-start gap-3" style={{ borderColor: '#047857', backgroundColor: '#ECFDF5' }}>
              <Swords className="w-6 h-6 text-emerald-700 mt-0.5 shrink-0" />
              <div>
                <div className="text-[20px] font-black text-slate-900">TEMREN</div>
                <p className="text-[14.5px] font-bold text-emerald-900 mt-0.5">
                  Okun sivri metal ucuna verilen addır.
                </p>
              </div>
            </div>
          </CueReveal>

          <CueReveal show={tradeP > 0.15}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.sky }}>
              <div className="text-[14px] font-extrabold uppercase text-sky-800">Dış Ticaret</div>
              <div className="mt-1.5 flex items-center justify-between gap-2 text-[15px] font-extrabold">
                <span className="px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-900">Canlı Hayvan İhracatı</span>
                <span className="text-amber-700">⇄</span>
                <span className="px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">İpek İthalatı</span>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — Uygur Minyatür Sanatı (macro-focus) */
export function S18UyghurMiniature(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const settleReached = hasReachedCue(props, 'yerleşik hayata geçmesiyle', 0.14);
  const frescoP = easeInOutCubic(cueProgress(props, 'Mabet duvarları süslenmeye', 0.28, 0.54, 0.9));
  const minP = easeOutCubic(cueProgress(props, 'minyatür sanatı', 0.54, 0.78, 0.9));
  const bezeklikP = easeOutCubic(cueProgress(props, "Bezeklik Mağarası'ndaki", 0.78, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Uygur Minyatür Sanatı" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/bezeklik-uygur.jpg`} alt="Bezeklik duvar resmi" title="Uygur Sanatı" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Uygur Minyatür Sanatı"
      eyebrow="Bölüm 3 • Uygur Sanatı"
      title="Uygurlar: Minyatür ve Tapınak Sanatı"
      rightTag="Bezeklik & Turfan"
      caption="Yerleşik hayatla birlikte duvar resimleri (fresko) ve kitap minyatürleri gelişti."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/bezeklik-uygur.jpg`}
            alt="Bezeklik Mağaraları Uygur duvar resmi"
            title="Bezeklik Mağarası Duvar Resmi"
            subtitle="Tapınak duvarlarında erken Türk fresko sanatı"
            badge="Duvar Resmi"
            zoom={lerp(1.0, 1.14, Math.max(frescoP, bezeklikP))}
            imgHeight={290}
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal show={minP > 0.15}>
            <MuseumPhotoCard
              src={`${ASSET_BASE}/uygur-minyatur.jpg`}
              alt="Turfan Uygur el yazması minyatürü"
              title="Uygur El Yazması Minyatürü (Turfan)"
              subtitle="Resimlenen kitap sayfaları ve kitap süsleme geleneği"
              badge="Minyatür"
              zoom={lerp(1.0, 1.12, minP)}
              imgHeight={185}
            />
          </CueReveal>
          <CueReveal show={settleReached && bezeklikP > 0.15}>
            <div className="p-4 rounded-xl bg-white border-2 shadow-sm flex items-center gap-3" style={{ borderColor: HIST_COLORS.amber }}>
              <Palette className="w-6 h-6 text-amber-700 shrink-0" />
              <div className="text-[15.5px] font-bold text-slate-800">
                Yerleşik yaşam, kalıcı mabet mimarisi ve el yazması resim sanatını güçlendirdi.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — Geçmişten Günümüze Türk Boyları (knowledge-challenge) */
export function S19TribalNamesToday(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mapReached = hasReachedCue(props, 'tarih kitaplarında kalmamıştır', 0.14);
  const kinikP = easeOutCubic(cueProgress(props, 'Kınık', 0.3, 0.46, 0.8));
  const bayatReached = hasReachedCue(props, 'Bayat', 0.48);
  const cigilReached = hasReachedCue(props, 'Çiğil', 0.6);
  const bayatP = easeOutCubic(cueProgress(props, 'Bayat', 0.48, 0.72, 0.8));
  const todayP = easeInOutCubic(cueProgress(props, 'günümüze ulaşabildiğini', 0.76, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türk Boy Adları" thumbnail>
        <EurasiaAtlasMap cameraScale={2.1} cameraOriginX={420} cameraOriginY={390}>
          <GeoMarker lon={27.3} lat={39.1} label="Kınık" t={1} color={HIST_COLORS.teal} />
        </EurasiaAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Geçmişten Günümüze Türk Boyları"
      eyebrow="Bölüm 3 • Kültürel Devamlılık"
      title="Tarihî Boy Adları Bugün de Yaşıyor"
      rightTag="Anadolu Yer Adları"
      caption="Kınık, Bayat ve Çiğil gibi boy adları Anadolu'daki yerleşimlerde yaşamaya devam ediyor."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="relative col-span-7 rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-white min-h-0">
          <EurasiaAtlasMap
            cameraScale={lerp(1.4, 2.25, Math.max(0.4, todayP))}
            cameraOriginX={425}
            cameraOriginY={395}
          >
            <GeoArcRoute from={[85, 44]} to={[32.8, 39.2]} t={Math.max(0.3, todayP)} color={HIST_COLORS.amber} strokeWidth={3.5} />
            <GeoMarker lon={27.3} lat={39.1} label="Kınık" sublabel="İzmir" t={Math.max(0.4, kinikP)} color={HIST_COLORS.teal} dyLabel={-24} />
            <GeoMarker lon={34.2} lat={40.6} label="Bayat" sublabel="Çorum" t={Math.max(0.4, bayatP)} color={HIST_COLORS.amber} dyLabel={-24} />
            <GeoMarker lon={31.9} lat={38.2} label="Çiğil" sublabel="Konya" t={Math.max(0.4, bayatP)} color={HIST_COLORS.sky} dyLabel={28} />
          </EurasiaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3.5">
          {[
            { name: 'Kınık', desc: 'Oğuz boylarından; günümüzde İzmir Kınık ilçesi', active: kinikP > 0.15 },
            { name: 'Bayat', desc: 'Tarihî Türk boyu; Anadolu’da birçok yerleşim adı', active: bayatReached },
            { name: 'Çiğil', desc: 'Orta Asya Türk boyu; Anadolu yer adlarında yaşar', active: cigilReached },
          ].map((item) => (
            <CueReveal key={item.name} show={item.active}>
              <div className="p-4 rounded-xl bg-white border-2 shadow-sm flex items-start gap-3" style={{ borderColor: HIST_COLORS.teal }}>
                <MapPin className="w-5 h-5 text-teal-700 mt-1 shrink-0" />
                <div>
                  <div className="text-[20px] font-black text-slate-900">{item.name}</div>
                  <div className="text-[14px] font-semibold text-slate-600 mt-0.5">{item.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
          <CueReveal show={todayP > 0.15 && mapReached}>
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-300 text-[14.5px] font-extrabold text-teal-900">
              ✓ Kültürel miras yer adlarıyla günümüze taşınır
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
