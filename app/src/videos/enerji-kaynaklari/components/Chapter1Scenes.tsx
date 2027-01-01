'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import {
  CinematicCameraLayer,
  hasReachedPhrase,
  phraseProgress,
} from '@/app/src/video-core/motion';
import { getCueProgress, pop, wave } from '../sceneUtils';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/**
 * Sahne 1.1: Oluşum Hızı vs. Tüketim Hızı
 * Yer altı jeolojik katman kesiti üzerinde milyonlarca yıllık yavaş oluşum ile
 * hızla boşalan rezerv göstergesini yan yana karşılaştırır.
 */
export function TimescaleScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-time-1', 'c1-time-2');
  const t = frame.currentTimeSec;
  const millionHighlight = hasReachedPhrase(frame, 'milyonlarca yıl', 0.62);
  const reserveLevel = Math.max(0.18, 0.92 - pop(p, 0.12, 0.92) * 0.72);
  const slowHand = (t * 8) % 360;
  const fastHand = (t * 150) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 20% 25%, #EDE9E0 0%, #D9DEE5 52%, #C9D3DF 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="warm" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Yenilenemeyen Enerji
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Oluşum Hızı ve Tüketim Hızı
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.045}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="ekStrataTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65A30D" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </linearGradient>
            <linearGradient id="ekStrataMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="100%" stopColor="#713F12" />
            </linearGradient>
            <linearGradient id="ekStrataDeep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>

          {/* SOL PANEL: Jeolojik katman kesiti & yavaş oluşum saati */}
          <g transform="translate(68 38)">
            <rect x="0" y="0" width="540" height="456" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.5" />

            {/* Katmanlı yer kesiti */}
            <clipPath id="strataClip">
              <rect x="24" y="138" width="492" height="232" rx="16" />
            </clipPath>
            <g clipPath="url(#strataClip)">
              {/* Gökyüzü bandı */}
              <rect x="24" y="138" width="492" height="46" fill="#CBD5E1" />
              {/* Çim/toprak */}
              <rect x="24" y="184" width="492" height="32" fill="url(#ekStrataTop)" />
              {/* Tortul katman */}
              <path d="M 24 216 Q 180 206 320 220 T 516 212 L 516 286 L 24 286 Z" fill="url(#ekStrataMid)" />
              {/* Derin fosil yatak */}
              <path d="M 24 286 Q 190 274 360 292 T 516 280 L 516 370 L 24 370 Z" fill="url(#ekStrataDeep)" />
              {/* Kömür & petrol cepleri */}
              <ellipse cx="155" cy="330" rx="58" ry="18" fill="#0F172A" />
              <ellipse cx="365" cy="336" rx="76" ry="19" fill="#0F172A" />
              <ellipse cx="265" cy="310" rx="34" ry="10" fill="#334155" />
              {/* Tortul çizgileri */}
              <path d="M 40 245 Q 200 236 390 250" stroke="#FDE68A" strokeOpacity="0.28" strokeWidth="2" fill="none" />
              <path d="M 40 266 Q 230 258 490 270" stroke="#FDE68A" strokeOpacity="0.22" strokeWidth="2" fill="none" />
              {/* Basınç okları */}
              {[130, 270, 410].map((px) => (
                <g key={px} transform={`translate(${px} ${225 + wave(t, 0.5, px * 0.01) * 4})`}>
                  <line x1="0" y1="0" x2="0" y2="38" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="2.5" />
                  <polygon points="-6,36 6,36 0,46" fill="#F8FAFC" fillOpacity="0.7" />
                </g>
              ))}
            </g>
            <rect x="24" y="138" width="492" height="232" rx="16" fill="none" stroke="#334155" strokeWidth="2" />

            {/* Yavaş jeolojik saat */}
            <g transform="translate(76 76)">
              <circle r="38" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.5" />
              <line x1="0" y1="0" x2={Math.sin((slowHand * Math.PI) / 180) * 24} y2={-Math.cos((slowHand * Math.PI) / 180) * 24} stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="12" y2="10" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
              <circle r="4" fill="#92400E" />
            </g>
            <text x="132" y="68" fill="#92400E" fontSize="14" fontWeight="800" letterSpacing="1.2">OLUŞUM HIZI</text>
            <text x="132" y="96" fill="#0F172A" fontSize="24" fontWeight="900">Son Derece Yavaş</text>

            {/* Alt etiket rozeti */}
            <rect
              x="76"
              y="388"
              width="388"
              height="46"
              rx="14"
              fill={millionHighlight ? '#FEF3C7' : '#E2E8F0'}
              stroke={millionHighlight ? '#D97706' : '#64748B'}
              strokeWidth="2.4"
            />
            <text x="270" y="417" textAnchor="middle" fill={millionHighlight ? '#92400E' : '#1E293B'} fontSize="17" fontWeight="800">
              Yeniden oluşması: Milyonlarca yıl
            </text>
          </g>

          {/* ORTA KARŞILAŞTIRMA OKU */}
          <g transform="translate(640 265)">
            <circle r="34" fill="#0F172A" />
            <text y="7" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="900">&lt;&lt;</text>
          </g>

          {/* SAĞ PANEL: Hızlı tüketim & tükenen rezerv deposu */}
          <g transform="translate(672 38)">
            <rect x="0" y="0" width="540" height="456" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.5" />

            {/* Hızlı kronometre */}
            <g transform="translate(76 76)">
              <circle r="38" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3.5" />
              <line x1="0" y1="0" x2={Math.sin((fastHand * Math.PI) / 180) * 26} y2={-Math.cos((fastHand * Math.PI) / 180) * 26} stroke="#991B1B" strokeWidth="3.5" strokeLinecap="round" />
              <circle r="4" fill="#991B1B" />
            </g>
            <text x="132" y="68" fill="#B91C1C" fontSize="14" fontWeight="800" letterSpacing="1.2">TÜKETİM HIZI</text>
            <text x="132" y="96" fill="#0F172A" fontSize="24" fontWeight="900">Çok Hızlı Azalır</text>

            {/* Rezerv silindiri + çıkış borusu */}
            <g transform="translate(96 150)">
              {/* Silindir gövde */}
              <rect x="0" y="0" width="210" height="214" rx="18" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
              {/* Doluluk seviyesi */}
              <clipPath id="reserveClip">
                <rect x="6" y="6" width="198" height="202" rx="14" />
              </clipPath>
              <g clipPath="url(#reserveClip)">
                <rect
                  x="0"
                  y={214 - 206 * reserveLevel}
                  width="210"
                  height={206 * reserveLevel}
                  fill="#334155"
                />
                <ellipse
                  cx="105"
                  cy={214 - 206 * reserveLevel}
                  rx="105"
                  ry="8"
                  fill="#64748B"
                />
              </g>

              {/* Ölçek çizgileri */}
              {[0.25, 0.5, 0.75].map((lv) => (
                <line
                  key={lv}
                  x1="12"
                  y1={214 - 206 * lv}
                  x2="42"
                  y2={214 - 206 * lv}
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
              ))}

              {/* Yüzde etiketi (opak kutuda) */}
              <rect x="60" y="84" width="90" height="40" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
              <text x="105" y="110" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">
                %{Math.round(reserveLevel * 100)}
              </text>

              {/* Çıkış borusu ve akan damlalar */}
              <path d="M 210 176 L 315 176 L 315 202 L 210 202 Z" fill="#475569" stroke="#1E293B" strokeWidth="2" />
              {[0, 1, 2].map((i) => {
                const dx = ((t * 95 + i * 36) % 100);
                return (
                  <circle
                    key={i}
                    cx={218 + dx}
                    cy={189}
                    r="5.5"
                    fill="#F59E0B"
                  />
                );
              })}
              {/* Küçük fabrika çıkışı */}
              <rect x="308" y="112" width="54" height="92" rx="6" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
              <rect x="322" y="64" width="22" height="50" fill="#475569" stroke="#1E293B" strokeWidth="2" />
              <circle cx={333 + wave(t, 0.8) * 6} cy="48" r="10" fill="#94A3B8" fillOpacity="0.7" />
              <circle cx={346 + wave(t, 0.7, 0.5) * 8} cy="30" r="13" fill="#94A3B8" fillOpacity="0.55" />
            </g>

            {/* Alt etiket rozeti */}
            <rect x="76" y="388" width="388" height="46" rx="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
            <text x="270" y="417" textAnchor="middle" fill="#991B1B" fontSize="17" fontWeight="800">
              Sonuç: Kullanıldıkça tükenir
            </text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 1.2: Fosil Yakıtlar ve Nükleer Enerji
 * Kömür vagonu, petrol sondaj kulesi, doğal gaz hattı ve atom çekirdeği fisyonu.
 */
