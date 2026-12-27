'use client';

import React from 'react';
import {
  Compass,
  Home,
  Layers,
  MapPin,
  Mountain,
  Package,
  Sparkles,
  Trees,
  Warehouse,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { CenteredAtlasMap, projectCenteredMap, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import { assetPath, CueReveal, GEO_COLORS, GeoPhotoCard, r2 } from './shared';

/** SAHNE 06 – NEVŞEHİR PERİBACALARI (macro-focus) */
export function Scene06NevsehirPeribacalari(props: PreviewSceneProps) {
  const showTuf = hasReachedCue(props, 'volkanik tüflerin', 0.2);
  const showOyma = hasReachedCue(props, 'oyarak yaşam alanlarına', 0.52);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Türkiye Örneği • Kayaç Yapısı"
      title="Nevşehir Peribacaları"
      rightTag="Makro Odak"
      caption="Volkanik tüflerin kolay işlenebilmesi, insanların kayaçları oyarak yaşam alanı kurmasını sağlamıştır."
      thumbnail={props.thumbnail}
      ariaLabel="Nevşehir Peribacaları ve volkanik tüf kayaçların oyulmuş yapısı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('02-nevsehir-peribacalari.jpg')}
            alt="Nevşehir Kapadokya peribacaları ve oyulmuş tüf kayaçlar"
            title="Kapadokya Peribacaları (Nevşehir)"
            badge="Volkanik Tüf"
            subtitle="Akarsu ve rüzgâr aşındırmasıyla şekillenen yumuşak kayaç yapısı"
            accentColor={GEO_COLORS.amber}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.12}
            className="h-full"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showTuf}>
            <div className="p-5 rounded-2xl bg-amber-50/95 border-2 border-amber-500/45 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Layers className="w-6 h-6 text-amber-800" />
                <span className="text-[18px] font-black text-amber-950">Yumuşak Volkanik Tüf</span>
              </div>
              <p className="text-[15px] font-semibold text-amber-900 leading-relaxed">
                Tüf kayaçların fiziksel direnci düşüktür; bu özellik doğal aşınmayı ve insan eliyle işlemeyi kolaylaştırır.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showOyma}>
            <div className="p-5 rounded-2xl bg-teal-50/95 border-2 border-teal-600/45 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Home className="w-6 h-6 text-teal-800" />
                <span className="text-[18px] font-black text-teal-950">Oyulmuş Yaşam Alanları</span>
              </div>
              <p className="text-[15px] font-semibold text-teal-900 leading-relaxed">
                İnsanlar kayaçların içini oyarak serin yaz, ılık kış koşullarına uyumlu konutlar inşa etmiştir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 – KAPADOKYA YER ALTI ŞEHİRLERİ (spatial-transformation) */
