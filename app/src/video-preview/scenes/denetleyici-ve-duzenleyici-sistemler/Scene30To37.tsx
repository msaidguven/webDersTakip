'use client';

import React from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  HardHat,
  Search,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, DdsStage, ThinkTimerPill } from './shared';

/** SAHNE 30 — BAŞIMIZI VE OMURGAMIZI KORUYALIM */
export function DdsScene30ProtectiveEquipment(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const helmetCue = hasReachedCue(props, 'kask kullanmak', 0.25);
  const padCue = hasReachedCue(props, 'Dizlik gibi koruyucu ekipmanlar', 0.50);
  const spineCue = hasReachedCue(props, 'Baş ve omurga', 0.75);

  return (
    <DdsStage
      ariaLabel="Kask ve dizlik ile baş ve omurga koruması"
      title="Kask + Dizlik = Korunma"
      rightTag="Fiziksel Güvenlik"
      caption={spineCue ? 'Baş ve omurga darbelerden mutlaka korunmalıdır' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <CueReveal visible={helmetCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-400 p-6 flex flex-col justify-between min-h-0 shadow-sm">
            <div className="flex items-center gap-3">
              <HardHat className="w-9 h-9 text-teal-700" />
              <div className="text-[24px] font-black text-slate-900">Kask Kullanımı</div>
            </div>
            <p className="text-[16px] font-medium text-slate-700">
              Bisiklet sürerken veya kayak yaparken baş bölgesini darbelere karşı korur.
            </p>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-3.5 text-[15px] font-extrabold text-teal-950">
              Beyin yaralanma riskini azaltır
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={padCue} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-sky-400 p-6 flex flex-col justify-between min-h-0 shadow-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-9 h-9 text-sky-700" />
              <div className="text-[24px] font-black text-slate-900">Dizlik ve Koruyucular</div>
            </div>
            <p className="text-[16px] font-medium text-slate-700">
              Düşme sırasında eklemleri ve vücudu koruyarak yaralanma riskini düşürür.
            </p>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-[15px] font-extrabold text-sky-950">
              Darbe etkisini azaltır
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 31 — BİLGİ TOPLAMA VE DOĞRULAMA */
export function DdsScene31InfoLiteracy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'ihtiyacımız olduğunu belirlemeliyiz', 0.22);
  const s2 = hasReachedCue(props, 'Ders kitapları ve bilimsel kaynakları', 0.42);
  const s3 = hasReachedCue(props, 'Sağlık uzmanlarının açıklamalarını', 0.58);
  const s4 = hasReachedCue(props, 'kontrol etmeliyiz', 0.72);
  const s5 = hasReachedCue(props, 'kaydetmeliyiz', 0.85);

  const steps = [
    { icon: Search, title: '1. Bilgi İhtiyacını Belirle', show: s1, cls: 'bg-sky-50 border-sky-200 text-sky-950' },
    { icon: BookOpenCheck, title: '2. Ders Kitabı & Bilimsel Kaynaklar', show: s2, cls: 'bg-teal-50 border-teal-200 text-teal-950' },
    { icon: Stethoscope, title: '3. Sağlık Uzmanı Açıklamaları', show: s3, cls: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
    { icon: CheckCircle2, title: '4. Doğrula ve Düzenli Kaydet', show: s4 || s5, cls: 'bg-amber-50 border-amber-200 text-amber-950' },
  ];

  return (
    <DdsStage
      ariaLabel="Sağlık bilgisi toplama ve doğrulama"
      title="Araştır → Doğrula → Kaydet"
      rightTag="Bilgi Okuryazarlığı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="text-[14px] font-black text-teal-800 uppercase">Güvenilir Araştırma Ekranı</div>
          <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-3 text-[16px] font-bold text-slate-800">
            Sinir sistemi sağlığı nasıl korunur?
          </div>
          <div className="text-[14px] font-medium text-slate-600">
            Her bilgiyi farklı güvenilir kaynaklarla karşılaştırarak doğrulamalıyız.
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3 min-h-0">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <CueReveal key={st.title} visible={st.show}>
                <div className={`rounded-xl border px-4 py-3 flex items-center gap-3 ${st.cls}`}>
                  <Icon className="w-6 h-6 shrink-0" />
                  <span className="text-[16px] font-black">{st.title}</span>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </DdsStage>
  );
}

/** SAHNE 32 — DÜŞÜN VE YORUMLA: REFLEKSLER OLMASAYDI? */
export function DdsScene32Reflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerCue = hasReachedCue(props, 'elini hemen çekemediğini düşün', 0.62);
  const protectCue = hasReachedCue(props, 'korunmamıza yardımcı olur', 0.78);

  return (
    <DdsStage
      ariaLabel="Refleksler olmasaydı ne olurdu düşünme sorusu"
      title="Reflekslerimiz Olmasaydı Ne Olurdu?"
      rightTag="Düşün ve Yorumla"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center items-center gap-6">
        <div className="w-full max-w-[920px] rounded-2xl bg-white/95 border-2 border-teal-500/60 p-6 shadow-sm text-center">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
            Düşünme Sorusu
          </div>
          <div className="text-[26px] font-black text-slate-900 mt-2 leading-snug">
            Sence reflekslerimiz olmasaydı günlük hayatımızda ve tehlikelerden korunmada ne gibi zorluklarla karşılaşırdık?
          </div>
        </div>

        <ThinkTimerPill
          sceneTime={props.sceneTime}
          durationSec={props.durationSec}
          wordTimings={props.wordTimings}
          targetPhrase="elini hemen çekemediğini düşün"
          fallbackProgress={0.62}
        />

        <CueReveal visible={answerCue} className="w-full max-w-[920px]">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 text-center shadow-sm">
            <div className="text-[20px] font-black text-emerald-950">
              {protectCue
                ? 'Hızlı ve istemsiz tepkiler bizi ani tehlikelerden korur!'
                : 'Sıcak bir yüzeye dokunduğumuzda elimizi zamanında çekemezdik.'}
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}

/** SAHNE 33 — BÜYÜK ÖZET */
export function DdsScene33Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const c1 = hasReachedCue(props, 'sinir sistemi', 0.14);
  const c2 = hasReachedCue(props, 'İç salgı bezleri hormon üretir', 0.38);
  const c3 = hasReachedCue(props, 'Ergenlik', 0.65);
  const c4 = hasReachedCue(props, 'Dengeli beslenme', 0.80);

  const cards = [
    { title: 'Sinir Sistemi', desc: 'Nöronlar, beyin, beyincik, omurilik soğanı ve omurilik', show: c1, cls: 'bg-sky-50 border-sky-300 text-sky-950' },
    { title: 'Hormon Sistemi', desc: 'Hipofiz, tiroit, böbrek üstü, pankreas ve eşeysel bezler', show: c2, cls: 'bg-teal-50 border-teal-300 text-teal-950' },
    { title: 'Ergenlik Dönemi', desc: 'Bedensel ve duygusal değişimlerin yaşandığı doğal süreç', show: c3, cls: 'bg-amber-50 border-amber-300 text-amber-950' },
    { title: 'Sistem Sağlığı', desc: 'Beslenme, düzenli uyku, egzersiz ve fiziksel korunma', show: c4, cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
  ];

  return (
    <DdsStage
      ariaLabel="Büyük özet vücudumuz bir bütün olarak çalışır"
      title="Vücudumuz Bir Bütün Olarak Çalışır"
      rightTag="Büyük Özet"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-2 gap-5">
        {cards.map((c) => (
          <CueReveal key={c.title} visible={c.show} className="min-h-0 flex">
            <div className={`w-full rounded-2xl border-2 p-5 flex flex-col justify-center min-h-0 ${c.cls}`}>
              <div className="text-[22px] font-black">{c.title}</div>
              <p className="text-[16px] font-bold mt-2 opacity-90">{c.desc}</p>
            </div>
          </CueReveal>
        ))}
      </div>
    </DdsStage>
  );
}

/** SAHNE 34 — KONTROL SORUSU 1 */
export function DdsScene34Question1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerCue = hasReachedCue(props, 'omuriliktir', 0.64);

  return (
    <DdsStage
      ariaLabel="Kontrol sorusu 1 omurilik mi omurilik soğanı mı"
      title="Refleksleri Hangi Yapı Yönetir?"
      rightTag="Kontrol Sorusu 1"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center items-center gap-6">
        <div className="grid grid-cols-2 gap-6 w-full max-w-[880px]">
          <div
            className={`rounded-2xl border-2 p-6 text-center transition-all duration-500 ${
              answerCue ? 'bg-emerald-50 border-emerald-500 shadow-md' : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="text-[26px] font-black text-slate-900">Omurilik</div>
            <div className="text-[15px] font-bold text-slate-600 mt-1">
              {answerCue ? 'Doğru Cevap: Refleksleri yönetir!' : 'Seçenek A'}
            </div>
          </div>

          <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-6 text-center">
            <div className="text-[26px] font-black text-slate-900">Omurilik Soğanı</div>
            <div className="text-[15px] font-bold text-slate-600 mt-1">
              {answerCue ? 'Solunum ve yutma gibi hayati faaliyetler' : 'Seçenek B'}
            </div>
          </div>
        </div>

        <ThinkTimerPill
          sceneTime={props.sceneTime}
          durationSec={props.durationSec}
          wordTimings={props.wordTimings}
          targetPhrase="omuriliktir"
          fallbackProgress={0.64}
        />
      </div>
    </DdsStage>
  );
}

/** SAHNE 35 — KONTROL SORUSU 2 */
export function DdsScene35Question2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerCue = hasReachedCue(props, 'insülindir', 0.64);

  return (
    <DdsStage
      ariaLabel="Kontrol sorusu 2 insülin mi glukagon mu"
      title="İnsülin Düşürür – Glukagon Artırır"
      rightTag="Kontrol Sorusu 2"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center items-center gap-6">
        <div className="w-full max-w-[880px] rounded-2xl bg-white/95 border border-slate-200 p-5 text-center">
          <div className="text-[22px] font-black text-slate-900">
            Kan şekeri yükseldiğinde pankreas hangi hormonu salgılar?
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 w-full max-w-[880px]">
          <div
            className={`rounded-2xl border-2 p-6 text-center transition-all duration-500 ${
              answerCue ? 'bg-emerald-50 border-emerald-500 shadow-md' : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="text-[26px] font-black text-slate-900">İnsülin</div>
            <div className="text-[15px] font-bold text-slate-600 mt-1">
              {answerCue ? 'Doğru Cevap: Yükselen kan şekerini azaltır!' : 'Seçenek A'}
            </div>
          </div>

          <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-6 text-center">
            <div className="text-[26px] font-black text-slate-900">Glukagon</div>
            <div className="text-[15px] font-bold text-slate-600 mt-1">
              {answerCue ? 'Düşen kan şekerini artırır' : 'Seçenek B'}
            </div>
          </div>
        </div>

        <ThinkTimerPill
          sceneTime={props.sceneTime}
          durationSec={props.durationSec}
          wordTimings={props.wordTimings}
          targetPhrase="insülindir"
          fallbackProgress={0.64}
        />
      </div>
    </DdsStage>
  );
}

/** SAHNE 36 — KONTROL SORUSU 3 */
export function DdsScene36Question3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerCue = hasReachedCue(props, 'boy uzaması ve sivilce oluşumudur', 0.64);

  return (
    <DdsStage
      ariaLabel="Kontrol sorusu 3 ortak değişimler"
      title="Ortak Değişimleri Belirle"
      rightTag="Kontrol Sorusu 3"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center items-center gap-6">
        <div className="w-full max-w-[920px] rounded-2xl bg-white/95 border border-slate-200 p-5 text-center">
          <div className="text-[21px] font-black text-slate-900">
            Hangileri hem kızlarda hem erkeklerde ortak olarak görülebilir?
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 w-full max-w-[920px]">
          <div
            className={`rounded-2xl border-2 p-5 text-center transition-all duration-500 ${
              answerCue ? 'bg-emerald-50 border-emerald-500 shadow-md' : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="text-[22px] font-black text-slate-900">Boy Uzaması</div>
            <div className="text-[14px] font-bold text-emerald-800 mt-1">
              {answerCue ? 'Ortak Değişim' : 'Seçenek 1'}
            </div>
          </div>

          <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 text-center">
            <div className="text-[22px] font-black text-slate-900">Ses Kalınlaşması</div>
            <div className="text-[14px] font-bold text-slate-600 mt-1">
              {answerCue ? 'Erkeklerde Görülür' : 'Seçenek 2'}
            </div>
          </div>

          <div
            className={`rounded-2xl border-2 p-5 text-center transition-all duration-500 ${
              answerCue ? 'bg-emerald-50 border-emerald-500 shadow-md' : 'bg-white/95 border-slate-300'
            }`}
          >
            <div className="text-[22px] font-black text-slate-900">Sivilce Oluşumu</div>
            <div className="text-[14px] font-bold text-emerald-800 mt-1">
              {answerCue ? 'Ortak Değişim' : 'Seçenek 3'}
            </div>
          </div>
        </div>

        <ThinkTimerPill
          sceneTime={props.sceneTime}
          durationSec={props.durationSec}
          wordTimings={props.wordTimings}
          targetPhrase="boy uzaması ve sivilce oluşumudur"
          fallbackProgress={0.64}
        />
      </div>
    </DdsStage>
  );
}

/** SAHNE 37 — KAPANIŞ */
export function DdsScene37Closing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'nasıl yönetildiğini', 0.18);
  const s2 = hasReachedCue(props, 'hormonlarımız', 0.42);
  const s3 = hasReachedCue(props, 'doğal bir gelişim dönemidir', 0.65);
  const s4 = hasReachedCue(props, 'en güzel desteklerden biridir', 0.84);

  return (
    <DdsStage
      ariaLabel="Ders kapanışı vücudunu tanı sağlığını koru"
      title="Vücudunu Tanı, Sağlığını Koru"
      rightTag="Ders Takip"
      caption={s4 ? 'Denetleyici ve Düzenleyici Sistemler Tamamlandı' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center items-center gap-5">
        <div className="grid grid-cols-3 gap-5 w-full">
          <CueReveal visible={s1}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 text-center">
              <div className="text-[20px] font-black text-sky-950">Sinir Sistemi</div>
              <p className="text-[15px] font-bold text-sky-900 mt-2">Hızlı iletişim ve tepkiler</p>
            </div>
          </CueReveal>

          <CueReveal visible={s2}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-5 text-center">
              <div className="text-[20px] font-black text-teal-950">Hormon Sistemi</div>
              <p className="text-[15px] font-bold text-teal-900 mt-2">Uzun süreli düzenleme</p>
            </div>
          </CueReveal>

          <CueReveal visible={s3}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 text-center">
              <div className="text-[20px] font-black text-amber-950">Ergenlik</div>
              <p className="text-[15px] font-bold text-amber-900 mt-2">Doğal gelişim dönemi</p>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={s4} className="w-full">
          <div className="rounded-2xl bg-teal-600 text-white p-5 text-center shadow-sm">
            <div className="text-[24px] font-black">
              Vücudunu Tanımak ve Sağlığını Korumak En Güzel Destektir
            </div>
          </div>
        </CueReveal>
      </div>
    </DdsStage>
  );
}
