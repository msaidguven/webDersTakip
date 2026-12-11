'use client';

// "RAG kuyruğu boşken saatte bir otomatik üretilen soru taslakları" admin onay ekranı
// (kullanıcının 2026-09-08 tasarladığı akış). Her taslak bir alt başlık için 3-7 soru
// (çoktan seçmeli/boşluk doldurma karışık) içerir — admin istediğini düzenler/siler,
// sonra:
// - "Kaydet": tuttuklarını gerçek soru bankasına yazar, bu alt başlık bir daha otomatik
//   üretilmez.
// - "Kaydet ve Tekrar Üret": tuttuklarını AYNI ŞEKİLDE kaydeder AMA alt başlığı otomatik
//   kuyruğa geri koyar (kullanıcının "iyi sorular var ama daha da istiyorum" senaryosu).
// - "Tümünü Reddet": hiçbirini kaydetmeden taslağı kapatır — art arda 2 tam-red'den
//   sonra bu alt başlık otomatik tekrar denenmez (bkz. find_next_ai_question_draft_section).
// Soruları GERÇEKTEN kaydetme işi, mevcut AI soru üretim akışıyla (ClassicalGenerateModal)
// AYNI endpoint'e (/api/admin/topic-sections/section/[sectionId]/questions) devrediliyor —
// burada paralel bir kaydetme mantığı icat edilmiyor.
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import MathText from '@/app/src/components/MathText';
import { QuestionAnswerKeyItem } from '@/app/src/components/QuizClient';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { QUESTION_WORKER_PROFILES, type QuestionWorkerId } from '@/app/src/lib/questionWorkerProfiles';

