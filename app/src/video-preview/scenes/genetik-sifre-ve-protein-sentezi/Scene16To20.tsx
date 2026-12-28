'use client';

import React from 'react';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BIO_COLORS,
  BioPhotoCard,
  BioStage,
  CueReveal,
  FlowArrow,
  ThinkTimer,
  r2,
} from './shared';

/** SAHNE 16 — Jel Elektroforez ve DNA Parmak İzi (data-visualization) */
export function GsScene16JelElektroforez(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const runP = cueProgress(props, 'elektrik alanının etkisiyle', 0.3, 0.72, 1.8);
  const showSmall = hasReachedCue(props, 'Küçük parçalar', 0.52);
  const showFingerprint = hasReachedCue(props, 'DNA parmak izi analizine', 0.78);

  const smallY = lerp(58, 252, easeOutCubic(runP));
  const medY = lerp(58, 178, easeOutCubic(runP));
  const largeY = lerp(58, 114, easeOutCubic(runP));

  return (
    <BioStage
      ariaLabel="Jel elektroforez ve DNA parmak izi"
      title="Jel Elektroforez ve DNA Parmak İzi"
      rightTag="Büyüklüğe Göre Ayrıştırma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Agaroz Jel Elektroforez Fotoğrafı */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="gel-electrophoresis.jpg"
            alt="UV ışık altında agaroz jel elektroforez DNA bantları"
            label="Agaroz Jel Elektroforez"
            sublabel="Farklı uzunluktaki DNA parçaları bantlar oluşturur"
            accentColor={BIO_COLORS.violet}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Elektrik alanında DNA göçü simülasyonu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[15px] font-extrabold text-violet-800">
              Jel İçinde DNA Parçalarının Hareketi
            </span>
            {showFingerprint && (
              <span className="px-3 py-1 rounded-full bg-violet-100 border border-violet-300 text-[13px] font-black text-violet-950">
                DNA Parmak İzi Analizi
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 340" className="w-full h-full">
              {/* Jel tepsisi */}
              <rect x={80} y={30} width={440} height={280} rx={16} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={3} />
              <text x={50} y={56} fontSize={20} fontWeight={900} fill="#E11D48">
                −
              </text>
              <text x={50} y={300} fontSize={20} fontWeight={900} fill="#059669">
                +
              </text>

              {/* Kuyucuklar */}
              <rect x={165} y={44} width={76} height={18} rx={4} fill="#475569" />
              <rect x={345} y={44} width={76} height={18} rx={4} fill="#475569" />
              <text x={203} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill="#334155">
                Örnek 1
              </text>
              <text x={383} y={24} textAnchor="middle" fontSize={14} fontWeight={800} fill="#334155">
                Örnek 2
              </text>

              {/* Örnek 1 bantları */}
              <rect x={173} y={r2(largeY)} width={60} height={12} rx={4} fill="#5B21B6" />
              <rect x={173} y={r2(medY)} width={60} height={12} rx={4} fill="#7C3AED" />
              <rect x={173} y={r2(smallY)} width={60} height={12} rx={4} fill="#0D9488" />

              {/* Örnek 2 bantları */}
              <rect x={353} y={r2(largeY + 14)} width={60} height={12} rx={4} fill="#5B21B6" />
              <rect x={353} y={r2(smallY)} width={60} height={12} rx={4} fill="#0D9488" />

              {showSmall && (
                <g>
                  <text x={450} y={120} fontSize={13} fontWeight={800} fill="#475569">
                    Büyük (Geride)
                  </text>
                  <text x={450} y={260} fontSize={13} fontWeight={900} fill="#0F766E">
                    Küçük (Uzakta)
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 17 — Model Organizmalar ve İnsan Genom Projesi (timeline-map) */
export function GsScene17ModelOrganizmalarIgp(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showMouse = hasReachedCue(props, 'Fare', 0.25);
  const showYeast = hasReachedCue(props, 'maya mantarı', 0.42);
  const showFly = hasReachedCue(props, 'Drosophila', 0.58);
  const showHgp = hasReachedCue(props, 'İnsan Genom Projesi', 0.74);

  return (
    <BioStage
      ariaLabel="Model organizmalar ve İnsan Genom Projesi"
      title="Model Organizmalar ve İnsan Genom Projesi"
      rightTag="Genetik Haritalama"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        <div className={`col-span-3 min-h-0 transition-opacity duration-500 ${showMouse ? 'opacity-100' : 'opacity-80'}`}>
          <BioPhotoCard
            src="laboratory-mouse.jpg"
            alt="Laboratuvar faresi bilimsel fotoğrafı"
            label="1. Fare"
            sublabel="Memeli genetiği model organizması"
            accentColor={BIO_COLORS.sky}
            imgHeightClass="h-[250px]"
          />
        </div>
        <div className={`col-span-3 min-h-0 transition-opacity duration-500 ${showYeast ? 'opacity-100' : 'opacity-30'}`}>
          <BioPhotoCard
            src="yeast.jpg"
            alt="Saccharomyces cerevisiae maya mantarı mikroskobu"
            label="2. Maya Mantarı"
            sublabel="Tek hücreli ökaryot modeli"
            accentColor={BIO_COLORS.amber}
            imgHeightClass="h-[250px]"
          />
        </div>
        <div className={`col-span-3 min-h-0 transition-opacity duration-500 ${showFly ? 'opacity-100' : 'opacity-30'}`}>
          <BioPhotoCard
            src="drosophila.jpg"
            alt="Drosophila melanogaster meyve sineği"
            label="3. Drosophila"
            sublabel="Klasik kalıtım ve gen haritalama"
            accentColor={BIO_COLORS.teal}
            imgHeightClass="h-[250px]"
          />
        </div>
        <div className={`col-span-3 min-h-0 transition-opacity duration-500 ${showHgp ? 'opacity-100' : 'opacity-30'}`}>
          <BioPhotoCard
            src="human-genome-project.jpg"
            alt="İnsan Genom Projesi zaman çizelgesi ve dizileme"
            label="4. İnsan Genomu"
            sublabel="Baz dizilimi haritalandırıldı"
            accentColor={BIO_COLORS.violet}
            imgHeightClass="h-[250px]"
          />
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 18 — Transgenik Canlılar, Gen Terapisi ve Klonlama (spatial-transformation) */
export function GsScene18TransgenikGenTerapisiKlonlama(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showTransgenic = hasReachedCue(props, 'transgenik canlı', 0.25);
  const showTherapy = hasReachedCue(props, 'Gen terapisi', 0.45);
  const showVector = hasReachedCue(props, 'virüs vektörleri', 0.62);
  const showCloning = hasReachedCue(props, 'Oyalı ve Zarife', 0.78);

  return (
    <BioStage
      ariaLabel="Transgenik canlılar, gen terapisi ve klonlama"
      title="Transgenik Canlılar, Gen Terapisi ve Klonlama"
      rightTag="Biyoteknoloji Uygulamaları"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* 1. Transgenik Canlı */}
        <div className="col-span-4 rounded-2xl bg-white/95 border-2 border-teal-300 shadow-sm p-4 flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[13px] font-extrabold">
              1. Gen Aktarımı
            </span>
            <h3 className="text-[22px] font-black text-slate-900 mt-2">
              Transgenik Canlı
            </h3>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              Genomuna dış kaynaklı gen eklenmiş canlıdır.
            </p>
          </div>
          <div className={`rounded-xl bg-teal-50 border border-teal-200 p-3 mt-3 transition-opacity ${showTransgenic ? 'opacity-100' : 'opacity-60'}`}>
            <svg viewBox="0 0 280 120" className="w-full h-[110px]">
              <rect x={16} y={40} width={88} height={38} rx={10} fill="#D97706" />
              <text x={60} y={64} textAnchor="middle" fontSize={13} fontWeight={900} fill="#FFFFFF">
                Dış Gen
              </text>
              <FlowArrow x1={110} y1={59} x2={156} y2={59} progress={1} color="#0D9488" strokeWidth={4} />
              <circle cx={210} cy={59} r={40} fill="#CCFBF1" stroke="#0D9488" strokeWidth={3} />
              <text x={210} y={64} textAnchor="middle" fontSize={13} fontWeight={900} fill="#0F766E">
                Yeni Genom
              </text>
            </svg>
          </div>
        </div>

        {/* 2. Gen Terapisi */}
        <div className={`col-span-4 rounded-2xl bg-white/95 border-2 border-sky-300 shadow-sm p-4 flex flex-col justify-between min-h-0 overflow-hidden transition-opacity duration-500 ${showTherapy ? 'opacity-100' : 'opacity-35'}`}>
          <div>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              2. Tedavi Yaklaşımı
            </span>
            <h3 className="text-[22px] font-black text-slate-900 mt-2">
              Gen Terapisi
            </h3>
            <p className="text-[15px] font-semibold text-slate-700 mt-1">
              Genetik bozukluğun etkisini gidermeyi hedefler.
            </p>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-3 mt-3">
            <svg viewBox="0 0 280 120" className="w-full h-[110px]">
              <polygon points="45,32 76,50 76,84 45,102 14,84 14,50" fill="#E0F2FE" stroke="#0284C7" strokeWidth={3} />
              <text x={45} y={71} textAnchor="middle" fontSize={11} fontWeight={900} fill="#075985">
                Vektör
              </text>
              <FlowArrow x1={84} y1={66} x2={152} y2={66} progress={showVector ? 1 : 0.2} color="#0284C7" strokeWidth={4} />
              <circle cx={210} cy={66} r={42} fill="#FFFFFF" stroke="#0284C7" strokeWidth={3} />
              <text x={210} y={70} textAnchor="middle" fontSize={13} fontWeight={900} fill="#075985">
                Hedef Hücre
              </text>
            </svg>
          </div>
        </div>

        {/* 3. Klonlama: Dolly + Oyalı ve Zarife (Temsili Şema) */}
        <div className={`col-span-4 flex flex-col justify-between gap-3 min-h-0 overflow-hidden transition-opacity duration-500 ${showCloning ? 'opacity-100' : 'opacity-35'}`}>
          <BioPhotoCard
            src="dolly-sheep.jpg"
            alt="Klonlanmış koyun Dolly"
            label="Dolly (1996)"
            sublabel="İlk klonlanan memeli örneği"
            accentColor={BIO_COLORS.violet}
            imgHeightClass="h-[155px]"
          />
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3 shrink-0">
            <div className="text-[14px] font-black text-amber-950">
              Oyalı ve Zarife — 2007 (Türkiye)
            </div>
            <div className="text-[12px] font-semibold text-amber-900 mt-0.5">
              Temsili şema: Vücut hücresi çekirdeği → Çekirdeksiz yumurta → Taşıyıcı koyun
            </div>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 19 — Genetik Mühendisliği İnsanlığa Ne Kazandırıyor? (knowledge-challenge) */
export function GsScene19BiyoteknolojiInsanHayati(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showInsulin = hasReachedCue(props, 'insülin', 0.22);
  const showVaccine = hasReachedCue(props, 'Aşılar', 0.42);
  const showAgri = hasReachedCue(props, 'Tarımsal biyoteknoloji', 0.58);
  const showRisk = hasReachedCue(props, 'çevre ve sağlık üzerindeki olası etkileri', 0.74);
  const showBalance = hasReachedCue(props, 'güvenli ve sorumlu kullanılması', 0.88);

  return (
    <BioStage
      ariaLabel="Genetik mühendisliğinin insan hayatına etkisi"
      title="Genetik Mühendisliği İnsanlığa Ne Kazandırıyor?"
      rightTag="Fayda ve Risk Dengesi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Merkez DNA */}
        <div className="col-span-4 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="dna-double-helix.jpg"
            alt="DNA çift sarmal modeli"
            label="Biyoteknolojik Etki"
            sublabel="Bilgi ürüne dönüşürken etik ve güvenlik gözetilir"
            accentColor={BIO_COLORS.teal}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Sağlık, Tarım, Çevre & Risk Dengesi */}
        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueReveal visible={showInsulin}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold text-emerald-800">Sağlık</div>
                <div className="text-[20px] font-black text-emerald-950">
                  Rekombinant İnsülin {showVaccine ? 've Aşılar' : ''}
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-[14px] font-black">
                Tıbbi Katkı
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={showAgri}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4 flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold text-sky-800">Tarım</div>
                <div className="text-[20px] font-black text-sky-950">
                  Ürün Özelliklerinin Geliştirilmesi
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white text-[14px] font-black">
                Tarımsal Üretim
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={showRisk}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold text-amber-900">Çevre ve Sağlık</div>
                <div className="text-[19px] font-black text-amber-950">
                  {showBalance
                    ? 'Güvenli ve sorumlu kullanım esastır'
                    : 'Olası çevresel ve sağlık etkileri değerlendirilmelidir'}
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-600 text-white text-[14px] font-black">
                Fayda / Risk
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 20 — Büyük Özet, 3 Çözümlü Kontrol Sorusu ve Kapanış Etkinliği (knowledge-challenge) */
export function GsScene20OzetKontrolKapanis(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Birinci soru:', fallbackProgress: 0.17 },
    { phrase: 'İkinci soru:', fallbackProgress: 0.45 },
    { phrase: 'Üçüncü soru:', fallbackProgress: 0.7 },
    { phrase: 'Şimdi sıra sende', fallbackProgress: 0.87 },
  ]);

  // Soru 1 (Stage 1)
  const q1Answer = hasReachedCue(props, 'doğru cevap B seçeneğidir', 0.43, 1);
  const q1Rem = cueRemainingSec(props, 'Önce kodonun bulunduğu', 0.39);
  const q1Thinking = stage === 1 && !q1Answer && q1Rem <= 5.2;

  // Soru 2 (Stage 2)
  const q2Answer = hasReachedCue(props, 'doğru cevap C seçeneğidir', 0.68, 1);
  const q2Rem = cueRemainingSec(props, 'DNA’dan RNA sentezlenmesi', 0.61);
  const q2Thinking = stage === 2 && !q2Answer && q2Rem <= 5.2;

  // Soru 3 (Stage 3)
  const q3Answer = hasReachedCue(props, 'aranan yöntem jel elektroforezdir', 0.86, 1);
  const q3Rem = cueRemainingSec(props, 'PCR, DNA örneklerini', 0.79);
  const q3Thinking = stage === 3 && !q3Answer && q3Rem <= 5.2;

  const stageTitle =
    stage === 0
      ? 'Büyük Özet: Genden Proteine'
      : stage === 1
        ? 'Kontrol Sorusu 1: Kodon ve Antikodon'
        : stage === 2
          ? 'Kontrol Sorusu 2: Transkripsiyon'
          : stage === 3
            ? 'Kontrol Sorusu 3: Moleküler Teknikler'
            : 'Kapanış Etkinliği: Düşün ve Yorumla';

  return (
    <BioStage
      ariaLabel="Büyük özet, kontrol soruları ve kapanış etkinliği"
      title={stageTitle}
      rightTag={stage === 0 ? 'Aşama A · Özet' : stage <= 3 ? `Soru ${stage}/3` : 'Aşama C · Etik'}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* AŞAMA A — GÖRSEL ÖZET */}
        {stage === 0 && (
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-6">
            <div className="grid grid-cols-4 gap-4">
              {[
                { t: '1. DNA Şifresi', s: 'Üçlü nükleotit kodları', c: 'bg-sky-50 border-sky-300 text-sky-950' },
                { t: '2. Transkripsiyon', s: 'DNA → mRNA sentezi', c: 'bg-teal-50 border-teal-300 text-teal-950' },
                { t: '3. Translasyon', s: 'Ribozomda polipeptit', c: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
                { t: '4. Biyoteknoloji', s: 'Sağlık, tarım ve araştırma', c: 'bg-violet-50 border-violet-300 text-violet-950' },
              ].map((item) => (
                <div key={item.t} className={`rounded-2xl border-2 p-5 ${item.c}`}>
                  <div className="text-[20px] font-black">{item.t}</div>
                  <div className="text-[15px] font-bold mt-2 opacity-90">{item.s}</div>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-teal-50 border-2 border-teal-400 text-teal-950 py-3.5 px-6 text-center text-[20px] font-black">
              DNA → RNA → Protein → Biyoteknolojik Uygulamalar
            </div>
          </div>
        )}

        {/* AŞAMA B — SORU 1 */}
        {stage === 1 && (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
            <div className="rounded-2xl bg-white/95 border-2 border-sky-300 p-5">
              <div className="text-[21px] font-black text-slate-900">
                Aşağıdakilerden hangisi kodon ve antikodon arasındaki farkı doğru açıklar?
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { id: 'A', text: 'A) Kodon tRNA’da, antikodon DNA’da bulunur.' },
                  { id: 'B', text: 'B) Kodon mRNA’da, antikodon tRNA’da bulunur.' },
                  { id: 'C', text: 'C) İkisi de yalnızca DNA üzerinde bulunur.' },
                  { id: 'D', text: 'D) Kodon amino asidi, antikodon ribozomu temsil eder.' },
                ].map((opt) => {
                  const isCorrect = q1Answer && opt.id === 'B';
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-xl border-2 px-4 py-3 text-[16px] font-bold ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      {opt.text}
                    </div>
                  );
                })}
              </div>
            </div>

            {!q1Answer ? (
              <div className="flex-1 min-h-0 flex items-center justify-center">
                {q1Thinking ? (
                  <svg viewBox="0 0 1120 110" className="w-full h-[100px]">
                    <ThinkTimer y={55} label="Düşün" value={Math.max(1, Math.ceil(q1Rem))} progress={Math.max(0, Math.min(1, 1 - q1Rem / 5))} />
                  </svg>
                ) : (
                  <div className="text-[18px] font-bold text-slate-500">Seçenekleri dikkatle incele...</div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center justify-between">
                <div className="text-[18px] font-black text-emerald-950">
                  mRNA (AUG Kodon) ↔ tRNA (UAC Antikodon)
                </div>
                <span className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-[18px] font-black">
                  Doğru Cevap: B
                </span>
              </div>
            )}
          </div>
        )}

        {/* AŞAMA B — SORU 2 */}
        {stage === 2 && (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
            <div className="rounded-2xl bg-white/95 border-2 border-teal-300 p-5">
              <div className="text-[21px] font-black text-slate-900">
                DNA’daki genetik bilginin mRNA’ya aktarılması hangi olayla gerçekleşir?
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { id: 'A', text: 'A) Translasyon' },
                  { id: 'B', text: 'B) Polizom oluşumu' },
                  { id: 'C', text: 'C) Transkripsiyon' },
                  { id: 'D', text: 'D) Jel elektroforez' },
                ].map((opt) => {
                  const isCorrect = q2Answer && opt.id === 'C';
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-xl border-2 px-4 py-3 text-[16px] font-bold ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      {opt.text}
                    </div>
                  );
                })}
              </div>
            </div>

            {!q2Answer ? (
              <div className="flex-1 min-h-0 flex items-center justify-center">
                {q2Thinking ? (
                  <svg viewBox="0 0 1120 110" className="w-full h-[100px]">
                    <ThinkTimer y={55} label="Düşün" value={Math.max(1, Math.ceil(q2Rem))} progress={Math.max(0, Math.min(1, 1 - q2Rem / 5))} />
                  </svg>
                ) : (
                  <div className="text-[18px] font-bold text-slate-500">Seçenekleri dikkatle incele...</div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center justify-between">
                <div className="text-[18px] font-black text-emerald-950">
                  DNA → mRNA (RNA Polimeraz) = Transkripsiyon
                </div>
                <span className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-[18px] font-black">
                  Doğru Cevap: C
                </span>
              </div>
            )}
          </div>
        )}

        {/* AŞAMA B — SORU 3 */}
        {stage === 3 && (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
            <div className="rounded-2xl bg-white/95 border-2 border-violet-300 p-5">
              <div className="text-[21px] font-black text-slate-900">
                DNA parçalarını büyüklüklerine göre ayırmak için hangi yöntem kullanılır?
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { id: 'A', text: 'A) PCR' },
                  { id: 'B', text: 'B) Jel elektroforez' },
                  { id: 'C', text: 'C) Transkripsiyon' },
                  { id: 'D', text: 'D) Gen terapisi' },
                ].map((opt) => {
                  const isCorrect = q3Answer && opt.id === 'B';
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-xl border-2 px-4 py-3 text-[16px] font-bold ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      {opt.text}
                    </div>
                  );
                })}
              </div>
            </div>

            {!q3Answer ? (
              <div className="flex-1 min-h-0 flex items-center justify-center">
                {q3Thinking ? (
                  <svg viewBox="0 0 1120 110" className="w-full h-[100px]">
                    <ThinkTimer y={55} label="Düşün" value={Math.max(1, Math.ceil(q3Rem))} progress={Math.max(0, Math.min(1, 1 - q3Rem / 5))} />
                  </svg>
                ) : (
                  <div className="text-[18px] font-bold text-slate-500">Seçenekleri dikkatle incele...</div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center justify-between">
                <div className="text-[18px] font-black text-emerald-950">
                  PCR çoğaltır · Jel elektroforez büyüklüğe göre ayırır
                </div>
                <span className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-[18px] font-black">
                  Doğru Cevap: B
                </span>
              </div>
            )}
          </div>
        )}

        {/* AŞAMA C — KAPANIŞ ETKİNLİĞİ */}
        {stage >= 4 && (
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border-2 border-teal-300 shadow-sm p-6 flex flex-col justify-between">
            <div className="text-center">
              <span className="px-4 py-1 rounded-full bg-teal-100 text-teal-900 text-[14px] font-extrabold">
                Düşün ve Yorumla
              </span>
              <h3 className="text-[22px] font-black text-slate-900 mt-3 leading-snug">
                Genetiği değiştirilmiş organizmaların tarım ve tıptaki faydaları, olası çevre ve sağlık riskleriyle karşılaştırıldığında insanlık için ne derece gereklidir?
              </h3>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-4">
              {[
                { label: 'Faydalar', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
                { label: 'Olası Riskler', cls: 'bg-amber-50 border-amber-300 text-amber-950' },
                { label: 'Bilimsel Kanıt', cls: 'bg-sky-50 border-sky-300 text-sky-950' },
                { label: 'Sorumlu Kullanım', cls: 'bg-violet-50 border-violet-300 text-violet-950' },
              ].map((b) => (
                <div key={b.label} className={`rounded-xl border-2 p-4 text-center text-[18px] font-black ${b.cls}`}>
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </BioStage>
  );
}
