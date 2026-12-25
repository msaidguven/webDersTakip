'use client';

import React from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderSync,
  HardDrive,
  Lock,
  PlusSquare,
  Search,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import { cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, SampleGeoGraphic, ThinkTimerBar, useV21Sfx, V21_COLORS } from './shared';

/**
 * s13 — before-after
 * Ölçülü efekt: slayt içi kelimeler kısa süre döner (kötü örnek), sonra sade düzene geçer.
 */
export function S13OlculuEfektScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'takla atsaydı', fallbackProgress: 0.16 },
    { phrase: 'daha kaliteli yapmaz', fallbackProgress: 0.44 },
    { phrase: 'asıl mesajı', fallbackProgress: 0.66 },
    { phrase: 'Az sayıda, sade', fallbackProgress: 0.84 },
  ]);

  useV21Sfx(stage === 1, props.isPlaying, 'whoosh', 0.2);

  const isSpinning = stage === 1;
  const spinDeg = isSpinning ? Math.round(easeInOutCubic(stageProgress) * 360) : 0;
  const calm = stage >= 4;

  const words = ['Geri', 'Dönüşüm', 'Doğayı', 'Korur'];

  return (
    <BilisimStage
      ariaLabel="Ölçülü animasyon kullanımı"
      title="Daha çok efekt, daha iyi mi?"
      tag={calm ? 'Ölçülü' : 'Aşırı'}
      caption="Efekt süs değil, dikkati yönlendirme aracıdır"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[130px] right-[130px] top-[154px] h-[320px] rounded-2xl bg-white border-2 shadow-md p-8 flex flex-col justify-between" style={{ borderColor: calm ? V21_COLORS.success : V21_COLORS.borderStrong }}>
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-black text-slate-900">Slayt Penceresi</span>
          <span
            className="px-3.5 py-1 rounded-full text-[18px] font-bold"
            style={{
              backgroundColor: calm ? V21_COLORS.successSoft : V21_COLORS.errorSoft,
              color: calm ? V21_COLORS.success : V21_COLORS.error,
            }}
          >
            {calm ? 'Az ve sade efekt' : 'Aşırı hareket gözü yorar'}
          </span>
        </div>

        <div className="flex items-center justify-center gap-6 my-auto">
          {words.map((w, idx) => {
            const localRot = isSpinning ? spinDeg * (idx % 2 === 0 ? 1 : -1) : 0;
            const offsetY = calm ? 0 : isSpinning ? Number((Math.sin(stageProgress * Math.PI * 2 + idx) * 14).toFixed(2)) : 0;
            return (
              <div
                key={w}
                className="px-5 py-3 rounded-xl border-2 font-black text-[26px] shadow-sm"
                style={{
                  backgroundColor: calm ? V21_COLORS.accentSoft : '#FFFBEB',
                  borderColor: calm ? V21_COLORS.accent : V21_COLORS.warning,
                  color: V21_COLORS.text,
                  transform: `translateY(${offsetY.toFixed(2)}px) rotate(${localRot}deg)`,
                }}
              >
                {w}
              </div>
            );
          })}
        </div>

        <div className="text-[19px] font-bold text-slate-600 text-center">
          {calm ? 'Tek benzer hareketle mesaj net okunur' : 'Sürekli dönen kelimeler asıl mesajı gizler'}
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s14 — process-flow
 * Telif hakkı, lisans kontrolü, Kamu malı, Creative Commons (koşullara uy), kişisel fotoğrafta izin.
 */
export function S14TelifLisansScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'serbestçe kopyalanamaz', fallbackProgress: 0.14 },
    { phrase: 'Önce lisansı', fallbackProgress: 0.36 },
    { phrase: 'Kamu malı', fallbackProgress: 0.56 },
    { phrase: 'koşullarına uymalısın', fallbackProgress: 0.74 },
    { phrase: 'iznini de al', fallbackProgress: 0.88 },
  ]);

  useV21Sfx(stage === 2, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 5, props.isPlaying, 'impact', 0.2);

  const paths = [
    {
      title: 'Kamu malı',
      desc: 'Serbest kullanım',
      active: stage >= 3,
      color: V21_COLORS.success,
      bg: V21_COLORS.successSoft,
    },
    {
      title: 'Creative Commons',
      desc: 'Atıf / ticari / değiştirme koşullarına uy',
      active: stage >= 4,
      color: V21_COLORS.info,
      bg: V21_COLORS.infoSoft,
    },
    {
      title: 'Kişisel fotoğraf',
      desc: 'Tanınan kişilerden izin al',
      active: stage >= 5,
      color: V21_COLORS.accent,
      bg: V21_COLORS.accentSoft,
    },
  ];

  return (
    <BilisimStage
      ariaLabel="Telif hakkı ve lisans kontrol akışı"
      title="Bu resmi kullanabilir miyim?"
      tag="Kaynak ≠ İzin"
      caption="Önce lisansı kontrol et; Creative Commons'ta koşullara uy"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[84px] right-[84px] top-[156px] h-[315px] flex items-center gap-8">
        {/* Left: Locked image -> License gate */}
        <div className="w-[300px] h-full rounded-2xl bg-white border p-5 shadow-sm flex flex-col justify-between shrink-0" style={{ borderColor: V21_COLORS.border }}>
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">İnternet Görseli</span>
            {stage >= 2 ? <Unlock size={22} color={V21_COLORS.info} /> : <Lock size={22} color={V21_COLORS.error} />}
          </div>
          <SampleGeoGraphic width={250} height={140} tint={V21_COLORS.info} />
          <div
            className="px-4 py-2 rounded-xl border flex items-center gap-2 font-bold text-[18px]"
            style={{
              backgroundColor: stage >= 2 ? V21_COLORS.infoSoft : V21_COLORS.errorSoft,
              borderColor: stage >= 2 ? V21_COLORS.info : V21_COLORS.error,
              color: stage >= 2 ? V21_COLORS.info : V21_COLORS.error,
            }}
          >
            <ShieldCheck size={19} />
            <span>{stage >= 2 ? 'Lisans kontrol edildi' : 'İzinsiz kopyalanamaz'}</span>
          </div>
        </div>

        {/* Right: 3 legal pathways */}
        <div className="flex-1 flex flex-col justify-between h-full gap-4">
          {paths.map((p) => (
            <div
              key={p.title}
              className="flex-1 rounded-2xl border-2 px-6 flex items-center justify-between shadow-sm"
              style={{
                backgroundColor: p.active ? p.bg : '#FFFFFF',
                borderColor: p.active ? p.color : V21_COLORS.border,
              }}
            >
              <div>
                <div className="text-[22px] font-black" style={{ color: V21_COLORS.text }}>
                  {p.title}
                </div>
                <div className="text-[18px] font-semibold" style={{ color: V21_COLORS.muted }}>
                  {p.desc}
                </div>
              </div>
              {p.active && <CheckCircle2 size={26} color={p.color} />}
            </div>
          ))}
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s15 — interface-simulation
 * Sen Olsan etkinliği + 3-2-1 sayaç + Kaynakça slaydı oluşturma.
 */
export function S15KaynakcaScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Ne yaparsın', fallbackProgress: 0.20 },
    { phrase: 'Kullanım iznini', fallbackProgress: 0.38 },
    { phrase: 'kaynakça slaydı', fallbackProgress: 0.56 },
    { phrase: 'emeğe saygı', fallbackProgress: 0.80 },
  ]);

  const showAnswer = hasReachedCue(props, 'Kullanım iznini', 0.38);
  const timerActive = stage === 1 && !showAnswer;
  const slideAdded = stage >= 3;
  const linked = stage >= 4;

  useV21Sfx(showAnswer, props.isPlaying, 'victory', 0.22);

  const cursorX = stage === 2 ? lerp(250, 210, easeOutCubic(stageProgress)) : 520;
  const cursorY = stage === 2 ? 175 : 290;

  return (
    <BilisimStage
      ariaLabel="Kaynakça slaydı ekleme"
      title="Kaynağını göster"
      tag="Sen olsan?"
      caption="Kaynakça emeğe saygı gösterir ve bilgiyi doğrular"
      thumbnail={props.thumbnail}
    >
      <div
        className="absolute left-[110px] right-[110px] top-[148px] h-[335px] rounded-2xl bg-white border shadow-md overflow-hidden flex flex-col"
        style={{ borderColor: V21_COLORS.borderStrong }}
      >
        {/* Top bar */}
        <div className="h-[54px] px-6 border-b bg-slate-50 flex items-center justify-between" style={{ borderColor: V21_COLORS.border }}>
          <div
            className="px-3.5 py-1.5 rounded-lg border flex items-center gap-2 font-bold text-[18px]"
            style={{
              backgroundColor: slideAdded ? V21_COLORS.accentSoft : '#FFFFFF',
              borderColor: slideAdded ? V21_COLORS.accent : V21_COLORS.border,
              color: slideAdded ? V21_COLORS.accent : V21_COLORS.text,
            }}
          >
            <PlusSquare size={18} />
            <span>Yeni slayt: Kaynakça</span>
          </div>
          {showAnswer && (
            <span className="text-[18px] font-bold text-emerald-700">
              İzin kontrolü + sahip + adres
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 grid grid-cols-2 gap-8 items-center">
          <div className="rounded-xl border bg-slate-50 p-5 flex flex-col gap-3" style={{ borderColor: V21_COLORS.border }}>
            <div className="text-[20px] font-black text-slate-900">Görselin Kullanıldığı Slayt</div>
            <SampleGeoGraphic width={220} height={125} tint={V21_COLORS.info} />
            <div className="text-[18px] font-bold" style={{ color: showAnswer ? V21_COLORS.info : V21_COLORS.muted }}>
              {showAnswer ? 'Sahip: A. Yılmaz · İzinli' : 'Kaynak alanı boş'}
            </div>
          </div>

          <div
            className="rounded-xl border-2 p-5 flex flex-col gap-3"
            style={{
              backgroundColor: slideAdded ? V21_COLORS.accentSoft : '#F8FAFC',
              borderColor: slideAdded ? V21_COLORS.accent : V21_COLORS.border,
              opacity: slideAdded ? 1 : 0.4,
            }}
          >
            <div className="flex items-center gap-2 text-[22px] font-black text-indigo-900">
              <BookOpen size={20} />
              <span>Kaynakça (Son Slayt)</span>
            </div>
            <ul className="space-y-1.5 text-[18px] font-semibold text-slate-700">
              <li>• Site: ornek-adres.net/cevre</li>
              <li>• Kitap: 5. Sınıf Bilişim Ders Kitabı</li>
              <li>• Görsel: ornek-adres.net/gorsel-1</li>
            </ul>
            {linked && (
              <div className="text-[18px] font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 size={18} /> Kaynak ile görsel bağlandı
              </div>
            )}
          </div>
        </div>
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Sen olsan?" progress={stageProgress} />}
      <StagePointerCursor x={cursorX} y={cursorY} clicking={stage === 2} opacity={props.thumbnail || !showAnswer ? 0 : 1} />
    </BilisimStage>
  );
}

/**
 * s16 — knowledge-challenge
 * .pptx, .odp, .pdf sorusu + 3-2-1 sayaç + PDF cevabı (düzeni korur, ancak asla değiştirilemez değildir).
 */
export function S16FormatSorusuScene(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'hangisini gönderirsin', fallbackProgress: 0.24 },
    { phrase: 'Üç saniye düşün', fallbackProgress: 0.34 },
    { phrase: 'En uygun seçim PDF', fallbackProgress: 0.48 },
    { phrase: 'animasyonlar genellikle', fallbackProgress: 0.66 },
    { phrase: 'PPTX, Impress', fallbackProgress: 0.84 },
  ]);

  const showAnswer = hasReachedCue(props, 'En uygun seçim PDF', 0.48);
  const timerActive = stage === 2 && !showAnswer;

  useV21Sfx(showAnswer, props.isPlaying, 'impact', 0.22);

  const formats = [
    { ext: '.pptx', desc: 'PowerPoint düzenleme', isPdf: false },
    { ext: '.odp', desc: 'Impress düzenleme', isPdf: false },
    { ext: '.pdf', desc: 'Düzeni korur · Paylaşım', isPdf: true },
  ];

  return (
    <BilisimStage
      ariaLabel="Dosya biçimi seçimi sorusu"
      title="Hangi biçimde gönderirsin?"
      caption="Paylaşım için PDF; düzenleme için PPTX veya ODP sakla"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[158px] space-y-6">
        <div className="grid grid-cols-3 gap-7">
          {formats.map((f) => {
            const highlighted = showAnswer && f.isPdf;
            const editableNote = stage >= 4 && !f.isPdf;
            return (
              <div
                key={f.ext}
                className="h-[190px] rounded-2xl border-2 p-6 flex flex-col justify-between shadow-sm bg-white"
                style={{
                  borderColor: highlighted ? V21_COLORS.success : editableNote ? V21_COLORS.info : V21_COLORS.border,
                  backgroundColor: highlighted ? V21_COLORS.successSoft : '#FFFFFF',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[32px] font-black text-slate-900">{f.ext}</span>
                  {highlighted && (
                    <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[18px] font-bold flex items-center gap-1">
                      <Check size={17} /> Uygun
                    </span>
                  )}
                </div>
                <div className="text-[19px] font-bold text-slate-700">{f.desc}</div>
              </div>
            );
          })}
        </div>

        {showAnswer && (
          <div className="p-4 rounded-xl bg-white border flex items-center justify-between px-6 shadow-sm" style={{ borderColor: V21_COLORS.border }}>
            <span className="text-[19px] font-bold text-slate-800">
              PDF düzeni korur; fakat animasyonlar genellikle çalışmaz ve düzenleme için tasarlanmamıştır.
            </span>
          </div>
        )}
      </div>

      {!props.thumbnail && timerActive && <ThinkTimerBar y={592} label="Düşün" progress={stageProgress} />}
    </BilisimStage>
  );
}

/**
 * s17 — process-flow
 * Anlamlı dosya adı (cevre-bilinci-sunumu) ve yedekleme.
 */
export function S17AdVeYedekScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'belirsiz bir ad', fallbackProgress: 0.16 },
    { phrase: 'İçeriği anlatan', fallbackProgress: 0.36 },
    { phrase: 'bir yedeğini', fallbackProgress: 0.62 },
    { phrase: 'kopya kaybolursa', fallbackProgress: 0.82 },
  ]);

  useV21Sfx(stage === 2, props.isPlaying, 'tick', 0.2);
  useV21Sfx(stage === 3, props.isPlaying, 'tick', 0.2, 1.15);

  const renamed = stage >= 2;
  const backedUp = stage >= 3;
  const primaryLost = stage >= 4;

  return (
    <BilisimStage
      ariaLabel="Anlamlı dosya adı ve yedekleme"
      title="Adlandır ve yedekle"
      caption="Anlamlı ad dosyayı buldurur; yedek çalışmayı korur"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[110px] right-[110px] top-[168px] h-[290px] flex items-center justify-between gap-8">
        {/* Primary file */}
        <div
          className="flex-1 h-full rounded-2xl border-2 bg-white p-7 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: primaryLost ? V21_COLORS.borderStrong : renamed ? V21_COLORS.accent : V21_COLORS.error,
            opacity: primaryLost ? 0.45 : 1,
          }}
        >
          <div className="flex items-center gap-3">
            <HardDrive size={26} color={V21_COLORS.accent} />
            <span className="text-[20px] font-bold text-slate-600">Bilgisayar</span>
          </div>
          <div className="flex items-center gap-4">
            <FileText size={42} color={renamed ? V21_COLORS.accent : V21_COLORS.error} />
            <div>
              <div className="text-[24px] font-black text-slate-900">
                {renamed ? 'cevre-bilinci-sunumu' : 'yeni-sunum-3'}
              </div>
              <div className="text-[18px] font-bold" style={{ color: renamed ? V21_COLORS.success : V21_COLORS.error }}>
                {renamed ? 'İçeriği anlatan ad' : 'Belirsiz dosya adı'}
              </div>
            </div>
          </div>
          <div className="text-[18px] font-semibold text-slate-500">
            {primaryLost ? 'Asıl kopya silinse bile...' : 'Asıl çalışma dosyası'}
          </div>
        </div>

        {/* Backup flow */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <FolderSync size={38} color={backedUp ? V21_COLORS.success : V21_COLORS.borderStrong} />
          <span className="text-[18px] font-bold text-slate-600">Yedekle</span>
        </div>

        {/* Backup location */}
        <div
          className="flex-1 h-full rounded-2xl border-2 bg-white p-7 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: backedUp ? V21_COLORS.success : V21_COLORS.border,
            backgroundColor: primaryLost ? V21_COLORS.successSoft : '#FFFFFF',
            opacity: backedUp ? 1 : 0.4,
          }}
        >
          <div className="flex items-center gap-3">
            <FileCheck2 size={26} color={V21_COLORS.success} />
            <span className="text-[20px] font-bold text-emerald-800">İkinci Konum (Yedek)</span>
          </div>
          <div className="text-[24px] font-black text-slate-900">cevre-bilinci-sunumu</div>
          <div className="text-[18px] font-bold text-emerald-700">
            {primaryLost ? 'Yedek kopya hazır ve güvenli!' : 'Güvenli kopya'}
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/**
 * s18 — macro-focus
 * Açılıştaki slaydın onarılmış hâlini 4 değerlendirme ölçütüyle tarama.
 */
