'use client';

import React from 'react';
import { BookOpen, CheckCircle2, Heart, ShieldCheck, Sparkles, XCircle } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, IFTAR_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 06 — ALLAH'IN RIZASI İÇİN ORUÇ TUTMAK (before-after) */
export function IftarScene06Intention(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Senin rızan için oruç tuttum', fallbackProgress: 0.1 },
    { phrase: 'gösteriş yapmak için değil', fallbackProgress: 0.36 },
    { phrase: "Allah'ın rızasını kazanmak", fallbackProgress: 0.62 },
    { phrase: 'samimi bir niyetle', fallbackProgress: 0.82 },
  ]);

  const clearT = easeInOutCubic(cueProgress(props, 'gösteriş yapmak için değil', 0.34, 0.62, 0.9));
  const ridaShow = hasReachedCue(props, "Allah'ın rızasını kazanmak", 0.58);
  const sincereShow = hasReachedCue(props, 'samimi bir niyetle', 0.78);

  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Allah'ın Rızasını Gözetmek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/aile-iftari.jpg`} alt="Samimi iftar sofrası" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Allah'ın Rızasını Gözetmek"
      eyebrow="Temel Kavram 1 • Niyet"
      title="Allah'ın Rızasını Gözetmek"
      rightTag="Samimi niyet"
      caption={sincereShow ? 'Oruç, yalnızca aç kalmak değil; samimi bir niyetle Allah’a yönelmektir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Aile sofrası fotoğrafı (t=0 net) */}
        <div className="col-span-6 relative rounded-2xl overflow-hidden border border-amber-300 shadow-md bg-white min-h-0">
          <img
            src={`${ASSET_BASE}/aile-iftari.jpg`}
            alt="Samimi niyetle iftar bekleyişi"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.0, 1.07, clearT))})` }}
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 border border-amber-300 px-4 py-3 shadow">
            <div className="text-[14px] font-extrabold text-amber-900 uppercase">Dua İfadesi</div>
            <div className="text-[22px] font-black text-slate-900">“Senin rızan için oruç tuttum.”</div>
          </div>
        </div>

        {/* Sağ: Gösterişten uzaklaşıp samimi niyete odaklanan dönüşüm */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-4 flex items-center justify-between transition-all duration-300"
            style={{
              opacity: lerp(1, 0.35, clearT),
              transform: `translateX(${r2(lerp(0, 22, clearT))}px)`,
            }}
          >
            <div className="flex items-center gap-3">
              <XCircle className="w-7 h-7 text-rose-600 shrink-0" />
              <span className="text-[22px] font-bold text-rose-950 line-through">
                Başkalarına gösteriş yapmak
              </span>
            </div>
            <span className="text-[15px] font-extrabold text-rose-700">Uzak Durulur</span>
          </div>

          <div
            className="rounded-2xl border-2 border-teal-600 bg-white px-5 py-5 shadow-md transition-all duration-300"
            style={{
              opacity: ridaShow ? 1 : 0,
              transform: `translateY(${ridaShow ? 0 : 12}px)`,
            }}
          >
            <div className="flex items-center gap-3 text-teal-800 font-extrabold text-[16px] uppercase">
              <CheckCircle2 className="w-6 h-6 text-teal-700" />
              <span>Asıl Amaç</span>
            </div>
            <div className="text-[26px] font-black text-slate-900 mt-1">
              Allah’ın rızasını kazanmak
            </div>
          </div>

          <div
            className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 transition-all duration-300"
            style={{
              opacity: sincereShow ? 1 : 0,
              transform: `translateY(${sincereShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[22px] font-black text-amber-950">
              Samimi niyet, ibadete anlam katar.
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — İMAN: SANA İNANDIM (macro-focus) */
export function IftarScene07Faith(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Sana inandım', fallbackProgress: 0.1 },
    { phrase: 'samimi inancı', fallbackProgress: 0.34 },
    { phrase: "Allah'ın varlığına ve birliğine", fallbackProgress: 0.6 },
    { phrase: 'inancının bir gereği', fallbackProgress: 0.82 },
  ]);

  const zoomT = easeOutCubic(cueProgress(props, 'Sana inandım', 0.05, 0.35, 0.9));
  const defShow = hasReachedCue(props, "Allah'ın varlığına ve birliğine", 0.56);
  const linkShow = hasReachedCue(props, 'inancının bir gereği', 0.8);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İman" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[38px] font-black text-slate-900">İman = Gönülden İnanmak</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İman Kavramı"
      eyebrow="Temel Kavram 2 • İman"
      title="İman"
      rightTag="Sana inandım"
      caption={linkShow ? 'Oruç ibadeti, Allah’a duyulan gönülden imanın bir gereğidir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-5 relative rounded-2xl overflow-hidden border border-amber-300 shadow-sm bg-white min-h-0">
          <img
            src={`${ASSET_BASE}/arapca-hat-sanati.jpg`}
            alt="Arapça hat sanatı"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.0, 1.08, zoomT))})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-xl px-4 py-3 border border-amber-200">
            <div className="text-[14px] font-extrabold text-teal-800 uppercase">Dua Bölümü</div>
            <div className="text-[24px] font-black text-slate-900">“Sana inandım.”</div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl bg-white border-2 border-teal-600 p-6 shadow-md"
            style={{ transform: `scale(${r2(lerp(0.97, 1.0, zoomT))})` }}
          >
            <div className="flex items-center gap-3 text-teal-800 font-extrabold text-[16px] uppercase">
              <Heart className="w-6 h-6 text-teal-700" />
              <span>Kavram</span>
            </div>
            <div className="text-[36px] font-black text-slate-900 mt-1">
              İman = Gönülden inanmak
            </div>
          </div>

          <div
            className="rounded-2xl bg-amber-50 border border-amber-300 p-5 transition-all duration-300"
            style={{
              opacity: defShow ? 1 : 0,
              transform: `translateY(${defShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[22px] font-bold text-slate-900 leading-snug">
              Allah’ın varlığına ve birliğine samimiyetle inanmaktır.
            </div>
          </div>

          <div
            className="rounded-2xl bg-teal-50 border border-teal-300 p-5 transition-all duration-300"
            style={{
              opacity: linkShow ? 1 : 0,
              transform: `translateY(${linkShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[20px] font-bold text-teal-950">
              İbadet, bu samimi inancın hayata yansımasıdır.
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — TEVEKKÜL: SANA GÜVENDİM (spatial-transformation) */
export function IftarScene08Tawakkul(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: "Allah'a güvenmek", fallbackProgress: 0.08 },
    { phrase: 'hiçbir şey yapmadan', fallbackProgress: 0.3 },
    { phrase: 'sınavına hazırlanır', fallbackProgress: 0.52 },
    { phrase: 'elinden gelen gayreti gösterir', fallbackProgress: 0.68 },
    { phrase: 'Sana güvendim', fallbackProgress: 0.84 },
  ]);

  const wrongShow = hasReachedCue(props, 'hiçbir şey yapmadan', 0.28);
  const studyShow = hasReachedCue(props, 'sınavına hazırlanır', 0.5);
  const eqShow = hasReachedCue(props, 'elinden gelen gayreti gösterir', 0.66);
  const returnShow = hasReachedCue(props, 'Sana güvendim', 0.82);

  useSceneSfx(stage === 2, props.isPlaying, 'impact', 0.16);
  useSceneSfx(stage >= 4, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tevekkül" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[36px] font-black text-slate-900">Gayret + Güven = Tevekkül</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tevekkül Kavramı"
      eyebrow="Temel Kavram 3 • Tevekkül"
      title="Tevekkül"
      rightTag="Sana güvendim"
      caption={returnShow ? 'Tevekkül: Elinden gelen gayreti gösterip ardından Allah’a güvenmektir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Öğrencinin sınava hazırlanma örneği */}
        <div className="col-span-5 flex flex-col gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-teal-600 p-4 shadow-sm shrink-0">
            <div className="text-[14px] font-extrabold text-teal-800 uppercase">Dua İfadesi</div>
            <div className="text-[26px] font-black text-slate-900">“Sana güvendim.”</div>
          </div>

          <div
            className="flex-1 min-h-0 relative rounded-2xl overflow-hidden border border-amber-300 bg-white shadow-sm transition-all duration-300"
            style={{ opacity: studyShow ? 1 : 0.3 }}
          >
            <img
              src={`${ASSET_BASE}/okul-sinif.jpg`}
              alt="Sınava hazırlanan öğrenci ortamı"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 px-4 py-2.5 border border-slate-200">
              <div className="text-[18px] font-bold text-slate-900">
                Öğrenci önce dersine çalışır, gayret gösterir.
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Yanlış anlam vs Doğru denklem (Gayret + Güven = Tevekkül) */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-4 flex items-center gap-3 transition-all duration-300"
            style={{
              opacity: wrongShow ? 1 : 0,
              transform: `translateY(${wrongShow ? 0 : 10}px)`,
            }}
          >
            <XCircle className="w-7 h-7 text-rose-600 shrink-0" />
            <span className="text-[21px] font-bold text-rose-950">
              Yanlış Anlam: Hiçbir şey yapmadan sonucu beklemek
            </span>
          </div>

          <div
            className="rounded-2xl border-2 border-teal-600 bg-white p-6 shadow-md transition-all duration-300"
            style={{
              opacity: eqShow ? 1 : 0,
              transform: `translateY(${eqShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[14px] font-extrabold text-teal-800 uppercase mb-3">
              Doğru Tevekkül Formülü
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 rounded-xl bg-amber-50 border border-amber-300 p-4 text-center">
                <BookOpen className="w-7 h-7 text-amber-700 mx-auto mb-1" />
                <div className="text-[22px] font-black text-slate-900">Gayret</div>
              </div>
              <span className="text-[28px] font-black text-slate-700">+</span>
              <div className="flex-1 rounded-xl bg-teal-50 border border-teal-300 p-4 text-center">
                <ShieldCheck className="w-7 h-7 text-teal-700 mx-auto mb-1" />
                <div className="text-[22px] font-black text-slate-900">Güven</div>
              </div>
              <span className="text-[28px] font-black text-slate-700">=</span>
              <div className="flex-1 rounded-xl bg-emerald-600 text-white p-4 text-center shadow">
                <Sparkles className="w-7 h-7 text-amber-300 mx-auto mb-1" />
                <div className="text-[22px] font-black">Tevekkül</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — RIZIK: ALLAH'IN VERDİĞİ NİMETLER (data-visualization) */
export function IftarScene09Rizq(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Rızık', fallbackProgress: 0.06 },
    { phrase: 'ekmek de bir nimettir', fallbackProgress: 0.24 },
    { phrase: 'su da bir nimettir', fallbackProgress: 0.42 },
    { phrase: 'hurma ve diğer yiyecekler', fallbackProgress: 0.6 },
    { phrase: 'Allah tarafından verildiğini', fallbackProgress: 0.8 },
  ]);

  const breadShow = true;
  const waterShow = hasReachedCue(props, 'su da bir nimettir', 0.4);
  const datesShow = hasReachedCue(props, 'hurma ve diğer yiyecekler', 0.58);
  const summaryShow = hasReachedCue(props, 'Allah tarafından verildiğini', 0.78);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);

  const cards = [
    { title: 'Ekmek', img: 'ekmek.jpg', show: breadShow },
    { title: 'Su', img: 'su-bardagi.jpg', show: waterShow },
    { title: 'Hurma', img: 'hurma-ve-su.jpg', show: datesShow },
    { title: 'Diğer Yiyecekler', img: 'nimetler.jpg', show: datesShow },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Rızık Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-300 bg-white">
          <img src={`${ASSET_BASE}/nimetler.jpg`} alt="Sofradaki nimetler" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Rızık Kavramı"
      eyebrow="Temel Kavram 4 • Rızık"
      title="Rızık Nedir?"
      rightTag="Senin rızkınla orucumu açtım"
      caption={summaryShow ? 'Rızık = Allah’ın insanlara verdiği nimetler' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-3.5 flex flex-col gap-3 min-h-0 overflow-hidden transition-all duration-300"
            style={{
              opacity: c.show ? 1 : 0,
              transform: `translateY(${c.show ? 0 : 14}px)`,
            }}
          >
            <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <img src={`${ASSET_BASE}/${c.img}`} alt={c.title} className="w-full h-full object-cover" />
            </div>
            <div className="text-center py-1 shrink-0">
              <div className="text-[22px] font-black text-slate-900">{c.title}</div>
              <div className="text-[15px] font-bold text-teal-800">Allah’ın bir nimeti</div>
            </div>
          </div>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — ŞÜKÜR: NİMETLERİN FARKINDA OLMAK (process-flow) */
export function IftarScene10Gratitude(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Şükür', fallbackProgress: 0.08 },
    { phrase: 'sağlığımız için', fallbackProgress: 0.28 },
    { phrase: 'Ailemizin huzuru', fallbackProgress: 0.48 },
    { phrase: 'Güvenli bir ortamda', fallbackProgress: 0.68 },
    { phrase: 'kıymetini hatırlatır', fallbackProgress: 0.84 },
  ]);

  const healthShow = true;
  const familyShow = hasReachedCue(props, 'Ailemizin huzuru', 0.45);
  const safeShow = hasReachedCue(props, 'Güvenli bir ortamda', 0.65);
  const summaryShow = hasReachedCue(props, 'kıymetini hatırlatır', 0.82);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);

  const items = [
    { title: 'Sağlık', desc: 'Sağlıklı ve hareketli yaşam', img: 'ogrenci-arkadaslik.jpg', show: healthShow },
    { title: 'Aile Huzuru', desc: 'Sevgi dolu aile sofrası', img: 'aile-iftari.jpg', show: familyShow },
    { title: 'Güvenli Yaşam', desc: 'Huzurlu okul ve yaşam ortamı', img: 'okul-sinif.jpg', show: safeShow },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Şükür" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-300 bg-white">
          <img src={`${ASSET_BASE}/aile-iftari.jpg`} alt="Aile huzuru" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Şükür Kavramı"
      eyebrow="Temel Kavram 5 • Şükür"
      title="Şükür"
      rightTag="Nimetlerin değerini bilmek"
      caption={summaryShow ? 'Şükür = Sahip olduğumuz nimetlerin değerini bilmek' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {items.map((it) => (
          <div
            key={it.title}
            className="rounded-2xl bg-white border-2 border-teal-600/80 shadow-sm p-4 flex flex-col gap-3 min-h-0 overflow-hidden transition-all duration-300"
            style={{
              opacity: it.show ? 1 : 0,
              transform: `translateY(${it.show ? 0 : 14}px)`,
            }}
          >
            <div className="h-[240px] shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <img src={`${ASSET_BASE}/${it.img}`} alt={it.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center text-center px-2">
              <div className="text-[24px] font-black text-slate-900">{it.title}</div>
              <div className="text-[18px] font-semibold text-slate-700 mt-1">{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </VideoStageFrame>
  );
}