export function NonRenewableSourcesScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-src-1', 'c1-src-2');
  const t = frame.currentTimeSec;
  const nuclearFocus = phraseProgress(frame, 'nükleer', 0.52, 0.9, 0.8);
  const split = pop(nuclearFocus, 0.1, 0.85) * 26;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #ECEFF4 0%, #D9E1EB 55%, #C6D1DE 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Yenilenemeyen Kaynaklar
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Fosil Yakıtlar ve Nükleer Enerji
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="pan-right"
        panXFrom={10}
        panXTo={-10}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Grup çerçevesi: Fosil Yakıtlar */}
          <rect x="44" y="42" width="760" height="452" rx="24" fill="#F8FAFC" fillOpacity="0.72" stroke="#475569" strokeOpacity="0.3" strokeWidth="2.5" strokeDasharray="10 8" />
          <rect x="274" y="22" width="300" height="38" rx="19" fill="#334155" />
          <text x="424" y="46" textAnchor="middle" fill="#F8FAFC" fontSize="14.5" fontWeight="800" letterSpacing="1.2">FOSİL YAKITLAR (3 TÜR)</text>

          {/* 1. KÖMÜR */}
          <g transform="translate(174 282)">
            <rect x="-108" y="-176" width="216" height="352" rx="20" fill="#F8FAFC" stroke="#475569" strokeWidth="2.6" />
            {/* Ray & vagon */}
            <line x1="-88" y1="74" x2="88" y2="74" stroke="#64748B" strokeWidth="4" />
            <g transform={`translate(${wave(t, 0.25) * 6} 0)`}>
              {/* Kömür parçaları */}
              <polygon points="-58,-4 -36,-38 -6,-26 14,-44 48,-24 60,-4" fill="#1E293B" />
              <polygon points="-32,-12 -14,-30 12,-20 26,-34 38,-12" fill="#334155" />
              {/* Vagon gövdesi */}
              <path d="M -70 -6 L 70 -6 L 56 48 L -56 48 Z" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="-36" cy="58" r="14" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
              <circle cx="36" cy="58" r="14" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
            </g>
            <text y="114" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Kömür</text>
            <text y="140" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">Katı fosil yakıt</text>
          </g>

          {/* 2. PETROL */}
          <g transform="translate(424 282)">
            <rect x="-108" y="-176" width="216" height="352" rx="20" fill="#F8FAFC" stroke="#B45309" strokeWidth="2.6" />
            {/* Sondaj kulesi (atbaşı pompası) */}
            <rect x="-78" y="62" width="156" height="14" rx="4" fill="#475569" />
            <polygon points="-36,62 0,-28 36,62" fill="none" stroke="#334155" strokeWidth="4" />
            <line x1="-22" y1="22" x2="22" y2="22" stroke="#334155" strokeWidth="3" />
            {/* Hareketli kol */}
            <g transform={`translate(0 -28) rotate(${wave(t, 0.35) * 14})`}>
              <line x1="-58" y1="0" x2="58" y2="0" stroke="#B45309" strokeWidth="7" strokeLinecap="round" />
              <path d="M 48 -14 C 66 -12, 70 12, 54 18 Z" fill="#1E293B" />
            </g>
            {/* Damlalar */}
            <path d="M 60 22 C 70 36, 70 50, 60 54 C 50 50, 50 36, 60 22 Z" fill="#0F172A" transform={`translate(0 ${((t * 32) % 18)})`} />
            <text y="114" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Petrol</text>
            <text y="140" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">Sıvı fosil yakıt</text>
          </g>

          {/* 3. DOĞAL GAZ */}
          <g transform="translate(674 282)">
            <rect x="-108" y="-176" width="216" height="352" rx="20" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.6" />
            {/* Boru hattı & mavi alev */}
            <path d="M -82 54 L 82 54" stroke="#475569" strokeWidth="14" strokeLinecap="round" />
            <rect x="-20" y="16" width="40" height="38" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <g transform={`translate(0 12) scale(${1 + wave(t, 2.2) * 0.06})`}>
              <path d="M 0 -76 C 32 -38, 36 -4, 0 0 C -36 -4, -32 -38, 0 -76 Z" fill="#0284C7" />
              <path d="M 0 -48 C 16 -24, 18 -4, 0 0 C -18 -4, -16 -24, 0 -48 Z" fill="#7DD3FC" />
            </g>
            <text y="114" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Doğal Gaz</text>
            <text y="140" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">Gaz fosil yakıt</text>
          </g>

          {/* 4. NÜKLEER ENERJİ (Ayrı grup) */}
          <g transform="translate(1038 268)">
            <rect
              x="-192"
              y="-208"
              width="384"
              height="416"
              rx="24"
              fill={nuclearFocus > 0.2 ? '#FEF3C7' : '#F8FAFC'}
              stroke="#7C3AED"
              strokeWidth={nuclearFocus > 0.2 ? 4 : 3}
            />
            <rect x="-124" y="-228" width="248" height="38" rx="19" fill="#7C3AED" />
            <text y="-204" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="800" letterSpacing="1.2">ATOM ÇEKİRDEĞİ</text>

            {/* Yörüngeler */}
            <ellipse cx="0" cy="-22" rx="122" ry="44" fill="none" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="2.5" transform="rotate(-24 0 -22)" />
            <ellipse cx="0" cy="-22" rx="122" ry="44" fill="none" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="2.5" transform="rotate(24 0 -22)" />

            {/* Bölünen çekirdek */}
            <g transform="translate(0 -22)">
              {/* Gelen nötron */}
              <circle cx={-125 + ((t * 95) % 90)} cy="0" r="8" fill="#0F172A" />
              {/* İki çekirdek parçası */}
              <g transform={`translate(${-split} ${-split * 0.2})`}>
                <circle r="28" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.5" />
                <circle cx="-8" cy="-8" r="9" fill="#C4B5FD" />
                <circle cx="9" cy="6" r="8" fill="#DDD6FE" />
              </g>
              <g transform={`translate(${split} ${split * 0.2})`}>
                <circle r="24" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
                <circle cx="-7" cy="-5" r="8" fill="#FDE68A" />
                <circle cx="8" cy="7" r="7" fill="#FEF3C7" />
              </g>
              {/* Enerji ışıması */}
              {nuclearFocus > 0.2 && (
                <circle r={42 + wave(t, 1.5) * 10} fill="none" stroke="#D97706" strokeWidth="3" strokeDasharray="6 8" opacity={nuclearFocus} />
              )}
            </g>

            <text y="98" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900">Nükleer Enerji</text>
            <text y="128" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="700">Çekirdeğin bölünmesiyle elde edilir</text>
            <rect x="-136" y="148" width="272" height="40" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
            <text y="173" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="800">Fosil değil ama yenilenemeyen</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 1.3: Sera Etkisi ve Karbon Ayak İzi
 * Kontrollü mat arduvaz atmosfer kubbesi — Güneş ışınlarının geri sekip
 * CO₂, H₂O ve CH₄ tabakasında tutulması ve karbon ayak izi ölçeği.
 */
