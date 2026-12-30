'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Gauge,
  Globe,
  Image as ImageIcon,
  Lock,
  MessageSquarePlus,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { AnimatedFlowLine, createAudioCueClock } from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ATS_COLORS,
  BilisimStage,
  CueReveal,
  GeometricNaturePoster,
  r2,
  StudentBadge,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 11 – Popülerlik Yeterli mi?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene11PopularVsFit(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tPop = clock.cueTime('çok popüler olması', 0.14);

  const pPop = props.thumbnail ? 1 : clock.windowProgress(tPop, 1.0);
  const showWarn = props.thumbnail || hasReachedCue(props, 'her iş için doğru seçenek yapmaz', 0.42);
  const showFit = props.thumbnail || hasReachedCue(props, 'ne kadar uygun olduğudur', 0.72);

  useSceneSfx(showFit && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  return (
    <BilisimStage
      ariaLabel="Popüler olan araç ile göreve uygun olan aracın karşılaştırılması"
      title="Popülerlik Yeterli mi?"
      rightTag="Önemli Uyarı"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-7 min-h-0">
        <div className="grid grid-cols-2 gap-8 items-center">
          {/* Popular card */}
          <div
            className="rounded-3xl bg-white border-2 p-7 shadow-md flex flex-col items-center text-center gap-4"
            style={{
              borderColor: showWarn ? ATS_COLORS.rose : ATS_COLORS.amber,
              opacity: showWarn ? 0.65 : 1,
              transform: `scale(${r2(showWarn ? 0.94 : 1 + 0.02 * pPop)})`,
            }}
          >
            <div className="flex items-center gap-1.5 text-amber-500">
              <Star className="w-8 h-8 fill-amber-400" />
              <Star className="w-10 h-10 fill-amber-400" />
              <Star className="w-8 h-8 fill-amber-400" />
            </div>
            <div className="text-[28px] font-black text-slate-900">En Popüler Araç</div>
            <p className="text-[20px] font-semibold text-slate-600">
              Herkes kullanıyor diye her göreve uygun olmayabilir.
            </p>
            {showWarn && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 border border-rose-300 text-[18px] font-extrabold text-rose-900">
                <XCircle className="w-5 h-5" />
                <span>Tek başına yeterli değil</span>
              </div>
            )}
          </div>

          {/* Fit card */}
          <div
            className="rounded-3xl bg-white border-4 p-7 shadow-lg flex flex-col items-center text-center gap-4"
            style={{
              borderColor: showFit ? ATS_COLORS.emerald : ATS_COLORS.blue,
              transform: `scale(${r2(showFit ? 1.03 : 0.98)})`,
            }}
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Target className="w-9 h-9" />
            </div>
            <div className="text-[28px] font-black text-slate-900">Göreve Uygun Araç</div>
            <p className="text-[20px] font-semibold text-slate-600">
              İhtiyacımızı en doğru ve güvenli biçimde karşılar.
            </p>
            {showFit && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 border border-emerald-300 text-[18px] font-extrabold text-emerald-900">
                <CheckCircle2 className="w-5 h-5" />
                <span>Doğru seçim ✓</span>
              </div>
            )}
          </div>
        </div>

        <CueReveal visible={showWarn} className="flex justify-center">
          <div className="px-7 py-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-[24px] font-black text-amber-950">
            Popüler olmak ≠ Uygun olmak
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 12 – Doğru Araç İçin Altı Ölçüt
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene12SixCriteria(props: PreviewSceneProps) {
  const c1 = props.thumbnail || hasReachedCue(props, 'Kullanımının kolay', 0.16);
  const c2 = props.thumbnail || hasReachedCue(props, 'ne kadar hızlı', 0.28);
  const c3 = props.thumbnail || hasReachedCue(props, 'bilgilerin doğruluğunu', 0.40);
  const c4 = props.thumbnail || hasReachedCue(props, 'ihtiyaç duyduğumuz dilleri', 0.56);
  const c5 = props.thumbnail || hasReachedCue(props, 'yaş sınırına', 0.68);
  const c6 = props.thumbnail || hasReachedCue(props, 'verilerimizi nasıl sakladığına', 0.78);
  const done = props.thumbnail || hasReachedCue(props, 'güvenli bir seçim', 0.88);

  useSceneSfx(done && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  const leftItems = [
    { label: 'Kullanım kolaylığı', sub: 'Anlaşılır arayüz', Icon: MousePointerClick, on: c1, bg: ATS_COLORS.blueSoft, color: ATS_COLORS.blueDark },
    { label: 'Hız', sub: 'Zamanında sonuç', Icon: Gauge, on: c2, bg: ATS_COLORS.tealSoft, color: ATS_COLORS.tealDark },
    { label: 'Doğruluk', sub: 'Bilgiyi kontrol et', Icon: ShieldCheck, on: c3, bg: ATS_COLORS.emeraldSoft, color: ATS_COLORS.emeraldDark },
  ];

  const rightItems = [
    { label: 'Dil desteği', sub: 'Türkçe vb. diller', Icon: Globe, on: c4, bg: ATS_COLORS.indigoSoft, color: ATS_COLORS.indigo },
    { label: 'Yaş sınırı', sub: 'Uygun kullanım', Icon: UserCheck, on: c5, bg: ATS_COLORS.amberSoft, color: ATS_COLORS.amberDark },
    { label: 'Veri saklama koşulları', sub: 'Gizlilik ve güvenlik', Icon: Lock, on: c6, bg: ATS_COLORS.violetSoft, color: ATS_COLORS.violetDark },
  ];

  const countOn = [...leftItems, ...rightItems].filter((x) => x.on).length;

  return (
    <BilisimStage
      ariaLabel="Yapay zekâ aracı seçerken bakılacak altı ölçüt"
      title="Doğru Araç İçin Altı Ölçüt"
      rightTag={`${countOn} / 6 Ölçüt`}
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={props.progress * 0.3}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-center min-h-0">
        {/* Left 3 criteria */}
        <div className="col-span-4 flex flex-col gap-4">
          {leftItems.map((item) => {
            const Icon = item.Icon;
            return (
              <CueReveal key={item.label} visible={item.on} offsetY={10}>
                <div className="rounded-2xl bg-white border-2 p-4 shadow-sm flex items-center gap-3.5" style={{ borderColor: item.color }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: item.bg, color: item.color }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[20px] font-extrabold text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[17px] font-semibold text-slate-600">{item.sub}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>

        {/* Center AI tool card (always crisp at t=0) */}
        <div className="col-span-4 rounded-3xl bg-white border-4 shadow-lg p-6 flex flex-col items-center text-center gap-4" style={{ borderColor: done ? ATS_COLORS.emerald : ATS_COLORS.blue }}>
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              backgroundColor: done ? ATS_COLORS.emeraldSoft : ATS_COLORS.blueSoft,
              color: done ? ATS_COLORS.emeraldDark : ATS_COLORS.blueDark,
            }}
          >
            {done ? <CheckCircle2 className="w-11 h-11" /> : <Sparkles className="w-11 h-11" />}
          </div>
          <div className="text-[25px] font-black text-slate-900">
            {done ? 'Güvenli ve Uygun Seçim!' : 'Araç Değerlendirme'}
          </div>
          <div className="w-full h-3 rounded-full bg-sky-100 border border-sky-200 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.round((countOn / 6) * 100)}%`,
                backgroundColor: done ? ATS_COLORS.emerald : ATS_COLORS.blue,
              }}
            />
          </div>
          <div className="text-[19px] font-bold text-slate-700">
            {countOn} / 6 ölçüt kontrol edildi
          </div>
        </div>

        {/* Right 3 criteria */}
        <div className="col-span-4 flex flex-col gap-4">
          {rightItems.map((item) => {
            const Icon = item.Icon;
            return (
              <CueReveal key={item.label} visible={item.on} offsetY={10}>
                <div className="rounded-2xl bg-white border-2 p-4 shadow-sm flex items-center gap-3.5" style={{ borderColor: item.color }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: item.bg, color: item.color }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[20px] font-extrabold text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[17px] font-semibold text-slate-600">{item.sub}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 13 – Çevre Kirliliği Projesini Hazırlayalım
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene13EcoProject(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tImg = clock.cueTime('özgün bir doğa manzarası', 0.56);

  const showText = props.thumbnail || hasReachedCue(props, 'düzenli paragraflar hâline getirmek', 0.22);
  const showTextApply = props.thumbnail || hasReachedCue(props, 'metin üretici seçer', 0.40);
  const showImg = props.thumbnail || hasReachedCue(props, 'özgün bir doğa manzarası', 0.56);
  const showImgApply = props.thumbnail || hasReachedCue(props, 'görsel üretici kullanır', 0.72);
  const showDone = props.thumbnail || hasReachedCue(props, 'iki farklı ihtiyacını', 0.84);
  const pPoster = props.thumbnail ? 1 : clock.windowProgress(tImg, 1.8);

  useSceneSfx(showTextApply && !props.thumbnail, props.isPlaying, 'soft-pop', 0.13, 1.0);
  useSceneSfx(showImgApply && !props.thumbnail, props.isPlaying, 'soft-pop', 0.13, 1.1);
  useSceneSfx(showDone && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  return (
    <BilisimStage
      ariaLabel="Çevre kirliliği okul panosu için metin üretici ve görsel üreticinin birlikte kullanımı"
      title="Çevre Kirliliği Projesini Hazırlayalım"
      rightTag="Örnek Çözüm"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        {/* Top tool badges */}
        <div className="grid grid-cols-12 gap-5 items-center shrink-0">
          <div className="col-span-5">
            <CueReveal visible={showText}>
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 px-4 py-2.5 flex items-center gap-3">
                <FileText className="w-7 h-7 text-teal-700 shrink-0" />
                <span className="text-[19px] font-extrabold text-teal-950">Bilgilendirici yazı → Metin üretici</span>
              </div>
            </CueReveal>
          </div>
          <div className="col-span-2 flex justify-center">
            <StudentBadge label="Pano" tone="blue" size="sm" />
          </div>
          <div className="col-span-5">
            <CueReveal visible={showImg}>
              <div className="rounded-2xl bg-violet-50 border-2 border-violet-300 px-4 py-2.5 flex items-center gap-3">
                <ImageIcon className="w-7 h-7 text-violet-700 shrink-0" />
                <span className="text-[19px] font-extrabold text-violet-950">Doğa görseli → Görsel üretici</span>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* School bulletin board */}
        <div className="flex-1 min-h-0 rounded-3xl bg-white border-4 border-sky-300 shadow-lg p-5 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 overflow-hidden">
          <div className="min-h-0 rounded-2xl border-2 border-dashed border-teal-300 bg-teal-50/40 p-5 flex flex-col justify-center gap-3">
            <div className="text-[20px] font-extrabold text-teal-900">1. Bilgilendirici Yazı</div>
            {showTextApply ? (
              <p className="text-[20px] font-semibold text-slate-900 leading-relaxed">
                Çevre kirliliğini azaltmak için atıkları kaynağında ayrıştırmalı, su ve enerjiyi tasarruflu kullanmalıyız.
              </p>
            ) : (
              <div className="text-[19px] font-semibold text-slate-600">
                Düzenli paragraflar burada yer alacak...
              </div>
            )}
          </div>

          <div className="min-h-0 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/40 p-3 flex flex-col gap-2 overflow-hidden">
            <div className="text-[20px] font-extrabold text-violet-900 px-2 shrink-0">2. Özgün Doğa Görseli</div>
            <div className="flex-1 min-h-0">
              {showImgApply || pPoster > 0.1 ? (
                <GeometricNaturePoster
                  skyP={pPoster}
                  treeP={pPoster}
                  riverP={showImgApply ? 1 : pPoster * 0.8}
                  badgeText={showDone ? 'Temiz Çevre' : undefined}
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-white/80 border border-violet-200 flex items-center justify-center text-[19px] font-semibold text-slate-600">
                  Doğa manzarası burada oluşacak...
                </div>
              )}
            </div>
          </div>
        </div>

        <CueReveal visible={showDone} className="shrink-0 flex justify-center">
          <div className="px-6 py-2.5 rounded-full bg-emerald-100 border-2 border-emerald-400 text-[20px] font-extrabold text-emerald-950 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            <span>İki ihtiyaç, iki uygun araç!</span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 14 – Sen Olsan? ve Sonraki Bölüme Geçiş
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene14ChallengeAndBridge(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tThinkStart = clock.cueTime('hangi gerekçeyle seçerdin', 0.42);
  const tAnsText = clock.cueTime('metin üreticiyi', 0.57);

  const showTasks = props.thumbnail || hasReachedCue(props, 'bir okul panosu', 0.14);
  const showChoices = props.thumbnail || hasReachedCue(props, 'hangi araçları', 0.34);
  const showAnsText = props.thumbnail || hasReachedCue(props, 'metin üreticiyi', 0.57);
  const showAnsImg = props.thumbnail || hasReachedCue(props, 'görsel üreticiyi', 0.63);
  const showBridge = props.thumbnail || hasReachedCue(props, 'nasıl komut vermeliyiz', 0.85);

  const thinkTotal = 2.0;
  const thinkElapsed = Math.max(0, props.sceneTime - tThinkStart);
  const thinkRemaining = Math.max(0, thinkTotal - thinkElapsed);
  const showTimer = !props.thumbnail && props.sceneTime >= tThinkStart && !showBridge;

  useSceneSfx(showAnsText && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);
  useSceneSfx(showBridge && !props.thumbnail, props.isPlaying, 'whoosh', 0.14, 1.0);

  const pFlow = props.thumbnail ? 1 : clock.windowProgress(tAnsText, 0.8);

  return (
    <BilisimStage
      ariaLabel="Sen olsan etkinliği ve bir sonraki bölüm olan komut yazımına geçiş"
      title="Sen Olsan Hangi Araçları Seçerdin?"
      rightTag="Sıra Sende"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* Question header */}
        <div className="flex items-center justify-between gap-4 shrink-0">
          <StudentBadge label="Sen Olsan?" sublabel="Çevre kirliliği okul panosu" tone="blue" />
          {showTimer && (
            <ThinkTimerPill remainingSec={thinkRemaining} totalSec={thinkTotal} done={showAnsText} />
          )}
        </div>

        {/* Two matching rows */}
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showTasks}>
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-5 rounded-2xl bg-white border-2 border-teal-300 px-5 py-4 text-[21px] font-extrabold text-slate-900 shadow-sm">
                Görev 1: Bilgilendirici yazı
              </div>
              <div className="col-span-2 h-8">
                <svg className="w-full h-full" viewBox="0 0 120 32">
                  <AnimatedFlowLine x1={8} y1={16} x2={112} y2={16} progress={showAnsText ? pFlow : 0} color={ATS_COLORS.teal} strokeWidth={4} />
                </svg>
              </div>
              <div
                className="col-span-5 rounded-2xl border-2 px-5 py-4 flex items-center gap-3 shadow-sm"
                style={{
                  backgroundColor: showAnsText ? ATS_COLORS.tealSoft : '#F8FAFC',
                  borderColor: showAnsText ? ATS_COLORS.teal : '#CBD5E1',
                }}
              >
                <FileText className="w-7 h-7 text-teal-700 shrink-0" />
                <span className="text-[21px] font-extrabold text-slate-900">
                  {showAnsText ? 'Metin üretici ✓' : showChoices ? 'Hangi araç?' : '...'}
                </span>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showTasks}>
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-5 rounded-2xl bg-white border-2 border-violet-300 px-5 py-4 text-[21px] font-extrabold text-slate-900 shadow-sm">
                Görev 2: Dikkat çekici resim
              </div>
              <div className="col-span-2 h-8">
                <svg className="w-full h-full" viewBox="0 0 120 32">
                  <AnimatedFlowLine x1={8} y1={16} x2={112} y2={16} progress={showAnsImg ? clamp01(pFlow) : 0} color={ATS_COLORS.violet} strokeWidth={4} />
                </svg>
              </div>
              <div
                className="col-span-5 rounded-2xl border-2 px-5 py-4 flex items-center gap-3 shadow-sm"
                style={{
                  backgroundColor: showAnsImg ? ATS_COLORS.violetSoft : '#F8FAFC',
                  borderColor: showAnsImg ? ATS_COLORS.violet : '#CBD5E1',
                }}
              >
                <ImageIcon className="w-7 h-7 text-violet-700 shrink-0" />
                <span className="text-[21px] font-extrabold text-slate-900">
                  {showAnsImg ? 'Görsel üretici ✓' : showChoices ? 'Hangi araç?' : '...'}
                </span>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Next chapter bridge */}
        <CueReveal visible={showBridge} className="shrink-0">
          <div className="rounded-3xl bg-sky-50 border-2 border-sky-400 shadow-md px-6 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-sky-200 text-sky-900 flex items-center justify-center shrink-0">
                <MessageSquarePlus className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[17px] font-bold text-sky-800">Sonraki Bölüm (3/5)</div>
                <div className="text-[22px] font-black text-slate-900">
                  Sırada: Doğru komut (prompt) yazmak!
                </div>
              </div>
            </div>
            <ArrowRight className="w-8 h-8 text-sky-700 shrink-0" />
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}
