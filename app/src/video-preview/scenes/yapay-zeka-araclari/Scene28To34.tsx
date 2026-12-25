'use client';

import React from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Eye,
  FileWarning,
  Lock,
  Scale,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

/** SAHNE 28 — Kişisel Veriler ve Mahremiyet (interface-simulation) */
export function Scene28PrivacyProtection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const removeT = easeOutCubic(cueProgress(props, 'adımızı, adresimizi', 0.2, 0.55, 0.9));
  const safeT = easeInOutCubic(cueProgress(props, 'mahremiyet ihlaline', 0.55, 0.88, 0.9));
  useSceneSfx(removeT > 0.35, props.isPlaying, 'wrong', 0.14);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Kişisel Veriler ve Mahremiyet" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Kişisel Veriler ve Mahremiyet
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Kişisel Veriler ve Mahremiyet"
      title="Kişisel Veriler ve Mahremiyet"
      rightTag="Gizlilik"
      caption="Kişisel bilgilerimizi paylaşmamalı, başkalarının görüntüsünü izinsiz kullanmamalıyız."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2.5">
            <Lock className="w-6 h-6 text-sky-700" />
            <span className="text-[20px] font-black text-slate-900">Komut Güvenlik Denetimi</span>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-extrabold">
            {safeT > 0.35 ? 'Mahremiyet Korundu' : 'Hassas Veri Tespit Edildi'}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-4 my-2">
          {['Ad Soyad', 'Ev Adresi', 'Telefon Numarası', 'Kişisel Fotoğraf'].map((item) => (
            <div
              key={item}
              className="rounded-xl border-2 p-4 flex flex-col justify-between h-[155px]"
              style={{
                backgroundColor: removeT > 0.3 ? '#FFF1F2' : '#F8FAFC',
                borderColor: removeT > 0.3 ? '#E11D48' : '#CBD5E1',
              }}
            >
              <span className="text-[18px] font-black text-slate-900">{item}</span>
              <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-[13px] font-black text-center">
                {removeT > 0.3 ? 'Sistemden Çıkarıldı' : 'Paylaşma!'}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-700" />
            <span className="text-[17px] font-bold text-slate-900">
              Başkalarının bilgi ve görüntülerini izinsiz kullanmak mahremiyet ihlalidir.
            </span>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 29 — Telif Hakkı ve Emeğe Saygı (before-after) */
export function Scene29CopyrightResponsibility(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const permT = easeOutCubic(cueProgress(props, 'izinsiz kullanmak', 0.25, 0.58, 0.9));
  const creditT = easeInOutCubic(cueProgress(props, 'desteğini belirtmeliyiz', 0.58, 0.88, 0.9));
  useSceneSfx(creditT > 0.35, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Telif Hakkı ve Emeğe Saygı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Telif Hakkı ve Emeğe Saygı
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Telif Hakkı ve Emeğe Saygı"
      title="Telif Hakkı ve Emeğe Saygı"
      rightTag="Telif & Şeffaflık"
      caption="Eser izinlerini kontrol etmeli ve aldığımız yapay zekâ desteğini belirtmeliyiz."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Before */}
        <div className="rounded-2xl bg-white border-2 border-rose-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[14px] font-black">
              Hatalı Yaklaşım
            </span>
            <Award className="w-6 h-6 text-rose-600" />
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
            <div className="text-[20px] font-black text-slate-900">Öğrenci Posteri</div>
            <div className="text-[16px] font-semibold text-slate-600 mt-2">
              • Başkasının eseri izinsiz alınmış
            </div>
            <div className="text-[16px] font-semibold text-slate-600 mt-1">
              • Yapay zekâ desteği gizlenmiş
            </div>
          </div>
          <div
            className="text-[15px] font-bold text-rose-900"
            style={{ transform: `translateX(${r2(lerp(6, 0, permT))}px)` }}
          >
            İzinsiz kullanım telif ihlalidir.
          </div>
        </div>

        {/* After */}
        <div
          className="rounded-2xl bg-white border-2 shadow-lg p-6 flex flex-col justify-between"
          style={{ borderColor: creditT > 0.3 ? '#059669' : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-black">
              Doğru ve Dürüst Yaklaşım
            </span>
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-2.5">
            <div className="text-[20px] font-black text-slate-900">Şeffaf Öğrenci Posteri</div>
            <div className="text-[16px] font-bold text-emerald-950">✓ Kullanım izni kontrol edildi</div>
            <div className="text-[16px] font-bold text-emerald-950">✓ Kaynak bilgisi eklendi</div>
            <div className="text-[16px] font-bold text-emerald-950">
              ✓ &ldquo;Yapay zekâ desteğiyle hazırlandı&rdquo; notu eklendi
            </div>
          </div>
          <div className="text-[15px] font-bold text-emerald-900">Emeğe saygılı ve güvenilir çalışma</div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 30 — Deepfake Nedir? (macro-focus, strictly illustrative schema) */
export function Scene30DeepfakeDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mimicT = easeInOutCubic(cueProgress(props, 'yüzlerinin veya seslerinin taklit', 0.25, 0.62, 1.0));
  const warnT = easeOutCubic(cueProgress(props, 'söylemediği sözleri', 0.6, 0.9, 0.9));
  useSceneSfx(warnT > 0.35, props.isPlaying, 'wrong', 0.14);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Deepfake Nedir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Deepfake Nedir?
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Deepfake Nedir?"
      title="Deepfake Nedir?"
      rightTag="Temsili Şema"
      caption="Gerçek kişilerin yüz veya seslerinin yapay zekâ ile taklit edildiği sahte içeriklerdir."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Left: Illustrative Wireframe Avatar Transformation */}
        <div className="rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">Temsili Video Karesi</span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[13px] font-extrabold">
              Kurgu / Temsili Şema
            </span>
          </div>

          <div className="flex items-center justify-center gap-6 my-2">
            <svg width="210" height="210" viewBox="0 0 210 210" aria-hidden="true">
              <rect x="10" y="10" width="190" height="190" rx="20" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx="105" cy="84" r="36" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M 55 170 C 55 136, 155 136, 155 170" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              {/* Synthetic overlay grid moving onto face */}
              <rect
                x={r2(lerp(18, 56, mimicT))}
                y="42"
                width="98"
                height="96"
                rx="14"
                fill="rgba(225, 29, 72, 0.14)"
                stroke="#E11D48"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
            </svg>
          </div>

          <div className="text-[15px] font-bold text-slate-700 text-center">
            Sentetik yüz katmanı orijinal görüntünün yerini alır
          </div>
        </div>

        {/* Right: Voice Clone + Warning */}
        <div className="rounded-2xl bg-white border-2 border-rose-200 shadow-lg p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2.5 text-[20px] font-black text-slate-900">
            <Volume2 className="w-6 h-6 text-rose-700" />
            <span>Ses Taklidi ve Sonuç</span>
          </div>

          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-center justify-center gap-2 h-[115px]">
            {Array.from({ length: 14 }).map((_, i) => {
              const h = Number((18 + Math.abs(Math.sin(i * 0.8 + mimicT * 5)) * 60).toFixed(2));
              return <div key={i} className="w-2.5 rounded-full bg-rose-600" style={{ height: `${r2(h)}px` }} />;
            })}
          </div>

          <div
            className="rounded-xl border-2 p-4"
            style={{
              backgroundColor: warnT > 0.3 ? '#FFF1F2' : '#F8FAFC',
              borderColor: warnT > 0.3 ? '#E11D48' : '#CBD5E1',
            }}
          >
            <div className="text-[14px] font-black text-rose-900">SAHTE İÇERİK RİSKİ</div>
            <div className="text-[17px] font-bold text-slate-900 mt-1">
              Kişi gerçekte söylemediği bir sözü söylemiş gibi gösterilebilir.
            </div>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 31 — Manipülasyon ve Sahte İçerikler (before-after) */
export function Scene31Manipulation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const manipT = easeOutCubic(cueProgress(props, 'yanıltıcı biçimde sunulmasıdır', 0.2, 0.55, 0.9));
  const actionT = easeInOutCubic(cueProgress(props, 'hemen paylaşmamalı', 0.55, 0.88, 0.9));
  useSceneSfx(actionT > 0.35, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Manipülasyon ve Sahte İçerikler" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Manipülasyon ve Sahte İçerikler
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Manipülasyon ve Sahte İçerikler"
      title="Manipülasyon ve Sahte İçerikler"
      rightTag="Bilgi Güvenliği"
      caption="Şüpheli içerikleri hemen paylaşma; güvenilir kaynaklardan araştır ve yetişkine bildir."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[250px] grid grid-cols-2 gap-7">
        <div className="rounded-2xl bg-white border-2 border-emerald-200 shadow-md p-6 flex flex-col justify-between">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-black self-start">
            Orijinal Bilgi
          </span>
          <div className="text-[21px] font-black text-slate-900">
            &ldquo;Okul bahçesine hafta sonu 20 yeni fidan dikilecek.&rdquo;
          </div>
          <div className="text-[15px] font-bold text-emerald-800">Doğrulanmış gerçek haber</div>
        </div>

        <div
          className="rounded-2xl bg-white border-2 border-rose-200 shadow-md p-6 flex flex-col justify-between"
          style={{ transform: `translateX(${r2(lerp(8, 0, manipT))}px)` }}
        >
          <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[14px] font-black self-start">
            Manipüle Edilmiş Başlık
          </span>
          <div className="text-[21px] font-black text-rose-950">
            &ldquo;Okul bahçesindeki tüm ağaçlar kesilecek!&rdquo;
          </div>
          <div className="text-[15px] font-bold text-rose-800">Düşünceleri etkilemek için çarpıtılmış</div>
        </div>
      </div>

      {/* Bottom 3 Protective Steps */}
      <div className="absolute left-[64px] right-[64px] top-[420px] grid grid-cols-3 gap-5">
        {[
          { title: '1. Hemen Paylaşma', desc: 'Yanlış bilginin yayılmasını durdur' },
          { title: '2. Kaynaklardan Araştır', desc: 'Resmî ve güvenilir kaynaklara bak' },
          { title: '3. Yetişkine Bildir', desc: 'Öğretmen veya velinle paylaş' },
        ].map((step, idx) => (
          <div
            key={step.title}
            className="rounded-2xl bg-white border-2 p-4 shadow-sm"
            style={{
              borderColor: actionT > idx * 0.25 ? '#0284C7' : '#CBD5E1',
            }}
          >
            <div className="text-[18px] font-black text-slate-900">{step.title}</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">{step.desc}</div>
          </div>
        ))}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 32 — Deepfake İçerikleri Nasıl Fark Edebiliriz? (macro-focus) */
export function Scene32DeepfakeDetection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lipT = easeOutCubic(cueProgress(props, 'dudak hareketleriyle ses', 0.15, 0.45, 0.9));
  const eyeT = easeOutCubic(cueProgress(props, 'Göz kırpma', 0.45, 0.72, 0.9));
  const warnT = easeInOutCubic(cueProgress(props, 'kesinlikle sahte olduğunu kanıtlamaz', 0.72, 0.95, 0.9));

  const lensY = eyeT > 0.3 ? 110 : 170;

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Deepfake İpuçları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Deepfake İpuçlarını İnceleme
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Deepfake İçerikleri Nasıl Fark Edebiliriz?"
      title="Deepfake İpuçlarını İnceleme"
      rightTag="Eleştirel Bakış"
      caption="Bu işaretler sorgulamaya yardımcı olur; ancak tek bir işaret kesin kanıt değildir."
    >
      {/* Left: Video frame with moving inspection lens */}
      <div className="absolute left-[64px] top-[148px] w-[480px] h-[410px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col items-center justify-between">
        <div className="w-full flex items-center justify-between">
          <span className="text-[18px] font-black text-slate-900">Temsili Video İncelemesi</span>
          <Eye className="w-6 h-6 text-sky-700" />
        </div>

        <svg width="290" height="270" viewBox="0 0 290 270" aria-hidden="true">
          <rect x="10" y="10" width="270" height="250" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="145" cy="118" r="56" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="126" cy="108" r="6" fill="#0F172A" />
          <circle cx="164" cy="108" r="6" fill="#0F172A" />
          <path d="M 125 142 Q 145 154 165 142" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Moving macro inspection ring */}
          <circle
            cx="145"
            cy={r2(lerp(170, lensY, lipT))}
            r="34"
            fill="rgba(217, 119, 6, 0.14)"
            stroke="#D97706"
            strokeWidth="3"
          />
        </svg>

        <div className="text-[14px] font-bold text-slate-600">Yakın plan kontrol noktaları</div>
      </div>

      {/* Right: 3 Clues + Caution */}
      <div className="absolute right-[64px] top-[148px] w-[636px] h-[410px] flex flex-col justify-between gap-3.5">
        {[
          { title: '1. Dudak – Ses Uyumu', desc: 'Konuşma sesi ile dudak hareketi eşleşiyor mu?', active: lipT > 0.2 },
          { title: '2. Göz Kırpma Hareketleri', desc: 'Göz kırpma sıklığı doğal görünüyor mu?', active: eyeT > 0.2 },
          { title: '3. Yüz Çevresi Gölgeleri', desc: 'Kenarlarda veya ışıkta gariplik var mı?', active: eyeT > 0.5 },
        ].map((clue) => (
          <div
            key={clue.title}
            className="rounded-2xl bg-white border-2 px-5 py-4 shadow-sm"
            style={{ borderColor: clue.active ? '#0284C7' : '#CBD5E1' }}
          >
            <div className="text-[19px] font-black text-slate-900">{clue.title}</div>
            <div className="text-[15px] font-semibold text-slate-600 mt-0.5">{clue.desc}</div>
          </div>
        ))}

        <div
          className="rounded-2xl border-2 px-5 py-4 flex items-center gap-3"
          style={{
            backgroundColor: warnT > 0.3 ? '#FFFBEB' : '#F8FAFC',
            borderColor: warnT > 0.3 ? '#D97706' : '#CBD5E1',
          }}
        >
          <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
          <span className="text-[16px] font-black text-amber-950">
            Önemli: Tek bir işaret, videonun kesinlikle sahte olduğunu kanıtlamaz.
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 33 — Yapay Zekâ ve Hukuki Sorumluluk (process-flow) */
export function Scene33AiLegalResponsibility(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const scenarioT = easeOutCubic(cueProgress(props, 'sağlık uygulaması', 0.2, 0.5, 0.9));
  const flowT = easeInOutCubic(cueProgress(props, 'teknoloji şirketinin', 0.5, 0.9, 1.1));
  useSceneSfx(flowT > 0.4, props.isPlaying, 'tick', 0.18);

  const actors = [
    { role: 'Teknoloji Şirketi', duty: 'Güvenli sistem geliştirme', color: '#0284C7' },
    { role: 'Kullanıcı', duty: 'Öneriyi kontrol etme', color: '#0D9488' },
    { role: 'Yasa Koyucu', duty: 'Hukuki kuralları belirleme', color: '#2563EB' },
    { role: 'Mağdur', duty: 'Zarardan etkilenen kişi', color: '#D97706' },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yapay Zekâ ve Hukuki Sorumluluk" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Yapay Zekâ ve Hukuki Sorumluluk
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Yapay Zekâ ve Hukuki Sorumluluk"
      title="Yapay Zekâ ve Hukuki Sorumluluk"
      rightTag="Adalet & Sorumluluk"
      caption="'Bilgisayar böyle söyledi' demek kişinin sorumluluğunu ortadan kaldırmaz."
    >
      {/* Top Scenario Banner */}
      <div
        className="absolute left-[64px] right-[64px] top-[148px] rounded-2xl bg-amber-50 border-2 border-amber-300 px-6 py-4 flex items-center justify-between"
        style={{ transform: `translateY(${r2(lerp(6, 0, scenarioT))}px)` }}
      >
        <div className="flex items-center gap-3">
          <FileWarning className="w-7 h-7 text-amber-800" />
          <span className="text-[19px] font-black text-slate-900">
            Örnek Senaryo: Bir sağlık uygulaması yanlış öneride bulundu.
          </span>
        </div>
        <Scale className="w-7 h-7 text-amber-800" />
      </div>

      {/* 4 Responsibility Flow Cards */}
      <div className="absolute left-[64px] right-[64px] top-[252px] grid grid-cols-4 gap-5">
        {actors.map((a, idx) => {
          const active = flowT >= idx * 0.22;
          return (
            <div
              key={a.role}
              className="rounded-2xl bg-white border-2 p-5 shadow-md h-[290px] flex flex-col justify-between overflow-hidden"
              style={{
                borderColor: active ? a.color : '#CBD5E1',
                transform: `translateY(${r2(active ? -6 : 0)}px)`,
              }}
            >
              <span
                className="w-9 h-9 rounded-full text-white font-black text-[16px] flex items-center justify-center"
                style={{ backgroundColor: a.color }}
              >
                {idx + 1}
              </span>
              <div>
                <div className="text-[21px] font-black text-slate-900">{a.role}</div>
                <div className="text-[16px] font-semibold text-slate-700 mt-2">{a.duty}</div>
              </div>
              <div className="rounded-full bg-slate-100 overflow-hidden" style={{ height: 8 }}>
                <div className="h-full rounded-full" style={{ width: active ? '100%' : '25%', backgroundColor: a.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}

/** SAHNE 34 — Etik ve Hukuk Kontrolü (knowledge-challenge) */
export function Scene34EthicsSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const q1T = easeOutCubic(cueProgress(props, 'Kişisel bilgileri', 0.2, 0.52, 0.9));
  const q2T = easeInOutCubic(cueProgress(props, 'İçeriğin doğruluğundan', 0.52, 0.88, 0.9));
  useSceneSfx(q2T > 0.4, props.isPlaying, 'correct', 0.18);

  const checks = [
    { q: 'Kişisel veri içeriyor mu?', status: 'Korundu', active: q1T > 0.2 },
    { q: 'Kullanılan eser için izin var mı?', status: 'Kontrol Edildi', active: q1T > 0.5 },
    { q: 'İçerik gerçek mi?', status: 'İncelendi', active: q2T > 0.2 },
    { q: 'Bilgi doğrulandı mı?', status: 'Onaylandı', active: q2T > 0.5 },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Etik ve Hukuk Kontrolü" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Paylaşmadan Önce Kontrol Et
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Etik ve Hukuk Kontrolü"
      title="Paylaşmadan Önce Etik Kontrolü"
      rightTag="Güvenli Paylaşım"
      caption="Bu dört soruyu kontrol etmek teknolojiyi güvenli ve sorumlu kullanmamızı sağlar."
    >
      <div className="absolute left-[90px] right-[90px] top-[152px] h-[402px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-5">
          {checks.map((c) => (
            <div
              key={c.q}
              className="rounded-2xl border-2 p-5 flex items-center justify-between"
              style={{
                backgroundColor: c.active ? '#ECFDF5' : '#F8FAFC',
                borderColor: c.active ? '#059669' : '#CBD5E1',
              }}
            >
              <div>
                <div className="text-[19px] font-black text-slate-900">{c.q}</div>
                <div className="text-[14px] font-bold text-emerald-800 mt-1">{c.status}</div>
              </div>
              <CheckCircle2 className="w-8 h-8" style={{ color: c.active ? '#059669' : '#94A3B8' }} />
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-sky-50 border border-sky-200 px-6 py-4 flex items-center justify-between">
          <span className="text-[19px] font-black text-slate-900">Dijital Paylaşım Durumu</span>
          <span className="px-5 py-2 rounded-full bg-emerald-600 text-white text-[16px] font-black">
            {q2T > 0.5 ? 'Güvenli Paylaşıma Hazır ✓' : 'Kontroller Sürüyor'}
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}
