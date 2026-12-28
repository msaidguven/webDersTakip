'use client';

import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cpu,
  Lightbulb,
  Play,
  Plus,
  RotateCw,
  XCircle,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSETS, CueReveal, ModelStage, PhotoCard, r2, useModelSfx } from './shared';

/** SAHNE 21 – Çevrim içi model geliştirme */
export function Scene21OnlineModelPlatform(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'mutlu ve üzgün', fallbackProgress: 0.34 },
    { phrase: 'fotoğraflar ekleyerek', fallbackProgress: 0.65 },
  ]);

  const trainT = easeOutCubic(cueProgress(props, 'fotoğraflar ekleyerek', 0.62, 0.94, 1.3));
  const cursorX = stage === 0 ? 190 : stage === 1 ? 410 : 980;
  const cursorY = stage === 0 ? 195 : stage === 1 ? 330 : 350;

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Çevrim İçi Model Uygulamaları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Çevrim İçi Model Geliştirme</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Çevrim İçi Model Uygulamaları"
      title="Çevrim İçi Model Uygulamaları"
      rightTag="Sınıf Oluştur & Eğit"
      caption="Sınıfları oluştur, verileri yükle, eğit."
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Class 1 & Class 2 */}
        <div className="col-span-7 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
          <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[18px] font-black text-slate-900">Sınıf 1: Mutlu Yüz</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[12px] font-extrabold">
                {stage >= 2 ? 'Veri Yüklendi' : 'Oluşturuldu'}
              </span>
            </div>
            <div className="flex-1 min-h-0 my-2 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
              <img src={ASSETS.yuzMutlu} alt="Mutlu yüz örneği" className="w-full h-full object-contain rounded-lg" />
            </div>
          </div>

          <CueReveal visible={stage >= 1} className="h-full min-h-0">
            <div className="h-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between shrink-0">
                <span className="text-[18px] font-black text-slate-900">Sınıf 2: Üzgün Yüz</span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[12px] font-extrabold">
                  {stage >= 2 ? 'Veri Yüklendi' : 'Eklendi'}
                </span>
              </div>
              <div className="flex-1 min-h-0 my-2 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
                <img src={ASSETS.yuzUzgun} alt="Üzgün yüz örneği" className="w-full h-full object-contain rounded-lg" />
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Training Panel */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-sky-300 shadow-md p-6 flex flex-col justify-center gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Model Eğitim Paneli</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              <Plus className="w-4 h-4" /> 2 Sınıf
            </span>
          </div>

          <div
            className="w-full py-3.5 rounded-xl font-black text-[18px] flex items-center justify-center gap-2 text-white shadow-sm"
            style={{ backgroundColor: stage >= 2 ? '#059669' : '#0284C7' }}
          >
            <Play className="w-5 h-5" />
            <span>{stage >= 2 ? 'Model Eğitiliyor...' : 'Modeli Eğit'}</span>
          </div>

          <div className="w-full h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${r2(stage >= 2 ? lerp(15, 100, trainT) : 8)}%` }}
            />
          </div>
          <div className="text-[15px] font-bold text-slate-600 text-center">
            {stage >= 2 ? 'Fotoğraflardan örüntüler öğreniliyor' : 'Önce sınıflar ve örnekler hazırlanır'}
          </div>
        </div>
      </div>

      <StagePointerCursor x={cursorX} y={cursorY} clicking={stage >= 2} opacity={thumbnail ? 0 : 1} />
    </ModelStage>
  );
}

