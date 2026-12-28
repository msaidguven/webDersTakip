'use client';

import React from 'react';
import {
  AlertTriangle,
  Award,
  Camera,
  CheckCircle2,
  Copyright,
  Gauge,
  HeartHandshake,
  Leaf,
  Lock,
  Mic,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSETS,
  CueReveal,
  ModelStage,
  PhotoCard,
  ThinkTimerPill,
  r2,
} from './shared';

/** SAHNE 29 – Modelin başarısı */
export function Scene29ModelEvaluation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const c1 = hasReachedCue(props, 'toplumsal fayda', 0.44);
  const c2 = hasReachedCue(props, 'verimlilik', 0.56);
  const c3 = hasReachedCue(props, 'kullanılabilirlik', 0.68);
  const c4 = hasReachedCue(props, 'doğruluk', 0.78);
  const c5 = hasReachedCue(props, 'sürdürülebilirlik', 0.88);

  const criteria = [
    { id: 'c1', label: 'Toplumsal Fayda', active: c1, Icon: HeartHandshake, color: '#059669', bg: '#ECFDF5' },
    { id: 'c2', label: 'Verimlilik', active: c2, Icon: Gauge, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'c3', label: 'Kullanılabilirlik', active: c3, Icon: UserCheck, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'c4', label: 'Doğruluk', active: c4, Icon: CheckCircle2, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'c5', label: 'Sürdürülebilirlik', active: c5, Icon: Leaf, color: '#16A34A', bg: '#DCFCE7' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Bir Modeli Nasıl Değerlendiririz?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">5 Değerlendirme Ölçütü</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Bir Modeli Nasıl Değerlendiririz?"
      title="Bir Modeli Nasıl Değerlendiririz?"
      rightTag="5 Ölçüt"
      caption="Fayda • Verimlilik • Kullanılabilirlik • Doğruluk • Sürdürülebilirlik"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-5 gap-4 items-center">
        {criteria.map((cr, idx) => {
          const Icon = cr.Icon;
          return (
            <div
              key={cr.id}
              className="rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col items-center text-center gap-3"
              style={{
                borderColor: cr.active ? cr.color : '#CBD5E1',
                opacity: idx === 0 || cr.active ? 1 : 0.25,
                transform: `translateY(${cr.active ? 0 : 10}px)`,
                transition: 'all 320ms ease',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: cr.bg }}
              >
                <Icon className="w-7 h-7" style={{ color: cr.color }} />
              </div>
              <div className="text-[18px] font-black text-slate-900 leading-tight">{cr.label}</div>
            </div>
          );
        })}
      </div>
    </ModelStage>
  );
}

