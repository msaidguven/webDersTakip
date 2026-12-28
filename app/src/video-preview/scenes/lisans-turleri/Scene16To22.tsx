'use client';

import React from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Code2,
  Coins,
  FileText,
  Gamepad2,
  Lock,
  PlayCircle,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { StagePointerCursor } from '../../kit';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import { ASSET_BASE, CueReveal, LicStage, PhotoCard, ThinkTimerPill, useLicSfx } from './shared';

/* ============================================================================
 * SAHNE 16 — DÜŞÜN: LİSANS SÖZLEŞMESİ (knowledge-challenge)
 * ========================================================================== */
export function Scene16ReflectionLicense(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cAcceptHover = hasReachedCue(props, 'okumadan kabul ettin', 0.28);
  const cQuestion = hasReachedCue(props, 'hangi sorunlara yol açabilir?', 0.36);
  const cRisk1 = hasReachedCue(props, 'telif hakkı ihlali', 0.56);
  const cRisk2 = hasReachedCue(props, 'kişisel verilerin nasıl işlendiğini', 0.78);
  const thinkActive = cQuestion && !cRisk1;
  const remSec = cueRemainingSec(props, 'telif hakkı ihlali', 0.56);

  useLicSfx(cRisk1 && !cRisk2, isPlaying, 'soft-pop', 0.16);

  return (
    <LicStage
      ariaLabel="Lisans sözleşmesini okumadan kabul etme düşünme sahnesi"
      eyebrow="DÜŞÜNME ETKİNLİĞİ • 1"
      title="Sözleşmeyi Okumadan Kabul Etmek"
      tag="Düşün"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Uzun Sözleşme ve Kabul Düğmesi (t=0 tam net) */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-[18px] font-black text-slate-900">
              <FileText className="w-5 h-5 text-sky-700" />
              <span>Kullanım Koşulları ve Lisans</span>
            </div>
            <span className="text-[13px] font-bold text-slate-500">Madde 1–24</span>
          </div>

          <div className="my-auto space-y-2.5 text-[15px] font-semibold text-slate-700">
            <div className={`p-3 rounded-xl border ${cRisk1 ? 'bg-rose-50 border-rose-300 text-rose-950' : 'bg-slate-50 border-slate-200'}`}>
              Madde 4: Yazılımın izinsiz çoğaltılması ve dağıtılması yasaktır.
            </div>
            <div className={`p-3 rounded-xl border ${cRisk2 ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-slate-50 border-slate-200'}`}>
              Madde 12: Kullanım sırasında toplanan cihaz ve veri kayıtları işlenir.
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <div
              className={`px-5 py-2.5 rounded-xl text-[15px] font-black ${
                cAcceptHover ? 'bg-amber-500 text-white' : 'bg-sky-600 text-white'
              }`}
            >
              Okumadan Kabul Et
            </div>
          </div>
        </div>

        {/* Sağ: Soru + Düşünme Sayacı + Cevaplar */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">
              Düşün
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-1">
              Okumadan kabul etmek hangi sorunlara yol açabilir?
            </div>
            <div className="mt-3">
              <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
            </div>
          </div>

          <CueReveal visible={cRisk1}>
            <div className="rounded-2xl bg-white border-2 border-rose-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-rose-900">1. Telif Hakkı İhlali</div>
              <div className="text-[15px] font-semibold text-slate-600">
                İzin verilmeyen kullanım sınırları bilinmeden ihlal edilebilir.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cRisk2}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">2. Kişisel Veri Koşulları</div>
              <div className="text-[15px] font-semibold text-slate-600">
                Verilerin nasıl işlendiği fark edilmeden onaylanmış olabilir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && <StagePointerCursor x={520} y={530} clicking={cAcceptHover} />}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 17 — KARŞILAŞTIR: FREEWARE VE AÇIK KAYNAK (before-after)
 * ========================================================================== */
export function Scene17ReflectionFreewareOpenSource(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cClosed = hasReachedCue(props, 'kaynak kodları kapalı', 0.14);
  const cOpen = hasReachedCue(props, 'kaynak kodları açık', 0.24);
  const cQuestion = hasReachedCue(props, 'temel fark nedir?', 0.34);
  const cAns1 = hasReachedCue(props, 'Birinci program freeware', 0.5);
  const cAns2 = hasReachedCue(props, 'İkinci program ise açık kaynak', 0.7);
  const thinkActive = cQuestion && !cAns1;
  const remSec = cueRemainingSec(props, 'Birinci program freeware', 0.5);

  useLicSfx(cAns1 && !cAns2, isPlaying, 'soft-pop', 0.16);
  useLicSfx(cAns2, isPlaying, 'correct', 0.16);

  return (
    <LicStage
      ariaLabel="Freeware ve açık kaynak karşılaştırma düşünme sahnesi"
      eyebrow="DÜŞÜNME ETKİNLİĞİ • 2"
      title="Ücretsiz Olmak Açık Kaynak Olmak mı?"
      tag="Karşılaştır"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] flex flex-col justify-between gap-4 min-h-0">
        {/* Üst Soru Bandı */}
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3 flex items-center justify-between shrink-0">
          <div>
            <div className="text-[13px] font-extrabold uppercase text-amber-800">İkisi de Ücretsiz</div>
            <div className="text-[20px] font-black text-slate-900">
              Bu iki program arasındaki temel fark nedir?
            </div>
          </div>
          <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
        </div>

        {/* Alt İki Program Kartı */}
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 flex-1 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-slate-900">1. Program (0 TL)</span>
              {cAns1 && (
                <span className="px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-[15px] font-black">
                  FREEWARE
                </span>
              )}
            </div>

            <div className="my-auto rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-center gap-3">
              <Lock className="w-7 h-7 text-rose-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">
                  {cClosed ? 'Kaynak Kodları Kapalı' : 'Kod Durumu'}
                </div>
                <div className="text-[15px] font-semibold text-slate-600">
                  Ücretsizdir ancak kodları incelenemez.
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-between min-h-0 transition-all duration-500 ${
              cAns2 ? 'border-emerald-400 opacity-100' : cOpen ? 'border-slate-300 opacity-100' : 'border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-slate-900">2. Program (0 TL)</span>
              {cAns2 && (
                <span className="px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-950 text-[15px] font-black">
                  AÇIK KAYNAK
                </span>
              )}
            </div>

            <div className="my-auto rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3">
              <Code2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">
                  {cOpen ? 'Kaynak Kodları Açık' : 'Kod Durumu'}
                </div>
                <div className="text-[15px] font-semibold text-slate-600">
                  Lisans koşullarıyla incelenebilir ve değiştirilebilir.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 18 — DÜŞÜN: GÜNLÜK HAYATTAN ÖRNEKLER (knowledge-challenge)
 * ========================================================================== */
export function Scene18ReflectionDailyExamples(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cMedia = hasReachedCue(props, 'medya oynatıcıyı', 0.16);
  const cGame = hasReachedCue(props, 'ilk bölümler ücretsiz', 0.34);
  const cQuestion = hasReachedCue(props, 'hangi kullanım modellerini', 0.56);
  const cAns = hasReachedCue(props, 'freeware modeline', 0.78);
  const thinkActive = cQuestion && !cAns;
  const remSec = cueRemainingSec(props, 'freeware modeline', 0.78);

  useLicSfx(cAns, isPlaying, 'correct', 0.18);

  return (
    <LicStage
      ariaLabel="Günlük hayattan lisans örnekleri düşünme sahnesi"
      eyebrow="DÜŞÜNME ETKİNLİĞİ • 3"
      title="Günlük Hayattan Bul"
      tag="Örnek Eşleştirme"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] flex flex-col justify-between gap-4 min-h-0">
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3 flex items-center justify-between shrink-0">
          <div className="text-[20px] font-black text-slate-900">
            Bu iki örnek hangi kullanım modellerini gösteriyor?
          </div>
          <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
        </div>

        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 flex-1 min-h-0">
          {/* Örnek 1: Medya Oynatıcı */}
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col justify-between min-h-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <PlayCircle className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">Medya Oynatıcı</div>
                <div className="text-[15px] font-semibold text-slate-600">
                  {cMedia ? 'Ücretsiz ve süre sınırı yok' : 'Günlük örnek'}
                </div>
              </div>
            </div>

            <CueReveal visible={cAns}>
              <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-4 text-center">
                <div className="text-[22px] font-black text-emerald-900">FREEWARE</div>
              </div>
            </CueReveal>
          </div>

          {/* Örnek 2: Bölümlü Oyun */}
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col justify-between min-h-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Gamepad2 className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[20px] font-black text-slate-900">Bölümlü Oyun</div>
                <div className="text-[15px] font-semibold text-slate-600">
                  {cGame ? 'İlk bölümler ücretsiz, sonrakiler ücretli' : 'Günlük örnek'}
                </div>
              </div>
            </div>

            <CueReveal visible={cAns}>
              <div className="rounded-xl bg-amber-50 border-2 border-amber-400 p-4 text-center">
                <div className="text-[22px] font-black text-amber-950">SHAREWARE</div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 19 — SEN OLSAN NE YAPARDIN? (knowledge-challenge)
 * ========================================================================== */
export function Scene19ReflectionCrack(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cPage = hasReachedCue(props, 'kırılmış sürümünü gördün', 0.14);
  const cQuestion = hasReachedCue(props, 'indirmen doğru olur mu?', 0.34);
  const cNo = hasReachedCue(props, 'Hayır, indirmemelisin', 0.5);
  const cRisk = hasReachedCue(props, 'zararlı yazılım içerebilir', 0.64);
  const cSafe = hasReachedCue(props, 'yasal deneme sürümünü', 0.8);
  const thinkActive = cQuestion && !cNo;
  const remSec = cueRemainingSec(props, 'Hayır, indirmemelisin', 0.5);

  useLicSfx(cNo && !cSafe, isPlaying, 'wrong', 0.16);
  useLicSfx(cSafe, isPlaying, 'correct', 0.18);

  return (
    <LicStage
      ariaLabel="Crackli yazılımı indirir miydin düşünme sahnesi"
      eyebrow="DÜŞÜNME ETKİNLİĞİ • 4"
      title="Sen Olsan Ne Yapardın?"
      tag="Güvenli Karar"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Kırılmış Oyun Sayfası (t=0 tam net) */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-rose-300 p-5 shadow-sm flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[13px] font-black">
              KIRILMIŞ SÜRÜM
            </span>
            <ShieldAlert className="w-6 h-6 text-rose-600" />
          </div>

          <div className="my-auto space-y-3 text-center">
            <div className="text-[22px] font-black text-slate-900">
              {cPage ? 'Ücretli Oyunun Crack Dosyası' : 'İndirme Sayfası'}
            </div>
            <div className="text-[16px] font-bold text-slate-600">
              &ldquo;Tam sürüm ücretsiz!&rdquo; iddiası
            </div>
            <div
              className={`inline-block px-6 py-2.5 rounded-xl text-[16px] font-black ${
                cNo ? 'bg-slate-200 text-slate-500 line-through' : 'bg-rose-600 text-white'
              }`}
            >
              {cNo ? 'İndirme İptal Edildi' : 'Şimdi İndir'}
            </div>
          </div>
        </div>

        {/* Sağ: Soru + Güvenli Alternatifler */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5">
            <div className="text-[20px] font-black text-slate-900">
              Bu dosyayı indirmen doğru olur mu?
            </div>
            <div className="mt-3">
              <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
            </div>
          </div>

          <CueReveal visible={cNo}>
            <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4">
              <div className="text-[18px] font-black text-rose-950">Hayır, İndirmemelisin!</div>
              <div className="text-[15px] font-semibold text-slate-700 mt-1">
                {cRisk
                  ? 'Zararlı yazılım içerebilir ve yasal sorunlara yol açabilir.'
                  : 'Güvenli ve yasal değildir.'}
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cSafe}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4">
              <div className="text-[18px] font-black text-emerald-950">Güvenli Alternatif</div>
              <div className="text-[15px] font-semibold text-slate-700 mt-1">
                Yasal deneme sürümünü veya güvenilir ücretsiz alternatifleri seç.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 20 — İNDİRMEDEN ÖNCE KONTROL (interface-simulation)
 * ========================================================================== */
export function Scene20ReflectionDownloadCheck(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cQuestion = hasReachedCue(props, 'hangi bilgilere bakmalısın?', 0.36);
  const cLic = hasReachedCue(props, 'ücretsiz mi, ücretli mi veya deneme sürümü mü', 0.54);
  const cPub = hasReachedCue(props, 'yayıncı bilgisine', 0.74);
  const cPerm = hasReachedCue(props, 'istediği izinlere', 0.86);
  const thinkActive = cQuestion && !cLic;
  const remSec = cueRemainingSec(props, 'ücretsiz mi, ücretli mi veya deneme sürümü mü', 0.54);

  useLicSfx(cLic && !cPub, isPlaying, 'tick', 0.14);
  useLicSfx(cPerm, isPlaying, 'correct', 0.16);

  return (
    <LicStage
      ariaLabel="Bir uygulamayı indirmeden önce kontrol edilecekler"
      eyebrow="DÜŞÜNME ETKİNLİĞİ • 5"
      title="Bir Uygulamayı İndirmeden Önce"
      tag="Mağaza Kontrolü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Mobil Mağaza Ekranı */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between min-h-0">
          <div className="text-[20px] font-black text-slate-900 border-b border-slate-100 pb-3">
            Mobil Uygulama Sayfası
          </div>

          <div className="space-y-3 my-auto">
            <div className={`p-3.5 rounded-xl border-2 ${cLic ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-[16px] font-black text-slate-900">1. Lisans / Ücret Modeli</div>
              <div className="text-[14px] font-semibold text-slate-600">
                Ücretsiz, ücretli veya deneme sürümü kontrolü
              </div>
            </div>

            <div className={`p-3.5 rounded-xl border-2 ${cPub ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-[16px] font-black text-slate-900">2. Yayıncı Bilgisi</div>
              <div className="text-[14px] font-semibold text-slate-600">
                Geliştirici veya kurumun güvenilirliği
              </div>
            </div>

            <div className={`p-3.5 rounded-xl border-2 ${cPerm ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-[16px] font-black text-slate-900">3. Uygulama İzinleri</div>
              <div className="text-[14px] font-semibold text-slate-600">
                Gereksiz erişim isteyip istemediği
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Soru + Düşünme Sayacı */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5">
            <div className="text-[20px] font-black text-slate-900">
              Güvenli olup olmadığını anlamak için önce hangi bilgilere bakmalısın?
            </div>
            <div className="mt-3">
              <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
            </div>
          </div>

          <CueReveal visible={cLic}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 space-y-1.5">
              <div className="text-[18px] font-black text-emerald-950">Kontrol Sırası</div>
              <div className="text-[16px] font-bold text-slate-800">• Lisans ve ücret bilgisi</div>
              {cPub && <div className="text-[16px] font-bold text-slate-800">• Yayıncı bilgisi</div>}
              {cPerm && <div className="text-[16px] font-bold text-slate-800">• Uygulama izinleri</div>}
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && (
        <StagePointerCursor
          x={320}
          y={cPerm ? 440 : cPub ? 345 : 250}
          clicking={cLic}
        />
      )}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 21 — LİSANS TÜRLERİNİ HATIRLAYALIM (data-visualization)
 * ========================================================================== */
export function Scene21LicenseSummary(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const items = [
    { label: 'Lisans', desc: 'Kullanım haklarını belirler', phrase: 'Lisans, yazılımın kullanım haklarını', fb: 0.08, icon: FileText },
    { label: 'Telif Hakkı', desc: 'Yazılımcının emeğini korur', phrase: 'Telif hakkı', fb: 0.18, icon: Scale },
    { label: 'Lisanslı', desc: 'Ücretli ve kodları kapalı', phrase: 'Lisanslı yazılımlar', fb: 0.28, icon: Lock },
    { label: 'Açık Kaynak', desc: 'İncelenebilir, değiştirilebilir', phrase: 'Açık kaynak yazılımlarda', fb: 0.4, icon: Code2 },
    { label: 'Freeware', desc: 'Ücretsiz kullanım', phrase: 'Freeware ücretsiz kullanılır', fb: 0.52, icon: Unlock },
    { label: 'Shareware', desc: 'Süre veya özellik sınırı', phrase: 'Shareware ise', fb: 0.62, icon: Coins },
    { label: 'Uygulama İçi Satın Alma', desc: 'Ek özellikler ücretli', phrase: 'Uygulama içi satın almada', fb: 0.72, icon: Gamepad2 },
    { label: 'Crack', desc: 'Yasa dışı ve riskli', phrase: "Crack'li yazılımlar", fb: 0.82, icon: AlertTriangle },
    { label: 'Güvenli İndirme ve YZ Etiği', desc: 'Resmî mağaza + doğrulama', phrase: 'güvenilir platformlardan indirmeli', fb: 0.91, icon: Bot },
  ];

  const reached = items.map((it) => hasReachedCue(props, it.phrase, it.fb));
  const activeIdx = reached.lastIndexOf(true);

  useLicSfx(activeIdx >= 0, isPlaying, 'tick', 0.12);

  return (
    <LicStage
      ariaLabel="Lisans türleri konu özeti sahnesi"
      eyebrow="KONU ÖZETİ"
      title="Lisans Türlerini Hatırlayalım"
      tag="9 Temel Kavram"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] grid grid-cols-3 grid-rows-3 gap-4 min-h-0">
        {items.map((it, idx) => {
          const Icon = it.icon;
          const visible = idx === 0 || reached[idx];
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={it.label}
              className={`rounded-2xl bg-white border-2 p-4 flex items-center gap-3.5 transition-all duration-400 min-h-0 ${
                isCurrent
                  ? 'border-sky-500 shadow-md'
                  : visible
                    ? 'border-slate-200 shadow-sm'
                    : 'border-slate-100'
              }`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0px)' : 'translateY(10px)',
              }}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isCurrent ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[17px] font-black text-slate-900 truncate">{it.label}</div>
                <div className="text-[14px] font-semibold text-slate-600 truncate">{it.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 22 — DÜŞÜN VE YORUMLA (knowledge-challenge)
 * ========================================================================== */
export function Scene22FinalReflection(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cQuestion = hasReachedCue(props, 'daha faydalıdır?', 0.25);
  const cOpen = hasReachedCue(props, 'Açık kaynak yazılımlar farklı geliştiricilerin', 0.44);
  const cPaid = hasReachedCue(props, 'Ücretli yazılımlar ise geliştiricilerin', 0.62);
  const cEthical = hasReachedCue(props, 'yasal ve etik kurallara uygun', 0.78);
  const thinkActive = cQuestion && !cOpen;
  const remSec = cueRemainingSec(props, 'Açık kaynak yazılımlar farklı geliştiricilerin', 0.44);

  useLicSfx(cEthical, isPlaying, 'correct', 0.18);

  return (
    <LicStage
      ariaLabel="Kapanış düşün ve yorumla sahnesi"
      eyebrow="KAPANIŞ ETKİNLİĞİ"
      title="Teknoloji Dünyasına Hangisi Daha Faydalı?"
      tag="Düşün ve Yorumla"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] flex flex-col justify-between gap-4 min-h-0">
        {/* Üst Soru + Sayaç */}
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3 flex items-center justify-between shrink-0">
          <div className="text-[20px] font-black text-slate-900">
            Açık kaynak mı, yoksa ücretli lisanslı yazılım mı daha faydalı?
          </div>
          <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
        </div>

        {/* Orta İki Model */}
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 flex-1 min-h-0">
          <PhotoCard
            src={`${ASSET_BASE}/linux-desktop.png`}
            alt="Linux masaüstü açık kaynak modeli"
            label="Açık Kaynak Modeli"
            sublabel={cOpen ? 'Ortak Katkı Sağlar' : 'Ücretsiz ve Açık'}
            imgClassName="object-cover"
          />

          <div className="rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-slate-900">Ücretli Lisanslı Model</span>
              <ShieldCheck className="w-6 h-6 text-sky-700" />
            </div>
            <div className="my-auto space-y-2.5">
              <div className="text-[18px] font-bold text-slate-800">
                {cPaid
                  ? 'Geliştiricilerin çalışmalarını sürdürmesine destek olur.'
                  : 'Profesyonel yazılım geliştirme desteği'}
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[15px] font-bold text-sky-900">
                Emeğin karşılığını güvence altına alır
              </div>
            </div>
          </div>
        </div>

        {/* Alt Yasal ve Etik Köprü */}
        <CueReveal visible={cEthical}>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-6 py-3 flex items-center justify-center gap-3 shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-700" />
            <span className="text-[18px] font-black text-emerald-950">
              Önemli olan yasal ve etik kurallara uygun geliştirme ve kullanımdır.
            </span>
          </div>
        </CueReveal>
      </div>
    </LicStage>
  );
}
