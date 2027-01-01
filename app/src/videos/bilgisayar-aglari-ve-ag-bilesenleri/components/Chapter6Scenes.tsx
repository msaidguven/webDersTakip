'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { PALETTE } from '../data';
import { clamp01 } from '../sceneUtils';
import { ModemRouterIllustration } from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 6: Ağlar Hakkında Bilgi Toplama, Doğrulama ve Çıkarım
 * İllüstrasyonlu araştırma -> görsel iddia doğrulama -> modem LED ve ağ teşhis çıkarımı.
 */
export function Chapter6Scenes({ cue, progress, frame }: Props) {
  const t = clamp01(progress);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const isQuestions = cue === 'questions';
  const isFactcheck = cue === 'factcheck';
  const isInference = cue === 'inference';

  const headline = isQuestions
    ? 'İyi Soru Sor, Güvenilir Kaynak Kullan'
    : isFactcheck
      ? 'İnternetteki Her Bilgi Doğru Değildir'
      : 'Bilgilerden Mantıksal Çıkarım Yap';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        padding: 'clamp(6px, 1.8cqw, 22px) clamp(10px, 3cqw, 38px)',
        background: `radial-gradient(ellipse at 50% 25%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`,
        color: PALETTE.ink,
      }}
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div>
          <div
            className="inline-flex items-center gap-1.5 rounded-full font-extrabold uppercase tracking-wider"
            style={{
              padding: 'clamp(2px, 0.35cqw, 4px) clamp(6px, 1cqw, 12px)',
              marginBottom: 'clamp(2px, 0.45cqw, 6px)',
              fontSize: 'clamp(6px, 0.95cqw, 12px)',
              background: PALETTE.surface,
              border: `1.5px solid ${PALETTE.amber}`,
              color: PALETTE.amber,
            }}
          >
            Bölüm 06 · Bilgi Toplama ve Doğrulama
          </div>
          <h2
            className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(11px, 3cqw, 36px)' }}
          >
            {headline}
          </h2>
        </div>

        <div
          className="rounded-lg font-bold border shadow-sm"
          style={{
            padding: 'clamp(2px, 0.6cqw, 8px) clamp(6px, 1.1cqw, 14px)',
            fontSize: 'clamp(6px, 1.1cqw, 13.5px)',
            background: PALETTE.surface,
            borderColor: PALETTE.border,
            color: PALETTE.inkSoft,
          }}
        >
          {isQuestions
            ? 'Basılı kitaplar, güvenilir siteler ve alan uzmanları.'
            : isFactcheck
              ? 'İddiaları kanıtlarla ve farklı kaynaklarla kontrol et.'
              : 'Sebep-sonuç kurarak sorunun kaynağını adım adım bul.'}
        </div>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        {/* 1. SORU SORMA VE KAYNAKLAR */}
        {isQuestions && (
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              className="rounded-2xl p-5 border-2 flex flex-col gap-3 shadow-sm"
              style={{ background: PALETTE.surface, borderColor: PALETTE.amber }}
            >
              <div className="flex items-center gap-2.5">
                <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
                  <circle cx="18" cy="18" r="16" fill="#FEF3C7" stroke={PALETTE.amber} strokeWidth="2.5" />
                  <circle cx="16" cy="16" r="6" fill="none" stroke={PALETTE.amber} strokeWidth="2.5" />
                  <line x1="20.5" y1="20.5" x2="25" y2="25" stroke={PALETTE.amber} strokeWidth="2.8" strokeLinecap="round" />
                </svg>
                <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: PALETTE.amber }}>
                  Odaklanmış Araştırma Soruları
                </div>
              </div>
              <div
                className="rounded-xl px-4 py-3 font-extrabold text-base sm:text-lg border"
                style={{ background: '#FEF3C7', borderColor: PALETTE.amber, color: PALETTE.ink }}
              >
                “Modem olmadan kablosuz ağ çalışır mı?”
              </div>
              <div
                className="rounded-xl px-4 py-3 font-extrabold text-base sm:text-lg border"
                style={{ background: '#FEF3C7', borderColor: PALETTE.amber, color: PALETTE.ink }}
              >
                “Bir bileşen bozulursa veri nasıl etkilenir?”
              </div>
            </div>

            <div
              className="rounded-2xl p-5 border-2 flex flex-col gap-3 shadow-sm"
              style={{ background: PALETTE.surface, borderColor: PALETTE.teal }}
            >
              <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: PALETTE.teal }}>
                Güvenilir Bilgi Kaynakları
              </div>
              {[
                { label: 'Basılı Kaynaklar (Kitap / Ansiklopedi)', icon: 'book' },
                { label: 'Güvenilir Web Siteleri', icon: 'web' },
                { label: 'Alan Uzmanları', icon: 'expert' },
              ].map((src, idx) => (
                <div
                  key={src.label}
                  className="rounded-xl px-4 py-2.5 font-bold text-sm sm:text-base flex items-center gap-3 border transition-colors duration-300"
                  style={{
                    background: t >= idx * 0.2 ? '#CCFBF1' : '#E2E8F0',
                    borderColor: PALETTE.teal,
                    color: PALETTE.ink,
                  }}
                >
                  <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
                    <circle cx="16" cy="16" r="15" fill={PALETTE.teal} />
                    {src.icon === 'book' && (
                      <path d="M9 10 H15 V22 H9 Z M17 10 H23 V22 H17 Z" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeLinejoin="round" />
                    )}
                    {src.icon === 'web' && (
                      <g fill="none" stroke="#F8FAFC" strokeWidth="2">
                        <circle cx="16" cy="16" r="7" />
                        <line x1="9" y1="16" x2="23" y2="16" />
                        <ellipse cx="16" cy="16" rx="3.2" ry="7" />
                      </g>
                    )}
                    {src.icon === 'expert' && (
                      <g fill="#F8FAFC">
                        <circle cx="16" cy="12" r="4" />
                        <path d="M 9 23 Q 16 17 23 23" fill="none" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
                      </g>
                    )}
                  </svg>
                  {src.label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. DOĞRULUK KONTROLÜ (EFSANE ÇÜRÜTME) */}
        {isFactcheck && (
          <div className="w-full max-w-5xl flex flex-col gap-4">
            {[
              {
                claim: '“Bilgisayar ağı kurmak için mutlaka internet gereklidir.”',
                truth: 'YANLIŞ — Bilgisayarlar internet olmadan da yerel ağ kurup dosya ve yazıcı paylaşabilir.',
                showAt: 0.08,
                icon: 'lan',
              },
              {
                claim: '“Kablosuz ağlarda hiçbir donanım kullanılmaz.”',
                truth: 'YANLIŞ — Kablosuz ağlarda da kablosuz ağ adaptörü ve modem gibi fiziksel aygıtlar vardır.',
                showAt: 0.38,
                icon: 'modem',
              },
            ].map((item) => {
              const verified = t >= item.showAt;
              return (
                <div
                  key={item.claim}
                  className="rounded-2xl p-5 border-2 grid grid-cols-1 md:grid-cols-2 gap-4 items-center shadow-sm"
                  style={{
                    background: PALETTE.surface,
                    borderColor: verified ? PALETTE.coral : PALETTE.border,
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="px-2.5 py-1 rounded-lg text-xs font-black shrink-0"
                      style={{ background: PALETTE.coral, color: PALETTE.inkLight }}
                    >
                      İDDİA
                    </span>
                    <p
                      className="font-extrabold text-base sm:text-lg leading-snug"
                      style={{
                        color: PALETTE.ink,
                        textDecoration: verified ? 'line-through' : 'none',
                      }}
                    >
                      {item.claim}
                    </p>
                  </div>
                  <div
                    className="rounded-xl px-4 py-3 font-bold text-sm sm:text-base border-2 flex items-center gap-3"
                    style={{
                      background: verified ? '#DCFCE7' : '#E2E8F0',
                      borderColor: verified ? PALETTE.green : PALETTE.border,
                      color: '#14532D',
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                      style={{ background: verified ? PALETTE.green : '#64748B', color: '#FFFFFF' }}
                    >
                      {verified ? '✓' : '?'}
                    </span>
                    <span>{verified ? item.truth : 'Doğruluk kontrolü yapılıyor...'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3. ÇIKARIM YAPMA (SOMUT TEŞHİS İLLÜSTRASYONLU) */}
        {isInference && (
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Durum 1: Modem LED kontrolü */}
            <div
              className="rounded-2xl p-5 border-2 flex flex-col gap-3 shadow-sm"
              style={{ background: PALETTE.surface, borderColor: PALETTE.cyan }}
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-black uppercase" style={{ background: PALETTE.cyan, color: PALETTE.inkLight }}>
                  Durum 1
                </div>
                <span className="text-xs font-bold" style={{ color: PALETTE.coral }}>Kırmızı LED Uyarısı</span>
              </div>
              <h3 className="font-extrabold text-xl" style={{ color: PALETTE.ink }}>
                Evde İnternet Kesildi
              </h3>
              <svg viewBox="0 0 360 112" className="w-full h-24" aria-hidden="true">
                <ModemRouterIllustration
                  x={180}
                  y={66}
                  scale={0.88}
                  accent={PALETTE.cyan}
                  ledWarningIndex={2}
                  showWifi={false}
                  waveTime={timeSec}
                  title="MODEM"
                />
              </svg>
              <div
                className="rounded-xl px-4 py-3 font-extrabold text-sm sm:text-base border-2 mt-auto"
                style={{ background: '#E0F2FE', borderColor: PALETTE.cyan, color: PALETTE.ink }}
              >
                Çıkarım: İlk olarak modemin durum ışıklarını kontrol et!
              </div>
            </div>

            {/* Durum 2: 3 noktalı hız kontrol zinciri */}
            <div
              className="rounded-2xl p-5 border-2 flex flex-col gap-3 shadow-sm"
              style={{ background: PALETTE.surface, borderColor: PALETTE.indigo }}
            >
              <div className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-black uppercase" style={{ background: PALETTE.indigo, color: PALETTE.inkLight }}>
                Durum 2
              </div>
              <h3 className="font-extrabold text-xl" style={{ color: PALETTE.ink }}>
                Veri İletimi Yavaşladı
              </h3>
              <div className="grid grid-cols-3 gap-2 my-2">
                {[
                  { label: 'Ağ Kartı', icon: 'NIC' },
                  { label: 'Kablo', icon: '━━' },
                  { label: 'Sunucu', icon: '≡' },
                ].map((step) => (
                  <div
                    key={step.label}
                    className="rounded-xl py-3 px-2 border-2 text-center"
                    style={{ background: '#EEF2FF', borderColor: PALETTE.indigo }}
                  >
                    <div className="text-base font-black" style={{ color: PALETTE.indigo }}>
                      {step.icon}
                    </div>
                    <div className="text-xs font-extrabold mt-0.5" style={{ color: PALETTE.ink }}>
                      {step.label}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="rounded-xl px-4 py-3 font-extrabold text-sm sm:text-base border-2 mt-auto"
                style={{ background: '#E0E7FF', borderColor: PALETTE.indigo, color: PALETTE.ink }}
              >
                Çıkarım: Ağ kartı, kablo ve sunucu yoğunluğunu da incele!
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