/** SAHNE 30 – Toplumsal fayda */
export function Scene30SocialBenefit(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const smartHit = hasReachedCue(props, 'akıllı çöp kutusu', 0.54);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Topluma Ne Fayda Sağlıyor?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Toplumsal Fayda</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Topluma Ne Fayda Sağlıyor?"
      title="Topluma Ne Fayda Sağlıyor?"
      rightTag="1. Ölçüt"
      caption="Toplumsal fayda = İnsanlara ve çevreye katkı"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-300 p-5 flex flex-col justify-between">
          <div className="text-[20px] font-black text-rose-900 shrink-0">Önce: Karışık Atıklar</div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.organikAtik} alt="Karışık atık" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-slate-600 shrink-0">
            Yanlış ayrıştırılan atıklar geri dönüşümü zorlaştırır.
          </div>
        </div>

        <div
          className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 p-5 flex flex-col justify-between"
          style={{ opacity: smartHit ? 1 : 0.35, transition: 'opacity 320ms ease' }}
        >
          <div className="text-[20px] font-black text-emerald-900 shrink-0">Sonra: Akıllı Ayrıştırma</div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.geriDonusumKutulari} alt="Düzenli geri dönüşüm" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-emerald-900 shrink-0">
            Yaşamı kolaylaştırır ve çevreye doğrudan katkı sağlar.
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 31 – Verimlilik ve kullanılabilirlik (before-after) */
export function Scene31EfficiencyUsability(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const usableHit = hasReachedCue(props, 'kullanılabilirlik ise', 0.34);
  const simpleHit = hasReachedCue(props, 'çok karmaşık', 0.65);
  const speedT = easeOutCubic(cueProgress(props, 'kullanılabilirlik ise', 0.32, 0.85, 1.2));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Hızlı ve Kolay Kullanım" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Verimlilik & Kullanılabilirlik</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Hızlı ve Kolay Kullanım"
      title="Hızlı ve Kolay Kullanım"
      rightTag="2. ve 3. Ölçüt"
      caption="Verimlilik: Kaynakları iyi kullanmak  •  Kullanılabilirlik: Kolay kullanmak"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-2 gap-6 items-center">
        {/* Complex UI */}
        <div className="rounded-2xl bg-white border-2 border-rose-300 p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-rose-900">Karmaşık Arayüz</span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[13px] font-black">Zor</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-slate-100 border border-slate-300 flex items-center justify-center text-[12px] font-bold text-slate-600">
                Ayar {i + 1}
              </div>
            ))}
          </div>
          <div className="text-[15px] font-bold text-rose-800">
            {simpleHit ? 'Teknik olarak çalışsa bile kullanıcıyı zorlar.' : 'Çok fazla düğme ve karmaşık adım'}
          </div>
        </div>

        {/* Simple, fast UI */}
        <div
          className="rounded-2xl bg-white border-2 border-emerald-400 p-6 shadow-md flex flex-col gap-4"
          style={{ opacity: usableHit ? 1 : 0.35, transition: 'opacity 320ms ease' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-emerald-900">Sade ve Hızlı Arayüz</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-black">Kolay</span>
          </div>
          <div className="py-5 px-6 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">Tek Dokunuşla Tara</span>
            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <div className="flex justify-between text-[14px] font-extrabold text-slate-700 mb-1">
              <span>İşlem Hızı & Verimlilik</span>
              <span>%{Math.round(lerp(45, 95, speedT))}</span>
            </div>
            <div className="w-full h-4 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
              <div className="h-full bg-emerald-500 rounded-lg" style={{ width: `${r2(lerp(45, 95, speedT))}%` }} />
            </div>
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 32 – Doğruluk ve sürdürülebilirlik */
export function Scene32AccuracySustainability(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sustHit = hasReachedCue(props, 'sürdürülebilirlik ise', 0.38);
  const warnHit = hasReachedCue(props, 'başarılı sayılamaz', 0.7);
  const meterT = easeOutCubic(cueProgress(props, 'sürdürülebilirlik ise', 0.35, 0.85, 1.2));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Doğru ve Sürdürülebilir Sistem" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-emerald-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Doğruluk + Sürdürülebilirlik</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Doğru ve Sürdürülebilir Sistem"
      title="Doğru ve Sürdürülebilir Sistem"
      rightTag="4. ve 5. Ölçüt"
      caption="Doğruluk + Sürdürülebilirlik"
    >
      <div className="absolute top-[134px] left-[64px] right-[64px] bottom-[144px] grid grid-cols-2 gap-6 items-center">
        <div className="rounded-2xl bg-white border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-sky-700" />
            </div>
            <div className="text-[22px] font-black text-slate-900">Test Doğruluğu</div>
          </div>
          <div className="text-[16px] font-semibold text-slate-700">
            Daha önce görmediği verilerde yüksek doğru tahmin oranı
          </div>
          <div className="px-4 py-3 rounded-xl bg-sky-50 border border-sky-200 text-[15px] font-bold text-sky-900">
            {warnHit ? 'Hızlı ama yanlış karar veren model başarılı değildir.' : 'Güvenilir tahmin üretimi'}
          </div>
        </div>

        <CueReveal visible={sustHit}>
          <div className="rounded-2xl bg-white border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Leaf className="w-7 h-7 text-emerald-700" />
              </div>
              <div className="text-[22px] font-black text-slate-900">Sürdürülebilirlik</div>
            </div>
            <div className="text-[16px] font-semibold text-slate-700">
              Doğal kaynakları ve enerjiyi koruyarak uzun süre fayda sağlamak
            </div>
            <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${r2(lerp(30, 92, meterT))}%` }} />
            </div>
          </div>
        </CueReveal>
      </div>
    </ModelStage>
  );
}

/** SAHNE 33 – Kişisel veriler ve gizlilik */
export function Scene33PersonalDataEthics(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dataHit = hasReachedCue(props, 'yüz fotoğrafları', 0.28);
  const lockHit = hasReachedCue(props, 'izinler olmadan', 0.56);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Kişisel Verileri Koru" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kişisel Verileri Koru</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Kişisel Verileri Koru"
      title="Kişisel Verileri Koru"
      rightTag="Gizlilik ve Etik"
      caption="Kişisel veri izinsiz kullanılmaz."
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-4 h-full min-h-0">
          <PhotoCard
            src={ASSETS.yuzMutlu}
            alt="Yüz fotoğrafı"
            title="Yüz Fotoğrafı"
            badgeText="Kişisel Veri"
            badgeTone="amber"
            imgHeightClass="h-[195px]"
          />
          <CueReveal visible={dataHit} className="h-full min-h-0">
            <div className="h-full rounded-2xl bg-white border-2 border-sky-300 p-4 shadow-sm flex flex-col items-center justify-center text-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">
                <Mic className="w-7 h-7 text-sky-700" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Ses Kaydı</div>
              <div className="text-[14px] font-semibold text-slate-600">Kişiyi tanımayı sağlar</div>
            </div>
          </CueReveal>
          <CueReveal visible={dataHit} className="h-full min-h-0">
            <div className="h-full rounded-2xl bg-white border-2 border-indigo-300 p-4 shadow-sm flex flex-col items-center justify-center text-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
                <MapPin className="w-7 h-7 text-indigo-700" />
              </div>
              <div className="text-[18px] font-black text-slate-900">Adres Bilgisi</div>
              <div className="text-[14px] font-semibold text-slate-600">Gizli tutulmalıdır</div>
            </div>
          </CueReveal>
        </div>

        <div className="col-span-5">
          <CueReveal visible={lockHit}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-md flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                <Lock className="w-9 h-9" />
              </div>
              <div className="text-[22px] font-black text-slate-900">İzin ve Hukuki Şart</div>
              <div className="text-[16px] font-bold text-emerald-950">
                Öğrenci fotoğrafları izin olmadan toplanmamalı ve paylaşılmamalıdır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 34 – Telif hakkı (before-after) */
export function Scene34CopyrightEthics(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const licenseHit = hasReachedCue(props, 'kendi çektiğimiz', 0.54);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Her İnternet Görseli Serbest Değildir" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-amber-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Telif Hakkı ve İzinli Görsel</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Her İnternet Görseli Serbest Değildir"
      title="Her İnternet Görseli Serbest Değildir"
      rightTag="Telif Hakkı"
      caption="İzinli görsel kullan."
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-300 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-rose-900">İzinsiz İnternet Görseli</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[13px] font-black">
              <Copyright className="w-4 h-4" /> Telifli
            </span>
          </div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-rose-50/50 border border-rose-200 p-2 flex items-center justify-center">
            <img src={ASSETS.kedi} alt="Telifli örnek" className="w-full h-full object-contain rounded-lg opacity-75" />
          </div>
          <div className="text-[15px] font-bold text-rose-900 shrink-0">
            Eser sahibinin izni olmadan kullanılamaz.
          </div>
        </div>

        <div
          className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 p-5 flex flex-col justify-between"
          style={{ opacity: licenseHit ? 1 : 0.35, transition: 'opacity 320ms ease' }}
        >
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-emerald-900">Açık Lisans / Kendi Çekimimiz</span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-black">
              <ShieldCheck className="w-4 h-4" /> İzinli
            </span>
          </div>
          <div className="flex-1 min-h-0 my-3 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
            <img src={ASSETS.kopek} alt="Açık lisanslı görsel" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-[15px] font-bold text-emerald-900 shrink-0">
            Kullanım izni bulunan açık veri kaynakları tercih edilir.
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 35 – Kusursuz model yoktur */
export function Scene35ModelImperfection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const errHit = hasReachedCue(props, 'yüzde yüz hatasız', 0.45);
  const loopHit = hasReachedCue(props, 'sürekli iyileştirmeliyiz', 0.75);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yapay Zekâ Her Zaman Doğru mu?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-amber-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Hiçbir Model Kusursuz Değildir</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yapay Zekâ Her Zaman Doğru mu?"
      title="Yapay Zekâ Her Zaman Doğru mu?"
      rightTag="Sürekli İyileştirme"
      caption="Hiçbir model kusursuz değildir."
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-3 gap-5 items-center">
        <div className="rounded-2xl bg-white border-2 border-emerald-300 p-6 shadow-sm flex flex-col items-center text-center gap-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          <div className="text-[21px] font-black text-slate-900">Başarılı Tahmin</div>
          <div className="text-[15px] font-semibold text-slate-600">
            Tanıdık örneklerde doğru sonuç verir.
          </div>
        </div>

        <div
          className="rounded-2xl bg-white border-2 border-rose-300 p-6 shadow-sm flex flex-col items-center text-center gap-3"
          style={{ opacity: errHit ? 1 : 0.3, transition: 'opacity 300ms ease' }}
        >
          <AlertTriangle className="w-12 h-12 text-rose-600" />
          <div className="text-[21px] font-black text-slate-900">Hata Riski</div>
          <div className="text-[15px] font-semibold text-slate-600">
            Az veriyle eğitilen model yeni nesnede yanılabilir.
          </div>
        </div>

        <CueReveal visible={loopHit}>
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-6 shadow-md flex flex-col items-center text-center gap-3">
            <RefreshCw className="w-12 h-12 text-sky-700" />
            <div className="text-[21px] font-black text-slate-900">Test & İyileştirme</div>
            <div className="text-[15px] font-bold text-sky-900">
              Yeni verilerle test edip sürekli geliştiririz.
            </div>
          </div>
        </CueReveal>
      </div>
    </ModelStage>
  );
}

/** SAHNE 36 – Etik düşünme sorusu (pauseAfterSec: 5) */
export function Scene36EthicsQuestion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'kişisel veridir', 0.62);
  const rem = cueRemainingSec(props, 'kişisel veridir', 0.62);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Sen Olsan Ne Yapardın?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-amber-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Kişisel Verileri Nasıl Korursun?</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Sen Olsan Ne Yapardın?"
      title="Sen Olsan Ne Yapardın?"
      rightTag="Etik Değerlendirme"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch flex-1 min-h-0 overflow-hidden">
          <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 p-5 shadow-sm flex flex-col justify-center gap-4">
            <div className="text-[21px] font-black text-slate-900 leading-snug">
              Öğrencilerin yüzlerini tanıyarak kütüphane girişini kaydeden bir sistemde hangi kurala dikkat etmelisin?
            </div>
            <div className="h-[180px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
              <img src={ASSETS.kameraModulu} alt="Kütüphane kamerası" className="w-full h-full object-contain rounded-lg" />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-4">
            <CueReveal visible={answerHit}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm flex items-center gap-4">
                <ShieldCheck className="w-10 h-10 text-emerald-700 shrink-0" />
                <div>
                  <div className="text-[19px] font-black text-emerald-950">1. İzin ve Hukuki Şart</div>
                  <div className="text-[15px] font-semibold text-emerald-900">
                    Yüz fotoğrafları kişisel veridir; izinsiz toplanmaz.
                  </div>
                </div>
              </div>
            </CueReveal>
            <CueReveal visible={answerHit}>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm flex items-center gap-4">
                <Lock className="w-10 h-10 text-sky-700 shrink-0" />
                <div>
                  <div className="text-[19px] font-black text-sky-950">2. Güvenli Saklama</div>
                  <div className="text-[15px] font-semibold text-sky-900">
                    Veriler güvenli saklanır ve amacı dışında kullanılmaz.
                  </div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} />
        </div>
      </div>
    </ModelStage>
  );
}
