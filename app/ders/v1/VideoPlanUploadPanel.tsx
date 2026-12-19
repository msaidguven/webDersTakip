'use client';

import { useRef, useState } from 'react';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';

type Props = { topicId: string | number };
type PlanScene = { id: string; narration: string; durationSec: number; componentConfig: Record<string, unknown>; sceneAudio?: { narrationHash?: string } };
type Plan = { scenes: PlanScene[] };

export default function VideoPlanUploadPanel({ topicId }: Props) {
  const role = useProfileRole();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [projectId, setProjectId] = useState('');
  const [plan, setPlan] = useState<Plan | null>(null);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [failed, setFailed] = useState<string[]>([]);
  const lock = useRef(false);

  if (role !== 'admin') return null;

  async function post(action: 'validate' | 'save', replaceConfirmed = false) {
    return fetch('/api/studio/topic-video-plan', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, topicId, text, replaceConfirmed }) });
  }

  async function validateAndSave() {
    setBusy(true); setStatus(''); setProjectId(''); setPlan(null);
    try {
      const validation = await post('validate');
      const result = await validation.json();
      if (!validation.ok) { setStatus((result.errors || [result.error]).filter(Boolean).join('\n')); return; }
      let saved = await post('save');
      let payload = await saved.json();
      if (saved.status === 409 && payload.requiresConfirmation) {
        if (!window.confirm(`Bu konuda “${payload.existingTitle}” adlı bir Studio projesi var. Eskisinin yedeğini alıp üzerine yazılsın mı?`)) return;
        saved = await post('save', true); payload = await saved.json();
      }
      if (!saved.ok) { setStatus(payload.error || (payload.errors || []).join('\n') || 'Plan kaydedilemedi.'); return; }
      setProjectId(payload.id); setPlan(fromProject(payload.project)); setStatus('Plan doğrulandı ve konuya bağlı taslak olarak kaydedildi.');
    } catch { setStatus('Sunucuya ulaşılamadı.'); }
    finally { setBusy(false); }
  }

  async function generateAudio(onlyFailed = false) {
    if (!plan || !projectId || lock.current) return;
    const scenes = onlyFailed ? plan.scenes.filter(scene => failed.includes(scene.id)) : plan.scenes;
    const hashes = await Promise.all(scenes.map(scene => sha256Hex(scene.narration)));
    const changed = scenes.filter((scene, index) => scene.sceneAudio?.narrationHash !== hashes[index]);
    if (changed.length === 0) { setStatus('Anlatım metni değişmediği için mevcut sesler korundu.'); return; }
    if (!window.confirm(`${changed.length} sahne için Gemini çağrılacak. Devam edilsin mi?`)) return;
    lock.current = true; setBusy(true); setFailed([]); setProgress({ done: 0, total: changed.length });
    const errors: string[] = [];
    for (const [index, scene] of changed.entries()) {
      try {
        const tts = await fetch('/api/studio/scene-tts', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sceneId: scene.id, narrationText: scene.narration, provider: 'gemini' }) });
        const audio = await tts.json();
        if (!tts.ok || !audio.audioBase64) throw new Error(audio.error || 'Gemini ses üretimi başarısız.');
        const persisted = await fetch('/api/studio/topic-video-plan/audio', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, sceneId: scene.id, narration: scene.narration, audioBase64: audio.audioBase64,
            sentenceTimings: audio.sentenceTimings, textHash: audio.textHash }) });
        const savedAudio = await persisted.json();
        if (!persisted.ok) throw new Error(savedAudio.error || 'Ses kaydedilemedi.');
        setPlan(fromProject(savedAudio.project));
      } catch (error) { errors.push(scene.id); setStatus(`${scene.id}: ${error instanceof Error ? error.message : 'İşlem başarısız.'}`); }
      setProgress({ done: index + 1, total: changed.length });
    }
    setFailed(errors); setBusy(false); lock.current = false;
    if (!errors.length) setStatus('Ses üretimi tamamlandı.');
  }

  const hasWordMatch = JSON.stringify(plan?.scenes || []).includes('word-match');
  const hasMissingWords = plan?.scenes.some(scene => !(scene as PlanScene & { sceneAudio?: { wordTimings?: unknown[] } }).sceneAudio?.wordTimings?.length);

  return <section className="mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
    <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)} className="font-semibold text-slate-800">{open ? '−' : '+'} Video planını yükle</button>
    {open && <div className="mt-3 space-y-3">
      <textarea value={text} onChange={e => setText(e.target.value)} rows={12} placeholder="JSON sahne planını yapıştırın" className="w-full rounded-lg border border-slate-300 p-3 font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy || !text.trim()} onClick={validateAndSave} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Doğrula ve kaydet</button>
        {projectId && <>
          <a href={`/studio/izle/${projectId}?silent=1`} target="_blank" rel="noreferrer" className="rounded-lg border px-3 py-2 text-sm">Sessiz önizleme</a>
          <a href={`/studio/izle/${projectId}`} target="_blank" rel="noreferrer" className="rounded-lg border px-3 py-2 text-sm">Sesli önizleme</a>
          <button type="button" disabled={busy} onClick={() => generateAudio()} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-50">Sesleri üret ve önizle</button>
          {failed.length > 0 && <button type="button" disabled={busy} onClick={() => generateAudio(true)} className="rounded-lg border border-amber-400 px-3 py-2 text-sm">Yalnızca başarısız sahneleri dene</button>}
        </>}
      </div>
      {projectId && <a className="text-sm text-blue-700 underline" href={`/studio?projectId=${projectId}`} target="_blank" rel="noreferrer">Studio’da aç</a>}
      {busy && progress.total > 0 && <p role="status">Ses üretimi: {progress.done}/{progress.total}</p>}
      {hasWordMatch && hasMissingWords && <p className="text-sm text-amber-800">Word-match tetikleyicilerinde kelime zamanlaması yok; sahne/cümle düzeyinde yaklaşık senkron kullanılacak.</p>}
      {status && <p role="status" className="whitespace-pre-wrap text-sm text-slate-700">{status}</p>}
    </div>}
  </section>;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

function fromProject(project: { scenes: Array<Record<string, unknown>> }): Plan {
  return { scenes: project.scenes.map(scene => ({
    ...scene,
    id: String(scene.id),
    narration: String(scene.narrationText ?? ''),
    durationSec: Number(scene.duration ?? 8),
    componentConfig: (scene.componentConfig ?? {}) as Record<string, unknown>,
  } as PlanScene)) };
}
