'use client';

import React from 'react';
import {
  BarChart3,
  Image as ImageIcon,
  Layers,
  Palette,
  Sparkles,
  Table2,
  Type,
  Video,
  Volume2,
} from 'lucide-react';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  asset,
  CueReveal,
  PresentationAppMockup,
  PresentationStage,
  r2,
  SP_COLORS,
  useSceneSfx,
} from './shared';

export const SlideElementsScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const textboxReached = hasReachedCue(props, 'metin kutusunu kullanırız', 0.14);
  const titleReached = hasReachedCue(props, 'Güneş Sistemi başlığını', 0.34);
  const photoReached = hasReachedCue(props, 'gezegen fotoğrafı veya çizimi', 0.56);
  const extrasP = cueProgress(props, 'grafik, tablo, ses ve video', 0.74, 0.96, 1.8);
  const extrasReached = hasReachedCue(props, 'grafik, tablo, ses ve video', 0.74);

  useSceneSfx(titleReached, isPlaying, 'tick', 0.18);
  useSceneSfx(photoReached, isPlaying, 'pop', 0.18);

  const pointerPos = !textboxReached
    ? { x: 250, y: 88 }
    : !photoReached
      ? { x: 350, y: 88 }
      : { x: 560, y: 240 };

  return (
    <PresentationStage
      ariaLabel="Slayta İçerik Eklemek"
      title="Slayta İçerik Eklemek"
      tag="Temel Ögeler"
      caption="Metin Kutusu • Görsel • Grafik • Tablo • Ses • Video"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[126px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-9 min-h-0">
          <PresentationAppMockup
            activeTab="Ekle"
            showRibbonTools
            highlightRegion={textboxReached && !photoReached ? 'ribbon' : 'workspace'}
            pointerPos={pointerPos}
            pointerClicking={textboxReached && !titleReached}
            showNotes={false}
            slideContent={
              <div className="w-full h-full p-6 flex flex-col justify-between bg-white">
                {/* Textbox area */}
                <div
                  className="rounded-xl p-3 border-2 transition-all"
                  style={{
                    borderColor: textboxReached ? SP_COLORS.accent : '#CBD5E1',
                    borderStyle: textboxReached ? 'solid' : 'dashed',
                    backgroundColor: titleReached ? '#F0F9FF' : '#F8FAFC',
                  }}
                >
                  <div className="text-[12px] font-extrabold uppercase text-sky-700 mb-0.5">
                    Metin Kutusu
                  </div>
                  <div className="text-[28px] font-black text-slate-900">
                    {titleReached ? 'Güneş Sistemi' : 'Başlık eklemek için tıkla...'}
                  </div>
                </div>

                {/* Image area */}
                <div className="flex-1 min-h-0 mt-3 rounded-xl border border-slate-200 bg-slate-950 overflow-hidden flex items-center justify-center">
                  {photoReached ? (
                    <img
                      src={asset('solar-system.jpg')}
                      alt="Güneş Sistemi gezegenleri"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-slate-400 text-[16px] font-bold">
                      <ImageIcon className="w-6 h-6" />
                      <span>Görsel Alanı</span>
                    </div>
                  )}
                </div>
              </div>
            }
          />
        </div>

        {/* Right: Media Elements Reveal */}
        <div className="col-span-3 flex flex-col justify-center gap-2.5">
          {[
            { label: 'Metin Kutusu', icon: Type, show: textboxReached },
            { label: 'Fotoğraf', icon: ImageIcon, show: photoReached },
            { label: 'Grafik', icon: BarChart3, show: extrasReached && extrasP >= 0.0 },
            { label: 'Tablo', icon: Table2, show: extrasReached && extrasP >= 0.25 },
            { label: 'Ses', icon: Volume2, show: extrasReached && extrasP >= 0.5 },
            { label: 'Video', icon: Video, show: extrasReached && extrasP >= 0.75 },
          ].map((el) => {
            const Icon = el.icon;
            return (
              <CueReveal key={el.label} visible={el.show}>
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 flex items-center gap-2.5 shadow-sm">
                  <Icon className="w-5 h-5 text-sky-700 shrink-0" />
                  <span className="text-[16px] font-bold text-slate-900">{el.label}</span>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </PresentationStage>
  );
};

export const PresentationThemeScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const openThemes = hasReachedCue(props, 'tema bu sorunu çözmemize', 0.28);
  const selectTheme = hasReachedCue(props, 'hazır tasarım paketidir', 0.54);
  const applied = hasReachedCue(props, 'tüm slaytlara uyumlu hâle gelir', 0.74);

  useSceneSfx(applied, isPlaying, 'victory', 0.2);

  const slides = [
    {
      num: 'Slayt 1',
      title: 'Güneş Sistemi',
      rawBg: '#FEF3C7',
      rawBorder: '#F59E0B',
      rawColor: '#92400E',
    },
    {
      num: 'Slayt 2',
      title: 'Gezegenler',
      rawBg: '#FCE7F3',
      rawBorder: '#EC4899',
      rawColor: '#9D174D',
    },
    {
      num: 'Slayt 3',
      title: 'Dünya',
      rawBg: '#DCFCE7',
      rawBorder: '#22C55E',
      rawColor: '#166534',
    },
  ];

  return (
    <PresentationStage
      ariaLabel="Bütün Slaytlarda Ortak Görünüm"
      title="Bütün Slaytlarda Ortak Görünüm"
      tag="Tema"
      caption="Tema = Ortak Tasarım"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        {/* Top: Theme Selector Strip */}
        <div
          className="rounded-2xl bg-white border border-slate-300 px-5 py-3 flex items-center justify-between shadow-sm transition-opacity duration-300"
          style={{ opacity: openThemes ? 1 : 0.35 }}
        >
          <div className="flex items-center gap-2.5">
            <Palette className="w-5 h-5 text-sky-700" />
            <span className="text-[17px] font-black text-slate-900">Tasarım Temaları</span>
          </div>
          <div className="flex items-center gap-3">
            {[
              { name: 'Okyanus Mavisi', color: '#0284C7', active: selectTheme || applied },
              { name: 'Orman Yeşili', color: '#059669', active: false },
              { name: 'Güneş Kehribarı', color: '#D97706', active: false },
            ].map((t) => (
              <div
                key={t.name}
                className="px-3.5 py-1.5 rounded-xl border-2 flex items-center gap-2 font-bold text-[14px]"
                style={{
                  borderColor: t.active ? t.color : '#E2E8F0',
                  backgroundColor: t.active ? '#E0F2FE' : '#F8FAFC',
                  color: '#0F172A',
                }}
              >
                <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: t.color }} />
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: 3 Slides Synchronizing */}
        <div className="flex-1 min-h-0 grid grid-cols-3 gap-5 items-stretch">
          {slides.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border-2 p-6 flex flex-col justify-between shadow-sm transition-all duration-500"
              style={{
                backgroundColor: applied ? '#F0F9FF' : s.rawBg,
                borderColor: applied ? SP_COLORS.accent : s.rawBorder,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[13px] font-extrabold uppercase"
                  style={{ color: applied ? SP_COLORS.accentDark : s.rawColor }}
                >
                  {s.num}
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full text-[12px] font-bold"
                  style={{
                    backgroundColor: applied ? '#BAE6FD' : '#FFFFFF',
                    color: applied ? '#0C4A6E' : s.rawColor,
                  }}
                >
                  {applied ? 'Ortak Tema' : 'Farklı Stil'}
                </span>
              </div>
              <div>
                <div
                  className="text-[24px] font-black"
                  style={{ color: applied ? '#0F172A' : s.rawColor }}
                >
                  {s.title}
                </div>
                <div
                  className="mt-2 h-2 w-16 rounded-full"
                  style={{ backgroundColor: applied ? SP_COLORS.accent : s.rawBorder }}
                />
              </div>
              <div className="text-[14px] font-semibold text-slate-700">
                {applied ? 'Uyumlu renk ve başlık' : 'Karışık yazı ve renk'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PresentationStage>
  );
};

export const SlideTransitionScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const moveP = cueProgress(props, 'ikinci slayt ekrana gelebilir', 0.38, 0.72, 1.4);
  const badgeReached = hasReachedCue(props, 'geçiş denir', 0.25);

  useSceneSfx(badgeReached, isPlaying, 'whoosh', 0.18);

  const slide1X = lerp(0, -100, moveP);
  const slide2X = lerp(100, 0, moveP);

  return (
    <PresentationStage
      ariaLabel="Slaytlar Arasındaki Değişim"
      title="Slaytlar Arasındaki Değişim"
      tag="Geçiş Efekti"
      caption="Geçiş = Slaytlar Arası Efekt"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-4">
        <div className="relative w-full max-w-[820px] h-[340px] rounded-2xl border-2 border-slate-300 bg-slate-100 shadow-lg overflow-hidden">
          {/* Slide 1 */}
          <div
            className="absolute inset-0 bg-white p-8 flex flex-col justify-between"
            style={{
              transform: `translateX(${r2(slide1X)}%)`,
              opacity: r2(1 - moveP * 0.4),
            }}
          >
            <div className="text-[14px] font-extrabold uppercase text-sky-700">Slayt 1</div>
            <div>
              <div className="text-[36px] font-black text-slate-900">Güneş Sistemi</div>
              <div className="text-[18px] font-semibold text-slate-600 mt-1">
                Sekiz gezegen ve Güneş
              </div>
            </div>
            <div className="h-2 w-24 rounded-full bg-sky-500" />
          </div>

          {/* Slide 2 */}
          <div
            className="absolute inset-0 bg-sky-50 p-8 flex items-center justify-between gap-6"
            style={{
              transform: `translateX(${r2(slide2X)}%)`,
              opacity: r2(moveP > 0.02 ? 1 : 0),
            }}
          >
            <div>
              <div className="text-[14px] font-extrabold uppercase text-emerald-700">Slayt 2</div>
              <div className="text-[34px] font-black text-slate-900 mt-1">Dünya Gezegeni</div>
              <div className="text-[17px] font-semibold text-slate-700 mt-2">
                Yaşam barındıran tek gezegen
              </div>
            </div>
            <div className="w-[220px] h-[220px] shrink-0 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200">
              <img
                src={asset('earth-apollo17.jpg')}
                alt="Dünya"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        <CueReveal visible={badgeReached}>
          <div className="px-5 py-2 rounded-full bg-sky-100 border border-sky-300 text-sky-900 text-[16px] font-extrabold flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span>Geçiş: Bir slayttan diğerine geçiş efekti</span>
          </div>
        </CueReveal>
      </div>
    </PresentationStage>
  );
};

export const ObjectAnimationScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const focusReached = hasReachedCue(props, 'slaydın içindeki bir nesneye', 0.12);
  const enterP = cueProgress(props, 'hareket ederek geldiğini', 0.28, 0.46, 0.9);
  const animReached = hasReachedCue(props, 'animasyon denir', 0.44);
  const objectsReached = hasReachedCue(props, 'yazı, görsel veya şekil', 0.64);
  const warnReached = hasReachedCue(props, 'dikkatini dağıtabilir', 0.82);

  useSceneSfx(animReached, isPlaying, 'pop', 0.18);

  return (
    <PresentationStage
      ariaLabel="Slayt İçindeki Hareket"
      title="Slayt İçindeki Hareket"
      tag="Animasyon"
      caption="Animasyon = Nesne Hareketi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white border-2 border-slate-300 shadow-md p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-extrabold uppercase text-sky-700">
              Slayt İçi Nesneler
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-[13px] font-extrabold">
              {warnReached ? 'Sade ve Ölçülü' : animReached ? 'Nesne Animasyonu' : 'Slayt İçi'}
            </span>
          </div>

          <div className="grid grid-cols-12 gap-5 items-center my-auto">
            <div className="col-span-6 space-y-3">
              {/* Object 1: Title */}
              <div
                className="px-4 py-2.5 rounded-xl bg-sky-50 border-2 border-sky-400"
                style={{
                  transform: `translateY(${r2(lerp(18, 0, enterP))}px)`,
                }}
              >
                <div className="text-[12px] font-extrabold text-sky-700">1. Yazı Nesnesi</div>
                <div className="text-[24px] font-black text-slate-900">Dünya Gezegeni</div>
              </div>

              {/* Object 2: Shape */}
              <CueReveal visible={objectsReached}>
                <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border-2 border-emerald-400 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500 shrink-0" />
                  <div className="text-[16px] font-bold text-slate-900">2. Şekil ve Bilgi</div>
                </div>
              </CueReveal>
            </div>

            {/* Object 3: Photo */}
            <div
              className="col-span-6 h-[220px] shrink-0 rounded-2xl overflow-hidden bg-slate-950 border-2 transition-all duration-300"
              style={{
                borderColor: focusReached ? SP_COLORS.indigo : '#CBD5E1',
                transform: `translateX(${r2(lerp(36, 0, enterP))}px)`,
              }}
            >
              <img
                src={asset('earth-apollo17.jpg')}
                alt="Dünya"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right: Rule Summary */}
        <div className="col-span-4 flex flex-col justify-center gap-3.5">
          <CueReveal visible={animReached}>
            <div className="rounded-2xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-indigo-800 font-black text-[17px]">
                <Sparkles className="w-5 h-5" />
                <span>Nesneye Uygulanır</span>
              </div>
              <p className="text-[15px] font-semibold text-slate-700 mt-1">
                Yazı, görsel veya şekli hareket ettirir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={warnReached}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-amber-900">Ölçülü Kullan!</div>
              <p className="text-[15px] font-semibold text-amber-950 mt-1">
                Çok fazla efekt dikkati dağıtır; sade hareket yeterlidir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const TransitionAnimationComparisonScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const transReached = hasReachedCue(props, 'bir slayttan diğerine', 0.2);
  const transP = cueProgress(props, 'Geçiş', 0.25, 0.48, 1.1);
  const animReached = hasReachedCue(props, 'aynı slaydın içindeki', 0.52);
  const animP = cueProgress(props, 'yazı veya görseli hareket ettirir', 0.62, 0.85, 1.0);
  const diffReached = hasReachedCue(props, 'birbirinden farklı', 0.82);

  useSceneSfx(diffReached, isPlaying, 'victory', 0.18);

  return (
    <PresentationStage
      ariaLabel="Birbirinden Farklı İki Efekt"
      title="Birbirinden Farklı İki Efekt"
      tag="Kritik Fark"
      caption="Geçiş: Slaytlar Arası  •  Animasyon: Slayt İçi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-6 items-stretch">
        {/* Left: Transition */}
        <div className="rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-sky-900">Geçiş</span>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              Slaytlar Arası
            </span>
          </div>

          <div className="relative h-[210px] rounded-xl bg-slate-100 border border-slate-200 overflow-hidden my-3">
            <div
              className="absolute inset-0 bg-white p-5 flex flex-col justify-center"
              style={{ transform: `translateX(${r2(lerp(0, -100, transP))}%)` }}
            >
              <div className="text-[13px] font-bold text-slate-500">Slayt 1</div>
              <div className="text-[22px] font-black text-slate-900">Güneş Sistemi</div>
            </div>
            <div
              className="absolute inset-0 bg-sky-50 p-5 flex flex-col justify-center"
              style={{ transform: `translateX(${r2(lerp(100, 0, transP))}%)` }}
            >
              <div className="text-[13px] font-bold text-sky-700">Slayt 2</div>
              <div className="text-[22px] font-black text-slate-900">Gezegenler</div>
            </div>
          </div>

          <div className="text-[16px] font-bold text-slate-700">
            {transReached ? 'Bir slayttan diğerine geçerken oluşur.' : 'Slayttan slayta değişim'}
          </div>
        </div>

        {/* Right: Animation */}
        <div
          className="rounded-2xl bg-white border-2 border-indigo-400 shadow-sm p-5 flex flex-col justify-between overflow-hidden transition-opacity duration-300"
          style={{ opacity: animReached ? 1 : 0.35 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-indigo-900">Animasyon</span>
            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-[13px] font-extrabold">
              Slayt İçi
            </span>
          </div>

          <div className="h-[210px] rounded-xl bg-indigo-50/60 border border-indigo-200 p-5 flex items-center justify-between gap-4 my-3 overflow-hidden">
            <div
              className="px-4 py-2.5 rounded-xl bg-white border border-indigo-300 shadow-sm"
              style={{ transform: `translateY(${r2(lerp(18, 0, animP))}px)` }}
            >
              <div className="text-[18px] font-black text-slate-900">Dünya</div>
            </div>
            <div
              className="w-[140px] h-[140px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-indigo-200"
              style={{ transform: `translateX(${r2(lerp(24, 0, animP))}px)` }}
            >
              <img
                src={asset('earth-apollo17.jpg')}
                alt="Dünya"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="text-[16px] font-bold text-slate-700">
            Aynı slayt içindeki yazı veya görseli hareket ettirir.
          </div>
        </div>
      </div>
    </PresentationStage>
  );
};
