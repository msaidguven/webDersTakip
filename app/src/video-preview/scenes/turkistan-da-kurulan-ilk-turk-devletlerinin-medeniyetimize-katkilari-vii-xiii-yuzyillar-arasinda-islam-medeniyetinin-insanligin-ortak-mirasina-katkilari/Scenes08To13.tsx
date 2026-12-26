'use client';

import React from 'react';
import { Crown, Gavel, Scale, ShieldCheck, Users } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, HIST_COLORS, r2 } from './shared';

/** SAHNE 08 — Kut Anlayışı (macro-focus) */
export function S08KutConcept(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gokReached = hasReachedCue(props, "Gök Tanrı'dan aldığına", 0.12);
  const kutP = easeOutCubic(cueProgress(props, 'kut denirdi', 0.24, 0.4, 0.8));
  const feedReached = hasReachedCue(props, 'halkı doyurmak', 0.46);
  const dressReached = hasReachedCue(props, 'Halkı giydirmek', 0.64);
  const unityReached = hasReachedCue(props, 'boyları bir arada tutmak', 0.82);
  const welfareP = easeOutCubic(cueProgress(props, 'halkı doyurmak', 0.46, 0.72, 0.9));
  const unityP = easeOutCubic(cueProgress(props, 'boyları bir arada tutmak', 0.8, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kut Anlayışı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Kut: Yönetme Yetkisi ve Sorumluluk
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kut Anlayışı"
      eyebrow="Bölüm 2 • Devlet Yönetimi"
      title="Kut: Yönetme Yetkisi ve Sorumluluk"
      rightTag="Sosyal Devlet İlkesi"
      caption="Yetki Gök Tanrı'dan gelir; hükümdar halkı doyurmak ve birliği korumakla yükümlüdür."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="flex items-center justify-center">
          <div
            className="px-7 py-4 rounded-2xl bg-white border-2 shadow-md flex items-center gap-4"
            style={{
              borderColor: gokReached || kutP > 0.1 ? HIST_COLORS.amber : '#CBD5E1',
              transform: `scale(${r2(lerp(0.96, 1.02, kutP))})`,
            }}
          >
            <Crown className="w-8 h-8 text-amber-700 shrink-0" />
            <div>
              <div className="text-[13px] font-extrabold uppercase text-amber-800">Gök Tanrı İnancı</div>
              <div className="text-[24px] font-black text-slate-900">Kut = Devleti Yönetme Yetkisi</div>
            </div>
          </div>
        </div>

        <svg viewBox="0 0 1100 72" className="w-full h-[64px] shrink-0">
          <line x1="550" y1="4" x2="200" y2="68" stroke="#0F766E" strokeWidth="3" strokeDasharray="380" strokeDashoffset={r2(380 * (1 - Math.max(0.3, welfareP)))} />
          <line x1="550" y1="4" x2="550" y2="68" stroke="#0369A1" strokeWidth="3" strokeDasharray="100" strokeDashoffset={r2(100 * (1 - Math.max(0.3, welfareP)))} />
          <line x1="550" y1="4" x2="900" y2="68" stroke="#B45309" strokeWidth="3" strokeDasharray="380" strokeDashoffset={r2(380 * (1 - Math.max(0.3, unityP)))} />
        </svg>

        <div className="grid grid-cols-3 gap-5">
          <CueReveal show={feedReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-sm h-full" style={{ borderColor: HIST_COLORS.teal }}>
              <div className="text-[13px] font-extrabold uppercase text-teal-800">1. Sorumluluk</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Halkı Doyurmak</div>
              <p className="text-[15px] font-semibold text-slate-600 mt-1">Aç kalan halkı korumak ve geçimini sağlamak</p>
            </div>
          </CueReveal>
          <CueReveal show={dressReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-sm h-full" style={{ borderColor: HIST_COLORS.sky }}>
              <div className="text-[13px] font-extrabold uppercase text-sky-800">2. Sorumluluk</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Halkı Giydirmek</div>
              <p className="text-[15px] font-semibold text-slate-600 mt-1">Refahı artırmak ve toplumu güvenceye almak</p>
            </div>
          </CueReveal>
          <CueReveal show={unityReached}>
            <div className="p-5 rounded-2xl bg-white border-2 shadow-sm h-full" style={{ borderColor: HIST_COLORS.amber }}>
              <div className="text-[13px] font-extrabold uppercase text-amber-800">3. Sorumluluk</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Boyları Birleştirmek</div>
              <p className="text-[15px] font-semibold text-slate-600 mt-1">Siyasi birliği ve düzeni sürdürmek</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — Kurultay veya Toy (interface-simulation) */
export function S09Kurultay(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const councilReached = hasReachedCue(props, 'kurultayda veya toyda', 0.12);
  const polReached = hasReachedCue(props, 'siyasi meseleleri', 0.24);
  const milReached = hasReachedCue(props, 'askerî kararlar', 0.42);
  const ecoReached = hasReachedCue(props, 'ekonomik düzen', 0.58);
  const hatunP = easeOutCubic(cueProgress(props, 'hatun da meclise katılır', 0.72, 0.88, 0.8));
  const voteReached = hasReachedCue(props, 'oy kullanabilir', 0.86);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kurultay" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Kurultay: Devlet Meclisi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kurultay veya Toy"
      eyebrow="Bölüm 2 • Devlet Meclisi"
      title="Kurultay (Toy): Devlet İşlerinin Görüşüldüğü Meclis"
      rightTag="Danışma ve Karar"
      caption="Kağan, hatun ve boy beyleri siyasi, askerî ve ekonomik kararları birlikte alırdı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-extrabold text-teal-800 uppercase">Kurultay Meclis Düzeni</span>
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-[13px] font-extrabold text-teal-900">
              {voteReached ? 'Oylama Tamamlandı' : 'Görüşme Sürüyor'}
            </span>
          </div>
          <svg viewBox="0 0 560 300" className="w-full flex-1 min-h-0">
            <ellipse cx="280" cy="155" rx="195" ry="105" fill="#F8FAFC" stroke={councilReached ? '#0F766E' : '#CBD5E1'} strokeWidth="3" strokeDasharray="8 5" />
            <rect x="200" y="34" width="160" height="46" rx="12" fill="#0F766E" />
            <text x="280" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">Kağan</text>

            <rect
              x="395"
              y="125"
              width="145"
              height="52"
              rx="12"
              fill={hatunP > 0.2 ? '#FEF3C7' : '#FFFFFF'}
              stroke={hatunP > 0.2 ? '#B45309' : '#94A3B8'}
              strokeWidth="3"
            />
            <text x="467" y="149" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Hatun</text>
            <text x="467" y="168" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="800">Oy & Elçi Kabulü</text>

            <rect x="20" y="125" width="145" height="52" rx="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
            <text x="92" y="156" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Boy Beyleri</text>

            <rect x="195" y="226" width="170" height="46" rx="12" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <text x="280" y="255" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Devlet Görevlileri</text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3.5">
          {[
            { label: 'Siyasi Meseleler', active: polReached },
            { label: 'Askerî Kararlar', active: milReached },
            { label: 'Ekonomik Düzen', active: ecoReached },
          ].map((item) => (
            <CueReveal key={item.label} show={item.active}>
              <div className="p-4 rounded-xl bg-white border-2 shadow-sm flex items-center justify-between" style={{ borderColor: HIST_COLORS.teal }}>
                <span className="text-[18px] font-black text-slate-900">{item.label}</span>
                <span className="px-3 py-1 rounded-full text-[13px] font-extrabold bg-[#CCFBF1] text-[#0F766E]">
                  Görüşülür
                </span>
              </div>
            </CueReveal>
          ))}
          <CueReveal show={hatunP > 0.15}>
            <div className="p-4 rounded-xl border-2 shadow-sm" style={{ borderColor: HIST_COLORS.amber, backgroundColor: '#FFFBEB' }}>
              <div className="flex items-center gap-2 text-amber-900 text-[16px] font-black">
                <Users className="w-5 h-5" />
                <span>Hatun’un Siyasi Yetkisi</span>
              </div>
              <p className="text-[14px] font-semibold text-slate-700 mt-1">Kurultaya katılır, oy kullanır ve elçileri kabul eder.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — Töre ve Hukuk (before-after) */
export function S10ToreLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lawReached = hasReachedCue(props, 'yazısız hukuk kurallarına', 0.12);
  const adaletReached = hasReachedCue(props, 'adalet ilkesine', 0.24);
  const iyilikReached = hasReachedCue(props, 'iyilik anlayışı', 0.42);
  const esitlikReached = hasReachedCue(props, 'eşitlik ilkesi', 0.56);
  const insanlikReached = hasReachedCue(props, 'insanlık anlayışı', 0.7);
  const scaleP = easeInOutCubic(cueProgress(props, 'adalet ilkesine', 0.24, 0.78, 0.9));
  const boundP = easeOutCubic(cueProgress(props, 'hükümdarın bile', 0.82, 0.96, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Töre ve Hukuk" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Töre: Hükümdarı da Bağlayan Hukuk
        </div>
      </VideoStageFrame>
    );
  }

  const tilt = lerp(-9, 0, scaleP);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Töre ve Hukuk"
      eyebrow="Bölüm 2 • Hukuk Düzeni"
      title="Töre: Hükümdarı da Bağlayan Yazısız Hukuk"
      rightTag="Hukukun Üstünlüğü"
      caption="Adalet, iyilik, eşitlik ve insanlık ilkelerine dayanan töreye hükümdar da uyardı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-teal-800 text-[15px] font-extrabold uppercase">
            <Scale className="w-5 h-5" />
            <span>Töre Terazisi Dengeleniyor</span>
          </div>
          <svg viewBox="0 0 480 280" className="w-full flex-1 min-h-0">
            <rect x="232" y="65" width="16" height="175" rx="6" fill="#334155" />
            <rect x="175" y="235" width="130" height="18" rx="8" fill="#0F172A" />
            <g transform={`translate(240, 72) rotate(${r2(tilt)})`}>
              <line x1="-150" y1="0" x2="150" y2="0" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
            </g>
            <circle cx="90" cy={r2(120 - tilt * 1.6)} r="44" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
            <text x="90" y={r2(125 - tilt * 1.6)} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="900">Hükümdar</text>
            <circle cx="390" cy={r2(120 + tilt * 1.6)} r="44" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <text x="390" y={r2(125 + tilt * 1.6)} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="900">Toplum</text>
          </svg>
          <div className="text-center text-[15px] font-extrabold text-emerald-800">
            {boundP > 0.3 ? 'Hükümdar ve toplum aynı töre kurallarına tabidir' : 'Yazısız hukuk kuralları: Töre'}
          </div>
        </div>

        <div className="col-span-6 grid grid-cols-2 gap-3.5">
          {[
            { title: 'Adalet', desc: 'Herkese hak ettiğini veren ilke', active: adaletReached },
            { title: 'İyilik', desc: 'Toplum yararını ve düzeni gözetmek', active: iyilikReached },
            { title: 'Eşitlik', desc: 'Kuralları herkese eşit uygulamak', active: esitlikReached },
            { title: 'İnsanlık', desc: 'İnsan onurunu koruyan hukuk anlayışı', active: insanlikReached },
          ].map((item) => (
            <CueReveal key={item.title} show={item.active} className="h-full">
              <div
                className="p-4 rounded-2xl bg-white border-2 shadow-sm flex flex-col justify-center h-full"
                style={{ borderColor: HIST_COLORS.teal }}
              >
                <div className="text-[22px] font-black text-slate-900">{item.title}</div>
                <p className="text-[14.5px] font-semibold text-slate-600 mt-1.5">{item.desc}</p>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 11 — Onluk Sistem (data-visualization) */
export function S11DecimalMilitarySystem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateReached = hasReachedCue(props, '209 yılında', 0.14);
  const tenReached = hasReachedCue(props, 'onluk bölüktü', 0.26);
  const hundredReached = hasReachedCue(props, 'yüzlük birlikler', 0.44);
  const thousandReached = hasReachedCue(props, 'Bin askerlik', 0.62);
  const tumenReached = hasReachedCue(props, 'tümenler kurulurdu', 0.74);
  const tierP = easeOutCubic(cueProgress(props, 'yüzlük birlikler', 0.42, 0.78, 0.9));
  const planReached = hasReachedCue(props, 'planlı ve kolay yönetilmesini', 0.84);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Onluk Sistem" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          10 – 100 – 1.000 – Tümen
        </div>
      </VideoStageFrame>
    );
  }

  const tiers = [
    { label: 'Onluk', count: '10 Asker', w: 28, active: tenReached || true, color: '#0F766E' },
    { label: 'Yüzlük', count: '100 Asker', w: 48, active: hundredReached, color: '#0369A1' },
    { label: 'Binlik', count: '1.000 Asker', w: 72, active: thousandReached, color: '#B45309' },
    { label: 'Tümen', count: '10.000 Asker', w: 100, active: tumenReached, color: '#047857' },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Onluk Sistem"
      eyebrow="Bölüm 2 • Askerî Teşkilat"
      title="Mete Han ve Onluk Sistem (MÖ 209)"
      rightTag="10 – 100 – 1.000 – Tümen"
      caption="Düzenli hiyerarşi, büyük orduların planlı ve hızlı yönetilmesini sağladı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between px-5 py-3 rounded-xl bg-white border border-slate-300 shadow-sm">
          <div className="text-[18px] font-black text-slate-900">
            Kuruluş: <span className={dateReached ? 'text-teal-700' : 'text-slate-700'}>MÖ 209 • Mete Han</span>
          </div>
          <svg viewBox="0 0 440 36" className="w-[380px] h-[32px] shrink-0">
            <line x1="20" y1="18" x2="420" y2="18" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="20" y1="18" x2={r2(lerp(80, 420, tierP))} y2="18" stroke="#0F766E" strokeWidth="4" />
            {[
              { x: 40, label: '10', active: tenReached },
              { x: 155, label: '100', active: hundredReached },
              { x: 280, label: '1.000', active: thousandReached },
              { x: 405, label: 'Tümen', active: tumenReached },
            ].map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy="18" r="13" fill={n.active ? '#0F766E' : '#FFFFFF'} stroke="#0F766E" strokeWidth="2.5" />
                <text x={n.x} y="22" textAnchor="middle" fill={n.active ? '#FFFFFF' : '#0F172A'} fontSize="11" fontWeight="900">{n.label}</text>
              </g>
            ))}
          </svg>
          <div className="text-[15px] font-extrabold text-emerald-800">
            {planReached ? '✓ Planlı Emir-Komuta' : 'Kademeli Düzen'}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center gap-3.5 rounded-2xl bg-white border border-slate-300 shadow-md p-6 min-h-0">
          {tiers.map((tier, idx) => (
            <CueReveal key={tier.label} show={idx === 0 || tier.active}>
              <div className="flex items-center gap-4">
                <div className="w-28 text-[19px] font-black text-slate-900 shrink-0">{tier.label}</div>
                <div className="flex-1 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden p-1">
                  <div
                    className="h-full rounded-lg transition-all duration-300 flex items-center px-3 text-white text-[14px] font-extrabold"
                    style={{
                      width: `${tier.active ? tier.w : 16}%`,
                      backgroundColor: tier.color,
                    }}
                  >
                    {tier.count}
                  </div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — Ordu-Millet Anlayışı ve Turan Taktiği (spatial-transformation) */
export function S12ArmyNationTuran(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const socP = easeOutCubic(cueProgress(props, 'toplumun tamamı', 0.14, 0.36, 0.8));
  const armyReached = hasReachedCue(props, 'ordu-millet anlayışı', 0.38);
  const noMercReached = hasReachedCue(props, 'Paralı askerlik', 0.56);
  const turanP = easeInOutCubic(cueProgress(props, 'Turan taktiğini', 0.72, 0.96, 1.1));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ordu-Millet ve Turan Taktiği" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Ordu-Millet ve Turan Taktiği
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ordu-Millet Anlayışı ve Turan Taktiği"
      eyebrow="Bölüm 2 • Askerî Kültür"
      title="Ordu-Millet Anlayışı ve Turan Taktiği"
      rightTag="Paralı Askerlik Yok"
      caption="Toplumun tamamı gerektiğinde savaşa hazırdı; Turan taktiğiyle düşman kuşatılırdı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 rounded-2xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div>
            <div className="text-[14px] font-extrabold uppercase text-teal-800">Ordu-Millet Anlayışı</div>
            <h3 className="text-[23px] font-black text-slate-900 mt-1">Her Birey Savaşçıdır</h3>
            <p className="text-[15px] font-semibold text-slate-600 mt-2">
              Askerlik belirli bir sınıfa ait meslek değildi; paralı askerlik yoktu.
            </p>
          </div>
          <div className="space-y-2.5">
            <CueReveal show={socP > 0.15 || armyReached}>
              <div className="p-3.5 rounded-xl border-2 font-extrabold text-[16px]" style={{ borderColor: HIST_COLORS.teal, backgroundColor: '#F0FDFA', color: '#0F766E' }}>
                Toplumun Tamamı Savunmaya Hazır
              </div>
            </CueReveal>
            <CueReveal show={noMercReached || turanP > 0.1}>
              <div className="p-3.5 rounded-xl border-2 font-extrabold text-[16px]" style={{ borderColor: HIST_COLORS.amber, backgroundColor: '#FFFBEB', color: '#92400E' }}>
                Paralı Askerlik Bulunmaz
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="col-span-7 rounded-2xl bg-white border border-slate-300 shadow-md p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-amber-800 mb-1">Turan Taktiği (Sahte Geri Çekilme ve Pusu)</div>
          <svg viewBox="0 0 620 340" className="w-full flex-1 min-h-0">
            <rect x="10" y="10" width="600" height="320" rx="16" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
            {/* Merkez sahte geri cekilme */}
            <path
              d="M 310 260 L 310 130"
              fill="none"
              stroke="#0F766E"
              strokeWidth="4"
              strokeDasharray="150"
              strokeDashoffset={r2(150 * (1 - Math.max(0.25, turanP)))}
            />
            <rect x="245" y="255" width="130" height="36" rx="10" fill="#0F766E" />
            <text x="310" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Sahte Çekilme</text>

            {/* Sag ve sol pusu kanatlari */}
            <path
              d="M 110 240 Q 95 100 260 95"
              fill="none"
              stroke="#B45309"
              strokeWidth="4.5"
              strokeDasharray="280"
              strokeDashoffset={r2(280 * (1 - Math.max(0.2, turanP)))}
            />
            <path
              d="M 510 240 Q 525 100 360 95"
              fill="none"
              stroke="#B45309"
              strokeWidth="4.5"
              strokeDasharray="280"
              strokeDashoffset={r2(280 * (1 - Math.max(0.2, turanP)))}
            />
            <rect x="240" y="65" width="140" height="44" rx="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
            <text x="310" y="92" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">Pusu & Kuşatma</text>
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — Yargu: Göktürklerde Yüksek Mahkeme (knowledge-challenge) */
export function S13Yargu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gokReached = hasReachedCue(props, 'Göktürklerde', 0.16);
  const courtP = easeOutCubic(cueProgress(props, 'yüksek devlet mahkemesine', 0.35, 0.58, 0.9));
  const yarguP = easeOutCubic(cueProgress(props, 'yargu adı verilirdi', 0.62, 0.88, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Yargu" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-slate-900">
          Yargu: Yüksek Devlet Mahkemesi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yargu Yüksek Devlet Mahkemesi"
      eyebrow="Bölüm 2 • Adalet Teşkilatı"
      title="Yargu: Göktürklerde Yüksek Devlet Mahkemesi"
      rightTag="Hukuk Kurumu"
      caption="İlk Türk devletlerinde adaleti sağlayan düzenli bir mahkeme teşkilatı vardı."
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex items-center justify-center">
        <div className="w-full max-w-[920px] rounded-2xl bg-white border-2 border-slate-300 shadow-lg p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full text-[14px] font-extrabold border" style={{ backgroundColor: gokReached ? '#CCFBF1' : '#F1F5F9', borderColor: '#0F766E', color: '#0F766E' }}>
              Göktürk Devleti Dönemi
            </span>
            <span className="text-[15px] font-bold text-slate-600">Töreye Dayalı Adalet</span>
          </div>

          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-5 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <Gavel className="w-12 h-12 text-amber-700 mb-3" />
              <div className="text-[19px] font-black text-slate-900">Yüksek Devlet Mahkemesi</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">Devlet ve toplum düzenini koruyan yargı organı</div>
            </div>

            <div className="col-span-2 flex flex-col items-center justify-center">
              <svg viewBox="0 0 120 44" className="w-[110px] h-[40px]">
                <line x1="10" y1="22" x2="96" y2="22" stroke="#0F766E" strokeWidth="4" strokeDasharray="90" strokeDashoffset={r2(90 * (1 - Math.max(0.3, courtP)))} />
                <polygon points="94,14 112,22 94,30" fill="#0F766E" />
              </svg>
            </div>

            <CueReveal show={yarguP > 0.15} className="col-span-5">
              <div
                className="p-6 rounded-2xl border-2 text-center"
                style={{
                  borderColor: '#047857',
                  backgroundColor: '#ECFDF5',
                  transform: `scale(${r2(lerp(0.96, 1.03, Math.max(courtP, yarguP)))})`,
                }}
              >
                <ShieldCheck className="w-12 h-12 text-emerald-700 mx-auto mb-2" />
                <div className="text-[36px] font-black text-slate-900 tracking-tight">YARGU</div>
                <div className="text-[15px] font-bold text-emerald-800 mt-1">Göktürk Adalet Teşkilatı</div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
