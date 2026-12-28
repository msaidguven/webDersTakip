'use client';

import React from 'react';
import {
  CheckCircle2,
  Code2,
  Copy,
  Download,
  FileText,
  GitBranch,
  KeyRound,
  Lock,
  Scale,
  Share2,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { StagePointerCursor } from '../../kit';
import { cueRemainingSec, cueStage, hasReachedCue } from '../../timeline';
import { ASSET_BASE, CueReveal, LicStage, PhotoCard, ThinkTimerPill, useLicSfx } from './shared';

/* ============================================================================
 * SAHNE 01 — ÜCRETSİZ İNDİRME, SINIRSIZ HAK MI? (interface-simulation)
 * ========================================================================== */
export function Scene01LicenseHook(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cCodeTry = hasReachedCue(props, 'içindeki kodları değiştirmek istediğini', 0.28);
  const cQuestion = hasReachedCue(props, 'sana bu hakkı verir mi?', 0.56);
  const cAnswer = hasReachedCue(props, 'yazılım lisanslarında saklı', 0.84);
  const thinkActive = cQuestion && !cAnswer;
  const remSec = cueRemainingSec(props, 'yazılım lisanslarında saklı', 0.84);

  useLicSfx(cCodeTry && !cQuestion, isPlaying, 'tick', 0.16);
  useLicSfx(cAnswer, isPlaying, 'soft-pop', 0.2);

  const cursorX = cAnswer ? 780 : cQuestion ? 640 : cCodeTry ? 560 : 280;
  const cursorY = cAnswer ? 340 : cQuestion ? 360 : cCodeTry ? 380 : 300;

  return (
    <LicStage
      ariaLabel="Ücretsiz indirme ve lisans merak sahnesi"
      eyebrow="6. SINIF • BİLİŞİM TEKNOLOJİLERİ"
      title={cAnswer ? 'LİSANS TÜRLERİ' : 'Ücretsiz İndirme, Sınırsız Hak mı?'}
      tag={cAnswer ? 'Konu Başlığı' : 'Merak Sorusu'}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Gerçekçi Uygulama İndirme Penceresi (t=0 tam net) */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col min-h-0 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[14px] font-bold text-slate-600">Uygulama Mağazası</span>
            </div>
            <span className="px-3 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-extrabold">
              Ücretsiz İndir
            </span>
          </div>

          <div className="p-5 flex-1 min-h-0 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-sky-50/70 border border-sky-200">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
                  <Download className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[20px] font-black text-slate-900">Çizim Stüdyosu v2.0</div>
                  <div className="text-[14px] font-semibold text-slate-600">Fiyat: 0 TL • Kurulum Dosyası</div>
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-sky-600 text-white text-[15px] font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                İndirildi
              </div>
            </div>

            {/* Kaynak kodu açma denemesi */}
            <div
              className={`rounded-xl border-2 p-4 transition-all duration-500 ${
                cQuestion
                  ? 'bg-rose-50/80 border-rose-300'
                  : cCodeTry
                    ? 'bg-amber-50/70 border-amber-300'
                    : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-[16px] font-extrabold text-slate-900">
                  <Code2 className="w-5 h-5 text-sky-700" />
                  <span>Kaynak Kodu Erişimi</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-extrabold ${
                    cQuestion
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  {cQuestion ? 'Erişim Kapalı' : 'Kod Penceresi'}
                </span>
              </div>
              <div className="font-mono text-[14px] text-slate-600 bg-white rounded-lg border border-slate-200 px-3 py-2.5">
                {cQuestion
                  ? 'Uyarı: Bu yazılımın kaynak kodlarını değiştirme izniniz yok.'
                  : 'Kodları görüntülemek ve düzenlemek için tıkla...'}
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Soru ve Lisans Belgesi Dönüşümü */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={cQuestion}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">
                Düşün
              </div>
              <div className="text-[22px] font-black text-slate-900 leading-snug mt-1">
                Ücretsiz indirmek sınırsız hak mı?
              </div>
              <div className="mt-3">
                <ThinkTimerPill active={thinkActive} remainingSec={remSec} />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cAnswer}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-5 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-700">
                    Cevap Burada
                  </div>
                  <div className="text-[24px] font-black text-slate-900">LİSANS TÜRLERİ</div>
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && <StagePointerCursor x={cursorX} y={cursorY} clicking={cCodeTry} />}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 02 — YAZILIM LİSANSI NEDİR? (macro-focus)
 * ========================================================================== */
export function Scene02LicenseDefinition(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cLimit = hasReachedCue(props, 'sınırsız kullanma hakkı kazanmayız', 0.14);
  const cTitle = hasReachedCue(props, 'Lisans', 0.36);
  const cContract = hasReachedCue(props, 'yasal sözleşmedir', 0.52);
  const cAccept = hasReachedCue(props, 'kullanım koşullarını kabul ettiğimizde', 0.74);

  useLicSfx(cContract && !cAccept, isPlaying, 'soft-pop', 0.16);
  useLicSfx(cAccept, isPlaying, 'correct', 0.18);

  const zoomScale = cTitle && !cAccept ? 1.04 : 1;

  return (
    <LicStage
      ariaLabel="Yazılım lisansı tanımı sahnesi"
      eyebrow="TEMEL KAVRAM"
      title="Yazılım Lisansı"
      tag="Yasal Sözleşme"
      caption="Lisans, yazılımın kullanım haklarını ve sınırlarını belirler."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0">
        {/* Sol: Kurulum ve Sözleşme Ekranı (t=0 tam net) */}
        <div
          className="col-span-7 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex flex-col min-h-0 overflow-hidden transition-transform duration-500"
          style={{ transform: `scale(${zoomScale})` }}
        >
          <div className="px-5 py-3 bg-sky-50 border-b border-sky-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-sky-700" />
              <span className="text-[18px] font-black text-slate-900">YAZILIM LİSANSI</span>
            </div>
            <span className="text-[13px] font-extrabold text-sky-800 bg-white px-3 py-0.5 rounded-full border border-sky-200">
              Kurulum Adımı
            </span>
          </div>

          <div className="p-5 flex-1 min-h-0 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div
                className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-3 ${
                  cContract ? 'bg-sky-50 border-sky-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-sky-700 shrink-0" />
                <span className="text-[17px] font-bold text-slate-900">
                  Kullanım hakları ve izin verilen cihaz sayısı
                </span>
              </div>
              <div
                className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-3 ${
                  cContract ? 'bg-sky-50 border-sky-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <Copy className="w-5 h-5 text-sky-700 shrink-0" />
                <span className="text-[17px] font-bold text-slate-900">
                  Kopyalama ve paylaşma sınırları
                </span>
              </div>
              <div
                className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-3 ${
                  cContract ? 'bg-sky-50 border-sky-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <Code2 className="w-5 h-5 text-sky-700 shrink-0" />
                <span className="text-[17px] font-bold text-slate-900">
                  Kodları değiştirme koşulları
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[15px] font-semibold text-slate-600">
                Kurulum için sözleşmeyi onayla
              </span>
              <div
                className={`px-5 py-2 rounded-xl text-[16px] font-black transition-all duration-300 flex items-center gap-2 ${
                  cAccept
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {cAccept ? 'Koşullar Kabul Edildi' : 'Kabul Ediyorum'}
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Sıralı Anahtar Noktalar */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={cLimit}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[18px] font-black text-slate-900">Sınırsız Hak Değildir</div>
                <div className="text-[15px] font-semibold text-slate-600">
                  Yüklemek tüm hakları kazandırmaz
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cContract}>
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-4 flex items-center gap-3.5 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[18px] font-black text-slate-900">Yasal Sözleşme</div>
                <div className="text-[15px] font-semibold text-slate-600">
                  Kullanım şartlarını açıkça belirler
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && (
        <StagePointerCursor
          x={cAccept ? 650 : 420}
          y={cAccept ? 518 : 340}
          clicking={cAccept}
        />
      )}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 03 — TELİF HAKKI VE LİSANS İLİŞKİSİ (process-flow)
 * ========================================================================== */
export function Scene03CopyrightLicense(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cCopyright = hasReachedCue(props, 'Telif hakkı', 0.25);
  const cRights = hasReachedCue(props, 'kopyalama, dağıtma ve değiştirme', 0.48);
  const cLicense = hasReachedCue(props, 'Lisans ise kullanıcıların', 0.72);
  const cTerms = hasReachedCue(props, 'hangi şartlarla yararlanabileceğini', 0.86);

  useLicSfx(cCopyright && !cRights, isPlaying, 'soft-pop', 0.16);
  useLicSfx(cLicense, isPlaying, 'whoosh', 0.16);

  return (
    <LicStage
      ariaLabel="Telif hakkı ve lisans ilişkisi sahnesi"
      eyebrow="EMEĞİN KORUNMASI"
      title="Telif Hakkı ve Lisans"
      tag="Süreç Akışı"
      caption="Telif hakkı eseri korur; lisans kullanıcı izinlerini belirler."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden items-stretch">
        {/* Adım 1: Gerçek Programcı Fotoğrafı (t=0 tam net) */}
        <PhotoCard
          src={`${ASSET_BASE}/programmer-working.jpg`}
          alt="Bilgisayar başında kod yazan programcı"
          label="Programcı Emeği"
          sublabel="Eser Sahibi"
          className="col-span-4"
          imgClassName="object-cover"
        />

        {/* Adım 2: Telif Hakkı ve Üç Temel Hak */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <CueReveal visible={cCopyright}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-6 h-6 text-amber-700" />
                <span className="text-[20px] font-black text-slate-900">TELİF HAKKI</span>
              </div>
              <div className="text-[15px] font-semibold text-slate-600">
                Eser sahibinin haklarını korur
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cRights}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-2">
              <div className="flex items-center gap-2 text-[16px] font-bold text-slate-900">
                <Copy className="w-4 h-4 text-amber-700" />
                <span>Kopyalama hakkı</span>
              </div>
              <div className="flex items-center gap-2 text-[16px] font-bold text-slate-900">
                <Share2 className="w-4 h-4 text-amber-700" />
                <span>Dağıtma hakkı</span>
              </div>
              <div className="flex items-center gap-2 text-[16px] font-bold text-slate-900">
                <Code2 className="w-4 h-4 text-amber-700" />
                <span>Değiştirme hakkı</span>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Adım 3: Kullanıcıya Giden Lisans */}
        <div className="col-span-4 flex flex-col justify-center min-h-0">
          <CueReveal visible={cLicense}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-5 shadow-md space-y-3">
              <div className="flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-sky-700" />
                <span className="text-[20px] font-black text-slate-900">LİSANS</span>
              </div>
              <p className="text-[16px] font-bold text-slate-700">
                Kullanıcılara verilen izinlerin sınırını açıklar.
              </p>
              {cTerms && (
                <div className="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-[15px] font-extrabold text-sky-900">
                  Kullanım koşulları burada yazar
                </div>
              )}
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 04 — LİSANSLI YAZILIM (interface-simulation)
 * ========================================================================== */
export function Scene04ProprietarySoftware(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cNotOwner = hasReachedCue(props, 'yazılımın sahibi olmayız', 0.25);
  const cKey = hasReachedCue(props, 'kullanma hakkı kazanırız', 0.44);
  const cClosed = hasReachedCue(props, 'kaynak kodları genellikle gizlidir', 0.64);
  const cNoCopy = hasReachedCue(props, 'kopyalayamaz veya başkalarına dağıtamaz', 0.82);

  useLicSfx(cKey && !cClosed, isPlaying, 'correct', 0.16);
  useLicSfx(cClosed, isPlaying, 'soft-alert', 0.16);

  return (
    <LicStage
      ariaLabel="Lisanslı yazılım özellikleri sahnesi"
      eyebrow="LİSANS TÜRLERİ • 1"
      title="Lisanslı Yazılım"
      tag="Genellikle Ücretli"
      caption="Ücret ödemek sahiplik değil, koşullu kullanım izni verir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Sol: Resmî Satın Alma Arayüzü (t=0 tam net) */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col min-h-0 overflow-hidden p-5 justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="text-[22px] font-black text-slate-900">Ofis ve Tasarım Paketi</div>
              <div className="text-[15px] font-semibold text-slate-600">
                Resmî Yayıncı Mağazası • Tek Kullanıcı
              </div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-sky-600 text-white text-[16px] font-black">
              {cKey ? 'Satın Alındı' : 'Ücretli Lisans'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 my-auto py-3">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="flex items-center gap-2 text-emerald-800 font-black text-[16px]">
                <KeyRound className="w-5 h-5" />
                <span>Kullanım İzni</span>
              </div>
              <div className="mt-2 font-mono text-[15px] font-bold text-slate-800 bg-white px-3 py-2 rounded-lg border border-emerald-200">
                {cKey ? 'KEY: DT26-8491-OK' : 'Ödeme sonrası aktif'}
              </div>
            </div>

            <div
              className={`rounded-xl border p-4 transition-all duration-300 ${
                cClosed ? 'bg-rose-50 border-rose-300' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 text-rose-800 font-black text-[16px]">
                <Lock className="w-5 h-5" />
                <span>Kaynak Kodu</span>
              </div>
              <div className="mt-2 text-[15px] font-bold text-slate-700 bg-white px-3 py-2 rounded-lg border border-rose-200">
                {cClosed ? 'Gizli ve kilitli' : 'Kod penceresi'}
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Sıralı Kurallar */}
        <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
          <CueReveal visible={cNotOwner}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Sahiplik değil, kullanım izni</div>
              <div className="text-[15px] font-semibold text-slate-600 mt-0.5">
                Yazılımın sahibi geliştirici olarak kalır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cClosed}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <div className="text-[18px] font-black text-slate-900">Kaynak kodu kapalıdır</div>
              <div className="text-[15px] font-semibold text-slate-600 mt-0.5">
                Kullanıcılar kodları göremez ve değiştiremez.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cNoCopy}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <div className="text-[18px] font-black text-rose-900">İzinsiz kopyalama yasaktır</div>
              <div className="text-[15px] font-semibold text-slate-700 mt-0.5">
                Başkalarına dağıtılamaz.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && (
        <StagePointerCursor
          x={cClosed ? 560 : cKey ? 630 : 320}
          y={cClosed ? 390 : 200}
          clicking={cKey && !cClosed}
        />
      )}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 05 — AÇIK KAYNAK KODLU YAZILIM (spatial-transformation)
 * ========================================================================== */
export function Scene05OpenSource(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kaynak kodları gizlenmez', fallbackProgress: 0.12 },
    { phrase: 'herkes kodları inceleyebilir', fallbackProgress: 0.3 },
    { phrase: 'kodları değiştirebilir', fallbackProgress: 0.5 },
    { phrase: 'başkalarıyla paylaşabilir', fallbackProgress: 0.65 },
    { phrase: 'Linux', fallbackProgress: 0.78 },
    { phrase: 'yazılımın gelişmesine katkı', fallbackProgress: 0.9 },
  ]);

  useLicSfx(stage === 3, isPlaying, 'tick', 0.16);
  useLicSfx(stage >= 5, isPlaying, 'correct', 0.18);

  return (
    <LicStage
      ariaLabel="Açık kaynak kodlu yazılım sahnesi"
      eyebrow="LİSANS TÜRLERİ • 2"
      title="Açık Kaynak Kodlu Yazılım"
      tag="Linux Örneği"
      caption="Kodlar incelenebilir, lisans koşullarıyla değiştirilip paylaşılabilir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden items-stretch">
        {/* Sol: Gerçek Linux Masaüstü Ekranı (t=0 tam net) */}
        <PhotoCard
          src={`${ASSET_BASE}/linux-desktop.png`}
          alt="Gerçek Linux masaüstü ekran görüntüsü"
          label="Linux Masaüstü"
          sublabel="Açık Kaynak Örneği"
          className="col-span-5"
          imgClassName="object-cover"
        />

        {/* Orta: Gerçek Kaynak Kodu Editörü */}
        <PhotoCard
          src={`${ASSET_BASE}/source-code-editor.png`}
          alt="Kod editöründe görüntülenen açık kaynak kodu"
          label="Kaynak Kodu Editörü"
          sublabel={stage >= 3 ? 'Düzenlendi • v2.1' : 'İncelenebilir'}
          className="col-span-4"
          imgClassName="object-cover"
        />

        {/* Sağ: Sıralı Açık Kaynak Özellikleri */}
        <div className="col-span-3 flex flex-col justify-center gap-3 min-h-0">
          <CueReveal visible={stage >= 2}>
            <div className="rounded-xl bg-white border border-emerald-300 p-3.5 shadow-sm flex items-center gap-2.5">
              <Unlock className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-[16px] font-black text-slate-900">İncelenebilir</span>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 3}>
            <div className="rounded-xl bg-white border border-emerald-300 p-3.5 shadow-sm flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-[16px] font-black text-slate-900">Değiştirilebilir</span>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 4}>
            <div className="rounded-xl bg-white border border-emerald-300 p-3.5 shadow-sm flex items-center gap-2.5">
              <Share2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-[16px] font-black text-slate-900">Paylaşılabilir</span>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 6}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-3.5 flex items-center gap-2.5">
              <GitBranch className="w-5 h-5 text-emerald-800 shrink-0" />
              <span className="text-[15px] font-black text-emerald-950">Ortak Geliştirme</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}
