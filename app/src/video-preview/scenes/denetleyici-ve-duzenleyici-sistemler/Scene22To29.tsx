'use client';

import React from 'react';
import {
  Apple,
  BookOpen,
  Droplets,
  HeartHandshake,
  Moon,
  Palette,
  Puzzle,
  ShieldAlert,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, DDS_COLORS, DdsStage, r2 } from './shared';

/** SAHNE 22 — ERGENLİK DÖNEMİ NEDİR? */
export function DdsScene22PubertyDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ageCue = hasReachedCue(props, 'on ile on dokuz', 0.35);
  const bodyCue = hasReachedCue(props, 'bedensel değişimlerden', 0.55);
  const mindCue = hasReachedCue(props, 'Zihinsel ve duygusal değişimler', 0.75);
  const lineP = easeOutCubic(cueProgress(props, 'Çocukluktan erişkinliğe', 0.05, 0.85, 2.5));

  return (
    <DdsStage
      ariaLabel="Ergenlik dönemi tanımı ve yaş aralığı"
      title="Ergenlik: Yaklaşık 10–19 Yaş"
      rightTag="Gelişim Dönemi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-5 shadow-sm">
          <div className="text-[14px] font-black text-teal-800 uppercase mb-3">Gelişim Zaman Çizgisi</div>
          <svg viewBox="0 0 1000 130" className="w-full h-[115px]">
            <line x1="80" y1="65" x2="920" y2="65" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
            <line
              x1="80"
              y1="65"
              x2={r2(lerp(80, 920, lineP))}
              y2="65"
              stroke={DDS_COLORS.teal}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="160" cy="65" r="18" fill="#E0F2FE" stroke={DDS_COLORS.sky} strokeWidth="3.5" />
            <text x="160" y="108" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">Çocukluk</text>

            <rect
              x="360"
              y="39"
              width="280"
              height="52"
              rx="26"
              fill={ageCue ? '#CCFBF1' : '#F1F5F9'}
              stroke={DDS_COLORS.teal}
              strokeWidth="3.5"
            />
            <text x="500" y="71" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              Ergenlik (10–19 Yaş)
            </text>

            <circle cx="840" cy="65" r="18" fill="#D1FAE5" stroke={DDS_COLORS.emerald} strokeWidth="3.5" />
            <text x="840" y="108" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">Erişkinlik</text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <CueReveal visible={bodyCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
              <div className="text-[20px] font-black text-sky-950">Bedensel Değişimler</div>
              <p className="text-[15px] font-medium text-sky-900 mt-1">
                Vücutta büyüme ve gelişim süreçleri görülür.
              </p>
            </div>
          </CueReveal>
          <CueReveal visible={mindCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
              <div className="text-[20px] font-black text-amber-950">Zihinsel ve Duygusal Değişimler</div>
              <p className="text-[15px] font-medium text-amber-900 mt-1">
                Her bireyin gelişim süreci kendine özgüdür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 23 — ERGENLİĞE GİRİŞ YAŞI NEDEN DEĞİŞİR? */
export function DdsScene23PubertyFactors(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const f1 = hasReachedCue(props, 'Kalıtsal özellikler', 0.20);
  const f2 = hasReachedCue(props, 'Çevresel koşullar ve coğrafi bölge', 0.36);
  const f3 = hasReachedCue(props, 'İklim ve sosyoekonomik durum', 0.54);
  const f4 = hasReachedCue(props, 'Beslenme', 0.70);
  const respectCue = hasReachedCue(props, 'birbirinden farklı olabilir', 0.84);

  const factors = [
    { label: 'Kalıtsal Özellikler', show: f1, color: 'bg-teal-50 border-teal-300 text-teal-950' },
    { label: 'Çevresel Koşullar & Coğrafi Bölge', show: f2, color: 'bg-sky-50 border-sky-300 text-sky-950' },
    { label: 'İklim & Sosyoekonomik Durum', show: f3, color: 'bg-amber-50 border-amber-300 text-amber-950' },
    { label: 'Beslenme Alışkanlıkları', show: f4, color: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
  ];

  return (
    <DdsStage
      ariaLabel="Ergenliğe giriş yaşını etkileyen faktörler"
      title="Gelişim Her Bireyde Farklıdır"
      rightTag="Bireysel Farklılıklar"
      caption={respectCue ? 'Her bireyin gelişimine saygı duymalıyız' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 rounded-2xl bg-white/95 border border-slate-200 p-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="text-[18px] font-black text-slate-900">Farklı Gelişim Hızları</div>
          {[
            { name: 'Birey A', pct: 78, color: '#0D9488' },
            { name: 'Birey B', pct: 58, color: '#0284C7' },
            { name: 'Birey C', pct: 90, color: '#D97706' },
          ].map((row) => (
            <div key={row.name}>
              <div className="flex justify-between text-[14px] font-bold text-slate-700 mb-1">
                <span>{row.name}</span>
                <span>Kendine Özgü Zaman</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          {factors.map((f) => (
            <CueReveal key={f.label} visible={f.show}>
              <div className={`rounded-xl border px-5 py-3.5 text-[17px] font-black ${f.color}`}>
                {f.label}
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 24 — KIZLARDA GÖRÜLEN BEDENSEL DEĞİŞİMLER */
export function DdsScene24PubertyGirls(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hipCue = hasReachedCue(props, 'Kalça kemiklerinde genişleme', 0.28);
  const cycleCue = hasReachedCue(props, 'Âdet döngüsü', 0.50);
  const organCue = hasReachedCue(props, 'Üreme organları gelişir', 0.70);
  const natCue = hasReachedCue(props, 'doğal bir gelişim aşamasıdır', 0.85);

  return (
    <DdsStage
      ariaLabel="Kızlarda görülen bedensel değişimler"
      title="Kızlarda Görülen Değişimler"
      rightTag="Doğal Gelişim"
      caption={natCue ? 'Bu süreç sağlıklı ve doğal bir gelişim aşamasıdır' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <CueReveal visible={hipCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-rose-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-950 text-[13px] font-black">1. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Kalça Kemiklerinde Genişleme</div>
            </div>
            <p className="text-[15px] font-medium text-slate-700">
              İskelet yapısının erişkin forma hazırlanmasının doğal bir parçasıdır.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={cycleCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-amber-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[13px] font-black">2. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Âdet Döngüsünün Başlaması</div>
            </div>
            <p className="text-[15px] font-medium text-slate-700">
              Düzenli biyolojik döngünün başlamasını ifade eden doğal süreçtir.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={organCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">3. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Üreme Organlarının Gelişimi</div>
            </div>
            <p className="text-[15px] font-medium text-slate-700">
              Hormonal düzenleme ile organların gelişim ve olgunlaşma sürecidir.
            </p>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 25 — ERKEKLERDE GÖRÜLEN BEDENSEL DEĞİŞİMLER */
export function DdsScene25PubertyBoys(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const voiceCue = hasReachedCue(props, 'Ses zamanla kalınlaşır', 0.28);
  const faceCue = hasReachedCue(props, 'bıyık ve sakal', 0.52);
  const shoulderCue = hasReachedCue(props, 'Omuzlar genişleyebilir', 0.74);

  return (
    <DdsStage
      ariaLabel="Erkeklerde görülen bedensel değişimler"
      title="Erkeklerde Görülen Değişimler"
      rightTag="Doğal Gelişim"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <CueReveal visible={voiceCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-sky-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 text-[13px] font-black">1. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Sesin Kalınlaşması</div>
            </div>
            <div className="h-20 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center gap-1.5 px-4">
              {[22, 38, 52, 30, 46, 26, 40].map((h, i) => (
                <span key={i} className="w-2.5 rounded-full bg-sky-600" style={{ height: `${h}px` }} />
              ))}
            </div>
            <p className="text-[15px] font-medium text-slate-700">Ses telleri gelişir ve ses tonu kalınlaşır.</p>
          </div>
        </CueReveal>

        <CueReveal visible={faceCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[13px] font-black">2. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Bıyık ve Sakal Çıkması</div>
            </div>
            <p className="text-[15px] font-medium text-slate-700">
              Yüz bölgesinde zamanla bıyık ve sakal gelişimi görülebilir.
            </p>
          </div>
        </CueReveal>

        <CueReveal visible={shoulderCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-indigo-300 p-5 flex flex-col justify-between min-h-0 shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-950 text-[13px] font-black">3. Değişim</span>
              <div className="text-[22px] font-black text-slate-900 mt-3">Omuzların Genişlemesi</div>
            </div>
            <p className="text-[15px] font-medium text-slate-700">
              Üst gövde ve omuz kemikleri gelişerek genişleyebilir.
            </p>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 26 — ORTAK BEDENSEL DEĞİŞİMLER */
export function DdsScene26CommonChanges(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const heightCue = hasReachedCue(props, 'Boy uzar', 0.20);
  const skinCue = hasReachedCue(props, 'Cilt yağlanabilir', 0.36);
  const hairCue = hasReachedCue(props, 'kıllanma görülebilir', 0.56);
  const sweatCue = hasReachedCue(props, 'Ter salgısı artar', 0.72);
  const muscleCue = hasReachedCue(props, 'kaslar güçlenir', 0.80);

  const items = [
    { title: 'Boy Uzaması ve Kütle Artışı', show: heightCue, color: 'bg-teal-50 border-teal-300 text-teal-950' },
    { title: 'Cilt Yağlanması ve Sivilceler', show: skinCue, color: 'bg-amber-50 border-amber-300 text-amber-950' },
    { title: 'Koltuk Altı ve Kasık Bölgesinde Kıllanma', show: hairCue, color: 'bg-sky-50 border-sky-300 text-sky-950' },
    { title: 'Ter Salgısının Artması', show: sweatCue, color: 'bg-rose-50 border-rose-300 text-rose-950' },
    { title: 'Kasların Güçlenmesi', show: muscleCue, color: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
  ];

  return (
    <DdsStage
      ariaLabel="Kızlarda ve erkeklerde ortak değişimler"
      title="Kızlarda ve Erkeklerde Ortak"
      rightTag="Ortak Özellikler"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-3">
        {items.map((item) => (
          <CueReveal key={item.title} visible={item.show}>
            <div className={`rounded-xl border-2 px-6 py-3.5 flex items-center justify-between ${item.color}`}>
              <span className="text-[18px] font-black">{item.title}</span>
              <span className="text-[14px] font-bold">Her İki Cinsiyette Ortak</span>
            </div>
          </CueReveal>
        ))}
      </div>
    </DdsStage>
  );
}

/** SAHNE 27 — DUYGUSAL VE ZİHİNSEL DEĞİŞİMLER */
export function DdsScene27EmotionalChanges(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const c1 = hasReachedCue(props, 'Kararsızlık, utangaçlık', 0.25);
  const c2 = hasReachedCue(props, 'Duygusal dalgalanmalar', 0.45);
  const c3 = hasReachedCue(props, 'Empati kurma becerimiz', 0.62);
  const c4 = hasReachedCue(props, 'daha bağımsız olmak', 0.78);

  return (
    <DdsStage
      ariaLabel="Ergenlikte duygusal ve zihinsel değişimler"
      title="Ergenlikte Duygusal ve Zihinsel Gelişim"
      rightTag="Ruhsal Değişimler"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={c1}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
              <div className="text-[19px] font-black text-amber-950">Kararsızlık, Utangaçlık ve Kaygı</div>
              <p className="text-[15px] font-medium text-amber-900 mt-1">
                Çabuk sıkılma veya gelecek kaygısı yaşanabilir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={c2}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5">
              <div className="text-[19px] font-black text-sky-950">Duygusal Dalgalanmalar</div>
              <p className="text-[15px] font-medium text-sky-900 mt-1">
                Gün içinde duygular daha hızlı değişebilir.
              </p>
            </div>
          </CueReveal>
        </div>

        <div className="flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={c3}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
              <HeartHandshake className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[19px] font-black text-emerald-950">Empati Kurma Becerisi</div>
                <p className="text-[15px] font-medium text-emerald-900 mt-1">
                  Arkadaşlarımızın duygularını daha iyi anlayabiliriz.
                </p>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={c4}>
            <div className="rounded-2xl bg-violet-50 border border-violet-200 p-5 flex items-start gap-3">
              <Sparkles className="w-7 h-7 text-violet-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[19px] font-black text-violet-950">Kimlik ve Bağımsızlık İsteği</div>
                <p className="text-[15px] font-medium text-violet-900 mt-1">
                  Kendi kararlarımızı vermek isteriz; bunlar doğal gelişim parçalarıdır.
                </p>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 28 — ERGENLİKTE SAĞLIKLI GELİŞİM */
export function DdsScene28HealthyPuberty(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const h1 = hasReachedCue(props, 'Dengeli beslenmeliyiz', 0.20);
  const h2 = hasReachedCue(props, 'Düzenli uyumalıyız', 0.34);
  const h3 = hasReachedCue(props, 'Kişisel temizliğimize', 0.48);
  const h4 = hasReachedCue(props, 'Teknoloji kullanımımızı', 0.62);
  const h5 = hasReachedCue(props, 'Spor ve sanat', 0.76);

  const cards = [
    { icon: Apple, label: 'Dengeli Beslenme', show: h1, cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
    { icon: Moon, label: 'Düzenli Uyku', show: h2, cls: 'bg-sky-50 border-sky-200 text-sky-950' },
    { icon: Droplets, label: 'Kişisel Temizlik', show: h3, cls: 'bg-teal-50 border-teal-200 text-teal-950' },
    { icon: Smartphone, label: 'Teknoloji Sınırı', show: h4, cls: 'bg-amber-50 border-amber-200 text-amber-950' },
    { icon: Palette, label: 'Spor ve Sanat', show: h5, cls: 'bg-violet-50 border-violet-200 text-violet-950' },
  ];

  return (
    <DdsStage
      ariaLabel="Ergenlikte sağlıklı gelişim alışkanlıkları"
      title="Sağlıklı Alışkanlıklar"
      rightTag="Günlük Yaşam"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <CueReveal key={c.label} visible={c.show} className="min-h-0 flex">
              <div className={`w-full rounded-2xl border-2 p-4 flex flex-col items-center justify-center text-center gap-4 min-h-0 ${c.cls}`}>
                <Icon className="w-11 h-11" />
                <div className="text-[18px] font-black leading-snug">{c.label}</div>
              </div>
            </CueReveal>
          );
        })}
      </div>
    </DdsStage>
  );
}

/** SAHNE 29 — DENETLEYİCİ SİSTEMLERİN SAĞLIĞINI KORUYALIM */
export function DdsScene29SystemHealth(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dietCue = hasReachedCue(props, 'Dengeli beslenmeli', 0.18);
  const bookCue = hasReachedCue(props, 'Kitap okuyabiliriz', 0.44);
  const puzzleCue = hasReachedCue(props, 'Bulmaca çözebiliriz', 0.58);
  const medCue = hasReachedCue(props, 'bilinçsiz ilaç kullanmamalıyız', 0.78);

  return (
    <DdsStage
      ariaLabel="Sinir ve hormon sisteminin sağlığını koruma"
      title="Sağlıklı Sinir Sistemi İçin"
      rightTag="Sistem Sağlığı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={dietCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
              <div className="text-[20px] font-black text-emerald-950">Temel Yaşam Alışkanlıkları</div>
              <p className="text-[15px] font-medium text-emerald-900 mt-1">
                Dengeli beslenme, düzenli uyku ve egzersiz; zararlı alışkanlıklardan uzak durma.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={medCue}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 flex items-start gap-3">
              <ShieldAlert className="w-7 h-7 text-rose-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[19px] font-black text-rose-950">Bilinçsiz İlaç Kullanmamalıyız</div>
                <p className="text-[15px] font-medium text-rose-900 mt-1">
                  İlaçları yalnızca doktora danışarak kullanmalıyız.
                </p>
              </div>
            </div>
          </CueReveal>
        </div>

        <div className="flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={bookCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 flex items-center gap-4">
              <BookOpen className="w-8 h-8 text-sky-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-sky-950">Kitap Okumak</div>
                <div className="text-[14px] font-medium text-sky-900">Beyni aktif tutar ve zihinsel gelişimi destekler.</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={puzzleCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-center gap-4">
              <Puzzle className="w-8 h-8 text-amber-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-amber-950">Bulmaca Çözmek ve Satranç</div>
                <div className="text-[14px] font-medium text-amber-900">Düşünme ve problem çözme becerilerini güçlendirir.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </DdsStage>
  );
}
