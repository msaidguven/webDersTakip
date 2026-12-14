'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const STATES = [
  {
    era: 'MÖ 220',
    name: 'Asya Hun Devleti',
    leader: 'Teoman · Mete Han',
    center: 'Ötüken',
    fact: 'Bilinen ilk Türk devletidir. Mete Han boyları birleştirmiş, Çin’i vergiye bağlamış ve MÖ 209’da onluk sistemi kurmuştur.',
    color: '#B45309',
    bg: '#FEF3C7',
    delay: 8,
  },
  {
    era: '552',
    name: 'I. Göktürk Devleti',
    leader: 'Bumin Kağan · Mukan Kağan',
    center: 'Ötüken',
    fact: 'Resmî adında “Türk” kelimesini kullanan ilk devlettir. Mukan Kağan döneminde İpek Yolu’na hâkim olmuştur.',
    color: '#0369A1',
    bg: '#E0F2FE',
    delay: 24,
  },
  {
    era: '682',
    name: 'II. Göktürk Devleti',
    leader: 'Kutluk (İlteriş) Kağan',
    center: 'Ötüken',
    fact: 'Devleti yeniden derleyip toplayarak İlteriş unvanını aldı. İlk yazılı belgelerimiz olan Orhun Kitabeleri bu dönemde dikildi.',
    color: '#0F766E',
    bg: '#CCFBF1',
    delay: 40,
  },
  {
    era: '744',
    name: 'Uygur Devleti',
    leader: 'Kutluk Bilge Kül · Bögü Kağan',
    center: 'Karabalgasun',
    fact: 'Bögü Kağan döneminde Manihaizm’i benimseyerek yerleşik hayata, tarıma, tapınak ve şehir mimarisine geçen ilk Türk devletidir.',
    color: '#047857',
    bg: '#D1FAE5',
    delay: 56,
  },
];

const GOVERNANCE_ITEMS = [
  { term: 'Kut Anlayışı', desc: 'Devleti yönetme yetkisinin Gök Tanrı tarafından hükümdara verildiğine inanılır.' },
  { term: 'Kurultay (Toy) & Hatun', desc: 'Devlet işlerinin görüşüldüğü meclistir. Hatun da meclise katılır, oy kullanır ve elçi kabul eder.' },
  { term: 'Töre & Yargu', desc: 'Töre hükümdarın yetkilerini sınırlandıran yazısız hukuk kurallarıdır; yüksek mahkeme yargudur.' },
];

const ARMY_ITEMS = [
  { term: 'Onluk Sistem (MÖ 209)', desc: 'Mete Han orduyu tümen, bin, yüz ve on kişilik birliklere ayırarak günümüz ordularının temelini attı.' },
  { term: 'Ordu-Millet Anlayışı', desc: 'Herkes asker sayıldığı için Türklerde paralı askerlik bulunmaz.' },
  { term: 'Turan Taktiği', desc: 'Sahte geri çekilme ve pusuya dayanan savaş taktiği başarıyla uygulanmıştır.' },
];

export const DocHistoryStatesScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lowerEnter = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 16, stiffness: 95 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={3}
      totalChapters={6}
      chapterLabel="İLK TÜRK DEVLETLERİ, YÖNETİM VE ORDU"
      accentColor="#0369A1"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#0369A1"
        theme="light"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, #FAF9F6 0%, #F2EFE8 100%)',
          }}
        />

        {/* Zero-Dead-Space Balanced 2-Row Academic Grid */}
        <div
          style={{
            position: 'absolute',
            inset: '88px 72px 42px 72px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Compact Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: '#B45309' }}>
                SB.6.3.1 · SİYASİ TEŞKİLATLANMA VE ORDU MİRASI
              </div>
              <h2 style={{ margin: '4px 0 0', fontSize: 44, fontWeight: 900, color: '#0F172A' }}>
                {scene.overlays.titleText}
              </h2>
            </div>
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                background: '#FEF3C7',
                border: '1px solid #FCD34D',
                color: '#92400E',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Dikkat: Göktürkler “Türk” adını ilk kullanan, Uygurlar yerleşik hayata geçen ilk devlettir.
            </div>
          </div>

          {/* Row 1: 4 States (Equal Height, Generous Typography) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, flex: '1 1 0' }}>
            {STATES.map((st) => {
              const p = spring({ frame: Math.max(0, frame - st.delay), fps, config: { damping: 16, stiffness: 100 } });
              return (
                <div
                  key={st.name}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 20,
                    border: '1px solid #E2E8F0',
                    borderTop: `6px solid ${st.color}`,
                    padding: '24px 24px',
                    boxShadow: '0 10px 26px rgba(15, 23, 42, 0.05)',
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 900,
                        color: st.color,
                        background: st.bg,
                        padding: '4px 12px',
                        borderRadius: 999,
                      }}
                    >
                      {st.era}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: '#64748B' }}>{st.center}</span>
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#0F172A' }}>{st.name}</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: st.color }}>{st.leader}</div>
                  <div style={{ height: 1, background: '#E2E8F0', margin: '4px 0' }} />
                  <div style={{ fontSize: 18, lineHeight: 1.5, color: '#334155' }}>{st.fact}</div>
                </div>
              );
            })}
          </div>

          {/* Row 2: 2 Full-Width Academic Columns — Governance & Army (Zero Gap in Center!) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 22,
              flex: '1 1 0',
              opacity: lowerEnter,
              transform: `translateY(${interpolate(lowerEnter, [0, 1], [20, 0])}px)`,
            }}
          >
            {/* Left: Devlet Yönetimi ve Hukuk */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 20,
                border: '1px solid #E2E8F0',
                borderLeft: '6px solid #0369A1',
                padding: '24px 28px',
                boxShadow: '0 10px 26px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: '0.14em', color: '#0369A1', marginBottom: 14 }}>
                DEVLET YÖNETİMİ VE HUKUK ANLAYIŞI
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                {GOVERNANCE_ITEMS.map((g) => (
                  <div key={g.term} style={{ background: '#F8FAFC', padding: '16px 18px', borderRadius: 12, border: '1px solid #E2E8F0', flex: 1, display: 'flex', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: 19, fontWeight: 800, color: '#0F172A' }}>{g.term}: </span>
                      <span style={{ fontSize: 18, color: '#334155', lineHeight: 1.45 }}>{g.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Ordu Yapısı ve Savaş Taktikleri */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 20,
                border: '1px solid #E2E8F0',
                borderLeft: '6px solid #B45309',
                padding: '24px 28px',
                boxShadow: '0 10px 26px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: '0.14em', color: '#B45309', marginBottom: 14 }}>
                ORDU YAPISI VE SAVAŞ TAKTİKLERİ
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                {ARMY_ITEMS.map((a) => (
                  <div key={a.term} style={{ background: '#FFFBEB', padding: '16px 18px', borderRadius: 12, border: '1px solid #FDE68A', flex: 1, display: 'flex', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: 19, fontWeight: 800, color: '#0F172A' }}>{a.term}: </span>
                      <span style={{ fontSize: 18, color: '#334155', lineHeight: 1.45 }}>{a.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
