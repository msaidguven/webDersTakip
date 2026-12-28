'use client';

import { useState } from 'react';
import useSWR from 'swr';
import {
  Check,
  ClipboardCheck,
  Copy,
  KeyRound,
  MessageCircle,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  UserMinus,
  Users,
} from 'lucide-react';
import type {
  TeacherClassAssignmentItem,
  TeacherClassDetail,
  TeacherClassSummary,
} from '@/app/src/lib/teacherClasses';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';

const fetchClasses = async (): Promise<TeacherClassSummary[]> => {
  const res = await fetch('/api/ogretmen/siniflar');
  if (!res.ok) throw new Error('Sınıflar yüklenemedi');
  const data = (await res.json()) as { classes: TeacherClassSummary[] };
  return data.classes;
};

const fetchClassDetail = async ([, classId]: [string, string]): Promise<TeacherClassDetail> => {
  const res = await fetch(`/api/ogretmen/siniflar/${classId}`);
  if (!res.ok) throw new Error('Sınıf detayı yüklenemedi');
  const data = (await res.json()) as { class: TeacherClassDetail };
  return data.class;
};

const fetchClassAssignments = async ([, classId]: [string, string]): Promise<TeacherClassAssignmentItem[]> => {
  const res = await fetch(`/api/ogretmen/siniflar/${classId}/odevler`);
  if (!res.ok) throw new Error('Ödevler yüklenemedi');
  const data = (await res.json()) as { assignments: TeacherClassAssignmentItem[] };
  return data.assignments;
};

export type ClassOptionGrade = {
  id: number;
  name: string;
  lessons: { id: number; name: string }[];
};

const BRANCH_OPTIONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'R'] as const;

function buildAutoClassName(gradeName: string, branch: string, lessonName: string): string {
  const num = gradeName.match(/^\d+/)?.[0];
  const prefix = branch && num ? `${num}/${branch}` : gradeName;
  return `${prefix} ${lessonName}`.trim();
}

