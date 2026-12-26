'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  clamp01,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedCursor,
  CaptionLine,
  EcoGraphic,
  EditorShell,
  r2,
  Stage1280,
  useV5Sfx,
  V5_COLORS,
  V5Header,
  V5StageBg,
} from './shared';

const ECO_PHOTO_SRC = videoAssetUrl('eco-forest-river.jpg');

/** SCENE 01 — Açılış & Merak Kancası (before-after · live HTML/CSS editor simulation) */
export function Scene01MerakKancasi(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'slaytlarına bakan', fallbackProgress: 0.24 },
    { phrase: 'Peki, sorun nerede', fallbackProgress: 0.45 },
    { phrase: 'Gel, bu boş çalışma', fallbackProgress: 0.65 },
  ]);
  const isInitialClean = stage === 0;
  const isClean = isInitialClean || stage >= 3;
  const cleanT = stage >= 3 ? easeInOutCubic(Math.min(1, stageProgress * 1.45)) : isInitialClean ? 1 : 0;
  const focusIssues = stage === 2;
  const focusT = focusIssues ? easeOutCubic(Math.min(1, stageProgress * 2.2)) : 0;

  // Lower-third title band smoothly slides in & exits within final clean stage
  const showLowerThird = stage >= 3 && stageProgress >= 0.08 && stageProgress <= 0.78;
  const ltT = showLowerThird
    ? easeOutCubic(Math.min(1, (stageProgress - 0.08) / 0.14)) *
      (stageProgress > 0.62 ? clamp01((0.78 - stageProgress) / 0.16) : 1)
    : 0;

  useV5Sfx(focusIssues, props.isPlaying, 'tick', 0.18);
  useV5Sfx(isClean, props.isPlaying, 'whoosh', 0.22);

  // Continuous subtle cinematic camera push-in & focus pan
  const drift = Math.min(1, props.progress);
  const camScale = focusIssues
    ? lerp(1.01, 1.055, focusT)
    : isClean
      ? lerp(1.045, 1.0, cleanT)
      : lerp(0.985, 1.01, drift);
  const camY = focusIssues ? lerp(0, -10, focusT) : 0;

  // Animated cursor sweeping to "Yeni Slayt" button at start of stage 3
  const cursorActive = stage >= 3 && stageProgress < 0.48;
  const cursorMoveT = stage >= 3 ? easeInOutCubic(Math.min(1, stageProgress / 0.22)) : 0;
  const cursorX = lerp(980, 392, cursorMoveT);
  const cursorY = lerp(490, 128, cursorMoveT);
  const cursorClick = stage >= 3 && stageProgress >= 0.2 && stageProgress <= 0.3;

  const wobble = stage === 1 ? Number(Math.sin(props.sceneTime * 3.1).toFixed(2)) : 0;

  return (
    <Stage1280 ariaLabel="Sorunlu slayttan temiz sunum çalışma alanına dönüşüm">
      {/* Main 3D-depth floating desktop presentation application */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: '1400px',
          transform: `translate3d(0, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(4)})`,
        }}
      >
        <div
          className="relative w-[1120px] h-[534px] -mt-12 rounded-2xl bg-white border border-slate-200/90 flex flex-col overflow-hidden"
          style={{
            boxShadow:
              '0 28px 65px -20px rgba(15, 23, 42, 0.18), 0 8px 20px -8px rgba(15, 23, 42, 0.08)',
          }}
        >
          {/* App Top Chrome & Toolbar */}
          <div className="h-[52px] px-5 bg-slate-50/95 border-b border-slate-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400/90" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
              </div>
              <div className="h-4 w-px bg-slate-200 mx-1" />
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-sky-600 text-white text-xs font-black flex items-center justify-center shadow-sm">
                  S
                </span>
                <span className="text-[15px] font-bold text-slate-800 tracking-tight">
                  {isClean ? 'Yeni_Sunum.odp' : 'Karisik_Sunum.odp'}
                </span>
              </div>
            </div>

            {/* Interactive Toolbar Actions */}
            <div className="flex items-center gap-2">
              {[
                { label: 'Yeni Slayt', active: cursorClick || (isClean && stageProgress < 0.45) },
                { label: 'Metin', active: false },
                { label: 'Görsel', active: false },
                { label: 'Tasarım', active: false },
              ].map((btn) => (
                <div
                  key={btn.label}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-bold border transition-colors ${
                    btn.active
                      ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {btn.label}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-[12px] font-extrabold ${
                  isClean
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {isClean ? 'Temiz Tuval' : '3 Tasarım Sorunu'}
              </span>
            </div>
          </div>

          {/* Editor Workspace: Left Thumbnails + Center Slide Canvas + Right Inspector */}
          <div className="flex-1 flex min-h-0 bg-slate-100/80">
            {/* Left Slide Filmstrip */}
            <div className="w-[152px] bg-white/90 border-r border-slate-200 p-3 flex flex-col gap-3 shrink-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Slaytlar
              </div>
              <div className="rounded-lg border-2 border-sky-500 p-1.5 bg-sky-50/40 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-black text-sky-700">01</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                </div>
                <div
                  className="h-[62px] rounded border border-slate-200 overflow-hidden flex flex-col justify-center px-1.5"
                  style={{ background: isClean ? '#FFFFFF' : '#FEF08A' }}
                >
                  <div className={`h-2 w-4/5 rounded-sm mb-1 ${isClean ? 'bg-slate-200' : 'bg-rose-500'}`} />
                  <div className="h-1.5 w-3/5 rounded-sm bg-slate-300" />
                </div>
              </div>
              {[2, 3].map((n) => (
                <div key={n} className="rounded-lg border border-slate-200 p-1.5 bg-slate-50/70 opacity-65">
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">0{n}</span>
                  <div className="h-[54px] rounded bg-white border border-slate-200/80" />
                </div>
              ))}
            </div>

            {/* Center Slide Canvas */}
            <div className="flex-1 relative p-6 flex items-center justify-center overflow-hidden">
              <div
                className="relative w-full h-full rounded-xl overflow-hidden border"
                style={{
                  borderColor: isClean ? '#CBD5E1' : '#F59E0B',
                  boxShadow: '0 16px 36px -14px rgba(15,23,42,0.18)',
                  background: isClean ? '#FFFFFF' : '#FEF08A',
                }}
              >
                {/* BEFORE: Broken cluttered slide */}
                <div
                  className="absolute inset-0 flex flex-col"
                  style={{
                    opacity: 1 - cleanT,
                    transform: `translate3d(${(-cleanT * 40).toFixed(1)}px, 0, 0)`,
                  }}
                >
                  {/* Harsh clashing title bar */}
                  <div className="bg-rose-500 px-5 py-2.5">
                    <p className="text-[#FEF9C3] text-[13px] font-bold tracking-tight truncate">
                      çevre kirliliği hakkında çok uzun ve okunması zor başlık metni örneği
                    </p>
                  </div>

                  <div className="flex-1 p-5 flex gap-5 items-center relative">
                    {/* Tiny unreadable clashing body text */}
                    <div
                      className="flex-1 space-y-2.5 p-2 rounded-lg"
                      style={{
                        transform: `translate3d(${(wobble * 4).toFixed(1)}px, 0, 0)`,
                        outline: focusIssues ? '3px dashed #E11D48' : 'none',
                        background: focusIssues ? 'rgba(255,241,242,0.55)' : 'transparent',
                      }}
                    >
                      <p className="text-[11px] leading-snug font-bold text-orange-600">
                        Dünyayı korumak için geri dönüşüm yapmak çok önemlidir fakat bu metin çok küçük yazıldığı için arka sıradan okunamaz.
                      </p>
                      <p className="text-[11px] leading-snug font-bold text-purple-600">
                        Uyumsuz neon renkler ve rastgele paragraf yığını yüzünden izleyici ana mesajı saniyeler içinde kaçırır.
                      </p>
                      <p className="text-[10px] leading-snug font-bold text-lime-700">
                        Her öge aynı anda sallandığında dikkat dağılır ve bilgi kalıcı olmaz.
                      </p>
                    </div>

                    {/* Visibly stretched/distorted real nature photo */}
                    <div
                      className="w-[230px] shrink-0 flex flex-col items-center p-2 rounded-lg"
                      style={{
                        outline: focusIssues ? '3px dashed #E11D48' : 'none',
                        background: focusIssues ? 'rgba(255,241,242,0.55)' : 'transparent',
                      }}
                    >
                      <div className="w-[210px] h-[118px] rounded-md overflow-hidden border-2 border-rose-400 bg-slate-200">
                        <img
                          src={ECO_PHOTO_SRC}
                          alt="Oransız doğa görseli"
                          className="w-full h-full object-cover"
                          style={{
                            transform: `scaleX(1.48) scaleY(0.76) rotate(${(wobble * 1.8).toFixed(1)}deg)`,
                          }}
                        />
                      </div>
                      <span className="mt-1.5 text-[12px] font-extrabold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full">
                        Oransız · Kaynak yok
                      </span>
                    </div>

                    {/* Floating Focus Callout Pill in Stage 1 */}
                    {focusIssues && (
                      <div
                        className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-[19px] font-black tracking-tight shadow-xl flex items-center gap-2.5"
                        style={{
                          opacity: focusT,
                          transform: `translate(-50%, ${lerp(14, 0, focusT).toFixed(1)}px)`,
                        }}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        Sorun nerede?
                      </div>
                    )}
                  </div>
                </div>

                {/* AFTER: Clean structured empty workspace wiping in smoothly */}
                <div
                  className="absolute inset-0 bg-white p-8 flex flex-col justify-center gap-5"
                  style={{
                    opacity: cleanT,
                    clipPath: `inset(0 ${((1 - cleanT) * 100).toFixed(1)}% 0 0)`,
                  }}
                >
                  <div className="h-[74px] rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/40 flex items-center justify-center">
                    <span className="text-[22px] font-bold text-slate-400 tracking-tight">
                      Başlık alanı
                    </span>
                  </div>
                  <div className="flex-1 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 flex items-center justify-center gap-6 px-8">
                    <div className="flex-1 h-[126px] rounded-lg border border-dashed border-slate-300/90 bg-white/80 flex items-center justify-center text-[18px] font-semibold text-slate-400">
                      Kısa ana mesaj
                    </div>
                    <div className="w-[210px] h-[126px] rounded-lg border border-dashed border-slate-300/90 bg-white/80 flex items-center justify-center text-[18px] font-semibold text-slate-400">
                      Görsel alanı
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Inspector Panel */}
            <div className="w-[228px] bg-white border-l border-slate-200 p-4 flex flex-col gap-3.5 shrink-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Denetçi · Kalite
              </div>
              {[
                {
                  label: 'Yazı Boyutu',
                  bad: '11 px · Çok küçük',
                  good: '24–42 px · Hazır',
                  highlight: focusIssues,
                },
                {
                  label: 'Görsel Oranı',
                  bad: '1.48× Bozuk',
                  good: '16:9 Orantılı',
                  highlight: focusIssues,
                },
                {
                  label: 'Renk Kontrastı',
                  bad: 'Düşük · Yorgun',
                  good: 'Yüksek · Ferah',
                  highlight: focusIssues,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className={`p-3 rounded-xl border transition-all ${
                    isClean
                      ? 'bg-emerald-50/60 border-emerald-200'
                      : row.highlight
                        ? 'bg-rose-50 border-rose-300 shadow-sm'
                        : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="text-[12px] font-bold text-slate-500">{row.label}</div>
                  <div
                    className={`text-[14px] font-extrabold mt-0.5 ${
                      isClean ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {isClean ? row.good : row.bad}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Cursor */}
      <AnimatedCursor x={cursorX} y={cursorY} clicking={cursorClick} opacity={cursorActive ? 1 : 0} />

      {/* Brief editorial lower-third title band (strictly above y>=635 subtitle zone) */}
      {ltT > 0.01 && (
        <div
          className="absolute left-[80px] top-[548px] flex items-center overflow-hidden rounded-xl bg-slate-900/95 text-white shadow-2xl border border-slate-700/80"
          style={{
            opacity: ltT,
            transform: `translate3d(0, ${lerp(24, 0, ltT).toFixed(1)}px, 0)`,
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="w-2.5 self-stretch bg-sky-500" />
          <div className="px-5 py-3">
            <div className="text-[22px] font-black tracking-tight leading-tight">
              Sunum Dosyası Oluşturma
            </div>
            <div className="text-[14px] font-semibold text-sky-300 mt-0.5">
              5. Sınıf · Bilişim Teknolojileri ve Yazılım
            </div>
          </div>
        </div>
      )}
    </Stage1280>
  );
}

/** SCENE 02 — Sunum mu, Sunum Dosyası mı? (spatial-transformation · 3D slide stream -> digital file) */
export function Scene02SunumVeDosya(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'bilgisayarda kayıtlı', fallbackProgress: 0.36 },
    { phrase: 'Yani sunum anlatımın', fallbackProgress: 0.68 },
  ]);
  const packT = stage === 0 ? 0 : stage === 1 ? easeInOutCubic(stageProgress) : 1;
  const bothHighlight = stage >= 2;
  const splitT = bothHighlight ? easeOutCubic(Math.min(1, stageProgress * 1.8)) : 0;

  useV5Sfx(stage === 1, props.isPlaying, 'pop', 0.2);

  // Active slide cycling gently during stage 0
  const activeSlideFloat = (props.sceneTime * 0.7) % 3;
  const activeSlideIdx = Math.floor(activeSlideFloat);

  const miniSlides = [
    { num: '01', title: 'Çevremizi Koruyalım', tag: 'Giriş', accent: '#0284C7', hasPhoto: false },
    { num: '02', title: 'Doğal Yaşam ve Su', tag: 'Görsel', accent: '#059669', hasPhoto: true },
    { num: '03', title: 'Geri Dönüşüm Oranı', tag: 'Grafik', accent: '#0D9488', hasPhoto: false },
  ];

  return (
    <Stage1280 ariaLabel="Sunum anlatımı ile sunum dosyası arasındaki fark">
      {/* Clean top editorial header (y: 44..116) */}
      {!props.thumbnail && (
        <div className="absolute top-[42px] left-[76px] right-[76px] flex items-end justify-between">
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-sky-600">
              Kavram Ayrımı
            </div>
            <h2 className="text-[38px] font-black text-slate-900 tracking-tight leading-tight mt-0.5">
              Sunum mu, Sunum Dosyası mı?
            </h2>
          </div>
          <div className="px-4 py-1.5 rounded-full bg-white/90 border border-slate-200 text-[15px] font-bold text-slate-600 shadow-sm">
            Anlatım Süreci ↔ Dijital Kayıt
          </div>
        </div>
      )}

      {/* Main Spatial Transformation Stage */}
      <div
        className="absolute left-[76px] right-[76px] top-[148px] h-[360px] flex items-center justify-between"
        style={{ perspective: '1200px' }}
      >
        {/* LEFT: Live 3D Slide Stream (SUNUM) */}
        <div
          className="relative w-[510px] h-[330px] rounded-2xl bg-white/90 border p-6 flex flex-col justify-between"
          style={{
            borderColor: bothHighlight ? '#0284C7' : '#CBD5E1',
            borderWidth: bothHighlight ? 2.5 : 1.5,
            boxShadow: bothHighlight
              ? '0 22px 48px -18px rgba(2,132,199,0.28)'
              : '0 16px 36px -18px rgba(15,23,42,0.14)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-[15px] font-extrabold">
              1 · Sunum (Anlatım)
            </span>
            <span className="text-[13px] font-bold text-slate-400">
              Slayt {activeSlideIdx + 1} / 3
            </span>
          </div>

          {/* 3D Fanned Slides physically gliding & packing toward right */}
          <div className="relative h-[196px] my-2">
            {miniSlides.map((sl, idx) => {
              const isFront = idx === activeSlideIdx && stage === 0;
              const baseX = 28 + idx * 96;
              const baseY = 20 + (idx === 1 ? -10 : idx === 2 ? 10 : 0);
              const tx = lerp(baseX, 610, packT);
              const ty = lerp(baseY + (isFront ? -8 : 0), 42, packT);
              const rotY = lerp(-14, 0, packT);
              const sc = lerp(isFront ? 1.04 : 0.96, 0.34, packT);

              return (
                <div
                  key={sl.num}
                  className="absolute left-0 top-0 w-[238px] h-[146px] rounded-xl bg-white border-2 p-3 flex flex-col justify-between shadow-lg overflow-hidden"
                  style={{
                    borderColor: isFront ? sl.accent : '#CBD5E1',
                    transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
                    opacity: packT > 0.85 ? 0 : 1 - packT * 0.25,
                    zIndex: isFront ? 10 : idx + 1,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-black px-2 py-0.5 rounded text-white"
                      style={{ background: sl.accent }}
                    >
                      {sl.tag}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">{sl.num}</span>
                  </div>
                  <div className="text-[15px] font-extrabold text-slate-800 leading-tight">
                    {sl.title}
                  </div>
                  {sl.hasPhoto ? (
                    <div className="h-[58px] rounded-md overflow-hidden border border-slate-200">
                      <img src={ECO_PHOTO_SRC} alt="Doğa" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                      <div className="h-2 w-3/5 rounded-full bg-slate-200" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Clean static reference slide deck staying visible on left once packed */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ opacity: packT }}
            >
              <div className="relative w-[290px] h-[162px] rounded-xl bg-gradient-to-br from-sky-50 to-white border-2 border-sky-500 p-4 shadow-md flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-extrabold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">
                    Canlı Anlatım Akışı
                  </span>
                  <span className="text-[12px] font-bold text-slate-400">3 Slayt</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[86px] h-[56px] rounded-md overflow-hidden border border-sky-200 shrink-0">
                    <img src={ECO_PHOTO_SRC} alt="Slayt önizleme" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="text-[15px] font-extrabold text-slate-800">Çevre Bilinci</div>
                    <div className="h-2 w-full rounded-full bg-sky-200" />
                    <div className="h-2 w-3/4 rounded-full bg-sky-100" />
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-sky-500 rounded-full"
                    style={{ width: `${Math.round(35 + (props.progress * 65))}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-[19px] font-bold text-slate-800 text-center">
            Görsel ve slaytlarla <span className="text-sky-600">anlatımın kendisi</span>
          </div>
        </div>

        {/* CENTER: Animated Packing Flow Beam */}
        <div className="w-[96px] flex flex-col items-center justify-center gap-2">
          <div className="relative w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
              style={{ width: `${Math.round(packT * 100)}%` }}
            />
          </div>
          <span
            className="text-[12px] font-extrabold uppercase tracking-wider text-slate-500"
            style={{ opacity: 0.4 + packT * 0.6 }}
          >
            Kaydet
          </span>
        </div>

        {/* RIGHT: Packaged Digital File Card (SUNUM DOSYASI) */}
        <div
          className="relative w-[510px] h-[330px] rounded-2xl bg-white/95 border p-6 flex flex-col justify-between"
          style={{
            borderColor: bothHighlight ? '#059669' : '#CBD5E1',
            borderWidth: bothHighlight ? 2.5 : 1.5,
            boxShadow: bothHighlight
              ? '0 22px 48px -18px rgba(5,150,105,0.28)'
              : '0 16px 36px -18px rgba(15,23,42,0.14)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[15px] font-extrabold">
              2 · Sunum Dosyası (Kayıt)
            </span>
            <span className="text-[13px] font-bold text-slate-400 font-mono">
              .pptx / .odp
            </span>
          </div>

          {/* Realistic Desktop File Card pulsing into place */}
          <div className="flex items-center justify-center my-2">
            <div
              className="w-[340px] rounded-2xl border-2 border-emerald-500/80 bg-gradient-to-br from-emerald-50/80 to-white p-5 shadow-lg flex items-center gap-4"
              style={{
                transform: `scale(${lerp(0.88, 1.0, packT).toFixed(3)})`,
                opacity: 0.35 + packT * 0.65,
              }}
            >
              <div className="w-[68px] h-[82px] rounded-xl bg-emerald-600 text-white flex flex-col items-center justify-center shadow-md shrink-0">
                <span className="text-[11px] font-bold opacity-80">SLAYT</span>
                <span className="text-[18px] font-black tracking-tight">.ODP</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[18px] font-black text-slate-900 truncate">
                  Cevre_Bilinci.odp
                </div>
                <div className="text-[13px] font-semibold text-slate-500 mt-0.5">
                  Belgeler / Sunumlar · 2.4 MB
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[12px] font-extrabold">
                  <span>✓</span>
                  <span>{packT > 0.7 ? 'Bilgisayara kaydedildi' : 'Paketleniyor...'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[19px] font-bold text-slate-800 text-center">
            Bilgisayarda saklanan <span className="text-emerald-600">dijital dosya</span>
          </div>
        </div>
      </div>

      {/* Bottom Summary Strip (safely above y=635 subtitle zone) */}
      <div
        className="absolute left-[76px] right-[76px] top-[538px] text-center text-[20px] font-semibold text-slate-600"
        style={{ opacity: 0.75 + splitT * 0.25 }}
      >
        Slaytlar anlatımı oluşturur; sunum dosyası bu çalışmayı bilgisayarda saklar.
      </div>
    </Stage1280>
  );
}

/** SCENE 03 — Planlama ve Hedef Kitle (process-flow · live audience morphing slide) */
export function Scene03PlanlamaVeHedefKitle(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'beşinci sınıf öğrencileri', fallbackProgress: 0.38 },
    { phrase: 'okul müdürü için', fallbackProgress: 0.7 },
  ]);
  const lineT = stage === 0 ? easeOutCubic(stageProgress) : 1;
  const studentT = stage >= 1 ? (stage === 1 ? easeOutCubic(Math.min(1, stageProgress * 1.8)) : 1) : 0;
  const principalT = stage >= 2 ? easeOutCubic(Math.min(1, stageProgress * 1.8)) : 0;

  useV5Sfx(stage === 1, props.isPlaying, 'pop', 0.2);
  useV5Sfx(stage === 2, props.isPlaying, 'tick', 0.2);

  // Cursor moves between audience selector tabs
  const cursorT1 = stage === 1 ? easeInOutCubic(Math.min(1, stageProgress / 0.28)) : 1;
  const cursorT2 = stage === 2 ? easeInOutCubic(Math.min(1, stageProgress / 0.28)) : 0;
  const cursorX = stage === 0 ? 640 : stage === 1 ? lerp(640, 295, cursorT1) : lerp(295, 535, cursorT2);
  const cursorY = stage === 0 ? 220 : stage === 1 ? lerp(220, 276, cursorT1) : lerp(276, 276, cursorT2);
  const cursorClick =
    (stage === 1 && stageProgress >= 0.24 && stageProgress <= 0.36) ||
    (stage === 2 && stageProgress >= 0.24 && stageProgress <= 0.36);

  const steps = [
    { num: '1', label: 'Konu', value: 'Çevre Bilinci' },
    { num: '2', label: 'Amaç', value: 'Bilinç Oluşturmak' },
    { num: '3', label: 'Hedef Kitle', value: stage >= 2 ? 'Okul Müdürü' : stage >= 1 ? '5. Sınıf' : 'Kime Anlatılacak?' },
  ];

  const isPrincipal = stage >= 2;

  return (
    <Stage1280 ariaLabel="Sunum öncesi planlama ve hedef kitleye göre değişen slayt">
      {/* Header */}
      {!props.thumbnail && (
        <div className="absolute top-[36px] left-[76px] right-[76px] flex items-end justify-between">
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-sky-600">
              Hazırlık Aşaması
            </div>
            <h2 className="text-[36px] font-black text-slate-900 tracking-tight leading-tight">
              Sunumdan Önce Planlama
            </h2>
          </div>
          <div className="text-[16px] font-bold text-slate-500">
            Konu → Amaç → Hedef Kitle
          </div>
        </div>
      )}

      {/* Top 3-Step Interactive Planning Track */}
      <div className="absolute left-[76px] right-[76px] top-[128px] flex items-center justify-between">
        {/* Connecting Progress Track */}
        <div className="absolute left-[110px] right-[110px] top-1/2 -translate-y-1/2 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full"
            style={{ width: `${Math.round(lineT * 100)}%` }}
          />
        </div>

        {steps.map((s, idx) => {
          const active = lineT >= idx * 0.35;
          return (
            <div
              key={s.label}
              className="relative z-10 w-[330px] h-[70px] rounded-2xl bg-white border-2 px-4 flex items-center gap-3.5 shadow-md"
              style={{
                borderColor: active ? (idx === 2 && isPrincipal ? '#059669' : '#0284C7') : '#CBD5E1',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white text-[18px] font-black flex items-center justify-center shrink-0"
                style={{ background: idx === 2 && isPrincipal ? '#059669' : '#0284C7' }}
              >
                {s.num}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-700">
                  {s.label}
                </div>
                <div className="text-[18px] font-black text-slate-900 truncate">{s.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Audience Switcher & Morphing Slide Showcase */}
      <div className="absolute left-[76px] right-[76px] top-[224px] h-[300px] flex flex-col gap-3">
        {/* Audience Selector Tabs */}
        <div className="flex items-center gap-3">
          <span className="text-[14px] font-extrabold text-slate-500 uppercase tracking-wider mr-1">
            Hedef Kitle Seçimi:
          </span>
          <div
            className={`px-4 py-1.5 rounded-full text-[15px] font-extrabold border-2 transition-all ${
              stage === 1
                ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            5. Sınıf Öğrencileri
          </div>
          <div
            className={`px-4 py-1.5 rounded-full text-[15px] font-extrabold border-2 transition-all ${
              stage >= 2
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            Okul Müdürü
          </div>
        </div>

        {/* Two Live Audience Slides (both crisp opacity:1, active one highlighted & expanded with live motion) */}
        <div className="flex-1 grid grid-cols-2 gap-6">
          {/* LEFT: 5. Sınıf Öğrencileri Slide */}
          <div
            className="rounded-2xl bg-white border-2 p-5 flex flex-col justify-between overflow-hidden"
            style={{
              borderColor: stage === 1 ? '#0284C7' : '#CBD5E1',
              boxShadow:
                stage === 1
                  ? '0 20px 44px -16px rgba(2,132,199,0.32)'
                  : '0 10px 24px -16px rgba(15,23,42,0.12)',
              opacity: stage === 0 ? 0.85 : 1,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-[13px] font-extrabold">
                5. Sınıf Öğrencileri
              </span>
              <span className="text-[13px] font-bold text-sky-600">
                Kısa ifade · Açık örnek
              </span>
            </div>

            <div className="flex items-center gap-4 my-1">
              <div className="flex-1 space-y-2">
                <div className="text-[24px] font-black text-slate-900 leading-tight">
                  Çevremizi Koruyalım
                </div>
                <div className="space-y-1.5 text-[16px] font-bold text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    Çöpleri geri dönüştür
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    Suyu boşa harcama
                  </div>
                </div>
              </div>
              <div
                className="w-[188px] h-[118px] rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0"
                style={{
                  transform: `scale(${lerp(0.95, 1.0, studentT).toFixed(3)})`,
                }}
              >
                <img src={ECO_PHOTO_SRC} alt="Doğa örneği" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* RIGHT: Okul Müdürü Slide */}
          <div
            className="rounded-2xl bg-white border-2 p-5 flex flex-col justify-between overflow-hidden"
            style={{
              borderColor: stage >= 2 ? '#059669' : '#CBD5E1',
              boxShadow:
                stage >= 2
                  ? '0 20px 44px -16px rgba(5,150,105,0.32)'
                  : '0 10px 24px -16px rgba(15,23,42,0.12)',
              opacity: stage === 0 ? 0.85 : 1,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[13px] font-extrabold">
                Okul Müdürü
              </span>
              <span className="text-[13px] font-bold text-emerald-700">
                Resmî dil · Ayrıntılı veri
              </span>
            </div>

            <div className="flex items-center gap-4 my-1">
              <div className="flex-1 space-y-2">
                <div className="text-[22px] font-black text-slate-900 leading-tight">
                  Okul Çevre Bilinci Planı
                </div>
                <p className="text-[15px] font-semibold text-slate-600 leading-snug">
                  Atık ayrıştırma noktalarının artırılması ve aylık tüketim verilerinin raporlanması.
                </p>
              </div>
              {/* Live Animated Recycling Bar Chart */}
              <div className="w-[172px] h-[118px] rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-col justify-between shrink-0">
                <div className="text-[11px] font-extrabold text-slate-500">Geri Dönüşüm (%)</div>
                <div className="flex items-end justify-between gap-2.5 h-[66px] px-1">
                  {[
                    { lbl: 'Oca', h: 36, color: '#10B981' },
                    { lbl: 'Şub', h: 52, color: '#059669' },
                    { lbl: 'Mar', h: 66, color: '#0284C7' },
                  ].map((bar) => (
                    <div key={bar.lbl} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md"
                        style={{
                          height: `${Math.max(10, Math.round(bar.h * (0.35 + principalT * 0.65)))}px`,
                          background: bar.color,
                        }}
                      />
                      <span className="text-[10px] font-bold text-slate-500">{bar.lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Cursor */}
      <AnimatedCursor
        x={cursorX}
        y={cursorY}
        clicking={cursorClick}
        opacity={stage >= 1 ? 1 : 0}
      />

      {/* Safe bottom caption above y=635 */}
      <div className="absolute left-[76px] right-[76px] top-[546px] text-center text-[20px] font-semibold text-slate-600">
        Aynı konu, hedef kitleye göre farklı dil ve görselle hazırlanır.
      </div>
    </Stage1280>
  );
}

/** SCENE 04 — Beş Temel Sunum Bölümü (timeline-map) */
export function Scene04BesTemelBolum(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'başlık slaydıyla', fallbackProgress: 0.22 },
    { phrase: 'giriş yapılır', fallbackProgress: 0.42 },
    { phrase: 'gelişme bölümünde', fallbackProgress: 0.6 },
    { phrase: 'özet verilir', fallbackProgress: 0.78 },
    { phrase: 'kaynakça belirtilir', fallbackProgress: 0.9 },
  ]);

  const sections = [
    { title: 'Başlık', desc: 'Konu adı', color: '#0284C7' },
    { title: 'Giriş', desc: 'Amaç', color: '#0369A1' },
    { title: 'Gelişme', desc: 'Ana bilgi', color: '#0D9488' },
    { title: 'Özet', desc: 'Ana fikir', color: '#059669' },
    { title: 'Kaynakça', desc: 'Kaynaklar', color: '#475569' },
  ];

  const activeIdx = Math.max(0, Math.min(4, stage - 1));
  const lineRatio = clamp01((stage - 1 + stageProgress) / 4);
  useV5Sfx(stage >= 1 && stage <= 5, props.isPlaying, 'tick', 0.16, 1 + stage * 0.06);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Sunumun beş temel bölüm akışı">
      <V5StageBg idPrefix="s5-04" />
      <V5Header
        title="Beş Temel Sunum Bölümü"
        subtitle="Bilgi ve zaman akışı"
        thumbnail={props.thumbnail}
      />

      {/* Horizontal Flow Axis */}
      <line x1="160" y1="210" x2="1120" y2="210" stroke={V5_COLORS.borderStrong} strokeWidth="4" strokeLinecap="round" />
      <line
        x1="160"
        y1="210"
        x2={r2(lerp(160, 1120, stage === 0 ? 0.04 : lineRatio))}
        y2="210"
        stroke={V5_COLORS.accent}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {sections.map((sec, idx) => {
        const cx = 160 + idx * 240;
        const reached = stage >= idx + 1;
        const isCurrent = stage === idx + 1;
        return (
          <g key={sec.title} transform={`translate(${cx}, 210)`}>
            <circle
              r={isCurrent ? '22' : '16'}
              fill={reached ? sec.color : V5_COLORS.surface}
              stroke={reached ? sec.color : V5_COLORS.borderStrong}
              strokeWidth="3"
            />
            <text y="6" textAnchor="middle" fill={reached ? '#FFFFFF' : V5_COLORS.muted} fontSize="15" fontWeight="800">
              {idx + 1}
            </text>
            <text y="-38" textAnchor="middle" fill={reached ? V5_COLORS.text : V5_COLORS.muted} fontSize="20" fontWeight="800">
              {sec.title}
            </text>
          </g>
        );
      })}

      {/* Live Preview Slide transforming through the 5 sections */}
      <g transform="translate(300, 272)">
        <rect x="0" y="0" width="680" height="222" rx="16" fill={V5_COLORS.surface} stroke={sections[activeIdx].color} strokeWidth="3" />
        <rect x="0" y="0" width="680" height="12" rx="6" fill={sections[activeIdx].color} />
        <text x="42" y="64" fill={sections[activeIdx].color} fontSize="17" fontWeight="800">
          {sections[activeIdx].title.toLocaleUpperCase('tr-TR')}
        </text>
        {activeIdx === 0 && (
          <g>
            <text x="42" y="122" fill={V5_COLORS.text} fontSize="34" fontWeight="800">Çevre Bilinci</text>
            <text x="42" y="160" fill={V5_COLORS.muted} fontSize="20" fontWeight="600">5. Sınıf Sunum Projesi</text>
          </g>
        )}
        {activeIdx === 1 && (
          <g>
            <text x="42" y="114" fill={V5_COLORS.text} fontSize="28" fontWeight="800">Neden çevreyi korumalıyız?</text>
            <rect x="42" y="140" width="320" height="14" rx="7" fill={V5_COLORS.accentSoft} />
            <rect x="42" y="166" width="240" height="14" rx="7" fill={V5_COLORS.accentSoft} />
          </g>
        )}
        {activeIdx === 2 && (
          <g>
            <text x="42" y="106" fill={V5_COLORS.text} fontSize="26" fontWeight="800">Geri dönüşüm ve tasarruf</text>
            <EcoGraphic cx={540} cy={126} scale={0.78} />
            <text x="42" y="146" fill={V5_COLORS.muted} fontSize="19" fontWeight="600">• Kâğıt, plastik ve cam ayrıştırma</text>
            <text x="42" y="176" fill={V5_COLORS.muted} fontSize="19" fontWeight="600">• Enerji ve su tasarrufu</text>
          </g>
        )}
        {activeIdx === 3 && (
          <g>
            <text x="42" y="116" fill={V5_COLORS.text} fontSize="28" fontWeight="800">Kısa Özet</text>
            <text x="42" y="158" fill={V5_COLORS.success} fontSize="22" fontWeight="700">Küçük adımlar, temiz bir gelecek.</text>
          </g>
        )}
        {activeIdx === 4 && (
          <g>
            <text x="42" y="114" fill={V5_COLORS.text} fontSize="28" fontWeight="800">Kaynakça</text>
            <rect x="42" y="138" width="420" height="10" rx="5" fill="#CBD5E1" />
            <rect x="42" y="160" width="340" height="10" rx="5" fill="#CBD5E1" />
          </g>
        )}
      </g>

      <CaptionLine text="Başlık → Giriş → Gelişme → Özet → Kaynakça" y={534} />
    </svg>
  );
}

/** SCENE 05 — Tema ve Şablonun Farkı (before-after) */
export function Scene05SablonVeTema(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Tema ise arka planı', fallbackProgress: 0.42 },
    { phrase: 'Yani şablon yerleşimi', fallbackProgress: 0.72 },
  ]);
  const isTemplateChanged = stage === 0 && stageProgress > 0.35;
  const isThemeApplied = stage >= 1;
  const themeT = isThemeApplied ? easeInOutCubic(stage === 1 ? stageProgress : 1) : 0;
  useV5Sfx(stage === 1, props.isPlaying, 'whoosh', 0.22);

  const slideBg = isThemeApplied ? '#0F172A' : '#FFFFFF';
  const slideText = isThemeApplied ? '#FFFFFF' : '#0F172A';
  const slideAccent = isThemeApplied ? '#38BDF8' : '#0284C7';
  const imgX = isTemplateChanged || isThemeApplied ? 760 : 410;
  const textX = isTemplateChanged || isThemeApplied ? 300 : 300;
  const textY = isTemplateChanged || isThemeApplied ? 268 : 220;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Şablon yerleşimi ve tema görünümü farkı">
      <V5StageBg idPrefix="s5-05" />
      <V5Header
        title="Tema ve Şablonun Farkı"
        subtitle={isThemeApplied ? 'Tema: Renk, arka plan ve yazı tipi' : 'Şablon: Slayt yerleşim düzeni'}
        thumbnail={props.thumbnail}
      />

      <EditorShell x={160} y={136} w={960} h={358} title="Tasarim_Onizleme" activeMenu="Tasarım">
        {/* Slide Canvas */}
        <rect
          x="252"
          y="200"
          width="776"
          height="268"
          rx="14"
          fill={slideBg}
          stroke={slideAccent}
          strokeWidth="2.5"
        />
        <rect x="252" y="200" width={r2(lerp(18, 776, themeT * 0.25))} height="268" rx="6" fill={slideAccent} opacity="0.22" />

        {/* Text moving on template change, staying put on theme change */}
        <g transform={`translate(${textX}, ${textY})`}>
          <text x="0" y="34" fill={slideText} fontSize="34" fontWeight="800" fontFamily={isThemeApplied ? 'Verdana, sans-serif' : 'Georgia, serif'}>
            Çevre Bilinci
          </text>
          <text x="0" y="72" fill={isThemeApplied ? '#CBD5E1' : '#475569'} fontSize="20" fontWeight="600">
            Enerji ve su tasarrufu
          </text>
          <rect x="0" y="96" width="220" height="8" rx="4" fill={slideAccent} />
        </g>

        {/* Image shifting horizontally on template change */}
        <g transform={`translate(${imgX}, 334)`}>
          <EcoGraphic cx={0} cy={0} scale={0.92} />
        </g>

        {/* Small theme swatches at bottom of editor */}
        <g transform="translate(888, 224)">
          <circle cx="0" cy="0" r="9" fill="#0F172A" stroke={isThemeApplied ? '#FFFFFF' : '#CBD5E1'} strokeWidth="2" />
          <circle cx="26" cy="0" r="9" fill="#0284C7" />
          <circle cx="52" cy="0" r="9" fill="#38BDF8" />
        </g>
      </EditorShell>

      {/* Bottom distinction badges */}
      <g transform="translate(0, 520)">
        <text x="410" y="16" textAnchor="middle" fill={!isThemeApplied ? V5_COLORS.accentDark : V5_COLORS.muted} fontSize="21" fontWeight="800">
          Şablon: Yerleşim
        </text>
        <text x="870" y="16" textAnchor="middle" fill={isThemeApplied ? V5_COLORS.accentDark : V5_COLORS.muted} fontSize="21" fontWeight="800">
          Tema: Görünüm • Tek tema
        </text>
      </g>
    </svg>
  );
}

export { hasReachedCue };
