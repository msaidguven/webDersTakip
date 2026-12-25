'use client';

import React from 'react';
import {
  ArrowRight,
  Cpu,
  FileText,
  Image as ImageIcon,
  Mic,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

/** SAHNE 19 — Girdi ve Çıktı İlişkisi (process-flow) */
export function Scene19InputOutput(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const inT = easeOutCubic(cueProgress(props, 'aldıkları girdileri', 0.2, 0.55, 1.0));
  const outT = easeInOutCubic(cueProgress(props, 'sunduğu sonuçtur', 0.55, 0.88, 0.9));
  useSceneSfx(outT > 0.35, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Girdi ve Çıktı İlişkisi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Girdi → İşleme → Çıktı
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Girdi ve Çıktı İlişkisi"
      title="Girdi ve Çıktı İlişkisi"
      rightTag="BTY.6.5.2.b"
      caption="Girdi ne kadar açık olursa çıktı da amacımıza o kadar yaklaşır."
    >
      <div className="absolute left-[64px] right-[64px] top-[150px] h-[406px] flex items-center justify-between gap-5">
        {/* Input */}
        <div
          className="w-[360px] h-full rounded-2xl bg-white border-2 border-sky-200 shadow-md p-6 flex flex-col justify-between"
          style={{ transform: `translateX(${r2(lerp(0, 8, inT))}px)` }}
        >
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[14px] font-black self-start">
            GİRDİ
          </span>
          <div className="space-y-3">
            {[
              { label: 'Yazılı Komut', Icon: FileText },
              { label: 'Görsel Örnek', Icon: ImageIcon },
              { label: 'Sesli İstek', Icon: Mic },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div key={item.label} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-sky-50 border border-sky-200">
                  <Icon className="w-5 h-5 text-sky-700" />
                  <span className="text-[17px] font-bold text-slate-900">{item.label}</span>
                </div>
              );
            })}
          </div>
          <div className="text-[14px] font-bold text-slate-600">Kullanıcıdan sisteme verilir</div>
        </div>

        <ArrowRight className="w-9 h-9 text-sky-600 shrink-0" />

        {/* Processing */}
        <div className="w-[260px] h-[250px] rounded-2xl bg-white border-2 border-blue-300 shadow-lg p-5 flex flex-col items-center justify-center text-center">
          <div
            className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center"
            style={{ transform: `rotate(${r2(inT * 90)}deg)` }}
          >
            <Cpu className="w-9 h-9 text-blue-700" />
          </div>
          <div className="text-[21px] font-black text-slate-900 mt-4">İşleme</div>
          <div className="text-[15px] font-semibold text-slate-600 mt-1">Girdi analiz edilir</div>
        </div>

        <ArrowRight className="w-9 h-9 text-emerald-600 shrink-0" />

        {/* Output */}
        <div
          className="w-[360px] h-full rounded-2xl bg-white border-2 shadow-md p-6 flex flex-col justify-between"
          style={{
            borderColor: outT > 0.3 ? '#059669' : '#CBD5E1',
            transform: `translateX(${r2(lerp(-8, 0, outT))}px)`,
          }}
        >
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-black self-start">
            ÇIKTI
          </span>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5">
            <Sparkles className="w-7 h-7 text-emerald-700 mb-2" />
            <div className="text-[20px] font-black text-slate-900">Üretilen Sonuç</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-2">
              Açık girdi → Amaca uygun, net çıktı.
            </div>
          </div>
          <div className="text-[14px] font-bold text-emerald-800">Aracın bize sunduğu sonuç</div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 20 — İyi Bir Komut Nasıl Yazılır? (interface-simulation) */
export function Scene20PromptDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const writeT = easeOutCubic(cueProgress(props, 'yönlendirme metnidir', 0.2, 0.5, 0.9));
  const partsT = easeInOutCubic(cueProgress(props, 'konuyu, istediğimiz biçimi', 0.5, 0.88, 1.0));
  useSceneSfx(partsT > 0.35, props.isPlaying, 'tick', 0.18);

  const parts = [
    { name: 'Konu', example: 'Su döngüsü', color: '#0284C7', bg: '#E0F2FE' },
    { name: 'Biçim', example: '3 maddelik özet', color: '#0D9488', bg: '#CCFBF1' },
    { name: 'Anlatım Tonu', example: 'Sade ve öğretici', color: '#2563EB', bg: '#DBEAFE' },
    { name: 'Sınırlamalar', example: 'En fazla 60 kelime', color: '#D97706', bg: '#FEF3C7' },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="İyi Bir Komut Nasıl Yazılır?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Komut (Prompt) Yapısı
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="İyi Bir Komut Nasıl Yazılır?"
      title="İyi Bir Komut (Prompt) Nasıl Yazılır?"
      rightTag="4 Yapı Taşı"
      caption="Konu, biçim, anlatım tonu ve sınırlamalar açıkça belirtilmelidir."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-6 flex flex-col justify-between">
        {/* Prompt bar */}
        <div className="rounded-xl bg-slate-50 border-2 border-sky-200 p-4">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-sky-800">
            Örnek Yönlendirme Metni (Prompt)
          </div>
          <div
            className="text-[20px] font-black text-slate-900 mt-1"
            style={{ transform: `translateY(${r2(lerp(4, 0, writeT))}px)` }}
          >
            &ldquo;Su döngüsünü 6. sınıf için sade bir dille, 3 maddede ve en fazla 60 kelimeyle açıkla.&rdquo;
          </div>
        </div>

        {/* 4 components */}
        <div className="grid grid-cols-4 gap-4 flex-1 mt-4">
          {parts.map((p, idx) => {
            const active = partsT >= idx * 0.22;
            return (
              <div
                key={p.name}
                className="rounded-2xl border-2 p-5 flex flex-col justify-between"
                style={{
                  backgroundColor: active ? p.bg : '#F8FAFC',
                  borderColor: active ? p.color : '#CBD5E1',
                  transform: `translateY(${r2(active ? -4 : 0)}px)`,
                }}
              >
                <span className="text-[14px] font-black uppercase tracking-wider" style={{ color: p.color }}>
                  {idx + 1}. Öğe
                </span>
                <div>
                  <div className="text-[22px] font-black text-slate-900">{p.name}</div>
                  <div className="text-[16px] font-bold text-slate-700 mt-2">{p.example}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 21 — Belirsiz ve Açık Komut Karşılaştırması (before-after) */
export function Scene21PromptBeforeAfter(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const vagueT = easeOutCubic(cueProgress(props, 'Şehir çiz', 0.15, 0.45, 0.9));
  const clearT = easeInOutCubic(cueProgress(props, 'yüksek binalar ve uçan araçlarla', 0.45, 0.88, 1.1));
  useSceneSfx(clearT > 0.4, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Belirsiz ve Açık Komut Karşılaştırması" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Belirsiz vs Açık Komut
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Belirsiz ve Açık Komut Karşılaştırması"
      title="Belirsiz ve Açık Komut Karşılaştırması"
      rightTag="Önce → Sonra"
      caption="Açık ve ayrıntılı komutlar istediğimiz sonuca ulaşmamızı kolaylaştırır."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Left: Vague */}
        <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-md p-5 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-900 text-[13px] font-black">
              Belirsiz Komut
            </span>
            <div className="mt-2 text-[20px] font-black text-slate-900">&ldquo;Şehir çiz.&rdquo;</div>
          </div>

          <div className="relative h-[220px] rounded-xl bg-slate-100 border border-slate-300 overflow-hidden flex items-end justify-center gap-3 px-8 pb-0">
            {[70, 105, 85, 95].map((h, i) => (
              <div
                key={i}
                className="w-16 bg-slate-400 rounded-t-md"
                style={{ height: `${r2(h * Math.max(0.4, vagueT))}px` }}
              />
            ))}
          </div>

          <div className="text-[15px] font-bold text-slate-600">
            Sonuç: Genel, sıradan ve ayrıntısız taslak.
          </div>
        </div>

        {/* Right: Detailed */}
        <div className="rounded-2xl bg-white border-2 border-sky-300 shadow-lg p-5 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-black">
              Açık ve Ayrıntılı Komut
            </span>
            <div className="mt-2 text-[17px] font-black text-slate-900 leading-snug">
              &ldquo;Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et.&rdquo;
            </div>
          </div>

          <div
            className="relative h-[220px] rounded-xl border border-sky-200 overflow-hidden flex items-end justify-center gap-3 px-6"
            style={{ background: 'linear-gradient(180deg, #BAE6FD 0%, #E0F2FE 100%)' }}
          >
            {[
              { h: 115, c: '#0284C7' },
              { h: 175, c: '#0369A1' },
              { h: 145, c: '#0D9488' },
              { h: 185, c: '#2563EB' },
              { h: 130, c: '#0284C7' },
            ].map((b, i) => (
              <div
                key={i}
                className="w-14 rounded-t-xl border-t-4 border-white/80"
                style={{
                  height: `${r2(b.h * Math.max(0.35, clearT))}px`,
                  backgroundColor: b.c,
                }}
              />
            ))}
            {clearT > 0.3 && (
              <div
                className="absolute top-6 w-14 h-5 rounded-full bg-amber-400 border-2 border-white shadow"
                style={{ left: `${r2(lerp(40, 420, clearT))}px` }}
              />
            )}
          </div>

          <div className="text-[15px] font-bold text-emerald-900">
            Sonuç: Beklenen tüm özellikler net biçimde oluşur.
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 22 — Aşamalı Komut Geliştirme (spatial-transformation) */
export function Scene22PromptIteration(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cmdT = easeOutCubic(cueProgress(props, 'Metni yarıya indir', 0.35, 0.65, 0.9));
  const improveT = easeInOutCubic(cueProgress(props, 'aşamalı olarak iyileştiririz', 0.65, 0.92, 0.9));
  useSceneSfx(improveT > 0.35, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Aşamalı Komut Geliştirme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Aşamalı Komut Geliştirme
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Aşamalı Komut Geliştirme"
      title="Aşamalı Komut Geliştirme"
      rightTag="İyileştirme"
      caption="İlk çıktıyı inceleyip yeni komutlarla çalışmamızı aşamalı iyileştiririz."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] flex items-center justify-between gap-6">
        {/* Initial Long Output */}
        <div className="w-[450px] h-full rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
          <div className="text-[18px] font-black text-slate-900">1. İlk Uzun Çıktı (80 kelime)</div>
          <p className="text-[16px] font-semibold text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
            Yapay zekâ araçları eğitimde, sağlıkta, ulaşımda ve iletişimde sıkça kullanılır. Öğrenciler özet
            çıkarabilir, fikir üretebilir ve farklı diller arasında çeviri yapabilir. Ancak sonuçlar her zaman
            kontrol edilmelidir.
          </p>
          <div className="text-[14px] font-bold text-amber-800">Pano için biraz uzun → Kısaltalım</div>
        </div>

        {/* Refinement Command */}
        <div className="w-[240px] flex flex-col items-center gap-3 text-center">
          <div
            className="px-4 py-3 rounded-2xl bg-sky-700 text-white font-black text-[17px] shadow-md"
            style={{ transform: `scale(${r2(lerp(0.95, 1.04, cmdT))})` }}
          >
            &ldquo;Metni yarıya indir.&rdquo;
          </div>
          <ArrowRight className="w-8 h-8 text-sky-700" />
        </div>

        {/* Refined Short Output */}
        <div
          className="w-[450px] h-full rounded-2xl bg-white border-2 p-6 shadow-lg flex flex-col justify-between"
          style={{
            borderColor: improveT > 0.3 ? '#059669' : '#CBD5E1',
          }}
        >
          <div className="text-[18px] font-black text-emerald-900">2. İyileştirilmiş Kısa Çıktı</div>
          <div
            className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-[17px] font-bold text-slate-900 leading-relaxed"
            style={{ transform: `scaleY(${r2(lerp(1.06, 1, improveT))})` }}
          >
            Yapay zekâ araçları özet çıkarma ve çeviri gibi işlerde yardımcı olur; sonuçları mutlaka kontrol
            edilmelidir.
          </div>
          <div className="text-[14px] font-bold text-emerald-800">Daha kısa, düzenli ve amaca uygun</div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 23 — Güvenli Komut Yazımı ve İnsan Yaratıcılığı (knowledge-challenge) */
export function Scene23PromptSafetyCreativity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cleanT = easeOutCubic(cueProgress(props, 'kişisel bilgilerimizi', 0.2, 0.52, 0.9));
  const createT = easeInOutCubic(cueProgress(props, 'ana fikri oluşturan insandır', 0.55, 0.88, 1.0));
  useSceneSfx(cleanT > 0.4, props.isPlaying, 'wrong', 0.14);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Güvenli Komut ve İnsan Yaratıcılığı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Güvenli Komut & Yaratıcılık
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Güvenli Komut Yazımı ve İnsan Yaratıcılığı"
      title="Güvenli Komut ve İnsan Yaratıcılığı"
      rightTag="Güvenlik + Yaratıcılık"
      caption="Kişisel veri paylaşma; hikâyenin kurgusu ve ana fikri insana aittir."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Left: Remove personal data */}
        <div className="rounded-2xl bg-white border-2 border-rose-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2.5 text-[20px] font-black text-slate-900">
            <ShieldAlert className="w-6 h-6 text-rose-700" />
            <span>Kişisel Verileri Temizle</span>
          </div>

          <div className="space-y-3">
            {['Ad Soyad: Ali Yılmaz', 'Adres: Çiçek Sokak No: 12', 'Telefon: 05XX XXX XX XX'].map((item) => (
              <div
                key={item}
                className="px-4 py-3 rounded-xl border flex items-center justify-between text-[16px] font-bold"
                style={{
                  backgroundColor: cleanT > 0.35 ? '#FFF1F2' : '#F8FAFC',
                  borderColor: cleanT > 0.35 ? '#E11D48' : '#CBD5E1',
                  textDecoration: cleanT > 0.35 ? 'line-through' : 'none',
                  color: '#0F172A',
                }}
              >
                <span>{item}</span>
                <span className="text-[13px] font-black text-rose-800">
                  {cleanT > 0.35 ? 'Kaldırıldı' : 'Riskli'}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-[15px] font-bold text-emerald-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span>Güvenli Komut: Yalnızca hikâye fikrini yaz</span>
          </div>
        </div>

        {/* Right: Human creativity leads */}
        <div className="rounded-2xl bg-white border-2 border-sky-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2.5 text-[20px] font-black text-slate-900">
            <UserCheck className="w-6 h-6 text-sky-700" />
            <span>Yaratıcı Sürecin Sahibi: İnsan</span>
          </div>

          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4">
            <div className="text-[14px] font-extrabold text-sky-900">İnsanın Kurgusu</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">
              &ldquo;Rüya gören bir robotun dostluk hikâyesi&rdquo;
            </div>
          </div>

          <div
            className="rounded-xl border-2 p-4 flex items-center justify-between"
            style={{
              backgroundColor: createT > 0.35 ? '#CCFBF1' : '#F8FAFC',
              borderColor: createT > 0.35 ? '#0D9488' : '#CBD5E1',
            }}
          >
            <div>
              <div className="text-[14px] font-extrabold text-teal-900">Yardımcı Araç</div>
              <div className="text-[17px] font-bold text-slate-900">Hikâye için görsel taslak sunar</div>
            </div>
            <Sparkles className="w-6 h-6 text-teal-700" />
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}
