'use client';

import React from 'react';
import { Activity, Brain, Eye, ShieldAlert, Zap } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, DDS_COLORS, DdsPhotoCard, DdsStage, NeuronImpulseSvg, r2 } from './shared';

/** SAHNE 01 — BİR SİLGİ NASIL YAKALANIR? */
export function DdsScene01Opening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fallP = easeOutCubic(cueProgress(props, 'silgi yere düşerken', 0.0, 0.25, 1.5));
  const eyeCue = hasReachedCue(props, 'Gözlerimiz hareketi algılıyor', 0.22);
  const nerveCue = hasReachedCue(props, 'Sinirlerimiz bu bilgiyi iletiyor', 0.42);
  const brainCue = hasReachedCue(props, 'Beynimiz nasıl hareket edeceğimizi belirliyor', 0.62);
  const reflexHint = hasReachedCue(props, 'düşünmemize bile fırsat vermeden', 0.82);

  const eraserY = lerp(85, 225, fallP);
  const signalP = easeOutCubic(cueProgress(props, 'Sinirlerimiz bu bilgiyi iletiyor', 0.42, 0.72, 1.8));
  const handY = lerp(285, 232, easeOutCubic(cueProgress(props, 'Beynimiz nasıl hareket edeceğimizi belirliyor', 0.62, 0.88, 1.2)));

  return (
    <DdsStage
      ariaLabel="Bir silgi nasıl yakalanır açılış sahnesi"
      title="Vücudumuz Nasıl Yönetiliyor?"
      rightTag="Merak Kancası"
      caption={reflexHint ? 'Denetleyici ve Düzenleyici Sistemler' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Sınıf sahnesi - düşen silgi ve göz-beyin-el sinyal yolu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[13px] font-extrabold text-teal-900">
              Sınıf İçi Gözlem
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {brainCue ? 'Beyin → El Kasları' : nerveCue ? 'Sinirsel İletim' : eyeCue ? 'Görsel Algı' : 'Düşen Silgi'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 340" className="w-full h-full">
              {/* Sıra / Masa */}
              <rect x="380" y="295" width="210" height="14" rx="7" fill="#CBD5E1" />

              {/* Düşen Silgi */}
              <g transform={`translate(485, ${r2(eraserY)})`}>
                <rect x="-24" y="-12" width="48" height="24" rx="5" fill="#F43F5E" stroke="#BE123C" strokeWidth="2.5" />
                <rect x="-24" y="-12" width="18" height="24" rx="4" fill="#3B82F6" />
              </g>

              {/* Göz -> Beyin -> El Bağlantı Yolları */}
              <path
                d="M 150 115 Q 240 60 320 95"
                fill="none"
                stroke={eyeCue ? DDS_COLORS.sky : '#CBD5E1'}
                strokeWidth="4"
                strokeDasharray="8 6"
              />
              <path
                d={`M 320 95 Q 370 165 445 ${r2(handY)}`}
                fill="none"
                stroke={brainCue ? DDS_COLORS.teal : '#CBD5E1'}
                strokeWidth="4"
              />

              {/* Göz Düğümü */}
              <circle cx="145" cy="118" r="32" fill={eyeCue ? '#E0F2FE' : '#F1F5F9'} stroke={DDS_COLORS.sky} strokeWidth="3" />
              <text x="145" y="123" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Göz</text>

              {/* Beyin Düğümü */}
              <circle cx="320" cy="92" r="38" fill={brainCue ? '#CCFBF1' : '#F1F5F9'} stroke={DDS_COLORS.teal} strokeWidth="3.5" />
              <text x="320" y="97" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Beyin</text>

              {/* Hareketli Sinyal Noktası */}
              {nerveCue && (
                <circle
                  cx={r2(lerp(145, 445, signalP))}
                  cy={r2(lerp(118, brainCue ? handY : 92, signalP))}
                  r="9"
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              )}

              {/* El Düğümü */}
              <rect
                x="415"
                y={r2(handY - 22)}
                width="100"
                height="44"
                rx="14"
                fill={brainCue ? '#D1FAE5' : '#F1F5F9'}
                stroke={DDS_COLORS.emerald}
                strokeWidth="3"
              />
              <text x="465" y={r2(handY + 5)} textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
                El Kasları
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Adım adım açılan iletişim zinciri */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-500/40 shadow-sm p-4">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              6. Sınıf Fen Bilimleri
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
              Bir silgi yere düşerken onu yakalamaya nasıl karar veriyoruz?
            </div>
          </div>

          <CueReveal visible={eyeCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-2.5 flex items-center gap-3">
              <Eye className="w-5 h-5 text-sky-700 shrink-0" />
              <span className="text-[15px] font-extrabold text-sky-950">Gözlerimiz hareketi algılar</span>
            </div>
          </CueReveal>

          <CueReveal visible={nerveCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-700 shrink-0" />
              <span className="text-[15px] font-extrabold text-amber-950">Sinirlerimiz bilgiyi iletir</span>
            </div>
          </CueReveal>

          <CueReveal visible={brainCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 flex items-center gap-3">
              <Brain className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-[15px] font-extrabold text-emerald-950">Beynimiz el hareketini yönetir</span>
            </div>
          </CueReveal>

          <CueReveal visible={reflexHint}>
            <div className="rounded-xl bg-teal-600 text-white px-4 py-3 shadow-sm">
              <div className="text-[12px] font-bold uppercase tracking-wider text-teal-100">Konu Başlığı</div>
              <div className="text-[19px] font-black">Denetleyici ve Düzenleyici Sistemler</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 02 — SİNİR SİSTEMİ VE NÖRON */
export function DdsScene02Neuron(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const macroCue = hasReachedCue(props, 'nöron adı verilen', 0.22);
  const partsCue = hasReachedCue(props, 'hücre gövdesini ve uzun akson bölümünü', 0.56);
  const endCue = hasReachedCue(props, 'uygun tepkiler oluşturabilir', 0.80);
  const impulseP = easeOutCubic(cueProgress(props, 'bilgilerin iletilmesini sağlar', 0.35, 0.88, 2.5));

  return (
    <DdsStage
      ariaLabel="Sinir sistemi ve nöron yapısı"
      title="Nöron = Sinir Hücresi"
      rightTag="Makro → Mikro"
      caption={endCue ? 'Dendrit → Hücre Gövdesi → Akson → Sinir Ucu' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col gap-3 min-h-0">
          <DdsPhotoCard
            fileName={macroCue ? 'neuron-microscopic.jpg' : 'neuron-structure.jpg'}
            alt={macroCue ? 'Gerçek mikroskobik nöron görüntüsü' : 'Nöron yapısı şeması'}
            label={macroCue ? 'Gerçek Mikroskop Görüntüsü' : 'Sinir Hücresi Yapısı'}
            sublabel="Wikimedia Commons"
            imgHeightClass="h-[260px]"
            className="flex-1"
          />
          <div className="rounded-xl bg-white/95 border border-slate-200 px-4 py-2.5 text-[14px] font-bold text-slate-700 shrink-0">
            Sinir sistemi, milyonlarca özel sinir hücresinden (nöron) oluşur.
          </div>
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-extrabold text-amber-900">
              Elektriksel Uyarı İletimi
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {endCue ? 'Tepki Oluştu' : partsCue ? 'Nöron Bölümleri' : 'Bilgi İletimi'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center p-2">
            <NeuronImpulseSvg
              impulseProgress={impulseP}
              highlightDendrites={partsCue}
              highlightBody={partsCue}
              highlightAxon={partsCue || endCue}
              highlightTerminal={endCue}
            />
          </div>
          <CueReveal visible={partsCue} className="mt-2 shrink-0">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-[13px] font-bold text-amber-950 text-center">
                Dendrit: Uyarıyı Alır
              </div>
              <div className="rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5 text-[13px] font-bold text-sky-950 text-center">
                Hücre Gövdesi
              </div>
              <div className="rounded-lg bg-teal-50 border border-teal-200 px-3 py-1.5 text-[13px] font-bold text-teal-950 text-center">
                Akson: İletir
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 03 — SİNİR SİSTEMİ İKİYE AYRILIR */
export function DdsScene03NervousDivisions(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const centralCue = hasReachedCue(props, 'merkezî sinir sistemidir', 0.22);
  const brainSpinalCue = hasReachedCue(props, 'Beyin ve omurilik', 0.38);
  const peripheralCue = hasReachedCue(props, 'çevresel sinir sistemidir', 0.58);
  const commCue = hasReachedCue(props, 'sürekli iletişim sağlanır', 0.80);

  return (
    <DdsStage
      ariaLabel="Merkezi ve çevresel sinir sistemi ayrımı"
      title="Merkezî + Çevresel Sinir Sistemi"
      rightTag="Yapısal Ayrım"
      caption={commCue ? 'Merkez ile organlar arasında kesintisiz iletişim' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 flex flex-col">
          <DdsPhotoCard
            fileName="human-nervous-system.jpg"
            alt="İnsan sinir sistemi anatomik görünümü"
            label="İnsan Sinir Sistemi"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={centralCue}>
            <div className="rounded-2xl bg-white/95 border-2 border-teal-500/60 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">
                  1. Bölüm
                </span>
                <span className="text-[14px] font-bold text-teal-800">Yönetim Merkezi</span>
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-2">Merkezî Sinir Sistemi</div>
              <CueReveal visible={brainSpinalCue} className="mt-2 flex gap-3">
                <span className="px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[15px] font-bold text-teal-900">
                  Beyin
                </span>
                <span className="px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[15px] font-bold text-teal-900">
                  Omurilik
                </span>
              </CueReveal>
            </div>
          </CueReveal>

          <CueReveal visible={peripheralCue}>
            <div className="rounded-2xl bg-white/95 border-2 border-sky-500/60 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[13px] font-black">
                  2. Bölüm
                </span>
                <span className="text-[14px] font-bold text-sky-800">Vücuda Yayılan Ağ</span>
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-2">Çevresel Sinir Sistemi</div>
              <p className="text-[15px] font-medium text-slate-700 mt-1">
                Merkezî sinir sisteminden çıkarak tüm organlara yayılan sinir ağıdır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 04 — BEYİN: YÖNETİM MERKEZİ */
export function DdsScene04Brain(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const senseCue = hasReachedCue(props, 'duyu organlarımızdan gelen bilgileri', 0.24);
  const tempCue = hasReachedCue(props, 'Vücut sıcaklığımızın düzenlenmesine', 0.44);
  const hungerCue = hasReachedCue(props, 'acıkma ve susama', 0.56);
  const volCue = hasReachedCue(props, 'istemli kas hareketlerini yönetir', 0.74);

  return (
    <DdsStage
      ariaLabel="Beynin görevleri"
      title="Beyin: Öğrenme, Hafıza ve Yönetim"
      rightTag="Merkezî Sinir Sistemi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="human-brain.jpg"
            alt="İnsan beyninin anatomik görünümü"
            label="İnsan Beyni"
            sublabel="NIH Public Domain"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border border-teal-200 p-4 shadow-sm">
            <div className="text-[18px] font-black text-slate-900">Öğrenme, Hafıza ve Düşünme Merkezi</div>
            <div className="text-[14px] font-medium text-slate-600 mt-1">
              Çevremizi anlamamız ve bilinçli kararlar vermemiz için sürekli çalışır.
            </div>
          </div>

          <CueReveal visible={senseCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-sky-950">Duyu Organlarından Gelen Bilgiler</span>
              <span className="text-[13px] font-bold text-sky-700">Değerlendirilir</span>
            </div>
          </CueReveal>

          <CueReveal visible={tempCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-amber-950">Vücut Sıcaklığı & Uyku / Uyanıklık</span>
              <span className="text-[13px] font-bold text-amber-800">Düzenlenir</span>
            </div>
          </CueReveal>

          <CueReveal visible={hungerCue}>
            <div className="rounded-xl bg-violet-50 border border-violet-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-violet-950">Acıkma ve Susama Durumları</span>
              <span className="text-[13px] font-bold text-violet-800">Kontrol Edilir</span>
            </div>
          </CueReveal>

          <CueReveal visible={volCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-emerald-950">Konuşma ve Kalem Alma (İstemli Hareket)</span>
              <span className="text-[13px] font-bold text-emerald-800">Yönetilir</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 05 — BEYİNCİK: DENGE VE KOORDİNASYON */
export function DdsScene05Cerebellum(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const muscleCue = hasReachedCue(props, 'kas hareketlerinin uyumlu', 0.30);
  const walkCue = hasReachedCue(props, 'sınıfta yürürken', 0.55);
  const coordCue = hasReachedCue(props, 'hareketlerin koordinasyonunda', 0.78);
  const walkP = easeOutCubic(cueProgress(props, 'sınıfta yürürken', 0.45, 0.95, 2.2));
  const sway = Number((Math.sin(walkP * Math.PI * 3) * 8).toFixed(2));

  return (
    <DdsStage
      ariaLabel="Beyincik denge ve koordinasyon"
      title="Beyincik = Denge ve Koordinasyon"
      rightTag="Beynin Bölümü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="cerebellum.jpg"
            alt="Beyinciğin anatomik görünümü"
            label="Beyincik"
            sublabel="Gray's Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[13px] font-extrabold text-teal-900">
                Denge ve Uyumlu Kas Hareketi
              </span>
              <span className="text-[13px] font-bold text-slate-600">
                {coordCue ? 'Tam Koordinasyon' : walkCue ? 'Dengeli Yürüyüş' : 'Denge Merkezi'}
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
              <svg viewBox="0 0 560 220" className="w-full h-full">
                {/* Denge ekseni */}
                <line x1="60" y1="180" x2="500" y2="180" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                {/* Hareket eden denge terazisi / model */}
                <g transform={`translate(${r2(lerp(130, 420, walkP))}, 110)`}>
                  <circle cx="0" cy="-42" r="14" fill={DDS_COLORS.teal} />
                  <line x1="0" y1="-28" x2="0" y2="25" stroke={DDS_COLORS.ink} strokeWidth="5" strokeLinecap="round" />
                  <line x1="-24" y1="-10" x2="24" y2={r2(-10 + sway)} stroke={DDS_COLORS.sky} strokeWidth="4" strokeLinecap="round" />
                  <line x1="0" y1="25" x2={r2(-14 + sway)} y2="66" stroke={DDS_COLORS.ink} strokeWidth="4" strokeLinecap="round" />
                  <line x1="0" y1="25" x2={r2(14 - sway)} y2="66" stroke={DDS_COLORS.ink} strokeWidth="4" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </div>

          <CueReveal visible={muscleCue}>
            <div className="rounded-xl bg-white/95 border border-slate-200 p-3.5 text-[15px] font-bold text-slate-800">
              Yürürken, merdiven çıkarken ve top oynarken kaslarımızın uyumlu çalışmasını sağlar.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 06 — OMURİLİK SOĞANI: HAYATİ FAALİYETLER */
export function DdsScene06Brainstem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const respCue = hasReachedCue(props, 'Solunum sisteminin', 0.20);
  const circCue = hasReachedCue(props, 'Dolaşım sisteminin', 0.36);
  const digCue = hasReachedCue(props, 'Sindirim ve boşaltım', 0.52);
  const reflexActCue = hasReachedCue(props, 'yutma, çiğneme, öksürme', 0.68);
  const pulseScale = Number((1 + Math.sin(props.sceneTime * 5) * 0.08).toFixed(2));

  return (
    <DdsStage
      ariaLabel="Omurilik soğanının hayati görevleri"
      title="Omurilik Soğanı: Hayati Kontrol"
      rightTag="Beynin Bölümü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="brainstem.jpg"
            alt="Omurilik soğanı ve beyin sapı anatomisi"
            label="Omurilik Soğanı"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <CueReveal visible={respCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-sky-700" />
                <span className="text-[16px] font-extrabold text-sky-950">Solunum Sistemi</span>
              </div>
              <span className="text-[14px] font-bold text-sky-800">Nefes Alıp Verme</span>
            </div>
          </CueReveal>

          <CueReveal visible={circCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block w-4 h-4 rounded-full bg-rose-500"
                  style={{ transform: `scale(${r2(pulseScale)})` }}
                />
                <span className="text-[16px] font-extrabold text-rose-950">Dolaşım Sistemi</span>
              </div>
              <span className="text-[14px] font-bold text-rose-800">Kalp ve Kan Dolaşımı</span>
            </div>
          </CueReveal>

          <CueReveal visible={digCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between">
              <span className="text-[16px] font-extrabold text-emerald-950">Sindirim ve Boşaltım Sistemleri</span>
              <span className="text-[14px] font-bold text-emerald-800">Düzenlenir</span>
            </div>
          </CueReveal>

          <CueReveal visible={reflexActCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
              <div className="text-[13px] font-extrabold text-amber-900 uppercase">Hayati Olaylar</div>
              <div className="text-[16px] font-bold text-slate-900 mt-0.5">
                Yutma · Çiğneme · Öksürme · Hapşırma · Kusma
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 07 — OMURİLİK: REFLEKSLERİN MERKEZİ */
export function DdsScene07SpinalCord(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const reflexCue = hasReachedCue(props, 'refleks davranışlarını yönetir', 0.25);
  const hotCue = hasReachedCue(props, 'sıcak bir yüzeye dokunduğumuzda', 0.45);
  const pullCue = hasReachedCue(props, 'elimizi hızla geri çekebiliriz', 0.65);
  const sigP = easeOutCubic(cueProgress(props, 'sıcak bir yüzeye dokunduğumuzda', 0.45, 0.85, 1.8));

  return (
    <DdsStage
      ariaLabel="Omurilik ve refleks tepkisi"
      title="Omurilik = Refleks Merkezi"
      rightTag="Merkezî Sinir Sistemi"
      caption={pullCue ? 'Tehlikelere karşı hızlı tepki: Omurilik refleksi' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="spinal-cord.jpg"
            alt="Omurilik anatomik kesiti"
            label="Omurilik"
            sublabel="Gray's Anatomy"
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[13px] font-extrabold text-rose-900">
              Sıcak Yüzey Refleksi
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {pullCue ? 'El Geri Çekildi' : hotCue ? 'Uyarı İletiliyor' : reflexCue ? 'Omurilik Hazır' : 'Bağlantı'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center">
            <svg viewBox="0 0 560 260" className="w-full h-full">
              {/* Sıcak yüzey */}
              <rect x="40" y="175" width="120" height="32" rx="8" fill="#EF4444" />
              <text x="100" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
                Sıcak Yüzey
              </text>

              {/* El */}
              <g transform={`translate(0, ${r2(pullCue ? -42 : hotCue ? 10 : 0)})`}>
                <rect x="65" y="110" width="70" height="36" rx="12" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
                <text x="100" y="133" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">El</text>
              </g>

              {/* Duyu ve Motor Sinir Yolu */}
              <path d="M 135 120 Q 280 55 445 120" fill="none" stroke={hotCue ? DDS_COLORS.amber : '#CBD5E1'} strokeWidth="4" />
              <path d="M 445 145 Q 280 215 135 145" fill="none" stroke={pullCue ? DDS_COLORS.teal : '#CBD5E1'} strokeWidth="4" />

              {/* Omurilik Düğümü */}
              <circle cx="465" cy="132" r="46" fill={reflexCue ? '#CCFBF1' : '#F1F5F9'} stroke={DDS_COLORS.teal} strokeWidth="3.5" />
              <text x="465" y="137" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Omurilik</text>

              {/* Sinyal Topu */}
              {hotCue && (
                <circle
                  cx={r2(sigP < 0.5 ? lerp(135, 445, sigP * 2) : lerp(445, 135, (sigP - 0.5) * 2))}
                  cy={r2(sigP < 0.5 ? 88 : 178)}
                  r="8"
                  fill={sigP < 0.5 ? '#F59E0B' : '#0D9488'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              )}
            </svg>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[14px] font-bold text-slate-700 shrink-0">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Beyin ile vücut arasında iletişim kurar ve refleksleri yönetir.</span>
          </div>
        </div>
      </div>
    </DdsStage>
  );
}
