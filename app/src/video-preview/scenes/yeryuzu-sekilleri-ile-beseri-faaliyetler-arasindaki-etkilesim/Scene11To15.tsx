'use client';

import React from 'react';
import {
  ArrowLeftRight,
  Construction,
  Hammer,
  Mountain,
  Sprout,
  Tractor,
  Waves,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, cueRemainingSec, easeOutCubic, hasReachedCue } from '../../timeline';
import { assetPath, CueReveal, GEO_COLORS, GeoPhotoCard, r2, ThinkTimerPill } from './shared';

/** SAHNE 11 – ADANA ÇUKUROVA DELTA OVASI (data-visualization) */
export function Scene11CukurovaDelta(props: PreviewSceneProps) {
  const showBirikim = hasReachedCue(props, 'alüvyonların kıyıya birikmesiyle', 0.2);
  const showPamuk = hasReachedCue(props, 'pamuk tarımı', 0.62);
  const deltaP = cueProgress(props, 'alüvyonların kıyıya birikmesiyle', 0.18, 0.52, 1.1);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Delta Ovası • Seyhan & Ceyhan"
      title="Adana Çukurova Delta Ovası"
      rightTag="Alüvyal Birikim"
      caption="Akarsuların taşıdığı alüvyonlarla oluşan geniş düzlükler yoğun tarımsal üretimi destekler."
      thumbnail={props.thumbnail}
      ariaLabel="Adana Çukurova Delta Ovası alüvyal birikim şeması ve gerçek fotoğrafı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: Schematic Delta Accumulation */}
        <div className="col-span-5 flex flex-col gap-4 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden">
            <svg viewBox="0 0 460 270" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <rect x="0" y="0" width="460" height="270" fill="#E0F2FE" />
              {/* Land & Mountain */}
              <path d="M 0 0 L 460 0 L 460 115 L 0 115 Z" fill="#EAE6DC" />
              {/* River */}
              <path
                d="M 230 0 Q 210 50 230 115"
                fill="none"
                stroke="#0284C7"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Growing Delta Fan */}
              {showBirikim && (
                <path
                  d={`M 230 115 L ${r2(230 - 145 * deltaP)} ${r2(115 + 110 * deltaP)} Q 230 ${r2(115 + 135 * deltaP)} ${r2(230 + 145 * deltaP)} ${r2(115 + 110 * deltaP)} Z`}
                  fill="#6EE7B7"
                  stroke="#059669"
                  strokeWidth="2.5"
                />
              )}
              <text x="230" y="34" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">
                Seyhan &amp; Ceyhan Alüvyonları
              </text>
              <text x="230" y="252" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="800">
                Akdeniz Kıyısı
              </text>
            </svg>
          </div>

          <CueReveal visible={showPamuk} className="shrink-0">
            <div className="p-4 rounded-2xl bg-emerald-50/95 border-2 border-emerald-500/45 shadow-sm flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <Tractor className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[17px] font-black text-emerald-950">Yoğun Pamuk &amp; Tahıl Tarımı</div>
                <div className="text-[13.5px] font-semibold text-emerald-900">
                  Düz arazi makineleşmeyi ve yüksek verimi kolaylaştırır.
                </div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Real Cukurova Photo */}
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('07-cukurova-delta-ovasi.jpg')}
            alt="Adana Çukurova Delta Ovası geniş tarım arazileri"
            title="Çukurova Delta Ovası"
            badge="Gerçek Fotoğraf"
            subtitle="Geniş ve düz alüvyal arazi üzerinde tarımsal üretim alanları"
            accentColor={GEO_COLORS.emerald}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 – HAKKÂRİ DAĞLIK ALANI (before-after) */
