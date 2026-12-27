'use client';

import React from 'react';
import { clamp01, easeOutCubic, lerp } from '../../timeline';
import { r2 } from './BioMotionKit';

/** Pentose / Hexose / Disaccharide / Polysaccharide animated models */
export function SugarStructureVisual({
  variant,
  animProgress,
}: {
  variant:
    | 'pentose-compare'
    | 'riboz'
    | 'deoksiriboz'
    | 'hexoses'
    | 'disaccharide'
    | 'polysaccharide-branch';
  animProgress: number;
}) {
  const p = easeOutCubic(clamp01(animProgress));

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {(variant === 'riboz' || variant === 'deoksiriboz' || variant === 'pentose-compare') && (
          <g>
            {/* Left pentose: Riboz */}
            <g transform={`translate(${variant === 'pentose-compare' ? 190 : 320}, 195)`}>
              <polygon
                points="0,-82 78,-26 48,68 -48,68 -78,-26"
                fill="#FEF3C7"
                stroke="#D97706"
                strokeWidth={4}
              />
              <text x={0} y={-4} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                {variant === 'deoksiriboz' ? 'Deoksiriboz' : 'Riboz'}
              </text>
              <text x={0} y={24} textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="700">
                5 Karbon (Pentoz)
              </text>
              {variant === 'deoksiriboz' && (
                <g transform="translate(0, 96)">
                  <rect x={-72} y={-18} width={144} height={36} rx={18} fill="#FFE4E6" stroke="#E11D48" strokeWidth={2} />
                  <text x={0} y={6} textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="800">
                    1 Oksijen Eksik
                  </text>
                </g>
              )}
            </g>

            {/* Right pentose in compare mode */}
            {variant === 'pentose-compare' && (
              <g transform="translate(450, 195)" opacity={r2(0.35 + p * 0.65)}>
                <polygon
                  points="0,-82 78,-26 48,68 -48,68 -78,-26"
                  fill="#DBEAFE"
                  stroke="#2563EB"
                  strokeWidth={4}
                />
                <text x={0} y={-4} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                  Deoksiriboz
                </text>
                <text x={0} y={24} textAnchor="middle" fill="#1D4ED8" fontSize="15" fontWeight="700">
                  1 Oksijen Eksik (-O)
                </text>
              </g>
            )}
          </g>
        )}

        {variant === 'hexoses' && (
          <g>
            {[
              { x: 140, label: 'Glikoz', sub: '6gen Halka', color: '#D97706', bg: '#FEF3C7' },
              { x: 320, label: 'Fruktoz', sub: '5gen Halka', color: '#EA580C', bg: '#FFEDD5' },
              { x: 500, label: 'Galaktoz', sub: '6gen İzomer', color: '#0284C7', bg: '#E0F2FE' },
            ].map((h, i) => {
              const offset = r2(Math.sin(p * Math.PI + i) * 6);
              return (
                <g key={h.label} transform={`translate(${h.x}, ${185 + offset})`}>
                  <polygon
                    points="0,-64 56,-32 56,32 0,64 -56,32 -56,-32"
                    fill={h.bg}
                    stroke={h.color}
                    strokeWidth={3.5}
                  />
                  <text x={0} y={-4} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
                    {h.label}
                  </text>
                  <text x={0} y={20} textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
                    {h.sub}
                  </text>
                </g>
              );
            })}
            <text x={320} y={325} textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="800">
              Kapalı Formül: C₆H₁₂O₆
            </text>
          </g>
        )}

        {variant === 'disaccharide' && (
          <g>
            <g transform={`translate(${r2(lerp(180, 235, p))}, 190)`}>
              <polygon points="0,-62 54,-31 54,31 0,62 -54,31 -54,-31" fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
              <text x={0} y={6} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">Heksoz 1</text>
            </g>
            <line
              x1={r2(lerp(240, 290, p))}
              y1={190}
              x2={r2(lerp(400, 350, p))}
              y2={190}
              stroke="#0D9488"
              strokeWidth={6}
            />
            <g transform={`translate(${r2(lerp(460, 405, p))}, 190)`}>
              <polygon points="0,-62 54,-31 54,31 0,62 -54,31 -54,-31" fill="#FFEDD5" stroke="#EA580C" strokeWidth={3.5} />
              <text x={0} y={6} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">Heksoz 2</text>
            </g>
            <text x={320} y={115} textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="800">
              Glikozit Bağı
            </text>
            <text x={320} y={310} textAnchor="middle" fill="#0284C7" fontSize="17" fontWeight="800" opacity={p > 0.4 ? 1 : 0.3}>
              + H₂O Açığa Çıkar
            </text>
          </g>
        )}

        {variant === 'polysaccharide-branch' && (
          <g>
            {/* Main chain */}
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <g key={idx} transform={`translate(${115 + idx * 82}, 220)`}>
                <circle r={26} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
                <text y={5} textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Glikoz</text>
                {idx < 5 && <line x1={26} y1={0} x2={56} y2={0} stroke="#D97706" strokeWidth={4} />}
              </g>
            ))}
            {/* Branches */}
            {[1, 3].map((bIdx, i) => (
              <g key={bIdx} opacity={r2(0.3 + p * 0.7)}>
                <line
                  x1={115 + bIdx * 82}
                  y1={194}
                  x2={145 + bIdx * 82}
                  y2={132}
                  stroke="#EA580C"
                  strokeWidth={4}
                />
                <circle cx={155 + bIdx * 82} cy={112} r={24} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
                <text x={155 + bIdx * 82} y={117} textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
                  Dal {i + 1}
                </text>
              </g>
            ))}
            <text x={320} y={320} textAnchor="middle" fill="#334155" fontSize="17" fontWeight="700">
              Çok sayıda glikoz → Glikozit bağlarıyla dallı zincir
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Lipid structures: Triglyceride, Saturated vs Unsaturated, Phospholipid Bilayer, Steroid */
export function LipidStructureVisual({
  variant,
  animProgress,
}: {
  variant: 'triglyceride' | 'saturated-compare' | 'bilayer' | 'steroid';
  animProgress: number;
}) {
  const p = easeOutCubic(clamp01(animProgress));
  const drift = r2(Math.sin(p * Math.PI * 2) * 8);

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {variant === 'triglyceride' && (
          <g>
            {/* Glycerol backbone */}
            <rect x={125} y={85} width={86} height={220} rx={18} fill="#CCFBF1" stroke="#0D9488" strokeWidth={3.5} />
            <text x={168} y={200} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800" transform="rotate(-90 168 200)">
              1 Gliserol
            </text>
            {/* 3 Fatty acids + Ester bonds */}
            {[125, 195, 265].map((y, idx) => {
              const tailX = r2(lerp(280, 245, p));
              return (
                <g key={y}>
                  <line x1={211} y1={y} x2={tailX} y2={y} stroke="#0F766E" strokeWidth={5} />
                  <rect x={tailX} y={y - 20} width={250} height={40} rx={16} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
                  <text x={tailX + 125} y={y + 6} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
                    Yağ Asidi {idx + 1}
                  </text>
                </g>
              );
            })}
            <text x={360} y={350} textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="800">
              3 Ester Bağı + 3 H₂O Açığa Çıkar
            </text>
          </g>
        )}

        {variant === 'saturated-compare' && (
          <g>
            {/* Saturated straight chain */}
            <text x={320} y={70} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
              Doymuş Yağ Asidi (Tekli Bağlar — Düz Zincir)
            </text>
            <line x1={120} y1={115} x2={520} y2={115} stroke="#EA580C" strokeWidth={8} strokeLinecap="round" />

            {/* Unsaturated kinked chain */}
            <text x={320} y={210} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
              Doymamış Yağ Asidi (Çift Bağ — Kıvrımlı)
            </text>
            <path
              d={`M 120 265 L 300 265 L ${r2(lerp(420, 495, p))} ${r2(lerp(265, 325, p))}`}
              fill="none"
              stroke="#0284C7"
              strokeWidth={8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={300} cy={265} r={10} fill="#E11D48" />
            <text x={300} y={302} textAnchor="middle" fill="#9F1239" fontSize="14" fontWeight="800">
              C=C Çift Bağ
            </text>
          </g>
        )}

        {variant === 'bilayer' && (
          <g>
            <text x={320} y={48} textAnchor="middle" fill="#0284C7" fontSize="16" fontWeight="800">
              Hidrofilik Baş (Su Seven Dış Yüzey)
            </text>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const x = r2(115 + i * 58 + (i % 2 === 0 ? drift : -drift));
              return (
                <g key={i}>
                  {/* Top layer */}
                  <circle cx={x} cy={105} r={20} fill="#0284C7" stroke="#0F172A" strokeWidth={1.5} />
                  <line x1={x - 6} y1={125} x2={x - 8} y2={182} stroke="#D97706" strokeWidth={4} strokeLinecap="round" />
                  <line x1={x + 6} y1={125} x2={x + 8} y2={182} stroke="#D97706" strokeWidth={4} strokeLinecap="round" />
                  {/* Bottom layer */}
                  <circle cx={x} cy={285} r={20} fill="#0284C7" stroke="#0F172A" strokeWidth={1.5} />
                  <line x1={x - 6} y1={265} x2={x - 8} y2={208} stroke="#D97706" strokeWidth={4} strokeLinecap="round" />
                  <line x1={x + 6} y1={265} x2={x + 8} y2={208} stroke="#D97706" strokeWidth={4} strokeLinecap="round" />
                </g>
              );
            })}
            <rect x={170} y={175} width={300} height={40} rx={16} fill="#FEF3C7" stroke="#D97706" strokeWidth={2} />
            <text x={320} y={201} textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="800">
              Hidrofobik Kuyruklar (İç Bölge)
            </text>
            <text x={320} y={350} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">
              Fosfolipit Çift Tabakası (Akışkan Mozaik Yapı)
            </text>
          </g>
        )}

        {variant === 'steroid' && (
          <g transform="translate(155, 115)">
            {[
              { x: 60, y: 120 },
              { x: 148, y: 120 },
              { x: 192, y: 50 },
            ].map((pos, i) => (
              <polygon
                key={i}
                points={`${pos.x},${pos.y - 42} ${pos.x + 38},${pos.y - 21} ${pos.x + 38},${pos.y + 21} ${pos.x},${pos.y + 42} ${pos.x - 38},${pos.y + 21} ${pos.x - 38},${pos.y - 21}`}
                fill="#EDE9FE"
                stroke="#7C3AED"
                strokeWidth={3.5}
              />
            ))}
            <polygon
              points="278,12 316,38 302,82 254,82 240,38"
              fill="#CCFBF1"
              stroke="#0D9488"
              strokeWidth={3.5}
            />
            <text x={170} y={215} textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="800">
              4 Halkalı Steroit İskeleti
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Protein Amino Acid, Peptide Bond, 3D Folding, Denaturation */
export function ProteinVisual({
  variant,
  animProgress,
}: {
  variant: 'amino-acid' | 'peptide-bond' | 'folding' | 'denaturation';
  animProgress: number;
}) {
  const p = easeOutCubic(clamp01(animProgress));

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {variant === 'amino-acid' && (
          <g>
            {/* Central Alpha Carbon */}
            <line x1={185} y1={185} x2={455} y2={185} stroke="#475569" strokeWidth={4} />
            <line x1={320} y1={95} x2={320} y2={285} stroke="#475569" strokeWidth={4} />
            <circle cx={320} cy={185} r={34} fill="#1E293B" />
            <text x={320} y={192} textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">Cα</text>

            {/* NH2 */}
            <rect x={95} y={155} width={96} height={60} rx={18} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3} />
            <text x={143} y={192} textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="800">NH₂</text>
            {/* COOH */}
            <rect x={445} y={155} width={104} height={60} rx={18} fill="#FFE4E6" stroke="#E11D48" strokeWidth={3} />
            <text x={497} y={192} textAnchor="middle" fill="#9F1239" fontSize="18" fontWeight="800">COOH</text>
            {/* H */}
            <circle cx={320} cy={82} r={26} fill="#E2E8F0" stroke="#475569" strokeWidth={2.5} />
            <text x={320} y={88} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">H</text>
            {/* R Group */}
            <rect
              x={230}
              y={275}
              width={180}
              height={58}
              rx={18}
              fill="#EDE9FE"
              stroke="#7C3AED"
              strokeWidth={3.5}
              transform={`scale(${r2(0.95 + p * 0.08)})`}
              style={{ transformOrigin: '320px 304px' }}
            />
            <text x={320} y={311} textAnchor="middle" fill="#5B21B6" fontSize="18" fontWeight="800">
              R (Radikal Grup)
            </text>
          </g>
        )}

        {variant === 'peptide-bond' && (
          <g>
            <rect x={r2(lerp(110, 165, p))} y={145} width={130} height={80} rx={22} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={3.5} />
            <text x={r2(lerp(175, 230, p))} y={192} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
              Amino Asit 1
            </text>
            <line
              x1={r2(lerp(240, 295, p))}
              y1={185}
              x2={r2(lerp(400, 345, p))}
              y2={185}
              stroke="#0D9488"
              strokeWidth={6}
            />
            <rect x={r2(lerp(400, 345, p))} y={145} width={130} height={80} rx={22} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={3.5} />
            <text x={r2(lerp(465, 410, p))} y={192} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
              Amino Asit 2
            </text>
            <text x={320} y={115} textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="800">
              Peptit Bağı
            </text>
            <text x={320} y={295} textAnchor="middle" fill="#0284C7" fontSize="18" fontWeight="800" opacity={p > 0.35 ? 1 : 0.3}>
              + H₂O Açığa Çıkar
            </text>
          </g>
        )}

        {(variant === 'folding' || variant === 'denaturation') && (
          <g>
            {/* Primary chain (left) */}
            <text x={170} y={70} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
              {variant === 'folding' ? 'Polipeptit Zinciri' : 'Özgün 3B Yapı'}
            </text>
            <path
              d="M 80 200 C 120 120, 180 280, 240 190"
              fill="none"
              stroke="#7C3AED"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <line x1={275} y1={195} x2={365} y2={195} stroke="#0D9488" strokeWidth={4} />
            <polygon points="365,187 383,195 365,203" fill="#0D9488" />

            {/* Right: folded or denatured */}
            <text x={485} y={70} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
              {variant === 'folding' ? 'İşlevsel 3B Protein' : 'Denatüre (Açılmış) Yapı'}
            </text>
            {variant === 'folding' ? (
              <path
                d={`M 420 190 C 440 110, 540 110, 520 190 C 500 265, 430 250, 485 ${r2(lerp(240, 185, p))}`}
                fill="none"
                stroke="#0D9488"
                strokeWidth={14}
                strokeLinecap="round"
              />
            ) : (
              <path
                d={`M 410 210 Q 450 ${r2(lerp(130, 200, p))} 490 210 T 575 210`}
                fill="none"
                stroke="#E11D48"
                strokeWidth={8}
                strokeLinecap="round"
              />
            )}
            <text x={320} y={330} textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700">
              {variant === 'folding'
                ? 'Katlanma → Özgün 3 boyutlu işlevsel şekil'
                : 'Birincil amino asit dizisi korunur, 3B yapı bozulur'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Enzyme Lock-and-Key / Induced Fit / Conjugated / Feedback */
export function EnzymeMechanismVisual({
  variant,
  animProgress,
}: {
  variant: 'lock-key' | 'induced-fit' | 'holoenzyme' | 'feedback';
  animProgress: number;
}) {
  const p = easeOutCubic(clamp01(animProgress));

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {(variant === 'lock-key' || variant === 'induced-fit') && (
          <g>
            {/* Enzyme body with active site notch on the right */}
            <path
              d="M 140 130 L 340 130 L 340 175 L 285 205 L 340 235 L 340 280 L 140 280 Z"
              fill="#CCFBF1"
              stroke="#0D9488"
              strokeWidth={4}
            />
            <text x={225} y={210} textAnchor="middle" fill="#0F766E" fontSize="19" fontWeight="800">
              Enzim
            </text>
            {/* Substrate approaching active site from the right */}
            <g transform={`translate(${r2(lerp(475, 340, p))}, 205)`}>
              <polygon points="-50,0 5,-28 65,-28 65,28 5,28" fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
              <text x={22} y={6} textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">
                Substrat
              </text>
            </g>
            <text x={320} y={340} textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700">
              {variant === 'lock-key'
                ? 'Anahtar – Kilit Uyumu (Aktif Bölge)'
                : 'İndüklenmiş Uyum (Esnek Aktif Bölge)'}
            </text>
          </g>
        )}

        {variant === 'holoenzyme' && (
          <g>
            <rect x={135} y={135} width={210} height={120} rx={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3.5} />
            <text x={240} y={190} textAnchor="middle" fill="#0369A1" fontSize="19" fontWeight="800">
              Apoenzim
            </text>
            <text x={240} y={216} textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">
              (Protein Kısım)
            </text>
            <g transform={`translate(${r2(lerp(440, 355, p))}, 195)`}>
              <circle r={48} fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
              <text y={-4} textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">Kofaktör /</text>
              <text y={16} textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">Koenzim</text>
            </g>
            <text x={320} y={320} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
              Bileşik Enzim (Holoenzim) = Apoenzim + Yardımcı Kısım
            </text>
          </g>
        )}

        {variant === 'feedback' && (
          <g>
            {['Substrat', 'Ara Ürün 1', 'Ara Ürün 2', 'Son Ürün'].map((lbl, idx) => (
              <g key={lbl} transform={`translate(${95 + idx * 145}, 155)`}>
                <rect x={-55} y={-28} width={110} height={56} rx={14} fill={idx === 3 ? '#DCFCE7' : '#E0F2FE'} stroke={idx === 3 ? '#16A34A' : '#0284C7'} strokeWidth={2.5} />
                <text y={5} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">{lbl}</text>
              </g>
            ))}
            {/* Negative feedback arc */}
            <path
              d="M 530 195 Q 320 315 105 195"
              fill="none"
              stroke="#E11D48"
              strokeWidth={4}
              strokeDasharray="380"
              strokeDashoffset={r2((1 - p) * 380)}
            />
            <text x={320} y={288} textAnchor="middle" fill="#9F1239" fontSize="15" fontWeight="800">
              Negatif Geri Bildirim (Son ürün ilk enzimi durdurur)
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** Nucleic Acid Nucleotide / DNA Base Pairing / Chargaff */
export function NucleicAcidVisual({
  variant,
  animProgress,
}: {
  variant: 'nucleotide' | 'base-pairing' | 'chargaff';
  animProgress: number;
}) {
  const p = easeOutCubic(clamp01(animProgress));

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {variant === 'nucleotide' && (
          <g>
            <circle cx={155} cy={190} r={44} fill="#FEF3C7" stroke="#D97706" strokeWidth={3.5} />
            <text x={155} y={196} textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Fosfat</text>
            <line x1={199} y1={190} x2={252} y2={190} stroke="#334155" strokeWidth={4} />
            <polygon points="310,132 365,172 344,238 276,238 255,172" fill="#CCFBF1" stroke="#0D9488" strokeWidth={3.5} />
            <text x={310} y={196} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">5C Şeker</text>
            <line x1={360} y1={190} x2={r2(lerp(450, 412, p))} y2={190} stroke="#334155" strokeWidth={4} />
            <rect x={r2(lerp(450, 412, p))} y={150} width={130} height={80} rx={18} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3.5} />
            <text x={r2(lerp(515, 477, p))} y={196} textAnchor="middle" fill="#1E3A8A" fontSize="17" fontWeight="800">Organik Baz</text>
          </g>
        )}

        {variant === 'base-pairing' && (
          <g>
            {/* A = T */}
            <rect x={125} y={105} width={110} height={58} rx={14} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3} />
            <text x={180} y={140} textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="800">Adenin (A)</text>
            <line x1={245} y1={126} x2={395} y2={126} stroke="#0D9488" strokeWidth={4} strokeDasharray="8 6" />
            <line x1={245} y1={142} x2={395} y2={142} stroke="#0D9488" strokeWidth={4} strokeDasharray="8 6" />
            <text x={320} y={114} textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="800">2 Hidrojen Bağı</text>
            <rect x={405} y={105} width={110} height={58} rx={14} fill="#FFE4E6" stroke="#E11D48" strokeWidth={3} />
            <text x={460} y={140} textAnchor="middle" fill="#9F1239" fontSize="18" fontWeight="800">Timin (T)</text>

            {/* G === C */}
            <g opacity={p > 0.25 ? 1 : 0.35}>
              <rect x={125} y={230} width={110} height={58} rx={14} fill="#DCFCE7" stroke="#16A34A" strokeWidth={3} />
              <text x={180} y={265} textAnchor="middle" fill="#166534" fontSize="18" fontWeight="800">Guanin (G)</text>
              <line x1={245} y1={246} x2={395} y2={246} stroke="#7C3AED" strokeWidth={4} strokeDasharray="8 6" />
              <line x1={245} y1={259} x2={395} y2={259} stroke="#7C3AED" strokeWidth={4} strokeDasharray="8 6" />
              <line x1={245} y1={272} x2={395} y2={272} stroke="#7C3AED" strokeWidth={4} strokeDasharray="8 6" />
              <text x={320} y={234} textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="800">3 Hidrojen Bağı</text>
              <rect x={405} y={230} width={110} height={58} rx={14} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
              <text x={460} y={265} textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Sitozin (C)</text>
            </g>
          </g>
        )}

        {variant === 'chargaff' && (
          <g>
            {[
              { label: 'A', h: 160, color: '#2563EB', x: 145 },
              { label: 'T', h: 160, color: '#E11D48', x: 225 },
              { label: 'G', h: 110, color: '#16A34A', x: 365 },
              { label: 'C', h: 110, color: '#D97706', x: 445 },
            ].map((b) => {
              const barH = r2(b.h * p);
              return (
                <g key={b.label}>
                  <rect x={b.x} y={295 - barH} width={52} height={barH} rx={8} fill={b.color} />
                  <text x={b.x + 26} y={322} textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">{b.label}</text>
                </g>
              );
            })}
            <text x={320} y={85} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
              A = T  ve  G = C  (A + G) / (T + C) = 1
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
