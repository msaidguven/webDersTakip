'use client';

import React from 'react';
import { BookOpen, Crown, Landmark, Scale, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, HIST_COLORS, MuseumPhotoCard, QuizOptionRow, ThinkingBadge } from './shared';

/** SAHNE 34 — Medeniyet Mirasının Büyük Özeti (process-flow) */
export function S34CivilizationSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const turkReached = hasReachedCue(props, 'yönetim, hukuk, ordu', 0.14);
  const islamReached = hasReachedCue(props, 'eğitim, bilim, hukuk', 0.42);
  const artReached = hasReachedCue(props, 'mimari ve sanat', 0.65);
  const sharedP = easeOutCubic(cueProgress(props, 'insanlığın ortak mirasını', 0.78, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medeniyet Mirası Özeti" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Medeniyet, İnsanlığın Ortak Birikimidir
        </div>
      </VideoStageFrame>
    );
  }

  const cards = [
    { img: `${ASSET_BASE}/orhun-kultigin.jpg`, title: 'Orhun Yazıtları', tag: 'Yazılı Miras', active: turkReached },
    { img: `${ASSET_BASE}/bezeklik-uygur.jpg`, title: 'Bezeklik & Sanat', tag: 'Uygur Sanatı', active: turkReached },
    { img: `${ASSET_BASE}/mescidi-nebevi.jpg`, title: 'Suffe & Eğitim', tag: 'İlk Eğitim', active: islamReached },
    { img: `${ASSET_BASE}/abbasi-beytulhikme-tasvir.jpg`, title: 'Beytülhikme', tag: 'Bilim & Çeviri', active: islamReached },
    { img: `${ASSET_BASE}/kurtuba-ulu-camii.jpg`, title: 'Kurtuba & Samerra', tag: 'Mimari', active: artReached },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medeniyet Mirasının Büyük Özeti"
      eyebrow="Bölüm 6 • Bütüncül Sentez"
      title="Medeniyet, İnsanlığın Ortak Birikimidir"
      rightTag="Ortak Miras"
      caption="Türkistan ve İslam medeniyeti bilgi, hukuk, sanat ve mimariyi geleceğe aktardı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-5 gap-3.5">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-xl bg-white border-2 shadow-sm overflow-hidden flex flex-col min-h-0"
              style={{ borderColor: c.active ? HIST_COLORS.teal : '#CBD5E1' }}
            >
              <div className="h-[155px] bg-slate-100 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-contain rounded" />
              </div>
              <div className="p-2.5 border-t border-slate-200">
                <div className="text-[14px] font-black text-slate-900 truncate">{c.title}</div>
                <div className="text-[12px] font-bold text-teal-800">{c.tag}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CueReveal show={turkReached}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm flex items-center gap-3" style={{ borderColor: HIST_COLORS.teal }}>
              <Crown className="w-7 h-7 text-teal-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-slate-900">İlk Türk Devletleri</div>
                <div className="text-[14px] font-semibold text-slate-600">Kurultay, töre, onluk sistem, oguş ve sanat</div>
              </div>
            </div>
          </CueReveal>
          <CueReveal show={islamReached || sharedP > 0.15}>
            <div className="p-4 rounded-2xl bg-white border-2 shadow-sm flex items-center gap-3" style={{ borderColor: HIST_COLORS.amber }}>
              <BookOpen className="w-7 h-7 text-amber-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-slate-900">İslam Medeniyeti (VII–XIII. yy)</div>
                <div className="text-[14px] font-semibold text-slate-600">Suffe, Medine Vesikası, Beytülhikme, İbn-i Sina</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 35 — Kontrol Sorusu 1: İlk Türk Devletleri (knowledge-challenge) */
export function S35CheckTurkishStates(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const qReached = hasReachedCue(props, 'Türk adını resmî devlet adı', 0.15);
  const waitReached = hasReachedCue(props, 'Biraz düşün', 0.45);
  const answerRevealed = hasReachedCue(props, 'Doğru cevap Göktürkler', 0.91);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Soru 1: İlk Türk Devletleri
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 1: İlk Türk Devletleri"
      eyebrow="Bölüm 6 • Öğrenme Kontrolü"
      title="Kontrol Sorusu 1"
      rightTag="5 sn Düşünme"
      caption={answerRevealed ? 'Cevap: Göktürkler — Türk adını resmî devlet adı olarak kullandılar.' : 'Soruyu dikkatlice oku ve cevabını zihninde belirle.'}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="p-6 rounded-2xl bg-white border-2 shadow-md flex items-center justify-between gap-4" style={{ borderColor: qReached ? HIST_COLORS.teal : '#CBD5E1' }}>
          <div className="text-[24px] font-black text-slate-900 leading-snug">
            Türk adını resmî devlet adı olarak kullanan ilk Türk devleti hangisidir?
          </div>
          <ThinkingBadge active={waitReached && !answerRevealed} answered={answerRevealed} />
        </div>

        <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-8 space-y-3 flex flex-col justify-center">
            <QuizOptionRow letter="A" text="Asya Hun Devleti" isCorrect={false} revealed={answerRevealed} />
            <QuizOptionRow letter="B" text="Göktürkler" isCorrect={true} revealed={answerRevealed} />
            <QuizOptionRow letter="C" text="Uygurlar" isCorrect={false} revealed={answerRevealed} />
          </div>
          <CueReveal show={answerRevealed} className="col-span-4 min-h-0">
            <MuseumPhotoCard
              src={`${ASSET_BASE}/orhun-kultigin.jpg`}
              alt="Göktürk dönemi Orhun Kitabeleri"
              title="Göktürkler • Orhun"
              subtitle="Türk adını resmî kullanan ilk devlet"
              imgHeight={185}
            />
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 36 — Kontrol Sorusu 2: Türk Devlet Yönetimi (interface-simulation) */
export function S36CheckStateSystem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gokReached = hasReachedCue(props, 'Gök Tanrı tarafından', 0.16);
  const waitReached = hasReachedCue(props, 'ne ad veriliyordu', 0.35);
  const answerRevealed = hasReachedCue(props, 'doğru cevap kut anlayışı', 0.81);
  const toreDiff = hasReachedCue(props, 'Töre ise', 0.88);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Soru 2: Kut ve Töre
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 2: Türk Devlet Yönetimi"
      eyebrow="Bölüm 6 • Öğrenme Kontrolü"
      title="Kontrol Sorusu 2"
      rightTag="Kavram Ayrımı"
      caption={answerRevealed ? 'Kut: Yönetme yetkisi | Töre: Yazısız hukuk kuralları' : 'Kut ve töre kavramlarını düşünerek cevabı seç.'}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="p-6 rounded-2xl bg-white border-2 shadow-md flex items-center justify-between gap-4" style={{ borderColor: gokReached ? HIST_COLORS.teal : '#CBD5E1' }}>
          <div className="text-[23px] font-black text-slate-900 leading-snug">
            Devleti yönetme yetkisinin Gök Tanrı tarafından hükümdara verildiğine inanılmasına ne ad verilir?
          </div>
          <ThinkingBadge active={waitReached && !answerRevealed} answered={answerRevealed} />
        </div>

        <svg viewBox="0 0 800 32" className="w-full h-[28px] shrink-0">
          <line x1="200" y1="16" x2="600" y2="16" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="200" cy="16" r="10" fill={answerRevealed ? '#059669' : '#94A3B8'} />
          <circle cx="600" cy="16" r="10" fill={toreDiff ? '#0369A1' : '#94A3B8'} />
        </svg>
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          <div
            className="p-6 rounded-2xl border-2 shadow-sm flex flex-col justify-center gap-2 transition-all duration-300"
            style={{
              borderColor: answerRevealed ? '#059669' : '#CBD5E1',
              backgroundColor: answerRevealed ? '#ECFDF5' : '#FFFFFF',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Crown className="w-7 h-7 text-amber-700" />
              <span className="text-[26px] font-black text-slate-900">Kut Anlayışı</span>
            </div>
            <p className="text-[16px] font-bold text-slate-700">
              {answerRevealed ? '✓ Doğru Cevap: Gök Tanrı tarafından verilen yönetme yetkisi.' : 'Kavramı zihninde değerlendir...'}
            </p>
          </div>

          <div
            className="p-6 rounded-2xl border-2 shadow-sm flex flex-col justify-center gap-2 transition-all duration-300"
            style={{
              borderColor: toreDiff ? HIST_COLORS.sky : '#CBD5E1',
              backgroundColor: toreDiff ? '#F0F9FF' : '#FFFFFF',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Scale className="w-7 h-7 text-sky-700" />
              <span className="text-[26px] font-black text-slate-900">Töre</span>
            </div>
            <p className="text-[16px] font-bold text-slate-700">
              {answerRevealed ? 'Toplum düzenini ve adaleti sağlayan yazısız hukuk kurallarıdır.' : 'İkinci kavramı karşılaştır...'}
            </p>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 37 — Kontrol Sorusu 3: İslam Medeniyetinde Bilim (knowledge-challenge) */
export function S37CheckIslamicCivilization(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const baghdadReached = hasReachedCue(props, "Bağdat'ta", 0.14);
  const askReached = hasReachedCue(props, 'bilim merkezinin adı', 0.28);
  const ans1Revealed = hasReachedCue(props, 'Evet, Beytülhikme', 0.73);
  const ans2Revealed = hasReachedCue(props, "İbn-i Sina'ya", 0.9);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Soru 3: Beytülhikme & İbn-i Sina
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 3: İslam Medeniyetinde Bilim"
      eyebrow="Bölüm 6 • Öğrenme Kontrolü"
      title="Kontrol Sorusu 3"
      rightTag="Bilim Mirası"
      caption={ans1Revealed ? "Beytülhikme: Bağdat'taki çeviri merkezi | İbn-i Sina: el-Kânûn fi't-Tıbb" : "Bağdat'taki büyük bilim merkezinin adını düşün."}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="p-5 rounded-2xl bg-white border-2 shadow-md flex items-center justify-between gap-4" style={{ borderColor: baghdadReached || askReached ? HIST_COLORS.teal : '#CBD5E1' }}>
          <div className="text-[22px] font-black text-slate-900">
            Abbâsîler döneminde Bağdat&apos;ta farklı medeniyetlere ait eserlerin çevrildiği bilim merkezi hangisidir?
          </div>
          <ThinkingBadge active={!ans1Revealed} answered={ans1Revealed} />
        </div>

        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          <div className="rounded-2xl bg-white border-2 p-4 shadow-sm flex flex-col justify-between min-h-0" style={{ borderColor: ans1Revealed ? '#059669' : '#CBD5E1' }}>
            <MuseumPhotoCard
              src={`${ASSET_BASE}/abbasi-beytulhikme-tasvir.jpg`}
              alt="Bağdat kütüphanesi"
              title={ans1Revealed ? '✓ Cevap 1: Beytülhikme' : '1. Bilim Merkezi (Düşün...)'}
              subtitle={ans1Revealed ? 'Bağdat’taki çeviri ve ilim merkezi' : 'Cevap birazdan açıklanacak'}
              imgHeight={175}
              isRepresentative
            />
          </div>

          <div className="rounded-2xl bg-white border-2 p-4 shadow-sm flex flex-col justify-between min-h-0" style={{ borderColor: ans2Revealed ? '#059669' : '#CBD5E1' }}>
            <MuseumPhotoCard
              src={`${ASSET_BASE}/ibni-sina-portre.jpg`}
              alt="İbn-i Sina"
              title={ans2Revealed ? "✓ Cevap 2: İbn-i Sina" : "2. el-Kânûn fi't-Tıbb Yazarı"}
              subtitle={ans2Revealed ? "el-Kânûn fi't-Tıbb eserinin yazarı" : 'Düşünme süresi sonrası açılacak'}
              imgHeight={175}
            />
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 38 — Kapanış: Geçmişten Geleceğe Ortak Miras (spatial-transformation) */
export function S38FinalReflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hubReached = hasReachedCue(props, 'bilim merkezleri', 0.14);
  const waitReached = hasReachedCue(props, 'çeviri faaliyetleri', 0.25);
  const flowP = easeInOutCubic(cueProgress(props, 'gelecek nesillere ulaşmasını', 0.68, 0.88, 1.0));
  const finalReached = hasReachedCue(props, 'ortak bir mirasın parçasıdır', 0.88);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ortak Miras Kapanış" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Bilgi Paylaşıldıkça Ortak Miras Olur
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış: Geçmişten Geleceğe Ortak Miras"
      eyebrow="Bölüm 6 • Çıkarım ve Kapanış"
      title="Bilgi Paylaşıldıkça İnsanlığın Ortak Mirası Olur"
      rightTag="7 sn Düşünme"
      caption="Geçmişte üretilen bilgiler çeviri ve eğitim yoluyla günümüze ulaştı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="p-5 rounded-2xl bg-white border-2 shadow-md flex items-center justify-between gap-4" style={{ borderColor: hubReached || waitReached ? HIST_COLORS.amber : '#CBD5E1' }}>
          <div className="text-[21px] font-black text-slate-900">
            Geçmişte kurulan bilim merkezleri ve çeviri faaliyetleri günümüz dünyasını nasıl etkilemiş olabilir?
          </div>
          <ThinkingBadge active={!finalReached && flowP < 0.1} answered={flowP > 0.2 || finalReached} label="7 sn Düşün" />
        </div>

        <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-5 flex flex-col min-h-0">
            <MuseumPhotoCard
              src={`${ASSET_BASE}/abbasi-beytulhikme-tasvir.jpg`}
              alt="Bilim ve çeviri mirası"
              title="Bilim Merkezleri & Çeviri"
              subtitle="Geçmişin bilgi birikimi"
              imgHeight={215}
              isRepresentative
            />
          </div>

          <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-md p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-teal-800 text-[15px] font-extrabold uppercase">
              <Sparkles className="w-5 h-5" />
              <span>Geçmişten Bugüne Bilgi Aktarımı</span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-2">
              {[
                { label: 'Türkistan', sub: 'Yönetim, Hukuk, Sanat', active: true },
                { label: 'İslam Medeniyeti', sub: 'Çeviri, Bilim, Mimari', active: flowP > 0.15 },
                { label: 'Günümüz Dünyası', sub: 'Ortak İnsanlık Mirası', active: flowP > 0.45 || finalReached },
              ].map((step) => (
                <CueReveal key={step.label} show={step.active}>
                  <div
                    className="p-4 rounded-xl border-2 text-center h-full"
                    style={{
                      borderColor: HIST_COLORS.teal,
                      backgroundColor: '#F0FDFA',
                    }}
                  >
                    <Landmark className="w-6 h-6 text-teal-700 mx-auto mb-1" />
                    <div className="text-[17px] font-black text-slate-900">{step.label}</div>
                    <div className="text-[13px] font-semibold text-slate-600 mt-0.5">{step.sub}</div>
                  </div>
                </CueReveal>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[15px] font-extrabold text-emerald-900 text-center">
              Bilgi paylaşıldıkça gelecek nesillere aktarılan ortak bir mirasa dönüşür.
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
