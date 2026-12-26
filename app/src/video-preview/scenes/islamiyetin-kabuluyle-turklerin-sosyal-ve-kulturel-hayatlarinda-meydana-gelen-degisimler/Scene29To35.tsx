'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import { AlertTriangle, CheckCircle2, Landmark, ShieldCheck } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CenteredArcRoute, CenteredAtlasMap, CenteredMarker, CueCard, PhotoFrame, ThinkTimer, useSceneSfx } from './shared';

/** SAHNE 29 — İLK SİGORTACILIK UYGULAMASI */
export function IkdScene29Sigortacilik(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dmgT = easeOutCubic(cueProgress(props, 'zarar gören', 0.2, 0.45, 0.8));
  const compT = easeInOutCubic(cueProgress(props, 'kayıpları karşılanabiliyordu', 0.48, 0.74, 0.8));
  const insT = easeOutBack(cueProgress(props, 'sigortacılık anlayışıyla', 0.74, 0.96, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İlk Sigortacılık Uygulaması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Devlet Güvencesi → İlk Sigortacılık
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Selçuklu devlet güvencesi ve ilk sigortacılık uygulaması"
      eyebrow="Ekonomik Güvence"
      title="Tüccarın Zararı Karşılanıyor"
      rightTag="Devlet Sigortası"
      caption={insT > 0.2 ? 'Devletin zararı karşılaması günümüzdeki sigortacılık anlayışının öncüsüdür' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="sultanhani-kervansaray.jpg"
            alt="Selçuklu ticaret ağı kervansaray örneği"
            badge="Ticaret Güvenliği"
            caption="Devlet koruması altındaki ticaret yolları"
            imgHeightClass="h-[310px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center justify-between">
            <div className="text-[17px] font-black text-slate-900">1. Kervan Yolculuğu</div>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 text-[14px] font-bold">Aktif Ticaret</span>
          </div>

          <CueCard visible={dmgT > 0.05} t={dmgT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm flex items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-rose-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-rose-950">2. Yolda Zarar Oluşursa</div>
                <div className="text-[14px] font-semibold text-slate-700">Kervan baskını veya kaza kaybı</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={compT > 0.05} t={compT}>
            <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-emerald-950">3. Devlet Zararı Karşılar</div>
                <div className="text-[14px] font-semibold text-slate-700">Hazine kaybı telafi eder; ticaret sürer.</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={insT > 0.05} t={insT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-amber-800 shrink-0" />
              <div className="text-[17px] font-black text-amber-950">
                Günümüzdeki sigortacılık anlayışının tarihsel örneği
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 30 — KÖSEDAĞ SAVAŞI (1243) */
export function IkdScene30Kosedag(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const yearT = easeOutCubic(cueProgress(props, '1243 yılında', 0.2, 0.4, 0.8));
  const kosT = easeOutCubic(cueProgress(props, 'Kösedağ Savaşı', 0.38, 0.56, 0.8));
  const mogolT = easeInOutCubic(cueProgress(props, 'Moğollara yenildi', 0.56, 0.76, 0.8));
  const weakT = easeOutCubic(cueProgress(props, 'siyasi gücünü azalttı', 0.76, 0.96, 0.8));

  const cLon = 39.0;
  const cLat = 39.0;
  const zoom = 3.6;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="1243 Kösedağ Savaşı" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          <CenteredMarker lon={38.1} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1243 Kösedağ" t={1} color="#DC2626" pulse />
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="1243 Kösedağ Savaşı ve Türkiye Selçuklu Devleti'nin zayıflaması"
      eyebrow="1243 • Dönüm Noktası"
      title="1243 – Kösedağ Savaşı"
      rightTag="Siyasi Zayıflama"
      caption={weakT > 0.2 ? 'Kösedağ yenilgisi devletin siyasi gücünü azalttı ve yıkılış sürecini hızlandırdı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-8 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            <CenteredArcRoute from={[47.0, 38.5]} to={[38.1, 39.9]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={mogolT} color="#DC2626" strokeWidth={5} arcLift={-26} />
            <CenteredMarker lon={47.0} lat={38.5} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Moğollar" t={mogolT} color="#DC2626" dyLabel={-24} />
            <CenteredMarker lon={38.1} lat={39.9} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1243 Kösedağ" t={Math.max(0.4, yearT, kosT)} color="#D97706" dyLabel={-26} pulse />
            <CenteredMarker lon={32.49} lat={37.87} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Konya" t={0.9} color="#0F766E" dyLabel={28} />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3 min-h-0">
          <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[13px] font-extrabold text-amber-800 uppercase">Tarih</div>
            <div className="text-[26px] font-black text-slate-900">1243 Kösedağ</div>
          </div>

          <CueCard visible={mogolT > 0.05} t={mogolT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm">
              <div className="text-[17px] font-black text-rose-950">Moğol Yenilgisi</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Türkiye Selçukluları Moğollara yenildi.
              </div>
            </div>
          </CueCard>

          <CueCard visible={weakT > 0.05} t={weakT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm">
              <div className="text-[17px] font-black text-amber-950">Yıkılış Süreci Hızlandı</div>
              <div className="text-[14px] font-semibold text-slate-700 mt-1">
                Merkezî siyasi güç zayıfladı.
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 31 — BÜYÜK TARİHSEL SENTEZ */
export function IkdScene31TarihselSentez(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = easeOutCubic(cueProgress(props, 'Talas Savaşı', 0.06, 0.22, 0.7));
  const s2 = easeOutCubic(cueProgress(props, 'sosyal ve kültürel hayat', 0.22, 0.38, 0.7));
  const s3 = easeOutCubic(cueProgress(props, 'Malazgirt', 0.38, 0.54, 0.7));
  const s4 = easeOutCubic(cueProgress(props, 'kalıcı eserler', 0.54, 0.7, 0.7));
  const s5 = easeOutCubic(cueProgress(props, 'ticaret yollarını', 0.7, 0.85, 0.7));
  const s6 = easeOutBack(cueProgress(props, 'Miryokefalon', 0.85, 0.98, 0.7));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Büyük Tarihsel Sentez" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          751 Talas → 1071 Malazgirt → 1176 Miryokefalon
        </div>
      </VideoStageFrame>
    );
  }

  const nodes = [
    { year: '751', title: 'Talas', desc: 'Yakınlaşma', file: 'orhun-yaziti.jpg', t: Math.max(0.75, s1) },
    { year: 'IX-XI. yy', title: 'Kültür & Sanat', desc: 'Eserler & şehir', file: 'ayse-bibi-turbesi.jpg', t: s2 },
    { year: '1071', title: 'Malazgirt', desc: 'Kapılar açıldı', file: 'ani-kalesi.jpg', t: s3 },
    { year: 'Beylikler', title: 'Mimari Miras', desc: 'Kalıcı eserler', file: 'divrigi-ulu-camii.jpg', t: s4 },
    { year: 'Selçuklu', title: 'Ticaret & Şehir', desc: 'Kervansaray', file: 'sultanhani-kervansaray.jpg', t: s5 },
    { year: '1176', title: 'Miryokefalon', desc: 'Vatan korundu', file: 'konya-alaeddin-camii.jpg', t: s6 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="751'den 1176'ya büyük tarihsel sentez"
      eyebrow="Büyük Sentez"
      title="Bir Değişim, Bir Yurt, Bir Miras"
      rightTag="SB.6.3.3 & SB.6.3.4"
      caption={s6 > 0.2 ? 'İslamiyet’in kabulü ve Anadolu mücadeleleri kalıcı bir medeniyet oluşturdu' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-3 gap-4 items-stretch min-h-0 overflow-hidden">
        {nodes.map((n) => (
          <CueCard key={n.title} visible={n.t > 0.05} t={n.t} className="flex flex-col min-h-0">
            <div className="flex-1 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-3 flex items-center gap-3 min-h-0 overflow-hidden">
              <div className="w-[96px] h-[96px] shrink-0 rounded-xl bg-[#FAF6EE] border border-[#E6DEC8] overflow-hidden flex items-center justify-center">
                <img
                  src={videoAssetUrl(`islamiyetin-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler/${n.file}`)}
                  alt={n.title}
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-extrabold text-teal-800 uppercase">{n.year}</div>
                <div className="text-[18px] font-black text-slate-900 leading-tight">{n.title}</div>
                <div className="text-[14px] font-semibold text-slate-600 mt-0.5">{n.desc}</div>
              </div>
            </div>
          </CueCard>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 32 — BİLGİNİ KONTROL ET: TARİH SORUSU */
export function IkdScene32KontrolTarih(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: '1071 yılında', fallbackProgress: 0.02 },
    { phrase: 'Peki 1176 yılında', fallbackProgress: 0.48 },
  ]);

  const ans1 = hasReachedCue(props, 'Doğru cevap Malazgirt', 0.37);
  const ans2 = hasReachedCue(props, 'Doğru cevap Miryokefalon', 0.86);

  useSceneSfx((stage <= 1 && ans1) || (stage === 2 && ans2), props.isPlaying, 'victory', 0.2);

  const qIdx = stage <= 1 ? 1 : 2;
  const activeAnswered = qIdx === 1 ? ans1 : ans2;
  const thinkWindow = qIdx === 1 ? [durationSec * 0.22, durationSec * 0.36] : [durationSec * 0.71, durationSec * 0.85];
  const thinkProg = clamp01((sceneTime - thinkWindow[0]) / Math.max(0.5, thinkWindow[1] - thinkWindow[0]));
  const countdown = Math.max(1, Math.min(3, Math.ceil(3 * (1 - thinkProg))));
  const showThink = !activeAnswered && sceneTime >= thinkWindow[0] - 0.5;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bilgini Kontrol Et: Tarih Sorusu" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          1071 → ? • 1176 → ?
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="1071 ve 1176 savaşları bilgi kontrol sorusu"
      eyebrow={`Öğrenme Kontrolü • Soru ${qIdx} / 2`}
      title="Hangi Savaş, Hangi Sonuç?"
      rightTag="SB.6.3.4"
    >
      <div className="absolute left-[110px] right-[110px] top-[148px] bottom-[170px] flex flex-col justify-center gap-6">
        <div className="p-8 rounded-3xl bg-white border-2 border-[#D6CCB8] shadow-sm text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-amber-100 text-amber-950 text-[16px] font-black mb-3">
            {qIdx === 1 ? '1071 → ?' : '1176 → ?'}
          </div>
          <div className="text-[28px] font-black text-slate-900 leading-snug">
            {qIdx === 1
              ? '1071 yılında Anadolu’nun kapılarını açan savaş hangisiydi?'
              : '1176 yılında Anadolu’nun Türk yurdu olduğunu kesinleştiren savaş hangisiydi?'}
          </div>
        </div>

        <CueCard visible={activeAnswered} t={1}>
          <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-sm flex items-center justify-center gap-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0" />
            <div className="text-[24px] font-black text-emerald-950">
              {qIdx === 1 ? 'Malazgirt Savaşı (Vatan Kuran Zafer)' : 'Miryokefalon Savaşı (Vatan Koruyan Zafer)'}
            </div>
          </div>
        </CueCard>
      </div>

      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={566} value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 33 — BİLGİNİ KONTROL ET: MİMARİ ESERLER */
export function IkdScene33KontrolMimari(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Yağıbasan Medresesi', fallbackProgress: 0.02 },
    { phrase: 'Divriği Ulu Camii', fallbackProgress: 0.34 },
    { phrase: 'Malabadi Köprüsü', fallbackProgress: 0.66 },
  ]);

  const ans1 = hasReachedCue(props, 'Cevap Danişmentliler', 0.27);
  const ans2 = hasReachedCue(props, 'Cevap Mengücekliler', 0.59);
  const ans3 = hasReachedCue(props, 'Cevap Artuklular', 0.91);

  const qIdx = stage <= 1 ? 1 : stage === 2 ? 2 : 3;
  const activeAnswered = qIdx === 1 ? ans1 : qIdx === 2 ? ans2 : ans3;
  useSceneSfx(activeAnswered, props.isPlaying, 'victory', 0.2);

  const thinkWindow =
    qIdx === 1
      ? [durationSec * 0.14, durationSec * 0.26]
      : qIdx === 2
        ? [durationSec * 0.46, durationSec * 0.58]
        : [durationSec * 0.78, durationSec * 0.9];
  const thinkProg = clamp01((sceneTime - thinkWindow[0]) / Math.max(0.5, thinkWindow[1] - thinkWindow[0]));
  const countdown = Math.max(1, Math.min(3, Math.ceil(3 * (1 - thinkProg))));
  const showThink = !activeAnswered && sceneTime >= thinkWindow[0] - 0.5;

  const items = [
    {
      file: 'yagibasan-medresesi.jpg',
      q: 'Yağıbasan Medresesi hangi beyliğe aitti?',
      a: 'Danişmentliler',
    },
    {
      file: 'divrigi-ulu-camii.jpg',
      q: 'Divriği Ulu Camii ve Darüşşifası’nı hangi beylik yaptırdı?',
      a: 'Mengücekliler',
    },
    {
      file: 'malabadi-koprusu.jpg',
      q: 'Malabadi Köprüsü hangi beyliğin eseridir?',
      a: 'Artuklular',
    },
  ];
  const cur = items[qIdx - 1];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Eserleri Sahipleriyle Eşleştir" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Eser – Beylik Eşleştirmesi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Beyliklerin mimari eserlerini eşleştirme sorusu"
      eyebrow={`Eşleştirme • Soru ${qIdx} / 3`}
      title="Eserleri Sahipleriyle Eşleştir"
      rightTag="SB.6.3.4"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[168px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file={cur.file}
            alt={cur.q}
            badge={`Eser ${qIdx} / 3`}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-5 min-h-0">
          <div className="p-6 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm">
            <div className="text-[24px] font-black text-slate-900 leading-snug">{cur.q}</div>
          </div>

          <CueCard visible={activeAnswered} t={1}>
            <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-sm flex items-center gap-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0" />
              <div className="text-[24px] font-black text-emerald-950">{cur.a}</div>
            </div>
          </CueCard>
        </div>
      </div>

      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={572} value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 34 — BİLGİNİ KONTROL ET: KAVRAMLAR */
export function IkdScene34KontrolKavramlar(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'güvenlik ve konaklama', fallbackProgress: 0.02 },
    { phrase: 'Sağlık hizmeti', fallbackProgress: 0.42 },
    { phrase: 'Eğitim verilen kurum', fallbackProgress: 0.76 },
  ]);

  const ans1 = hasReachedCue(props, 'Ribat ve kervansaray', 0.32);
  const ans2 = hasReachedCue(props, 'Darüşşifa', 0.67);
  const ans3 = hasReachedCue(props, 'Medrese', 0.965);

  const qIdx = stage <= 1 ? 1 : stage === 2 ? 2 : 3;
  const activeAnswered = qIdx === 1 ? ans1 : qIdx === 2 ? ans2 : ans3;
  useSceneSfx(activeAnswered, props.isPlaying, 'victory', 0.2);

  const thinkWindow =
    qIdx === 1
      ? [durationSec * 0.18, durationSec * 0.31]
      : qIdx === 2
        ? [durationSec * 0.54, durationSec * 0.66]
        : [durationSec * 0.85, durationSec * 0.96];
  const thinkProg = clamp01((sceneTime - thinkWindow[0]) / Math.max(0.5, thinkWindow[1] - thinkWindow[0]));
  const countdown = Math.max(1, Math.min(3, Math.ceil(3 * (1 - thinkProg))));
  const showThink = !activeAnswered && sceneTime >= thinkWindow[0] - 0.5;

  const items = [
    {
      q: 'Ticaret yollarında güvenlik ve konaklama sağlayan yapılar hangileriydi?',
      a: 'Ribat ve Kervansaray',
      file: 'sultanhani-kervansaray.jpg',
    },
    {
      q: 'Sağlık hizmeti ve tıp eğitimi veren kurum hangisiydi?',
      a: 'Darüşşifa',
      file: 'gevher-nesibe-darussifa.jpg',
    },
    {
      q: 'Eğitim verilen kurumun adı neydi?',
      a: 'Medrese',
      file: 'yagibasan-medresesi.jpg',
    },
  ];
  const cur = items[qIdx - 1];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kavramları Hatırlayalım" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Ribat • Kervansaray • Darüşşifa • Medrese
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ribat, kervansaray, darüşşifa ve medrese kavram kontrolü"
      eyebrow={`Kavram Kontrolü • ${qIdx} / 3`}
      title="Kavramları Hatırlayalım"
      rightTag="SB.6.3.3 & SB.6.3.4"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[168px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 flex flex-col justify-center gap-5 min-h-0">
          <div className="p-7 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm">
            <div className="text-[24px] font-black text-slate-900 leading-snug">{cur.q}</div>
          </div>

          <CueCard visible={activeAnswered} t={1}>
            <div className="p-6 rounded-2xl bg-teal-50 border-2 border-teal-600 shadow-sm flex items-center gap-4">
              <CheckCircle2 className="w-8 h-8 text-teal-800 shrink-0" />
              <div className="text-[26px] font-black text-teal-950">{cur.a}</div>
            </div>
          </CueCard>
        </div>

        <CueCard visible={activeAnswered} t={1} className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file={cur.file}
            alt={cur.a}
            badge={cur.a}
            imgHeightClass="h-[290px]"
            className="flex-1"
          />
        </CueCard>
      </div>

      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={572} value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 35 — KAPANIŞ ETKİNLİĞİ: HANGİSİ DAHA ETKİLİYDİ? */
export function IkdScene35Kapanis(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  const milT = easeOutCubic(cueProgress(props, 'askerî zaferler mi', 0.06, 0.25, 0.8));
  const archT = easeOutCubic(cueProgress(props, 'mimari eserler mi', 0.25, 0.42, 0.8));
  const ansReached = hasReachedCue(props, 'Askerî zaferler Anadolu', 0.56);
  const archResT = easeOutCubic(cueProgress(props, 'kalıcı bir yaşam', 0.68, 0.84, 0.8));
  const mergeT = easeOutBack(cueProgress(props, 'birbirini tamamladı', 0.84, 0.98, 0.8));

  const thinkWindow = [durationSec * 0.39, durationSec * 0.55];
  const thinkProg = clamp01((sceneTime - thinkWindow[0]) / Math.max(0.5, thinkWindow[1] - thinkWindow[0]));
  const countdown = Math.max(1, Math.min(4, Math.ceil(4 * (1 - thinkProg))));
  const showThink = !ansReached && sceneTime >= thinkWindow[0] - 0.5;

  const cLon = 36.2;
  const cLat = 39.0;
  const zoom = 4.3;

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Zaferler mi, Eserler mi?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[34px] font-black text-teal-900">
          Askerî Zaferler + Kalıcı Mimari Miras
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Askerî zaferler ile mimari eserlerin birbirini tamamlayan etkisi"
      eyebrow="Düşünme ve Değerlendirme"
      title="Zaferler mi, Eserler mi?"
      rightTag="Kapanış"
      caption={mergeT > 0.2 ? 'Askerî zaferler ve kalıcı mimari eserler birbirini tamamladı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[154px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Military Victories Map */}
        <div className="col-span-5 relative min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm flex flex-col">
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
              <CenteredMarker lon={42.53} lat={39.14} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1071 Malazgirt" t={Math.max(0.5, milT)} color="#D97706" dyLabel={-24} />
              <CenteredMarker lon={30.9} lat={38.1} centerLon={cLon} centerLat={cLat} zoom={zoom} label="1176 Miryokefalon" t={Math.max(0.5, milT)} color="#0F766E" dyLabel={28} />
            </CenteredAtlasMap>
          </div>
          <div className="p-3 bg-amber-50 border-t border-amber-200 text-center">
            <div className="text-[16px] font-black text-amber-950">Askerî Zaferler</div>
            {ansReached && (
              <div className="text-[13px] font-bold text-slate-700 mt-0.5">
                Anadolu’da yerleşmenin önünü açtı
              </div>
            )}
          </div>
        </div>

        {/* Center Synthesis Bridge */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <CueCard visible={mergeT > 0.05} t={mergeT}>
            <div className="p-4 rounded-2xl bg-teal-700 text-white text-center shadow-md">
              <Landmark className="w-7 h-7 mx-auto mb-1" />
              <div className="text-[15px] font-black leading-tight">Birbirini Tamamladı</div>
            </div>
          </CueCard>
        </div>

        {/* Right: Architectural Heritage */}
        <CueCard visible={true} t={1} className="col-span-5 flex flex-col min-h-0">
          <PhotoFrame
            file="divrigi-ulu-camii.jpg"
            alt="Selçuklu ve beylik dönemi mimari eserleri"
            badge="Kalıcı Mimari Miras"
            caption={archResT > 0.2 ? 'Kalıcı bir yaşam kurulmasını destekledi' : 'Medrese, kervansaray ve darüşşifalar'}
            zoomT={archT}
            imgHeightClass="h-[260px]"
            className="flex-1"
          />
        </CueCard>
      </div>

      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={580} value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}
