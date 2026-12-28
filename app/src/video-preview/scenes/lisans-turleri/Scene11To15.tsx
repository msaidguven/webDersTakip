'use client';

import React from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Cpu,
  FileWarning,
  Globe,
  KeyRound,
  Lock,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { StagePointerCursor } from '../../kit';
import { cueStage, hasReachedCue } from '../../timeline';
import { ASSET_BASE, CueReveal, LicStage, PhotoCard, useLicSfx } from './shared';

/* ============================================================================
 * SAHNE 11 — CRACK İŞLEMİ NEDİR? (macro-focus)
 * ========================================================================== */
export function Scene11CrackDefinition(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cShield = hasReachedCue(props, 'lisans korumasının', 0.28);
  const cBreak = hasReachedCue(props, 'değiştirilmesi veya kaldırılması', 0.44);
  const cBypass = hasReachedCue(props, 'izinsiz kullanılabilir hâle getirilmeye', 0.62);
  const cNotLegal = hasReachedCue(props, 'yasal bir ücretsiz kullanım yöntemi değildir', 0.8);

  useLicSfx(cBreak && !cNotLegal, isPlaying, 'soft-alert', 0.16);
  useLicSfx(cNotLegal, isPlaying, 'wrong', 0.16);

  return (
    <LicStage
      ariaLabel="Crack işlemi tanımı sahnesi"
      eyebrow="BİLİŞİM ETİĞİ VE GÜVENLİK"
      title="Crack İşlemi"
      tag="Yasa Dışı Müdahale"
      caption="Crack, yasal bir ücretsiz yazılım yöntemi değildir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0">
        {/* Sol: Lisans Koruma Ekranı (t=0 tam net) */}
        <div
          className={`col-span-7 rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between min-h-0 transition-all duration-500 ${
            cBreak ? 'border-rose-400' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[14px] font-black">
              CRACK
            </span>
            <span className="text-[14px] font-bold text-slate-600">Lisans Doğrulama Ekranı</span>
          </div>

          <div className="my-auto flex flex-col items-center text-center py-4 space-y-4">
            <div
              className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                cBreak ? 'bg-rose-100 text-rose-700 scale-105' : 'bg-sky-100 text-sky-700'
              }`}
            >
              {cBreak ? <ShieldAlert className="w-11 h-11" /> : <Lock className="w-11 h-11" />}
            </div>

            <div className="text-[24px] font-black text-slate-900">
              {cBreak ? 'Lisans Koruması Bozuldu!' : cShield ? 'Lisans Koruması Aktif' : 'Ücretli Yazılım'}
            </div>

            <div
              className={`px-5 py-2.5 rounded-xl border text-[16px] font-bold ${
                cBypass
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {cBypass
                ? 'Uyarı: İzinsiz kullanım tespit edildi'
                : 'Kullanım için geçerli lisans anahtarı gerekir'}
            </div>
          </div>
        </div>

        {/* Sağ: Kavram Ayrımı */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={cBreak}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <div className="text-[18px] font-black text-rose-950">Lisans Korumasına Müdahale</div>
              <div className="text-[15px] font-semibold text-slate-700 mt-1">
                Koruma yasal olmayan yollarla değiştirilir veya kaldırılır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cNotLegal}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Freeware Değildir!</div>
              <div className="text-[15px] font-semibold text-slate-600 mt-1">
                Ücretli bir programı izinsiz kullanmak yasal ücretsiz model değildir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 12 — LİSANSSIZ YAZILIMLARIN RİSKLERİ (before-after)
 * ========================================================================== */
export function Scene12SoftwareSecurityRisks(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cMalware = hasReachedCue(props, 'zararlı kodlar gizlenmiş olabilir', 0.25);
  const cPasswords = hasReachedCue(props, 'şifrelerin çalınmasına', 0.44);
  const cFiles = hasReachedCue(props, 'dosyaların bozulmasına', 0.58);
  const cSystem = hasReachedCue(props, 'çalışamaz hâle gelmesine', 0.72);
  const cLegal = hasReachedCue(props, 'yasal ve etik sorunlar', 0.86);

  useLicSfx(cMalware && !cLegal, isPlaying, 'soft-alert', 0.16);

  return (
    <LicStage
      ariaLabel="Lisanssız yazılımların güvenlik ve yasal riskleri"
      eyebrow="SİBER GÜVENLİK"
      title="Güvenlik Riskleri"
      tag="Zararlı Yazılım Tehlikesi"
      caption="Kırılmış yazılımlar güvenlik, yasal ve etik riskler taşır."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Sol: Kırılmış Dosya Uyarısı (t=0 tam net) */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-rose-300 p-5 shadow-sm flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[13px] font-black">
              GÜVENİLMEYEN DOSYA
            </span>
            <AlertTriangle className="w-6 h-6 text-rose-600" />
          </div>

          <div className="my-auto py-4 space-y-3 text-center">
            <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
              <FileWarning className="w-9 h-9" />
            </div>
            <div className="text-[22px] font-black text-slate-900">Kırılmış Program Paketi</div>
            <div className="px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-[15px] font-bold text-rose-900">
              {cMalware ? 'Gizli zararlı kod tespit edildi!' : 'Ücretsiz görünen korsan dosya'}
            </div>
          </div>

          <div className="text-[14px] font-bold text-slate-600 text-center">
            Resmî ve güvenli ücretsiz yazılımla karıştırılmamalıdır.
          </div>
        </div>

        {/* Sağ: Risk Alanları (before-after önizleme -> aktif risk) */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div
            className={`rounded-xl bg-white border-2 p-4 flex items-center gap-4 transition-all duration-500 ${
              cPasswords ? 'opacity-100 border-rose-400' : 'opacity-30 border-slate-200'
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[18px] font-black text-slate-900">Şifre Kaybı</div>
              <div className="text-[15px] font-semibold text-slate-600">
                Hesap şifreleri ve kişisel bilgiler çalınabilir.
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl bg-white border-2 p-4 flex items-center gap-4 transition-all duration-500 ${
              cFiles ? 'opacity-100 border-rose-400' : 'opacity-30 border-slate-200'
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <FileWarning className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[18px] font-black text-slate-900">Dosya ve Sistem Zararı</div>
              <div className="text-[15px] font-semibold text-slate-600">
                {cSystem
                  ? 'Dosyalar bozulabilir, bilgisayar çalışamaz hâle gelebilir.'
                  : 'Önemli belgeler ve sistem dosyaları zarar görebilir.'}
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl bg-amber-50 border-2 p-4 flex items-center gap-4 transition-all duration-500 ${
              cLegal ? 'opacity-100 border-amber-400' : 'opacity-30 border-amber-200'
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[18px] font-black text-slate-900">Yasal ve Etik Risk</div>
              <div className="text-[15px] font-semibold text-slate-700">
                Lisanssız yazılım kullanmak hukuki ve etik sorun doğurur.
              </div>
            </div>
          </div>
        </div>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 13 — GÜVENİLİR İNDİRME PLATFORMLARI (interface-simulation)
 * ========================================================================== */
export function Scene13TrustedDownloadPlatforms(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cPlay = hasReachedCue(props, 'Google Play Store', 0.24);
  const cApple = hasReachedCue(props, 'App Store', 0.36);
  const cMs = hasReachedCue(props, 'Microsoft Store', 0.48);
  const cScan = hasReachedCue(props, 'güvenlik kontrollerinden geçirerek', 0.64);
  const cUnknown = hasReachedCue(props, 'Bilinmeyen internet sitelerinden', 0.8);

  useLicSfx(cScan && !cUnknown, isPlaying, 'correct', 0.16);
  useLicSfx(cUnknown, isPlaying, 'soft-alert', 0.16);

  return (
    <LicStage
      ariaLabel="Güvenilir yazılım indirme platformları sahnesi"
      eyebrow="GÜVENLİ KULLANIM"
      title="Güvenilir İndirme Platformları"
      tag="Resmî Mağazalar"
      caption="Uygulamalar resmî mağazalardan indirilmelidir; bilinmeyen sitelerden kaçın."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0">
        {/* Üst: 3 Resmî Mağaza Kartı (t=0 ilk kart net, diğerleri cue ile) */}
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-emerald-400 p-4 shadow-sm flex flex-col items-center justify-between min-h-0">
            <div className="w-full flex items-center justify-between">
              <span className="text-[16px] font-black text-slate-900">Google Play Store</span>
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex-1 min-h-0 w-full flex items-center justify-center p-3">
              <img
                src={`${ASSET_BASE}/google-play-store.svg`}
                alt="Google Play Store resmî simgesi"
                className="w-24 h-24 object-contain"
              />
            </div>
            <div className="w-full text-center py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-[14px] font-bold">
              {cScan ? 'Güvenlik Kontrolünden Geçti' : cPlay ? 'Resmî Android Mağazası' : 'Resmî Platform'}
            </div>
          </div>

          <CueReveal visible={cApple} className="h-full min-h-0">
            <div className="h-full rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm flex flex-col items-center justify-between min-h-0">
              <div className="w-full flex items-center justify-between">
                <span className="text-[16px] font-black text-slate-900">App Store</span>
                <ShieldCheck className="w-5 h-5 text-sky-600" />
              </div>
              <div className="flex-1 min-h-0 w-full flex items-center justify-center p-3">
                <img
                  src={`${ASSET_BASE}/apple-app-store.svg`}
                  alt="Apple App Store resmî simgesi"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <div className="w-full text-center py-1.5 rounded-lg bg-sky-50 text-sky-900 text-[14px] font-bold">
                {cScan ? 'Güvenlik Kontrolünden Geçti' : 'Resmî iOS / macOS Mağazası'}
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={cMs} className="h-full min-h-0">
            <div className="h-full rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm flex flex-col items-center justify-between min-h-0">
              <div className="w-full flex items-center justify-between">
                <span className="text-[16px] font-black text-slate-900">Microsoft Store</span>
                <ShieldCheck className="w-5 h-5 text-sky-600" />
              </div>
              <div className="flex-1 min-h-0 w-full flex items-center justify-center p-3">
                <img
                  src={`${ASSET_BASE}/microsoft-store.svg`}
                  alt="Microsoft Store resmî simgesi"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <div className="w-full text-center py-1.5 rounded-lg bg-sky-50 text-sky-900 text-[14px] font-bold">
                {cScan ? 'Güvenlik Kontrolünden Geçti' : 'Resmî Windows Mağazası'}
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Alt: Bilinmeyen Kaynak Uyarısı */}
        <CueReveal visible={cUnknown}>
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 px-5 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-rose-700" />
              <span className="text-[18px] font-black text-rose-950">
                Bilinmeyen İnternet Siteleri
              </span>
            </div>
            <span className="px-4 py-1 rounded-full bg-rose-600 text-white text-[14px] font-black">
              Tehlikeli Olabilir • Kaçın
            </span>
          </div>
        </CueReveal>
      </div>
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 14 — İNDİRMEDEN ÖNCE NELERİ KONTROL ETMELİYİZ? (process-flow)
 * ========================================================================== */
export function Scene14DownloadVerification(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'lisans ve ücret bilgilerine', fallbackProgress: 0.22 },
    { phrase: 'yayınlayan kişinin veya kurumun', fallbackProgress: 0.48 },
    { phrase: 'istediği izinleri', fallbackProgress: 0.72 },
    { phrase: 'bilinçli ve güvenli bir seçim', fallbackProgress: 0.88 },
  ]);

  useLicSfx(stage === 1 || stage === 2 || stage === 3, isPlaying, 'tick', 0.14);
  useLicSfx(stage === 4, isPlaying, 'correct', 0.18);

  const cursorY = stage >= 3 ? 430 : stage === 2 ? 330 : 230;

  return (
    <LicStage
      ariaLabel="İndirmeden önce kontrol edilecek bilgiler sahnesi"
      eyebrow="BİLİNÇLİ SEÇİM"
      title="İndirmeden Önce Kontrol"
      tag="3 Temel Adım"
      caption="Lisans, yayıncı ve izinleri inceleyerek güvenli seçim yapabiliriz."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0">
        {/* Sol: Mağaza Uygulama Sayfası (t=0 tam net) */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between min-h-0">
          <div className="border-b border-slate-100 pb-3">
            <div className="text-[20px] font-black text-slate-900">Eğitici Matematik Uygulaması</div>
            <div className="text-[14px] font-semibold text-slate-600">Resmî Mağaza Sayfası</div>
          </div>

          <div className="space-y-3 my-auto py-2">
            <div
              className={`rounded-xl border-2 p-3.5 transition-all duration-300 ${
                stage >= 1 ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[13px] font-extrabold text-sky-800 uppercase">1. Adım</div>
              <div className="text-[17px] font-black text-slate-900">Lisans ve Ücret: Ücretsiz (Freeware)</div>
            </div>

            <div
              className={`rounded-xl border-2 p-3.5 transition-all duration-300 ${
                stage >= 2 ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[13px] font-extrabold text-sky-800 uppercase">2. Adım</div>
              <div className="text-[17px] font-black text-slate-900">Yayıncı: Güvenilir Eğitim Kurumu</div>
            </div>

            <div
              className={`rounded-xl border-2 p-3.5 transition-all duration-300 ${
                stage >= 3 ? 'bg-sky-50 border-sky-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[13px] font-extrabold text-sky-800 uppercase">3. Adım</div>
              <div className="text-[17px] font-black text-slate-900">İzinler: Yalnızca Gerekli Depolama</div>
            </div>
          </div>
        </div>

        {/* Sağ: Kontrol Sonucu */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={stage >= 1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Lisans ve ücret kontrol edildi</span>
            </div>
          </CueReveal>
          <CueReveal visible={stage >= 2}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Yayıncı bilgisi doğrulandı</span>
            </div>
          </CueReveal>
          <CueReveal visible={stage >= 3}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-[17px] font-bold text-slate-900">Uygulama izinleri incelendi</span>
            </div>
          </CueReveal>
          <CueReveal visible={stage >= 4}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 text-center">
              <div className="text-[19px] font-black text-emerald-950">
                Bilinçli ve Güvenli İndirme Hazır
              </div>
            </div>
          </CueReveal>
        </div>
      </div>

      {!thumbnail && <StagePointerCursor x={350} y={cursorY} clicking={stage >= 1} />}
    </LicStage>
  );
}

/* ============================================================================
 * SAHNE 15 — YAPAY ZEKÂ VE ETİK (data-visualization)
 * ========================================================================== */
export function Scene15AiEthics(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;

  const cDoubt = hasReachedCue(props, 'her zaman doğru sonuç vermeyebilir', 0.22);
  const cVerify = hasReachedCue(props, 'farklı ve güvenilir kaynaklardan kontrol etmeliyiz', 0.44);
  const cCopyright = hasReachedCue(props, 'telif ve lisans kurallarına', 0.66);
  const cPillars = hasReachedCue(props, 'adalet, doğruluk, telif ve sorumluluk', 0.82);

  useLicSfx(cVerify && !cPillars, isPlaying, 'soft-pop', 0.16);
  useLicSfx(cPillars, isPlaying, 'correct', 0.18);

  const pillars = [
    { label: 'Adalet', icon: Scale },
    { label: 'Doğruluk', icon: CheckCircle2 },
    { label: 'Telif', icon: ShieldCheck },
    { label: 'Sorumluluk', icon: Cpu },
  ];

  return (
    <LicStage
      ariaLabel="Yapay zekâ ve etik ilkeleri sahnesi"
      eyebrow="DİJİTAL SORUMLULUK"
      title="Yapay Zekâ ve Etik"
      tag="Doğrulama ve Telif"
      caption="Yapay zekâ çıktıları güvenilir kaynaklardan kontrol edilmelidir."
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden items-stretch">
        {/* Sol: Gerçek Sunucu ve İşlem Donanımı Fotoğrafı (t=0 tam net) */}
        <PhotoCard
          src={`${ASSET_BASE}/computer-hardware.jpg`}
          alt="Yapay zekâ yazılımlarını çalıştıran gerçek sunucu donanımı"
          label="Yazılım ve Donanım Altyapısı"
          sublabel="İnsan Ürünü"
          className="col-span-5"
          imgClassName="object-cover"
        />

        {/* Sağ: Doğrulama ve 4 Etik İlke */}
        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[17px] font-black text-slate-900">
                <Bot className="w-5 h-5 text-sky-700" />
                <span>Yapay Zekâ Yanıtı</span>
              </div>
              {cDoubt && (
                <span className="px-3 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[13px] font-extrabold">
                  Hata Yapabilir
                </span>
              )}
            </div>

            {cVerify && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-[15px] font-bold text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>2. Güvenilir Kaynakla Kontrol</span>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-[15px] font-bold text-emerald-900 flex items-center gap-2">
                  <Unlock className="w-4 h-4 shrink-0" />
                  <span>{cCopyright ? 'Telif ve Lisansa Dikkat' : 'Bilgi Doğrulama'}</span>
                </div>
              </div>
            )}
          </div>

          <CueReveal visible={cPillars}>
            <div className="grid grid-cols-4 gap-3">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.label}
                    className="rounded-2xl bg-white border-2 border-sky-400 p-4 text-center shadow-sm flex flex-col items-center gap-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-[17px] font-black text-slate-900">{p.label}</div>
                  </div>
                );
              })}
            </div>
          </CueReveal>
        </div>
      </div>
    </LicStage>
  );
}