export function GreenhouseScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-gh-1', 'c1-gh-2', 'c1-gh-3');
  const t = frame.currentTimeSec;
  const footprintActive = hasReachedPhrase(frame, 'karbon ayak izi', 0.68);
  const meterFill = Math.min(0.92, 0.28 + pop(p, 0.15, 0.95) * 0.62);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 35% 20%, #2C3E52 0%, #1E293B 62%, #172130 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="dark" />

      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)', color: '#FBBF24' }}
        >
          Çevresel Etkiler
        </div>
        <h3
          className="font-black leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw', color: '#F8FAFC' }}
        >
          Sera Etkisi ve Karbon Ayak İzi
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.04}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Atmosfer & Sera Gazı Kubbesi */}
          <path
            d="M 40 430 Q 470 40 900 430"
            fill="none"
            stroke="#F59E0B"
            strokeOpacity="0.45"
            strokeWidth="28"
          />
          <path
            d="M 40 430 Q 470 40 900 430"
            fill="none"
            stroke="#FDE68A"
            strokeOpacity="0.55"
            strokeWidth="3"
            strokeDasharray="12 10"
          />

          {/* Güneş */}
          <g transform="translate(150 96)">
            <circle r={48 + wave(t, 0.5) * 4} fill="#F59E0B" fillOpacity="0.3" />
            <circle r="32" fill="#FBBF24" />
            <circle r="20" fill="#FEF3C7" />
          </g>

          {/* Gelen güneş ışını */}
          <path
            d="M 188 122 L 450 408"
            stroke="#FDE047"
            strokeWidth="5"
            strokeDasharray="14 10"
            strokeDashoffset={-t * 68}
          />
          <polygon points="448,406 432,400 444,386" fill="#FDE047" />

          {/* Yüzeyden yansıyıp sera tabakasında hapsolan kızılötesi ışın */}
          <path
            d="M 465 408 L 620 218 L 710 408"
            fill="none"
            stroke="#F97316"
            strokeWidth="5"
            strokeDasharray="12 9"
            strokeDashoffset={-t * 58}
          />
          <polygon points="620,218 606,232 626,236" fill="#F97316" />
          <polygon points="710,408 696,392 714,388" fill="#F97316" />

          {/* Yer yüzeyi ve fabrika/şehir */}
          <rect x="40" y="420" width="860" height="82" rx="14" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <rect x="40" y="410" width="860" height="18" rx="6" fill="#475569" />

          {/* Küçük fabrika bacaları */}
          <g transform="translate(220 410)">
            <rect x="-46" y="-56" width="92" height="56" rx="4" fill="#64748B" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="-26" y="-110" width="20" height="56" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="12" y="-96" width="18" height="42" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
          </g>

          {/* Sera gazı rozetleri (CO2, H2O, CH4) */}
          {[
            { x: 315, y: 205, label: 'CO₂', sub: 'Karbondioksit', c: '#F59E0B' },
            { x: 485, y: 145, label: 'H₂O', sub: 'Su Buharı', c: '#38BDF8' },
            { x: 675, y: 200, label: 'CH₄', sub: 'Metan', c: '#FB7185' },
          ].map((g, idx) => (
            <g
              key={g.label}
              transform={`translate(${g.x} ${g.y + wave(t, 0.45, idx * 1.1) * 7})`}
            >
              <rect x="-68" y="-30" width="136" height="60" rx="16" fill="#0F172A" stroke={g.c} strokeWidth="2.8" />
              <text y="-2" textAnchor="middle" fill={g.c} fontSize="20" fontWeight="900">{g.label}</text>
              <text y="18" textAnchor="middle" fill="#E2E8F0" fontSize="12.5" fontWeight="700">{g.sub}</text>
            </g>
          ))}

          {/* Isı tutulma etiketi */}
          <rect x="406" y="314" width="340" height="44" rx="12" fill="#7C2D12" stroke="#FB923C" strokeWidth="2.2" />
          <text x="576" y="341" textAnchor="middle" fill="#FFEDD5" fontSize="14.5" fontWeight="800">
            Isı atmosferde tutulur → Küresel ısınma
          </text>

          {/* SAĞ PANEL: Karbon Ayak İzi Ölçeği */}
          <g transform="translate(946 48)">
            <rect
              x="0"
              y="0"
              width="290"
              height="444"
              rx="24"
              fill="#F8FAFC"
              stroke={footprintActive ? '#F59E0B' : '#94A3B8'}
              strokeWidth={footprintActive ? 4 : 2.5}
            />
            <text x="145" y="46" textAnchor="middle" fill="#B45309" fontSize="13.5" fontWeight="800" letterSpacing="1.2">
              ÖLÇÜM KAVRAMI
            </text>
            <text x="145" y="78" textAnchor="middle" fill="#0F172A" fontSize="23" fontWeight="900">
              Karbon Ayak İzi
            </text>

            {/* Stilize ayak izi + CO2 seviye çubuğu */}
            <g transform="translate(96 150)">
              <ellipse cx="49" cy="84" rx="34" ry="52" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
              <circle cx="22" cy="18" r="10" fill="#334155" />
              <circle cx="42" cy="10" r="10" fill="#334155" />
              <circle cx="62" cy="12" r="9.5" fill="#334155" />
              <circle cx="79" cy="22" r="8.5" fill="#334155" />
              <clipPath id="footClip">
                <ellipse cx="49" cy="84" rx="31" ry="49" />
              </clipPath>
              <g clipPath="url(#footClip)">
                <rect
                  x="10"
                  y={136 - 104 * meterFill}
                  width="80"
                  height={104 * meterFill}
                  fill="#DC2626"
                  fillOpacity="0.85"
                />
              </g>
              <text x="49" y="90" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="900">CO₂</text>
            </g>

            <rect x="26" y="328" width="238" height="84" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="145" y="358" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="800">
              Tüm sera gazlarının
            </text>
            <text x="145" y="380" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="800">
              CO₂ cinsinden karşılığı
            </text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}
