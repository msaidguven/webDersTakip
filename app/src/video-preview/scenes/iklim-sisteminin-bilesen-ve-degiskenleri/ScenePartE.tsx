'use client';

import React from 'react';
import { Wind } from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap } from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, r2, ThinkTimerPill } from './shared';

/* SAHNE 38 – Rüzgâr Nasıl Oluşur? */
export function Scene38WindFormation(props: PreviewSceneProps) {
  const diffCue = hasReachedCue(props, 'basınç farklarını', 0.5);
  const flowX = r2(105 + ((props.progress * 240) % 210));

  return (
    <IklimFrame
      eyebrow="Bölüm E · Rüzgârlar"
      title="Rüzgâr Nasıl Oluşur?"
      rightTag="YB → AB"
      caption="Rüzgâr, yüksek basınçtan alçak basınca doğru yatay hava hareketidir."
      thumbnail={props.thumbnail}
      ariaLabel="Rüzgâr Nasıl Oluşur"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 540 280" className="w-full h-[270px]">
            <rect x="20" y="60" width="120" height="160" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
            <text x="80" y="146" fontSize="22" fontWeight="900" fill="#0369A1" textAnchor="middle">YB</text>
            <rect x="400" y="60" width="120" height="160" rx="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
            <text x="460" y="146" fontSize="22" fontWeight="900" fill="#991B1B" textAnchor="middle">AB</text>
            <line x1="150" y1="140" x2="385" y2="140" stroke="#0D9488" strokeWidth="5" strokeDasharray="12 8" />
            <circle cx={flowX} cy="140" r="10" fill="#0F766E" />
          </svg>
        </div>
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-teal-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Hava kütlesi her zaman Yüksek Basınçtan Alçak Basınca doğru hareket eder.
          </div>
          <CueReveal visible={diffCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 text-[17px] font-bold text-teal-950">
              Rüzgârlar atmosferdeki basınç dengesizliğini gidermeye çalışır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 39 – Rüzgâr Hızı ve Anemometre */
export function Scene39Anemometer(props: PreviewSceneProps) {
  const unitCue = hasReachedCue(props, 'metre bölü saniye', 0.52);
  const speed = Math.round(8 + clamp01(props.progress) * 18);

  return (
    <IklimFrame
      eyebrow="Rüzgâr Ölçümü"
      title="Rüzgâr Hızı ve Anemometre"
      rightTag="m/sn · km/sa"
      caption="Rüzgârın hızı anemometre ile ölçülür."
      thumbnail={props.thumbnail}
      ariaLabel="Rüzgâr Hızı ve Anemometre"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('anemometer.jpg')}
            alt="Anemometre"
            label="Anemometre (Yelölçer)"
            sublabel="Kepçelerin dönüş hızından rüzgâr hızı hesaplanır"
            fit="contain"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3 text-[20px] font-black text-sky-900">
              <Wind className="w-7 h-7" />
              <span>Rüzgâr Hızı</span>
            </div>
            <span className="text-[30px] font-black text-sky-700">{speed} m/sn</span>
          </div>
          <CueReveal visible={unitCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Ölçüm birimleri: m/sn veya km/sa.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 40 – Basınç Farkı ve Rüzgâr Hızı */
export function Scene40PressureGradient(props: PreviewSceneProps) {
  const frictionCue = hasReachedCue(props, 'mesafe ve yüzey sürtünmesi', 0.48);

  return (
    <IklimFrame
      eyebrow="Rüzgâr Hızını Etkileyen Faktörler"
      title="Basınç Farkı ve Rüzgâr Hızı"
      rightTag="Fark · Mesafe · Sürtünme"
      caption="Basınç farkı büyüdükçe rüzgâr hızlanır; mesafe ve sürtünme hızı azaltır."
      thumbnail={props.thumbnail}
      ariaLabel="Basınç Farkı ve Rüzgâr Hızı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[20px] font-black text-emerald-950">Hızlandıran Etken</div>
          <p className="text-[17px] font-bold text-emerald-900">
            • Basınç farkı büyükse (izobarlar sıkıysa) rüzgâr çok hızlı eser.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={frictionCue}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[20px] font-black text-amber-950">Yavaşlatan Etkenler</div>
              <p className="text-[17px] font-bold text-amber-900">
                • Merkezler arası mesafenin artması ve yer şekillerinin sürtünmesi hızı düşürür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 41 – Sürekli Rüzgârlar */
export function Scene41PlanetaryWinds(props: PreviewSceneProps) {
  const alizeCue = hasReachedCue(props, 'Alize rüzgârları', 0.25);
  const batiCue = hasReachedCue(props, 'Batı rüzgârları', 0.55);
  const kutupCue = hasReachedCue(props, 'Kutup rüzgârları', 0.78);

  const items = [
    { name: 'Alize Rüzgârları', route: '30° Dinamik YB → 0° Ekvator', show: alizeCue, cls: 'bg-amber-50 border-amber-300 text-amber-950' },
    { name: 'Batı Rüzgârları', route: '30° Dinamik YB → 60° Dinamik AB', show: batiCue, cls: 'bg-sky-50 border-sky-300 text-sky-950' },
    { name: 'Kutup Rüzgârları', route: '90° Termik YB → 60° Dinamik AB', show: kutupCue, cls: 'bg-indigo-50 border-indigo-300 text-indigo-950' },
  ];

  return (
    <IklimFrame
      eyebrow="Rüzgâr Çeşitleri"
      title="Sürekli Rüzgârlar"
      rightTag="Yıl Boyunca"
      caption="Alize, Batı ve Kutup rüzgârları genel atmosfer dolaşımına bağlı olarak yıl boyu eser."
      thumbnail={props.thumbnail}
      ariaLabel="Sürekli Rüzgârlar"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 items-center">
        {items.map((it) => (
          <CueReveal key={it.name} visible={it.show} className="min-h-0">
            <div className={`rounded-2xl border-2 p-6 h-[270px] flex flex-col justify-between shadow-sm ${it.cls}`}>
              <div className="text-[22px] font-black">{it.name}</div>
              <div className="rounded-xl bg-white/85 px-4 py-3 text-[16px] font-bold">{it.route}</div>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 42 – Muson Rüzgârları */
export function Scene42MonsoonWinds(props: PreviewSceneProps) {
  const summerCue = hasReachedCue(props, 'Yaz musonları', 0.35);
  const winterCue = hasReachedCue(props, 'Kış musonları', 0.65);

  return (
    <IklimFrame
      eyebrow="Mevsimlik Devirli Rüzgârlar"
      title="Muson Rüzgârları"
      rightTag="Yaz vs Kış"
      caption="Kara ve denizlerin mevsimlik ısınma farkı yazın bol yağışlı, kışın kuru musonlar oluşturur."
      thumbnail={props.thumbnail}
      ariaLabel="Muson Rüzgârları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('monsoon-rain.jpg')}
            alt="Muson yağmurları"
            label="Yaz Musonu · Denizden Karaya"
            sublabel="Hint Okyanusu’ndan gelen nemli hava yoğun yağış bırakır"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={summerCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Yaz Musonu: Denizler serin (YB), karalar sıcak (AB) → Denizden karaya nemli rüzgâr.
            </div>
          </CueReveal>
          <CueReveal visible={winterCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[17px] font-bold text-amber-950">
              Kış Musonu: Karalar soğuk (YB), denizler ılık (AB) → Karadan denize kuru rüzgâr.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 43 – Deniz ve Kara Meltemleri */
export function Scene43SeaLandBreeze(props: PreviewSceneProps) {
  const nightCue = hasReachedCue(props, 'Gece ise', 0.52);

  return (
    <IklimFrame
      eyebrow="Günlük Devirli Rüzgârlar"
      title="Deniz ve Kara Meltemleri"
      rightTag="Gündüz vs Gece"
      caption="Gündüz denizden karaya deniz meltemi, gece karadan denize kara meltemi eser."
      thumbnail={props.thumbnail}
      ariaLabel="Deniz ve Kara Meltemleri"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('coastal-breeze.jpg')}
            alt="Kıyı şeridi"
            label="Gündüz: Deniz Meltemi (Deniz → Kara)"
            sublabel="Kara hızlı ısınır (AB), serin denizden esinti gelir"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={nightCue}>
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-200 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-indigo-950">Gece: Kara Meltemi</div>
              <p className="text-[17px] font-bold text-indigo-900">
                Gece kara hızlı soğur (YB), deniz daha sıcak kalır (AB); hava karadan denize eser.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 44 – Dağ ve Vadi Meltemleri */
export function Scene44MountainValleyBreeze(props: PreviewSceneProps) {
  const nightCue = hasReachedCue(props, 'gece daha soğuk', 0.48);

  return (
    <IklimFrame
      eyebrow="Günlük Devirli Rüzgârlar"
      title="Dağ ve Vadi Meltemleri"
      rightTag="Yamaç Hareketi"
      caption="Gündüz vadiden yamaca, gece dağdan vadi tabanına doğru meltem eser."
      thumbnail={props.thumbnail}
      ariaLabel="Dağ ve Vadi Meltemleri"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-amber-50 border-2 border-amber-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-amber-950">Gündüz: Vadi Meltemi ↑</div>
          <p className="text-[17px] font-bold text-amber-900">
            Yüksek yamaçlar hızlı ısınır; hava vadiden dağ yamaçlarına doğru yükselir.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={nightCue}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-sky-950">Gece: Dağ Meltemi ↓</div>
              <p className="text-[17px] font-bold text-sky-900">
                Yamaçlar hızla soğur; ağırlaşan soğuk hava vadi tabanına doğru iner.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 45 – Fön Rüzgârı */
export function Scene45FoehnWind(props: PreviewSceneProps) {
  const heatCue = hasReachedCue(props, 'her yüz metrede', 0.45);

  return (
    <IklimFrame
      eyebrow="Yerel Rüzgâr"
      title="Fön Rüzgârı"
      rightTag="100 m ↓ → +1 °C"
      caption="Dağın diğer yamacından alçalan hava her 100 metrede yaklaşık 1 °C ısınır ve kurur."
      thumbnail={props.thumbnail}
      ariaLabel="Fön Rüzgârı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('foehn-mountain.jpg')}
            alt="Dağ yamacında fön bulutları"
            label="Fön Etkisi"
            sublabel="Dağı aşan hava diğer yamaçta hızla ısınarak iner"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Nemini rüzgâr alan yamaçta bırakan hava kütlesi zirveyi aşar.
          </div>
          <CueReveal visible={heatCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[17px] font-bold text-amber-950">
              Alçalırken her 100 m’de ~1 °C ısınır; ulaştığı vadiyi ısıtır ve kurutur.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 46 – Türkiye'de Yerel Rüzgârlar */
export function Scene46TurkeyLocalWinds(props: PreviewSceneProps) {
  const southCue = hasReachedCue(props, 'Güneyden esen', 0.28);
  const lodosCue = hasReachedCue(props, 'Lodos güneybatıdan', 0.52);
  const samyeliCue = hasReachedCue(props, 'Samyeli', 0.76);

  const zoom = 4.2;
  const cLon = 35.2;
  const cLat = 39.1;
  const winds = [
    { name: 'Karayel', lon: 27, lat: 42.2, dx: 26, dy: 24, cold: true, show: true },
    { name: 'Yıldız', lon: 35, lat: 42.5, dx: 0, dy: 28, cold: true, show: true },
    { name: 'Poyraz', lon: 42, lat: 42.0, dx: -26, dy: 24, cold: true, show: true },
    { name: 'Lodos', lon: 27.5, lat: 36.2, dx: 26, dy: -24, cold: false, show: southCue || lodosCue },
    { name: 'Kıble', lon: 35, lat: 35.8, dx: 0, dy: -28, cold: false, show: southCue },
    { name: 'Samyeli', lon: 42.5, lat: 36.2, dx: -26, dy: -24, cold: false, show: southCue || samyeliCue },
  ];

  return (
    <IklimFrame
      eyebrow="Türkiye’nin Yerel Rüzgârları"
      title="Kayıp Sakal Rüzgârları"
      rightTag="Yön ve Sıcaklık"
      caption="Kuzeyden esenler (Karayel, Yıldız, Poyraz) soğutur; güneyden esenler (Samyeli, Kıble, Lodos) ısıtır."
      thumbnail={props.thumbnail}
      ariaLabel="Türkiye Yerel Rüzgârlar Haritası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        <div className="col-span-8 relative min-h-0 overflow-hidden rounded-2xl border border-slate-300 shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {winds.map((w) => {
              if (!w.show) return null;
              const [px, py] = projectCenteredMap(w.lon, w.lat, cLon, cLat, zoom);
              const color = w.cold ? '#0284C7' : '#DC2626';
              return (
                <g key={w.name}>
                  <line x1={px} y1={py} x2={px + w.dx} y2={py + w.dy} stroke={color} strokeWidth="4.5" strokeLinecap="round" />
                  <circle cx={px + w.dx} cy={py + w.dy} r="5" fill={color} />
                  <rect x={r2(px - 36)} y={r2(py - 12)} width="72" height="22" rx="11" fill="#FFFFFF" stroke={color} strokeWidth="1.5" />
                  <text x={px} y={r2(py + 3)} fontSize="11" fontWeight="900" fill="#0F172A" textAnchor="middle">
                    {w.name}
                  </text>
                </g>
              );
            })}
          </CenteredAtlasMap>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
            <div className="text-[16px] font-black text-sky-900">Kuzey Sektörlü (Soğuk)</div>
            <div className="text-[15px] font-bold text-sky-950 mt-1">Karayel · Yıldız · Poyraz</div>
          </div>
          <CueReveal visible={southCue}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <div className="text-[16px] font-black text-rose-900">Güney Sektörlü (Sıcak)</div>
              <div className="text-[15px] font-bold text-rose-950 mt-1">Samyeli · Kıble · Lodos</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 47 – Dünya'nın Dönüşü ve Rüzgârların Sapması */
export function Scene47Coriolis(props: PreviewSceneProps) {
  const deflectCue = hasReachedCue(props, 'rüzgârlar sağa', 0.45);

  return (
    <IklimFrame
      eyebrow="Coriolis Etkisi"
      title="Dünya’nın Dönüşü ve Rüzgârların Sapması"
      rightTag="Sapma Yönü"
      caption="Dünya’nın eksen dönüşü rüzgârları Kuzey’de sağa, Güney’de sola saptırır."
      thumbnail={props.thumbnail}
      ariaLabel="Rüzgarların Sapması"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-sky-900">Kuzey Yarım Küre</div>
          <p className="text-[18px] font-bold text-slate-800">Rüzgârlar hareket yönünün SAĞINA sapar ↱</p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={deflectCue}>
            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-indigo-950">Güney Yarım Küre</div>
              <p className="text-[18px] font-bold text-indigo-900">Rüzgârlar hareket yönünün SOLUNA sapar ↰</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 48 – Yelpaze Deneyi */
export function Scene48FanExperiment(props: PreviewSceneProps) {
  const answered = hasReachedCue(props, 'Rüzgârın temel nedeni', 0.5);

  return (
    <IklimFrame
      eyebrow="Düşün ve Yorumla"
      title="Yelpaze Deneyi"
      rightTag="Soru"
      thumbnail={props.thumbnail}
      ariaLabel="Yelpaze Deneyi Sorusu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-200 p-6 shadow-sm">
            <p className="text-[22px] font-extrabold text-slate-900 leading-snug">
              Bir kâğıt yelpazeyi hızla salladığında hava hareketi oluşturursun. Atmosferdeki rüzgâr oluşumunu hangi temel kuvvetle ilişkilendirebiliriz?
            </p>
          </div>
          <div className="min-h-[48px]">
            <ThinkTimerPill
              props={props}
              answerPhrase="Rüzgârın temel nedeni"
              fallbackAnswerProgress={0.5}
            />
          </div>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={answered}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[20px] font-black text-emerald-950">Yanıt: Basınç Farkı</div>
              <p className="text-[17px] font-bold text-emerald-900">
                Yelpaze önündeki havayı sıkıştırıp yüksek basınç oluşturur; hava alçak basınca doğru akar.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}
