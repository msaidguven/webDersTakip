'use client';
import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Layers, Loader2, Sparkles, Wand2, X } from 'lucide-react';
import {
  listNarrativeStyles,
  NarrativePlan,
  NarrativeStyleId,
} from '../types/narrativeLibrary';
import { StudioProject } from '../types/scenePlan';

interface AutoGenerateModalProps {
  onClose: () => void;
  onGenerated: (project: StudioProject, metaMessage: string) => void;
}

export const AutoGenerateModal: React.FC<AutoGenerateModalProps> = ({ onClose, onGenerated }) => {
  const styles = listNarrativeStyles();

  const [step, setStep] = useState<'input' | 'review-plan'>('input');
  const [grade, setGrade] = useState(6);
  const [subject, setSubject] = useState('Sosyal Bilgiler');
  const [unit, setUnit] = useState('Ortak Mirasımız');
  const [topic, setTopic] = useState("Türkistan'da Kurulan İlk Türk Devletleri");
  const [subtopicFocus, setSubtopicFocus] = useState('');
  const [outcomesText, setOutcomesText] = useState(
    'SB.6.3.1: Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.'
  );
  const [sourceText, setSourceText] = useState(
    "Doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne uzanan Türkistan coğrafyası ilk Türk devletlerinin ana yurdudur. Asya Hun Devleti MÖ 220'de Teoman tarafından Ötüken merkezli kuruldu; Mete Han boyları birleştirdi ve MÖ 209'da onluk sistemi oluşturdu. I. Göktürk Devleti Bumin Kağan tarafından kurularak resmî adında Türk kelimesini kullanan ilk devlet oldu. Kutluk Kağan II. Göktürk Devleti'ni kurdu ve ilk yazılı belgeler olan Orhun Kitabeleri bu dönemde dikildi. Uygurlar Karabalgasun merkezli kuruldu, Manihaizm ile yerleşik hayata geçti; Bezeklik Mağarası minyatürleri ve tapınak mimarisi gelişti."
  );
  const [topicUrl, setTopicUrl] = useState('');

  const [topicId, setTopicId] = useState<number | undefined>(undefined);
  const [currGrades, setCurrGrades] = useState<Array<{ id: number; name: string }>>([]);
  const [currLessons, setCurrLessons] = useState<Array<{ id: number; name: string }>>([]);
  const [currUnits, setCurrUnits] = useState<Array<{ id: number; title: string }>>([]);
  const [currTopics, setCurrTopics] = useState<Array<{ id: number; title: string }>>([]);
  const [selGradeId, setSelGradeId] = useState('');
  const [selLessonId, setSelLessonId] = useState('');
  const [selUnitId, setSelUnitId] = useState('');
  const [selTopicId, setSelTopicId] = useState('');
  const [currLoading, setCurrLoading] = useState(false);

  const [narrativePlan, setNarrativePlan] = useState<NarrativePlan | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/studio/curriculum')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        if (Array.isArray(d.grades)) setCurrGrades(d.grades);
        if (Array.isArray(d.lessons)) setCurrLessons(d.lessons);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selGradeId || !selLessonId) return;
    fetch(`/api/studio/curriculum?gradeId=${selGradeId}&lessonId=${selLessonId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        setCurrUnits(Array.isArray(d?.units) ? d.units : []);
      })
      .catch(() => {});
  }, [selGradeId, selLessonId]);

  useEffect(() => {
    if (!selUnitId) return;
    fetch(`/api/studio/curriculum?unitId=${selUnitId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        setCurrTopics(Array.isArray(d?.topics) ? d.topics : []);
      })
      .catch(() => {});
  }, [selUnitId]);

  const handleLoadCurriculumTopic = async (pickedTopicId: string) => {
    setSelTopicId(pickedTopicId);
    if (!pickedTopicId) return;
    setCurrLoading(true);
    try {
      const res = await fetch(`/api/studio/curriculum?topicId=${pickedTopicId}`);
      const data = await res.json();
      if (res.ok && data?.topic) {
        setTopicId(Number(data.topic.id));
        setTopicUrl(String(data.topic.sourceUrl || ''));
        setGrade(Number(data.topic.grade) || 6);
        setSubject(String(data.topic.subject || 'Sosyal Bilgiler'));
        setUnit(String(data.topic.unit || ''));
        setTopic(String(data.topic.title || ''));
        setOutcomesText(Array.isArray(data.topic.outcomes) ? data.topic.outcomes.join('\n') : '');
        setSourceText(String(data.topic.sourceText || ''));
      }
    } finally {
      setCurrLoading(false);
    }
  };

  const handleLoadCurriculumUrl = async () => {
    if (!topicUrl.trim()) return;
    setCurrLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/studio/curriculum?url=${encodeURIComponent(topicUrl.trim())}`);
      const data = await res.json();
      if (!res.ok || !data?.topic) {
        setError(data.error || 'URL’den konu içeriği alınamadı.');
        return;
      }
      setTopicId(Number(data.topic.id));
      setTopicUrl(String(data.topic.sourceUrl || topicUrl.trim()));
      setGrade(Number(data.topic.grade) || 6);
      setSubject(String(data.topic.subject || ''));
      setUnit(String(data.topic.unit || ''));
      setTopic(String(data.topic.title || ''));
      setOutcomesText(Array.isArray(data.topic.outcomes) ? data.topic.outcomes.join('\n') : '');
      setSourceText(String(data.topic.sourceText || ''));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'URL okunurken bağlantı hatası oluştu.');
    } finally {
      setCurrLoading(false);
    }
  };

  const parsedOutcomes = outcomesText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError(null);
    try {
      const res = await fetch('/api/studio/analyze-narrative', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          subject,
          unit,
          topic,
          subtopicFocus: subtopicFocus.trim() || undefined,
          outcomes: parsedOutcomes,
          sourceText,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.plan) {
        setError(data.error || 'Anlatım planı oluşturulamadı.');
        return;
      }
      setNarrativePlan(data.plan as NarrativePlan);
      setStep('review-plan');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bağlantı hatası');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerate = async (planOverride?: NarrativePlan | null) => {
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
          sourceUrl: topicUrl.trim() || undefined,
          subtopicFocus: subtopicFocus.trim() || undefined,
          mode: 'auto',
          narrativePlan: planOverride || narrativePlan || undefined,
          outcomes: parsedOutcomes,
          sourceText,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.project) {
        setError(data.error || 'Sahne planı üretilemedi.');
        return;
      }
      const generatedProj = data.project as StudioProject;
      if (topicId) {
        generatedProj.project.topicId = topicId;
      }
      if (topicUrl.trim()) generatedProj.project.sourceUrl = topicUrl.trim();
      onGenerated(generatedProj, `${data.message} (Motor: ${data.engine})`);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bağlantı hatası');
    } finally {
      setLoading(false);
    }
  };

  const toggleSupportingStyle = (id: NarrativeStyleId) => {
    if (!narrativePlan || id === narrativePlan.primaryNarrative) return;
    const exists = narrativePlan.supportingNarratives.includes(id);
    const nextSupporting = exists
      ? narrativePlan.supportingNarratives.filter((s) => s !== id)
      : [...narrativePlan.supportingNarratives, id];
    setNarrativePlan({
      ...narrativePlan,
      supportingNarratives: nextSupporting,
      generatedBy: 'admin-edited',
    });
  };

  const updateSceneStyleInPlan = (order: number, newStyle: NarrativeStyleId) => {
    if (!narrativePlan) return;
    setNarrativePlan({
      ...narrativePlan,
      generatedBy: 'admin-edited',
      sceneSequence: narrativePlan.sceneSequence.map((s) =>
        s.order === order ? { ...s, narrativeStyle: newStyle } : s
      ),
    });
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
          width: 860,
          maxHeight: '92vh',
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
            <span>
              {step === 'input'
                ? 'AI Anlatım Seçim & Sahne Üretim Motoru (Adım 1/2: Konu Analizi)'
                : 'AI Anlatım Planını İncele ve Düzenle (Adım 2/2)'}
            </span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
          {step === 'input' && (
            <>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 8,
                  background: 'rgba(34, 211, 238, 0.08)',
                  border: '1px solid rgba(34, 211, 238, 0.25)',
                  fontSize: 12,
                  color: '#BAE6FD',
                }}
              >
                Yapay zekâ konu içeriğini pedagojik ve görsel açıdan analiz ederek <strong>ana anlatım türünü</strong> ve{' '}
                <strong>destekleyici anlatım türlerini</strong> otomatik belirler; sahne üretimine geçmeden önce planı görüp değiştirebilirsiniz.
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#22D3EE' }}>
                    Supabase Müfredattan Konu & Kazanım Çek (İsteğe bağlı)
                  </span>
                  {currLoading && <Loader2 size={13} className="spin" color="#22D3EE" />}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
                  <select
                    value={selGradeId}
                    onChange={(e) => {
                      setSelGradeId(e.target.value);
                      setCurrUnits([]);
                      setSelUnitId('');
                      setCurrTopics([]);
                      setSelTopicId('');
                    }}
                  >
                    <option value="">Sınıf Seç</option>
                    {currGrades.map((g) => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                  <select
                    value={selLessonId}
                    onChange={(e) => {
                      setSelLessonId(e.target.value);
                      setCurrUnits([]);
                      setSelUnitId('');
                      setCurrTopics([]);
                      setSelTopicId('');
                    }}
                  >
                    <option value="">Ders Seç</option>
                    {currLessons.map((l) => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                  <select
                    value={selUnitId}
                    onChange={(e) => {
                      setSelUnitId(e.target.value);
                      setCurrTopics([]);
                      setSelTopicId('');
                    }}
                    disabled={!currUnits.length}
                  >
                    <option value="">Ünite Seç</option>
                    {currUnits.map((u) => (
                      <option key={u.id} value={u.id}>{u.title}</option>
                    ))}
                  </select>
                  <select value={selTopicId} onChange={(e) => handleLoadCurriculumTopic(e.target.value)} disabled={!currTopics.length}>
                    <option value="">Konu Seç</option>
                    {currTopics.map((t) => (
                      <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}>
                  <input
                    value={topicUrl}
                    onChange={(e) => setTopicUrl(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') void handleLoadCurriculumUrl(); }}
                    placeholder="DersTakip konu URL’sini yapıştırın"
                    aria-label="DersTakip konu URL’si"
                  />
                  <button className="btn" disabled={currLoading || !topicUrl.trim()} onClick={() => void handleLoadCurriculumUrl()}>
                    {currLoading ? <Loader2 size={13} className="spin" /> : <Wand2 size={13} />}
                    URL’den Konuyu Getir
                  </button>
                </div>
              </div>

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
                  <label className="field-label">Odak Alt Konu (İsteğe bağlı)</label>
                  <input
                    value={subtopicFocus}
                    placeholder="Örn: Medine Vesikası (boşsa tüm konu)"
                    onChange={(e) => setSubtopicFocus(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">Öğrenme Hedefleri / Kazanımlar (Her satıra bir kazanım)</label>
                <textarea rows={2} value={outcomesText} onChange={(e) => setOutcomesText(e.target.value)} />
              </div>

              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">Kaynak Ders Metni (AI anlatım stratejisini ve sahneleri bu metne göre kurar)</label>
                <textarea rows={6} value={sourceText} onChange={(e) => setSourceText(e.target.value)} />
              </div>
            </>
          )}

          {step === 'review-plan' && narrativePlan && (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                  padding: 12,
                  borderRadius: 10,
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Konu / Ders / Sınıf</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>
                    {narrativePlan.topicName} · {narrativePlan.grade}. Sınıf {narrativePlan.subject}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Tahmini Sahne & Öğretim Kazanımı</div>
                  <div style={{ fontSize: 12, color: '#CBD5E1' }}>
                    <strong>{narrativePlan.estimatedSceneCount} sahne</strong> · {narrativePlan.learningOutcome}
                  </div>
                </div>
              </div>

              <div className="grid-2">
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label">Ana Anlatım Türü (AI Seçimi — Değiştirilebilir)</label>
                  <select
                    value={narrativePlan.primaryNarrative}
                    onChange={(e) => {
                      const nextPrimary = e.target.value as NarrativeStyleId;
                      setNarrativePlan({
                        ...narrativePlan,
                        primaryNarrative: nextPrimary,
                        supportingNarratives: narrativePlan.supportingNarratives.filter(
                          (s) => s !== nextPrimary
                        ),
                        generatedBy: 'admin-edited',
                      });
                    }}
                  >
                    {styles.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label">Kullanılacak Animasyon Teknikleri</label>
                  <input
                    value={narrativePlan.animationTechniques.join(', ')}
                    onChange={(e) =>
                      setNarrativePlan({
                        ...narrativePlan,
                        animationTechniques: e.target.value
                          .split(',')
                          .map((x) => x.trim())
                          .filter(Boolean),
                        generatedBy: 'admin-edited',
                      })
                    }
                  />
                </div>
              </div>

              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">Destekleyici Anlatım Türleri (Çoklu Seçim)</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {styles
                    .filter((s) => s.id !== narrativePlan.primaryNarrative)
                    .map((s) => {
                      const selected = narrativePlan.supportingNarratives.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleSupportingStyle(s.id)}
                          style={{
                            padding: '5px 10px',
                            borderRadius: 999,
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                            border: selected
                              ? '1px solid #22D3EE'
                              : '1px solid rgba(148, 163, 184, 0.3)',
                            background: selected ? 'rgba(34, 211, 238, 0.16)' : 'transparent',
                            color: selected ? '#67E8F9' : '#94A3B8',
                          }}
                        >
                          {selected ? '✓ ' : '+ '}
                          {s.label}
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">Seçim Gerekçesi</label>
                <textarea
                  rows={2}
                  value={narrativePlan.selectionRationale}
                  onChange={(e) =>
                    setNarrativePlan({
                      ...narrativePlan,
                      selectionRationale: e.target.value,
                      generatedBy: 'admin-edited',
                    })
                  }
                />
              </div>

              <div className="grid-2">
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label">Görsel Dil</label>
                  <textarea
                    rows={2}
                    value={narrativePlan.visualLanguage}
                    onChange={(e) =>
                      setNarrativePlan({
                        ...narrativePlan,
                        visualLanguage: e.target.value,
                        generatedBy: 'admin-edited',
                      })
                    }
                  />
                </div>
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <label className="field-label">Pedagojik Yaklaşım</label>
                  <textarea
                    rows={2}
                    value={narrativePlan.pedagogicalApproach}
                    onChange={(e) =>
                      setNarrativePlan({
                        ...narrativePlan,
                        pedagogicalApproach: e.target.value,
                        generatedBy: 'admin-edited',
                      })
                    }
                  />
                </div>
              </div>

              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={12} /> Sahne Sıralaması ({narrativePlan.sceneSequence.length} sahne)
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 190, overflowY: 'auto' }}>
                  {narrativePlan.sceneSequence.map((sc) => (
                    <div
                      key={sc.order}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '28px 1fr 195px',
                        gap: 8,
                        alignItems: 'center',
                        padding: '6px 10px',
                        borderRadius: 8,
                        background: 'rgba(15, 23, 42, 0.45)',
                        border: '1px solid rgba(148, 163, 184, 0.16)',
                        fontSize: 12,
                      }}
                    >
                      <span style={{ fontWeight: 700, color: '#38BDF8' }}>{sc.order}.</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, color: '#F1F5F9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {sc.title}
                        </div>
                        <div style={{ fontSize: 11, color: '#94A3B8' }}>
                          {sc.animationTechnique} · {sc.visualType}
                        </div>
                        {sc.visualDirection && (
                          <div style={{ fontSize: 10, color: '#CBD5E1', lineHeight: 1.35, marginTop: 3 }}>
                            {sc.visualDirection}
                          </div>
                        )}
                      </div>
                      <select
                        value={sc.narrativeStyle}
                        onChange={(e) => updateSceneStyleInPlan(sc.order, e.target.value as NarrativeStyleId)}
                        style={{ fontSize: 11, padding: '4px 6px' }}
                      >
                        {styles.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {error && (
            <div style={{ padding: 10, borderRadius: 8, background: 'rgba(244,63,94,0.14)', border: '1px solid rgba(244,63,94,0.45)', color: '#FECDD3', fontSize: 12 }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, gap: 10 }}>
            {step === 'input' ? (
              <>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Önce AI anlatım planını görerek onaylayabilir veya doğrudan üretebilirsiniz.
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn" disabled={analyzing || loading} onClick={() => handleGenerate(null)}>
                    {loading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                    Hızlı Üret (Otomatik)
                  </button>
                  <button className="btn btn-primary" disabled={analyzing || loading} onClick={handleAnalyze}>
                    {analyzing ? <Loader2 size={14} className="spin" /> : <Wand2 size={14} />}
                    {analyzing ? 'Analiz Ediliyor...' : '1. Adım: Anlatım Planı Oluştur'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <button className="btn" disabled={loading} onClick={() => setStep('input')}>
                  <ArrowLeft size={14} /> Konu Bilgilerine Dön
                </button>
                <button className="btn btn-primary" disabled={loading} onClick={() => handleGenerate(narrativePlan)}>
                  {loading ? <Loader2 size={14} className="spin" /> : <CheckCircle2 size={14} />}
                  {loading ? 'Sahneler Üretiliyor...' : '2. Adım: Planı Onayla ve Sahneleri Üret'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