export function Scene12HakkariDaglik(props: PreviewSceneProps) {
  const showKisit = hasReachedCue(props, 'belirgin biçimde sınırlandırır', 0.34);
  const showHayvan = hasReachedCue(props, 'hayvancılık bölgedeki', 0.62);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Engebeli Topoğrafya • Doğu Anadolu"
      title="Hakkâri Dağlık Alanı"
      rightTag="Sınırlandırıcı Etki"
      caption="Yüksek ve engebeli topoğrafya tarım ve ulaşımı sınırlandırırken hayvancılığı öne çıkarır."
      thumbnail={props.thumbnail}
      ariaLabel="Hakkâri dağlık alanı gerçek fotoğrafı ve ekonomik faaliyet analizi"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('08-hakkari-daglik-alani.jpg')}
            alt="Hakkâri yüksek ve engebeli dağlık alanı"
            title="Hakkâri Dağlık Topoğrafyası"
            badge="Gerçek Fotoğraf"
            subtitle="Yüksek yükselti, dik yamaçlar ve dar vadi tabanları"
            accentColor={GEO_COLORS.amber}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.07}
            className="h-full"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showKisit}>
            <div className="p-5 rounded-2xl bg-amber-50/95 border-2 border-amber-500/50 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Mountain className="w-6 h-6 text-amber-800" />
                <span className="text-[18px] font-black text-amber-950">Tarım ve Ulaşım Sınırı</span>
              </div>
              <p className="text-[15px] font-semibold text-amber-900 leading-relaxed">
                Dik yamaçlar geniş tarım arazisi oluşumunu ve kara yolu ulaşımını zorlaştırır.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showHayvan}>
            <div className="p-5 rounded-2xl bg-teal-50/95 border-2 border-teal-600/45 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Sprout className="w-6 h-6 text-teal-800" />
                <span className="text-[18px] font-black text-teal-950">Hayvancılık Ön Planda</span>
              </div>
              <p className="text-[15px] font-semibold text-teal-900 leading-relaxed">
                Dağ çayırları ve yaylalar sayesinde hayvancılık temel ekonomik faaliyet hâline gelmiştir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 – TÜRKİYE'DEN ÖRNEKLERİN KARŞILAŞTIRILMASI (knowledge-challenge) */
export function Scene13OrnekKarsilastirma(props: PreviewSceneProps) {
  const isElevit = hasReachedCue(props, "Elevit'te yaylacılık", 0.28);
  const isPamukkale = hasReachedCue(props, "Pamukkale'de turizm", 0.40);
  const isHakkari = hasReachedCue(props, "Hakkâri'de hayvancılık", 0.50);
  const showSynthesis = hasReachedCue(props, 'Her bölgenin sahip olduğu', 0.70);

  const pauseRem = cueRemainingSec(props, 'Her bölgenin sahip olduğu', 0.70);
  const showTimer =
    hasReachedCue(props, 'temelinde ne var', 0.56) && !showSynthesis;

  // Render only ONE active photo at a time (no simultaneous multi-photo grid or double-exposure)
  const activeExample = isHakkari
    ? {
        src: assetPath('08-hakkari-daglik-alani.jpg'),
        title: 'Hakkâri Dağlık Alanı',
        badge: 'Hayvancılık',
        subtitle: 'Yüksek ve engebeli topoğrafya → Hayvancılık ağırlıklı ekonomi',
        color: GEO_COLORS.amber,
      }
    : isPamukkale
      ? {
          src: assetPath('05-pamukkale-travertenleri.jpg'),
          title: 'Pamukkale Travertenleri',
          badge: 'Turizm',
          subtitle: 'Karstik doğal güzellik → Turizm ekonomisi',
          color: GEO_COLORS.sky,
        }
      : isElevit
        ? {
            src: assetPath('04-rize-elevit-yaylasi.jpg'),
            title: 'Rize Elevit Yaylası',
            badge: 'Yaylacılık',
            subtitle: 'Kaçkar Dağları yüksek otlakları → Yaylacılık ve hayvancılık',
            color: GEO_COLORS.teal,
          }
        : {
            src: assetPath('07-cukurova-delta-ovasi.jpg'),
            title: 'Adana Çukurova Ovası',
            badge: 'Tarım',
            subtitle: 'Düz ve verimli alüvyal delta → Yoğun tarımsal üretim',
            color: GEO_COLORS.emerald,
          };

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Karşılaştırma & Sentez"
      title="Farklı Yer Şekilleri, Farklı Faaliyetler"
      rightTag="Sorgulama"
      caption={
        showSynthesis
          ? 'Ekonomik faaliyetler doğal çevre ve topoğrafya koşullarına göre farklılaşır.'
          : 'Bu dört bölgedeki ekonomik farklılıkların temelinde hangi coğrafi etken var?'
      }
      thumbnail={props.thumbnail}
      ariaLabel="Çukurova, Elevit, Pamukkale ve Hakkâri örneklerinin sıralı karşılaştırması"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: Single Active Photo Spotlight */}
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={activeExample.src}
            alt={activeExample.title}
            title={activeExample.title}
            badge={activeExample.badge}
            subtitle={activeExample.subtitle}
            accentColor={activeExample.color}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.05}
            className="h-full"
          />
        </div>

        {/* Right: Challenge & Sequential Chips + Pause + Answer */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-5 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm">
            <div className="text-[18px] font-black text-slate-900 mb-3">
              Sırayla İncelenen Örnekler
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[14px] font-extrabold">
              <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950">
                1. Çukurova → Tarım
              </div>
              <CueReveal visible={isElevit} offsetY={6}>
                <div className="px-3 py-2 rounded-xl bg-teal-50 border border-teal-300 text-teal-950">
                  2. Elevit → Yaylacılık
                </div>
              </CueReveal>
              <CueReveal visible={isPamukkale} offsetY={6}>
                <div className="px-3 py-2 rounded-xl bg-sky-50 border border-sky-300 text-sky-950">
                  3. Pamukkale → Turizm
                </div>
              </CueReveal>
              <CueReveal visible={isHakkari} offsetY={6}>
                <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-950">
                  4. Hakkâri → Hayvancılık
                </div>
              </CueReveal>
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill remainingSec={pauseRem} progress={1 - pauseRem / 3} label="Düşün" />
            </div>
          )}

          <CueReveal visible={showSynthesis}>
            <div className="p-5 rounded-2xl bg-teal-50/95 border-2 border-teal-600/50 shadow-sm">
              <div className="text-[17px] font-black text-teal-950 mb-1.5">
                Temel Neden: Doğal Çevre ve Topoğrafya
              </div>
              <p className="text-[14.5px] font-semibold text-teal-900 leading-relaxed">
                Her bölgenin yeryüzü şekilleri ve doğal koşulları, hangi ekonomik faaliyetin öne çıkacağını belirler.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 – İNSAN DOĞAYI DA DEĞİŞTİRİR (before-after) */