function formatDateTr(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

export function SiniflarimClient({ gradeOptions = [] }: { gradeOptions?: ClassOptionGrade[] }) {
  const { data: classes, mutate: mutateList, isLoading } = useSWR<TeacherClassSummary[]>(
    'teacher-classes-list',
    fetchClasses,
    { revalidateOnFocus: false }
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const effectiveSelectedId = selectedId && classes?.some((c) => c.id === selectedId)
    ? selectedId
    : classes?.[0]?.id ?? null;

  const { data: detail, mutate: mutateDetail, isLoading: detailLoading } = useSWR<TeacherClassDetail>(
    effectiveSelectedId ? ['teacher-class-detail', effectiveSelectedId] : null,
    fetchClassDetail,
    { revalidateOnFocus: false }
  );

  const { data: assignments, mutate: mutateAssignments } = useSWR<TeacherClassAssignmentItem[]>(
    effectiveSelectedId ? ['teacher-class-assignments', effectiveSelectedId] : null,
    fetchClassAssignments,
    { revalidateOnFocus: false }
  );

  const [showForm, setShowForm] = useState(false);
  const [selectedGradeId, setSelectedGradeId] = useState<string>(() =>
    gradeOptions[0] ? String(gradeOptions[0].id) : ''
  );
  const [selectedBranch, setSelectedBranch] = useState<string>('A');
  const [selectedLessonName, setSelectedLessonName] = useState<string>(() =>
    gradeOptions[0]?.lessons[0]?.name ?? ''
  );
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskTarget, setTaskTarget] = useState(15);
  const [taskDueDate, setTaskDueDate] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedGradeOption = gradeOptions.find((g) => String(g.id) === selectedGradeId) ?? gradeOptions[0] ?? null;
  const availableLessons = selectedGradeOption?.lessons ?? [];
  const activeLessonName = availableLessons.some((l) => l.name === selectedLessonName)
    ? selectedLessonName
    : availableLessons[0]?.name ?? '';
  const previewClassName =
    selectedGradeOption && activeLessonName
      ? buildAutoClassName(selectedGradeOption.name, selectedBranch, activeLessonName)
      : '';

  const handleGradeChange = (nextGradeId: string) => {
    setSelectedGradeId(nextGradeId);
    const nextGrade = gradeOptions.find((g) => String(g.id) === nextGradeId);
    if (nextGrade && !nextGrade.lessons.some((l) => l.name === selectedLessonName)) {
      setSelectedLessonName(nextGrade.lessons[0]?.name ?? '');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGradeOption || !activeLessonName) return;
    const autoName = buildAutoClassName(selectedGradeOption.name, selectedBranch, activeLessonName);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/ogretmen/siniflar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: autoName,
          gradeName: selectedGradeOption.name,
          lessonName: activeLessonName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sınıf oluşturulamadı');
      setShowForm(false);
      await mutateList();
      setSelectedId((data.class as TeacherClassSummary).id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sınıf oluşturulamadı');
    } finally {
      setBusy(false);
    }
  };

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // clipboard izni yoksa sessiz geç
    }
  };

  const handlePatch = async (classId: string, body: Record<string, unknown>) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/ogretmen/siniflar/${classId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Güncellenemedi');
      await Promise.all([mutateList(), mutateDetail()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Güncellenemedi');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteClass = async (classId: string) => {
    if (!window.confirm('Bu sınıfı ve tüm öğrenci bağlantılarını silmek istediğinize emin misiniz?')) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/ogretmen/siniflar/${classId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Sınıf silinemedi');
      setSelectedId(null);
      await mutateList();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sınıf silinemedi');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveStudent = async (classId: string, studentId: string) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/ogretmen/siniflar/${classId}/ogrenciler?studentId=${encodeURIComponent(studentId)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Öğrenci çıkarılamadı');
      await Promise.all([mutateDetail(), mutateList(), mutateAssignments()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Öğrenci çıkarılamadı');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveSelectedId || !taskTitle.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/ogretmen/siniflar/${effectiveSelectedId}/odevler`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: taskTitle.trim(),
          targetQuestionCount: Number(taskTarget) || 15,
          dueDate: taskDueDate || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ödev oluşturulamadı');
      setTaskTitle('');
      setTaskTarget(15);
      setTaskDueDate('');
      setShowTaskForm(false);
      await mutateAssignments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ödev oluşturulamadı');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTask = async (classId: string, assignmentId: string) => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/ogretmen/siniflar/${classId}/odevler?assignmentId=${encodeURIComponent(assignmentId)}`,
        { method: 'DELETE' }
      );
      if (!res.ok) throw new Error('Ödev silinemedi');
      await mutateAssignments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ödev silinemedi');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`${roboticFontVars} ${r.root} min-h-[calc(100vh-4.5rem)]`}>
      <main className="mx-auto max-w-6xl px-4 pb-12 pt-5 sm:px-8 sm:pt-8">
        <div className="flex flex-col gap-5">
          {/* Başlık */}
          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[22px] p-4 sm:p-5 ${r.panel} ${r.hero}`}>
            <span className={r.scan} aria-hidden="true" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className={`text-xl sm:text-2xl ${r.chrome}`}>Sınıflarım</h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Önizleme · Yalnız Admin
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Sınıf oluşturun, katılım kodunu paylaşın ve öğrencilerin haftalık soru özetini görün. Diğer öğretmenler henüz bu bölümü görmez.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-bold text-white active:scale-[0.98] ${r.btnNeon} ${r.btnText}`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Yeni Sınıf
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {/* Sınıf Oluşturma Formu */}
          {showForm && (
            <form onSubmit={handleCreate} className={`flex flex-col gap-3 rounded-[20px] p-4 ${r.panel}`}>
              <div className="grid gap-3 sm:grid-cols-[1fr_110px_1.6fr_auto] sm:items-end">
                <div>
                  <label htmlFor="class-grade" className={`mb-1 block text-xs font-bold ${r.ink}`}>Sınıf Seviyesi</label>
                  <select
                    id="class-grade"
                    value={selectedGradeOption ? String(selectedGradeOption.id) : ''}
                    onChange={(e) => handleGradeChange(e.target.value)}
                    className="h-10 w-full rounded-xl border border-default bg-surface px-3 text-sm text-default outline-none focus:border-[var(--neon)]"
                  >
                    {gradeOptions.map((g) => (
                      <option key={g.id} value={String(g.id)}>{g.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="class-branch" className={`mb-1 block text-xs font-bold ${r.ink}`}>Şube</label>
                  <select
                    id="class-branch"
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="h-10 w-full rounded-xl border border-default bg-surface px-3 text-sm text-default outline-none focus:border-[var(--neon)]"
                  >
                    {BRANCH_OPTIONS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                    <option value="">Şubesiz</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="class-lesson" className={`mb-1 block text-xs font-bold ${r.ink}`}>Ders</label>
                  <select
                    id="class-lesson"
                    value={activeLessonName}
                    onChange={(e) => setSelectedLessonName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-default bg-surface px-3 text-sm text-default outline-none focus:border-[var(--neon)]"
                  >
                    {availableLessons.map((l) => (
                      <option key={l.id} value={l.name}>{l.name}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={busy || !previewClassName}
                  className={`h-10 rounded-xl px-5 text-sm font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
                >
                  Oluştur
                </button>
              </div>
              {previewClassName && (
                <p className="text-xs text-muted-foreground">
                  Oluşturulacak sınıf: <span className={`font-extrabold ${r.ink}`}>{previewClassName}</span>
                </p>
              )}
            </form>
          )}

          {/* İçerik */}
          {isLoading ? (
            <div className={`h-48 animate-pulse rounded-[22px] ${r.panel}`} />
          ) : !classes || classes.length === 0 ? (
            <div className={`flex flex-col items-center justify-center gap-3 rounded-[22px] p-10 text-center ${r.panel}`}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${r.chipBox}`}>
                <Users className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className={`text-base font-extrabold ${r.ink}`}>Henüz sınıf oluşturmadınız</h2>
              <p className="max-w-md text-sm text-muted-foreground">
                “Yeni Sınıf” butonuna tıklayarak ilk sınıfınızı açın; sistem öğrencilerin katılacağı 6 haneli tekil bir kod üretecek.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
              {/* Sınıf Listesi */}
              <div className="flex flex-col gap-2.5">
                {classes.map((cls) => {
                  const active = cls.id === effectiveSelectedId;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setSelectedId(cls.id)}
                      className={`flex w-full flex-col gap-1.5 rounded-[18px] p-3.5 text-left transition-all ${r.item} ${active ? 'ring-2 ring-[var(--neon)]' : r.itemHover}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`truncate text-sm font-extrabold ${r.ink}`}>{cls.name}</span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${cls.isActive ? r.badge : 'bg-zinc-500/15 text-muted-foreground'}`}>
                          {cls.isActive ? `${cls.memberCount} öğrenci` : 'Pasif'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="truncate">{[cls.gradeName, cls.lessonName].filter(Boolean).join(' · ') || 'Genel sınıf'}</span>
                        <span className="shrink-0 font-mono font-bold tracking-wider">{cls.joinCode}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Seçili Sınıf Detayı */}
              <section className={`rounded-[22px] p-4 sm:p-5 ${r.panel}`}>
                {detailLoading || !detail ? (
                  <div className="h-44 animate-pulse rounded-xl bg-surface-elevated" />
                ) : (
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--edge)' }}>
                      <div className="min-w-0">
                        <h2 className={`text-lg font-extrabold ${r.ink}`}>{detail.name}</h2>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {[detail.gradeName, detail.lessonName].filter(Boolean).join(' · ') || 'Sınıf detayı'}
                          {' · '}{detail.memberCount} öğrenci
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handlePatch(detail.id, { isActive: !detail.isActive })}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${r.btnGhost}`}
                        >
                          {detail.isActive ? 'Sınıfı Pasife Al' : 'Sınıfı Aktifleştir'}
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDeleteClass(detail.id)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-500/15 dark:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Sil
                        </button>
                      </div>
                    </div>

                    {/* Katılım Kodu Kutusu */}
                    <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5 ${r.item}`}>
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${r.chipBox}`}>
                          <KeyRound className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            Öğrenci Katılım Kodu
                          </div>
                          <div className={`font-mono text-xl font-extrabold tracking-[0.2em] ${r.accent}`}>
                            {detail.joinCode}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(
                            `Merhaba, "${detail.name}" sınıfımıza katılmak için DersTakip.net profilinizde şu kodu girebilirsiniz: ${detail.joinCode}\nhttps://www.derstakip.net/profil`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-3 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(detail.joinCode, detail.id)}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold ${r.btnGhost}`}
                        >
                          {copiedId === detail.id ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedId === detail.id ? 'Kopyalandı' : 'Kodu Kopyala'}
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handlePatch(detail.id, { regenerateCode: true })}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold ${r.btnGhost}`}
                          title="Eski kodu geçersiz kılıp yeni kod üretir"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                          Yenile
                        </button>
                      </div>
                    </div>

                    {/* Faz 2: Haftalık Sınıf Analizi */}
                    {detail.members.length > 0 && (
                      <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-3 gap-2.5">
                          <div className={`rounded-2xl p-3 text-center ${r.item}`}>
                            <div className={`text-lg font-extrabold tabular-nums ${r.accent}`}>
                              {detail.analytics.activeThisWeek} / {detail.analytics.totalMembers}
                            </div>
                            <div className="text-[11px] font-semibold text-muted-foreground">Haftalık Aktif</div>
                          </div>
                          <div className={`rounded-2xl p-3 text-center ${r.item}`}>
                            <div className={`text-lg font-extrabold tabular-nums ${r.ink}`}>
                              {detail.analytics.weeklyTotalSolved}
                            </div>
                            <div className="text-[11px] font-semibold text-muted-foreground">7 Günlük Soru</div>
                          </div>
                          <div className={`rounded-2xl p-3 text-center ${r.item}`}>
                            <div className={`text-lg font-extrabold tabular-nums ${r.ink}`}>
                              {detail.analytics.weeklyAccuracy != null ? `%${detail.analytics.weeklyAccuracy}` : '—'}
                            </div>
                            <div className="text-[11px] font-semibold text-muted-foreground">Sınıf Doğruluğu</div>
                          </div>
                        </div>

                        {detail.analytics.strugglingTopics.length > 0 && (
                          <div className={`rounded-2xl p-3.5 ${r.item}`}>
                            <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                              En Çok Zorlanılan Konular (Son 7 Gün)
                            </h3>
                            <ul className="space-y-1.5">
                              {detail.analytics.strugglingTopics.map((t) => (
                                <li key={t.topicId} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                                  <span className={`truncate font-semibold ${r.ink}`}>{t.title}</span>
                                  <span className="shrink-0 tabular-nums text-muted-foreground">
                                    %{t.accuracy} · {t.answered} soru
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Faz 3: Sınıf Ödev / Görevleri */}
                    <div className="flex flex-col gap-2.5 border-t pt-4" style={{ borderColor: 'var(--edge)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                          <ClipboardCheck className={`h-3.5 w-3.5 ${r.accent}`} aria-hidden="true" />
                          Sınıf Ödevleri ({assignments?.length ?? 0})
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowTaskForm((v) => !v)}
                          className={`inline-flex min-h-8 items-center gap-1 rounded-xl px-3 text-xs font-bold ${r.btnGhost}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Ödev Ver
                        </button>
                      </div>

                      {showTaskForm && (
                        <form onSubmit={handleCreateTask} className={`grid gap-2.5 rounded-2xl p-3 sm:grid-cols-[1.6fr_96px_140px_auto] sm:items-end ${r.item}`}>
                          <div>
                            <label htmlFor="task-title" className={`mb-1 block text-[11px] font-bold ${r.ink}`}>Ödev Başlığı *</label>
                            <input
                              id="task-title"
                              required
                              maxLength={120}
                              value={taskTitle}
                              onChange={(e) => setTaskTitle(e.target.value)}
                              placeholder="Örn. Haftalık tekrar görevi"
                              className="h-9 w-full rounded-xl border border-default bg-surface px-3 text-xs text-default outline-none focus:border-[var(--neon)]"
                            />
                          </div>
                          <div>
                            <label htmlFor="task-target" className={`mb-1 block text-[11px] font-bold ${r.ink}`}>Hedef Soru</label>
                            <input
                              id="task-target"
                              type="number"
                              min={1}
                              max={200}
                              value={taskTarget}
                              onChange={(e) => setTaskTarget(Number(e.target.value))}
                              className="h-9 w-full rounded-xl border border-default bg-surface px-2.5 text-xs tabular-nums text-default outline-none focus:border-[var(--neon)]"
                            />
                          </div>
                          <div>
                            <label htmlFor="task-due" className={`mb-1 block text-[11px] font-bold ${r.ink}`}>Son Tarih</label>
                            <input
                              id="task-due"
                              type="date"
                              value={taskDueDate}
                              onChange={(e) => setTaskDueDate(e.target.value)}
                              className="h-9 w-full rounded-xl border border-default bg-surface px-2 text-xs text-default outline-none focus:border-[var(--neon)]"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={busy || !taskTitle.trim()}
                            className={`h-9 rounded-xl px-4 text-xs font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
                          >
                            Kaydet
                          </button>
                        </form>
                      )}

                      {assignments && assignments.length > 0 && (
                        <ul className="space-y-2">
                          {assignments.map((a) => (
                            <li key={a.id} className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2.5 ${r.item}`}>
                              <div className="min-w-0">
                                <div className={`truncate text-xs font-extrabold ${r.ink}`}>{a.title}</div>
                                <div className="mt-0.5 text-[11px] text-muted-foreground">
                                  Hedef: {a.targetQuestionCount} soru
                                  {a.dueDate ? ` · Son: ${formatDateTr(a.dueDate)}` : ''}
                                  {' · '}
                                  <span className="font-semibold text-default">
                                    {a.completedCount}/{a.totalMembers} öğrenci tamamladı
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleDeleteTask(detail.id, a.id)}
                                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Sil
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Öğrenci Listesi */}
                    <div>
                      <h3 className={`mb-1 text-xs font-extrabold uppercase tracking-wider text-muted-foreground`}>
                        Kayıtlı Öğrenciler ({detail.members.length})
                      </h3>
                      <p className="mb-2.5 text-[11px] text-muted-foreground">
                        KVKK ilkesi gereği yalnızca öğrencinin görünen adı, haftalık soru sayısı ve doğruluk oranı gösterilir.
                      </p>
                      {detail.members.length === 0 ? (
                        <div className={`rounded-2xl p-6 text-center text-sm text-muted-foreground ${r.item}`}>
                          Henüz bu sınıfa katılan öğrenci yok. Katılım kodunu paylaştığınızda öğrenciler burada listelenir.
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[460px] text-left text-sm">
                            <thead>
                              <tr className="border-b text-[11px] font-bold uppercase tracking-wider text-muted-foreground" style={{ borderColor: 'var(--edge)' }}>
                                <th className="py-2 pr-3">Öğrenci</th>
                                <th className="py-2 px-3">Son 7 Gün</th>
                                <th className="py-2 px-3">Doğruluk</th>
                                <th className="py-2 px-3">Katılım</th>
                                <th className="py-2 pl-3 text-right">İşlem</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y" style={{ borderColor: 'var(--edge)' }}>
                              {detail.members.map((m) => {
                                const acc = m.weeklySolved > 0 ? Math.round((m.weeklyCorrect / m.weeklySolved) * 100) : null;
                                return (
                                  <tr key={m.studentId} className="text-xs sm:text-sm">
                                    <td className={`py-2.5 pr-3 font-bold ${r.ink}`}>{m.displayName}</td>
                                    <td className="py-2.5 px-3 tabular-nums text-muted-foreground">
                                      {m.weeklySolved} soru
                                    </td>
                                    <td className="py-2.5 px-3 tabular-nums text-muted-foreground">
                                      {acc != null ? `%${acc}` : '—'}
                                    </td>
                                    <td className="py-2.5 px-3 text-muted-foreground">
                                      {formatDateTr(m.joinedAt)}
                                    </td>
                                    <td className="py-2.5 pl-3 text-right">
                                      <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => handleRemoveStudent(detail.id, m.studentId)}
                                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                                        title="Sınıftan çıkar"
                                      >
                                        <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                                        Çıkar
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
