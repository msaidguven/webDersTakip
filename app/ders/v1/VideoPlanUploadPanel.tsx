'use client';

import { useEffect, useRef, useState } from 'react';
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
  const [azureVoice, setAzureVoice] = useState('tr-TR-EmelNeural');
  const [loadingExisting, setLoadingExisting] = useState(false);
  const lock = useRef(false);

  useEffect(() => {
    if (role !== 'admin') return;
    let cancelled = false;
    setLoadingExisting(true);
    fetch(`/api/studio/topic-video-plan?topicId=${encodeURIComponent(String(topicId))}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.id || !data?.project) return;
        setProjectId(data.id);
        const loaded = fromProject(data.project);
        setPlan(loaded);
        const voicedCount = loaded.scenes.filter((s) => Boolean(s.sceneAudio?.narrationHash)).length;
        setStatus(`Mevcut plan yüklendi: ${voicedCount}/${loaded.scenes.length} sahne sesli.`);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingExisting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [role, topicId]);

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

  async function generateAudio(options?: { onlyFailed?: boolean; force?: boolean }) {
    if (!plan || !projectId || lock.current) return;
    const onlyFailed = Boolean(options?.onlyFailed);
    const force = Boolean(options?.force);
    const scenes = onlyFailed ? plan.scenes.filter(scene => failed.includes(scene.id)) : plan.scenes;
    const hashes = await Promise.all(scenes.map(scene => sha256Hex(scene.narration)));
    const changed = force ? scenes : scenes.filter((scene, index) => scene.sceneAudio?.narrationHash !== hashes[index]);
    if (changed.length === 0) { setStatus('Anlatım metni değişmediği için mevcut sesler korundu. Formatı yenilemek için "Tümünü yeniden üret (Azure)" butonunu kullanın.'); return; }
    if (!window.confirm(`${changed.length} sahne için Azure TTS çağrılacak. Devam edilsin mi?`)) return;
    lock.current = true; setBusy(true); setFailed([]); setProgress({ done: 0, total: changed.length });
    const errors: string[] = [];
    for (const [index, scene] of changed.entries()) {
      try {
        const tts = await fetch('/api/studio/scene-tts', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sceneId: scene.id, narrationText: scene.narration, provider: 'azure', voice: azureVoice }) });
        const audio = await tts.json();
        if (!tts.ok || !audio.audioBase64) throw new Error(audio.error || 'Azure ses üretimi başarısız.');
        const persisted = await fetch('/api/studio/topic-video-plan/audio', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, sceneId: scene.id, narration: scene.narration, audioBase64: audio.audioBase64,
            mimeType: audio.mimeType, provider: 'azure', voice: audio.voice, wordTimings: audio.wordTimings,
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
  const voicedSceneCount = plan?.scenes.filter(scene => Boolean(scene.sceneAudio?.narrationHash)).length ?? 0;
  const totalSceneCount = plan?.scenes.length ?? 0;

  return <section className="mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)} className="font-semibold text-slate-800">{open ? '−' : '+'} Video planını yükle</button>
      {projectId && (
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {voicedSceneCount}/{totalSceneCount} sahne sesli
        </span>
      )}
    </div>
    {open && <div className="mt-3 space-y-3">
      {loadingExisting && <p className="text-xs text-slate-500">Mevcut plan kontrol ediliyor…</p>}
      <textarea value={text} onChange={e => setText(e.target.value)} rows={10} placeholder="Yeni JSON sahne planını yapıştırın (mevcut plan varsa aşağıdan doğrudan yönetebilirsiniz)" className="w-full rounded-lg border border-slate-300 p-3 font-mono text-xs" />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={busy || !text.trim()} onClick={validateAndSave} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">Doğrula ve kaydet</button>
      </div>
      {projectId && (
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
            Ses:
            <select
              value={azureVoice}
              disabled={busy}
              onChange={(e) => setAzureVoice(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 disabled:opacity-50"
            >
              <option value="tr-TR-EmelNeural">Emel (Kadın · TR)</option>
              <option value="tr-TR-AhmetNeural">Ahmet (Erkek · TR)</option>
              <option value="en-US-AvaMultilingualNeural">Ava (Kadın · Çok Dilli)</option>
              <option value="en-US-AndrewMultilingualNeural">Andrew (Erkek · Çok Dilli)</option>
            </select>
          </label>
          <button type="button" disabled={busy} onClick={() => generateAudio()} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">Sesleri üret (Azure)</button>
          <button type="button" disabled={busy} onClick={() => generateAudio({ force: true })} className="rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800 hover:bg-blue-100 disabled:opacity-50">Tümünü yeniden üret (Azure)</button>
          {failed.length > 0 && (
            <button type="button" disabled={busy} onClick={() => generateAudio({ onlyFailed: true, force: true })} className="rounded-lg border border-amber-400 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-100 disabled:opacity-50">
              Başarısızları dene ({failed.length})
            </button>
          )}
          <a href={`/studio/izle/${projectId}?silent=1`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">Sessiz önizleme</a>
          <a href={`/studio/izle/${projectId}`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">Sesli önizleme</a>
          <a href={`/studio?projectId=${projectId}`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-blue-700 hover:bg-blue-50">Studio’da aç</a>
        </div>
      )}
      {busy && progress.total > 0 && <p role="status" className="text-sm font-medium text-blue-700">Ses üretimi: {progress.done}/{progress.total}</p>}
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
