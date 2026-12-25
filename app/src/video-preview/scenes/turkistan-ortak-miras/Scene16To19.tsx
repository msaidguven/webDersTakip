'use client';

import React from 'react';
import { BookOpen, CheckCircle2, Compass, HelpCircle } from 'lucide-react';
import { EurasiaAtlasMap, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { GeoMarker, r2, ThinkTimer, TOM_COLORS, useSceneSfx } from './shared';

/** SAHNE 16 — ORTAK MİRAS: MEDENİYETLERİN BİRBİRİNE KATKISI (process-flow) */
export function TomScene16OrtakMirasKatkisi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const turkT = easeOutCubic(cueProgress(props, 'yönetim, hukuk, askerî teşkilatlanma', 0.08, 0.34, 0.9));
  const islamT = easeOutCubic(cueProgress(props, 'eğitim, bilim, sağlık', 0.32, 0.58, 0.9));
  const bridgeT = easeInOutCubic(cueProgress(props, 'koruması ve geliştirmesiyle', 0.58, 0.8, 0.9));
  const coreT = easeOutBack(cueProgress(props, 'ortak medeniyet mirası', 0.78, 0.96, 0.9));

  useSceneSfx(coreT > 0.35, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ortak Medeniyet Mirası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[42px] font-black text-teal-800">
          Ortak İnsanlık Mirası
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türkistan ve İslam medeniyeti birikimlerinin ortak mirasta birleşmesi"
      eyebrow="Bütüncül Sentez"
      title="Ortak Miras: Medeniyetlerin Birbirine Katkısı"
      rightTag="SB.6.3.1 & SB.6.3.2"
      caption={coreT > 0.25 ? 'Farklı toplumların birikimleri korunup geliştirildikçe ortak miras büyür' : undefined}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full">
        {/* Left Pool: Turkistan Heritage */}
        <g transform="translate(260, 335)" opacity={r2(0.2 + turkT * 0.8)}>
          <rect x="-175" y="-135" width="350" height="270" rx="22" fill="#FFFFFF" stroke={TOM_COLORS.teal} strokeWidth="2.5" />
          <text x="0" y="-94" textAnchor="middle" fill={TOM_COLORS.teal} fontSize="19" fontWeight="900">
            Türkistan’dan Gelen Miras
          </text>
          {[
            'Devlet Yönetimi & Kurultay',
            'Töre (Hukuk Sınırı)',
            'Onluk Askerî Teşkilat',
            'Taş Anıt (Balbal) & Kültür',
            'Yerleşik Yaşam & Minyatür',
          ].map((item, idx) => (
            <g key={item} transform={`translate(0, ${-50 + idx * 38})`}>
              <rect x="-145" y="-14" width="290" height="28" rx="8" fill="#F0FDFA" />
              <text x="0" y="5" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="700">
                {item}
              </text>
            </g>
          ))}
        </g>

        {/* Right Pool: Islamic Civilization Heritage */}
        <g transform="translate(1020, 335)" opacity={r2(0.2 + islamT * 0.8)}>
          <rect x="-175" y="-135" width="350" height="270" rx="22" fill="#FFFFFF" stroke={TOM_COLORS.warning} strokeWidth="2.5" />
          <text x="0" y="-94" textAnchor="middle" fill={TOM_COLORS.warning} fontSize="19" fontWeight="900">
            İslam Medeniyeti Mirası
          </text>
          {[
            'Suffe & Küttâb (Eğitim)',
            'Medine Vesikası & Kadılık',
            'Beytülhikme & Tercüme',
            'Tıbb-ı Nebevî & İbn-i Sina',
            'Hüsn-ü Hat, Tezhip & Mimari',
          ].map((item, idx) => (
            <g key={item} transform={`translate(0, ${-50 + idx * 38})`}>
              <rect x="-145" y="-14" width="290" height="28" rx="8" fill="#FFFBEB" />
              <text x="0" y="5" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="700">
                {item}
              </text>
            </g>
          ))}
        </g>

        {/* Connecting Streams */}
        {[-65, 0, 65].map((dy, i) => (
          <g key={i}>
            <path
              d={`M 435 ${335 + dy} Q 505 ${335 + dy * 0.4} 545 335`}
              fill="none"
              stroke={TOM_COLORS.teal}
              strokeWidth="3.5"
              strokeDasharray="150 150"
              strokeDashoffset={r2(150 * (1 - bridgeT))}
            />
            <path
              d={`M 845 ${335 + dy} Q 775 ${335 + dy * 0.4} 735 335`}
              fill="none"
              stroke={TOM_COLORS.warning}
              strokeWidth="3.5"
              strokeDasharray="150 150"
              strokeDashoffset={r2(150 * (1 - bridgeT))}
            />
          </g>
        ))}

        {/* Center Synthesis Core */}
        <g transform={`translate(640, 335) scale(${r2(lerp(0.65, 1, coreT))})`} opacity={r2(coreT)}>
          <circle cx="0" cy="0" r="105" fill={TOM_COLORS.navy} stroke={TOM_COLORS.teal} strokeWidth="4" />
          <text x="0" y="-14" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">
            ORTAK
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#5EEAD4" fontSize="20" fontWeight="900">
            MEDENİYET
          </text>
          <text x="0" y="38" textAnchor="middle" fill="#FDE68A" fontSize="18" fontWeight="800">
            MİRASI
          </text>
        </g>
      </svg>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — BİLGİLERİ HATIRLAYALIM (data-visualization: connected knowledge graph) */
export function TomScene17BilgileriHatirlayalim(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const statesT = easeOutCubic(cueProgress(props, 'Hunlar, Göktürkler ve Uygurlar', 0.08, 0.3, 0.8));
  const govT = easeOutCubic(cueProgress(props, 'Kut, kurultay ve töre', 0.3, 0.52, 0.8));
  const cultT = easeOutCubic(cueProgress(props, 'sanat ve mimariyi', 0.52, 0.72, 0.8));
  const islamT = easeOutCubic(cueProgress(props, 'eğitim, hukuk, bilim ve sanat', 0.72, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bilgileri Hatırlayalım" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-slate-900">
          Kavram Haritası Özeti
        </div>
      </VideoStageFrame>
    );
  }

  const branches = [
    {
      x: 240,
      y: 225,
      title: 'İlk Türk Devletleri',
      nodes: ['Asya Hun', 'Göktürk', 'Uygur'],
      color: TOM_COLORS.teal,
      t: statesT,
    },
    {
      x: 240,
      y: 445,
      title: 'Devlet Yönetimi',
      nodes: ['Kut', 'Kurultay', 'Töre'],
      color: TOM_COLORS.navy,
      t: govT,
    },
    {
      x: 1040,
      y: 225,
      title: 'Kültür ve Sanat',
      nodes: ['Balbal', 'Yerleşik Yaşam', 'Minyatür'],
      color: TOM_COLORS.warning,
      t: cultT,
    },
    {
      x: 1040,
      y: 445,
      title: 'İslam Medeniyeti',
      nodes: ['Suffe', 'Medine Vesikası', 'Beytülhikme', 'İbn-i Sina'],
      color: TOM_COLORS.info,
      t: islamT,
    },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kavramlar arası ilişkili özet bilgi haritası"
      eyebrow="Özet Bilgi Haritası"
      title="Bilgileri Hatırlayalım"
      rightTag="SB.6.3.1 & SB.6.3.2"
      caption={islamT > 0.25 ? 'Medeniyet, birikimin kuşaktan kuşağa aktarılmasıyla gelişir.' : undefined}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full">
        {/* Center Node */}
        <g transform="translate(640, 335)">
          <circle cx="0" cy="0" r="82" fill={TOM_COLORS.navy} />
          <text x="0" y="-6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
            ORTAK
          </text>
          <text x="0" y="18" textAnchor="middle" fill="#5EEAD4" fontSize="18" fontWeight="900">
            MİRAS
          </text>
        </g>

        {/* Connected Knowledge Branches */}
        {branches.map((br) => (
          <g key={br.title} opacity={r2(0.15 + br.t * 0.85)}>
            <line
              x1="640"
              y1="335"
              x2={r2(lerp(640, br.x, br.t))}
              y2={r2(lerp(335, br.y, br.t))}
              stroke={br.color}
              strokeWidth="3.5"
            />
            <g transform={`translate(${br.x}, ${br.y})`}>
              <rect x="-155" y="-58" width="310" height="116" rx="18" fill="#FFFFFF" stroke={br.color} strokeWidth="2.5" />
              <text x="0" y="-26" textAnchor="middle" fill={br.color} fontSize="16" fontWeight="900">
                {br.title}
              </text>
              <text x="0" y="8" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="700">
                {br.nodes.join(' • ')}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — ÖĞRENMEYİ KONTROL EDELİM (knowledge-challenge: 3 sequential questions, 3s ThinkTimer each) */
export function TomScene18OgrenmeyiKontrolEdelim(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Birinci soru', fallbackProgress: 0.08 },
    { phrase: 'İkinci soru', fallbackProgress: 0.36 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.68 },
  ]);

  const ans1 = hasReachedCue(props, 'Doğru cevap töre', 0.25);
  const ans2 = hasReachedCue(props, 'Doğru cevap kalıcı mimari', 0.56);
  const ans3 = hasReachedCue(props, 'Doğru cevap insanlığın ortak', 0.88);

  useSceneSfx((stage === 1 && ans1) || (stage === 2 && ans2) || (stage === 3 && ans3), props.isPlaying, 'victory', 0.2);

  // Estimate per-question thinking timer window deterministically
  const qIndex = stage <= 1 ? 1 : stage === 2 ? 2 : 3;
  const activeAnswered = qIndex === 1 ? ans1 : qIndex === 2 ? ans2 : ans3;

  const thinkWindow =
    qIndex === 1
      ? [durationSec * 0.14, durationSec * 0.23]
      : qIndex === 2
        ? [durationSec * 0.45, durationSec * 0.54]
        : [durationSec * 0.77, durationSec * 0.86];
  const thinkProg = clamp01((sceneTime - thinkWindow[0]) / Math.max(0.5, thinkWindow[1] - thinkWindow[0]));
  const countdown = Math.max(1, Math.min(3, Math.ceil(3 * (1 - thinkProg))));
  const showThink = stage >= 1 && !activeAnswered && sceneTime >= thinkWindow[0] - 0.5;

  const questions = [
    {
      num: 'Soru 1 / 3',
      q: 'Türk devletlerinde hükümdarın yetkilerini sınırlandıran yazısız hukuk kurallarına ne ad verilirdi?',
      ans: 'Töre',
      logic: 'Töre, hükümdarın da uymak zorunda olduğu hukuk düzeniydi.',
      answered: ans1,
    },
    {
      num: 'Soru 2 / 3',
      q: 'Uygurların yerleşik hayata geçmesi hangi kültürel gelişmeyi desteklemiştir?',
      ans: 'Kalıcı mimari eserlerin ve minyatür sanatının gelişmesini',
      logic: 'Şehirleşme ile birlikte tapınaklar, evler ve kitap/duvar sanatları gelişti.',
      answered: ans2,
    },
    {
      num: 'Soru 3 / 3',
      q: 'Farklı medeniyetlere ait eserlerin çevrilerek korunması ve geliştirilmesi hangi insanlık değerine katkı sağlar?',
      ans: 'İnsanlığın ortak bilimsel ve kültürel mirasına',
      logic: 'Bilgi korunup çevrildikçe tüm toplumların ortak birikimi büyür.',
      answered: ans3,
    },
  ];

  const cur = questions[qIndex - 1];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Öğrenmeyi Kontrol Edelim" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          Öğrenmeyi Kontrol Edelim
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Üç aşamalı öğrenme kontrol soruları"
      eyebrow="Öğrenmeyi Kontrol Edelim"
      title={cur.num}
      rightTag="SB.6.3.1 & SB.6.3.2"
    >
      <div className="absolute left-[88px] right-[88px] top-[140px] bottom-[176px] flex flex-col justify-center gap-6">
        {/* Question Panel */}
        <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-md p-7 flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div className="text-[24px] font-black text-slate-900 leading-snug">{cur.q}</div>
        </div>

        {/* Answer + Visual Logic Panel (strictly revealed ONLY after pauseAfterSec) */}
        {cur.answered ? (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-md p-7 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-emerald-800">Doğru Cevap</div>
              <div className="text-[23px] font-black text-slate-900 mt-0.5">{cur.ans}</div>
              <div className="text-[16px] font-semibold text-slate-700 mt-1.5">{cur.logic}</div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 p-7 text-center text-[18px] font-bold text-slate-500">
            Cevap düşünme süresi tamamlandığında açılacaktır...
          </div>
        )}
      </div>

      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={588} label="Düşün" value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 19 — KAPANIŞ: GEÇMİŞTEN GELECEĞE ORTAK MİRAS (before-after) */
export function TomScene19KapanisOrtakMiras(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const mergeT = easeInOutCubic(cueProgress(props, 'miras bırakır', 0.08, 0.38, 0.9));
  const futureT = easeInOutCubic(cueProgress(props, 'geleceğe aktaracağız', 0.38, 0.7, 0.9));
  const quoteT = easeOutBack(cueProgress(props, 'birlikte üretilen', 0.68, 0.94, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Geçmişten Geleceğe Ortak Miras" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          Geçmişin Birikimi, Geleceğin Temelidir
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Açılıştaki harita ve el yazmasının ortak miras çizgisinde birleşmesi"
      eyebrow="Kapanış"
      title="Geçmişten Geleceğe Ortak Miras"
      rightTag="Ortak Mirasımız"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col justify-between gap-5">
        {/* Connected Map + Manuscript Composition */}
        <div className="flex-1 grid grid-cols-12 gap-5 items-center">
          <div className="col-span-4 h-[260px] rounded-2xl bg-white border border-teal-300 shadow-md overflow-hidden flex flex-col">
            <div className="px-4 py-2 bg-teal-50 border-b border-teal-200 flex items-center gap-2 text-[14px] font-black text-teal-900">
              <Compass className="w-4 h-4" /> Türkistan Birikimi
            </div>
            <div className="relative flex-1 overflow-hidden">
              <EurasiaAtlasMap cameraScale={1.4} cameraOriginX={730} cameraOriginY={385}>
                <GeoMarker lon={102.8} lat={47.2} label="Ötüken" t={1} color={TOM_COLORS.teal} pulse />
              </EurasiaAtlasMap>
            </div>
          </div>

          {/* Central Future Line */}
          <div className="col-span-4 flex flex-col items-center justify-center gap-3">
            <svg viewBox="0 0 320 110" className="w-full h-[110px]">
              <path
                d="M 10 55 L 310 55"
                fill="none"
                stroke={TOM_COLORS.teal}
                strokeWidth="5"
                strokeDasharray="300 300"
                strokeDashoffset={r2(300 * (1 - mergeT))}
              />
              <circle cx="160" cy="55" r={r2(28 * futureT)} fill={TOM_COLORS.navy} />
              {futureT > 0.35 && (
                <text x="160" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
                  BUGÜN
                </text>
              )}
            </svg>
            <div className="px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[14px] font-extrabold text-teal-900">
              Geleceğe Uzanan Bilgi Hattı
            </div>
          </div>

          <div className="col-span-4 h-[260px] rounded-2xl bg-white border border-amber-300 shadow-md overflow-hidden flex flex-col">
            <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 flex items-center gap-2 text-[14px] font-black text-amber-900">
              <BookOpen className="w-4 h-4" /> İslam Medeniyeti Katkısı
            </div>
            <div className="flex-1 p-5 flex flex-col justify-center gap-2 bg-gradient-to-br from-amber-50/40 to-white">
              <div className="text-[16px] font-black text-slate-900">Eğitim, Bilim, Tıp ve Sanat</div>
              <div className="text-[14px] text-slate-600">
                Suffe, Medine Vesikası, Beytülhikme, İbn-i Sina, Hüsn-ü Hat ve Tezhip mirası.
              </div>
            </div>
          </div>
        </div>

        {/* Final Message Banner (light studio banner) */}
        <div
          className="rounded-2xl bg-gradient-to-r from-teal-50 via-white to-amber-50 border-2 border-teal-600/60 py-4 px-8 text-center shadow-md"
          style={{
            opacity: r2(0.85 + quoteT * 0.15),
          }}
        >
          <div className="text-[24px] font-black tracking-tight text-teal-950">
            Geçmişin birikimi, geleceğin temelidir.
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
