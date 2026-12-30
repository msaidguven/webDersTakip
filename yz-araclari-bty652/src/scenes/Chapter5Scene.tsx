import React from 'react';
import {
  Lock,
  FileCheck2,
  Eye,
  Share2,
  ShieldAlert,
  Building2,
  Scale,
  User,
  CheckCircle2,
  AlertOctagon,
} from 'lucide-react';
import { BitRobot } from '../components/BitRobot';
import { ChapterBumper } from '../components/ChapterBumper';
import { QuizSceneShell } from '../components/QuizSceneShell';
import { clamp, hasSentenceStarted, sentenceCue } from '../engine/timeline';
import type { PlaybackSnapshot } from '../types';

interface SceneProps {
  snapshot: PlaybackSnapshot;
}

// Bölüm 5: Daha ciddi, sakin, güven veren slate + bordo/amber paleti (korkutucu değil)
const ACCENT = '#9f1239';
const ACCENT_SOFT = '#ffe4e6';
const AMBER = '#b45309';

export const Chapter5Scene: React.FC<SceneProps> = ({ snapshot }) => {
  const { scene, time, sceneProgress, isThinkPause, pauseRemainingSec, pauseTotalSec } = snapshot;

  if (scene.sceneId === 'ch5-bumper') {
    return (
      <ChapterBumper
        chapterNum={5}
        title="Etik, Telif ve Hukuk"
        accent={ACCENT}
        accentSoft="#e2e8f0"
        progress={sceneProgress}
      />
    );
  }

  if (scene.sceneId === 'ch5-quiz') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#eef1f5' }}>
        <div className="stage-grid-bg" />
        <QuizSceneShell
          chapterNum={5}
          accent={ACCENT}
          accentSoft={ACCENT_SOFT}
          summaryPoints={[
            'İzinsiz kişisel veri ve fotoğraf mahremiyet ihlalidir.',
            'Telife uy, YZ’den yararlandığını açıkça belirt.',
            'Deepfake: Paylaşma → Doğrula → Yetişkine bildir.',
          ]}
          question="Şüpheli bir deepfake videosu gördüğünde atman gereken ilk adım nedir?"
          answer="Paylaşmamak! Önce durup paylaşma, ardından kaynağı doğrula ve güvendiğin bir yetişkine bildir."
          summaryProgress={sentenceCue(scene, 'ch5-q-01', time, 2.2)}
          questionStarted={hasSentenceStarted(scene, 'ch5-q-02', time)}
          isWaiting={isThinkPause}
          pauseRemainingSec={pauseRemainingSec}
          pauseTotalSec={pauseTotalSec}
          answerProgress={sentenceCue(scene, 'ch5-q-03', time, 0.8)}
          time={time}
        />
      </div>
    );
  }

  // ch5-privacy-copyright
  if (scene.sceneId === 'ch5-privacy-copyright') {
    const p2 = sentenceCue(scene, 'ch5-pc-02', time, 0.8);
    const p3 = sentenceCue(scene, 'ch5-pc-03', time, 0.8);

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #e8edf3 0%, #f1f5f9 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        <div style={{ position: 'absolute', top: 76, left: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>MAHREMİYET VE TELİF</div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            Başkalarının Hakkını ve Verini Koru
          </h2>
        </div>

        {/* Sol: Mahremiyet Kasası */}
        <div
          style={{
            position: 'absolute',
            left: 72,
            top: 192,
            width: 540,
            background: '#1e293b',
            color: '#f8fafc',
            borderRadius: 24,
            padding: 28,
            boxShadow: '0 24px 48px rgba(15,23,42,0.22)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fb7185', fontWeight: 800, fontSize: 14, letterSpacing: 1.2 }}>
            <Lock size={20} /> MAHREMİYET KASASI
          </div>
          <div style={{ fontSize: 21, fontWeight: 700, marginTop: 10 }}>
            İzin Olmadan Girilmez
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
            {['Ad ve Soyad', 'Ev Adresi', 'Telefon Numarası', 'Fotoğraf ve Ses'].map((it) => (
              <div
                key={it}
                style={{
                  padding: '15px 14px',
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1.5px solid rgba(251,113,133,0.45)',
                  fontSize: 15,
                  fontWeight: 700,
                  textAlign: 'center',
                }}
              >
                🔒 {it}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 16,
              padding: '10px 14px',
              borderRadius: 12,
              background: 'rgba(159, 18, 57, 0.35)',
              color: '#ffe4e6',
              fontSize: 13.5,
              fontWeight: 600,
              opacity: Math.max(0.4, p2),
            }}
          >
            Bir kişinin sesini veya görüntüsünü izinsiz kullanmak mahremiyet ihlalidir.
          </div>
        </div>

        {/* Sağ: Telif & YZ Bildirimi */}
        <div
          style={{
            position: 'absolute',
            right: 72,
            top: 192,
            width: 540,
            background: '#ffffff',
            borderRadius: 24,
            padding: 28,
            border: `2.5px solid ${AMBER}`,
            boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
            opacity: Math.max(0.35, p3),
            transform: `translateX(${(1 - p3) * 24}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: AMBER, fontWeight: 800, fontSize: 14, letterSpacing: 1.2 }}>
            <FileCheck2 size={20} /> TELİF VE DÜRÜSTLÜK
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginTop: 10 }}>
            Yapay Zekâ Kullanımını Belirt
          </div>
          <p style={{ fontSize: 15.5, color: '#475569', marginTop: 10, lineHeight: 1.48 }}>
            Başkalarının eserlerini izinsiz kopyalamayız. Ödev veya projede yapay zekâdan yararlandıysak bunu açıkça yazarız.
          </p>
          {/* Örnek bildirim damgası */}
          <div
            style={{
              marginTop: 22,
              padding: '16px 18px',
              borderRadius: 16,
              background: '#fffbeb',
              border: '2px dashed #d97706',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <CheckCircle2 size={24} color="#b45309" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e' }}>ÖRNEK KAYNAK NOTU</div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: '#0f172a' }}>
                “Bu çalışmanın afiş taslağında yapay zekâ aracından yararlanılmıştır.”
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ch5-deepfake: Kurgusal karakterle deepfake incelemesi (gerçek kişi hedef alınmaz!)
  if (scene.sceneId === 'ch5-deepfake') {
    const pClues = sentenceCue(scene, 'ch5-df-02', time, 0.9);
    const pAct = sentenceCue(scene, 'ch5-df-03', time, 0.8);
    const loupeX = 270 + Math.sin(time * 0.9) * 58;
    const loupeY = 235 + Math.cos(time * 1.1) * 42;

    return (
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #e8edf3 0%, #e2e8f0 100%)', overflow: 'hidden' }}>
        <div className="stage-grid-bg" />

        <div style={{ position: 'absolute', top: 72, left: 72 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>MANİPÜLASYON İNCELEMESİ</div>
          <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
            Deepfake Nasıl Fark Edilir?
          </h2>
        </div>

        {/* Sol: Kurgusal karakter inceleme ekranı */}
        <div
          style={{
            position: 'absolute',
            left: 72,
            top: 176,
            width: 520,
            height: 410,
            borderRadius: 24,
            background: '#1e293b',
            border: '3px solid #334155',
            overflow: 'hidden',
            boxShadow: '0 24px 48px rgba(15,23,42,0.22)',
          }}
        >
          <div style={{ padding: '10px 18px', background: '#0f172a', color: '#cbd5e1', fontSize: 12.5, fontWeight: 700, display: 'flex', justifyContent: 'space-between' }}>
            <span>KURGUSAL ÖRNEK · ANALİZ EKRANI</span>
            <span style={{ color: '#fbbf24' }}>● İNCELEME</span>
          </div>
          <svg width="520" height="370" viewBox="0 0 520 370">
            {/* Kurgusal stilize karakter (gerçek kişi değil, korkutucu değil) */}
            <rect x={120} y={30} width={280} height={310} rx={24} fill="#334155" />
            {/* Gövde */}
            <path d="M 175 340 C 175 260, 345 260, 345 340 Z" fill="#64748b" />
            {/* Kafa */}
            <circle cx={260} cy={175} r={68} fill="#cbd5e1" />
            {/* Ters gölge ipucu */}
            <path d="M 260 107 A 68 68 0 0 1 260 243" fill="rgba(15,23,42,0.18)" />
            {/* Saç şekli */}
            <path d="M 192 162 Q 260 90 328 162 Q 290 132 192 162 Z" fill="#475569" />
            {/* Gözler */}
            <circle cx={236} cy={168} r={7} fill="#0f172a" />
            <rect x={277} y={165} width={14} height={5} rx={2.5} fill="#0f172a" />
            {/* Dudak / ses dalgası uyumsuzluk ipucu */}
            <ellipse cx={260} cy={205} rx={16 + Math.sin(time * 9) * 4} ry={5} fill="#9f1239" />

            {/* Hareket eden büyüteç */}
            <g transform={`translate(${loupeX}, ${loupeY})`}>
              <circle r={46} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={3.5} />
              <circle r={38} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="6 6" />
              <line x1={32} y1={32} x2={58} y2={58} stroke="#38bdf8" strokeWidth={7} strokeLinecap="round" />
            </g>

            {/* İpucu etiketleri */}
            {pClues > 0.2 && (
              <>
                <rect x={16} y={76} width={140} height={32} rx={10} fill="#fef3c7" />
                <text x={86} y={96} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">
                  Göz kırpma hatası
                </text>
                <rect x={360} y={180} width={144} height={32} rx={10} fill="#ffe4e6" />
                <text x={432} y={200} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#9f1239">
                  Dudak-ses uyumu
                </text>
                <rect x={16} y={258} width={132} height={32} rx={10} fill="#e0f2fe" />
                <text x={82} y={278} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#075985">
                  Ters gölge yönü
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Sağ: 3 Adım: Paylaşma -> Doğrula -> Yetişkine Bildir */}
        <div style={{ position: 'absolute', right: 72, top: 192, width: 540, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            { n: '1', t: 'PAYLAŞMA', d: 'Şüpheli video veya sesi hemen kimseye iletme.', icon: Share2, col: '#9f1239' },
            { n: '2', t: 'DOĞRULA', d: 'Bilgiyi güvenilir ve resmî kaynaklardan kontrol et.', icon: Eye, col: '#b45309' },
            { n: '3', t: 'YETİŞKİNE BİLDİR', d: 'Ailene veya öğretmenine göstererek destek iste.', icon: ShieldAlert, col: '#0f766e' },
          ].map((s, idx) => {
            const Icon = s.icon;
            const p = clamp(pAct * 1.4 - idx * 0.2);
            return (
              <div
                key={s.n}
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '20px 24px',
                  border: `2.5px solid ${s.col}`,
                  boxShadow: '0 14px 30px rgba(15,23,42,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  opacity: Math.max(0.35, p),
                  transform: `translateX(${(1 - p) * 20}px)`,
                }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 15, background: `${s.col}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={26} color={s.col} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: s.col, letterSpacing: 1 }}>ADIM {s.n}</div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: '#0f172a' }}>{s.t}</div>
                  <div style={{ fontSize: 14.5, color: '#475569', fontWeight: 600 }}>{s.d}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ch5-responsibility: Şirket / Yasa Koyucu / Kullanıcı + yanlış sağlık önerisi
  const pEx = sentenceCue(scene, 'ch5-re-02', time, 0.8);

  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(155deg, #e8edf3 0%, #f1f5f9 100%)', overflow: 'hidden' }}>
      <div className="stage-grid-bg" />

      <div style={{ position: 'absolute', top: 76, left: 72 }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: ACCENT, letterSpacing: 1.5 }}>SORUMLULUK PAYLAŞIMI</div>
        <h2 className="display-font" style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
          Bir Hata Olduğunda Sorumluluk Kimdedir?
        </h2>
      </div>

      {/* 3 Sütun */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 190,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }}
      >
        {[
          { t: 'Şirket', d: 'Güvenli, şeffaf ve test edilmiş araç tasarlar.', icon: Building2, col: '#1e3a8a' },
          { t: 'Yasa Koyucu', d: 'Hakları ve sınırları koruyan kuralları belirler.', icon: Scale, col: '#b45309' },
          { t: 'Kullanıcı', d: 'Çıktıyı sorgular ve bilinçli karar verir.', icon: User, col: '#9f1239' },
        ].map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.t}
              style={{
                background: '#ffffff',
                borderRadius: 22,
                padding: 26,
                borderTop: `6px solid ${p.col}`,
                boxShadow: '0 18px 36px rgba(15,23,42,0.08)',
              }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 14, background: `${p.col}16`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <Icon size={28} color={p.col} />
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>{p.t}</div>
              <p style={{ fontSize: 15, color: '#475569', marginTop: 8, lineHeight: 1.48, fontWeight: 600 }}>
                {p.d}
              </p>
            </div>
          );
        })}
      </div>

      {/* Alt örnek: Yanlış sağlık önerisi */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 102,
          background: '#1e293b',
          color: '#f8fafc',
          borderRadius: 22,
          padding: '20px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          boxShadow: '0 18px 40px rgba(15,23,42,0.22)',
          opacity: Math.max(0.35, pEx),
          transform: `translateY(${(1 - pEx) * 16}px)`,
        }}
      >
        <AlertOctagon size={40} color="#fb7185" style={{ flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fbbf24', letterSpacing: 1.2 }}>
            ÖRNEK DURUM: YANLIŞ SAĞLIK ÖNERİSİ
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>
            “Sistem öyle önerdi” demek sorumluluğu ortadan kaldırmaz — uzman bir doktora danışılır.
          </div>
        </div>
        <svg width="110" height="86" viewBox="-60 -55 120 115" style={{ flexShrink: 0 }}>
          <BitRobot x={0} y={6} scale={0.62} accent="#fb7185" time={time} mood="inspect" lookDir={-1} />
        </svg>
      </div>
    </div>
  );
};
