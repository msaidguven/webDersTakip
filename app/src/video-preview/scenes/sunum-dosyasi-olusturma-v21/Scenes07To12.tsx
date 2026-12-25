'use client';

import React from 'react';
import {
  AlignCenter,
  CheckCircle2,
  Film,
  Image as ImageIcon,
  Search,
  Shapes,
  SpellCheck,
  Table,
  Type,
  Volume2,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import { cueStage, easeInOutCubic, easeOutCubic, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, SampleGeoGraphic, useV21Sfx, V21_COLORS } from './shared';

/**
 * s07 — interface-simulation
 * Metin Kutusu, sade metin, bu derste önerilen 32/24 punto, hiyerarşi.
 */
export function S07MetinPuntoScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Metin Kutusu aracını', fallbackProgress: 0.16 },
    { phrase: 'kısa ve öz', fallbackProgress: 0.42 },
    { phrase: 'en az 32', fallbackProgress: 0.66 },
    { phrase: 'yaklaşık 24', fallbackProgress: 0.84 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'tick', 0.2);

  const boxDrawn = stage >= 1;
  const simplified = stage >= 2;
  const titlePt = stage >= 3 ? 34 : 22;
  const bodyPt = stage >= 4 ? 22 : 18;

  let cursorX = 240;
  let cursorY = 175;
  let clicking = false;
  if (stage === 1) {
    cursorX = lerp(240, 560, easeOutCubic(stageProgress));
    cursorY = lerp(175, 310, easeOutCubic(stageProgress));
    clicking = stageProgress < 0.35;
  } else if (stage >= 3) {
    cursorX = lerp(560, 790, easeOutCubic(stage === 3 ? stageProgress : 1));
    cursorY = 175;
    clicking = stageProgress > 0.3 && stageProgress < 0.6;
  }

  return (
    <BilisimStage
      ariaLabel="Metin kutusu, sade metin ve punto hiyerarşisi"
      title="Kısa metin, büyük punto"
      caption="Ekle → Metin Kutusu  |  Bu derste: Başlık ≥ 32 pt · İçerik ~ 24 pt"
      thumbnail={props.thumbnail}
    >
      <div
        className="absolute left-[110px] right-[110px] top-[148px] h-[335px] rounded-2xl bg-white border shadow-md overflow-hidden flex flex-col"
        style={{ borderColor: V21_COLORS.borderStrong }}
      >
        {/* Editor Toolbar */}
        <div className="h-[54px] px-6 border-b bg-slate-50 flex items-center justify-between" style={{ borderColor: V21_COLORS.border }}>
          <div className="flex items-center gap-3">
            <span className="text-[18px] font-bold text-slate-500">Ekle</span>
            <div
              className="px-3.5 py-1.5 rounded-lg border flex items-center gap-2 font-bold text-[18px]"
              style={{
                backgroundColor: boxDrawn ? V21_COLORS.accentSoft : '#FFFFFF',
                borderColor: boxDrawn ? V21_COLORS.accent : V21_COLORS.border,
                color: boxDrawn ? V21_COLORS.accent : V21_COLORS.text,
              }}
            >
              <Type size={18} />
              <span>Metin Kutusu</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[18px] font-bold">
            <span className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700">
              Başlık: {stage >= 3 ? '32+ pt' : '22 pt'}
            </span>
            <span className="px-3 py-1 rounded-lg bg-sky-50 text-sky-700">
              İçerik: {stage >= 4 ? '~24 pt' : '18 pt'}
            </span>
          </div>
        </div>

        {/* Slide Canvas */}
        <div className="flex-1 p-8 flex items-center justify-center bg-slate-50/50">
          <div
            className="w-[760px] h-[220px] rounded-xl bg-white border-2 border-dashed p-6 flex flex-col justify-center gap-3"
            style={{
              borderColor: boxDrawn ? V21_COLORS.accent : V21_COLORS.borderStrong,
              opacity: boxDrawn ? 1 : 0.35,
            }}
          >
            <div
              className="font-black text-slate-900 leading-tight"
              style={{ fontSize: titlePt }}
            >
              Geri Dönüşüm Adımları
            </div>

            {!simplified ? (
              <p className="text-[18px] text-slate-500 leading-snug">
                Okulumuzda kâğıt, plastik ve cam atıkları ayrı kutularda toplamak doğayı korumaya yardımcı olur ve enerji tasarrufu sağlar...
              </p>
            ) : (
              <ul className="space-y-1.5 font-bold text-slate-700" style={{ fontSize: bodyPt }}>
                <li>• Kâğıtları mavi kutuya ayır</li>
                <li>• Plastik şişeleri sıkıştır</li>
                <li>• Camları ayrı topla</li>
              </ul>
            )}
          </div>
        </div>
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={clicking} opacity={props.thumbnail ? 0 : 1} />
    </BilisimStage>
  );
}