// Ham metin alanları (textarea/input) düzenlenebilir kalmalı — ama LaTeX içeren bir
// soru/şık metni admin'e "\(3 \times (\text{adım sayısı}) + 1\)" gibi ham kaynak olarak
// göründüğünde ne render edileceğini anlamak zor oluyordu (kullanıcının 2026-09-12
// bulduğu sorun). Sadece LaTeX içeren alanlarda, ham metnin ALTINA KaTeX ile render
// edilmiş bir önizleme ekliyoruz — plain metinlerde gereksiz gürültü olmasın diye.
function hasLatex(text: string): boolean {
  return /\\[(\[]/.test(text);
}

type Choice = { text: string; is_correct: boolean };
type DraftQuestion = {
  type: 'multiple_choice' | 'blank';
  // Okuma metni (Türkçe paragraf soruları); kayıtta question_passages'a yazılır.
  passage?: string | null;
  question_text: string;
  solution_text?: string | null;
  svg_prompt?: string | null;
  svg_position?: 'above' | 'below';
  choices?: Choice[];
  options?: Choice[];
};

type Draft = {
  id: number;
  sectionId: number;
  aiModel: string | null;
  questions: DraftQuestion[];
  createdAt: string;
  heading: string;
  topicTitle: string;
  unitTitle: string;
  lessonName: string;
  gradeName: string;
};

// Taslak sorusunu öğrencinin soru bankasında gördüğü kartla (QuestionAnswerKeyItem) göstermek için
// QuizQuestion'a çevirir. SVG henüz üretilmediği için svg_content null; yer tutucu ayrıca yazılır.
function toStudentQuestion(q: DraftQuestion, idx: number): QuizQuestion {
  const base = {
    id: -(idx + 1),
    question_text: q.question_text,
    passage: q.passage ?? null,
    solution_text: q.solution_text ?? null,
    svg_content: null,
    svg_position: q.svg_position ?? 'above',
  };
  const toOptions = (list: Choice[] | undefined) => (list || []).map((c, i) => ({ id: -(idx + 1) * 100 - i, text: c.text, is_correct: c.is_correct }));
  return q.type === 'blank'
    ? { ...base, type: 'blank', options: toOptions(q.options) }
    : { ...base, type: 'multiple_choice', choices: toOptions(q.choices) };
}

type WorkerRun = {
  id: number;
  generated: boolean;
  reason: string | null;
  draft_id: number | null;
  worker: QuestionWorkerId;
  created_at: string;
};

function choiceListKey(q: DraftQuestion): 'choices' | 'options' {
  return q.type === 'blank' ? 'options' : 'choices';
}

export default function AiQuestionDraftsPanel() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  // Kullanıcının 2026-09-08 isteği: "11 soruyu birden görüyorum, karıştırma ihtimali
  // yüksek" — taslaklar artık akordiyon: her alt başlık kapalı bir kategori satırı,
  // aynı anda SADECE biri açık kalabiliyor.
  const [expandedId, setExpandedId] = useState<number | null>(null);
  // Her taslağın kendi düzenlenebilir soru listesi — server'dan gelenden bağımsız,
  // admin silme/düzenleme yaptıkça burada değişir.
  const [editableQuestions, setEditableQuestions] = useState<Record<number, DraftQuestion[]>>({});
  const [workerRuns, setWorkerRuns] = useState<WorkerRun[]>([]);
  const [runsOpen, setRunsOpen] = useState(false);
  // Taslak başına 'Öğrenci görünümü' (salt-okunur, öğrencinin gördüğü kart) açık mı.
  const [studentViewIds, setStudentViewIds] = useState<Record<number, boolean>>({});

  function showNotice(kind: 'success' | 'error', text: string) {
    setNotice({ kind, text });
    window.setTimeout(() => setNotice((n) => (n?.text === text ? null : n)), 6000);
  }

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/ai-question-drafts');
      const data = await res.json().catch(() => null);
      if (res.ok) {
        const list = (data?.drafts as Draft[] | null) || [];
        setDrafts(list);
        const map: Record<number, DraftQuestion[]> = {};
        list.forEach((d) => { map[d.id] = d.questions; });
        setEditableQuestions(map);
      }
    } finally {
      setLoading(false);
    }
  }

  async function loadRuns() {
    try {
      const res = await fetch('/api/admin/ai-question-drafts/worker-runs');
      const data = await res.json().catch(() => null);
      if (res.ok) setWorkerRuns((data?.runs as WorkerRun[] | null) || []);
    } catch {
      // sessizce geç — bu bilgilendirme amaçlı bir panel, ana akışı bozmasın
    }
  }

  useEffect(() => {
    load();
    loadRuns();
  }, []);

  function updateQuestionText(draftId: number, idx: number, text: string) {
    setEditableQuestions((cur) => ({
      ...cur,
      [draftId]: cur[draftId].map((q, i) => (i === idx ? { ...q, question_text: text } : q)),
    }));
  }

  function updatePassage(draftId: number, idx: number, text: string) {
    setEditableQuestions((cur) => ({
      ...cur,
      [draftId]: cur[draftId].map((q, i) => (i === idx ? { ...q, passage: text } : q)),
    }));
  }

  function updateChoiceText(draftId: number, qIdx: number, cIdx: number, text: string) {
    setEditableQuestions((cur) => ({
      ...cur,
      [draftId]: cur[draftId].map((q, i) => {
        if (i !== qIdx) return q;
        const key = choiceListKey(q);
        const list = (q[key] || []).map((c, ci) => (ci === cIdx ? { ...c, text } : c));
        return { ...q, [key]: list };
      }),
    }));
  }

  function markCorrect(draftId: number, qIdx: number, cIdx: number) {
    setEditableQuestions((cur) => ({
      ...cur,
      [draftId]: cur[draftId].map((q, i) => {
        if (i !== qIdx) return q;
        const key = choiceListKey(q);
        const list = (q[key] || []).map((c, ci) => ({ ...c, is_correct: ci === cIdx }));
        return { ...q, [key]: list };
      }),
    }));
  }

  function removeQuestion(draftId: number, idx: number) {
    setEditableQuestions((cur) => ({ ...cur, [draftId]: cur[draftId].filter((_, i) => i !== idx) }));
  }

  async function persistStatus(draftId: number, action: 'reject' | 'mark_saved' | 'mark_saved_want_more') {
    const res = await fetch(`/api/admin/ai-question-drafts/${draftId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    if (!res.ok) return { ok: false, claimed: false };
    const data = await res.json().catch(() => null);
    return { ok: true, claimed: data?.claimed !== false };
  }

  // ÖNEMLİ (kullanıcının 2026-09-08 bulduğu bug: çift tıklama/iki sekme aynı taslağı iki
  // kez kaydedince sorular tekrarlı ekleniyordu): durum güncellemesi artık soruları
  // /section/[sectionId]/questions'a göndermeden ÖNCE, atomik bir "kilitleme" adımı
  // olarak çağrılıyor. persistStatus, sadece durum HÂLÂ 'pending'se satırı günceller
  // (bkz. o route'taki .eq('status','pending')) — ikinci bir çağrı claimed:false döner
  // ve bu fonksiyon soruları HİÇ eklemeden çıkar.
  async function handleSave(draft: Draft, wantMore: boolean) {
    setBusyId(draft.id);
    try {
      const kept = editableQuestions[draft.id] || [];
      if (kept.length === 0) {
        // Hiçbir soru tutulmadıysa "tam red" ile aynı — ayrıca boş bir kaydetme isteği
        // atmaya gerek yok.
        const { ok, claimed } = await persistStatus(draft.id, 'reject');
        if (!ok) { showNotice('error', 'İşlem başarısız oldu'); return; }
        setDrafts((prev) => prev.filter((d) => d.id !== draft.id));
        showNotice(claimed ? 'success' : 'error', claimed ? 'Taslak reddedildi (hiçbir soru tutulmadı)' : 'Bu taslak zaten işlenmişti, tekrar işlenmedi');
        return;
      }

      const { ok, claimed } = await persistStatus(draft.id, wantMore ? 'mark_saved_want_more' : 'mark_saved');
      if (!ok) { showNotice('error', 'İşlem başarısız oldu'); return; }
      if (!claimed) {
        // Başka bir istek (çift tık, ikinci sekme) bu taslağı ZATEN işlemiş — soruları
        // TEKRAR eklemiyoruz, sadece ekrandan kaldırıp durumu bildiriyoruz.
        setDrafts((prev) => prev.filter((d) => d.id !== draft.id));
        showNotice('error', 'Bu taslak zaten kaydedilmiş/reddedilmiş — tekrar kaydedilmedi');
        return;
      }

      const saveRes = await fetch(`/api/admin/topic-sections/section/${draft.sectionId}/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions: kept, ai_model: draft.aiModel }),
      });
      const saveData = await saveRes.json().catch(() => null);
      if (!saveRes.ok) {
        // Durum zaten 'saved'e döndü ama sorular eklenemedi — nadir bir ağ/validasyon
        // hatası; taslağı listede TUTUYORUZ ki admin fark edip elle tekrar denesin
        // (persistStatus artık claimed:false dönüp bir daha soru eklenmesini engelleyecek,
        // bu yüzden burada ayrı bir "tekrar dene" akışı yok — manuel kontrol gerekir).
        showNotice('error', `${saveData?.error || 'Sorular kaydedilemedi'} — taslağın durumu değişti, admin ile kontrol edin`);
        return;
      }

      setDrafts((prev) => prev.filter((d) => d.id !== draft.id));
      showNotice('success', `${saveData?.savedCount ?? kept.length} soru kaydedildi${saveData?.skippedDuplicateCount ? ` (${saveData.skippedDuplicateCount} tekrar atlandı)` : ''}${wantMore ? ' — bu alt başlık için tekrar üretim kuyruğa alındı' : ''}`);
    } catch {
      showNotice('error', 'Ağ hatası oluştu');
    } finally {
      setBusyId(null);
    }
  }

  async function handleRejectAll(draft: Draft) {
    setBusyId(draft.id);
    try {
      const { ok, claimed } = await persistStatus(draft.id, 'reject');
      if (!ok) { showNotice('error', 'İşlem başarısız oldu'); return; }
      setDrafts((prev) => prev.filter((d) => d.id !== draft.id));
      showNotice(claimed ? 'success' : 'error', claimed ? 'Taslak reddedildi' : 'Bu taslak zaten işlenmişti');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      {notice && (
        <div className={`rounded-xl px-4 py-3 text-sm ${notice.kind === 'success' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-red-500/10 text-red-300 border border-red-500/20'}`}>
          {notice.text}
        </div>
      )}

      {workerRuns.length > 0 && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <button
            type="button"
            onClick={() => setRunsOpen((o) => !o)}
            className="flex w-full items-center justify-between gap-3 p-3 text-left transition-colors hover:bg-surface"
          >
            <span className="text-xs font-bold text-muted-foreground">
              Son Çalışmalar · son {workerRuns.length} çalıştırmadan {workerRuns.filter((r) => r.generated).length} tanesi taslak üretti
            </span>
            <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${runsOpen ? 'rotate-180' : ''}`} />
          </button>
          {runsOpen && (
            <div className="border-t border-border divide-y divide-border">
              {workerRuns.map((run) => (
                <div key={run.id} className="flex items-center justify-between gap-3 px-4 py-2 text-xs">
                  <span className="text-muted-foreground shrink-0">
                    {new Date(run.created_at).toLocaleString('tr-TR')} · {QUESTION_WORKER_PROFILES[run.worker]?.label ?? run.worker}
                  </span>
                  <span className={`truncate text-right ${run.generated ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {run.generated ? 'Taslak üretildi' : run.reason || 'Üretilmedi'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <p className="text-muted-foreground text-sm">Yükleniyor…</p>
      ) : drafts.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-8 text-center">
          <p className="text-muted-foreground text-sm">Onay bekleyen AI soru taslağı yok 🎉</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {drafts.map((draft) => {
            const questions = editableQuestions[draft.id] || [];
            const busy = busyId === draft.id;
            const isOpen = expandedId === draft.id;
            return (
              <div key={draft.id} className="bg-card rounded-2xl border border-border overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId((cur) => (cur === draft.id ? null : draft.id))}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-surface"
                >
                  <div className="min-w-0 flex-1">
                    <span className="mb-1 inline-block text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                      {draft.gradeName} · {draft.lessonName} · {draft.unitTitle} · {draft.topicTitle}
                    </span>
                    <p className="truncate text-sm font-bold text-foreground">{draft.heading}</p>
                  </div>
                  <span className="shrink-0 text-xs font-black text-muted-foreground">{questions.length} soru</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                <div className="border-t border-border p-4 pt-3 sm:p-6 sm:pt-4">
                <p className="mb-3 text-xs text-muted-foreground">{new Date(draft.createdAt).toLocaleString('tr-TR')} tarihinde üretildi</p>

                <div className="mb-3 inline-flex rounded-lg border border-border p-0.5 text-xs font-bold">
                  {[false, true].map((student) => (
                    <button
                      key={String(student)}
                      type="button"
                      onClick={() => setStudentViewIds((prev) => ({ ...prev, [draft.id]: student }))}
                      className={`rounded-md px-3 py-1 ${!!studentViewIds[draft.id] === student ? 'bg-indigo-500/20 text-indigo-300' : 'text-muted-foreground'}`}
                    >
                      {student ? 'Öğrenci görünümü' : 'Düzenle'}
                    </button>
                  ))}
                </div>

                {studentViewIds[draft.id] ? (
                  <div className="space-y-4">
                    {questions.map((q, qIdx) => (
                      <div key={qIdx} className="space-y-1">
                        <QuestionAnswerKeyItem question={toStudentQuestion(q, qIdx)} index={qIdx} interactive />
                        {q.svg_prompt && (
                          <p className="rounded-lg border border-dashed border-border px-3 py-2 text-[11px] text-muted-foreground">
                            Şekil ({q.svg_position === 'below' ? 'sorunun altında' : 'sorunun üstünde'}) henüz üretilmedi — SVG tarifi: {q.svg_prompt}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                <div className="space-y-3">
                  {questions.map((q, qIdx) => {
                    const key = choiceListKey(q);
                    const list = q[key] || [];
                    return (
                      <div key={qIdx} className="rounded-xl border border-border p-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-black text-muted-foreground uppercase">
                            {qIdx + 1}. {q.type === 'blank' ? 'Boşluk Doldurma' : 'Çoktan Seçmeli'}
                          </span>
                          <button onClick={() => removeQuestion(draft.id, qIdx)} className="text-[10px] font-bold text-red-400 hover:underline">
                            Sil
                          </button>
                        </div>
                        {q.passage != null && (
                          <textarea
                            value={q.passage}
                            onChange={(e) => updatePassage(draft.id, qIdx, e.target.value)}
                            rows={4}
                            aria-label="Okuma metni"
                            className="w-full rounded-lg border-l-4 border-indigo-400/70 bg-indigo-500/5 p-2 text-xs text-foreground focus:border-indigo-500 outline-none"
                          />
                        )}
                        <textarea
                          value={q.question_text}
                          onChange={(e) => updateQuestionText(draft.id, qIdx, e.target.value)}
                          rows={2}
                          className="w-full rounded-lg border border-border bg-surface p-2 text-xs text-foreground resize-none focus:border-indigo-500 outline-none"
                        />
                        {hasLatex(q.question_text) && (
                          <div className="rounded-lg bg-indigo-500/10 px-2 py-1.5 text-xs text-indigo-200">
                            <MathText text={q.question_text} />
                          </div>
                        )}
                        <div className="space-y-1.5">
                          {list.map((c, cIdx) => (
                            <div key={cIdx} className="space-y-1">
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  name={`draft-${draft.id}-q-${qIdx}`}
                                  checked={c.is_correct}
                                  onChange={() => markCorrect(draft.id, qIdx, cIdx)}
                                  title="Doğru şık"
                                />
                                <input
                                  value={c.text}
                                  onChange={(e) => updateChoiceText(draft.id, qIdx, cIdx, e.target.value)}
                                  className={`flex-1 rounded-lg border p-1.5 text-xs outline-none ${c.is_correct ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-200' : 'border-border bg-surface text-foreground focus:border-indigo-500'}`}
                                />
                              </div>
                              {hasLatex(c.text) && (
                                <div className="ml-6 rounded-lg bg-indigo-500/10 px-2 py-1 text-xs text-indigo-200">
                                  <MathText text={c.text} />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        {q.svg_prompt && (
                          <p className="text-[10px] text-muted-foreground italic">SVG önerisi: {q.svg_prompt} ({q.svg_position === 'below' ? 'altta' : 'üstte'})</p>
                        )}
                      </div>
                    );
                  })}
                  {questions.length === 0 && (
                    <p className="text-xs text-muted-foreground italic">Tüm sorular silindi — kaydedilecek bir şey kalmadı.</p>
                  )}
                </div>
                )}

                <div className="mt-4 flex flex-wrap justify-end gap-2">
                  <button
                    onClick={() => handleRejectAll(draft)}
                    disabled={busy}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500/20 text-red-300 hover:bg-red-500/30 disabled:opacity-40"
                  >
                    Tümünü Reddet
                  </button>
                  <button
                    onClick={() => handleSave(draft, true)}
                    disabled={busy}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 disabled:opacity-40"
                  >
                    Kaydet ve Tekrar Üret
                  </button>
                  <button
                    onClick={() => handleSave(draft, false)}
                    disabled={busy}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                  >
                    Kaydet ({questions.length})
                  </button>
                </div>
                </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
