'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Cloud,
  FileDown,
  FileText,
  FolderOpen,
  Monitor,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import MathText from '@/app/src/components/MathText';
import { QuestionBoardModeModal } from '@/app/src/components/teacher/QuestionBoardModeModal';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

type CloudSet = {
  id: string;
  title: string;
  grade_name: string | null;
  lesson_name: string | null;
  question_ids: number[];
  updated_at: string;
};

type GradeOpt = { id: number; name: string; slug: string };
type LessonOpt = { id: number; name: string; slug: string };
type UnitOpt = { id: number; title: string; topics: { id: number; title: string }[] };
type QuestionType = QuizQuestion['type'];

const TYPE_META: Record<QuestionType, { label: string; short: string }> = {
  multiple_choice: { label: 'Çoktan Seçmeli', short: 'Test' },
  classical: { label: 'Klasik (Açık Uçlu)', short: 'Klasik' },
  blank: { label: 'Boşluk Doldurma', short: 'Boşluk' },
  matching: { label: 'Eşleştirme', short: 'Eşleştirme' },
};

const ALL_TYPES: QuestionType[] = ['multiple_choice', 'classical', 'blank', 'matching'];

type Tab = 'pick' | 'manage' | 'export';

export default function PaketlerClient({
  profileDefaults,
}: {
  profileDefaults: { school: string; teacherName: string };
}) {
  const [sets, setSets] = useState<CloudSet[]>([]);
  const [loadingSets, setLoadingSets] = useState(true);
  const [activeSetId, setActiveSetId] = useState<string | null>(null);
  const [setTitle, setSetTitle] = useState('Yeni Soru Paketi');
  const [selectedQuestions, setSelectedQuestions] = useState<QuizQuestion[]>([]);
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [tab, setTab] = useState<Tab>('pick');

  // Kademeli müfredat seçimi
  const [grades, setGrades] = useState<GradeOpt[]>([]);
  const [gradeId, setGradeId] = useState<number | ''>('');
  const [lessons, setLessons] = useState<LessonOpt[]>([]);
  const [lessonId, setLessonId] = useState<number | ''>('');
  const [units, setUnits] = useState<UnitOpt[]>([]);
  const [unitId, setUnitId] = useState<number | ''>('');
  const [selectedTopicIds, setSelectedTopicIds] = useState<number[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>(ALL_TYPES);

  const [poolQuestions, setPoolQuestions] = useState<QuizQuestion[]>([]);
  const [loadingPool, setLoadingPool] = useState(false);

  // Çıktı & Akıllı Tahta
  const [boardOpen, setBoardOpen] = useState(false);
  const [school, setSchool] = useState(profileDefaults.school);
  const [teacherName, setTeacherName] = useState(profileDefaults.teacherName);
  const [columns, setColumns] = useState<1 | 2>(1);
  const [busyExport, setBusyExport] = useState<'pdf' | 'key' | 'word' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const saveTimerRef = useRef<number | null>(null);

  const selectedGradeName = useMemo(
    () => grades.find((g) => g.id === gradeId)?.name ?? null,
    [grades, gradeId]
  );
  const selectedLessonName = useMemo(
    () => lessons.find((l) => l.id === lessonId)?.name ?? null,
    [lessons, lessonId]
  );
  const selectedIdSet = useMemo(() => new Set(selectedQuestions.map((q) => q.id)), [selectedQuestions]);

  const openSet = useCallback(async (id: string) => {
    setFeedback(null);
    const res = await fetch(`/api/ogretmen/paketler?id=${encodeURIComponent(id)}`);
    if (!res.ok) return;
    const data = (await res.json()) as { set: CloudSet; questions: QuizQuestion[] };
    setActiveSetId(data.set.id);
    setSetTitle(data.set.title);
    setSelectedQuestions(data.questions ?? []);
    setSyncState('saved');
  }, []);

  // İlk açılışta bulut paketleri + sınıflar
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/ogretmen/paketler').then((res) => (res.ok ? res.json() : { sets: [] })),
      fetch('/api/ogretmen/paketler/sorular').then((res) => (res.ok ? res.json() : { grades: [] })),
    ])
      .then(([setsRes, gradesRes]) => {
        if (cancelled) return;
        const list = (setsRes.sets as CloudSet[] | undefined) ?? [];
        setSets(list);
        setGrades((gradesRes.grades as GradeOpt[] | undefined) ?? []);
        setLoadingSets(false);
        if (list.length > 0) {
          void openSet(list[0].id);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingSets(false);
      });
    return () => {
      cancelled = true;
    };
  }, [openSet]);

  const createNewSet = async (initialQuestions: QuizQuestion[] = []) => {
    const defaultName =
      selectedGradeName && selectedLessonName
        ? `${selectedGradeName} ${selectedLessonName} Paketi`
        : 'Yeni Soru Paketi';
    setSyncState('saving');
    const res = await fetch('/api/ogretmen/paketler', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: defaultName,
        gradeName: selectedGradeName,
        lessonName: selectedLessonName,
        questionIds: initialQuestions.map((q) => q.id),
      }),
    });
    if (!res.ok) {
      setSyncState('error');
      return null;
    }
    const data = (await res.json()) as { set: CloudSet };
    setSets((prev) => [data.set, ...prev]);
    setActiveSetId(data.set.id);
    setSetTitle(data.set.title);
    setSelectedQuestions(initialQuestions);
    setSyncState('saved');
    return data.set;
  };

  const deleteSet = async (id: string) => {
    const res = await fetch(`/api/ogretmen/paketler?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) return;
    setSets((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (activeSetId === id) {
        if (next.length > 0) {
          void openSet(next[0].id);
        } else {
          setActiveSetId(null);
          setSetTitle('Yeni Soru Paketi');
          setSelectedQuestions([]);
          setSyncState('idle');
        }
      }
      return next;
    });
  };

  const scheduleCloudSave = useCallback(
    (id: string, nextTitle: string, nextQuestions: QuizQuestion[]) => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      setSyncState('saving');
      saveTimerRef.current = window.setTimeout(async () => {
        const res = await fetch('/api/ogretmen/paketler', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            title: nextTitle,
            gradeName: selectedGradeName ?? undefined,
            lessonName: selectedLessonName ?? undefined,
            questionIds: nextQuestions.map((q) => q.id),
          }),
        });
        if (!res.ok) {
          setSyncState('error');
          return;
        }
        const data = (await res.json()) as { set: CloudSet };
        setSets((prev) => [data.set, ...prev.filter((s) => s.id !== data.set.id)]);
        setSyncState('saved');
      }, 350);
    },
    [selectedGradeName, selectedLessonName]
  );

  // Sınıf -> Ders -> Ünite -> Konular
  useEffect(() => {
    if (!gradeId) return;
    let cancelled = false;
    fetch(`/api/ogretmen/paketler/sorular?gradeId=${gradeId}`)
      .then((res) => (res.ok ? res.json() : { lessons: [] }))
      .then((data) => {
        if (cancelled) return;
        setLessons((data.lessons as LessonOpt[] | undefined) ?? []);
        setLessonId('');
        setUnits([]);
        setUnitId('');
        setSelectedTopicIds([]);
        setPoolQuestions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [gradeId]);

  useEffect(() => {
    if (!lessonId) return;
    let cancelled = false;
    fetch(`/api/ogretmen/paketler/sorular?lessonId=${lessonId}`)
      .then((res) => (res.ok ? res.json() : { units: [] }))
      .then((data) => {
        if (cancelled) return;
        const uList = (data.units as UnitOpt[] | undefined) ?? [];
        setUnits(uList);
        setUnitId(uList[0]?.id ?? '');
        setSelectedTopicIds([]);
        setPoolQuestions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  const activeUnit = useMemo(() => units.find((u) => u.id === unitId) ?? null, [units, unitId]);

  // Seçili konular + soru tipleri değişince havuzu getir
  useEffect(() => {
    if (selectedTopicIds.length === 0) return;
    let cancelled = false;
    const params = new URLSearchParams({
      topicIds: selectedTopicIds.join(','),
      types: selectedTypes.join(','),
    });
    Promise.resolve()
      .then(() => {
        if (!cancelled) setLoadingPool(true);
        return fetch(`/api/ogretmen/paketler/sorular?${params.toString()}`);
      })
      .then((res) => (res.ok ? res.json() : { questions: [] }))
      .then((data) => {
        if (cancelled) return;
        setPoolQuestions((data.questions as QuizQuestion[] | undefined) ?? []);
        setLoadingPool(false);
      })
      .catch(() => {
        if (!cancelled) setLoadingPool(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedTopicIds, selectedTypes]);

  const toggleTopic = (tid: number) => {
    setSelectedTopicIds((prev) => {
      const next = prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid];
      if (next.length === 0) setPoolQuestions([]);
      return next;
    });
  };

  const toggleType = (t: QuestionType) => {
    setSelectedTypes((prev) => {
      if (prev.includes(t)) {
        return prev.length === 1 ? prev : prev.filter((x) => x !== t);
      }
      return [...prev, t];
    });
  };

  const toggleQuestionInSet = async (q: QuizQuestion) => {
    const exists = selectedIdSet.has(q.id);
    const next = exists ? selectedQuestions.filter((x) => x.id !== q.id) : [...selectedQuestions, q];
    setSelectedQuestions(next);
    if (!activeSetId) {
      await createNewSet(next);
    } else {
      scheduleCloudSave(activeSetId, setTitle, next);
    }
  };

  const moveQuestion = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= selectedQuestions.length) return;
    const next = [...selectedQuestions];
    [next[idx], next[target]] = [next[target], next[idx]];
    setSelectedQuestions(next);
    if (activeSetId) scheduleCloudSave(activeSetId, setTitle, next);
  };

  const removeQuestion = (id: number) => {
    const next = selectedQuestions.filter((q) => q.id !== id);
    setSelectedQuestions(next);
    if (activeSetId) scheduleCloudSave(activeSetId, setTitle, next);
  };

  const handleTitleChange = (val: string) => {
    setSetTitle(val);
    if (activeSetId) scheduleCloudSave(activeSetId, val, selectedQuestions);
  };

  const downloadExport = async (kind: 'pdf' | 'key' | 'word') => {
    if (selectedQuestions.length === 0) return;
    setBusyExport(kind);
    setFeedback(null);
    try {
      const endpoint = kind === 'word' ? '/api/ogretmen/paketler/word' : '/api/ogretmen/paketler/pdf';
      const subtitle = [selectedGradeName, selectedLessonName].filter(Boolean).join(' · ') || undefined;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: setTitle.trim() || 'Çalışma Kağıdı',
          subtitle,
          questionIds: selectedQuestions.map((q) => q.id),
          answerKey: kind === 'key',
          columns,
          school,
          teacherName,
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => null)) as { error?: string } | null;
        setFeedback(err?.error ?? 'İndirme sırasında bir hata oluştu.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download =
        kind === 'word'
          ? 'calisma-kagidi.docx'
          : kind === 'key'
            ? 'calisma-kagidi-cevap-anahtari.pdf'
            : 'calisma-kagidi.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setBusyExport(null);
    }
  };

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-28 pt-5 sm:gap-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className={`inline-flex items-center gap-1.5 text-sm font-bold hover:underline ${r.accent}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Öğretmen masası
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Cloud className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            {syncState === 'saving'
              ? 'Buluta kaydediliyor…'
              : syncState === 'saved'
                ? 'Buluta kaydedildi ✓'
                : syncState === 'error'
                  ? 'Kaydetme hatası'
                  : 'Telefondan seç, bilgisayardan aç'}
          </span>
        </div>

        <header className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <div>
            <p className={r.label}>Bulut soru çalışma masası</p>
            <h1 className={`mt-1 text-2xl leading-tight sm:text-3xl ${r.chrome}`}>Soru Paketlerim</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sınıf, ders ve konu seç; istediğin soru tiplerini topla, akıllı tahtada çöz veya PDF/Word indir.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void createNewSet([])}
            className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold ${r.btnNeon} ${r.btnText}`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Yeni Paket
          </button>
        </header>

        {/* Bulutta kayıtlı paketler şeridi */}
        <section aria-label="Kayıtlı paketlerim" className={`flex flex-col gap-2.5 p-4 ${r.panel}`}>
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground`}>
              <FolderOpen className="h-4 w-4" aria-hidden="true" /> Kayıtlı Paketlerim ({sets.length})
            </span>
          </div>
          {loadingSets ? (
            <div className="h-11 animate-pulse rounded-xl bg-surface-elevated" />
          ) : sets.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Henüz kayıtlı paketin yok. Aşağıdan konu ve soru seçtiğinde otomatik olarak ilk paketin oluşturulur.
            </p>
          ) : (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {sets.map((st) => {
                const active = st.id === activeSetId;
                return (
                  <div
                    key={st.id}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                      active ? `${r.neonBorder} ${r.tint}` : 'border-[var(--edge)] bg-[var(--panel-solid)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => void openSet(st.id)}
                      className="flex flex-col text-left"
                    >
                      <span className="font-bold text-default">{st.title}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {[st.grade_name, st.lesson_name, `${st.question_ids?.length ?? 0} soru`].filter(Boolean).join(' · ')}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteSet(st.id)}
                      aria-label={`${st.title} paketini sil`}
                      className="rounded-lg p-1 text-muted-foreground hover:bg-red-500/10 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 3 Adımlı Sekme Çubuğu */}
        <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Paket adımları">
          {(
            [
              { id: 'pick', label: '1 · Soru Seç' },
              { id: 'manage', label: `2 · Paketim (${selectedQuestions.length})` },
              { id: 'export', label: '3 · Çöz & İndir' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`min-h-11 rounded-xl border px-3 text-xs font-bold transition sm:text-sm ${
                  active
                    ? `${r.neonBorder} ${r.tint} ${r.accent}`
                    : 'border-[var(--edge)] bg-[var(--panel-solid)] text-muted-foreground hover:text-default'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* ADIM 1: SORU SEÇ */}
        {tab === 'pick' && (
          <section className={`flex flex-col gap-4 p-4 sm:p-6 ${r.panel}`}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                Sınıf
                <select
                  value={gradeId}
                  onChange={(e) => {
                    const next = e.target.value ? Number(e.target.value) : '';
                    setGradeId(next);
                    if (!next) {
                      setLessons([]);
                      setLessonId('');
                      setUnits([]);
                      setUnitId('');
                      setSelectedTopicIds([]);
                      setPoolQuestions([]);
                    }
                  }}
                  className="min-h-11 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium text-default"
                >
                  <option value="">Sınıf seç…</option>
                  {grades.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                Ders
                <select
                  value={lessonId}
                  disabled={!gradeId}
                  onChange={(e) => {
                    const next = e.target.value ? Number(e.target.value) : '';
                    setLessonId(next);
                    if (!next) {
                      setUnits([]);
                      setUnitId('');
                      setSelectedTopicIds([]);
                      setPoolQuestions([]);
                    }
                  }}
                  className="min-h-11 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium text-default disabled:opacity-50"
                >
                  <option value="">Ders seç…</option>
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                Ünite
                <select
                  value={unitId}
                  disabled={!lessonId}
                  onChange={(e) => setUnitId(e.target.value ? Number(e.target.value) : '')}
                  className="min-h-11 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-medium text-default disabled:opacity-50"
                >
                  <option value="">Ünite seç…</option>
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {activeUnit && (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">Konular (birden fazla seçebilirsin)</span>
                  <button
                    type="button"
                    onClick={() => {
                      const unitTopicIds = activeUnit.topics.map((t) => t.id);
                      const allSelected = unitTopicIds.every((id) => selectedTopicIds.includes(id));
                      setSelectedTopicIds(
                        allSelected
                          ? selectedTopicIds.filter((id) => !unitTopicIds.includes(id))
                          : Array.from(new Set([...selectedTopicIds, ...unitTopicIds]))
                      );
                    }}
                    className={`text-xs font-bold hover:underline ${r.accent}`}
                  >
                    Ünitedeki tüm konuları seç / kaldır
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeUnit.topics.map((tp) => {
                    const active = selectedTopicIds.includes(tp.id);
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => toggleTopic(tp.id)}
                        className={`min-h-9 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? `${r.neonBorder} ${r.tint} ${r.accent}`
                            : 'border-[var(--edge)] bg-[var(--panel-solid)] text-default hover:border-[var(--neon)]'
                        }`}
                      >
                        {tp.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Soru Tipi Filtresi */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--edge)] pt-3">
              <span className="text-xs font-bold text-muted-foreground">Soru Tipi:</span>
              {ALL_TYPES.map((t) => {
                const active = selectedTypes.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleType(t)}
                    className={`min-h-8 rounded-lg border px-2.5 text-xs font-bold transition ${
                      active
                        ? `${r.neonBorder} ${r.tint} ${r.accent}`
                        : 'border-[var(--edge)] bg-[var(--panel-solid)] text-muted-foreground'
                    }`}
                  >
                    {TYPE_META[t].label}
                  </button>
                );
              })}
            </div>

            {/* Havuz Sonuçları */}
            {selectedTopicIds.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Soruları görmek için yukarıdan sınıf, ders, ünite ve en az bir konu seç.
              </p>
            ) : loadingPool ? (
              <div className="h-40 animate-pulse rounded-2xl bg-surface-elevated" />
            ) : poolQuestions.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Seçilen konularda bu filtreye uygun soru bulunamadı.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {poolQuestions.map((q) => {
                  const added = selectedIdSet.has(q.id);
                  return (
                    <li
                      key={q.id}
                      className={`flex flex-col gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-start sm:justify-between ${
                        added ? `${r.neonBorder} ${r.tint}` : 'border-[var(--edge)] bg-[var(--panel-solid)]'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <span className="inline-flex rounded-md bg-[var(--track)] px-2 py-0.5 text-[11px] font-bold text-muted-foreground">
                          {TYPE_META[q.type].short}
                        </span>
                        <div className="text-sm text-default">
                          <MathText text={q.question_text} />
                        </div>
                        {q.type === 'multiple_choice' && (
                          <div className="grid grid-cols-1 gap-1 pt-1 text-xs text-muted-foreground sm:grid-cols-2">
                            {q.choices.map((c, idx) => (
                              <div key={c.id} className={c.is_correct ? 'font-bold text-emerald-600 dark:text-emerald-400' : ''}>
                                {String.fromCharCode(65 + idx)}) <MathText text={c.text} />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => void toggleQuestionInSet(q)}
                        className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
                          added
                            ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : `${r.btnNeon} ${r.btnText}`
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" /> Pakette
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" aria-hidden="true" /> Ekle
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        {/* ADIM 2: PAKETİM */}
        {tab === 'manage' && (
          <section className={`flex flex-col gap-4 p-4 sm:p-6 ${r.panel}`}>
            <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
              Paket Adı
              <input
                type="text"
                value={setTitle}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Örn. 6-A Kesirler Tekrarı"
                className="min-h-11 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm font-semibold text-default"
              />
            </label>

            {selectedQuestions.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Paketinde henüz soru yok. &ldquo;1 · Soru Seç&rdquo; sekmesinden soru ekleyebilirsin.
              </p>
            ) : (
              <ol className="flex flex-col gap-2.5">
                {selectedQuestions.map((q, idx) => (
                  <li
                    key={q.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] p-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-xs font-extrabold text-default">{idx + 1}.</span>
                        <span className="rounded bg-[var(--track)] px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                          {TYPE_META[q.type].short}
                        </span>
                      </div>
                      <div className="text-sm text-default">
                        <MathText text={q.question_text} />
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveQuestion(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Yukarı taşı"
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-[var(--track)] disabled:opacity-30"
                      >
                        <ArrowUp className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveQuestion(idx, 1)}
                        disabled={idx === selectedQuestions.length - 1}
                        aria-label="Aşağı taşı"
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-[var(--track)] disabled:opacity-30"
                      >
                        <ArrowDown className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeQuestion(q.id)}
                        aria-label="Paketten çıkar"
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-500"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        )}

        {/* ADIM 3: ÇÖZ & İNDİR */}
        {tab === 'export' && (
          <section className={`flex flex-col gap-5 p-4 sm:p-6 ${r.panel}`}>
            {selectedQuestions.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Önce paketine soru eklemelisin.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                    Okul Adı (İsteğe Bağlı)
                    <input
                      type="text"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className="min-h-10 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm text-default"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                    Öğretmen Adı (İsteğe Bağlı)
                    <input
                      type="text"
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      className="min-h-10 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm text-default"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
                    PDF Sütun Düzeni
                    <select
                      value={columns}
                      onChange={(e) => setColumns(Number(e.target.value) === 2 ? 2 : 1)}
                      className="min-h-10 rounded-xl border border-[var(--edge)] bg-[var(--panel-solid)] px-3 text-sm text-default"
                    >
                      <option value={1}>Tek sütun (geniş)</option>
                      <option value={2}>İki sütun (az sayfa)</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <button
                    type="button"
                    onClick={() => setBoardOpen(true)}
                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold ${r.btnNeon} ${r.btnText}`}
                  >
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                    Akıllı Tahtada Çöz
                  </button>
                  <button
                    type="button"
                    disabled={busyExport !== null}
                    onClick={() => void downloadExport('pdf')}
                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold ${r.item} ${r.itemHover} disabled:opacity-50`}
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    {busyExport === 'pdf' ? 'Hazırlanıyor…' : 'Öğrenci Kağıdı (PDF)'}
                  </button>
                  <button
                    type="button"
                    disabled={busyExport !== null}
                    onClick={() => void downloadExport('key')}
                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold ${r.item} ${r.itemHover} disabled:opacity-50`}
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    {busyExport === 'key' ? 'Hazırlanıyor…' : 'Cevap Anahtarı (PDF)'}
                  </button>
                  <button
                    type="button"
                    disabled={busyExport !== null}
                    onClick={() => void downloadExport('word')}
                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold ${r.item} ${r.itemHover} disabled:opacity-50`}
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {busyExport === 'word' ? 'Hazırlanıyor…' : 'Word (.docx) İndir'}
                  </button>
                </div>

                {feedback && <p className="text-sm font-semibold text-red-500">{feedback}</p>}
              </>
            )}
          </section>
        )}
      </main>

      {/* Sabit Alt Hızlı Eylem Çubuğu */}
      {selectedQuestions.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--edge)] bg-[var(--panel-solid)]/95 px-4 py-3 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-default sm:text-sm">
              Pakette <span className={r.accent}>{selectedQuestions.length}</span> soru seçili
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBoardOpen(true)}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sm:text-sm ${r.btnNeon} ${r.btnText}`}
              >
                <Monitor className="h-4 w-4" aria-hidden="true" />
                Tahtada Çöz
              </button>
              <button
                type="button"
                onClick={() => setTab('export')}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold sm:text-sm ${r.item} ${r.itemHover}`}
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                PDF / Word
              </button>
            </div>
          </div>
        </div>
      )}

      <QuestionBoardModeModal
        open={boardOpen}
        onClose={() => setBoardOpen(false)}
        questions={selectedQuestions}
        title={setTitle}
        subtitle={[selectedGradeName, selectedLessonName].filter(Boolean).join(' · ') || undefined}
      />
    </div>
  );
}
