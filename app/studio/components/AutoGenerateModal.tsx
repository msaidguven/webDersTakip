'use client';
import React, { useState } from 'react';
import { Loader2, Sparkles, Wand2, X } from 'lucide-react';
import { NarrativeMode, StudioProject } from '../types/scenePlan';

interface AutoGenerateModalProps {
  onClose: () => void;
  onGenerated: (project: StudioProject, metaMessage: string) => void;
}

const MODES: { value: NarrativeMode; label: string; desc: string }[] = [
  { value: 'historical-doc', label: 'A. Tarih ve Medeniyet Belgeseli', desc: 'Katmanlı harita, sınırlar, eserler ve zaman çizelgesi' },
  { value: 'scientific', label: 'B. Fen Bilimleri ve Bilimsel Animasyon', desc: 'Fiziksel olaylar, vektörler, deney ve şemalar' },
  { value: 'cinematic-documentary', label: 'C. Bilişim ve Teknoloji Belgeseli', desc: 'Arayüz, veri akışı, siber güvenlik ve karşılaştırma' },
  { value: 'geography-env', label: 'D. Coğrafya ve Çevre', desc: 'Yükselti, iklim, harita yakınlaşma ve veri akışı' },
  { value: 'mathematics', label: 'E. Matematik', desc: 'Adım adım formül, sayı doğrusu ve geometri' },
  { value: 'concept-story', label: 'F. Kavramsal ve Sözel Dersler', desc: 'Hikâye akışı, kavram kartları ve infografik' },
];

export const AutoGenerateModal: React.FC<AutoGenerateModalProps> = ({ onClose, onGenerated }) => {
  const [grade, setGrade] = useState(6);
  const [subject, setSubject] = useState('Sosyal Bilgiler');
  const [unit, setUnit] = useState('Ortak Mirasımız');
  const [topic, setTopic] = useState("Türkistan'da Kurulan İlk Türk Devletleri");
  const [subtopicFocus, setSubtopicFocus] = useState('');
  const [mode, setMode] = useState<NarrativeMode>('historical-doc');
  const [outcomesText, setOutcomesText] = useState(
    'SB.6.3.1: Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.'
  );
  const [sourceText, setSourceText] = useState(
    "Doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan Türkistan coğrafyası ilk Türk devletlerinin ana yurdudur. Asya Hun Devleti MÖ 220'de Teoman tarafından Ötüken merkezli kuruldu; Mete Han boyları birleştirdi ve MÖ 209'da onluk sistemi oluşturdu. I. Göktürk Devleti Bumin Kağan tarafından kurularak resmî adında Türk kelimesini kullanan ilk devlet oldu. Kutluk Kağan II. Göktürk Devleti'ni kurdu ve ilk yazılı belgeler olan Orhun Kitabeleri bu dönemde dikildi. Uygurlar Karabalgasun merkezli kuruldu, Manihaizm ile yerleşik hayata geçti; Bezeklik Mağarası minyatürleri ve tapınak mimarisi gelişti."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/studio/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          subject,
          unit,
          topic,
          subtopicFocus: subtopicFocus.trim() || undefined,
          mode,
          outcomes: outcomesText
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
          sourceText,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.project) {
        setError(data.error || 'Sahne planı üretilemedi.');
        return;
      }
      onGenerated(data.project, `${data.message} (Motor: ${data.engine})`);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bağlantı hatası');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.84)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 115,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 780,
          maxHeight: '90vh',
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-bright)',
          borderRadius: 12,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Wand2 size={16} color="#22D3EE" />
            <span>AI Sahne Üretim Motoru (Ders Metninden Otomatik Prodüksiyon)</span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr 1fr', gap: 10 }}>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">Sınıf</label>
              <input type="number" min={1} max={12} value={grade} onChange={(e) => setGrade(Number(e.target.value) || 6)} />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">Ders</label>
              <input value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">Ünite</label>
              <input value={unit} onChange={(e) => setUnit(e.target.value)} />
            </div>
          </div>

          <div className="grid-2">
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">Konu Adı</label>
              <input value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label">Görsel Anlatım Modu</label>
              <select value={mode} onChange={(e) => setMode(e.target.value as NarrativeMode)}>
                {MODES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Odak Alt Konu (İsteğe bağlı — sadece tek alt konu üretmek için doldurun)</label>
            <input
              value={subtopicFocus}
              placeholder="Örn: Medine Vesikası (boş bırakılırsa tüm konu üretilir)"
              onChange={(e) => setSubtopicFocus(e.target.value)}
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Öğrenme Hedefleri / Kazanımlar (Her satıra bir kazanım)</label>
            <textarea rows={2} value={outcomesText} onChange={(e) => setOutcomesText(e.target.value)} />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Kaynak Ders Metni (Yapay zekâ yalnızca bu kaynağa sadık kalarak sahneleri üretir)</label>
            <textarea rows={6} value={sourceText} onChange={(e) => setSourceText(e.target.value)} />
          </div>

          {error && (
            <div style={{ padding: 10, borderRadius: 8, background: 'rgba(244,63,94,0.14)', border: '1px solid rgba(244,63,94,0.45)', color: '#FECDD3', fontSize: 12 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Üretilen süreler tahminîdir; ardından Ses Kanalları &gt; Azure TTS ile kesin zamanlama alınabilir.
            </span>
            <button className="btn btn-primary" disabled={loading} onClick={handleGenerate}>
              {loading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
              {loading ? 'Sahneler Üretiliyor...' : 'Otomatik Sahne Planı Üret'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
