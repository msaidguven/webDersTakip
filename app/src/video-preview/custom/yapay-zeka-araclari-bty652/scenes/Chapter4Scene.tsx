import React from 'react';
import {
  Zap,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Lightbulb,
  Wrench,
  Clock,
  Smile,
  Target,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { ChapterBumper } from '../components/ChapterBumper';
import { QuizSceneShell } from '../components/QuizSceneShell';
import { clamp, easeInOutCubic, easeOutCubic, hasSentenceStarted, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

const ACCENT = '#4f46e5';
const ACCENT_SOFT = '#e0e7ff';
const CORAL = '#e11d48';

export const Chapter4Scene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  if (scene.sceneId === 'ch4-bumper') {
    return (
      <ChapterBumper
        chapterNum={4}
        title="Değerlendirme ve İki Yanılgı"
        accent={ACCENT}
        accentSoft={ACCENT_SOFT}
        progress={sceneProgress}
      />
    );
  }

  if (scene.sceneId === 'ch4-quiz') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#f4f5fd' }}>
        <div className="stage-grid-bg" />
        <QuizSceneShell
          chapterNum={4}
          accent={ACCENT}
          accentSoft={ACCENT_SOFT}
          summaryPoints={[
            'Verimlilik yalnızca hız değil, az düzeltmedir.',
            'İlk çıktı hemen kabul edilmez, doğrulanır.',
            'Önyargı ve uydurma bilgiye karşı kaynak kontrolü şart.',
          ]}
          question="Yapay zekâ bir tarih bilgisini çok ikna edici biçimde yazdıysa ilk ne yapmalısın?"
          answer="Güvenilir ansiklopedi, ders kitabı veya resmî kaynaklardan doğrulamalısın."
          summaryProgress={sentenceCue(scene, 'ch4-q-01', time, 2.2)}
          questionStarted={hasSentenceStarted(scene, 'ch4-q-02', time)}
          isWaiting={isThinkPause}
          pauseRemainingSec={pauseRemainingSec}
          pauseTotalSec={pauseTotalSec}
          answerProgress={sentenceCue(scene, 'ch4-q-03', time, 0.8)}
          time={time}
        />
      </div>
    );
  }

  // ch4-race: Hızlı ama hatalı vs Biraz yavaş ama doğru araç yarışı + düzeltme sayaçları
  if (scene.sceneId === 'ch4-race') {
    const rStart = sentenceCue(scene, 'ch4-ra-02', time, 1.0);
    const rWin = sentenceCue(scene, 'ch4-ra-03', time, 1.0);
    const rLesson = sentenceCue(scene, 'ch4-ra-04', time, 0.9);

    // Üst kulvar: hızlı koşar, düzeltmelerde duraklar
    const raceT = clamp((rStart * 0.55 + rWin * 0.45));
    const sloppyRaw =
      raceT < 0.25 ? raceT * 2.2 :
      raceT < 0.42 ? 0.55 :
      raceT < 0.62 ? 0.55 + (raceT - 0.42) * 0.9 :
      raceT < 0.8 ? 0.73 :
      0.73 + (raceT - 0.8) * 0.5;
    const sloppyPos = clamp(sloppyRaw, 0, 0.84);
    const sloppyFixes = raceT < 0.22 ? 0 : raceT < 0.35 ? 1 : raceT < 0.5 ? 2 : raceT < 0.7 ? 3 : 4;

    // Alt kulvar: sabit ve doğru ilerler, önce bitirir!
    const accuratePos = easeInOutCubic(clamp(raceT * 1.12, 0, 1));

    const criteria = [
      { l: 'Kolaylık', i: Smile },
      { l: 'Süre', i: Clock },
      { l: 'Anlama', i: Target },
      { l: 'Doğruluk', i: CheckCircle2 },
    ];

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f4f5fd 0%, #fff1f2 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        <div style={{ position: 'absolute', top: 72, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>VERİMLİLİK YARIŞI</div>
            <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
              Hız mı, Doğru ve Az Düzeltmeli Sonuç mu?
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {criteria.map((c) => {
              const Icon = c.i;
              return (
                <div key={c.l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ffffff', padding: '7px 12px', borderRadius: 999, border: '1.5px solid #c7d2fe', fontSize: 13, fontWeight: 700, color: '#312e81' }}>
                  <Icon size={15} color={ACCENT} /> {c.l}
                </div>
              );
            })}
          </div>
        </div>

        {/* Yarış Pisti */}
        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            top: 176,
            background: '#ffffff',
            borderRadius: 26,
            padding: '22px 32px',
            border: '2.5px solid #c7d2fe',
            boxShadow: '0 22px 48px rgba(15, 23, 42, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Kulvar 1: Hızlı ama Hatalı */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 800, color: CORAL }}>
                <Zap size={22} /> Hızlı ama Hatalı Araç
              </div>
              <div style={{ background: '#ffe4e6', color: '#9f1239', padding: '6px 14px', borderRadius: 999, fontSize: 15, fontWeight: 800 }}>
                Düzeltme Sayacı: {sloppyFixes}
              </div>
            </div>
            <div style={{ position: 'relative', height: 64, borderRadius: 16, background: '#f1f5f9', border: '2px solid #fecdd3', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: 34, top: 0, bottom: 0, width: 6, background: '#0f172a' }} />
              {/* Düzeltme durak işaretleri */}
              {[24, 48, 66, 80].map((pct) => (
                <div key={pct} style={{ position: 'absolute', left: `${pct}%`, top: 10, bottom: 10, width: 2, background: '#fb7185', opacity: 0.45 }} />
              ))}
              <div
                style={{
                  position: 'absolute',
                  left: `calc(${sloppyPos * 88}% + 10px)`,
                  top: 8,
                  width: 96,
                  height: 48,
                  borderRadius: 14,
                  background: CORAL,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 14,
                  boxShadow: '0 8px 18px rgba(225,29,72,0.28)',
                  transition: 'left 0.25s linear',
                }}
              >
                {sloppyFixes > 0 ? '⚠ Hata' : 'Araç A'}
              </div>
            </div>
          </div>

          {/* Kulvar 2: Biraz Yavaş ama Doğru */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 800, color: '#059669' }}>
                <CheckCircle2 size={22} /> Biraz Yavaş ama Doğru Araç
              </div>
              <div style={{ background: '#d1fae5', color: '#065f46', padding: '6px 14px', borderRadius: 999, fontSize: 15, fontWeight: 800 }}>
                Düzeltme Sayacı: 0
              </div>
            </div>
            <div style={{ position: 'relative', height: 64, borderRadius: 16, background: '#f1f5f9', border: '2px solid #a7f3d0', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: 34, top: 0, bottom: 0, width: 6, background: '#0f172a' }} />
              <div
                style={{
                  position: 'absolute',
                  left: `calc(${accuratePos * 88}% + 10px)`,
                  top: 8,
                  width: 96,
                  height: 48,
                  borderRadius: 14,
                  background: '#059669',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 14,
                  boxShadow: '0 8px 18px rgba(5,150,105,0.28)',
                  transition: 'left 0.25s linear',
                }}
              >
                {accuratePos > 0.92 ? '🏆 Kazandı' : 'Araç B'}
              </div>
            </div>
          </div>
        </div>

        {/* Alt mesaj */}
        <div
          style={{
            position: 'absolute',
            left: 190,
            right: 72,
            top: 504,
            background: '#eef2ff',
            border: `2px solid ${ACCENT}`,
            borderRadius: 18,
            padding: '14px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            opacity: Math.max(0.35, rLesson),
            transform: `translateY(${(1 - rLesson) * 14}px)`,
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 800, color: '#312e81' }}>
            Verimlilik = en az düzeltmeyle doğru sonuç. İlk çıktı hemen kabul edilmez!
          </span>
        </div>

        <svg width="140" height="115" viewBox="-70 -65 140 135" style={{ position: 'absolute', left: 36, top: 472 }}>
          <BitRobot x={0} y={8} scale={0.7} accent={ACCENT} time={time} mood={accuratePos > 0.9 ? 'happy' : 'curious'} lookDir={1} />
        </svg>
      </div>
    );
  }

  // ch4-myths: İki büyük yanılgı
  const m1 = sentenceCue(scene, 'ch4-m-01', time, 0.8);
  const m1Fix = sentenceCue(scene, 'ch4-m-02', time, 0.8);
  const m2 = sentenceCue(scene, 'ch4-m-03', time, 0.8);

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #f4f5fd 0%, #f8fafc 100%)', overflow: 'hidden' }}>
      <div className="stage-grid-bg" />

      <div style={{ position: 'absolute', top: 76, left: 72 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: CORAL, letterSpacing: 1.5 }}>ELEŞTİREL DÜŞÜNME</div>
        <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
          Yapay Zekâ Hakkında İki Yanılgı
        </h2>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 192,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 32,
        }}
      >
        {/* Yanılgı 1 */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 28,
            border: `2.5px solid ${m1Fix > 0.2 ? '#059669' : CORAL}`,
            boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
            opacity: Math.max(0.4, m1),
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#ffe4e6', color: '#be123c', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 800 }}>
            <AlertTriangle size={16} /> YANILGI 1
          </div>
          <div className="display-font" style={{ fontSize: 25, fontWeight: 700, color: '#0f172a', marginTop: 14, textDecoration: m1Fix > 0.3 ? 'line-through' : 'none', opacity: m1Fix > 0.3 ? 0.55 : 1 }}>
            “Her zaman doğru ve tarafsızdır.”
          </div>
          <div style={{ marginTop: 18, padding: 18, borderRadius: 16, background: '#ecfdf5', border: '2px solid #10b981', opacity: easeOutCubic(clamp(m1Fix * 1.4)) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: '#065f46', fontSize: 15 }}>
              <BookOpen size={18} /> GERÇEK
            </div>
            <p style={{ fontSize: 15.5, color: '#064e3b', marginTop: 6, lineHeight: 1.45, fontWeight: 600 }}>
              Önyargılı olabilir ve olmayan bilgiyi gerçek gibi sunabilir. Her zaman güvenilir kaynaklardan doğrulanır.
            </p>
          </div>
        </div>

        {/* Yanılgı 2 */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: 28,
            border: `2.5px solid ${m2 > 0.2 ? ACCENT : '#cbd5e1'}`,
            boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
            opacity: Math.max(0.35, m2),
            transform: `translateY(${(1 - m2) * 18}px)`,
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#ffe4e6', color: '#be123c', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 800 }}>
            <AlertTriangle size={16} /> YANILGI 2
          </div>
          <div className="display-font" style={{ fontSize: 25, fontWeight: 700, color: '#0f172a', marginTop: 14, textDecoration: m2 > 0.5 ? 'line-through' : 'none', opacity: m2 > 0.5 ? 0.55 : 1 }}>
            “İnsan yaratıcılığının yerini tamamen alır.”
          </div>
          <div style={{ marginTop: 18, padding: 18, borderRadius: 16, background: '#eef2ff', border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Lightbulb size={22} color="#d97706" />
              </div>
              <span style={{ fontWeight: 800, color: ACCENT }}>+</span>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wrench size={22} color={ACCENT} />
              </div>
            </div>
            <p style={{ fontSize: 15, color: '#1e1b4b', lineHeight: 1.42, fontWeight: 600 }}>
              Yeni fikir, duygu ve amaç insana aittir; araç yalnızca destekçidir.
            </p>
          </div>
        </div>
      </div>

      <svg width="140" height="115" viewBox="-70 -65 140 135" style={{ position: 'absolute', left: 570, bottom: 72 }}>
        <BitRobot x={0} y={8} scale={0.72} accent={ACCENT} time={time} mood="happy" lookDir={0} />
      </svg>
    </div>
  );
};
