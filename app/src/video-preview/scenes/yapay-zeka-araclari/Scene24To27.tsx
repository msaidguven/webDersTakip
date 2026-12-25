'use client';

import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileCheck2,
  SearchCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { BilisimStage, r2, useSceneSfx } from './shared';

/** SAHNE 24 — Verimlilik Sadece Hız Değildir (before-after) */
export function Scene24EfficiencyDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const goodT = easeOutCubic(cueProgress(props, 'doğru ve amaca uygun', 0.25, 0.58, 0.9));
  const badT = easeInOutCubic(cueProgress(props, 'birçok hata içeren', 0.55, 0.88, 1.0));
  useSceneSfx(badT > 0.35, props.isPlaying, 'wrong', 0.14);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Verimlilik Sadece Hız Değildir" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Verimlilik = Hız + Doğruluk + Az Düzeltme
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Verimlilik Sadece Hız Değildir"
      title="Verimlilik Sadece Hız Değildir"
      rightTag="BTY.6.5.2.c"
      caption="Verimlilik; doğru sonuca makul sürede ve az düzeltmeyle ulaşmaktır."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Left: Fast but many errors */}
        <div className="rounded-2xl bg-white border-2 border-rose-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[14px] font-black">
              1. Araç • Verimsiz
            </span>
            <XCircle className="w-7 h-7 text-rose-600" />
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[15px] font-bold text-slate-800 mb-1">
                <span>Üretim Süresi</span>
                <span>10 sn (Çok Hızlı)</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '25%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[15px] font-bold text-rose-900 mb-1">
                <span>Hata Düzeltme Süresi</span>
                <span>+5 dakika</span>
              </div>
              <div className="h-4 rounded-full bg-rose-100 overflow-hidden">
                <div
                  className="h-full bg-rose-600 rounded-full"
                  style={{ width: `${r2(Math.max(20, badT * 92))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[16px] font-bold text-rose-950">
            Çok hata içerdiği için düzeltmesi uzun sürer.
          </div>
        </div>

        {/* Right: Balanced & accurate */}
        <div className="rounded-2xl bg-white border-2 border-emerald-200 shadow-lg p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[14px] font-black">
              2. Araç • Verimli
            </span>
            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[15px] font-bold text-slate-800 mb-1">
                <span>Üretim Süresi</span>
                <span>25 sn (Makul Süre)</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-sky-600 rounded-full"
                  style={{ width: `${r2(Math.max(20, goodT * 42))}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[15px] font-bold text-emerald-900 mb-1">
                <span>Düzeltme İhtiyacı</span>
                <span>Çok Az</span>
              </div>
              <div className="h-4 rounded-full bg-emerald-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full"
                  style={{ width: `${r2(Math.max(10, goodT * 18))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[16px] font-bold text-emerald-950">
            Doğru, amaca uygun ve az düzeltmeli sonuç.
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 25 — Yapay Zekâ Çıktısını Denetleme (interface-simulation) */
export function Scene25OutputVerification(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const scanT = easeOutCubic(cueProgress(props, 'doğrudan kabul etmemeliyiz', 0.15, 0.5, 0.9));
  const checkT = easeInOutCubic(cueProgress(props, 'güvenilir kaynaklardan kontrol', 0.5, 0.88, 1.0));
  useSceneSfx(checkT > 0.35, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yapay Zekâ Çıktısını Denetleme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Çıktıyı Denetleme
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Yapay Zekâ Çıktısını Denetleme"
      title="Yapay Zekâ Çıktısını Denetleme"
      rightTag="Eleştirel İnceleme"
      caption="İlk sonucu doğrudan kabul etmeyiz; güvenilir kaynaklardan kontrol ederiz."
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] h-[410px] grid grid-cols-2 gap-7">
        {/* Left: AI Generated Science Explanation */}
        <div className="rounded-2xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <SearchCheck className="w-6 h-6 text-sky-700" />
              <span className="text-[19px] font-black text-slate-900">YZ Fen Açıklaması</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[13px] font-extrabold">
              Kontrol Ediliyor
            </span>
          </div>

          <div className="space-y-3 my-2">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[17px] font-bold text-slate-900">
              ✓ Dünya, Güneş etrafında elips bir yörüngede dolanır.
            </div>
            <div
              className="rounded-xl border-2 p-4 text-[17px] font-bold text-slate-900"
              style={{
                backgroundColor: checkT > 0.3 ? '#FFF1F2' : '#F8FAFC',
                borderColor: checkT > 0.3 ? '#E11D48' : '#CBD5E1',
              }}
            >
              ? Ay kendi ışığını üreten bir yıldızdır.
            </div>
          </div>

          <div className="h-2.5 rounded-full bg-sky-100 overflow-hidden">
            <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(Math.max(20, scanT * 100))}%` }} />
          </div>
        </div>

        {/* Right: Trusted Textbook Source */}
        <div
          className="rounded-2xl bg-white border-2 p-6 shadow-lg flex flex-col justify-between"
          style={{
            borderColor: checkT > 0.3 ? '#059669' : '#CBD5E1',
            transform: `translateX(${r2(lerp(10, 0, checkT))}px)`,
          }}
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-6 h-6 text-emerald-700" />
              <span className="text-[19px] font-black text-slate-900">Güvenilir Ders Kaynağı</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-extrabold">
              Doğrulandı
            </span>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5">
            <div className="text-[14px] font-extrabold text-emerald-900">Düzeltilmiş Doğru Bilgi</div>
            <div className="text-[19px] font-black text-slate-900 mt-2 leading-snug">
              Ay bir ışık kaynağı değildir; Güneş&apos;ten aldığı ışığı yansıtır.
            </div>
          </div>

          <div className="text-[15px] font-bold text-slate-700">
            Görsellerde ise istenen tüm ayrıntıların eksiksiz olduğunu kontrol ederiz.
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 26 — Birinci Yanılgı: Yapay Zekâ Her Zaman Doğrudur (knowledge-challenge) */
export function Scene26AiAccuracyMyth(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mythT = easeOutCubic(cueProgress(props, 'yüzde yüz doğru', 0.15, 0.48, 0.9));
  const factT = easeInOutCubic(cueProgress(props, 'var olmayan bilgileri', 0.48, 0.88, 1.0));
  useSceneSfx(factT > 0.35, props.isPlaying, 'wrong', 0.16);

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yanılgı 1: Her Zaman Doğru mu?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          Yanılgı 1: %100 Doğru mu?
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="Birinci Yanılgı: Yapay Zekâ Her Zaman Doğrudur"
      title="Birinci Yanılgı: Her Zaman Doğru mudur?"
      rightTag="Yanılgı Giderme"
      caption="İnsan verileriyle eğitildiği için önyargılı veya hatalı bilgiler üretebilir."
    >
      <div className="absolute left-[64px] right-[64px] top-[150px] h-[406px] grid grid-cols-2 gap-7">
        {/* Myth */}
        <div
          className="rounded-2xl bg-white border-2 border-rose-200 shadow-md p-6 flex flex-col justify-between"
          style={{ transform: `translateY(${r2(lerp(6, 0, mythT))}px)` }}
        >
          <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-900 text-[15px] font-black self-start">
            YAYGIN YANILGI
          </span>
          <div className="text-[26px] font-black text-slate-900 leading-snug">
            &ldquo;Yapay zekâ her zaman %100 doğru ve tarafsız sonuç verir.&rdquo;
          </div>
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-rose-700 shrink-0" />
            <span className="text-[16px] font-bold text-rose-950">
              Kendinden emin görünmesi doğru olduğu anlamına gelmez.
            </span>
          </div>
        </div>

        {/* Reality */}
        <div
          className="rounded-2xl bg-white border-2 shadow-lg p-6 flex flex-col justify-between"
          style={{
            borderColor: factT > 0.3 ? '#059669' : '#CBD5E1',
            transform: `translateY(${r2(lerp(8, 0, factT))}px)`,
          }}
        >
          <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-black self-start">
            GERÇEK
          </span>
          <div className="space-y-3">
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[17px] font-bold text-slate-900">
              • İnsan verileriyle eğitildiği için önyargı taşıyabilir.
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[17px] font-bold text-slate-900">
              • Gerçekte var olmayan bilgileri doğruymuş gibi sunabilir.
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[17px] font-black text-emerald-950">
            Çözüm: Bilgileri güvenilir kaynaklardan teyit et!
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/** SAHNE 27 — İkinci Yanılgı: Yapay Zekâ İnsan Yaratıcılığının Yerini Alır (spatial-transformation) */
export function Scene27HumanCreativityMyth(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const promptT = easeOutCubic(cueProgress(props, 'komutu yazan', 0.2, 0.55, 0.9));
  const controlT = easeInOutCubic(cueProgress(props, 'destekleyen bir araçtır', 0.55, 0.88, 0.9));
  useSceneSfx(controlT > 0.35, props.isPlaying, 'correct', 0.18);

  const nodes = [
    { step: '1. Karar ve Fikir', owner: 'İnsan', desc: 'Konuyu ve amacı belirler', Icon: UserCheck, color: '#0284C7', bg: '#E0F2FE' },
    { step: '2. Taslak Üretimi', owner: 'Yapay Zekâ', desc: 'Yardımcı taslak hazırlar', Icon: Sparkles, color: '#0D9488', bg: '#CCFBF1' },
    { step: '3. Denetim ve Son Hâl', owner: 'İnsan', desc: 'İnceler, değiştirir ve onaylar', Icon: CheckCircle2, color: '#059669', bg: '#D1FAE5' },
  ];

  if (thumbnail) {
    return (
      <BilisimStage ariaLabel="Yanılgı 2: Yaratıcılık Kimde?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[28px] font-black text-slate-900">
          İnsan Yaratıcılığı + Destekleyici Araç
        </div>
      </BilisimStage>
    );
  }

  return (
    <BilisimStage
      ariaLabel="İkinci Yanılgı: Yapay Zekâ İnsan Yaratıcılığının Yerini Alır"
      title="İkinci Yanılgı: Yaratıcılığın Yerini Alır mı?"
      rightTag="İnsan Denetimi"
      caption="Yapay zekâ insan yaratıcılığının yerini almaz; onu destekleyen bir araçtır."
    >
      <div className="absolute left-[64px] right-[64px] top-[154px] h-[396px] grid grid-cols-3 gap-6">
        {nodes.map((n, idx) => {
          const Icon = n.Icon;
          const active = idx === 0 ? promptT > 0.1 : idx === 1 ? promptT > 0.45 : controlT > 0.3;
          return (
            <div
              key={n.step}
              className="rounded-2xl bg-white border-2 p-6 shadow-md flex flex-col justify-between"
              style={{
                borderColor: active ? n.color : '#CBD5E1',
                transform: `translateY(${r2(active ? -6 : 0)}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-3.5 py-1 rounded-full text-[14px] font-black"
                  style={{ backgroundColor: n.bg, color: '#0F172A' }}
                >
                  {n.owner}
                </span>
                <Icon className="w-7 h-7" style={{ color: n.color }} />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">{n.step}</div>
                <div className="text-[17px] font-semibold text-slate-700 mt-2">{n.desc}</div>
              </div>
              <div className="rounded-full bg-slate-100 overflow-hidden" style={{ height: 10 }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: active ? '100%' : '35%',
                    backgroundColor: n.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}