export function Scene14InsanDogayiDegistirir(props: PreviewSceneProps) {
  const showBidirectional = hasReachedCue(props, 'tek yönlü değildir', 0.36);
  const showModified = hasReachedCue(props, 'doğal görünümünü', 0.58);
  const wipeP = cueProgress(props, 'doğal görünümünü', 0.52, 0.9, 1.1);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Bölüm 2 • İnsandan Doğaya"
      title="İnsan Doğayı da Değiştirir"
      rightTag="Çift Yönlü Etkileşim"
      caption="İnsanlar teknolojik imkânları kullanarak doğal topoğrafyayı doğrudan değiştirebilir."
      thumbnail={props.thumbnail}
      ariaLabel="Doğal vadi topoğrafyasının insan müdahalesiyle dönüşümü"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6">
          {/* Before: Natural Valley */}
          <div className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm">
            <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between shrink-0">
              <span className="text-[17px] font-black text-emerald-950">Önce: Doğal Topoğrafya</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[12px] font-bold">
                El Değmemiş Vadi
              </span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <rect x="0" y="0" width="560" height="320" fill="#F0FDF4" />
                <path
                  d="M 0 115 L 145 190 L 280 245 L 415 185 L 560 110 L 560 320 L 0 320 Z"
                  fill="#BBF7D0"
                  stroke="#059669"
                  strokeWidth="2.5"
                />
                <path d="M 245 232 Q 280 250 315 232 L 295 320 L 265 320 Z" fill="#38BDF8" />
                <text x="280" y="64" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="800">
                  Doğal Eğim ve Akarsu Akışı
                </text>
              </svg>
            </div>
          </div>

          {/* After: Human-Modified Landscape */}
          <div
            className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border-2 border-amber-500/50 shadow-sm transition-opacity duration-500"
            style={{ opacity: showModified ? 1 : 0.35 }}
          >
            <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 flex items-center justify-between shrink-0">
              <span className="text-[17px] font-black text-amber-950">Sonra: İnsan Müdahalesi</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-700 text-white text-[12px] font-bold">
                Dönüştürülmüş Arazi
              </span>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
              <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <rect x="0" y="0" width="560" height="320" fill="#FFFBEB" />
                <path
                  d="M 0 115 L 145 190 L 220 190 L 340 190 L 415 185 L 560 110 L 560 320 L 0 320 Z"
                  fill="#FDE68A"
                  stroke="#B45309"
                  strokeWidth="2.5"
                />
                {/* Dam / Bridge / Terrace Cut */}
                <rect
                  x="220"
                  y={r2(190 - 34 * wipeP)}
                  width="120"
                  height={r2(34 * wipeP)}
                  rx="4"
                  fill="#64748B"
                />
                <rect x="135" y="180" width="90" height="10" rx="2" fill="#334155" />
                <text x="280" y="64" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="800">
                  Yol, Set ve Arazi Düzenlemeleri
                </text>
              </svg>
            </div>
          </div>
        </div>

        <CueReveal visible={showBidirectional} className="shrink-0">
          <div className="px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center gap-3">
            <ArrowLeftRight className="w-5 h-5 text-amber-800 shrink-0" />
            <span className="text-[16px] font-extrabold text-amber-950">
              Teknoloji geliştikçe insanın yeryüzü şekilleri üzerindeki dönüştürücü gücü artmıştır.
            </span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 – ANTROPOSEN ETKİSİ (macro-focus) */
export function Scene15AntroposenEtkisi(props: PreviewSceneProps) {
  const showAntroposen = hasReachedCue(props, 'antroposen etkisi', 0.16);
  const showMaden = hasReachedCue(props, 'maden ocakları', 0.36);
  const showYol = hasReachedCue(props, 'ulaşım yolları', 0.50);
  const showBaraj = hasReachedCue(props, 'büyük barajlar', 0.64);
  const showKiyi = hasReachedCue(props, 'kıyı dolguları', 0.78);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Küresel Ölçek • Kavram"
      title="Antroposen Etkisi"
      rightTag="İnsan Çağı"
      caption="İnsan faaliyetleri yeryüzünün doğal görünümünü değiştirebilecek ölçeğe ulaşmıştır."
      thumbnail={props.thumbnail}
      ariaLabel="Antroposen etkisi: maden ocakları, ulaşım yolları, barajlar ve kıyı dolguları"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Concept Banner */}
        <div className="px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-teal-600/40 shadow-sm flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[19px] font-black text-slate-900">
              Antroposen: İnsanın Yerküre Üzerindeki Belirleyici Etkisi
            </div>
            <div className="text-[14.5px] font-semibold text-slate-600">
              Arazi kullanımı ve büyük mühendislik projeleri doğal topoğrafyada kalıcı izler bırakır.
            </div>
          </div>
          {showAntroposen && (
            <span className="px-3.5 py-1.5 rounded-full bg-teal-700 text-white text-[13px] font-extrabold shrink-0">
              4 Ana Müdahale
            </span>
          )}
        </div>

        {/* 4 Intervention Pillars */}
        <div className="flex-1 min-h-0 grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4">
          <CueReveal visible={showMaden} className="h-full min-h-0">
            <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-amber-500/45 shadow-sm flex flex-col justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Hammer className="w-6 h-6" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Maden Ocakları</div>
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
                Açık kazılarla yamaçlar ve vadiler basamaklı çukurlara dönüşür.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showYol} className="h-full min-h-0">
            <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-slate-400/50 shadow-sm flex flex-col justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
                <Construction className="w-6 h-6" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Ulaşım Yolları</div>
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
                Yarma, dolgu, tünel ve viyadüklerle dağlık hatlar aşılır.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showBaraj} className="h-full min-h-0">
            <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-sky-500/45 shadow-sm flex flex-col justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
                <Waves className="w-6 h-6" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Büyük Barajlar</div>
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
                Akarsu vadileri setlerle kesilerek yapay rezervuar göllerine dönüşür.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showKiyi} className="h-full min-h-0">
            <div className="h-full p-5 rounded-2xl bg-white/95 border-2 border-teal-500/45 shadow-sm flex flex-col justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <Mountain className="w-6 h-6" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Kıyı Dolguları</div>
              <p className="text-[14px] font-semibold text-slate-600 leading-relaxed">
                Deniz kıyıları doldurularak yeni yerleşme, liman ve havalimanı alanları açılır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
