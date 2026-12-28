'use client';

import React from 'react';
import {
  AlertTriangle,
  BookCheck,
  Bot,
  Briefcase,
  CheckCircle2,
  FileEdit,
  Globe,
  GraduationCap,
  Lock,
  Megaphone,
  MonitorCheck,
  Palette,
  Presentation,
  Sparkles,
  Users,
} from 'lucide-react';
import { cueProgress, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  asset,
  CueReveal,
  PresentationStage,
  SP_COLORS,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

export const AiPresentationToolsScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const draftReached = hasReachedCue(props, 'sunum taslağı ve tasarım önerileri', 0.22);
  const errorReached = hasReachedCue(props, 'her zaman doğru olmayabilir', 0.52);
  const sourceReached = hasReachedCue(props, 'güvenilir kaynaklarla karşılaştırmalı', 0.7);
  const fixedReached = hasReachedCue(props, 'kendi anlatımımızla geliştirmeliyiz', 0.86);

  useSceneSfx(errorReached, isPlaying, 'impact', 0.16);
  useSceneSfx(fixedReached, isPlaying, 'victory', 0.2);

  return (
    <PresentationStage
      ariaLabel="Yapay Zekâ Sunum Hazırlamaya Nasıl Yardımcı Olur?"
      title="Yapay Zekâ ile Sunum Taslağı"
      tag="Yapay Zekâ & Doğruluk"
      caption="Yapay Zekâ = Yardımcı Araç  •  Kontrol Et, Düzelt, Geliştir"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: AI Prompt + Generated Draft */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-sm p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6 text-indigo-700" />
            </div>
            <div className="flex-1 rounded-xl bg-slate-100 border border-slate-200 px-3.5 py-2 text-[16px] font-bold text-slate-900">
              Konu: Güneş Sistemi sunum taslağı oluştur
            </div>
          </div>

          <div className="my-auto space-y-3">
            <CueReveal visible={draftReached}>
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-4">
                <div className="text-[13px] font-extrabold uppercase text-sky-800">
                  Üretilen Taslak – Slayt 1
                </div>
                <div className="text-[19px] font-black text-slate-900 mt-1">
                  Güneş Sistemi ve Gezegenler
                </div>
              </div>
            </CueReveal>

            <CueReveal visible={draftReached}>
              <div
                className="rounded-xl border-2 p-4 transition-colors"
                style={{
                  backgroundColor: fixedReached
                    ? SP_COLORS.successSoft
                    : errorReached
                      ? SP_COLORS.errorSoft
                      : '#F8FAFC',
                  borderColor: fixedReached
                    ? SP_COLORS.success
                    : errorReached
                      ? SP_COLORS.error
                      : '#CBD5E1',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-extrabold uppercase text-slate-600">
                    Taslak Bilgisi
                  </span>
                  {errorReached && !fixedReached && (
                    <span className="flex items-center gap-1 text-[13px] font-extrabold text-rose-700">
                      <AlertTriangle className="w-4 h-4" /> Kontrol Et!
                    </span>
                  )}
                  {fixedReached && (
                    <span className="flex items-center gap-1 text-[13px] font-extrabold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4" /> Düzeltildi
                    </span>
                  )}
                </div>
                <div className="text-[19px] font-black text-slate-900 mt-1">
                  {fixedReached
                    ? 'Güneş Sistemi’nde 8 gezegen bulunur.'
                    : 'Güneş Sistemi’nde 12 gezegen vardır.'}
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Right: Fact Checking with Reliable Source */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={sourceReached}>
            <div className="rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-5 space-y-3">
              <div className="flex items-center gap-2 text-sky-800 font-black text-[18px]">
                <BookCheck className="w-6 h-6" />
                <span>Güvenilir Ders Kaynağı</span>
              </div>
              <div className="h-[140px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                <img
                  src={asset('solar-system.jpg')}
                  alt="Güneş Sistemi"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-[16px] font-bold text-slate-900">
                Doğrulanmış bilgi: 8 gezegen (Merkür’den Neptün’e)
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={fixedReached}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-[16px] font-extrabold text-emerald-950">
              Sorumluluk hazırlayan kişidedir.
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const PresentationSoftwareSelectionScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const c1 = hasReachedCue(props, 'erişilebilirliğe bakmalıyız', 0.14);
  const c2 = hasReachedCue(props, 'kullanım kolaylığını', 0.44);
  const c3 = hasReachedCue(props, 'ortak çalışma desteği', 0.62);
  const c4 = hasReachedCue(props, 'tema ve tasarım seçenekleri', 0.75);
  const c5 = hasReachedCue(props, 'doğru programı seçebiliriz', 0.88);

  useSceneSfx(c5, isPlaying, 'victory', 0.2);

  const criteria = [
    {
      title: '1. Erişilebilirlik',
      desc: 'Cihaz uyumu, internet ihtiyacı, ücretsiz/ücretli olma',
      icon: Globe,
      show: c1,
    },
    {
      title: '2. Kullanım Kolaylığı',
      desc: 'Araçlara hızlı ve anlaşılır erişim',
      icon: MonitorCheck,
      show: c2,
    },
    {
      title: '3. Ortak Çalışma',
      desc: 'Grup projelerinde aynı anda düzenleme',
      icon: Users,
      show: c3,
    },
    {
      title: '4. Tasarım Seçenekleri',
      desc: 'Hazır tema ve şablon çeşitliliği',
      icon: Palette,
      show: c4,
    },
    {
      title: '5. Amaca Uygunluk',
      desc: 'İhtiyaca en uygun programı seçme',
      icon: CheckCircle2,
      show: c5,
    },
  ];

  return (
    <PresentationStage
      ariaLabel="İhtiyacına Uygun Programı Seç"
      title="İhtiyacına Uygun Programı Seç"
      tag="Seçim Ölçütleri"
      caption="Erişilebilirlik • Kullanım Kolaylığı • Ortak Çalışma • Tasarım • Amaç"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-stretch">
        {/* Left: Student Computer Workstation Photo */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-300 shadow-sm p-4 flex flex-col justify-center gap-3">
          <div className="h-[270px] shrink-0 rounded-xl overflow-hidden border border-slate-200">
            <img
              src={asset('computer-workstation.jpg')}
              alt="Bilgisayar çalışma ortamı"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-[16px] font-bold text-slate-800 text-center">
            Program seçimi imkânlara ve amaca göre yapılır.
          </div>
        </div>

        {/* Right: 5 Criteria */}
        <div className="col-span-7 flex flex-col justify-center gap-2.5">
          {criteria.map((item) => {
            const Icon = item.icon;
            return (
              <CueReveal key={item.title} visible={item.show}>
                <div className="rounded-xl bg-white border border-slate-200 px-4 py-2.5 flex items-center gap-3.5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-sky-100 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-sky-800" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[17px] font-black text-slate-900">{item.title}</div>
                    <div className="text-[14px] font-semibold text-slate-600">{item.desc}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </PresentationStage>
  );
};

export const PresentationFileFormatsScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const pptxReached = hasReachedCue(props, 'PPTX', 0.18);
  const odpReached = hasReachedCue(props, 'ODP', 0.36);
  const editReached = hasReachedCue(props, 'değişiklik yapabiliriz', 0.54);
  const pdfReached = hasReachedCue(props, 'PDF biçiminde', 0.72);
  const lockReached = hasReachedCue(props, 'görünümü korunur', 0.86);

  useSceneSfx(pdfReached, isPlaying, 'victory', 0.18);

  return (
    <PresentationStage
      ariaLabel="PPTX, ODP ve PDF"
      title="PPTX, ODP ve PDF"
      tag="Dosya Biçimleri"
      caption=".pptx (Düzenlenebilir)  •  .odp (Düzenlenebilir)  •  .pdf (Sabit Görünüm)"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 gap-6 items-stretch">
        {/* PPTX */}
        <div
          className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm transition-all"
          style={{
            borderColor: pptxReached ? '#EA580C' : '#CBD5E1',
          }}
        >
          <div className="flex items-center justify-between">
            <img src={asset('powerpoint-logo.svg')} alt="PowerPoint" className="w-12 h-12 object-contain" />
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-950 text-[14px] font-black">
              .pptx
            </span>
          </div>
          <div>
            <div className="text-[22px] font-black text-slate-900">PowerPoint Biçimi</div>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              {editReached ? 'Sonradan açılıp düzenlenebilir.' : 'Microsoft PowerPoint dosyası'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-[15px]">
            <FileEdit className="w-5 h-5" />
            <span>Düzenlenebilir</span>
          </div>
        </div>

        {/* ODP */}
        <CueReveal visible={odpReached} className="h-full">
          <div className="h-full rounded-2xl bg-white border-2 border-sky-400 p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <img
                src={asset('libreoffice-impress-logo.svg')}
                alt="LibreOffice Impress"
                className="w-12 h-12 object-contain"
              />
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[14px] font-black">
                .odp
              </span>
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Impress Biçimi</div>
              <p className="text-[15px] font-semibold text-slate-700 mt-1">
                {editReached ? 'Üzerinde yeniden değişiklik yapılabilir.' : 'LibreOffice Impress dosyası'}
              </p>
            </div>
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-[15px]">
              <FileEdit className="w-5 h-5" />
              <span>Düzenlenebilir</span>
            </div>
          </div>
        </CueReveal>

        {/* PDF */}
        <CueReveal visible={pdfReached} className="h-full">
          <div className="h-full rounded-2xl bg-white border-2 border-rose-500 p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center">
                <Lock className="w-7 h-7 text-rose-700" />
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-950 text-[14px] font-black">
                .pdf
              </span>
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Sabit Görünüm</div>
              <p className="text-[15px] font-semibold text-slate-700 mt-1">
                {lockReached
                  ? 'Paylaşırken tasarım ve yazı düzeni bozulmaz.'
                  : 'Görünümü koruyan paylaşım biçimi'}
              </p>
            </div>
            <div className="flex items-center gap-2 text-rose-800 font-extrabold text-[15px]">
              <Lock className="w-5 h-5" />
              <span>Sabit & Paylaşıma Uygun</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </PresentationStage>
  );
};

export const PresentationUseCasesScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const schoolReached = hasReachedCue(props, 'okul ödevlerinde', 0.1);
  const productReached = hasReachedCue(props, 'ürün tanıtımlarında', 0.25);
  const seminarReached = hasReachedCue(props, 'seminerlerde', 0.35);
  const inviteReached = hasReachedCue(props, 'duyuru ve basit davetiyeler', 0.48);
  const timeReached = hasReachedCue(props, 'zaman kazandırıp kazandırmadığına', 0.65);
  const fitReached = hasReachedCue(props, 'çok uygun olabilir', 0.85);

  useSceneSfx(fitReached, isPlaying, 'victory', 0.18);

  return (
    <PresentationStage
      ariaLabel="Sunum Programları Nerelerde Kullanılır?"
      title="Sunum Programları Nerelerde Kullanılır?"
      tag="Kullanım & Verimlilik"
      caption="Eğitim • Proje • Ürün Tanıtımı • Seminer • Duyuru ve Davetiye"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Real Photos */}
        <div className="col-span-6 grid grid-rows-2 gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-slate-300 p-3 flex items-center gap-4 overflow-hidden shadow-sm">
            <div className="w-[190px] h-full shrink-0 rounded-xl overflow-hidden border border-slate-200">
              <img
                src={asset('student-presentation.jpg')}
                alt="Sınıfta sunum yapan öğrenci"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-[13px] font-extrabold uppercase text-sky-700">Okul & Proje</div>
              <div className="text-[19px] font-black text-slate-900">Ders ve Proje Sunumu</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">
                {schoolReached ? 'Sınıf içi görsel anlatım' : 'Eğitim ortamı'}
              </div>
            </div>
          </div>

          <CueReveal visible={seminarReached} className="min-h-0">
            <div className="h-full rounded-2xl bg-white border border-slate-300 p-3 flex items-center gap-4 overflow-hidden shadow-sm">
              <div className="w-[190px] h-full shrink-0 rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={asset('digital-projector.jpg')}
                  alt="Projeksiyon cihazı"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase text-indigo-700">
                  Büyük Ekran
                </div>
                <div className="text-[19px] font-black text-slate-900">Seminer ve Tanıtım</div>
                <div className="text-[14px] font-semibold text-slate-600 mt-1">
                  Projeksiyon ile geniş kitlelere aktarım
                </div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Use Cases + Efficiency Evaluation */}
        <div className="col-span-6 flex flex-col justify-center gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-2.5 shadow-sm">
              <GraduationCap className="w-5 h-5 text-sky-700 shrink-0" />
              <span className="text-[16px] font-bold text-slate-900">Eğitim ve Proje</span>
            </div>
            <CueReveal visible={productReached}>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-2.5 shadow-sm">
                <Briefcase className="w-5 h-5 text-indigo-700 shrink-0" />
                <span className="text-[16px] font-bold text-slate-900">Ürün Tanıtımı</span>
              </div>
            </CueReveal>
            <CueReveal visible={seminarReached}>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-2.5 shadow-sm">
                <Presentation className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="text-[16px] font-bold text-slate-900">Seminerler</span>
              </div>
            </CueReveal>
            <CueReveal visible={inviteReached}>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-2.5 shadow-sm">
                <Megaphone className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="text-[16px] font-bold text-slate-900">Duyuru & Davetiye</span>
              </div>
            </CueReveal>
          </div>

          <CueReveal visible={timeReached}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-sky-950">Verimlilik Değerlendirmesi</div>
              <ul className="mt-1.5 space-y-1 text-[15px] font-semibold text-sky-900">
                <li>• Zaman kazandırıyor mu?</li>
                <li>• Araçlar kolay bulunuyor mu?</li>
                <li>• Gereken dosya biçimini destekliyor mu?</li>
              </ul>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const PresentationFinalReviewScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;

  // Summary cues
  const s1 = hasReachedCue(props, 'slaytlar ve görsellerle', 0.04);
  const s2 = hasReachedCue(props, 'tek bir ana fikri', 0.1);
  const s3 = hasReachedCue(props, 'Tema ortak tasarımı', 0.15);
  const s4 = hasReachedCue(props, 'Geçiş slaytlar arasında', 0.2);
  const s5 = hasReachedCue(props, 'animasyon ise slayt içindeki nesnelerde', 0.24);
  const s6 = hasReachedCue(props, 'Yapay zekâ taslak hazırlamaya', 0.29);
  const s7 = hasReachedCue(props, 'bilgileri kontrol etmeliyiz', 0.32);
  const s8 = hasReachedCue(props, 'PPTX veya ODP', 0.35);

  // Quiz 1 cues
  const q1Start = hasReachedCue(props, 'Birinci sorumuz geliyor', 0.38);
  const q1ThinkP = cueProgress(props, 'ekranın kayarak değişmesi hangi özelliktir', 0.4, 0.46, 3.0);
  const q1Ans = hasReachedCue(props, 'Doğru cevap geçiştir', 0.47);

  // Quiz 2 cues
  const q2Start = hasReachedCue(props, 'İkinci sorumuz', 0.54);
  const q2ThinkP = cueProgress(props, 'Hangi dosya biçimini seçmelisin', 0.56, 0.62, 3.0);
  const q2Ans = hasReachedCue(props, "Doğru cevap PDF'dir", 0.63);

  // Quiz 3 cues
  const q3Start = hasReachedCue(props, 'Son sorumuz', 0.7);
  const q3ThinkP = cueProgress(props, 'Ne yapmalısın', 0.72, 0.79, 3.0);
  const q3Ans = hasReachedCue(props, 'güvenilir bir kaynakla karşılaştırmalısın', 0.8);

  // Closing cue
  const closingReached = hasReachedCue(props, 'Harika! Artık sunum programlarının', 0.89);

  useSceneSfx(q1Ans || q2Ans || q3Ans, isPlaying, 'victory', 0.2);
  useSceneSfx(closingReached, isPlaying, 'victory', 0.22);

  const activePhase = closingReached
    ? 'closing'
    : q3Start
      ? 'q3'
      : q2Start
        ? 'q2'
        : q1Start
          ? 'q1'
          : 'summary';

  return (
    <PresentationStage
      ariaLabel="Öğrendiklerimizi Kontrol Edelim"
      title={
        activePhase === 'closing'
          ? 'Tebrikler! Konuyu Tamamladın'
          : activePhase === 'summary'
            ? 'Öğrendiklerimizi Hatırlayalım'
            : 'Çözümlü Kontrol Soruları'
      }
      tag={activePhase === 'summary' ? 'Genel Özet' : activePhase === 'closing' ? 'Kapanış' : 'Kontrol'}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center">
        {/* PHASE 1: Summary Grid */}
        {activePhase === 'summary' && (
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: 'Sunum', desc: 'Slaytlar ve görsellerle etkili anlatım', show: s1 },
              { title: 'Slayt', desc: 'Tek bir ana fikri anlatan sayfa', show: s2 },
              { title: 'Tema', desc: 'Tüm slaytlara ortak tasarım', show: s3 },
              {
                title: 'Geçiş & Animasyon',
                desc: 'Geçiş slaytlar arası, animasyon nesne içi',
                show: s4 || s5,
              },
              {
                title: 'Yapay Zekâ',
                desc: 'Taslak üretir; bilgi mutlaka kontrol edilir',
                show: s6 || s7,
              },
              {
                title: 'PPTX / ODP / PDF',
                desc: 'PPTX-ODP düzenlenebilir, PDF sabit',
                show: s8,
              },
            ].map((c, idx) => (
              <div
                key={c.title}
                className="rounded-2xl bg-white border-2 p-5 shadow-sm transition-all duration-300"
                style={{
                  opacity: idx === 0 || c.show ? 1 : 0.28,
                  borderColor: c.show ? SP_COLORS.accent : '#CBD5E1',
                }}
              >
                <div className="text-[20px] font-black text-slate-900">{c.title}</div>
                <div className="text-[15px] font-semibold text-slate-700 mt-1.5">{c.desc}</div>
              </div>
            ))}
          </div>
        )}

        {/* PHASE 2: Quiz 1 */}
        {activePhase === 'q1' && (
          <div className="max-w-[920px] mx-auto w-full space-y-5">
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-6 shadow-md">
              <div className="text-[13px] font-extrabold uppercase text-sky-700">Soru 1 / 3</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                Bir sunumda bir slayttan diğerine geçerken ekranın kayarak değişmesi hangi özelliktir?
              </div>
            </div>
            <CueReveal visible={q1Ans}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[22px] font-black text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  <span>Doğru Cevap: Geçiş</span>
                </div>
                <p className="text-[17px] font-semibold text-emerald-950 mt-2">
                  Geçiş slaytlar arası değişimdir. Animasyon ise slayt içindeki yazı veya görselin hareketidir.
                </p>
              </div>
            </CueReveal>
          </div>
        )}

        {/* PHASE 3: Quiz 2 */}
        {activePhase === 'q2' && (
          <div className="max-w-[920px] mx-auto w-full space-y-5">
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-6 shadow-md">
              <div className="text-[13px] font-extrabold uppercase text-sky-700">Soru 2 / 3</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                Hazırladığın sunumu arkadaşına gönderirken görünümünün korunmasını istiyorsun. Hangi dosya biçimini seçmelisin?
              </div>
            </div>
            <CueReveal visible={q2Ans}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[22px] font-black text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  <span>Doğru Cevap: PDF</span>
                </div>
                <p className="text-[17px] font-semibold text-emerald-950 mt-2">
                  PDF görünümü koruyarak paylaşmak için uygundur. PPTX ve ODP ise düzenlenebilir biçimlerdir.
                </p>
              </div>
            </CueReveal>
          </div>
        )}

        {/* PHASE 4: Quiz 3 */}
        {activePhase === 'q3' && (
          <div className="max-w-[920px] mx-auto w-full space-y-5">
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-6 shadow-md">
              <div className="text-[13px] font-extrabold uppercase text-sky-700">Soru 3 / 3</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                Yapay zekâ ile hazırladığın sunumda bir bilginin yanlış olduğunu fark ettin. Ne yapmalısın?
              </div>
            </div>
            <CueReveal visible={q3Ans}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-6 shadow-sm space-y-1.5">
                <div className="flex items-center gap-2 text-[22px] font-black text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                  <span>Kontrol Et, Düzelt ve Geliştir</span>
                </div>
                <p className="text-[17px] font-semibold text-emerald-950">
                  Güvenilir kaynakla karşılaştır, yanlışı düzelt ve kendi anlatımınla düzenle. Doğruluktan hazırlayan kişi sorumludur.
                </p>
              </div>
            </CueReveal>
          </div>
        )}

        {/* PHASE 5: Closing */}
        {activePhase === 'closing' && (
          <div className="max-w-[920px] mx-auto w-full rounded-3xl bg-white border-2 border-sky-500 shadow-lg p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-sky-100 mx-auto flex items-center justify-center">
              <Sparkles className="w-9 h-9 text-sky-700" />
            </div>
            <div className="text-[32px] font-black text-slate-900 leading-tight">
              İyi Sunum = Doğru Bilgi + Sade Tasarım + Etkili Anlatım
            </div>
            <div className="text-[18px] font-semibold text-slate-600">
              Çok fazla efekt değil, sade ve anlaşılır anlatım sunumu güçlü kılar.
            </div>
          </div>
        )}
      </div>

      {/* Thinking timers strictly above subtitle zone */}
      {!thumbnail && activePhase === 'q1' && !q1Ans && (
        <ThinkTimerPill y={588} label="Cevabı Düşün" secondsTotal={3} progress={q1ThinkP} />
      )}
      {!thumbnail && activePhase === 'q2' && !q2Ans && (
        <ThinkTimerPill y={588} label="Cevabı Düşün" secondsTotal={3} progress={q2ThinkP} />
      )}
      {!thumbnail && activePhase === 'q3' && !q3Ans && (
        <ThinkTimerPill y={588} label="Cevabı Düşün" secondsTotal={3} progress={q3ThinkP} />
      )}
    </PresentationStage>
  );
};