/**
 * s08 — macro-focus
 * Yazı tipleri, en fazla iki tip, Türkçe karakter (ç ğ ı İ ö ş ü), yazım denetimi, gözle kontrol.
 */
export function S08YaziTipiDenetimScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Türkçe karakterleri', fallbackProgress: 0.16 },
    { phrase: 'en fazla iki', fallbackProgress: 0.44 },
    { phrase: 'yazım denetimini', fallbackProgress: 0.68 },
    { phrase: 'kendi gözünle', fallbackProgress: 0.86 },
  ]);

  useV21Sfx(stage === 3, props.isPlaying, 'victory', 0.2);

  const zoom = stage === 1 ? lerp(1, 1.12, easeOutCubic(stageProgress)) : stage >= 2 ? 1 : 1;
  const fixedSpelling = stage >= 3;
  const scanX = stage >= 4 ? lerp(140, 960, easeInOutCubic(stageProgress)) : -100;

  return (
    <BilisimStage
      ariaLabel="Türkçe karakterler ve yazım denetimi"
      title="Yazını kontrol et"
      tag="En fazla 2 yazı tipi"
      caption="ç ğ ı İ ö ş ü  |  Yazım denetimi + gözle son kontrol"
      thumbnail={props.thumbnail}
    >
      <div
        className="absolute left-[110px] right-[110px] top-[156px] h-[315px] rounded-2xl bg-white border shadow-md p-8 flex flex-col justify-between overflow-hidden"
        style={{
          borderColor: V21_COLORS.borderStrong,
          transform: `scale(${zoom.toFixed(3)})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Top Row: Turkish chars + max 2 fonts */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'].map((ch) => (
              <span
                key={ch}
                className="w-11 h-11 rounded-xl border flex items-center justify-center text-[24px] font-black"
                style={{
                  backgroundColor: stage >= 1 ? V21_COLORS.infoSoft : '#F8FAFC',
                  borderColor: stage >= 1 ? V21_COLORS.info : V21_COLORS.border,
                  color: V21_COLORS.text,
                }}
              >
                {ch}
              </span>
            ))}
          </div>

          <div
            className="px-4 py-2 rounded-xl border font-bold text-[19px]"
            style={{
              backgroundColor: stage >= 2 ? V21_COLORS.accentSoft : '#F8FAFC',
              borderColor: stage >= 2 ? V21_COLORS.accent : V21_COLORS.border,
              color: stage >= 2 ? V21_COLORS.accent : V21_COLORS.muted,
            }}
          >
            Başlık + Metin = 2 yazı tipi
          </div>
        </div>

        {/* Center Sentence undergoing spellcheck */}
        <div className="relative py-6 px-6 rounded-xl bg-slate-50 border flex items-center justify-between" style={{ borderColor: V21_COLORS.border }}>
          <div className="text-[36px] font-extrabold tracking-tight text-slate-900">
            Çevremizi{' '}
            <span
              className={fixedSpelling ? 'text-emerald-700' : 'text-rose-600 underline decoration-wavy decoration-rose-500'}
            >
              {fixedSpelling ? 'korumak' : 'korumk'}
            </span>{' '}
            <span
              className={fixedSpelling ? 'text-emerald-700' : 'text-rose-600 underline decoration-wavy decoration-rose-500'}
            >
              {fixedSpelling ? 'için' : 'içni'}
            </span>
          </div>

          <div
            className="px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-[19px]"
            style={{
              backgroundColor: fixedSpelling ? V21_COLORS.successSoft : V21_COLORS.errorSoft,
              color: fixedSpelling ? V21_COLORS.success : V21_COLORS.error,
            }}
          >
            <SpellCheck size={22} />
            <span>{fixedSpelling ? 'Düzeltildi' : 'Yazım hatası'}</span>
          </div>

          {/* Eye scan line */}
          {stage >= 4 && (
            <div
              className="absolute top-0 bottom-0 w-1 rounded-full"
              style={{
                left: scanX - 110,
                backgroundColor: V21_COLORS.accent,
                boxShadow: '0 0 14px rgba(79,70,229,0.55)',
              }}
            />
          )}
        </div>

        <div className="flex items-center justify-between text-[18px] font-semibold text-slate-600">
          <span>Türkçe uyumlu: Arial, Calibri, Verdana, Tahoma</span>
          {stage >= 4 && (
            <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
              <CheckCircle2 size={19} /> Gözle kontrol tamam
            </span>
          )}
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s09 — interface-simulation
 * Fotoğraf, şekil, tablo, ses, video; Ekle menüsü; hizalama; taşma/kapatma yok.
 */
export function S09MedyaEklemeScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Fotoğraf, şekil, tablo', fallbackProgress: 0.14 },
    { phrase: 'Hizalama araçlarıyla', fallbackProgress: 0.48 },
    { phrase: 'kenardan taşmasın', fallbackProgress: 0.70 },
    { phrase: 'yazıların üstünü', fallbackProgress: 0.86 },
  ]);

  useV21Sfx(stage === 2, props.isPlaying, 'whoosh', 0.2);

  const mediaItems = [
    { label: 'Fotoğraf', Icon: ImageIcon },
    { label: 'Şekil', Icon: Shapes },
    { label: 'Tablo', Icon: Table },
    { label: 'Ses', Icon: Volume2 },
    { label: 'Video', Icon: Film },
  ];

  // Image starts overlapping text & overflowing edge, then aligns cleanly to the right
  const alignedT = stage >= 2 ? easeInOutCubic(stage === 2 ? stageProgress : 1) : 0;
  const imgX = lerp(310, 495, alignedT);
  const imgY = lerp(55, 22, alignedT);

  const cursorX = stage <= 1 ? lerp(170, 560, easeOutCubic(stageProgress)) : lerp(560, 720, alignedT);
  const cursorY = stage <= 1 ? 182 : 270;

  return (
    <BilisimStage
      ariaLabel="Ekle menüsü ve medya hizalama"
      title="Slayda çoklu ortam ekle"
      caption="Ekle  |  Hizala  |  Kenardan taşma ve yazı kapatma yok"
      thumbnail={props.thumbnail}
    >
      <div
        className="absolute left-[110px] right-[110px] top-[148px] h-[335px] rounded-2xl bg-white border shadow-md overflow-hidden flex flex-col"
        style={{ borderColor: V21_COLORS.borderStrong }}
      >
        {/* Insert ribbon */}
        <div className="h-[58px] px-6 border-b bg-slate-50 flex items-center gap-3" style={{ borderColor: V21_COLORS.border }}>
          <span className="text-[18px] font-black text-indigo-700 mr-2">Ekle:</span>
          {mediaItems.map(({ label, Icon }, idx) => {
            const active = stage === 1 && stageProgress * mediaItems.length >= idx;
            return (
              <div
                key={label}
                className="px-3 py-1.5 rounded-lg border flex items-center gap-1.5 text-[18px] font-bold"
                style={{
                  backgroundColor: active ? V21_COLORS.accentSoft : '#FFFFFF',
                  borderColor: active ? V21_COLORS.accent : V21_COLORS.border,
                  color: active ? V21_COLORS.accent : V21_COLORS.text,
                }}
              >
                <Icon size={17} />
                <span>{label}</span>
              </div>
            );
          })}
          <div
            className="ml-auto px-3 py-1.5 rounded-lg border flex items-center gap-1.5 text-[18px] font-bold"
            style={{
              backgroundColor: stage >= 2 ? V21_COLORS.successSoft : '#FFFFFF',
              borderColor: stage >= 2 ? V21_COLORS.success : V21_COLORS.border,
              color: stage >= 2 ? V21_COLORS.success : V21_COLORS.muted,
            }}
          >
            <AlignCenter size={17} />
            <span>Hizala</span>
          </div>
        </div>

        {/* Slide area */}
        <div className="relative flex-1 p-7 bg-slate-50/40 overflow-hidden">
          <div className="w-[380px] space-y-3">
            <div className="text-[28px] font-black text-slate-900">Enerji Tasarrufu</div>
            <p className="text-[20px] font-semibold text-slate-700 leading-snug">
              Gereksiz ışıkları kapatmak elektrik tüketimini azaltır.
            </p>
          </div>

          {/* Alignment guide lines */}
          {stage >= 2 && (
            <>
              <div className="absolute top-3 bottom-3 left-[485px] border-l-2 border-dashed border-sky-400" />
              <div className="absolute left-6 right-6 top-[22px] border-t-2 border-dashed border-sky-400" />
            </>
          )}

          {/* Media object moving into clean position */}
          <div
            className="absolute rounded-xl shadow-md"
            style={{
              left: imgX,
              top: imgY,
            }}
          >
            <SampleGeoGraphic width={250} height={175} tint={V21_COLORS.info} />
          </div>
        </div>
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={stage === 2} opacity={props.thumbnail ? 0 : 1} />
    </BilisimStage>
  );
}

/**
 * s10 — spatial-transformation
 * En-boy oranı: kenar tutamacı (oval) -> geri al -> köşe tutamacı (oranı koru) -> bulanıklık.
 */
export function S10EnBoyOraniScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'yan kenarından', fallbackProgress: 0.16 },
    { phrase: 'Daire ovale', fallbackProgress: 0.34 },
    { phrase: 'Köşe tutamacından', fallbackProgress: 0.56 },
    { phrase: 'bulanıklaştırabilir', fallbackProgress: 0.82 },
  ]);

  useV21Sfx(stage === 2, props.isPlaying, 'impact', 0.22);
  useV21Sfx(stage === 3, props.isPlaying, 'victory', 0.2);

  let stretchX = 1;
  let scaleBoth = 1;
  let blurPx = 0;

  if (stage === 1) {
    stretchX = lerp(1, 1.55, easeOutCubic(stageProgress));
  } else if (stage === 2) {
    stretchX = lerp(1.55, 1, easeInOutCubic(stageProgress));
  } else if (stage === 3) {
    scaleBoth = lerp(1, 1.24, easeOutCubic(stageProgress));
  } else if (stage >= 4) {
    scaleBoth = 1.24;
    blurPx = lerp(0, 4.5, easeOutCubic(stageProgress));
  }

  return (
    <BilisimStage
      ariaLabel="Görsel boyutlandırmada en-boy oranı"
      title="Köşeden mi, kenardan mı?"
      caption="Kenar: oran bozulur  |  Köşe: oranı koru (aşırı büyütme bulanıklaştırır)"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[150px] h-[335px] flex items-center justify-center gap-12">
        {/* Main interactive geometric graphic */}
        <div
          className="relative rounded-2xl bg-white border-2 p-4 shadow-md flex items-center justify-center"
          style={{
            borderColor: stage === 1 || stage === 2 ? V21_COLORS.error : stage === 3 ? V21_COLORS.success : V21_COLORS.warning,
            transform: `scale(${scaleBoth.toFixed(2)})`,
          }}
        >
          <SampleGeoGraphic width={260} height={180} stretchX={stretchX} blurPx={blurPx} tint={V21_COLORS.accent} />

          {/* Corner handles */}
          <span
            className="absolute -top-2 -left-2 w-4 h-4 rounded-sm border-2 bg-white"
            style={{ borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.accent }}
          />
          <span
            className="absolute -top-2 -right-2 w-4 h-4 rounded-sm border-2 bg-white"
            style={{ borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.accent }}
          />
          <span
            className="absolute -bottom-2 -left-2 w-4 h-4 rounded-sm border-2 bg-white"
            style={{ borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.accent }}
          />
          <span
            className="absolute -bottom-2 -right-2 w-4 h-4 rounded-sm border-2 bg-white"
            style={{
              borderColor: stage >= 3 ? V21_COLORS.success : V21_COLORS.accent,
              backgroundColor: stage === 3 ? V21_COLORS.success : '#FFFFFF',
            }}
          />

          {/* Side handle */}
          <span
            className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-6 rounded-sm border-2"
            style={{
              borderColor: stage === 1 || stage === 2 ? V21_COLORS.error : V21_COLORS.borderStrong,
              backgroundColor: stage === 1 || stage === 2 ? V21_COLORS.error : '#FFFFFF',
            }}
          />
        </div>

        {/* Status panel on right */}
        <div className="w-[340px] space-y-3">
          <div
            className="p-4 rounded-xl border bg-white shadow-sm"
            style={{ borderColor: stage === 1 || stage === 2 ? V21_COLORS.error : V21_COLORS.border }}
          >
            <div className="text-[19px] font-black text-rose-600">Yan kenar tutamacı</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">Daire ovale dönüşür, şekil sündürülür.</div>
          </div>

          <div
            className="p-4 rounded-xl border bg-white shadow-sm"
            style={{ borderColor: stage === 3 ? V21_COLORS.success : V21_COLORS.border }}
          >
            <div className="text-[19px] font-black text-emerald-700">Köşe + oranı koru</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">Genişlik ve yükseklik birlikte büyür.</div>
          </div>

          {stage >= 4 && (
            <div className="p-3.5 rounded-xl border border-amber-300 bg-amber-50 flex items-center gap-2 text-[18px] font-bold text-amber-800">
              <Search size={19} />
              <span>Küçük görseli aşırı büyütmek bulanıklaştırır</span>
            </div>
          )}
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s11 — before-after
 * Şekille gruplama, tabloyla sayısal veri ('Örnek veri' etiketi zorunlu).
 */
export function S11SekilTabloScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'şekillerle gruplayabiliriz', fallbackProgress: 0.25 },
    { phrase: 'tabloyla düzenleriz', fallbackProgress: 0.55 },
    { phrase: 'örnek sayıları', fallbackProgress: 0.78 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 2, props.isPlaying, 'tick', 0.2, 1.12);

  const grouped = stage >= 1;
  const tabled = stage >= 2;
  const showNumbers = stage >= 3;

  return (
    <BilisimStage
      ariaLabel="Şekil ile gruplama ve tablo ile veri düzenleme"
      title="Grupla ve düzenle"
      tag="Örnek veri"
      caption="Şekiller kavramları gruplar; tablo sayısal verileri düzenler"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[156px] h-[310px] grid grid-cols-2 gap-10">
        {/* Left: Shape grouping */}
        <div className="rounded-2xl bg-white border p-6 shadow-sm flex flex-col justify-between" style={{ borderColor: V21_COLORS.border }}>
          <div className="text-[22px] font-extrabold text-slate-900">1. Şekille Gruplama</div>
          <div className="flex items-center justify-center gap-6 flex-1">
            <div
              className="w-[180px] h-[140px] rounded-2xl border-2 flex flex-col items-center justify-center gap-2"
              style={{
                backgroundColor: grouped ? V21_COLORS.infoSoft : '#F8FAFC',
                borderColor: grouped ? V21_COLORS.info : V21_COLORS.border,
                transform: `translateY(${grouped ? '0px' : '12px'})`,
              }}
            >
              <span className="text-[22px] font-black text-sky-900">Kâğıt</span>
              <span className="text-[18px] font-semibold text-sky-700">Mavi kutu</span>
            </div>
            <div
              className="w-[180px] h-[140px] rounded-2xl border-2 flex flex-col items-center justify-center gap-2"
              style={{
                backgroundColor: grouped ? V21_COLORS.warningSoft : '#F8FAFC',
                borderColor: grouped ? V21_COLORS.warning : V21_COLORS.border,
                transform: `translateY(${grouped ? '0px' : '-12px'})`,
              }}
            >
              <span className="text-[22px] font-black text-amber-900">Plastik</span>
              <span className="text-[18px] font-semibold text-amber-700">Sarı kutu</span>
            </div>
          </div>
        </div>

        {/* Right: Data table with 'Örnek veri' label */}
        <div className="rounded-2xl bg-white border p-6 shadow-sm flex flex-col justify-between" style={{ borderColor: V21_COLORS.border }}>
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">2. Tablo ile Düzenleme</span>
            <span className="px-3 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[18px] font-bold">
              Örnek veri
            </span>
          </div>

          <div
            className="rounded-xl border overflow-hidden my-auto"
            style={{
              borderColor: tabled ? V21_COLORS.accent : V21_COLORS.border,
              opacity: tabled ? 1 : 0.35,
            }}
          >
            <div className="grid grid-cols-2 bg-indigo-600 text-white font-bold text-[19px] px-5 py-2.5">
              <span>Atık Türü</span>
              <span className="text-right">Adet (Örnek)</span>
            </div>
            <div className="grid grid-cols-2 px-5 py-3 border-t text-[20px] font-bold text-slate-800 bg-white" style={{ borderColor: V21_COLORS.border }}>
              <span>Kâğıt</span>
              <span className="text-right text-indigo-700">{showNumbers ? '12' : '—'}</span>
            </div>
            <div className="grid grid-cols-2 px-5 py-3 border-t text-[20px] font-bold text-slate-800 bg-slate-50" style={{ borderColor: V21_COLORS.border }}>
              <span>Plastik</span>
              <span className="text-right text-indigo-700">{showNumbers ? '8' : '—'}</span>
            </div>
          </div>

          <div className="text-[18px] font-semibold text-slate-500">
            * Değerler örnek sınıf verisidir
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s12 — spatial-transformation
 * Geçiş (slaytlar arası) vs Animasyon (nesne hareketi) + dikkat yönetimi.
 */
export function S12GecisAnimasyonScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'geçiş denir', fallbackProgress: 0.25 },
    { phrase: 'verilen hareket ise', fallbackProgress: 0.56 },
    { phrase: 'anlattıkça gelirse', fallbackProgress: 0.78 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'whoosh', 0.2);

  // Stage 0-1: entire slide slides left; Stage 2-3: slide stays still, inner objects animate
  const slideOffset = stage <= 1 ? lerp(0, -180, easeInOutCubic(stageProgress)) : -180;
  const objMoved = stage >= 2;
  const bulletsShown = stage >= 3 ? Math.min(3, Math.floor(stageProgress * 3) + 1) : 0;

  return (
    <BilisimStage
      ariaLabel="Slayt geçişi ve nesne animasyonu farkı"
      title="Geçiş mi, animasyon mu?"
      caption="Geçiş: slaytlar arası  |  Animasyon: slayt içindeki nesneler"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[152px] h-[325px] grid grid-cols-2 gap-10">
        {/* Left: Transition */}
        <div
          className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between overflow-hidden"
          style={{ borderColor: stage <= 1 ? V21_COLORS.accent : V21_COLORS.border }}
        >
          <div className="text-[22px] font-black text-indigo-700">Geçiş (Slayt → Slayt)</div>
          <div className="relative h-[185px] overflow-hidden rounded-xl bg-slate-100 border flex items-center" style={{ borderColor: V21_COLORS.border }}>
            <div className="flex gap-4 px-4" style={{ transform: `translateX(${slideOffset.toFixed(1)}px)` }}>
              <div className="w-[210px] h-[135px] rounded-xl bg-white border p-4 shrink-0 shadow-sm flex flex-col justify-center">
                <div className="text-[20px] font-black text-slate-800">Slayt 1</div>
                <div className="h-2.5 w-28 bg-slate-200 rounded mt-2" />
              </div>
              <div className="w-[210px] h-[135px] rounded-xl bg-indigo-50 border-2 border-indigo-400 p-4 shrink-0 shadow-sm flex flex-col justify-center">
                <div className="text-[20px] font-black text-indigo-900">Slayt 2</div>
                <div className="h-2.5 w-28 bg-indigo-200 rounded mt-2" />
              </div>
            </div>
          </div>
          <div className="text-[18px] font-semibold text-slate-600">Tüm slayt ekrandan kayar</div>
        </div>

        {/* Right: Object Animation + Attention Management */}
        <div
          className="rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between"
          style={{ borderColor: objMoved ? V21_COLORS.success : V21_COLORS.border }}
        >
          <div className="text-[22px] font-black text-emerald-700">Animasyon (İç Nesneler)</div>
          <div className="h-[185px] rounded-xl bg-slate-50 border p-5 flex items-center justify-between gap-4" style={{ borderColor: V21_COLORS.border }}>
            <div className="space-y-2.5 flex-1">
              {['1. Başlık', '2. Örnek', '3. Sonuç'].map((item, idx) => {
                const visible = bulletsShown > idx;
                return (
                  <div
                    key={item}
                    className="px-3.5 py-1.5 rounded-lg bg-white border font-bold text-[19px]"
                    style={{
                      borderColor: visible ? V21_COLORS.success : V21_COLORS.border,
                      opacity: visible ? 1 : 0.2,
                      transform: `translateX(${visible ? '0px' : '-14px'})`,
                    }}
                  >
                    {item}
                  </div>
                );
              })}
            </div>
            <div
              className="w-16 h-16 rounded-2xl bg-emerald-500 shadow-md shrink-0"
              style={{
                transform: `translateY(${objMoved ? '-10px' : '16px'}) scale(${objMoved ? '1.08' : '0.9'})`,
              }}
            />
          </div>
          <div className="text-[18px] font-semibold text-slate-600">Maddeler anlattıkça sırayla açılır</div>
        </div>
      </div>
    </BilisimStage>
  );
}
