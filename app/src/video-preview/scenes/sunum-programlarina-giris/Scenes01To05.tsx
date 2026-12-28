'use client';

import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Presentation, Sparkles, Users } from 'lucide-react';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  asset,
  CueReveal,
  PresentationStage,
  r2,
  SP_COLORS,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

const DENSE_ESSAY_TEXT =
  'Güneş Sistemi merkezinde Güneş bulunan ve etrafında dolanan sekiz gezegenden oluşan büyük bir gök cismi ailesidir. Merkür Güneş’e en yakın gezegendir. Venüs çok sıcak bir atmosfere sahiptir. Dünya üzerinde yaşam olduğu bilinen tek gezegendir ve su ile oksijen barındırır. Mars kızıl gezegen olarak tanınır. Jüpiter en büyük gezegendir. Satürn halkalarıyla dikkat çeker. Uranüs ve Neptün ise en uzak buz devleridir.';

export const PresentationProblemOpeningScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const fillP = cueProgress(props, 'tek bir slayta yerleştirdin', 0.14, 0.34, 1.4);
  const zoomP = cueProgress(props, 'hepsini okuyabilir mi', 0.34, 0.48, 0.9);
  const questionReached = hasReachedCue(props, 'hepsini okuyabilir mi', 0.34);
  const clearReached = hasReachedCue(props, 'uzun yazıları ekrana doldurmak değildir', 0.62);
  const cleanP = cueProgress(props, 'anlaşılır görsellerle anlatmaktır', 0.76, 0.95, 1.1);
  const cleanReached = hasReachedCue(props, 'anlaşılır görsellerle anlatmaktır', 0.76);
  const thinkingP = cueProgress(props, 'hepsini okuyabilir mi', 0.34, 0.56, 2.5);

  useSceneSfx(cleanReached, isPlaying, 'victory', 0.2);

  const cameraScale = clearReached ? 1 : lerp(1, 1.14, zoomP);

  return (
    <PresentationStage
      ariaLabel="Her Bilgi Slayta Sığmaz"
      title="Her Bilgi Slayta Sığmaz"
      tag="Sunumun Amacı"
      caption={!questionReached || clearReached ? 'Az metin, güçlü görsel' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] flex items-center justify-center">
        <div
          className="w-full max-w-[980px] h-full rounded-2xl bg-white border border-slate-300 shadow-lg overflow-hidden flex flex-col"
          style={{
            transform: `scale(${r2(cameraScale)})`,
            transition: 'transform 400ms ease-out',
          }}
        >
          {/* Mini window top bar */}
          <div className="h-9 px-4 bg-slate-100 border-b border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-[14px] font-bold text-slate-700">
              {clearReached ? 'Düzenli Sunum Slaydı' : 'Okul Projesi – Slayt 1'}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full text-[12px] font-extrabold"
              style={{
                backgroundColor: clearReached ? SP_COLORS.successSoft : SP_COLORS.warningSoft,
                color: clearReached ? SP_COLORS.success : SP_COLORS.warning,
              }}
            >
              {clearReached ? 'Okunabilir & Sade' : 'Çok Yoğun Metin'}
            </span>
          </div>

          {/* Slide Body */}
          {!clearReached ? (
            <div className="flex-1 min-h-0 p-7 flex flex-col justify-center bg-slate-50/70">
              <div className="text-[22px] font-black text-slate-900 mb-3">
                Güneş Sistemi Ödevim
              </div>
              <div
                className="rounded-xl border border-slate-200 bg-white p-5 leading-snug text-slate-800 transition-all"
                style={{
                  fontSize: lerp(18, 12.5, fillP),
                  opacity: 1,
                }}
              >
                <p>{DENSE_ESSAY_TEXT}</p>
                {fillP > 0.35 && (
                  <p className="mt-2 text-slate-700">
                    Bütün bu bilgileri tek bir sayfaya sığdırdığımızda harfler küçülür, satırlar
                    birbirine yaklaşır ve arka sıradaki öğrenciler ekrandaki yazıları okuyamaz.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 min-h-0 p-7 grid grid-cols-12 gap-6 items-center bg-white">
              <div className="col-span-7 flex flex-col gap-4 min-h-0">
                <div className="text-[32px] font-black text-slate-900 leading-tight">
                  Güneş Sistemi
                </div>
                <div className="space-y-2.5">
                  {['8 Gezegen ve Güneş', 'Dünya: Yaşam Kaynağı', 'Kısa ve Net İfadeler'].map(
                    (item, idx) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200"
                        style={{
                          opacity: cleanP > idx * 0.2 ? 1 : 0.4,
                          transform: `translateX(${r2(lerp(14, 0, Math.min(1, cleanP * 1.5)))}px)`,
                          transition: 'all 320ms ease-out',
                        }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-sky-700 shrink-0" />
                        <span className="text-[19px] font-bold text-slate-900">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="col-span-5 h-[260px] shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-950 flex items-center justify-center">
                <img
                  src={asset('earth-apollo17.jpg')}
                  alt="Dünya uzaydan görünüm"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {!thumbnail && questionReached && !clearReached && (
        <ThinkTimerPill y={588} label="Okunabilir mi?" secondsTotal={2.5} progress={thinkingP} />
      )}
    </PresentationStage>
  );
};

export const PresentationDefinitionScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const titleReached = hasReachedCue(props, 'bir konuyu, düşünceyi veya mesajı', 0.08);
  const slidesReached = hasReachedCue(props, 'slaytlar ve görseller bütünüdür', 0.28);
  const planetReached = hasReachedCue(props, 'gezegenlerin resimlerini', 0.54);
  const audienceReached = hasReachedCue(props, 'dinler hem de görerek takip eder', 0.76);

  useSceneSfx(slidesReached, isPlaying, 'pop', 0.18);

  return (
    <PresentationStage
      ariaLabel="Sunumun Anlamı"
      title="Sunumun Anlamı"
      tag="Tanım"
      caption="Sunum = Slaytlar + Görseller + Anlatım"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch grid-rows-[minmax(0,1fr)]">
        {/* Left: 3 Connected Slides */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-300 shadow-sm p-5 flex flex-col justify-center gap-4">
          <div className="grid grid-cols-3 gap-3.5 items-stretch">
            {/* Slide 1 (always visible at t=0) */}
            <div className="rounded-xl border-2 border-sky-500 bg-sky-50/70 p-4 flex flex-col justify-between min-h-[220px]">
              <div className="text-[12px] font-extrabold text-sky-800 uppercase">Slayt 1 • Başlık</div>
              <div>
                <div className="text-[20px] font-black text-slate-900 leading-snug">
                  Güneş Sistemi
                </div>
                <div className="text-[14px] font-semibold text-slate-600 mt-1">
                  {titleReached ? 'Konu ve ana mesaj' : 'Açılış sayfası'}
                </div>
              </div>
              <div className="h-1.5 w-12 rounded-full bg-sky-500" />
            </div>

            {/* Slide 2 */}
            <CueReveal visible={slidesReached} className="min-h-0">
              <div className="h-full rounded-xl border-2 border-indigo-400 bg-indigo-50/60 p-3 flex flex-col justify-between min-h-[220px] overflow-hidden">
                <div className="text-[12px] font-extrabold text-indigo-800 uppercase">
                  Slayt 2 • Görsel
                </div>
                <div className="h-[120px] shrink-0 rounded-lg overflow-hidden bg-slate-950 border border-indigo-200 flex items-center justify-center my-1">
                  {planetReached ? (
                    <img
                      src={asset('solar-system.jpg')}
                      alt="Güneş Sistemi gezegenleri"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Presentation className="w-8 h-8 text-indigo-300" />
                  )}
                </div>
                <div className="text-[13px] font-bold text-slate-800">Gezegen görselleri</div>
              </div>
            </CueReveal>

            {/* Slide 3 */}
            <CueReveal visible={slidesReached} className="min-h-0">
              <div className="h-full rounded-xl border-2 border-emerald-400 bg-emerald-50/60 p-4 flex flex-col justify-between min-h-[220px]">
                <div className="text-[12px] font-extrabold text-emerald-800 uppercase">
                  Slayt 3 • Kısa Bilgi
                </div>
                <div className="space-y-1.5">
                  <div className="text-[15px] font-bold text-slate-900">• 8 Gezegen</div>
                  <div className="text-[15px] font-bold text-slate-900">• Merkezde Güneş</div>
                </div>
                <div className="text-[13px] font-semibold text-emerald-800">Özlü anlatım</div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Right: Audience Connection */}
        <div className="col-span-4 min-h-0 overflow-hidden flex flex-col justify-center">
          <CueReveal visible={audienceReached} className="h-full min-h-0">
            <div className="h-full rounded-2xl bg-white border border-slate-300 shadow-sm p-4 flex flex-col justify-center gap-3 overflow-hidden">
              <div className="flex items-center gap-2 text-sky-800 font-extrabold text-[15px]">
                <Users className="w-5 h-5" />
                <span>Sınıf İçi Anlatım</span>
              </div>
              <div className="h-[220px] shrink-0 rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={asset('student-presentation.jpg')}
                  alt="Sınıfta sunum yapan öğrenciler"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[15px] font-bold text-slate-800">
                Hem dinleyerek hem görerek takip edilir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const SlideDefinitionScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const slideTermReached = hasReachedCue(props, 'slayt denir', 0.22);
  const singleIdeaReached = hasReachedCue(props, 'tek bir ana fikri anlatır', 0.45);
  const planetsReached = hasReachedCue(props, 'gezegenleri', 0.65);
  const earthReached = hasReachedCue(props, "Dünya'nın özelliklerini", 0.82);

  useSceneSfx(slideTermReached, isPlaying, 'whoosh', 0.16);

  return (
    <PresentationStage
      ariaLabel="Sunumun Sayfaları"
      title="Sunumun Sayfaları"
      tag="Slayt Kavramı"
      caption="Slayt = Sunumun Bir Sayfası"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Book Metaphor -> Slide */}
        <div className="col-span-4 rounded-2xl bg-white border border-slate-300 shadow-sm p-6 flex flex-col items-center justify-center gap-4 h-[360px]">
          <div className="w-20 h-20 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-amber-700" />
          </div>
          <div className="text-center">
            <div className="text-[20px] font-black text-slate-900">Kitap Sayfası</div>
            <div className="text-[15px] font-semibold text-slate-600 mt-1">
              Her sayfa yeni bir bölüm taşır
            </div>
          </div>
          <ArrowRight className="w-7 h-7 text-sky-600" />
          <div
            className="px-4 py-2 rounded-xl border text-[17px] font-extrabold"
            style={{
              backgroundColor: slideTermReached ? SP_COLORS.accentSoft : '#F8FAFC',
              borderColor: slideTermReached ? SP_COLORS.accent : '#CBD5E1',
              color: slideTermReached ? SP_COLORS.accentDark : '#475569',
            }}
          >
            Sunum Sayfası = Slayt
          </div>
        </div>

        {/* Right: Two Separate Single-Idea Slides */}
        <div className="col-span-8 flex flex-col gap-4 h-[360px] justify-center">
          <CueReveal visible={singleIdeaReached || planetsReached}>
            <div className="rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-4 flex items-center gap-5 overflow-hidden">
              <div className="w-[180px] h-[120px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                <img
                  src={asset('solar-system.jpg')}
                  alt="Güneş Sistemi Gezegenleri"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold uppercase text-sky-800">
                  Slayt 1 • Tek Ana Fikir
                </div>
                <div className="text-[22px] font-black text-slate-900 mt-0.5">Gezegenler</div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">
                  Güneş etrafında dolanan sekiz gezegen
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={earthReached}>
            <div className="rounded-2xl bg-white border-2 border-emerald-500 shadow-sm p-4 flex items-center gap-5 overflow-hidden">
              <div className="w-[180px] h-[120px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                <img
                  src={asset('earth-apollo17.jpg')}
                  alt="Dünya gezegeni"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold uppercase text-emerald-800">
                  Slayt 2 • Tek Ana Fikir
                </div>
                <div className="text-[22px] font-black text-slate-900 mt-0.5">
                  Dünya’nın Özellikleri
                </div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">
                  Su, atmosfer ve yaşam koşulları
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const WordProcessorVsPresentationScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const wordReached = hasReachedCue(props, 'kompozisyon veya rapor', 0.25);
  const presReached = hasReachedCue(props, 'bilgileri kısaltıp görsellerle destekleyerek', 0.52);
  const visualReached = hasReachedCue(props, 'görsel destekli anlatım', 0.78);

  useSceneSfx(presReached, isPlaying, 'pop', 0.18);

  return (
    <PresentationStage
      ariaLabel="İki Program, İki Farklı Amaç"
      title="İki Program, İki Farklı Amaç"
      tag="Karşılaştırma"
      caption="Kelime İşlemci: Uzun Metin  •  Sunum Programı: Özet ve Görsel"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Word Processor */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col overflow-hidden">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200 shrink-0">
            <FileText className="w-6 h-6 text-blue-700" />
            <div>
              <div className="text-[18px] font-black text-slate-900">Kelime İşlemci</div>
              <div className="text-[13px] font-bold text-slate-500">Kompozisyon ve raporlar</div>
            </div>
          </div>
          <div className="mt-4 text-[14px] leading-relaxed text-slate-700 overflow-hidden">
            {wordReached ? (
              <>
                <p className="font-bold text-slate-900 mb-1.5">Güneş Sistemi Araştırma Raporu</p>
                <p>
                  Güneş Sistemi, merkezdeki yıldız olan Güneş’in kütle çekimi etkisiyle yörüngede
                  kalan gezegenler, uydular ve asteroitlerden oluşur. Detaylı inceleme raporlarında
                  tüm açıklamalar uzun paragraflar hâlinde yazılır.
                </p>
              </>
            ) : (
              <p className="text-slate-600">Uzun yazılı belgeler ve detaylı raporlar burada hazırlanır.</p>
            )}
          </div>
        </div>

        {/* Center Arrow */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-full bg-sky-100 border border-sky-300 flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-sky-700" />
          </div>
          <span className="text-[13px] font-extrabold text-slate-600 text-center">Amaca Göre Seç</span>
        </div>

        {/* Right: Presentation Program (preview opacity-30 until cue) */}
        <div
          className="col-span-5 rounded-2xl bg-white border-2 border-sky-500 shadow-sm p-5 flex flex-col overflow-hidden transition-opacity duration-300"
          style={{ opacity: presReached ? 1 : 0.3 }}
        >
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200 shrink-0">
            <Presentation className="w-6 h-6 text-sky-700" />
            <div>
              <div className="text-[18px] font-black text-slate-900">Sunum Programı</div>
              <div className="text-[13px] font-bold text-sky-700">Özet ve görsel anlatım</div>
            </div>
          </div>
          <div className="mt-4 flex-1 min-h-0 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="text-[16px] font-bold text-slate-900">• Merkezde Güneş</div>
              <div className="text-[16px] font-bold text-slate-900">• 8 Gezegen</div>
            </div>
            <div className="h-[150px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200 flex items-center justify-center">
              {visualReached ? (
                <img
                  src={asset('earth-apollo17.jpg')}
                  alt="Dünya görseli"
                  className="w-full h-full object-contain"
                />
              ) : (
                <Sparkles className="w-8 h-8 text-sky-400" />
              )}
            </div>
          </div>
        </div>
      </div>
    </PresentationStage>
  );
};

export const EffectivePresentationScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const keywordsReached = hasReachedCue(props, 'önemli anahtar kelimeler', 0.22);
  const visualReached = hasReachedCue(props, 'uygun bir görsel', 0.45);
  const contrastReached = hasReachedCue(props, 'arka planla kolayca ayırt edilmesi', 0.65);
  const unityReached = hasReachedCue(props, 'sunuma bütünlük kazandırır', 0.82);

  useSceneSfx(unityReached, isPlaying, 'victory', 0.2);

  return (
    <PresentationStage
      ariaLabel="Az Metin, Doğru Görsel"
      title="Az Metin, Doğru Görsel"
      tag="Etkili Tasarım"
      caption="Sadelik + Okunabilirlik + Tutarlılık"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Live Transforming Slide */}
        <div
          className="col-span-7 rounded-2xl border-2 shadow-md p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300"
          style={{
            backgroundColor: contrastReached ? '#FFFFFF' : '#FEF3C7',
            borderColor: unityReached ? SP_COLORS.success : '#CBD5E1',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[26px] font-black transition-colors"
              style={{ color: contrastReached ? '#0F172A' : '#D97706' }}
            >
              Güneş Sistemi
            </span>
            {unityReached && (
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-extrabold">
                Uyumlu Düzen
              </span>
            )}
          </div>

          <div className="grid grid-cols-12 gap-4 items-center my-auto">
            <div className="col-span-7">
              {!keywordsReached ? (
                <p className="text-[13px] leading-snug text-amber-800">
                  Güneş Sistemi çok büyük bir sistemdir ve içinde pek çok gök cismi bulunur. Tüm bu
                  bilgileri uzun cümlelerle yazarsak okumak zorlaşır ve renkler karışır.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {['Merkez: Güneş', '8 Gezegen', 'Yaşam: Dünya'].map((kw) => (
                    <li
                      key={kw}
                      className="px-3.5 py-2 rounded-lg font-extrabold text-[18px]"
                      style={{
                        backgroundColor: contrastReached ? '#E0F2FE' : '#FDE68A',
                        color: contrastReached ? '#0F172A' : '#92400E',
                      }}
                    >
                      {kw}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="col-span-5 h-[190px] shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-950 flex items-center justify-center">
              {visualReached ? (
                <img
                  src={asset('solar-system.jpg')}
                  alt="Güneş Sistemi görseli"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-[13px] font-bold text-slate-400">Görsel Alanı</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sequential Checklist */}
        <div className="col-span-5 flex flex-col justify-center gap-3">
          <CueReveal visible={keywordsReached}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-sky-700 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Anahtar kelimeler seç</span>
            </div>
          </CueReveal>
          <CueReveal visible={visualReached}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-sky-700 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Uygun görsel ekle</span>
            </div>
          </CueReveal>
          <CueReveal visible={contrastReached}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-sky-700 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Yüksek renk kontrastı</span>
            </div>
          </CueReveal>
          <CueReveal visible={unityReached}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-[17px] font-bold text-emerald-950">Ortak yazı ve renk düzeni</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};