export function Scene07KapadokyaYeralti(props: PreviewSceneProps) {
  const showKonut = hasReachedCue(props, 'konutlar', 0.45);
  const showBarinak = hasReachedCue(props, 'hayvan barınakları', 0.6);
  const showDepo = hasReachedCue(props, 'ürün depoları', 0.74);

  const depthP = easeOutCubic(clamp01(props.progress * 1.25));

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Mekânsal Dönüşüm • Derinkuyu / Kaymaklı"
      title="Kapadokya Yer Altı Şehirleri"
      rightTag="Katmanlı Kesit"
      caption="Doğal tüf kayaçlar oyularak konut, barınak ve depolardan oluşan çok katlı şehirlere dönüştürülmüştür."
      thumbnail={props.thumbnail}
      ariaLabel="Derinkuyu yer altı şehri fotoğrafı ve çok katlı mekân kesiti"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0">
          <GeoPhotoCard
            src={assetPath('03-kapadokya-yeralti-sehri.jpg')}
            alt="Derinkuyu yer altı şehri oyulmuş kayaç mekânları"
            title="Derinkuyu Yer Altı Şehri"
            badge="Gerçek Fotoğraf"
            subtitle="Tüf kayaç içine oyulmuş koridorlar ve yaşam odaları"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.08}
            className="h-full"
          />
        </div>

        {/* Right: Multi-level spatial cutaway + sequential rooms */}
        <div className="col-span-6 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm p-5 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="text-[18px] font-black text-slate-900">
            Kaya İçi Çok Katlı Kullanım Alanları
          </div>

          <CueReveal visible={showKonut}>
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-300 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[16px] font-black text-teal-950">1. Katman: Konutlar &amp; Yaşam Odaları</div>
                <div className="text-[13px] font-semibold text-teal-900">Ailelerin barındığı korunaklı yaşam birimleri</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showBarinak}>
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-amber-700 text-white flex items-center justify-center shrink-0">
                <Warehouse className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[16px] font-black text-amber-950">2. Katman: Hayvan Barınakları</div>
                <div className="text-[13px] font-semibold text-amber-900">Üst katlarda erişimi kolay ahır bölümleri</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showDepo}>
            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-300 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-sky-700 text-white flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[16px] font-black text-sky-950">3. Katman: Ürün Depoları &amp; Havalandırma</div>
                <div className="text-[13px] font-semibold text-sky-900">Sabit serinlikte gıda saklama ve derin hava bacaları</div>
              </div>
            </div>
          </CueReveal>

          {/* Depth bar */}
          <div className="pt-1">
            <div className="flex justify-between text-[12px] font-bold text-slate-600 mb-1">
              <span>Yüzeyden Derine Oyma Derinliği</span>
              <span>~8 Kat (~85 m)</span>
            </div>
            <div className="h-3 rounded-lg bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-lg bg-teal-700"
                style={{ width: `${Math.round(25 + 75 * depthP)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 – RİZE ELEVİT YAYLASI (timeline-map) */
export function Scene08RizeElevitYaylasi(props: PreviewSceneProps) {
  const showYayla = hasReachedCue(props, 'yayla yerleşmeleri', 0.34);
  const showHayvan = hasReachedCue(props, 'hayvancılığı', 0.62);
  const [mx, my] = projectCenteredMap(41.02, 40.86, 40.8, 40.9, 5.2);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Dağlık Alan • Kaçkar Dağları"
      title="Rize Elevit Yaylası"
      rightTag="Yaylacılık & Hayvancılık"
      caption="Yüksek ve engebeli dağlık alanlarda geleneksel yayla yerleşmeleri ve hayvancılık öne çıkar."
      thumbnail={props.thumbnail}
      ariaLabel="Rize Elevit Yaylası harita konumu ve gerçek fotoğrafı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Left: CenteredAtlasMap */}
        <div className="col-span-4 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] shadow-sm bg-[#D3E5F2]">
          <CenteredAtlasMap centerLon={40.8} centerLat={40.9} zoom={5.2}>
            <circle cx={r2(mx)} cy={r2(my)} r="12" fill="none" stroke="#0F766E" strokeWidth="2.5" opacity="0.6" />
            <circle cx={r2(mx)} cy={r2(my)} r="6" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
            <g transform={`translate(${r2(mx)}, ${r2(my - 18)})`}>
              <rect x="-68" y="-14" width="136" height="24" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
              <text x="0" y="3" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">
                Elevit Yaylası (Rize)
              </text>
            </g>
          </CenteredAtlasMap>
        </div>

        {/* Center: Real Photo */}
        <div className="col-span-5 min-h-0">
          <GeoPhotoCard
            src={assetPath('04-rize-elevit-yaylasi.jpg')}
            alt="Rize Çamlıhemşin Elevit Yaylası dağlık topoğrafya ve yayla evleri"
            title="Elevit Yaylası (Kaçkarlar)"
            badge="Gerçek Fotoğraf"
            subtitle="Dik yamaçlar arasındaki vadi tabanında geleneksel yayla evleri"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </div>

        {/* Right: Sequential Notes */}
        <div className="col-span-3 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showYayla}>
            <div className="p-4 rounded-2xl bg-white/95 border border-teal-600/40 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <Mountain className="w-5 h-5 text-teal-700" />
                <span className="text-[16px] font-black text-slate-900">Yayla Yerleşmeleri</span>
              </div>
              <p className="text-[13.5px] font-semibold text-slate-700 leading-snug">
                Eğimli arazide konutlar vadi tabanı ve eteklere uyumlu biçimde kurulur.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showHayvan}>
            <div className="p-4 rounded-2xl bg-emerald-50/95 border border-emerald-500/45 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <Trees className="w-5 h-5 text-emerald-700" />
                <span className="text-[16px] font-black text-emerald-950">Otlak &amp; Hayvancılık</span>
              </div>
              <p className="text-[13.5px] font-semibold text-emerald-900 leading-snug">
                Yüksek yaz otlakları büyükbaş ve küçükbaş hayvancılığı destekler.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 – DENİZLİ PAMUKKALE TRAVERTENLERİ (macro-focus) */
export function Scene09PamukkaleTravertenleri(props: PreviewSceneProps) {
  const showKarstik = hasReachedCue(props, 'karstik süreçlerle', 0.28);
  const showTurizm = hasReachedCue(props, 'turizm ekonomisi', 0.58);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Doğal Birikim Şekli • Denizli"
      title="Denizli Pamukkale Travertenleri"
      rightTag="Turizm Ekonomisi"
      caption="Karstik süreçlerle oluşan beyaz travertenler, bölge için önemli bir turizm kaynağıdır."
      thumbnail={props.thumbnail}
      ariaLabel="Denizli Pamukkale beyaz traverten basamakları ve turizm ekonomisi"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('05-pamukkale-travertenleri.jpg')}
            alt="Pamukkale beyaz traverten basamakları"
            title="Pamukkale Traverten Basamakları"
            badge="Karstik Oluşum"
            subtitle="Kalsiyum karbonat çökelmesiyle katmanlaşan doğal beyaz teraslar"
            accentColor={GEO_COLORS.sky}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.08}
            className="h-full"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showKarstik}>
            <div className="p-5 rounded-2xl bg-sky-50/95 border-2 border-sky-500/45 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Layers className="w-6 h-6 text-sky-700" />
                <span className="text-[18px] font-black text-sky-950">Karstik Çökelme Süreci</span>
              </div>
              <p className="text-[15px] font-semibold text-sky-900 leading-relaxed">
                Yer altından çıkan sıcak suların yüzeyde buharlaşmasıyla beyaz traverten basamakları oluşur.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showTurizm}>
            <div className="p-5 rounded-2xl bg-amber-50/95 border-2 border-amber-500/45 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Sparkles className="w-6 h-6 text-amber-700" />
                <span className="text-[18px] font-black text-amber-950">Turizm Ekonomisine Katkı</span>
              </div>
              <p className="text-[15px] font-semibold text-amber-900 leading-relaxed">
                Eşsiz doğal görünüm, yerli ve yabancı turistleri çekerek konaklama ve hizmet sektörünü canlandırır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 – İSTANBUL BOĞAZI VE 15 TEMMUZ ŞEHİTLER KÖPRÜSÜ (spatial-transformation) */
export function Scene10IstanbulBogaziKopru(props: PreviewSceneProps) {
  const showEngel = hasReachedCue(props, 'doğal bir ulaşım engeli', 0.2);
  const showBaglanti = hasReachedCue(props, 'Asya ile Avrupa arasındaki', 0.52);
  const lineP = cueProgress(props, 'Asya ile Avrupa arasındaki', 0.52, 0.8, 1.0);

  const [bx, by] = projectCenteredMap(29.03, 41.05, 29.05, 41.05, 5.8);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Doğal Engeli Aşma • Mühendislik"
      title="İstanbul Boğazı ve 15 Temmuz Şehitler Köprüsü"
      rightTag="Kıtalar Arası Bağlantı"
      caption="İnsanlar topoğrafyanın oluşturduğu doğal ulaşım engellerini mühendislik yapılarıyla aşabilir."
      thumbnail={props.thumbnail}
      ariaLabel="İstanbul Boğazı haritası ve 15 Temmuz Şehitler Köprüsü hava fotoğrafı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: CenteredAtlasMap with Bosphorus bridge arc */}
        <div className="col-span-5 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] shadow-sm bg-[#D3E5F2]">
          <CenteredAtlasMap centerLon={29.05} centerLat={41.05} zoom={5.8}>
            {showEngel && (
              <g>
                <text x={r2(bx - 56)} y={r2(by + 34)} textAnchor="end" fill="#0F172A" fontSize="15" fontWeight="900">
                  Avrupa
                </text>
                <text x={r2(bx + 56)} y={r2(by + 34)} textAnchor="start" fill="#0F172A" fontSize="15" fontWeight="900">
                  Asya
                </text>
              </g>
            )}
            {showBaglanti && (
              <g>
                <path
                  d={`M ${r2(bx - 42)} ${r2(by)} Q ${r2(bx)} ${r2(by - 28)} ${r2(bx + 42)} ${r2(by)}`}
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="110"
                  strokeDashoffset={r2(110 * (1 - lineP))}
                />
                <circle cx={r2(bx)} cy={r2(by)} r="6" fill="#B45309" stroke="#FFFFFF" strokeWidth="2" />
              </g>
            )}
          </CenteredAtlasMap>
          <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-white/95 border border-slate-200 shadow-sm flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="text-[13px] font-extrabold text-slate-900">
              Boğaz su geçidi → Köprü ile kesintisiz kara ulaşımı
            </span>
          </div>
        </div>

        {/* Right: Real Aerial Photo */}
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('06-istanbul-bogazi-kopru.jpg')}
            alt="İstanbul Boğazı ve 15 Temmuz Şehitler Köprüsü hava fotoğrafı"
            title="15 Temmuz Şehitler Köprüsü"
            badge="Hava Fotoğrafı"
            subtitle="İki kıtayı birbirine bağlayan asma köprü mühendisliği"
            accentColor={GEO_COLORS.amber}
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
