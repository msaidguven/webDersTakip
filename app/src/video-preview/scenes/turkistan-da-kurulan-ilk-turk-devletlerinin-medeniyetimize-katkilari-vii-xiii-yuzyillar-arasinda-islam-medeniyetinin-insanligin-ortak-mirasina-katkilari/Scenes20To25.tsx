'use client';

import React from 'react';
import { BookOpen, Calendar, Coins, HeartPulse, Scale, ScrollText } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, HIST_COLORS, MuseumPhotoCard, r2 } from './shared';

/** SAHNE 20 — Suffe: İlk Eğitim Kurumu (spatial-transformation) */
export function S20Suffa(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eduReached = hasReachedCue(props, 'eğitim faaliyetleri', 0.14);
  const backP = easeOutCubic(cueProgress(props, "Mescid-i Nebevî'nin arka kısmında", 0.3, 0.54, 0.9));
  const suffaP = easeOutCubic(cueProgress(props, 'Suffe', 0.55, 0.78, 0.9));
  const firstReached = hasReachedCue(props, 'ilk eğitim kurumu', 0.8);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Suffe" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/mescidi-nebevi.jpg`} alt="Mescid-i Nebevi" title="Suffe" imgHeight={480} isRepresentative />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Suffe İlk Eğitim Kurumu"
      eyebrow="Bölüm 4 • İslam Medeniyetinde Eğitim"
      title="Suffe: İlk İslam Eğitim Kurumu"
      rightTag="SB.6.3.2"
      caption="Mescid-i Nebevî'nin arka kısmında yer alan Suffe, ilk eğitim kurumu kabul edilir."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/mescidi-nebevi.jpg`}
            alt="Mescid-i Nebevi tarihi mimari tasviri"
            title="Mescid-i Nebevî (Tarihî Tasvir)"
            subtitle="Suffe bölümü için dönem bağlamını gösteren temsili görsel"
            zoom={lerp(1.0, 1.12, backP)}
            imgHeight={330}
            isRepresentative
          />
        </div>

        <div className="col-span-6 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div className="text-[15px] font-extrabold uppercase text-teal-800">Mekânsal Konum Şeması</div>
          <svg viewBox="0 0 520 230" className="w-full h-[210px]">
            <rect x="30" y="25" width="460" height="180" rx="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" />
            <rect x="50" y="45" width="260" height="140" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <text x="180" y="120" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="800">Mescid-i Nebevî Avlusu</text>
            <rect
              x="330"
              y="45"
              width="140"
              height="140"
              rx="10"
              fill={suffaP > 0.2 ? '#CCFBF1' : '#F1F5F9'}
              stroke={backP > 0.2 ? '#0F766E' : '#94A3B8'}
              strokeWidth="3"
            />
            <text x="400" y="108" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">SUFFE</text>
            <text x="400" y="132" textAnchor="middle" fill="#0F766E" fontSize="13.5" fontWeight="800">Arka Bölüm</text>
          </svg>
          <CueReveal show={firstReached || suffaP > 0.2}>
            <div className="p-4 rounded-xl border-2 text-[15.5px] font-bold" style={{ borderColor: '#047857', backgroundColor: '#ECFDF5', color: '#065F46' }}>
              ✓ Öğrenciler burada barınır, Kur’an ve temel ilimleri öğrenirdi.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 21 — Küttâb ve Çocukların Eğitimi (interface-simulation) */
export function S21Kuttab(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const childReached = hasReachedCue(props, 'Çocuklara', 0.14);
  const relReached = hasReachedCue(props, 'ilk dinî bilgilerin', 0.35);
  const readP = easeInOutCubic(cueProgress(props, 'okuma yazmanın', 0.55, 0.8, 0.9));
  const kuttabReached = hasReachedCue(props, 'küttâb denirdi', 0.82);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Küttâb" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/kuttab.jpg`} alt="Küttâb" title="Küttâb" imgHeight={480} isRepresentative />
        </div>
      </VideoStageFrame>
    );
  }

  const letters = ['Elif', 'Be', 'Te', 'Okuma', 'Yazma'];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Küttâb ve Çocukların Eğitimi"
      eyebrow="Bölüm 4 • Temel Eğitim"
      title="Küttâb: Çocukların Temel Eğitimi"
      rightTag="Okuma & Yazma"
      caption="Küttâb kurumlarında çocuklara temel dinî bilgiler ile okuma yazma öğretilirdi."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/kuttab.jpg`}
            alt="Geleneksel İslam eğitim ortamı küttâb temsili"
            title="Küttâb Eğitim Ortamı"
            subtitle="Tarihî eğitim geleneğini yansıtan temsili görsel"
            imgHeight={330}
            isRepresentative
          />
        </div>

        <div className="col-span-6 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div>
            <div className="text-[14px] font-extrabold uppercase text-teal-800">Öğrenme Tahtası Simülasyonu</div>
            <div className="mt-3 p-5 rounded-xl bg-[#FDFBF7] border-2 border-amber-300">
              <div className="flex flex-wrap gap-2.5">
                {letters.map((item, idx) => {
                  const active = readP >= idx * 0.2;
                  return (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-lg border-2 text-[18px] font-black transition-all duration-300"
                      style={{
                        borderColor: active ? HIST_COLORS.teal : '#CBD5E1',
                        backgroundColor: active ? '#CCFBF1' : '#FFFFFF',
                        color: '#0F172A',
                      }}
                    >
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <CueReveal show={childReached || relReached}>
              <div className="p-4 rounded-xl border-2" style={{ borderColor: HIST_COLORS.sky }}>
                <div className="text-[13px] font-extrabold uppercase text-sky-800">Kapsam</div>
                <div className="text-[17px] font-black text-slate-900 mt-0.5">İlk Dinî Bilgiler</div>
              </div>
            </CueReveal>
            <CueReveal show={kuttabReached}>
              <div className="p-4 rounded-xl border-2" style={{ borderColor: HIST_COLORS.emerald, backgroundColor: '#ECFDF5' }}>
                <div className="text-[13px] font-extrabold uppercase text-emerald-800">Kurum Adı</div>
                <div className="text-[20px] font-black text-slate-900 mt-0.5">Küttâb</div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 22 — Medine Vesikası (macro-focus) */
export function S22MedinaCharter(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const groupsReached = hasReachedCue(props, 'farklı toplumsal ve dinî gruplar', 0.12);
  const linksP = easeInOutCubic(cueProgress(props, 'ilişkilerini düzenlemek', 0.24, 0.42, 0.8));
  const charterP = easeOutCubic(cueProgress(props, 'Medine Vesikası', 0.4, 0.54, 0.8));
  const bullet1Reached = hasReachedCue(props, 'inanç özgürlüğünü', 0.54);
  const bullet2Reached = hasReachedCue(props, 'ortak savunma', 0.68);
  const bullet3Reached = hasReachedCue(props, 'yazılı kurallarla', 0.8);
  const constReached = hasReachedCue(props, 'ilk yazılı anayasası', 0.9);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medine Vesikası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Medine Vesikası: Yazılı Anayasa
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medine Vesikası"
      eyebrow="Bölüm 4 • Toplumsal Sözleşme"
      title="Medine Vesikası: İlk Yazılı Anayasa"
      rightTag="Toplumsal Barış"
      caption="Farklı toplumsal ve dinî grupların hak ve sorumlulukları yazılı kurallarla güvence altına alındı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div className="text-[14px] font-extrabold uppercase text-teal-800">Birlikte Yaşama Düzeni</div>
          <svg viewBox="0 0 420 260" className="w-full flex-1 min-h-0">
            <line x1="110" y1="70" x2="310" y2="70" stroke="#0F766E" strokeWidth="3" strokeDasharray="220" strokeDashoffset={r2(220 * (1 - Math.max(0.25, linksP)))} />
            <line x1="110" y1="70" x2="210" y2="195" stroke="#B45309" strokeWidth="3" strokeDasharray="220" strokeDashoffset={r2(220 * (1 - Math.max(0.25, linksP)))} />
            <line x1="310" y1="70" x2="210" y2="195" stroke="#0369A1" strokeWidth="3" strokeDasharray="220" strokeDashoffset={r2(220 * (1 - Math.max(0.25, linksP)))} />

            <rect x="40" y="42" width="140" height="50" rx="12" fill="#CCFBF1" stroke={groupsReached ? '#0F766E' : '#94A3B8'} strokeWidth="2.5" />
            <text x="110" y="72" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">Müslümanlar</text>

            <rect x="240" y="42" width="140" height="50" rx="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <text x="310" y="72" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">Diğer Gruplar</text>

            <rect x="107" y="170" width="206" height="52" rx="12" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.5" />
            <text x="210" y="201" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">Ortak Savunma & Barış</text>
          </svg>
        </div>

        <CueReveal show={charterP > 0.1 || bullet1Reached} className="col-span-7">
          <div className="rounded-2xl bg-[#FDFBF7] border-2 shadow-lg p-6 flex flex-col justify-between h-full" style={{ borderColor: HIST_COLORS.amber }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-amber-900">
                <ScrollText className="w-6 h-6" />
                <span className="text-[22px] font-black">Medine Vesikası (622)</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[13px] font-extrabold">
                {constReached ? 'İlk Yazılı Anayasa' : 'Tarihî Sözleşme'}
              </span>
            </div>
            <div className="space-y-2.5 my-2">
              <CueReveal show={bullet1Reached}>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 text-[16px] font-bold text-slate-800">
                  • Her topluluk kendi inanç ve hukuk özgürlüğünü korur.
                </div>
              </CueReveal>
              <CueReveal show={bullet2Reached}>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 text-[16px] font-bold text-slate-800">
                  • Medine’ye yönelik dış tehditlere karşı ortak savunma yapılır.
                </div>
              </CueReveal>
              <CueReveal show={bullet3Reached}>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 text-[16px] font-bold text-slate-800">
                  • Anlaşmazlıklar adalet ve yazılı kurallar çerçevesinde çözülür.
                </div>
              </CueReveal>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 23 — Tıbb-ı Nebevî ve İlk Sağlık Uygulamaları (process-flow) */
export function S23PropheticMedicine(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const healthReached = hasReachedCue(props, 'koruyucu sağlık ve tedavi', 0.14);
  const tibbReached = hasReachedCue(props, 'Tıbb-ı Nebevî', 0.34);
  const hendekReached = hasReachedCue(props, 'Hendek Savaşı sırasında', 0.56);
  const tentP = easeOutCubic(cueProgress(props, 'hastane çadırı', 0.72, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tıbb-ı Nebevî" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/mescidi-nebevi.jpg`} alt="Mescid-i Nebevi" title="Tıbb-ı Nebevî" imgHeight={480} isRepresentative />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tıbb-ı Nebevî ve İlk Sağlık Uygulamaları"
      eyebrow="Bölüm 4 • Sağlık Hizmetleri"
      title="Tıbb-ı Nebevî ve İlk Hastane Çadırı"
      rightTag="Sağlıkta Kurumsallaşma"
      caption="Koruyucu sağlık tavsiyeleri (Tıbb-ı Nebevî) ve Hendek Savaşı'ndaki hastane çadırı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/mescidi-nebevi.jpg`}
            alt="Mescid-i Nebevi bahçesi tarihsel bağlam"
            title="Mescid-i Nebevî Çevresi"
            subtitle="Hendek Savaşı sırasında hastane çadırı kurulan mekân"
            imgHeight={330}
            isRepresentative
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal show={healthReached || tibbReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-sm" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="flex items-center gap-2.5 text-teal-800">
                <HeartPulse className="w-6 h-6" />
                <span className="text-[14px] font-extrabold uppercase">Kavram</span>
              </div>
              <div className="text-[24px] font-black text-slate-900 mt-1">Tıbb-ı Nebevî</div>
              <p className="text-[15.5px] font-semibold text-slate-600 mt-1">
                Hz. Muhammed’in temizlik, beslenme ve koruyucu sağlık tavsiyeleridir.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={hendekReached || tentP > 0.15}>
            <div className="p-5 rounded-2xl border-2 shadow-sm" style={{ borderColor: HIST_COLORS.emerald, backgroundColor: '#ECFDF5' }}>
              <div className="text-[13px] font-extrabold uppercase text-emerald-800">Hendek Savaşı (627)</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">İlk Kurumsal Hastane Çadırı</div>
              <p className="text-[15.5px] font-semibold text-slate-700 mt-1">
                Yaralıların sistemli biçimde tedavi edilmesi sağlık hizmetlerinin kurumsallaşmasına öncülük etti.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 24 — Dört Halife Döneminde Kurumlaşma (timeline-map) */
export function S24FourCaliphsInstitutions(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const instReached = hasReachedCue(props, 'yeni yönetim kurumlarına', 0.14);
  const kadiP = easeOutCubic(cueProgress(props, 'kadılık makamı', 0.34, 0.56, 0.8));
  const beytP = easeOutCubic(cueProgress(props, 'Beytülmal', 0.56, 0.76, 0.8));
  const calP = easeOutCubic(cueProgress(props, '622', 0.76, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Dört Halife Kurumlaşma" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Hz. Ömer: Kadılık, Beytülmal, Hicri Takvim
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dört Halife Döneminde Kurumlaşma"
      eyebrow="Bölüm 4 • Devlet Kurumları"
      title="Hz. Ömer: Kadılık, Beytülmal ve Hicri Takvim"
      rightTag="Dört Halife Dönemi"
      caption="Sınırlar genişledikçe adalet, maliye ve takvim alanlarında kalıcı kurumlar kuruldu."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="px-5 py-3 rounded-xl bg-white border border-slate-300 shadow-sm flex items-center justify-between gap-4">
          <span className="text-[17px] font-black text-slate-900 shrink-0">
            {instReached ? 'Genişleyen Devlet → Kurumsallaşma' : 'Dört Halife Dönemi'}
          </span>
          <svg viewBox="0 0 420 34" className="w-[380px] h-[30px]">
            <line x1="20" y1="17" x2="400" y2="17" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="20" y1="17" x2={r2(lerp(120, 400, Math.max(kadiP, beytP, calP)))} y2="17" stroke="#0F766E" strokeWidth="4" />
            <circle cx="80" cy="17" r="8" fill="#0F766E" />
            <circle cx="210" cy="17" r="8" fill={beytP > 0.1 ? '#B45309' : '#CBD5E1'} />
            <circle cx="340" cy="17" r="8" fill={calP > 0.1 ? '#0369A1' : '#CBD5E1'} />
          </svg>
          <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[13.5px] font-extrabold shrink-0">Hz. Ömer Dönemi</span>
        </div>

        <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
          <CueReveal show={kadiP > 0.1 || instReached} className="h-full">
            <div className="p-6 rounded-2xl bg-white border-2 shadow-md flex flex-col justify-between h-full" style={{ borderColor: HIST_COLORS.teal }}>
              <Scale className="w-10 h-10 text-teal-700" />
              <div>
                <div className="text-[13px] font-extrabold uppercase text-teal-800">Adalet</div>
                <div className="text-[24px] font-black text-slate-900 mt-1">Kadılık Makamı</div>
                <p className="text-[15.5px] font-semibold text-slate-600 mt-1.5">Hukuk işlerini düzenli yürütmek için kuruldu.</p>
              </div>
            </div>
          </CueReveal>

          <CueReveal show={beytP > 0.1} className="h-full">
            <div className="p-6 rounded-2xl bg-white border-2 shadow-md flex flex-col justify-between h-full" style={{ borderColor: HIST_COLORS.amber }}>
              <Coins className="w-10 h-10 text-amber-700" />
              <div>
                <div className="text-[13px] font-extrabold uppercase text-amber-800">Maliye</div>
                <div className="text-[24px] font-black text-slate-900 mt-1">Beytülmal</div>
                <p className="text-[15.5px] font-semibold text-slate-600 mt-1.5">Devlet gelir ve giderlerini yöneten devlet hazinesi.</p>
              </div>
            </div>
          </CueReveal>

          <CueReveal show={calP > 0.1} className="h-full">
            <div className="p-6 rounded-2xl bg-white border-2 shadow-md flex flex-col justify-between h-full" style={{ borderColor: HIST_COLORS.sky }}>
              <Calendar className="w-10 h-10 text-sky-700" />
              <div>
                <div className="text-[13px] font-extrabold uppercase text-sky-800">Zaman Düzeni</div>
                <div className="text-[24px] font-black text-slate-900 mt-1">Hicri Takvim (622)</div>
                <p className="text-[15.5px] font-semibold text-slate-600 mt-1.5">Hicret yılı olan 622 başlangıç kabul edildi.</p>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 25 — Kur'an-ı Kerim'in Kitap Hâline Getirilmesi ve Çoğaltılması (before-after) */
export function S25QuranCompilation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ebubekirReached = hasReachedCue(props, 'Hazreti Ebu Bekir döneminde', 0.2);
  const gatherP = easeInOutCubic(cueProgress(props, 'bir araya getirilerek', 0.3, 0.48, 0.8));
  const mushafReached = hasReachedCue(props, 'kitap hâline getirilmiştir', 0.48);
  const osmanReached = hasReachedCue(props, 'Hazreti Osman döneminde', 0.65);
  const copiesP = easeOutCubic(cueProgress(props, 'nüshalar çoğaltılmıştır', 0.72, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kur'an'ın Kitaplaştırılması" thumbnail>
        <div className="p-8">
          <MuseumPhotoCard src={`${ASSET_BASE}/kuran-erken-donem.jpg`} alt="Erken dönem Kur'an yazması" title="Kitaplaştırma & Çoğaltma" imgHeight={480} />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kur'an-ı Kerim'in Kitap Hâline Getirilmesi ve Çoğaltılması"
      eyebrow="Bölüm 4 • Yazılı Mirasın Korunması"
      title="Ebu Bekir: Kitaplaştırma | Osman: Çoğaltma"
      rightTag="İki Ayrı Dönem"
      caption="Hz. Ebu Bekir döneminde kitap hâline getirildi, Hz. Osman döneminde çoğaltıldı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col min-h-0">
          <MuseumPhotoCard
            src={`${ASSET_BASE}/kuran-erken-donem.jpg`}
            alt="Erken dönem Kûfî hatlı Kur'an yazma sayfası"
            title="Erken Dönem Kûfî Yazma Sayfası"
            subtitle="Wikimedia Commons • Tarihî el yazması"
            zoom={lerp(1.0, 1.1, gatherP)}
            imgHeight={290}
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4">
          <CueReveal show={ebubekirReached || mushafReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-md" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[13px] font-extrabold">1. Aşama</span>
                <BookOpen className="w-6 h-6 text-teal-700" />
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-2">Hz. Ebu Bekir Dönemi: Kitap Hâline Getirme</div>
              <p className="text-[15.5px] font-semibold text-slate-600 mt-1">
                Dağınık hâldeki ayetler tek bir mushafta (kitapta) bir araya getirildi.
              </p>
            </div>
          </CueReveal>

          <CueReveal show={osmanReached || copiesP > 0.15}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-md" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[13px] font-extrabold">2. Aşama</span>
                <div className="flex items-center gap-1.5 text-[14px] font-extrabold text-amber-800">
                  <span>Nüsha 1</span>
                  <span>•</span>
                  <span>Nüsha 2</span>
                  <span>•</span>
                  <span>Nüsha 3+</span>
                </div>
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-2">Hz. Osman Dönemi: Nüshaların Çoğaltılması</div>
              <p className="text-[15.5px] font-semibold text-slate-600 mt-1">
                Okuma birliğini korumak için çoğaltılan nüshalar önemli merkezlere gönderildi.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
