'use client';

import React from 'react';
import { Activity, ArrowDown, ArrowUp, HeartPulse } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, DDS_COLORS, DdsPhotoCard, DdsStage, r2 } from './shared';

/** SAHNE 15 — HİPOFİZ BEZİ: DENETLEYİCİ BEZ */
export function DdsScene15Pituitary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const growthCue = hasReachedCue(props, 'Büyüme hormonu', 0.28);
  const controlCue = hasReachedCue(props, 'diğer iç salgı bezlerinin', 0.52);
  const harmonyCue = hasReachedCue(props, 'uyumun sağlanmasında', 0.76);

  return (
    <DdsStage
      ariaLabel="Hipofiz bezi görevleri"
      title="Hipofiz = Denetleyici Bez"
      rightTag="İç Salgı Bezleri"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="pituitary-gland.jpg"
            alt="Hipofiz bezi anatomik konumu"
            label="Hipofiz Bezi"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-teal-500/50 p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">Konum</div>
            <div className="text-[22px] font-black text-slate-900 mt-1">
              Beynin alt kısmında yer alan denetleyici bezdir.
            </div>
          </div>

          <CueReveal visible={growthCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-[16px] font-extrabold text-amber-950">
              Büyüme hormonu salgılayarak büyümeyi düzenler.
            </div>
          </CueReveal>

          <CueReveal visible={controlCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-[16px] font-extrabold text-sky-950">
              Diğer iç salgı bezlerinin çalışmasını denetlemeye yardımcı olur.
            </div>
          </CueReveal>

          <CueReveal visible={harmonyCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[16px] font-extrabold text-emerald-950">
              Sinir sistemi ile hormon sistemi arasındaki uyumu sağlar.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 16 — TİROİT BEZİ */
export function DdsScene16Thyroid(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const thyroxineCue = hasReachedCue(props, 'Tiroksin', 0.28);
  const chemCue = hasReachedCue(props, 'kimyasal olayların', 0.52);
  const growthCue = hasReachedCue(props, 'büyüme ve gelişme', 0.76);

  return (
    <DdsStage
      ariaLabel="Tiroit bezi ve tiroksin hormonu"
      title="Tiroit → Tiroksin"
      rightTag="Boyun Bölgesi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="thyroid-gland.jpg"
            alt="Tiroit bezi anatomik görünümü"
            label="Tiroit Bezi"
            sublabel="Wikimedia Commons"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border border-teal-200 p-5 shadow-sm">
            <div className="text-[22px] font-black text-slate-900">Boyun Bölgemizde Bulunur</div>
            <div className="text-[15px] font-medium text-slate-600 mt-1">
              Vücudumuzdaki metabolik dengenin düzenlenmesinde kritik rol oynar.
            </div>
          </div>

          <CueReveal visible={thyroxineCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 flex items-center justify-between">
              <span className="text-[17px] font-black text-teal-950">Salgıladığı Hormon: Tiroksin</span>
              <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-[13px] font-bold">Hormon</span>
            </div>
          </CueReveal>

          <CueReveal visible={chemCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-[16px] font-extrabold text-sky-950">
              Vücudumuzdaki kimyasal olayların düzenlenmesine katkı sağlar.
            </div>
          </CueReveal>

          <CueReveal visible={growthCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[16px] font-extrabold text-emerald-950">
              Büyüme ve gelişme süreçlerinde aktif görev alır.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 17 — BÖBREK ÜSTÜ BEZİ VE ADRENALİN */
export function DdsScene17Adrenal(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const adrCue = hasReachedCue(props, 'adrenalin hormonu salgılar', 0.25);
  const heartCue = hasReachedCue(props, 'kalp atışını hızlandırır', 0.45);
  const breathCue = hasReachedCue(props, 'Solunumu hızlandırır', 0.62);
  const bpCue = hasReachedCue(props, 'kan basıncının artmasına', 0.78);
  const beatRate = heartCue ? 11 : 4;
  const heartScale = Number((1 + Math.sin(props.sceneTime * beatRate) * 0.12).toFixed(2));

  return (
    <DdsStage
      ariaLabel="Böbrek üstü bezi ve adrenalin"
      title="Böbrek Üstü Bezi → Adrenalin"
      rightTag="Heyecan ve Stres"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="adrenal-glands.jpg"
            alt="Böbrek üstü bezleri anatomisi"
            label="Böbrek Üstü Bezleri"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={adrCue}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase text-amber-900">Korku · Öfke · Heyecan</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                Adrenalin Hormonu Salgılanır
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={heartCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HeartPulse
                  className="w-7 h-7 text-rose-600"
                  style={{ transform: `scale(${r2(heartScale)})` }}
                />
                <span className="text-[17px] font-extrabold text-rose-950">Kalp Atışı Hızlanır</span>
              </div>
              <span className="text-[13px] font-bold text-rose-700">Hızlı Tepki</span>
            </div>
          </CueReveal>

          <CueReveal visible={breathCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3">
              <Activity className="w-6 h-6 text-sky-700" />
              <span className="text-[17px] font-extrabold text-sky-950">Solunum Hızlanır</span>
            </div>
          </CueReveal>

          <CueReveal visible={bpCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[16px] font-extrabold text-emerald-950">
              Kan basıncı artar ve vücut yoğun durumlara hazırlanır.
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 18 — PANKREAS: İNSÜLİN VE GLUKAGON */
export function DdsScene18Pancreas(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bothCue = hasReachedCue(props, 'İnsülin ve glukagon', 0.20);
  const highCue = hasReachedCue(props, 'Kan şekerimiz yükseldiğinde', 0.36);
  const insCue = hasReachedCue(props, 'insülin salgılanır', 0.48);
  const lowCue = hasReachedCue(props, 'Kan şekerimiz düştüğünde', 0.65);
  const glucCue = hasReachedCue(props, 'glukagon salgılanır', 0.78);

  const level = glucCue
    ? lerp(30, 52, easeOutCubic(cueProgress(props, 'glukagon salgılanır', 0.78, 0.95, 1.4)))
    : lowCue
      ? 30
      : insCue
        ? lerp(84, 52, easeOutCubic(cueProgress(props, 'insülin salgılanır', 0.48, 0.64, 1.4)))
        : highCue
          ? 84
          : 52;

  return (
    <DdsStage
      ariaLabel="Pankreas insülin ve glukagon"
      title="Pankreas: Kan Şekeri Dengesi"
      rightTag="Zıt Yönlü Hormonlar"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="pancreas.jpg"
            alt="Pankreas anatomisi"
            label="Pankreas (Mide Arkası)"
            sublabel="NIH Public Domain"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          {/* Canlı Kan Şekeri Göstergesi */}
          <div className="rounded-2xl bg-white/95 border border-slate-200 p-4 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[14px] font-black text-slate-800">Kan Şekeri Düzeyi</span>
              <span className="text-[14px] font-bold text-teal-700">
                {glucCue ? 'Dengeye Yükseliyor' : lowCue ? 'Düşük Seviye' : insCue ? 'Dengeye Düşüyor' : highCue ? 'Yüksek Seviye' : 'Normal Denge'}
              </span>
            </div>
            <div className="h-6 rounded-full bg-slate-100 border border-slate-200 overflow-hidden relative">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${r2(level)}%`,
                  backgroundColor: level > 68 ? '#E11D48' : level < 38 ? '#D97706' : '#059669',
                }}
              />
            </div>
          </div>

          <CueReveal visible={bothCue || insCue}>
            <div className="rounded-xl bg-sky-50 border-2 border-sky-300 p-4 flex items-center justify-between">
              <div>
                <div className="text-[18px] font-black text-sky-950">İnsülin</div>
                <div className="text-[14px] font-bold text-sky-800">
                  Kan şekeri yükseldiğinde salgılanır ve şekeri azaltır.
                </div>
              </div>
              <ArrowDown className="w-7 h-7 text-sky-700 shrink-0" />
            </div>
          </CueReveal>

          <CueReveal visible={lowCue || glucCue}>
            <div className="rounded-xl bg-amber-50 border-2 border-amber-300 p-4 flex items-center justify-between">
              <div>
                <div className="text-[18px] font-black text-amber-950">Glukagon</div>
                <div className="text-[14px] font-bold text-amber-800">
                  Kan şekeri düştüğünde salgılanır ve şekeri artırır.
                </div>
              </div>
              <ArrowUp className="w-7 h-7 text-amber-700 shrink-0" />
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 19 — EŞEYSEL BEZLER */
export function DdsScene19SexualGlands(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const testisCue = hasReachedCue(props, 'testisler testosteron', 0.28);
  const ovaryCue = hasReachedCue(props, 'yumurtalıklar östrojen', 0.56);
  const devCue = hasReachedCue(props, 'bedensel özelliklerin oluşmasını', 0.80);

  return (
    <DdsStage
      ariaLabel="Eşeysel bezler ve hormonları"
      title="Eşeysel Bezler: Testosteron ve Östrojen"
      rightTag="Ergenlik Gelişimi"
      caption={devCue ? 'Ergenlik döneminde cinsiyete özgü bedensel özelliklerin oluşumunda görev alır' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <CueReveal visible={testisCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-sky-400 p-5 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[13px] font-black">
                Erkeklerde
              </span>
              <div className="text-[24px] font-black text-slate-900 mt-2">Testisler → Testosteron</div>
            </div>
            <DdsPhotoCard
              fileName="endocrine-gland-locations.jpg"
              alt="Endokrin sistem konumları"
              label="Anatomik Konum"
              accentColor={DDS_COLORS.sky}
              imgHeightClass="h-[180px]"
              className="my-2"
            />
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3 text-[15px] font-bold text-sky-950">
              Erkeklere özgü bedensel özelliklerin gelişimini sağlar.
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={ovaryCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-rose-400 p-5 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-950 text-[13px] font-black">
                Dişilerde
              </span>
              <div className="text-[24px] font-black text-slate-900 mt-2">Yumurtalıklar → Östrojen</div>
            </div>
            <DdsPhotoCard
              fileName="ovaries.jpg"
              alt="Yumurtalıkların anatomik konumu"
              label="Anatomik Konum"
              accentColor={DDS_COLORS.rose}
              imgHeightClass="h-[180px]"
              className="my-2"
            />
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-[15px] font-bold text-rose-950">
              Dişilere özgü bedensel özelliklerin gelişimini sağlar.
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 20 — İÇ SALGI BEZLERİNİ BİRLİKTE TANIYALIM */
export function DdsScene20EndocrineOverview(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pitCue = hasReachedCue(props, 'Hipofiz bezi', 0.16);
  const thyCue = hasReachedCue(props, 'tiroit bezi tiroksin', 0.30);
  const adrCue = hasReachedCue(props, 'böbrek üstü bezleri adrenalin', 0.45);
  const panCue = hasReachedCue(props, 'pankreas, insülin ve glukagon', 0.60);
  const sexCue = hasReachedCue(props, 'Eşeysel bezler', 0.74);

  const items = [
    { name: 'Hipofiz Bezi', desc: 'Büyüme ve diğer bezleri denetler', active: pitCue, color: 'bg-teal-50 border-teal-300 text-teal-950' },
    { name: 'Tiroit Bezi', desc: 'Tiroksin (kimyasal olaylar ve gelişim)', active: thyCue, color: 'bg-sky-50 border-sky-300 text-sky-950' },
    { name: 'Böbrek Üstü Bezleri', desc: 'Adrenalin (heyecan ve stres)', active: adrCue, color: 'bg-amber-50 border-amber-300 text-amber-950' },
    { name: 'Pankreas', desc: 'İnsülin ve glukagon (kan şekeri)', active: panCue, color: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
    { name: 'Eşeysel Bezler', desc: 'Testosteron ve östrojen (ergenlik)', active: sexCue, color: 'bg-rose-50 border-rose-300 text-rose-950' },
  ];

  return (
    <DdsStage
      ariaLabel="İç salgı bezleri bütünsel görünüm"
      title="İç Salgı Bezleri ve Görevleri"
      rightTag="Bütünsel Bakış"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 flex flex-col min-h-0">
          <DdsPhotoCard
            fileName="endocrine-gland-locations.jpg"
            alt="İç salgı bezlerinin vücuttaki konumları"
            label="Endokrin Sistem Konumları"
            sublabel="OpenStax Anatomy"
            imgHeightClass="h-[340px]"
            className="flex-1"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-2.5 min-h-0">
          {items.map((item) => (
            <CueReveal key={item.name} visible={item.active}>
              <div className={`rounded-xl border px-4 py-2.5 flex items-center justify-between ${item.color}`}>
                <span className="text-[16px] font-black">{item.name}</span>
                <span className="text-[14px] font-bold">{item.desc}</span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 21 — SİNİR SİSTEMİ VE HORMON SİSTEMİ */
export function DdsScene21Coordination(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fastCue = hasReachedCue(props, 'hızlı iletişim', 0.25);
  const bloodCue = hasReachedCue(props, 'kan yoluyla taşınır', 0.45);
  const slowCue = hasReachedCue(props, 'uzun süreli düzenlemelerde', 0.65);
  const harmonyCue = hasReachedCue(props, 'uyumlu çalışması', 0.84);

  return (
    <DdsStage
      ariaLabel="Sinir ve hormon sisteminin uyumlu çalışması"
      title="Hızlı İletişim + Uzun Süreli Düzenleme"
      rightTag="İki Sistemin Uyumu"
      caption={harmonyCue ? 'İki sistem vücudun düzenli çalışması için birlikte görev yapar' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="rounded-2xl bg-white/95 border-2 border-amber-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
          <div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[13px] font-black">
              Sinir Sistemi
            </span>
            <div className="text-[26px] font-black text-slate-900 mt-3">Hızlı İletişim ve Tepki</div>
            <p className="text-[16px] font-medium text-slate-700 mt-2">
              Nöronlar üzerinden elektriksel sinyallerle saniyeler içinde etki gösterir.
            </p>
          </div>
          <CueReveal visible={fastCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-[15px] font-extrabold text-amber-950">
              Örnek: Refleksler ve istemli hareketler
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={bloodCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-400 p-6 flex flex-col justify-between min-h-0 overflow-hidden shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">
                Hormon Sistemi
              </span>
              <div className="text-[26px] font-black text-slate-900 mt-3">Kan Yoluyla Taşınma</div>
              <p className="text-[16px] font-medium text-slate-700 mt-2">
                {slowCue ? 'Daha yavaş ve uzun süreli düzenlemelerde görev alır.' : 'Doğrudan kana verilerek hedef organlara taşınır.'}
              </p>
            </div>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 text-[15px] font-extrabold text-teal-950">
              Örnek: Büyüme ve kan şekeri dengesi
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}
