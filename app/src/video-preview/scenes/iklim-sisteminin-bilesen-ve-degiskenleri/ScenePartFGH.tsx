'use client';

import React from 'react';
import { CloudRain, Droplets, Layers } from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap } from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, QuizSceneView, r2, ThinkTimerPill } from './shared';

/* SAHNE 49 – Nem ve Su Döngüsü */
export function Scene49HumidityWaterCycle(props: PreviewSceneProps) {
  const transpCue = hasReachedCue(props, 'bitkilerden ise terleme', 0.45);
  const dy = r2((props.progress * 90) % 36);

  return (
    <IklimFrame
      eyebrow="Bölüm F · Nemlilik ve Yağış"
      title="Nem ve Su Döngüsü"
      rightTag="Su Buharı"
      caption="Denizlerden buharlaşma ve bitkilerden terleme yoluyla atmosfere nem karışır."
      thumbnail={props.thumbnail}
      ariaLabel="Nem ve Su Döngüsü"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 540 280" className="w-full h-[270px]">
            <rect x="0" y="210" width="270" height="70" fill="#0284C7" rx="8" />
            <rect x="270" y="210" width="270" height="70" fill="#86EFAC" rx="8" />
            <text x="135" y="250" fontSize="15" fontWeight="800" fill="#FFFFFF" textAnchor="middle">DENİZ (Buharlaşma)</text>
            <text x="405" y="250" fontSize="15" fontWeight="800" fill="#065F46" textAnchor="middle">BİTKİLER (Terleme)</text>
            {[90, 170, 360, 440].map((x) => (
              <g key={x} transform={`translate(${x}, ${r2(180 - dy)})`}>
                <line x1="0" y1="0" x2="0" y2="-65" stroke="#0EA5E9" strokeWidth="4" strokeDasharray="8 5" />
                <polygon points="-6,-60 6,-60 0,-75" fill="#0EA5E9" />
              </g>
            ))}
          </svg>
        </div>
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Nem, atmosferde bulunan su buharı miktarıdır.
          </div>
          <CueReveal visible={transpCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-[17px] font-bold text-emerald-950">
              Buharlaşma ve terleme atmosferin nem kaynağını oluşturur.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 50 – Higrometre */
export function Scene50Hygrometer(props: PreviewSceneProps) {
  const ratioCue = hasReachedCue(props, 'Nem oranı', 0.45);
  const pct = Math.round(45 + clamp01(props.progress) * 23);

  return (
    <IklimFrame
      eyebrow="Nem Ölçümü"
      title="Higrometre"
      rightTag="Bağıl Nem (%)"
      caption="Havadaki nem miktarı higrometre ile yüzde (%) olarak ölçülür."
      thumbnail={props.thumbnail}
      ariaLabel="Higrometre"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('hygrometer.jpg')}
            alt="Analog higrometre"
            label="Higrometre (Nemölçer)"
            sublabel="Atmosferdeki su buharı oranını ölçer"
            fit="contain"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-teal-200 p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3 text-[20px] font-black text-teal-900">
              <Droplets className="w-7 h-7" />
              <span>Nem Oranı</span>
            </div>
            <span className="text-[32px] font-black text-teal-700">%{pct}</span>
          </div>
          <CueReveal visible={ratioCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 text-[17px] font-bold text-teal-950">
              Sıcaklık arttıkça havanın taşıyabileceği maksimum nem kapasitesi de artar.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 51 – Doyma Noktası */
export function Scene51SaturationPoint(props: PreviewSceneProps) {
  const condCue = hasReachedCue(props, 'yoğuşmaya başlayabilir', 0.5);

  return (
    <IklimFrame
      eyebrow="Yoğuşma Eşiği"
      title="Doyma Noktası"
      rightTag="Bağıl Nem = %100"
      caption="Hava doyma noktasına kadar soğuduğunda su buharı yoğuşmaya başlar."
      thumbnail={props.thumbnail}
      ariaLabel="Doyma Noktası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[20px] font-black text-sky-900">1. Hava Soğur</div>
          <p className="text-[17px] font-bold text-slate-700">
            Soğuyan havanın nem taşıma kapasitesi küçülür; bağıl nem %100’e ulaşır.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={condCue}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[20px] font-black text-sky-950">2. Doyma Noktası Aşılır</div>
              <p className="text-[17px] font-bold text-sky-900">
                Fazla su buharı gaz hâlden sıvı damlacıklara dönüşerek yoğuşur.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 52 – Yoğuşma ve Bulut Oluşumu */
export function Scene52CondensationClouds(props: PreviewSceneProps) {
  const fogCue = hasReachedCue(props, 'sisleri oluşturur', 0.45);

  return (
    <IklimFrame
      eyebrow="Yoğuşma Ürünleri"
      title="Yoğuşma ve Bulut Oluşumu"
      rightTag="Bulut · Sis · Buz"
      caption="Yoğuşan su damlacıkları gökyüzünde bulutları, yer yüzeyinde sisleri oluşturur."
      thumbnail={props.thumbnail}
      ariaLabel="Yoğuşma ve Bulut Oluşumu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('clouds-condensation.jpg')}
            alt="Kümülüs bulutları"
            label="Gökyüzünde Bulut"
            sublabel="Yükselen ve soğuyan havanın yoğuşması"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={fogCue}>
            <PhotoCard
              src={asset('fog-landscape.jpg')}
              alt="Vadide sis oluşumu"
              label="Yeryüzünde Sis"
              sublabel="Soğuk zeminle temas eden nemli havada yoğuşma"
              heightClass="h-[310px]"
              accent="border-sky-300"
            />
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 53 – Plüviyometre */
export function Scene53RainGauge(props: PreviewSceneProps) {
  const mmCue = hasReachedCue(props, 'milimetre cinsinden', 0.45);
  const mm = Math.round(clamp01(props.progress) * 42);

  return (
    <IklimFrame
      eyebrow="Yağış Ölçümü"
      title="Plüviyometre"
      rightTag="Milimetre (mm)"
      caption="Yağış miktarı plüviyometre ile milimetre (mm) cinsinden ölçülür."
      thumbnail={props.thumbnail}
      ariaLabel="Plüviyometre"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('rain-gauge.jpg')}
            alt="Plüviyometre"
            label="Plüviyometre (Yağışölçer)"
            sublabel="1 mm yağış, 1 m² alana 1 litre su düşmesi demektir"
            fit="contain"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3 text-[20px] font-black text-sky-900">
              <CloudRain className="w-7 h-7" />
              <span>Ölçülen Yağış</span>
            </div>
            <span className="text-[32px] font-black text-sky-700">{mm} mm</span>
          </div>
          <CueReveal visible={mmCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Günlük, aylık ve yıllık yağış toplamları bu verilerle hesaplanır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 54 – Yükselim Yağışları */
export function Scene54ConvectionalRain(props: PreviewSceneProps) {
  const regionCue = hasReachedCue(props, 'Ekvator çevresinde', 0.55);

  return (
    <IklimFrame
      eyebrow="Yağış Oluşum Türü 1"
      title="Yükselim (Konveksiyonel) Yağışları"
      rightTag="Isınma → Dikey Yükselme"
      caption="Isınan havanın dikey yükselip soğumasıyla sağanak yağış oluşur."
      thumbnail={props.thumbnail}
      ariaLabel="Yükselim Yağışları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 300" className="w-full h-[290px]">
            <rect x="20" y="245" width="420" height="35" rx="8" fill="#FDBA74" />
            <text x="230" y="268" fontSize="14" fontWeight="900" fill="#7C2D12" textAnchor="middle">ISINAN YÜZEY</text>
            <ellipse cx="230" cy="80" rx="105" ry="38" fill="#94A3B8" />
            <line x1="230" y1="230" x2="230" y2="128" stroke="#DC2626" strokeWidth="5" strokeDasharray="8 6" />
            {[170, 200, 230, 260, 290].map((x) => (
              <line key={x} x1={x} y1="122" x2={x - 6} y2="180" stroke="#0284C7" strokeWidth="3.5" />
            ))}
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Isınan nemli hava hızla yükselir, soğur ve sağanak yağış bırakır.
          </div>
          <CueReveal visible={regionCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[17px] font-bold text-amber-950">
              Ekvator’da yıl boyu; Türkiye’de İç Anadolu’da ilkbahar-yaz aylarında (Kırkikindi) görülür.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 55 – Yamaç Yağışları */
export function Scene55OrographicRain(props: PreviewSceneProps) {
  const trCue = hasReachedCue(props, 'Kuzey Anadolu Dağları', 0.52);

  return (
    <IklimFrame
      eyebrow="Yağış Oluşum Türü 2"
      title="Yamaç (Orografik) Yağışları"
      rightTag="Dağ Yamacında Yükselme"
      caption="Denizden gelen nemli hava dağ yamacında yükselip soğuyarak yağış bırakır."
      thumbnail={props.thumbnail}
      ariaLabel="Yamaç Yağışları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('orographic-cloud.jpg')}
            alt="Dağ yamacında orografik bulutlar"
            label="Dağ Yamacında Yoğuşma"
            sublabel="Rüzgâr alan yamaç bol yağış alırken arka yamaç kurudur"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-emerald-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Nemli hava kütlesi dağ engeline çarpıp zorunlu olarak yükselir.
          </div>
          <CueReveal visible={trCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-[17px] font-bold text-emerald-950">
              Türkiye’de Karadeniz (Kuzey Anadolu Dağları) ve Akdeniz (Toroslar) kıyılarında yaygındır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 56 – Cephesel Yağışlar */
export function Scene56FrontalRain(props: PreviewSceneProps) {
  const riseCue = hasReachedCue(props, 'soğuk hava kütlesinin üzerine', 0.45);

  return (
    <IklimFrame
      eyebrow="Yağış Oluşum Türü 3"
      title="Cephesel (Frontal) Yağışlar"
      rightTag="Sıcak & Soğuk Karşılaşması"
      caption="Farklı sıcaklıktaki hava kütleleri karşılaştığında hafif olan sıcak hava yükselir."
      thumbnail={props.thumbnail}
      ariaLabel="Cephesel Yağışlar"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 300" className="w-full h-[290px]">
            <polygon points="30,260 290,260 190,140 30,210" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <text x="115" y="242" fontSize="14" fontWeight="900" fill="#0369A1" textAnchor="middle">SOĞUK HAVA</text>
            <path d="M 380 230 Q 260 200 185 95" fill="none" stroke="#EA580C" strokeWidth="6" />
            <text x="330" y="242" fontSize="14" fontWeight="900" fill="#C2410C" textAnchor="middle">SICAK HAVA ↑</text>
            <ellipse cx="185" cy="70" rx="75" ry="26" fill="#94A3B8" />
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-indigo-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Orta kuşakta sıcak ve soğuk hava kütlelerinin karşılaşma hattında oluşur.
          </div>
          <CueReveal visible={riseCue}>
            <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-5 text-[17px] font-bold text-indigo-950">
              Yükselen sıcak hava soğuyarak geniş alanlı yağış meydana getirir.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 57 – Türkiye'de Yağışın Dağılışı */
export function Scene57TurkeyRainfall(props: PreviewSceneProps) {
  const rizeCue = hasReachedCue(props, 'Rize ve Doğu Karadeniz', 0.3);
  const dryCue = hasReachedCue(props, 'Tuz Gölü çevresi ve Iğdır', 0.62);

  const zoom = 4.2;
  const cLon = 35.2;
  const cLat = 39.1;
  const rize = projectCenteredMap(40.52, 41.02, cLon, cLat, zoom);
  const tuz = projectCenteredMap(33.4, 38.75, cLon, cLat, zoom);
  const igdir = projectCenteredMap(44.04, 39.92, cLon, cLat, zoom);

  return (
    <IklimFrame
      eyebrow="Türkiye Coğrafyası"
      title="Türkiye’de Yağışın Dağılışı"
      rightTag="En Çok & En Az"
      caption="En çok yağış Rize ve Doğu Karadeniz’de; en az yağış Tuz Gölü çevresi ve Iğdır Ovası’nda görülür."
      thumbnail={props.thumbnail}
      ariaLabel="Türkiye Yağış Dağılışı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-slate-300 shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {rizeCue && (
              <g>
                <circle cx={rize[0]} cy={rize[1]} r="14" fill="#0284C7" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x={rize[0]} y={rize[1] - 18} fontSize="12" fontWeight="900" fill="#0369A1" textAnchor="middle">Rize (+)</text>
              </g>
            )}
            {dryCue && (
              <>
                <circle cx={tuz[0]} cy={tuz[1]} r="13" fill="#D97706" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x={tuz[0]} y={tuz[1] - 16} fontSize="12" fontWeight="900" fill="#B45309" textAnchor="middle">Tuz Gölü (-)</text>
                <circle cx={igdir[0]} cy={igdir[1]} r="13" fill="#D97706" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x={igdir[0]} y={igdir[1] - 16} fontSize="12" fontWeight="900" fill="#B45309" textAnchor="middle">Iğdır (-)</text>
              </>
            )}
          </CenteredAtlasMap>
        </div>

        <div className="col-span-5 min-h-0 grid grid-rows-3 gap-3">
          <CueReveal visible={rizeCue} className="min-h-0">
            <PhotoCard src={asset('rize-karadeniz.jpg')} alt="Rize" label="Rize · Yüksek Yağış" heightClass="h-[74px]" />
          </CueReveal>
          <CueReveal visible={dryCue} className="min-h-0">
            <PhotoCard src={asset('tuz-golu.jpg')} alt="Tuz Gölü" label="Tuz Gölü · Düşük Yağış" heightClass="h-[74px]" />
          </CueReveal>
          <CueReveal visible={dryCue} className="min-h-0">
            <PhotoCard src={asset('igdir-ovasi.jpg')} alt="Iğdır Ovası" label="Iğdır Ovası · Düşük Yağış" heightClass="h-[74px]" />
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 58 – Nem ve Hissedilen Sıcaklık */
export function Scene58FeelsLike(props: PreviewSceneProps) {
  const highCue = hasReachedCue(props, 'yüksek hissedebiliriz', 0.5);

  return (
    <IklimFrame
      eyebrow="Günlük Yaşam Etkisi"
      title="Nem ve Hissedilen Sıcaklık"
      rightTag="Termometre: 32 °C"
      caption="Yüksek nem terin buharlaşmasını yavaşlattığı için sıcaklık daha yüksek hissedilir."
      thumbnail={props.thumbnail}
      ariaLabel="Nem ve Hissedilen Sıcaklık"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-emerald-950">Düşük Nem (%25) · 32 °C</div>
          <p className="text-[17px] font-bold text-emerald-900">
            Ter hızla buharlaşır, vücut kolay soğur; hissedilen sıcaklık ~31 °C.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={highCue}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-rose-950">Yüksek Nem (%85) · 32 °C</div>
              <p className="text-[17px] font-bold text-rose-900">
                Ter buharlaşamaz, vücut soğuyamaz; hissedilen sıcaklık ~42 °C!
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 59 – Belediye Başkanı Olsan? */
export function Scene59MayorChallenge(props: PreviewSceneProps) {
  const answerPhrase = 'Öncelikle halka ücretsiz';
  const fallbackAnswer = 0.45;
  const s1 = hasReachedCue(props, answerPhrase, fallbackAnswer);
  const s2 = hasReachedCue(props, 'Yaşlılar ve sağlık', 0.65);
  const s3 = hasReachedCue(props, 'En sıcak saatlerde', 0.82);

  return (
    <IklimFrame
      eyebrow="Problem Çözme"
      title="Belediye Başkanı Olsan?"
      rightTag="Halk Sağlığı"
      thumbnail={props.thumbnail}
      ariaLabel="Belediye Başkanı Olsan Sorusu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-200 p-6 shadow-sm">
            <p className="text-[22px] font-extrabold text-slate-900 leading-snug">
              Yüksek nemin insan sağlığını zorlaştırdığı bir şehirde belediye başkanı olsaydın hangi önlemleri alırdın?
            </p>
          </div>
          <div className="min-h-[48px]">
            <ThinkTimerPill
              props={props}
              answerPhrase={answerPhrase}
              fallbackAnswerProgress={fallbackAnswer}
            />
          </div>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3">
          <CueReveal visible={s1}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-5 py-3.5 text-[17px] font-bold text-sky-950">
              1. Ücretsiz soğuk içme suyu noktaları kurmak
            </div>
          </CueReveal>
          <CueReveal visible={s2}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 text-[17px] font-bold text-emerald-950">
              2. Risk grupları için serin dinlenme alanları açmak
            </div>
          </CueReveal>
          <CueReveal visible={s3}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-3.5 text-[17px] font-bold text-amber-950">
              3. Öğle sıcağında ağır açık alan çalışmalarını sınırlandırmak
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 60 – Özet: Beş Doğal Bileşen */
export function Scene60SummarySpheres(props: PreviewSceneProps) {
  const c2 = hasReachedCue(props, 'Litosfer', 0.3);
  const c3 = hasReachedCue(props, 'Kriyosfer', 0.48);
  const c4 = hasReachedCue(props, 'Biyosfer', 0.65);
  const c5 = hasReachedCue(props, 'Atmosfer ise', 0.82);

  const cards = [
    { name: 'Hidrosfer', desc: 'Su ve ısı taşınımı', img: 'ocean-satellite.jpg', show: true },
    { name: 'Litosfer', desc: 'Yer şekilleri & volkanlar', img: 'volcano-eruption.jpg', show: c2 },
    { name: 'Kriyosfer', desc: 'Albedo yansıması', img: 'glacier-ice.jpg', show: c3 },
    { name: 'Biyosfer', desc: 'Karbon döngüsü', img: 'dense-forest.jpg', show: c4 },
    { name: 'Atmosfer', desc: 'Isı ve nem taşınımı', img: 'atmosphere-iss.jpg', show: c5 },
  ];

  return (
    <IklimFrame
      eyebrow="Bölüm G · Özet 1"
      title="Beş Doğal Bileşen"
      rightTag="Bütüncül Bakış"
      caption="Beş doğal bileşen sürekli etkileşim hâlinde iklim sistemini oluşturur."
      thumbnail={props.thumbnail}
      ariaLabel="Özet: Beş Doğal Bileşen"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-3 min-h-0 overflow-hidden items-center">
        {cards.map((c) => (
          <CueReveal key={c.name} visible={c.show} className="min-h-0">
            <PhotoCard
              src={asset(c.img)}
              alt={c.name}
              label={c.name}
              sublabel={c.desc}
              heightClass="h-[190px]"
            />
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 61 – Özet: Atmosferin Beş Katmanı */
export function Scene61SummaryLayers(props: PreviewSceneProps) {
  const c2 = hasReachedCue(props, 'Stratosferde', 0.25);
  const c3 = hasReachedCue(props, 'Mezosferde', 0.45);
  const c4 = hasReachedCue(props, 'Termosfer', 0.65);
  const c5 = hasReachedCue(props, 'Ekzosfer ise', 0.82);

  const items = [
    { name: 'Ekzosfer', note: 'En dış geçiş katmanı', show: c5 },
    { name: 'Termosfer', note: 'Kutup ışıkları ve iyonlaşma', show: c4 },
    { name: 'Mezosfer', note: 'Gök taşlarının parçalanması', show: c3 },
    { name: 'Stratosfer', note: 'Ozon tabakası (O₃)', show: c2 },
    { name: 'Troposfer', note: 'Hava olayları', show: true },
  ];

  return (
    <IklimFrame
      eyebrow="Bölüm G · Özet 2"
      title="Atmosferin Beş Katmanı"
      rightTag="Yerden Uzaya"
      thumbnail={props.thumbnail}
      ariaLabel="Özet: Atmosferin Beş Katmanı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-2.5 min-h-0">
        {items.map((it) => (
          <CueReveal key={it.name} visible={it.show} fromY={8}>
            <div className="rounded-2xl bg-white border border-sky-200 px-6 py-3 shadow-sm flex items-center justify-between">
              <span className="text-[20px] font-black text-sky-900">{it.name}</span>
              <span className="text-[17px] font-bold text-slate-700">{it.note}</span>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 62 – Özet: Sıcaklık, Basınç, Rüzgâr ve Nem İlişkisi */
export function Scene62SummaryInteractions(props: PreviewSceneProps) {
  const c2 = hasReachedCue(props, 'Sıcaklık farkları', 0.22);
  const c3 = hasReachedCue(props, 'Basınç farkları', 0.42);
  const c4 = hasReachedCue(props, 'Rüzgârlar sıcaklığı', 0.62);
  const c5 = hasReachedCue(props, 'yoğuşma ve yağış', 0.8);

  const steps = [
    { label: 'Güneş Enerjisi', show: true },
    { label: 'Sıcaklık Farkı', show: c2 },
    { label: 'Basınç Farkı', show: c3 },
    { label: 'Rüzgâr', show: c4 },
    { label: 'Nem & Yağış', show: c5 },
  ];

  return (
    <IklimFrame
      eyebrow="Bölüm G · Özet 3"
      title="İklim Değişkenleri Etkileşimi"
      rightTag="Sürekli Döngü"
      caption="Güneş enerjisi sıcaklık, basınç, rüzgâr ve nem zincirini sürekli çalıştırır."
      thumbnail={props.thumbnail}
      ariaLabel="İklim Değişkenleri Etkileşimi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-3 min-h-0 overflow-hidden items-center">
        {steps.map((st, idx) => (
          <CueReveal key={st.label} visible={st.show} className="min-h-0">
            <div className="rounded-2xl bg-white border-2 border-sky-200 p-5 h-[220px] flex flex-col items-center justify-center text-center shadow-sm gap-2">
              <span className="w-9 h-9 rounded-full bg-sky-700 text-white font-black flex items-center justify-center">
                {idx + 1}
              </span>
              <span className="text-[19px] font-black text-slate-900">{st.label}</span>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 63 – Kontrol Sorusu 1 */
export function Scene63QuizAtmosphere(props: PreviewSceneProps) {
  const _answered = hasReachedCue(props, 'Bu nedenle doğru cevap B seçeneği', 0.85);
  void _answered;
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm H · Kontrol Sorusu 1"
      title="Atmosfer Katmanları"
      question="Yükseldikçe sıcaklığın azaldığı ve hava olaylarının gerçekleştiği atmosfer katmanı hangisidir?"
      options={[
        { key: 'A', text: 'Stratosfer' },
        { key: 'B', text: 'Troposfer' },
        { key: 'C', text: 'Mezosfer' },
        { key: 'D', text: 'Termosfer' },
      ]}
      correctKey="B"
      answerPhrase="Bu nedenle doğru cevap B seçeneği"
      fallbackAnswerProgress={0.85}
      steps={[
        'Hava olaylarının gerçekleştiği katmanı belirle.',
        'Su buharının tamamına yakını en alt katmandadır.',
        'Doğru cevap B seçeneği: Troposfer.',
      ]}
      stepCues={[
        { phrase: 'Hava olaylarının gerçekleştiği katmanı', fallback: 0.63 },
        { phrase: 'Su buharının tamamına yakını', fallback: 0.74 },
        { phrase: 'Bu nedenle doğru cevap B seçeneği', fallback: 0.85 },
      ]}
    />
  );
}

/* SAHNE 64 – Kontrol Sorusu 2 */
export function Scene64QuizPressure(props: PreviewSceneProps) {
  const _answered = hasReachedCue(props, 'Doğru cevap C seçeneği', 0.86);
  void _answered;
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm H · Kontrol Sorusu 2"
      title="Basınç Türleri"
      question="Isınarak genleşen havanın yükselmesi sonucunda yüzeyde hangi basınç türü oluşur?"
      options={[
        { key: 'A', text: 'Termik yüksek basınç' },
        { key: 'B', text: 'Dinamik yüksek basınç' },
        { key: 'C', text: 'Termik alçak basınç' },
        { key: 'D', text: 'Dinamik alçak basınç' },
      ]}
      correctKey="C"
      answerPhrase="Doğru cevap C seçeneği"
      fallbackAnswerProgress={0.86}
      steps={[
        'Isınan hava genleşir ve yoğunluğu azalır.',
        'Yükselen hava yüzeydeki basıncı düşürür.',
        'Doğru cevap C seçeneği: Termik alçak basınç.',
      ]}
      stepCues={[
        { phrase: 'Isınan hava genleşir', fallback: 0.68 },
        { phrase: 'Yükselen hava yüzeydeki', fallback: 0.77 },
        { phrase: 'Doğru cevap C seçeneği', fallback: 0.86 },
      ]}
    />
  );
}

/* SAHNE 65 – Kontrol Sorusu 3 */
export function Scene65QuizWind(props: PreviewSceneProps) {
  const _answered = hasReachedCue(props, 'Doğru cevap B seçeneği', 0.88);
  void _answered;
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm H · Kontrol Sorusu 3"
      title="Rüzgârın Oluşumu"
      question="Rüzgârın oluşmasının temel nedeni aşağıdakilerden hangisidir?"
      options={[
        { key: 'A', text: 'Nem farkı' },
        { key: 'B', text: 'Basınç farkı' },
        { key: 'C', text: 'Bulut yoğunluğu' },
        { key: 'D', text: 'Yağış miktarı' },
      ]}
      correctKey="B"
      answerPhrase="Doğru cevap B seçeneği"
      fallbackAnswerProgress={0.88}
      steps={[
        'Rüzgâr yatay hava hareketidir.',
        'Hava yüksek basınçtan alçak basınca doğru akar.',
        'Doğru cevap B seçeneği: Basınç farkı.',
      ]}
      stepCues={[
        { phrase: 'Rüzgâr yatay hava hareketidir', fallback: 0.63 },
        { phrase: 'Hava yüksek basınçtan', fallback: 0.74 },
        { phrase: 'Doğru cevap B seçeneği', fallback: 0.88 },
      ]}
    />
  );
}

/* SAHNE 66 – Kontrol Sorusu 4 */
export function Scene66QuizRainfall(props: PreviewSceneProps) {
  const _answered = hasReachedCue(props, 'Doğru cevap C seçeneği', 0.89);
  void _answered;
  return (
    <QuizSceneView
      props={props}
      eyebrow="Bölüm H · Kontrol Sorusu 4"
      title="Yağış Türleri"
      question="Nemli hava kütlesinin bir dağ yamacı boyunca yükselip soğumasıyla oluşan yağış türü hangisidir?"
      options={[
        { key: 'A', text: 'Cephesel yağış' },
        { key: 'B', text: 'Yükselim yağışı' },
        { key: 'C', text: 'Yamaç yağışı' },
        { key: 'D', text: 'Konveksiyonel yağış' },
      ]}
      correctKey="C"
      answerPhrase="Doğru cevap C seçeneği"
      fallbackAnswerProgress={0.89}
      steps={[
        'Hava kütlesi dağ yamacı boyunca yükselir ve soğur.',
        'Su buharı yoğuşarak yağış oluşturur.',
        'Doğru cevap C seçeneği: Yamaç yağışı.',
      ]}
      stepCues={[
        { phrase: 'Hava kütlesi dağ yamacı', fallback: 0.65 },
        { phrase: 'Su buharı yoğuşarak', fallback: 0.75 },
        { phrase: 'Doğru cevap C seçeneği', fallback: 0.89 },
      ]}
    />
  );
}

/* SAHNE 67 – Kapanış */
export function Scene67Closing(props: PreviewSceneProps) {
  const spin = r2(props.progress * 15);
  const finalCue = hasReachedCue(props, 'birlikte değerlendirmeliyiz', 0.65);

  return (
    <IklimFrame
      eyebrow="Kapanış"
      title="İklim Bir Etkileşim Sistemidir"
      rightTag="Özet Mesaj"
      thumbnail={props.thumbnail}
      ariaLabel="İklim Bir Etkileşim Sistemidir"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-5 min-h-0 flex items-center justify-center">
          <div className="w-[330px] h-[330px] rounded-full overflow-hidden border-4 border-sky-200 shadow-lg bg-sky-50">
            <img
              src={asset('earth-space.jpg')}
              alt="Dünya"
              className="w-full h-full object-contain"
              style={{ transform: `rotate(${spin}deg) scale(1.06)` }}
            />
          </div>
        </div>
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-6 shadow-sm flex items-center gap-3 text-sky-950 text-[18px] font-bold">
            <Layers className="w-6 h-6 text-sky-700 shrink-0" />
            <span>5 Doğal Bileşen + Sıcaklık, Basınç, Rüzgâr ve Nem</span>
          </div>
          <CueReveal visible={finalCue}>
            <div className="rounded-2xl bg-sky-700 text-white p-6 shadow-md text-[24px] font-black tracking-tight text-center">
              İKLİM, SÜREKLİ ETKİLEŞİMİN SONUCUDUR.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}
