'use client';

// Öğrenci profilindeki "Sınıfa Katıl" kartı (2026-12-28 — Faz 1, şimdilik yalnız gerçek admin görür).
import { useState } from 'react';
import useSWR from 'swr';
import { CheckCircle2, ClipboardCheck, KeyRound, LogOut, ShieldAlert, Users } from 'lucide-react';
import type { StudentAssignmentItem, StudentClassItem } from '@/app/src/lib/teacherClasses';
import r from '@/app/src/components/robotic/robotic.module.css';

const fetchJoined = async (): Promise<StudentClassItem[]> => {
  const res = await fetch('/api/ogretmen/sinif-katil');
  if (!res.ok) throw new Error('Sınıflar yüklenemedi');
  const data = (await res.json()) as { classes: StudentClassItem[] };
  return data.classes;
};

const fetchMyAssignments = async (): Promise<StudentAssignmentItem[]> => {
  const res = await fetch('/api/ogretmen/odevlerim');
  if (!res.ok) throw new Error('Ödevler yüklenemedi');
  const data = (await res.json()) as { assignments: StudentAssignmentItem[] };
  return data.assignments;
};

export function StudentJoinClassCard() {
  const { data: joined, mutate, isLoading } = useSWR<StudentClassItem[]>(
    'student-joined-classes-admin-preview',
    fetchJoined,
    { revalidateOnFocus: false }
  );
  const { data: assignments, mutate: mutateAssignments } = useSWR<StudentAssignmentItem[]>(
    'student-assignments-admin-preview',
    fetchMyAssignments,
    { revalidateOnFocus: false }
  );
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (cleaned.length < 4) return;
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch('/api/ogretmen/sinif-katil', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ joinCode: cleaned }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sınıfa katılınamadı');
      setCode('');
      setNotice({ ok: true, text: `${data.className} sınıfına katıldınız.` });
      await Promise.all([mutate(), mutateAssignments()]);
    } catch (err) {
      setNotice({ ok: false, text: err instanceof Error ? err.message : 'Sınıfa katılınamadı' });
    } finally {
      setBusy(false);
    }
  };

  const handleLeave = async (classId: string) => {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/ogretmen/sinif-katil?classId=${encodeURIComponent(classId)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Sınıftan ayrılınamadı');
      setNotice({ ok: true, text: 'Sınıftan ayrıldınız.' });
      await Promise.all([mutate(), mutateAssignments()]);
    } catch (err) {
      setNotice({ ok: false, text: err instanceof Error ? err.message : 'Sınıftan ayrılınamadı' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="sinifa-katil-baslik" className={`flex flex-col gap-3.5 p-4 sm:p-5 ${r.panel}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className={`h-10 w-10 shrink-0 ${r.chipBox}`} aria-hidden="true">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h2 id="sinifa-katil-baslik" className="text-sm font-bold text-default">Sınıfa Katıl</h2>
            <p className="text-xs text-muted-foreground">Öğretmeninizin verdiği 6 haneli katılım kodunu girin.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/12 px-2 py-0.5 text-[10.5px] font-bold text-amber-700 dark:text-amber-300">
          <ShieldAlert className="h-3 w-3" aria-hidden="true" />
          Yalnız Admin
        </span>
      </div>

      <form onSubmit={handleJoin} className="flex flex-wrap items-center gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))}
          placeholder="Örn. K7M9P2"
          aria-label="Sınıf katılım kodu"
          className="h-10 min-w-[160px] flex-1 rounded-xl border border-default bg-surface px-3 font-mono text-sm font-bold tracking-widest text-default uppercase outline-none focus:border-[var(--neon)]"
        />
        <button
          type="submit"
          disabled={busy || code.trim().length < 4}
          className={`inline-flex h-10 shrink-0 items-center justify-center rounded-xl px-4 text-xs font-bold text-white disabled:opacity-50 ${r.btnNeon} ${r.btnText}`}
        >
          Katıl
        </button>
      </form>

      {notice && (
        <p className={`text-xs font-semibold ${notice.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {notice.text}
        </p>
      )}

      {!isLoading && joined && joined.length > 0 && (
        <ul className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--edge)' }}>
          {joined.map((cls) => (
            <li key={cls.classId} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 ${r.item}`}>
              <div className="flex min-w-0 items-center gap-2.5">
                <Users className={`h-4 w-4 shrink-0 ${r.accent}`} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-default">{cls.name}</div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {cls.teacherName}
                    {[cls.gradeName, cls.lessonName].filter(Boolean).length > 0
                      ? ` · ${[cls.gradeName, cls.lessonName].filter(Boolean).join(' ')}`
                      : ''}
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleLeave(cls.classId)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Ayrıl
              </button>
            </li>
          ))}
        </ul>
      )}

      {assignments && assignments.length > 0 && (
        <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--edge)' }}>
          <h3 className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
            <ClipboardCheck className={`h-3.5 w-3.5 ${r.accent}`} aria-hidden="true" />
            Aktif Sınıf Ödevlerin
          </h3>
          <ul className="space-y-2">
            {assignments.map((a) => {
              const pct = Math.min(100, Math.round((a.solvedCount / Math.max(1, a.targetQuestionCount)) * 100));
              const done = a.solvedCount >= a.targetQuestionCount;
              return (
                <li key={a.id} className={`rounded-xl px-3 py-2.5 ${r.item}`}>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-bold text-default">{a.title}</span>
                    <span className={`inline-flex shrink-0 items-center gap-1 font-bold tabular-nums ${done ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
                      {done && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                      {a.solvedCount}/{a.targetQuestionCount}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-surface-elevated">
                    <div className={done ? 'h-full rounded-full bg-emerald-500' : r.fill} style={{ width: `${Math.max(pct, 4)}%` }} />
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">{a.className}</div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
