'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const EARLY_ISLAM_ITEMS = [
  { tag: 'Eğitim', title: 'Suffe ve Küttâb', desc: 'Mescid-i Nebevî arkasındaki Suffe ilk eğitim kurumu, küttâb ise çocuklara okuma-yazma ve dinî eğitim verilen okuldur.' },
  { tag: 'Hukuk', title: 'Medine Vesikası', desc: 'Toplumsal barışı sağlayan Medine Vesikası insanlık tarihinin ilk yazılı anayasası kabul edilir.' },
  { tag: 'Kurumlaşma', title: 'Kur’an-ı Kerim & Hicri Takvim', desc: 'Kur’an Hz. Ebu Bekir döneminde kitap hâline getirilmiş, Hz. Osman döneminde çoğaltılmıştır. Hz. Ömer döneminde kadılık, Beytülmal ve 622 Hicri takvim başlamıştır.' },
];

const UMAYYAD_ABBASID_ITEMS = [
  { tag: 'Emevîler', title: 'İlk İslam Parası & Kurtuba', desc: 'Abdülmelik ilk müstakil İslam parasını bastırdı ve Arapçayı resmî dil yaptı. Endülüs’te Kurtuba Ulu Camii ve kütüphaneler Avrupa’yı etkiledi.' },
  { tag: 'Abbâsîler', title: 'Beytülhikme & Eşitlikçi Yönetim', desc: 'Abbâsîler mevali politikasını terk etti, kâdı’l-kudâtlık kurumunu kurdu. Bağdat’taki Beytülhikme büyük bir tercüme ve ilim merkezi oldu.' },
  { tag: 'Bilim & Sanat', title: 'İbn-i Sina, Samerra, Hat & Tezhip', desc: 'İbn-i Sina el-Kânûn fi’t-Tıbb ile tıpta dünyaca tanındı. Sarmal minareli Samerra Ulu Camii, hüsn-ü hat ve tezhip sanatları gelişti.' },
];

export const DocHistoryIslamScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 95 } });
  const rightEnter = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 16, stiffness: 95 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={5}
      totalChapters={6}
      chapterLabel="İSLAM MEDENİYETİNİN ORTAK MİRASA KATKILARI"
      accentColor="#6D28D9"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#6D28D9"
        theme="light"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, #FAF9F6 0%, #F1EFEA 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: '88px 72px 42px 72px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: '#6D28D9' }}>
                SB.6.3.2 · VII–XIII. YÜZYILLARDA EĞİTİM, BİLİM, HUKUK VE SANAT
              </div>
              <h2 style={{ margin: '4px 0 0', fontSize: 44, fontWeight: 900, color: '#0F172A' }}>
                {scene.overlays.titleText}
              </h2>
            </div>
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                background: '#EDE9FE',
                border: '1px solid #C4B5FD',
                color: '#5B21B6',
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Dikkat: Emevîler mevali politikası uygularken, Abbâsîler eşitlikçi yaklaşım benimsemiştir.
            </div>
          </div>

          {/* Balanced 2-Column Editorial Comparison (Zero Dead Space) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, flex: '1 1 0' }}>
            {/* Column 1: Hz. Muhammed & Dört Halife */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 22,
                border: '1px solid #CBD5E1',
                borderTop: '6px solid #047857',
                padding: '28px 30px',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: leftEnter,
                transform: `translateY(${interpolate(leftEnter, [0, 1], [20, 0])}px)`,
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.14em', color: '#047857' }}>
                  BÖLÜM 4 · İLK KURUMLAR VE HUKUK
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>
                  Hz. Muhammed ve Dört Halife Dönemi
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 22, flex: 1 }}>
                {EARLY_ISLAM_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: '#F0FDF4',
                      border: '1px solid #BBF7D0',
                      borderRadius: 16,
                      padding: '22px 24px',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: '#047857',
                          background: '#D1FAE5',
                          padding: '4px 12px',
                          borderRadius: 999,
                        }}
                      >
                        {item.tag}
                      </span>
                      <span style={{ fontSize: 23, fontWeight: 800, color: '#0F172A' }}>{item.title}</span>
                    </div>
                    <div style={{ fontSize: 19, lineHeight: 1.52, color: '#334155' }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Emevîler & Abbâsîler */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 22,
                border: '1px solid #CBD5E1',
                borderTop: '6px solid #6D28D9',
                padding: '28px 30px',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: rightEnter,
                transform: `translateY(${interpolate(rightEnter, [0, 1], [20, 0])}px)`,
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.14em', color: '#6D28D9' }}>
                  BÖLÜM 5 · BİLİM, SANAT VE MİMARİ ZİRVESİ
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>
                  Emevîler ve Abbâsîler Dönemi
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 22, flex: 1 }}>
                {UMAYYAD_ABBASID_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: '#F5F3FF',
                      border: '1px solid #DDD6FE',
                      borderRadius: 16,
                      padding: '22px 24px',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: '#6D28D9',
                          background: '#EDE9FE',
                          padding: '4px 12px',
                          borderRadius: 999,
                        }}
                      >
                        {item.tag}
                      </span>
                      <span style={{ fontSize: 23, fontWeight: 800, color: '#0F172A' }}>{item.title}</span>
                    </div>
                    <div style={{ fontSize: 19, lineHeight: 1.52, color: '#334155' }}>{item.desc}</div>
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
