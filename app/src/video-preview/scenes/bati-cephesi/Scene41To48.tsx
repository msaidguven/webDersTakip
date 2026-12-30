'use client';

import React from 'react';
import { Award, BookOpen, CheckCircle2, Feather, Flag, Landmark, Palette, Shield } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { cueProgress, hasReachedCue } from '../../timeline';
import {
  AnatoliaAtlasMap,
  ArchivalPhotoCard,
  BatiSceneShell,
  BC_COLORS,
  CueCard,
  MapPin,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

// ── SAHNE 41: Millî Mücadele'nin Edebiyata Yansıması ────────────────────────
export function BatiScene41Sanat(props: PreviewSceneProps) {
  const c1 = hasReachedCue(props, 'Ateşten Gömlek', 0.30);
  const c2 = hasReachedCue(props, 'Yaban', 0.50);
  const c3 = hasReachedCue(props, 'Küçük Ağa', 0.64);
  const c4 = hasReachedCue(props, 'Nutuk', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Millî Mücadele'nin Edebiyata Yansıması"
      eyebrow="Kültür ve Edebiyat"
      title="Millî Mücadele’nin Edebiyata Yansıması"
      rightTag="Tarihsel Hafıza"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="pan-right"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="halide-edip-adivar.jpg"
            alt="Halide Edip Adıvar (1922)"
            headerBadge="Yazar · 1922"
            caption="Halide Edip Adıvar"
            imgHeightClass="h-[310px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-8 grid grid-cols-2 gap-4">
          <CueCard visible={c1} t={cueProgress(props, 'Ateşten Gömlek', 0.30, 0.44)}>
            <div className="rounded-2xl bg-white border-2 border-[#0F766E] p-5 h-full shadow-sm">
              <BookOpen className="w-8 h-8 text-[#0F766E] mb-2" />
              <div className="text-[22px] font-black text-[#0F2544]">Ateşten Gömlek</div>
              <div className="text-[18px] text-slate-700 mt-1">Halide Edip Adıvar</div>
            </div>
          </CueCard>
          <CueCard visible={c2} t={cueProgress(props, 'Yaban', 0.50, 0.62)}>
            <div className="rounded-2xl bg-white border-2 border-[#B45309] p-5 h-full shadow-sm">
              <Feather className="w-8 h-8 text-[#B45309] mb-2" />
              <div className="text-[22px] font-black text-[#0F2544]">Yaban</div>
              <div className="text-[18px] text-slate-700 mt-1">Yakup Kadri Karaosmanoğlu</div>
            </div>
          </CueCard>
          <CueCard visible={c3} t={cueProgress(props, 'Küçük Ağa', 0.64, 0.76)}>
            <div className="rounded-2xl bg-white border-2 border-[#0F2544] p-5 h-full shadow-sm">
              <BookOpen className="w-8 h-8 text-[#0F2544] mb-2" />
              <div className="text-[22px] font-black text-[#0F2544]">Küçük Ağa</div>
              <div className="text-[18px] text-slate-700 mt-1">Tarık Buğra</div>
            </div>
          </CueCard>
          <CueCard visible={c4} t={cueProgress(props, 'Nutuk', 0.80, 0.96)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-5 h-full shadow-md">
              <Award className="w-8 h-8 text-amber-300 mb-2" />
              <div className="text-[22px] font-black">Nutuk</div>
              <div className="text-[18px] text-slate-200 mt-1">Mustafa Kemal Paşa</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 42: Şiir ve Görsel Sanatlar ───────────────────────────────────────
export function BatiScene42GorselSanat(props: PreviewSceneProps) {
  const c1 = hasReachedCue(props, 'Kuvây-ı Millîye Destanı', 0.24);
  const c2 = hasReachedCue(props, 'Üç Şehitler Destanı', 0.42);
  const c3 = hasReachedCue(props, 'Mermi Taşıyan Kadınlar', 0.60);
  const c4 = hasReachedCue(props, 'anıt ve rölyeflerle', 0.80);

  return (
    <BatiSceneShell
      ariaLabel="Şiir ve Görsel Sanatlar"
      eyebrow="Sanatla Yaşayan Mücadele"
      title="Şiir ve Görsel Sanatlar"
      rightTag="Şiir · Resim · Heykel"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <ArchivalPhotoCard
            file="anitkabir-rolyef.jpg"
            alt="Anıtkabir Millî Mücadele anıtı ve kabartmalar"
            headerBadge="Anıtkabir · Ankara"
            caption="Bağımsızlık mücadelesini yaşatan anıt"
            imgHeightClass="h-[310px]"
            zoomT={props.progress}
          />
        </div>
        <div className="col-span-7 flex flex-col justify-center gap-3.5 min-h-0">
          <CueCard visible={c1} t={cueProgress(props, 'Kuvây-ı Millîye Destanı', 0.24, 0.38)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-5 py-3.5 flex items-center gap-3">
              <Feather className="w-7 h-7 text-[#0F766E] shrink-0" />
              <div className="text-[20px] font-bold text-[#0F2544]">Kuvây-ı Millîye Destanı — Nâzım Hikmet</div>
            </div>
          </CueCard>
          <CueCard visible={c2} t={cueProgress(props, 'Üç Şehitler Destanı', 0.42, 0.56)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-5 py-3.5 flex items-center gap-3">
              <Feather className="w-7 h-7 text-[#B45309] shrink-0" />
              <div className="text-[20px] font-bold text-[#0F2544]">Üç Şehitler Destanı — Fazıl Hüsnü Dağlarca</div>
            </div>
          </CueCard>
          <CueCard visible={c3} t={cueProgress(props, 'Mermi Taşıyan Kadınlar', 0.60, 0.74)}>
            <div className="rounded-xl bg-[#FAF6EE] border border-amber-300 px-5 py-3.5 flex items-center gap-3">
              <Palette className="w-7 h-7 text-[#991B1B] shrink-0" />
              <div className="text-[20px] font-bold text-[#0F2544]">Mermi Taşıyan Kadınlar — Halil Dikmen</div>
            </div>
          </CueCard>
          <CueCard visible={c4} t={cueProgress(props, 'anıt ve rölyeflerle', 0.80, 0.96)}>
            <div className="rounded-xl bg-[#0F2544] text-white px-5 py-3.5 flex items-center gap-3">
              <Landmark className="w-7 h-7 text-amber-300 shrink-0" />
              <div className="text-[20px] font-bold">Zühtü Müridoğlu & İlhan Koman — Anıt ve Rölyefler</div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 43: Büyük Kronolojik Özet ─────────────────────────────────────────
export function BatiScene43Kronoloji(props: PreviewSceneProps) {
  const steps = [
    { label: 'Düzenli Ordu & I. İnönü', date: 'Ocak 1921', phrase: 'düzenli ordu kuruldu', fb: 0.14 },
    { label: 'II. İnönü Zaferi', date: 'Mart–Nisan 1921', phrase: 'II. İnönü Zaferi', fb: 0.28 },
    { label: 'Kütahya-Eskişehir', date: 'Temmuz 1921', phrase: 'Kütahya-Eskişehir', fb: 0.42 },
    { label: 'Başkomutanlık & Tekalif-i Millîye', date: 'Ağustos 1921', phrase: 'Başkomutanlık Kanunu', fb: 0.56 },
    { label: 'Büyük Taarruz', date: 'Ağustos 1922', phrase: 'Büyük Taarruz başladı', fb: 0.72 },
    { label: 'Mudanya & Lozan', date: '1922 – 1923', phrase: 'Mudanya Ateşkesi ve Lozan', fb: 0.86 },
  ];

  return (
    <BatiSceneShell
      ariaLabel="Batı Cephesi Büyük Kronolojik Özeti"
      eyebrow="Bütüncül Özet"
      title="Büyük Kronolojik Özet"
      rightTag="Direniş → Zafer → Bağımsızlık"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-3 gap-4 h-full content-center">
        {steps.map((s, i) => {
          const vis = hasReachedCue(props, s.phrase, s.fb);
          return (
            <CueCard key={s.label} visible={vis} t={cueProgress(props, s.phrase, s.fb, Math.min(1, s.fb + 0.12))}>
              <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] p-5 shadow-sm h-full flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-full bg-[#0F2544] text-white font-black text-[18px] flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-[16px] font-extrabold text-[#991B1B]">{s.date}</span>
                </div>
                <div className="text-[22px] font-black text-[#0F2544] mt-3 leading-snug">{s.label}</div>
              </div>
            </CueCard>
          );
        })}
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 44: Kontrol Sorusu 1 – İlk Zafer ──────────────────────────────────
export function BatiScene44SoruInonu(props: PreviewSceneProps) {
  const cThink = hasReachedCue(props, 'Biraz düşün', 0.50);
  const pThink = cueProgress(props, 'Biraz düşün', 0.50, 0.71);
  // pauseAfterSec: 3 finishes around 0.68 -> safe fallback 0.73
  const cAnswer = hasReachedCue(props, 'Doğru cevap C şıkkı', 0.73);
  useSceneSfx(cAnswer, props.isPlaying, 'victory', 0.18);

  const options = [
    { key: 'A', label: 'II. İnönü Zaferi' },
    { key: 'B', label: 'Sakarya Meydan Savaşı' },
    { key: 'C', label: 'I. İnönü Zaferi', correct: true },
    { key: 'D', label: 'Büyük Taarruz' },
  ];

  const countdown = cAnswer ? '✓' : Math.max(1, Math.ceil((1 - pThink) * 3));

  return (
    <BatiSceneShell
      ariaLabel="Kontrol Sorusu 1: İlk Zafer"
      eyebrow="Pekiştirme · Soru 1"
      title="İlk Zafer Hangisiydi?"
      rightTag="Kendini Dene"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="flex flex-col items-center justify-center gap-5 h-full min-h-0">
        <div className="rounded-2xl bg-white border-2 border-[#0F2544] px-8 py-5 text-center shadow-sm max-w-[980px] w-full">
          <div className="text-[26px] font-black text-[#0F2544]">
            Düzenli ordunun Batı Cephesi’nde kazandığı ilk askerî zafer hangisidir?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-[980px] w-full">
          {options.map((opt) => {
            const isWin = cAnswer && opt.correct;
            return (
              <div
                key={opt.key}
                className={`rounded-2xl border-2 px-6 py-4 flex items-center gap-4 text-[22px] font-black ${
                  isWin
                    ? 'bg-[#ECFDF5] border-[#047857] text-[#064E3B] shadow-md'
                    : 'bg-white border-[#D6CCB8] text-[#0F2544]'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-[20px] shrink-0 ${
                    isWin ? 'bg-[#047857] text-white' : 'bg-[#FAF6EE] border border-[#D6CCB8] text-[#0F2544]'
                  }`}
                >
                  {opt.key}
                </span>
                <span>{opt.label}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-2">
          {!cAnswer ? (
            <ThinkTimerPill label={cThink ? 'Düşünme Süresi' : 'Hazır ol'} value={countdown} progress={cThink ? pThink : 0} />
          ) : (
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#047857] text-white text-[21px] font-black shadow-md">
              <CheckCircle2 className="w-7 h-7" /> Doğru Cevap: C) I. İnönü Zaferi
            </div>
          )}
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 45: Kontrol Sorusu 2 – Sakarya ────────────────────────────────────
export function BatiScene45SakaryaSoru(props: PreviewSceneProps) {
  const cThink = hasReachedCue(props, 'Bir düşün', 0.24);
  const pThink = cueProgress(props, 'Bir düşün', 0.24, 0.44);
  // pauseAfterSec: 3 finishes around 0.40 -> safe fallback 0.48
  const cAnswer = hasReachedCue(props, 'Doğru cevap: Bu zaferle', 0.48);
  const cTitles = hasReachedCue(props, 'Gazi unvanı ve Mareşal', 0.78);
  useSceneSfx(cAnswer, props.isPlaying, 'victory', 0.18);

  return (
    <BatiSceneShell
      ariaLabel="Kontrol Sorusu 2: Sakarya'nın Önemi"
      eyebrow="Pekiştirme · Soru 2"
      title="Sakarya’nın Önemi"
      rightTag="Kendini Dene"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="flex flex-col items-center justify-center gap-5 h-full min-h-0">
        <div className="rounded-2xl bg-white border-2 border-[#0F2544] px-8 py-5 text-center shadow-sm max-w-[960px] w-full">
          <div className="text-[28px] font-black text-[#0F2544]">
            Sakarya Meydan Savaşı’nın en önemli sonuçlarından biri neydi?
          </div>
        </div>

        {!cAnswer ? (
          <div className="mt-4">
            <ThinkTimerPill
              label={cThink ? 'Düşünme Süresi' : 'Soruyu Oku'}
              value={Math.max(1, Math.ceil((1 - pThink) * 3))}
              progress={cThink ? pThink : 0}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 max-w-[960px] w-full">
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-6 shadow-md">
              <div className="text-[16px] font-extrabold text-[#047857]">Tarihî Dönüm Noktası</div>
              <div className="text-[22px] font-black text-[#064E3B] mt-1">
                1683 II. Viyana Kuşatması’ndan beri süren geri çekiliş sona erdi.
              </div>
            </div>
            <CueCard visible={cTitles} t={cueProgress(props, 'Gazi unvanı ve Mareşal', 0.78, 0.96)}>
              <div className="rounded-2xl bg-[#0F2544] text-white p-6 shadow-md h-full">
                <div className="text-[16px] font-bold text-amber-300">TBMM Kararı</div>
                <div className="text-[22px] font-black mt-1">
                  Mustafa Kemal Paşa’ya Gazi unvanı ve Mareşal rütbesi verildi.
                </div>
              </div>
            </CueCard>
          </div>
        )}
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 46: Kontrol Sorusu 3 – Tekalif-i Millîye ──────────────────────────
export function BatiScene46TekalifSoru(props: PreviewSceneProps) {
  const cThink = hasReachedCue(props, 'Biraz düşün', 0.40);
  const pThink = cueProgress(props, 'Biraz düşün', 0.40, 0.62);
  // pauseAfterSec: 3 finishes around 0.59 -> safe fallback 0.66
  const cAnswer = hasReachedCue(props, 'Doğru cevap Tekalif-i Millîye', 0.66);
  useSceneSfx(cAnswer, props.isPlaying, 'victory', 0.18);

  return (
    <BatiSceneShell
      ariaLabel="Kontrol Sorusu 3: Tekalif-i Millîye"
      eyebrow="Pekiştirme · Soru 3"
      title="Millî Dayanışma"
      rightTag="Kendini Dene"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="flex flex-col items-center justify-center gap-6 h-full min-h-0">
        <div className="rounded-2xl bg-white border-2 border-[#0F2544] px-8 py-6 text-center shadow-sm max-w-[960px] w-full">
          <div className="text-[26px] font-black text-[#0F2544]">
            Ordunun yiyecek, giyecek, taşıt ve silah ihtiyaçlarını karşılamak için yayımlanan emirlerin adı neydi?
          </div>
        </div>

        {!cAnswer ? (
          <div className="mt-2">
            <ThinkTimerPill
              label={cThink ? 'Düşünme Süresi' : 'Soruyu Oku'}
              value={Math.max(1, Math.ceil((1 - pThink) * 3))}
              progress={cThink ? pThink : 0}
            />
          </div>
        ) : (
          <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] px-8 py-6 shadow-md max-w-[820px] w-full text-center">
            <CheckCircle2 className="w-11 h-11 text-[#047857] mx-auto mb-2" />
            <div className="text-[30px] font-black text-[#064E3B]">Tekalif-i Millîye Emirleri</div>
            <p className="text-[20px] text-slate-800 mt-2">
              Millet bütün imkânlarıyla ordusuna destek oldu.
            </p>
          </div>
        )}
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 47: Kontrol Sorusu 4 – Kronoloji ──────────────────────────────────
export function BatiScene47KronolojiSoru(props: PreviewSceneProps) {
  const cThink = hasReachedCue(props, 'Biraz düşün', 0.42);
  const pThink = cueProgress(props, 'Biraz düşün', 0.42, 0.56);
  // pauseAfterSec: 3 finishes around 0.54 -> safe fallback 0.60
  const c1 = hasReachedCue(props, 'Önce Büyük Taarruz', 0.60);
  const c2 = hasReachedCue(props, 'Ardından Mudanya', 0.72);
  const c3 = hasReachedCue(props, 'Son olarak Lozan', 0.84);
  useSceneSfx(c1, props.isPlaying, 'victory', 0.16);

  return (
    <BatiSceneShell
      ariaLabel="Kontrol Sorusu 4: Olayları Sırala"
      eyebrow="Pekiştirme · Soru 4"
      title="Olayları Sırala"
      rightTag="Kronoloji"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-in"
    >
      <div className="flex flex-col items-center justify-center gap-6 h-full min-h-0">
        <div className="rounded-2xl bg-white border-2 border-[#0F2544] px-8 py-4 text-center shadow-sm max-w-[980px] w-full">
          <div className="text-[26px] font-black text-[#0F2544]">
            Bu üç olayın doğru kronolojik sırası nasıl olmalıdır?
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 max-w-[980px] w-full">
          <div className={`rounded-2xl border-2 p-5 text-center shadow-sm ${c1 ? 'bg-[#ECFDF5] border-[#047857]' : 'bg-[#FAF6EE] border-[#D6CCB8]'}`}>
            <div className="text-[17px] font-extrabold text-[#047857]">{c1 ? '1. SIRA' : '?'}</div>
            <div className="text-[24px] font-black text-[#0F2544] mt-2">
              {c1 ? 'Büyük Taarruz' : 'Mudanya Ateşkesi'}
            </div>
            {c1 && <div className="text-[18px] font-bold text-slate-700 mt-1">Ağustos 1922</div>}
          </div>
          <div className={`rounded-2xl border-2 p-5 text-center shadow-sm ${c2 ? 'bg-[#ECFDF5] border-[#047857]' : 'bg-[#FAF6EE] border-[#D6CCB8]'}`}>
            <div className="text-[17px] font-extrabold text-[#047857]">{c2 ? '2. SIRA' : '?'}</div>
            <div className="text-[24px] font-black text-[#0F2544] mt-2">
              {c2 ? 'Mudanya Ateşkesi' : 'Lozan Antlaşması'}
            </div>
            {c2 && <div className="text-[18px] font-bold text-slate-700 mt-1">Ekim 1922</div>}
          </div>
          <div className={`rounded-2xl border-2 p-5 text-center shadow-sm ${c3 ? 'bg-[#ECFDF5] border-[#047857]' : 'bg-[#FAF6EE] border-[#D6CCB8]'}`}>
            <div className="text-[17px] font-extrabold text-[#047857]">{c3 ? '3. SIRA' : '?'}</div>
            <div className="text-[24px] font-black text-[#0F2544] mt-2">
              {c3 ? 'Lozan Antlaşması' : 'Büyük Taarruz'}
            </div>
            {c3 && <div className="text-[18px] font-bold text-slate-700 mt-1">Temmuz 1923</div>}
          </div>
        </div>

        <div className="mt-1">
          {!c1 ? (
            <ThinkTimerPill
              label={cThink ? 'Düşünme Süresi' : 'Olayları İncele'}
              value={Math.max(1, Math.ceil((1 - pThink) * 3))}
              progress={cThink ? pThink : 0}
            />
          ) : (
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#047857] text-white text-[20px] font-black shadow-md">
              <CheckCircle2 className="w-6 h-6" /> Büyük Taarruz → Mudanya → Lozan
            </div>
          )}
        </div>
      </div>
    </BatiSceneShell>
  );
}

// ── SAHNE 48: Büyük Kapanış ─────────────────────────────────────────────────
export function BatiScene48Kapanis(props: PreviewSceneProps) {
  const c1 = hasReachedCue(props, 'Düzenli ordu kuruldu', 0.22);
  const c2 = hasReachedCue(props, 'Sakarya’da büyük bir savunma', 0.44);
  const c3 = hasReachedCue(props, 'Büyük Taarruz', 0.62);
  const c4 = hasReachedCue(props, 'Mudanya ve Lozan', 0.76);
  const c5 = hasReachedCue(props, 'Bağımsızlık, milletin', props.progress, 0.88);

  return (
    <BatiSceneShell
      ariaLabel="Bağımsızlığa Giden Yol - Kapanış"
      eyebrow="Kapanış"
      title="Bağımsızlığa Giden Yol"
      rightTag="Bir Milletin Mücadelesi"
      thumbnail={props.thumbnail}
      cameraProgress={props.progress}
      cameraPreset="zoom-out"
    >
      <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 h-full min-h-0 overflow-hidden items-center">
        <div className="col-span-7 relative min-h-0 h-full overflow-hidden rounded-2xl border border-[#D6CCB8] bg-[#D3E5F2] shadow-sm">
          <AnatoliaAtlasMap centerLon={34.5} centerLat={39.1} zoom={4.5}>
            <MapPin lon={30.14} lat={39.81} centerLon={34.5} centerLat={39.1} zoom={4.5} label="İnönü" t={c1 ? 1 : 0.3} color={BC_COLORS.teal} dyLabel={-22} />
            <MapPin lon={32.15} lat={39.58} centerLon={34.5} centerLat={39.1} zoom={4.5} label="Sakarya" t={c2 ? 1 : 0.25} color={BC_COLORS.navy} dyLabel={28} />
            <MapPin lon={29.98} lat={38.85} centerLon={34.5} centerLat={39.1} zoom={4.5} label="Dumlupınar" t={c3 ? 1 : 0.2} color={BC_COLORS.crimson} dyLabel={26} />
            <MapPin lon={27.14} lat={38.42} centerLon={34.5} centerLat={39.1} zoom={4.5} label="İzmir" t={c3 ? 1 : 0.2} color={BC_COLORS.amber} anchor="start" dyLabel={-22} />
            <MapPin lon={28.88} lat={40.37} centerLon={34.5} centerLat={39.1} zoom={4.5} label="Mudanya" t={c4 ? 1 : 0.2} color={BC_COLORS.success} anchor="start" dyLabel={-22} />
          </AnatoliaAtlasMap>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <CueCard visible={c1} t={cueProgress(props, 'Düzenli ordu kuruldu', 0.22, 0.36)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-4 py-3 flex items-center gap-3">
              <Shield className="w-7 h-7 text-[#0F766E] shrink-0" />
              <div className="text-[19px] font-black text-[#0F2544]">Düzenli Ordu ve Millî Dayanışma</div>
            </div>
          </CueCard>
          <CueCard visible={c2} t={cueProgress(props, 'Sakarya’da büyük bir savunma', 0.44, 0.56)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-4 py-3 flex items-center gap-3">
              <Flag className="w-7 h-7 text-[#B45309] shrink-0" />
              <div className="text-[19px] font-black text-[#0F2544]">Sakarya Zaferi</div>
            </div>
          </CueCard>
          <CueCard visible={c3} t={cueProgress(props, 'Büyük Taarruz', 0.62, 0.74)}>
            <div className="rounded-xl bg-white border border-[#D6CCB8] px-4 py-3 flex items-center gap-3">
              <Award className="w-7 h-7 text-[#991B1B] shrink-0" />
              <div className="text-[19px] font-black text-[#0F2544]">Büyük Taarruz</div>
            </div>
          </CueCard>
          <CueCard visible={c4} t={cueProgress(props, 'Mudanya ve Lozan', 0.76, 0.86)}>
            <div className="rounded-xl bg-[#ECFDF5] border border-emerald-300 px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#047857] shrink-0" />
              <div className="text-[19px] font-black text-[#064E3B]">Mudanya & Lozan Barışı</div>
            </div>
          </CueCard>
          <CueCard visible={c5} t={cueProgress(props, 'Bağımsızlık, milletin', props.progress, 0.88, 0.99)}>
            <div className="rounded-2xl bg-[#0F2544] text-white p-4 shadow-md text-center">
              <div className="text-[20px] font-black">
                Bağımsızlık, milletin ortak kararlılığıyla kazanıldı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </BatiSceneShell>
  );
}