/** SAHNE 22 – Kamerayla model testi */
export function Scene22CameraModelTest(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const analyzeHit = hasReachedCue(props, 'model bu görüntüyü', 0.34);
  const predHit = hasReachedCue(props, 'tahmin eder', 0.56);
  const confT = easeOutCubic(cueProgress(props, 'tahmin eder', 0.5, 0.88, 1.1));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kamerayla Yeni Veri Dene" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Yeni Görüntü → Model Tahmini</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kamerayla Yeni Veri Dene"
      title="Kamerayla Yeni Veri Dene"
      rightTag="Anlık Gözlem"
      caption="Yeni görüntü → Model tahmini"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="inline-flex items-center gap-2 text-[17px] font-black text-slate-900">
              <Camera className="w-5 h-5 text-sky-700" /> Canlı Kamera Girdisi
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[12px] font-extrabold">
              Aktif
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.yuzMutlu} alt="Kamera yüz görüntüsü" className="w-full h-full object-contain rounded-lg" />
          </div>
        </div>

        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <Cpu className="w-10 h-10 text-sky-700" />
          <ArrowRight className="w-8 h-8 text-sky-600" />
        </div>

        <div className="col-span-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md p-6 flex flex-col gap-4">
          <div className="text-[20px] font-black text-slate-900">Model Tahmin Olasılığı</div>
          <div>
            <div className="flex justify-between text-[16px] font-extrabold text-emerald-900 mb-1">
              <span>Mutlu Sınıfına Benzerlik</span>
              <span>%{Math.round(lerp(20, 91, predHit ? confT : analyzeHit ? 0.4 : 0))}</span>
            </div>
            <div className="w-full h-5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${r2(lerp(20, 91, predHit ? confT : analyzeHit ? 0.4 : 0))}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[15px] font-bold text-slate-600 mb-1">
              <span>Üzgün Sınıfına Benzerlik</span>
              <span>%{Math.round(lerp(80, 9, predHit ? confT : analyzeHit ? 0.4 : 0))}</span>
            </div>
            <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className="h-full bg-slate-400 rounded-full"
                style={{ width: `${r2(lerp(80, 9, predHit ? confT : analyzeHit ? 0.4 : 0))}%` }}
              />
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-sky-50 border border-sky-200 text-[14px] font-bold text-sky-900">
            Not: Bu bir kesin duygu tespiti değil, modelin benzerlik tahminidir.
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 23 – Bilgisayarsız model simülasyonu */
export function Scene23UnpluggedSimulation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const greenHit = hasReachedCue(props, 'yeşil kartlar', 0.45);
  const redHit = hasReachedCue(props, 'kırmızı kartlar', 0.62);
  const blueHit = hasReachedCue(props, 'mavi kartlar', 0.78);

  const cards = [
    { id: 'g', title: 'Yeşil Kart', sub: 'Doğru verileri temsil eder', active: greenHit, bg: '#ECFDF5', border: '#059669', badge: '#047857' },
    { id: 'r', title: 'Kırmızı Kart', sub: 'Hatalı verileri temsil eder', active: redHit, bg: '#FFF1F2', border: '#E11D48', badge: '#BE123C' },
    { id: 'b', title: 'Mavi Kart', sub: 'Modelin ürettiği kararı temsil eder', active: blueHit, bg: '#E0F2FE', border: '#0284C7', badge: '#0369A1' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Bilgisayar Olmadan Model Öğrenmek" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-teal-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kart Simülasyonu</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Bilgisayar Olmadan Model Öğrenmek"
      title="Bilgisayar Olmadan Model Öğrenmek"
      rightTag="Etkinlik"
      caption="Yeşil: Doğru  •  Kırmızı: Hatalı  •  Mavi: Çıktı"
    >
      <div className="absolute top-[134px] left-[64px] right-[64px] bottom-[144px] grid grid-cols-3 gap-6 items-center">
        {cards.map((c, idx) => (
          <div
            key={c.id}
            className="rounded-3xl border-2 p-7 shadow-md flex flex-col items-center text-center gap-4"
            style={{
              backgroundColor: c.bg,
              borderColor: c.border,
              opacity: idx === 0 || c.active ? 1 : 0.25,
              transform: `translateY(${c.active ? 0 : 12}px)`,
              transition: 'all 320ms ease',
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-[24px]"
              style={{ backgroundColor: c.badge }}
            >
              {idx + 1}
            </div>
            <div className="text-[26px] font-black text-slate-900">{c.title}</div>
            <div className="text-[17px] font-bold text-slate-700">{c.sub}</div>
          </div>
        ))}
      </div>
    </ModelStage>
  );
}

/** SAHNE 24 – Hatalı kartların modele etkisi (before-after) */
export function Scene24UnpluggedNoiseEffect(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const redInHit = hasReachedCue(props, 'hatalı kartlar karışırsa', 0.42);
  const wrongOutHit = hasReachedCue(props, 'karar da yanlış', 0.65);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Hatalı Kartlar Yanlış Öğretir" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-rose-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Hatalı Veri → Hatalı Karar</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Hatalı Kartlar Yanlış Öğretir"
      title="Hatalı Kartlar Yanlış Öğretir"
      rightTag="Simülasyon"
      caption="Hatalı veri → Hatalı karar"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Input card stack */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-slate-200 shadow-sm p-6 flex flex-col gap-3">
          <div className="text-[20px] font-black text-slate-900">Öğrenciye Gösterilen Kartlar</div>
          <div className="flex gap-3">
            <div className="flex-1 py-4 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-center font-black text-emerald-950">
              Yeşil (Doğru)
            </div>
            <div className="flex-1 py-4 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-center font-black text-emerald-950">
              Yeşil (Doğru)
            </div>
            <div
              className="flex-1 py-4 rounded-xl bg-rose-100 border-2 border-rose-500 text-center font-black text-rose-950 transition-all duration-300"
              style={{ opacity: redInHit ? 1 : 0.25, transform: `scale(${redInHit ? 1.04 : 0.96})` }}
            >
              Kırmızı (Hatalı!)
            </div>
          </div>
        </div>

        {/* Right: Output blue card */}
        <div
          className="col-span-6 rounded-2xl border-2 p-6 shadow-md flex flex-col items-center text-center gap-3"
          style={{
            backgroundColor: wrongOutHit ? '#FFF1F2' : '#E0F2FE',
            borderColor: wrongOutHit ? '#E11D48' : '#0284C7',
          }}
        >
          {wrongOutHit ? <XCircle className="w-12 h-12 text-rose-600" /> : <CheckCircle2 className="w-12 h-12 text-sky-700" />}
          <div className="text-[24px] font-black text-slate-900">
            {wrongOutHit ? 'Mavi Çıktı Kartı: Hatalı Sınıflandırma' : 'Model Karar Üretiyor'}
          </div>
          <div className="text-[16px] font-bold text-slate-700">
            Hatalı veriler modelin yanlış kural öğrenmesine neden olur.
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 25 – Robotik entegrasyon */
export function Scene25RoboticIntegration(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const camHit = hasReachedCue(props, 'kamera nesneyi tanır', 0.56);
  const modelHit = hasReachedCue(props, 'model karar verir', 0.72);
  const hwHit = hasReachedCue(props, 'hareket eder', 0.85);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yapay Zekâ Robotları Nasıl Kontrol Eder?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Görüntü → Karar → Fiziksel Tepki</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yapay Zekâ Robotları Nasıl Kontrol Eder?"
      title="Yapay Zekâ Robotları Nasıl Kontrol Eder?"
      rightTag="Robotik Entegrasyon"
      caption="Görüntü → Karar → Fiziksel tepki"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={ASSETS.kameraModulu}
          alt="Kamera modülü"
          title="1. Kamera Modülü"
          subtitle="Nesneyi algılar ve görüntüyü aktarır"
          badgeText={camHit ? 'Girdi Aldı' : 'Girdi'}
          badgeTone="blue"
          borderColor="#0284C7"
          imgHeightClass="h-[195px]"
        />

        <CueReveal visible={modelHit} className="h-full min-h-0">
          <PhotoCard
            src={ASSETS.arduinoUno}
            alt="Arduino Uno mikrodenetleyici"
            title="2. Model + Kontrol Kartı"
            subtitle="Karar üretir ve donanıma komut yollar"
            badgeText="Karar"
            badgeTone="emerald"
            borderColor="#059669"
            imgHeightClass="h-[195px]"
            className="h-full"
          />
        </CueReveal>

        <CueReveal visible={hwHit} className="h-full min-h-0">
          <PhotoCard
            src={ASSETS.servoMotor}
            alt="Servo motor"
            title="3. Servo Motor"
            subtitle="Fiziksel hareketi gerçekleştirir"
            badgeText="Tepki"
            badgeTone="amber"
            borderColor="#D97706"
            imgHeightClass="h-[195px]"
            className="h-full"
          />
        </CueReveal>
      </div>
    </ModelStage>
  );
}

/** SAHNE 26 – Servo motor */
export function Scene26ServoMotor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rotateHit = hasReachedCue(props, 'belirli bir konuma', 0.34);
  const angleT = easeInOutCubic(cueProgress(props, 'belirli bir konuma', 0.3, 0.88, 1.4));
  const angleDeg = Math.round(lerp(0, 90, rotateHit ? angleT : 0));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Servo Motor Nedir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Servo Motor = Açısal Hareket</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Servo Motor Nedir?"
      title="Servo Motor Nedir?"
      rightTag="Kontrollü Hareket"
      caption="Servo motor = Kontrollü açısal hareket"
    >
      <div className="absolute top-[134px] left-[64px] right-[64px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-4 flex flex-col">
          <div className="text-[18px] font-black text-slate-900 mb-2 shrink-0">Gerçek Servo Motor</div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.servoMotor} alt="Servo motor" className="w-full h-full object-contain rounded-lg" />
          </div>
        </div>

        {/* Mechanical angle dial */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-amber-300 shadow-md p-6 flex flex-col items-center justify-center gap-4">
          <div className="relative w-48 h-48 rounded-full border-4 border-slate-200 bg-slate-50 flex items-center justify-center">
            <div className="absolute top-2 text-[14px] font-black text-slate-500">90°</div>
            <div className="absolute right-2 text-[14px] font-black text-slate-500">0°</div>
            {/* Rotating servo arm */}
            <div
              className="w-24 h-4 rounded-full bg-amber-500 border-2 border-amber-700 origin-left shadow"
              style={{
                position: 'absolute',
                left: '50%',
                transform: `rotate(${r2(-angleDeg)}deg)`,
              }}
            />
            <div className="w-7 h-7 rounded-full bg-slate-800 z-10" />
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 text-amber-950 font-black text-[20px]">
            <RotateCw className="w-5 h-5" />
            <span>Açı: {angleDeg}°</span>
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 27 – Akıllı çöp kutusu (Videonun ana uygulama sahnesi) */
export function Scene27SmartBinSystem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'pet şişeyi algılar', fallbackProgress: 0.22 },
    { phrase: 'plastik sınıfını tahmin eder', fallbackProgress: 0.45 },
    { phrase: 'elektronik sisteme iletilir', fallbackProgress: 0.65 },
    { phrase: 'kapağı açılır', fallbackProgress: 0.82 },
  ]);

  const lidT = easeOutCubic(cueProgress(props, 'kapağı açılır', 0.78, 0.98, 0.8));
  const lidAngle = lerp(0, -52, stage >= 4 ? lidT : 0);
  useModelSfx(stage >= 4, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Akıllı Çöp Kutusu Nasıl Çalışır?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Akıllı Çöp Kutusu</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Akıllı Çöp Kutusu Nasıl Çalışır?"
      title="Akıllı Çöp Kutusu Nasıl Çalışır?"
      rightTag="Tam Sistem Akışı"
      caption="Tanı → Karar ver → Kapağı aç"
    >
      <div className="absolute top-[134px] left-[48px] right-[48px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-3 items-stretch min-h-0 overflow-hidden">
        {/* 1. Kamera + PET Şişe */}
        <div className="col-span-3 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-3 flex flex-col justify-between">
          <div className="text-[15px] font-black text-slate-900 shrink-0">1. Kamera Algılar</div>
          <div className="h-[135px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center">
            <img src={ASSETS.petSise} alt="PET şişe" className="w-full h-full object-contain" />
          </div>
          <div className="h-[85px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
            <img src={ASSETS.kameraModulu} alt="Kamera modülü" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* 2. Yapay Zeka Modeli */}
        <div className="col-span-3 min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-3 flex flex-col justify-center items-center text-center gap-3"
          style={{ borderColor: stage >= 2 ? '#059669' : '#CBD5E1' }}
        >
          <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">
            <Cpu className="w-8 h-8 text-sky-700" />
          </div>
          <div className="text-[16px] font-black text-slate-900">2. Yapay Zekâ Modeli</div>
          <CueReveal visible={stage >= 2}>
            <div className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[15px] font-black">
              Tahmin: PLASTİK
            </div>
          </CueReveal>
        </div>

        {/* 3. Arduino + LED */}
        <div className="col-span-3 min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-3 flex flex-col justify-between"
          style={{ borderColor: stage >= 3 ? '#0284C7' : '#CBD5E1' }}
        >
          <div className="text-[15px] font-black text-slate-900 shrink-0">3. Kontrol & LED</div>
          <div className="h-[125px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
            <img src={ASSETS.arduinoUno} alt="Arduino Uno" className="w-full h-full object-contain" />
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-2 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-white p-0.5 shrink-0">
              <img src={ASSETS.led} alt="LED" className="w-full h-full object-contain" />
            </div>
            <span className="text-[13px] font-black text-emerald-900 flex items-center gap-1">
              <Lightbulb className="w-4 h-4" />
              {stage >= 3 ? 'LED Yandı!' : 'Bekliyor'}
            </span>
          </div>
        </div>

        {/* 4. Servo + Açılan Kapak */}
        <div className="col-span-3 min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-3 flex flex-col justify-between"
          style={{ borderColor: stage >= 4 ? '#D97706' : '#CBD5E1' }}
        >
          <div className="text-[15px] font-black text-slate-900 shrink-0">4. Servo & Kapak</div>
          <div className="h-[95px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center">
            <img src={ASSETS.servoMotor} alt="Servo motor" className="w-full h-full object-contain" />
          </div>
          {/* Physical bin lid animation */}
          <div className="h-[115px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-end p-3">
            <div
              className="w-28 h-3 rounded-full bg-sky-600 origin-left mb-1"
              style={{ transform: `rotate(${r2(lidAngle)}deg)` }}
            />
            <div className="w-28 h-12 rounded-b-xl bg-sky-100 border-2 border-sky-500 flex items-center justify-center text-[13px] font-black text-sky-950">
              PLASTİK KUTU
            </div>
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 28 – Donanım kendi başına düşünmez */
export function Scene28HardwareLimitations(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const camHit = hasReachedCue(props, 'kamera görüntüyü alır', 0.24);
  const modelHit = hasReachedCue(props, 'sınıflandırır', 0.4);
  const servoHit = hasReachedCue(props, 'servo motor ise', 0.56);
  const ruleHit = hasReachedCue(props, 'kendi başına', 0.74);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kararı Kim Veriyor?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Model Karar Verir • Donanım Uygular</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kararı Kim Veriyor?"
      title="Kararı Kim Veriyor?"
      rightTag="Görev Ayrımı"
      caption="Model karar verir.  •  Donanım uygular."
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={ASSETS.kameraModulu}
          alt="Kamera"
          title="Kamera Modülü"
          subtitle="Sadece görüntüyü alır; karar vermez."
          badgeText={camHit ? 'Görüntü Alır' : 'Algılayıcı'}
          badgeTone="blue"
          imgHeightClass="h-[195px]"
        />

        <CueReveal visible={modelHit} className="h-full min-h-0">
          <div className="h-full rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 shadow-md flex flex-col justify-center items-center text-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <Cpu className="w-9 h-9" />
            </div>
            <div className="text-[22px] font-black text-slate-900">Yapay Zekâ Modeli</div>
            <div className="text-[16px] font-bold text-emerald-950">
              Nesneyi sınıflandırır ve kararı verir.
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={servoHit} className="h-full min-h-0">
          <PhotoCard
            src={ASSETS.servoMotor}
            alt="Servo motor"
            title="Servo Motor"
            subtitle={ruleHit ? 'Kendi başına karar vermez; komutu uygular.' : 'Gelen hareket komutunu uygular.'}
            badgeText="Uygulayıcı"
            badgeTone="amber"
            borderColor="#D97706"
            imgHeightClass="h-[195px]"
            className="h-full"
          />
        </CueReveal>
      </div>
    </ModelStage>
  );
}