export function S18DegerlendirScene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'İçerik konuya uygun', fallbackProgress: 0.16 },
    { phrase: 'tema okunaklı', fallbackProgress: 0.40 },
    { phrase: 'Animasyonlar ölçülü', fallbackProgress: 0.62 },
    { phrase: 'Kaynakça var mı', fallbackProgress: 0.80 },
  ]);

  useV21Sfx(stage >= 1, props.isPlaying, 'tick', 0.18, 1 + stage * 0.06);

  const criteria = [
    { label: 'İçerik ve mesaj açık', done: stage >= 1 },
    { label: 'Tasarım, tema ve oran dengeli', done: stage >= 2 },
    { label: 'Animasyonlar ölçülü ve yazım doğru', done: stage >= 3 },
    { label: 'Kaynakça ve dosya biçimi uygun', done: stage >= 4 },
  ];

  return (
    <BilisimStage
      ariaLabel="Sunum değerlendirme ölçütleri"
      title="Slaydını denetle"
      caption="Ölçütlere göre kontrol et: içerik, tasarım, kaynak ve biçim"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[90px] right-[90px] top-[154px] h-[320px] flex items-center gap-10">
        {/* Repaired hero slide */}
        <div
          className="w-[480px] h-full rounded-2xl border-2 p-7 flex flex-col justify-between shadow-md shrink-0"
          style={{
            backgroundColor: '#1E3A8A',
            borderColor: stage >= 4 ? V21_COLORS.success : '#1E40AF',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[28px] font-black text-white">Çevre Bilinci</span>
            <span className="px-3 py-1 rounded-full bg-white/15 text-white text-[18px] font-bold flex items-center gap-1.5">
              <Search size={17} /> Denetim
            </span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex-1 text-[20px] font-bold text-blue-50 space-y-1.5">
              <div>• Geri dönüşüm doğayı korur</div>
              <div>• Atıkları kaynağında ayır</div>
            </div>
            <SampleGeoGraphic width={160} height={115} stretchX={1} tint="#0284C7" />
          </div>
          <div className="text-[18px] font-semibold text-blue-200">
            Kaynakça eklendi · .pdf hazır
          </div>
        </div>

        {/* Checklist */}
        <div className="flex-1 flex flex-col justify-between h-full gap-3">
          {criteria.map((c) => (
            <div
              key={c.label}
              className="flex-1 rounded-xl border-2 px-5 flex items-center justify-between bg-white shadow-sm"
              style={{
                borderColor: c.done ? V21_COLORS.success : V21_COLORS.border,
                backgroundColor: c.done ? V21_COLORS.successSoft : '#FFFFFF',
              }}
            >
              <span className="text-[20px] font-bold text-slate-900">{c.label}</span>
              <CheckCircle2 size={24} color={c.done ? V21_COLORS.success : V21_COLORS.borderStrong} />
            </div>
          ))}
        </div>
      </div>
    </BilisimStage>
  );
}
