'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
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
  r2,
} from './shared';

/** SAHNE 06 — Ökaryot Hücrede mRNA'nın İşlenmesi (before-after) */
export function GsScene06MrnaIslenmesi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showPre = hasReachedCue(props, 'öncül mRNA', 0.2);
  const spliceP = cueProgress(props, 'kullanılmayan diziler çıkarılır', 0.38, 0.7, 1.5);
  const showMature = hasReachedCue(props, 'işlenmiş mRNA oluşur', 0.62);
  const exportP = cueProgress(props, 'porlardan geçerek', 0.74, 0.96, 1.4);

  const matureX = lerp(0, 140, easeInOutCubic(exportP));

  return (
    <BioStage
      ariaLabel="Ökaryot hücrede mRNA işlenmesi"
      title="Ökaryot Hücrede mRNA’nın İşlenmesi"
      rightTag="Çekirdek → Sitoplazma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek mRNA Olgunlaşma Görseli */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="rna-structure.png"
            alt="Ökaryot hücrede mRNA işlenmesi ve olgunlaşması"
            label="mRNA İşlenmesi"
            sublabel="Öncül mRNA’daki kullanılmayan diziler çıkarılır"
            accentColor={BIO_COLORS.sky}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Öncül -> Olgun mRNA ve çekirdek poru geçişi */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-sky-800 mb-2 shrink-0">
            Öncül mRNA → Olgun mRNA → Sitoplazma
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 340" className="w-full h-full">
              {/* Çekirdek ve Sitoplazma sınırı */}
              <rect x={20} y={24} width={410} height={292} rx={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
              <text x={42} y={54} fontSize={15} fontWeight={900} fill="#075985">
                Çekirdek
              </text>

              {/* Çekirdek poru */}
              <rect x={422} y={180} width={18} height={66} rx={6} fill="#F8FAFC" stroke="#0D9488" strokeWidth={2.5} />
              <text x={535} y={54} textAnchor="middle" fontSize={15} fontWeight={900} fill="#0F766E">
                Sitoplazma
              </text>

              {/* Öncül mRNA */}
              <g opacity={showPre ? 1 : 0.85}>
                <text x={42} y={96} fontSize={14} fontWeight={800} fill="#334155">
                  Öncül mRNA
                </text>
                <rect x={42} y={108} width={92} height={28} rx={6} fill="#0D9488" />
                <rect
                  x={140}
                  y={r2(108 - spliceP * 22)}
                  width={74}
                  height={28}
                  rx={6}
                  fill="#E11D48"
                  opacity={r2(1 - spliceP * 0.7)}
                />
                <rect x={220} y={108} width={92} height={28} rx={6} fill="#0D9488" />
                <rect
                  x={318}
                  y={r2(108 - spliceP * 22)}
                  width={68}
                  height={28}
                  rx={6}
                  fill="#E11D48"
                  opacity={r2(1 - spliceP * 0.7)}
                />
              </g>

              {/* Olgun mRNA */}
              <g opacity={showMature ? 1 : 0.3} transform={`translate(${r2(matureX)}, 0)`}>
                <text x={140} y={184} fontSize={14} fontWeight={800} fill="#047857">
                  İşlenmiş (Olgun) mRNA
                </text>
                <rect x={140} y={196} width={92} height={32} rx={8} fill="#059669" />
                <rect x={234} y={196} width={92} height={32} rx={8} fill="#059669" />
                <FlowArrow x1={334} y1={212} x2={394} y2={212} progress={exportP} color="#059669" strokeWidth={4} />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 07 — Translasyon: Ribozomda Şifre Okunuyor (spatial-transformation) */
export function GsScene07TranslasyonBaslangic(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const smallP = cueProgress(props, 'küçük alt birimine bağlanır', 0.2, 0.45, 1.0);
  const showAug = hasReachedCue(props, 'AUG', 0.42);
  const trnaP = cueProgress(props, 'metiyonin taşıyan uygun tRNA', 0.52, 0.75, 1.2);
  const largeP = cueProgress(props, 'büyük alt birimi', 0.74, 0.95, 1.0);

  const trnaY = lerp(-55, 0, easeOutCubic(trnaP));
  const largeY = lerp(-60, 0, easeOutCubic(largeP));

  return (
    <BioStage
      ariaLabel="Translasyon başlangıç kompleksi"
      title="Translasyon: Ribozomda Şifre Okunuyor"
      rightTag="AUG: Başlangıç Kodonu"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek 3B Ribozom Yapısı */}
        <div className="col-span-4 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="ribosome-structure.png"
            alt="Ribozom 3B atomik yapısı"
            label="Ribozom (3B Yapı)"
            sublabel="rRNA ve proteinlerden oluşan moleküler fabrika"
            accentColor={BIO_COLORS.teal}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Küçük alt birim + mRNA + AUG + tRNA + Büyük alt birim birleşimi */}
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-teal-800 mb-2 shrink-0">
            Translasyon = Okunma (Başlangıç Kompleksi)
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 680 340" className="w-full h-full">
              {/* Büyük alt birim */}
              <g transform={`translate(0, ${r2(largeY)})`} opacity={r2(0.25 + largeP * 0.75)}>
                <path
                  d="M 190 180 C 190 70, 490 70, 490 180 Z"
                  fill="#CCFBF1"
                  stroke="#0D9488"
                  strokeWidth={3.5}
                />
                <text x={340} y={108} textAnchor="middle" fontSize={15} fontWeight={900} fill="#0F766E">
                  Büyük Alt Birim
                </text>
              </g>

              {/* mRNA şeridi */}
              <g opacity={r2(0.5 + smallP * 0.5)}>
                <rect x={80} y={208} width={520} height={30} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
                <rect x={286} y={196} width={108} height={34} rx={8} fill={showAug ? '#0284C7' : '#94A3B8'} />
                <text x={340} y={219} textAnchor="middle" fontSize={19} fontWeight={900} fill="#FFFFFF">
                  AUG
                </text>
              </g>

              {/* Küçük alt birim */}
              <path
                d="M 210 242 L 470 242 C 470 296, 210 296, 210 242 Z"
                fill="#E0F2FE"
                stroke="#0284C7"
                strokeWidth={3.5}
              />
              <text x={340} y={272} textAnchor="middle" fontSize={14} fontWeight={900} fill="#075985">
                Küçük Alt Birim
              </text>

              {/* Başlangıç tRNA + Metiyonin */}
              {trnaP > 0.05 && (
                <g transform={`translate(0, ${r2(trnaY)})`}>
                  <rect x={306} y={146} width={68} height={44} rx={10} fill="#7C3AED" />
                  <text x={340} y={175} textAnchor="middle" fontSize={18} fontWeight={900} fill="#FFFFFF">
                    UAC
                  </text>
                  <circle cx={340} cy={126} r={20} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
                  <text x={340} y={131} textAnchor="middle" fontSize={13} fontWeight={900} fill="#92400E">
                    Met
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

/** SAHNE 08 — Ribozomun A, P ve E Bölgeleri (interface-simulation) */
export function GsScene08RibozomApeBolgeleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showZones = hasReachedCue(props, 'A, P ve E bölgeleridir', 0.15);
  const showA = hasReachedCue(props, 'A bölgesine gelir', 0.34);
  const showP = hasReachedCue(props, 'P bölgesinde bulunur', 0.54);
  const showE = hasReachedCue(props, 'E bölgesinden ayrılır', 0.72);
  const showChain = hasReachedCue(props, 'zincire eklenir', 0.86);

  return (
    <BioStage
      ariaLabel="Ribozomun A, P ve E bölgeleri"
      title="Ribozomun A, P ve E Bölgeleri"
      rightTag="A → P → E Düzeni"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Ribozom A, P, E simülasyonu */}
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 680 340" className="w-full h-full">
              {/* Ribozom dış çerçevesi */}
              <rect x={80} y={40} width={520} height={220} rx={48} fill="#F0FDFA" stroke="#0D9488" strokeWidth={3.5} />

              {/* E Bölgesi (Sol) */}
              <rect
                x={116}
                y={74}
                width={132}
                height={152}
                rx={16}
                fill={showE ? '#FFE4E6' : '#FFFFFF'}
                stroke={showE ? '#E11D48' : '#CBD5E1'}
                strokeWidth={3}
              />
              <text x={182} y={106} textAnchor="middle" fontSize={22} fontWeight={900} fill="#9F1239">
                E
              </text>
              <text x={182} y={132} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">
                tRNA Çıkışı
              </text>
              {showE && (
                <g transform="translate(0, -18)">
                  <rect x={150} y={168} width={64} height={38} rx={8} fill="#FDA4AF" />
                  <text x={182} y={193} textAnchor="middle" fontSize={14} fontWeight={900} fill="#881337">
                    Boş tRNA
                  </text>
                </g>
              )}

              {/* P Bölgesi (Orta) */}
              <rect
                x={274}
                y={74}
                width={132}
                height={152}
                rx={16}
                fill={showP ? '#E0F2FE' : '#FFFFFF'}
                stroke={showP ? '#0284C7' : '#CBD5E1'}
                strokeWidth={3}
              />
              <text x={340} y={106} textAnchor="middle" fontSize={22} fontWeight={900} fill="#075985">
                P
              </text>
              <text x={340} y={132} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">
                Polipeptit
              </text>
              {showP && (
                <g>
                  <circle cx={322} cy={166} r={12} fill="#0284C7" />
                  <circle cx={344} cy={166} r={12} fill="#0D9488" />
                  <circle cx={366} cy={166} r={12} fill="#059669" />
                  {showChain && <circle cx={388} cy={166} r={12} fill="#D97706" />}
                </g>
              )}

              {/* A Bölgesi (Sağ) */}
              <rect
                x={432}
                y={74}
                width={132}
                height={152}
                rx={16}
                fill={showA ? '#D1FAE5' : '#FFFFFF'}
                stroke={showA ? '#059669' : '#CBD5E1'}
                strokeWidth={3}
              />
              <text x={498} y={106} textAnchor="middle" fontSize={22} fontWeight={900} fill="#065F46">
                A
              </text>
              <text x={498} y={132} textAnchor="middle" fontSize={13} fontWeight={700} fill="#475569">
                Amino Asit Girişi
              </text>
              {showA && (
                <g>
                  <rect x={466} y={160} width={64} height={38} rx={8} fill="#059669" />
                  <text x={498} y={184} textAnchor="middle" fontSize={14} fontWeight={900} fill="#FFFFFF">
                    Yeni tRNA
                  </text>
                </g>
              )}

              {/* mRNA */}
              <rect x={60} y={272} width={560} height={30} rx={8} fill="#E2E8F0" stroke="#64748B" strokeWidth={2} />
              <text x={340} y={293} textAnchor="middle" fontSize={15} fontWeight={900} fill="#0F172A">
                mRNA Okuma Yönü (5’ → 3’)
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Gerçek Translasyon Diyagramı + Özet Kartlar */}
        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
          <BioPhotoCard
            src="protein-synthesis.png"
            alt="Protein sentezi translasyon şeması"
            label="Translasyon Şeması"
            sublabel="Ribozom üzerinde tRNA akışı"
            accentColor={BIO_COLORS.sky}
            imgHeightClass="h-[175px]"
          />
          <CueReveal visible={showZones}>
            <div className="rounded-2xl bg-white/95 border border-slate-200 p-3.5 space-y-2 text-[15px] font-bold text-slate-800">
              <div className="text-emerald-800">A: Amino asit girişi</div>
              <div className="text-sky-800">P: Polipeptit taşıma</div>
              <div className="text-rose-800">E: tRNA çıkışı</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 09 — Peptit Bağı: Amino Asitler Birleşiyor (macro-focus) */
export function GsScene09PeptitBagi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bondP = cueProgress(props, 'peptit bağı denir', 0.25, 0.58, 1.4);
  const showRrna = hasReachedCue(props, 'rRNA', 0.48);
  const showChain = hasReachedCue(props, 'polipeptit zincirine dönüşür', 0.68);
  const showOrder = hasReachedCue(props, 'amino asit sırası', 0.85);

  const aa2X = lerp(390, 310, easeInOutCubic(bondP));
  const aa3X = lerp(520, 420, easeInOutCubic(bondP));

  return (
    <BioStage
      ariaLabel="Peptit bağı ve polipeptit zinciri"
      title="Peptit Bağı: Amino Asitler Birleşiyor"
      rightTag="rRNA Katalitik Görevi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex items-center justify-center">
          <svg viewBox="0 0 1000 320" className="w-full h-full">
            {/* Katalitik rRNA bölgesi */}
            <ellipse
              cx={360}
              cy={160}
              rx={280}
              ry={120}
              fill={showRrna ? '#CCFBF1' : '#F1F5F9'}
              stroke={showRrna ? '#0D9488' : '#CBD5E1'}
              strokeWidth={3}
            />
            <text x={360} y={76} textAnchor="middle" fontSize={18} fontWeight={900} fill="#0F766E">
              Ribozom Katalitik Merkezi (rRNA)
            </text>

            {/* Amino asit 1 */}
            <circle cx={200} cy={170} r={40} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
            <text x={200} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill="#075985">
              AA 1
            </text>

            {/* Bağ 1 */}
            {bondP > 0.5 && (
              <line x1={242} y1={170} x2={r2(aa2X - 42)} y2={170} stroke="#D97706" strokeWidth={6} />
            )}

            {/* Amino asit 2 */}
            <circle cx={r2(aa2X)} cy={170} r={40} fill="#D1FAE5" stroke="#059669" strokeWidth={3.5} />
            <text x={r2(aa2X)} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill="#065F46">
              AA 2
            </text>

            {/* Bağ 2 */}
            {bondP > 0.7 && (
              <line x1={r2(aa2X + 42)} y1={170} x2={r2(aa3X - 42)} y2={170} stroke="#D97706" strokeWidth={6} />
            )}

            {/* Amino asit 3 */}
            <circle cx={r2(aa3X)} cy={170} r={40} fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
            <text x={r2(aa3X)} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill="#92400E">
              AA 3
            </text>

            {/* Uzayan Polipeptit Zinciri */}
            {showChain && (
              <g>
                <FlowArrow x1={485} y1={170} x2={610} y2={170} progress={1} color="#059669" strokeWidth={4} />
                <rect x={630} y={108} width={320} height={124} rx={20} fill="#ECFDF5" stroke="#059669" strokeWidth={3} />
                <text x={790} y={154} textAnchor="middle" fontSize={22} fontWeight={900} fill="#065F46">
                  Polipeptit Zinciri
                </text>
                <text x={790} y={190} textAnchor="middle" fontSize={16} fontWeight={700} fill="#047857">
                  {showOrder ? 'Sıra: mRNA şifresine bağlıdır' : 'Peptit bağlarıyla uzar'}
                </text>
              </g>
            )}
          </svg>
        </div>

        <CueReveal visible={bondP > 0.4}>
          <div className="grid grid-cols-3 gap-4 shrink-0">
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-center text-[17px] font-black text-sky-950">
              Amino asit + amino asit
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-center text-[17px] font-black text-amber-950">
              Peptit bağı (rRNA katalizi)
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-center text-[17px] font-black text-emerald-950">
              Polipeptit zinciri
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 10 — Durdurma Kodonları ve Protein Sentezinin Bitmesi (before-after) */
export function GsScene10DurdurmaKodonlari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showStop = hasReachedCue(props, 'UAA, UAG ve UGA', 0.3);
  const showFactor = hasReachedCue(props, 'durdurma faktörleri', 0.58);
  const releaseP = cueProgress(props, 'Polipeptit zinciri serbest bırakılır', 0.72, 0.95, 1.3);
  const showSplit = hasReachedCue(props, 'bileşenleri ayrılabilir', 0.85);

  const polyY = lerp(0, -48, easeOutCubic(releaseP));

  return (
    <BioStage
      ariaLabel="Durdurma kodonları ve sentezin bitmesi"
      title="Durdurma Kodonları ve Sentezin Bitmesi"
      rightTag="UAA · UAG · UGA"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex items-center justify-center">
          <svg viewBox="0 0 1000 320" className="w-full h-full">
            {/* Ribozom alt birimleri */}
            <path
              d="M 240 180 C 240 75, 580 75, 580 180 Z"
              fill="#E2E8F0"
              stroke="#64748B"
              strokeWidth={3}
              transform={showSplit ? 'translate(0, -18)' : undefined}
            />
            <path
              d="M 260 232 L 560 232 C 560 282, 260 282, 260 232 Z"
              fill="#E2E8F0"
              stroke="#64748B"
              strokeWidth={3}
              transform={showSplit ? 'translate(0, 18)' : undefined}
            />

            {/* mRNA ve Durdurma Kodonu */}
            <rect x={120} y={194} width={580} height={32} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
            <rect x={360} y={188} width={100} height={42} rx={10} fill="#E11D48" />
            <text x={410} y={216} textAnchor="middle" fontSize={20} fontWeight={900} fill="#FFFFFF">
              UAA
            </text>

            {/* Durdurma faktörü */}
            {showFactor && (
              <g>
                <rect x={368} y={128} width={84} height={48} rx={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
                <text x={410} y={157} textAnchor="middle" fontSize={14} fontWeight={900} fill="#92400E">
                  Durdurma
                </text>
              </g>
            )}

            {/* Serbest kalan polipeptit */}
            <g transform={`translate(0, ${r2(polyY)})`}>
              <circle cx={650} cy={130} r={16} fill="#059669" />
              <circle cx={686} cy={118} r={16} fill="#0D9488" />
              <circle cx={722} cy={130} r={16} fill="#0284C7" />
              <circle cx={758} cy={118} r={16} fill="#7C3AED" />
              <text x={704} y={90} textAnchor="middle" fontSize={16} fontWeight={900} fill="#065F46">
                Serbest Polipeptit
              </text>
            </g>
          </svg>
        </div>

        <CueReveal visible={showStop}>
          <div className="grid grid-cols-4 gap-4 shrink-0">
            {['UAA', 'UAG', 'UGA'].map((k) => (
              <div
                key={k}
                className="rounded-xl bg-rose-50 border-2 border-rose-300 px-4 py-3 text-center text-[22px] font-black text-rose-900"
              >
                {k}
              </div>
            ))}
            <div className="rounded-xl bg-rose-600 text-white px-4 py-3 text-center text-[18px] font-black flex items-center justify-center">
              Sentez sona erer
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}
