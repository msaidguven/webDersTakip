'use client';

import React from 'react';
import { ArrowRight, Flame, Globe, Sun, Thermometer } from 'lucide-react';
import { clamp01, easeOutCubic, hasReachedCue, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, r2, ThinkTimerPill } from './shared';

/* SAHNE 14 – Sıcaklık Diğer Değişkenleri Nasıl Etkiler? */
export function Scene14TemperatureChain(props: PreviewSceneProps) {
  const pressCue = hasReachedCue(props, 'hava basıncı da', 0.25);
  const windCue = hasReachedCue(props, 'Basınç farkları rüzgârları', 0.5);
  const humCue = hasReachedCue(props, 'sıcaklığı ve nemi', 0.75);

  const nodes = [
    { title: '1. Sıcaklık', desc: 'Yüzey ısınır, hava yükselir', show: true, cls: 'bg-amber-50 border-amber-300 text-amber-950' },
    { title: '2. Basınç', desc: 'Isınan ve soğuyan havada basınç değişir', show: pressCue, cls: 'bg-sky-50 border-sky-300 text-sky-950' },
    { title: '3. Rüzgâr', desc: 'Basınç farkı yatay hava akımı başlatır', show: windCue, cls: 'bg-teal-50 border-teal-300 text-teal-950' },
    { title: '4. Nem & Yağış', desc: 'Rüzgâr nemi taşıyarak yağışı etkiler', show: humCue, cls: 'bg-indigo-50 border-indigo-300 text-indigo-950' },
  ];

  return (
    <IklimFrame
      eyebrow="Bölüm C · Sıcaklık Değişkeni"
      title="Sıcaklık Diğer Değişkenleri Nasıl Etkiler?"
      rightTag="Neden–Sonuç Zinciri"
      caption="Sıcaklık değişimi basınç, rüzgâr ve nemi zincirleme olarak etkiler."
      thumbnail={props.thumbnail}
      ariaLabel="Sıcaklık Diğer Değişkenleri Nasıl Etkiler"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 min-h-0 items-center">
        {nodes.map((n, idx) => (
          <CueReveal key={n.title} visible={n.show} className="min-h-0">
            <div className={`rounded-2xl border-2 p-5 h-[280px] flex flex-col justify-between shadow-sm ${n.cls}`}>
              <div className="flex items-center justify-between">
                <span className="text-[20px] font-black">{n.title}</span>
                {idx < 3 && <ArrowRight className="w-5 h-5 opacity-70" />}
              </div>
              <p className="text-[16px] font-bold leading-snug">{n.desc}</p>
              <div className="h-2 rounded-full bg-white/70 overflow-hidden">
                <div
                  className="h-full bg-current transition-all duration-500"
                  style={{ width: n.show ? '100%' : '0%' }}
                />
              </div>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 15 – Termometre ve Sıcaklık Birimi */
export function Scene15Thermometer(props: PreviewSceneProps) {
  const unitCue = hasReachedCue(props, 'Celsius', 0.4);
  const fillH = r2(60 + clamp01(props.progress * 1.2) * 110);

  return (
    <IklimFrame
      eyebrow="Sıcaklık Ölçümü"
      title="Termometre ve Sıcaklık Birimi"
      rightTag="Santigrat (°C)"
      caption="Hava sıcaklığı termometre ile ölçülür ve °C birimiyle gösterilir."
      thumbnail={props.thumbnail}
      ariaLabel="Termometre ve Sıcaklık Birimi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('thermometer.jpg')}
            alt="Meteoroloji istasyonu termometresi"
            label="Meteoroloji Ölçüm İstasyonu"
            sublabel="Gölgede yerden 1,5–2 m yükseklikte ölçüm yapılır"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex items-center gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex items-center gap-5 w-full">
            <svg viewBox="0 0 90 230" className="w-[84px] h-[220px] shrink-0">
              <rect x="34" y="16" width="22" height="164" rx="11" fill="#F1F5F9" stroke="#64748B" strokeWidth="2.5" />
              <circle cx="45" cy="192" r="22" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
              <rect x="39" y={r2(180 - fillH)} width="12" height={fillH} rx="6" fill="#EF4444" />
            </svg>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-rose-700 font-black text-[28px]">
                <Thermometer className="w-7 h-7" />
                <span>{Math.round(12 + clamp01(props.progress) * 14)} °C</span>
              </div>
              <CueReveal visible={unitCue}>
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[16px] font-bold text-amber-950">
                  Celsius (Santigrat) birimi °C simgesiyle ifade edilir.
                </div>
              </CueReveal>
            </div>
          </div>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 16 – Enlem ve Güneş Işınlarının Geliş Açısı */
export function Scene16LatitudeSolarAngle(props: PreviewSceneProps) {
  const poleCue = hasReachedCue(props, 'kutuplara doğru daha eğik', 0.45);
  const rayP = easeOutCubic(segment(props.progress, 0.05, 0.65));

  return (
    <IklimFrame
      eyebrow="Sıcaklığı Etkileyen Faktörler"
      title="Enlem ve Güneş Işınlarının Geliş Açısı"
      rightTag="Küresel Şekil"
      caption="Ekvator’dan kutuplara gidildikçe güneş ışınlarının geliş açısı küçülür."
      thumbnail={props.thumbnail}
      ariaLabel="Enlem ve Güneş Işınları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 560 320" className="w-full h-[310px]">
            <rect x="0" y="0" width="560" height="320" rx="14" fill="#F8FAFC" />
            <circle cx="400" cy="160" r="115" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            <line x1="285" y1="160" x2="515" y2="160" stroke="#0369A1" strokeWidth="2" strokeDasharray="6 4" />
            <text x="455" y="152" fontSize="13" fontWeight="800" fill="#0369A1">EKVATOR</text>
            <text x="400" y="34" fontSize="13" fontWeight="800" fill="#0369A1" textAnchor="middle">KUZEY KUTBU</text>

            {/* Solar rays */}
            <line x1="30" y1="160" x2={r2(30 + 255 * rayP)} y2="160" stroke="#F59E0B" strokeWidth="6" />
            <line x1="30" y1="78" x2={r2(30 + 288 * rayP)} y2="78" stroke="#F59E0B" strokeWidth="6" opacity={poleCue ? 1 : 0.35} />
            <text x="145" y="148" fontSize="14" fontWeight="800" fill="#B45309" textAnchor="middle">Dik açı · Dar alan · Sıcak</text>
            <text x="145" y="66" fontSize="14" fontWeight="800" fill="#B45309" textAnchor="middle" opacity={poleCue ? 1 : 0.35}>
              Eğik açı · Geniş alan · Soğuk
            </text>
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[17px] font-bold text-amber-950">
            Ekvator çevresine dik gelen ışınlar enerjiyi küçük bir yüzeye toplar.
          </div>
          <CueReveal visible={poleCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Kutuplara doğru eğikleşen ışınlar geniş yüzeye yayılır; sıcaklık azalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 17 – Günlük Hareket ve Sıcaklık Farkı */
export function Scene17DailyRotation(props: PreviewSceneProps) {
  const diffCue = hasReachedCue(props, 'günlük sıcaklık farkları', 0.65);
  const drawP = clamp01(props.progress * 1.15);
  const pathLen = 460;

  return (
    <IklimFrame
      eyebrow="Astronomik Faktör"
      title="Günlük Hareket ve Sıcaklık Farkı"
      rightTag="Gece & Gündüz"
      caption="Gün içinde güneş açısı ve ısınma süresi değiştiği için günlük sıcaklık farkı oluşur."
      thumbnail={props.thumbnail}
      ariaLabel="Günlük Hareket ve Sıcaklık Farkı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <div className="text-[16px] font-extrabold text-slate-800 mb-2">Günlük Sıcaklık Eğrisi</div>
          <svg viewBox="0 0 520 260" className="w-full h-[250px]">
            <line x1="40" y1="220" x2="490" y2="220" stroke="#64748B" strokeWidth="2" />
            <line x1="40" y1="30" x2="40" y2="220" stroke="#64748B" strokeWidth="2" />
            <path
              d="M 55 185 Q 160 190 270 60 Q 380 120 475 190"
              fill="none"
              stroke="#EA580C"
              strokeWidth="5"
              strokeDasharray={pathLen}
              strokeDashoffset={r2(pathLen * (1 - drawP))}
            />
            <text x="70" y="242" fontSize="13" fontWeight="700" fill="#475569">06:00 (Sabah)</text>
            <text x="245" y="242" fontSize="13" fontWeight="800" fill="#C2410C">14:00 (En Sıcak)</text>
            <text x="425" y="242" fontSize="13" fontWeight="700" fill="#475569">24:00 (Gece)</text>
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[16px] font-bold text-slate-800">
            Dünya’nın kendi ekseni etrafında 24 saatte dönmesi gece ve gündüzü oluşturur.
          </div>
          <CueReveal visible={diffCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[16px] font-bold text-amber-950">
              Gündüz enerji birikir, gece ısı kaybı olur; günlük sıcaklık farkı doğar.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 18 – Eksen Eğikliği ve Mevsimler */
export function Scene18AxialTilt(props: PreviewSceneProps) {
  const seasonCue = hasReachedCue(props, 'mevsimlik sıcaklık farklarını', 0.62);
  const angle = r2(props.progress * Math.PI * 2);
  const cosA = r2(Math.cos(angle));
  const sinA = r2(Math.sin(angle));
  const ex = r2(260 + cosA * 165);
  const ey = r2(155 + sinA * 95);

  return (
    <IklimFrame
      eyebrow="Astronomik Faktör"
      title="Eksen Eğikliği ve Mevsimler"
      rightTag="23°27′ Eğiklik"
      caption="Eksen eğikliği ve yıllık hareket mevsimlik sıcaklık farklarını meydana getirir."
      thumbnail={props.thumbnail}
      ariaLabel="Eksen Eğikliği ve Mevsimler"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 520 310" className="w-full h-[300px]">
            <ellipse cx="260" cy="155" rx="165" ry="95" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="8 6" />
            <circle cx="260" cy="155" r="28" fill="#F59E0B" />
            <text x="260" y="160" fontSize="13" fontWeight="900" fill="#FFFFFF" textAnchor="middle">GÜNEŞ</text>
            <g transform={`translate(${ex}, ${ey})`}>
              <circle cx="0" cy="0" r="18" fill="#0284C7" />
              <line x1="-10" y1="24" x2="10" y2="-24" stroke="#0F172A" strokeWidth="2.5" />
            </g>
            <text x="260" y="34" fontSize="14" fontWeight="800" fill="#334155" textAnchor="middle">21 Mart · İlkbahar</text>
            <text x="462" y="160" fontSize="14" fontWeight="800" fill="#B45309" textAnchor="middle">21 Haz</text>
            <text x="260" y="286" fontSize="14" fontWeight="800" fill="#334155" textAnchor="middle">23 Eylül · Sonbahar</text>
            <text x="56" y="160" fontSize="14" fontWeight="800" fill="#0369A1" textAnchor="middle">21 Ara</text>
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950 flex items-center gap-3">
            <Globe className="w-6 h-6 text-sky-700 shrink-0" />
            <span>23°27′ eksen eğikliği yıl içinde güneş ışınlarının geliş açısını değiştirir.</span>
          </div>
          <CueReveal visible={seasonCue}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-800">
              Böylece yarım kürelerde dört mevsim ve mevsimlik sıcaklık farkları oluşur.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 19 – Önemli Tarihler ve Dik Işınlar */
export function Scene19SolarDates(props: PreviewSceneProps) {
  const c2 = hasReachedCue(props, 'Yirmi bir Aralık', 0.35);
  const c3 = hasReachedCue(props, 'Yirmi bir Mart', 0.65);

  const items = [
    { date: '21 Haziran', target: 'Yengeç Dönencesi (23°27′ K)', note: 'Kuzey’de yaz başlangıcı', show: true, cls: 'bg-amber-50 border-amber-300 text-amber-950' },
    { date: '21 Aralık', target: 'Oğlak Dönencesi (23°27′ G)', note: 'Güney’de yaz, Kuzey’de kış', show: c2, cls: 'bg-sky-50 border-sky-300 text-sky-950' },
    { date: '21 Mart & 23 Eylül', target: 'Ekvator (0°)', note: 'Ekinoks · Gece-gündüz eşit', show: c3, cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
  ];

  return (
    <IklimFrame
      eyebrow="Solstis ve Ekinoks"
      title="Önemli Tarihler ve Dik Işınlar"
      rightTag="Dik Geldiği Enlemler"
      caption="Güneş ışınları yıl boyunca dönenceler arasında dik açı ile yer değiştirir."
      thumbnail={props.thumbnail}
      ariaLabel="Önemli Tarihler ve Dik Işınlar"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 items-center">
        {items.map((it) => (
          <CueReveal key={it.date} visible={it.show} className="min-h-0">
            <div className={`rounded-2xl border-2 p-6 h-[290px] flex flex-col justify-between shadow-sm ${it.cls}`}>
              <div className="flex items-center gap-2 text-[22px] font-black">
                <Sun className="w-6 h-6 shrink-0" />
                <span>{it.date}</span>
              </div>
              <div className="text-[20px] font-extrabold">{it.target}</div>
              <div className="rounded-xl bg-white/80 px-4 py-2.5 text-[15px] font-bold">{it.note}</div>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 20 – Bakı Etkisi */
export function Scene20AspectSlope(props: PreviewSceneProps) {
  const southCue = hasReachedCue(props, 'güney yamaçları', 0.45);

  return (
    <IklimFrame
      eyebrow="Coğrafi Faktör"
      title="Bakı Etkisi"
      rightTag="Yamaç Yönü"
      caption="Kuzey Yarım Küre’deki Türkiye’de güney yamaçlar güneşe dönük olduğu için daha sıcaktır."
      thumbnail={props.thumbnail}
      ariaLabel="Bakı Etkisi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('mountain-slope.jpg')}
            alt="Dağ yamacı güneş ve gölge farkı"
            label="Güneşe Dönük Yamaç (Bakı)"
            sublabel="Aynı dağın iki yamacında farklı ısınma"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <svg viewBox="0 0 460 180" className="w-full h-[170px]">
              <polygon points="80,160 230,45 380,160" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
              <line x1="230" y1="45" x2="380" y2="160" stroke="#EA580C" strokeWidth="6" opacity={southCue ? 1 : 0.35} />
              <line x1="420" y1="22" x2="320" y2="108" stroke="#F59E0B" strokeWidth="4" strokeDasharray="8 5" />
              <text x="135" y="136" fontSize="14" fontWeight="800" fill="#0369A1" textAnchor="middle">Kuzey Yamaç (Serin)</text>
              <text x="330" y="136" fontSize="14" fontWeight="800" fill="#C2410C" textAnchor="middle">Güney Yamaç (Sıcak)</text>
            </svg>
          </div>
          <CueReveal visible={southCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[16px] font-bold text-amber-950">
              Türkiye’de güney yamaçlarda tarım ve yerleşme sınırı daha yükseğe çıkar.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 21 – Yükselti ve Sıcaklık */
export function Scene21AltitudeTemp(props: PreviewSceneProps) {
  const peakCue = hasReachedCue(props, 'zirveleri', 0.6);
  const alt = Math.round(clamp01(props.progress) * 2000);
  const temp = (20 - alt / 200).toFixed(1);

  return (
    <IklimFrame
      eyebrow="Coğrafi Faktör"
      title="Yükselti ve Sıcaklık"
      rightTag="200 m → -1 °C"
      caption="Troposferde her 200 metre yükselindiğinde sıcaklık yaklaşık 1 °C azalır."
      thumbnail={props.thumbnail}
      ariaLabel="Yükselti ve Sıcaklık"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('snow-mountain.jpg')}
            alt="Karla kaplı dağ zirvesi"
            label="Yüksek Zirvelerde Düşük Sıcaklık"
            sublabel="Eteklerden zirveye çıkıldıkça hava soğur"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-600">Yükseklik</span>
              <span className="text-[28px] font-black text-sky-900">{alt} m</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-600">Sıcaklık</span>
              <span className="text-[28px] font-black text-amber-700">{temp} °C</span>
            </div>
          </div>
          <CueReveal visible={peakCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-[16px] font-bold text-sky-950">
              Kural: Her 200 metrede yaklaşık 1 °C sıcaklık düşüşü gerçekleşir.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 22 – Kara ve Denizlerin Isınma Farkı */
export function Scene22LandSeaThermal(props: PreviewSceneProps) {
  const landCue = hasReachedCue(props, 'Karalar ise', 0.5);

  return (
    <IklimFrame
      eyebrow="Coğrafi Faktör"
      title="Kara ve Denizlerin Isınma Farkı"
      rightTag="Özgül Isı Farkı"
      caption="Denizler geç ısınıp geç soğuduğu için kıyılarda sıcaklık farkı azdır."
      thumbnail={props.thumbnail}
      ariaLabel="Kara ve Denizlerin Isınma Farkı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('coastal-city.jpg')}
            alt="Deniz kıyısı"
            label="Denizel Alan · Ilıman ve Dengeli"
            sublabel="Geç ısınır, geç soğur → Sıcaklık farkı az"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0">
          <div style={{ opacity: landCue ? 1 : 0.3, transition: 'opacity 380ms ease-out' }}>
            <PhotoCard
              src={asset('inland-steppe.jpg')}
              alt="Karasal iç kesim"
              label="Karasal Alan · Sert Değişim"
              sublabel="Hızlı ısınır, hızlı soğur → Sıcaklık farkı fazla"
              heightClass="h-[310px]"
              accent="border-amber-300"
            />
          </div>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 23 – Kentsel Isı Adası */
export function Scene23UrbanHeatIsland(props: PreviewSceneProps) {
  const uhiCue = hasReachedCue(props, 'kentsel ısı adası', 0.65);

  return (
    <IklimFrame
      eyebrow="Beşerî Etki"
      title="Kentsel Isı Adası"
      rightTag="Beton & Asfalt"
      caption="Yoğun yapılaşmış şehir merkezleri çevresindeki kırsal alanlardan daha sıcaktır."
      thumbnail={props.thumbnail}
      ariaLabel="Kentsel Isı Adası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('urban-heat-island.jpg')}
            alt="Büyük şehir yapısı"
            label="Şehir Merkezi · Yüksek Isı Birikimi"
            sublabel="Beton ve asfalt yüzeyler gün boyu ısı depolar"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-rose-700 font-black text-[18px] mb-2">
              <Flame className="w-5 h-5" />
              <span>Şehir vs Kırsal Sıcaklık Profili</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <div className="text-[13px] font-bold text-emerald-800">Kırsal Alan</div>
                <div className="text-[24px] font-black text-emerald-950">26 °C</div>
              </div>
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
                <div className="text-[13px] font-bold text-rose-800">Şehir Merkezi</div>
                <div className="text-[24px] font-black text-rose-950">31 °C</div>
              </div>
            </div>
          </div>
          <CueReveal visible={uhiCue}>
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[16px] font-bold text-rose-950">
              Yeşil alanların artırılması kentsel ısı adası etkisini azaltır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 24 – İndirgenmiş Sıcaklık */
export function Scene24ReducedTemp(props: PreviewSceneProps) {
  const mapCue = hasReachedCue(props, 'İndirgenmiş sıcaklık haritalarında', 0.48);

  return (
    <IklimFrame
      eyebrow="Sıcaklık Hesaplama"
      title="İndirgenmiş Sıcaklık"
      rightTag="0 Metre Referansı"
      caption="İndirgenmiş sıcaklıkta yükselti etkisi kaldırılarak her yer deniz seviyesine getirilir."
      thumbnail={props.thumbnail}
      ariaLabel="İndirgenmiş Sıcaklık"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[18px] font-black text-slate-900">İstasyon A (1200 m Rakım)</div>
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-[17px] font-bold text-sky-950">
            Gerçek Sıcaklık: 14 °C
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-[17px] font-bold text-amber-950">
            + (1200 / 200) = +6 °C → İndirgenmiş: 20 °C
          </div>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-3">
            <div className="text-[18px] font-black text-slate-900">İstasyon B (0 m Deniz Seviyesi)</div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[17px] font-bold text-emerald-950">
              Gerçek = İndirgenmiş: 20 °C
            </div>
          </div>
          <CueReveal visible={mapCue}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-[16px] font-bold text-teal-950">
              Böylece farklı yükseklikteki şehirler enlem ve denizellik açısından kıyaslanır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 25 – Düşün ve Yorumla: Denizel ve Karasal İklim */
export function Scene25MaritimeQuestion(props: PreviewSceneProps) {
  const answered = hasReachedCue(props, 'Çünkü denizler geç', 0.48);

  return (
    <IklimFrame
      eyebrow="Düşün ve Yorumla"
      title="Denizel ve Karasal İklim Farkı"
      rightTag="Soru"
      thumbnail={props.thumbnail}
      ariaLabel="Denizel ve Karasal İklim Sorusu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-sky-200 p-6 shadow-sm">
            <p className="text-[22px] font-extrabold text-slate-900 leading-snug">
              Aynı enlemde bulunan deniz kıyısındaki bir şehir ile iç kesimdeki bir şehrin sıcaklık değişimleri neden farklıdır?
            </p>
          </div>
          <div className="min-h-[48px]">
            <ThinkTimerPill
              props={props}
              answerPhrase="Çünkü denizler geç"
              fallbackAnswerProgress={0.48}
            />
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={answered}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[19px] font-black text-emerald-950">Yanıt: Özgül Isı Farkı</div>
              <p className="text-[16px] font-bold text-emerald-900 leading-snug">
                Denizler geç ısınıp geç soğuduğu için kıyı şehirlerinde sıcaklık farkı azdır.
              </p>
              <p className="text-[16px] font-bold text-amber-900 leading-snug">
                Karasal iç kesimler ise hızlı ısınıp soğuduğundan günlük ve yıllık sıcaklık farkı büyüktür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}
