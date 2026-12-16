'use client';
import React, { useRef, useState } from 'react';
import { AudioLines, CheckCircle2, CloudOff, Cpu, Download, Mic, RefreshCw, Sparkles, Upload, Square, Volume2, X } from 'lucide-react';
import { AudioBookmark, AudioConfig, SceneDefinition } from '../types/scenePlan';

const WORKER_URL = process.env.NEXT_PUBLIC_STUDIO_WORKER_URL || 'http://localhost:3100';

interface AudioSyncModalProps {
  audio: AudioConfig;
  scenes: SceneDefinition[];
  onClose: () => void;
  onUpdateAudio: (patch: Partial<AudioConfig>, waveformBars?: number[]) => void;
  onSyncScenesToBookmarks: (bookmarks: AudioBookmark[], totalAudioSec?: number) => void;
}

export const AudioSyncModal: React.FC<AudioSyncModalProps> = ({
  audio,
  scenes,
  onClose,
  onUpdateAudio,
  onSyncScenesToBookmarks,
}) => {
  const [uploading, setUploading] = useState(false);
  const [synthesizing, setSynthesizing] = useState(false);
  const [colabUrl, setColabUrl] = useState('');
  const [colabLoading, setColabLoading] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [geminiVoice, setGeminiVoice] = useState('Kore');
  const [geminiLoading, setGeminiLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [azureStatus, setAzureStatus] = useState<{
    checked: boolean;
    configured: boolean;
    message: string;
  }>({ checked: false, configured: false, message: '' });

  const extractWaveformAndDuration = async (arrayBuf: ArrayBuffer) => {
    const ctx = new AudioContext();
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const duration = decoded.duration;
    const channelData = decoded.getChannelData(0);
    const barCount = 90;
    const blockSize = Math.floor(channelData.length / barCount);
    const bars: number[] = [];
    for (let i = 0; i < barCount; i++) {
      let sum = 0;
      const start = i * blockSize;
      for (let j = 0; j < blockSize; j++) {
        sum += Math.abs(channelData[start + j] || 0);
      }
      bars.push(Math.min(1, (sum / Math.max(1, blockSize)) * 3.2));
    }
    await ctx.close();
    return { duration, bars };
  };

  const uploadBlobToWorker = async (blob: Blob, fileName: string) => {
    const formData = new FormData();
    formData.append('audio', blob, fileName);
    const res = await fetch(`${WORKER_URL}/api/audio/upload`, { method: 'POST', body: formData });
    if (!res.ok) throw new Error('Ses dosyası render worker sunucusuna yüklenemedi.');
    const data = await res.json();
    return `${WORKER_URL}${data.url}`;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const arrayBuf = await file.arrayBuffer();
      const { duration, bars } = await extractWaveformAndDuration(arrayBuf);
      const url = await uploadBlobToWorker(file, file.name);

      onUpdateAudio(
        {
          mode: 'upload',
          url,
          fileName: file.name,
          durationInSeconds: Number(duration.toFixed(2)),
        },
        bars
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Ses yükleme hatası');
    } finally {
      setUploading(false);
    }
  };

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setUploading(true);
        try {
          const arrayBuf = await blob.arrayBuffer();
          const { duration, bars } = await extractWaveformAndDuration(arrayBuf);
          const url = await uploadBlobToWorker(blob, `mikrofon-kayit-${Date.now()}.webm`);
          onUpdateAudio(
            {
              mode: 'upload',
              url,
              fileName: 'Mikrofon Kaydı (.webm)',
              durationInSeconds: Number(duration.toFixed(2)),
            },
            bars
          );
        } catch (err) {
          alert(err instanceof Error ? err.message : 'Kayıt yüklenemedi');
        } finally {
          setUploading(false);
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      alert('Mikrofon izni verilmedi veya mikrofon bulunamadı.');
    }
  };

  const handleStopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const handleEnableBrowserTts = () => {
    onUpdateAudio({
      mode: 'browser-tts',
      url: undefined,
      fileName: 'Tarayıcı Seslendirmesi (Web Speech tr-TR)',
      durationInSeconds: undefined,
    });
  };

  const handleTestBrowserTts = () => {
    if (!('speechSynthesis' in window)) {
      alert('Bu tarayıcı Web Speech API desteklemiyor.');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      'Merhaba, Ders Takip stüdyo tarayıcı seslendirmesi aktif. Videoyu oynattığınızda sahnelerle eşzamanlı konuşacağım.'
    );
    u.lang = 'tr-TR';
    const tr = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('tr'));
    if (tr) u.voice = tr;
    window.speechSynthesis.speak(u);
  };

  const handleAzureSynthesize = async () => {
    setSynthesizing(true);
    try {
      const res = await fetch('/api/studio/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ssmlText: audio.ssmlText }),
      });
      const data = await res.json();
      setAzureStatus({
        checked: true,
        configured: Boolean(data.configured) && res.ok,
        message: data.message || (res.ok ? 'Azure TTS hazır.' : 'Azure yapılandırması eksik.'),
      });

      if (res.ok && data.audioBase64) {
        const binary = atob(data.audioBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: 'audio/mpeg' });
        const { duration, bars } = await extractWaveformAndDuration(bytes.buffer);
        const url = await uploadBlobToWorker(blob, 'azure-tts-ahmet.mp3');

        const nextBookmarks = data.bookmarks?.length ? data.bookmarks : audio.bookmarks;
        onUpdateAudio(
          {
            mode: 'tts',
            url,
            fileName: 'azure-tts-ahmet.mp3',
            durationInSeconds: Number((data.durationInSeconds || duration).toFixed(2)),
            bookmarks: nextBookmarks,
          },
          bars
        );
        onSyncScenesToBookmarks(nextBookmarks, data.durationInSeconds || duration);
      }
    } catch (err) {
      setAzureStatus({
        checked: true,
        configured: false,
        message: err instanceof Error ? err.message : 'Azure TTS isteği başarısız oldu.',
      });
    } finally {
      setSynthesizing(false);
    }
  };

  const handleGeminiSynthesize = async () => {
    setGeminiLoading(true);
    try {
      const res = await fetch('/api/studio/gemini-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ssmlText: audio.ssmlText,
          apiKey: geminiKey.trim() || undefined,
          voiceName: geminiVoice,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        setAzureStatus({
          checked: true,
          configured: false,
          message: data.message || data.error || 'Gemini TTS hatası.',
        });
        return;
      }

      const binary = atob(data.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: 'audio/wav' });
      const { duration, bars } = await extractWaveformAndDuration(bytes.buffer);
      const url = await uploadBlobToWorker(blob, `gemini-tts-${geminiVoice.toLowerCase()}.wav`);

      const nextBookmarks = data.bookmarks?.length ? data.bookmarks : audio.bookmarks;
      onUpdateAudio(
        {
          mode: 'tts',
          url,
          fileName: `gemini-tts-${geminiVoice.toLowerCase()}.wav`,
          durationInSeconds: Number((data.durationInSeconds || duration).toFixed(2)),
          bookmarks: nextBookmarks,
        },
        bars
      );
      onSyncScenesToBookmarks(nextBookmarks, data.durationInSeconds || duration);
      setAzureStatus({
        checked: true,
        configured: true,
        message: data.message,
      });
    } catch (err) {
      setAzureStatus({
        checked: true,
        configured: false,
        message: err instanceof Error ? err.message : 'Gemini TTS bağlantı hatası.',
      });
    } finally {
      setGeminiLoading(false);
    }
  };

  const handleColabSynthesize = async () => {
    const base = colabUrl.trim().replace(/\/+$/, '');
    if (!base) {
      alert('Lütfen Colab çıktısındaki trycloudflare.com adresini girin.');
      return;
    }
    setColabLoading(true);
    try {
      const res = await fetch(`${base}/synthesize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ssmlText: audio.ssmlText }),
      });
      if (!res.ok) throw new Error(`Colab sunucusu hata döndürdü (${res.status}).`);
      const data = await res.json();
      if (!data.audioBase64) throw new Error('Colab yanıtında ses verisi bulunamadı.');

      const binary = atob(data.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: 'audio/mpeg' });
      const { duration, bars } = await extractWaveformAndDuration(bytes.buffer);
      const url = await uploadBlobToWorker(blob, 'colab-xtts-v2.mp3');

      const nextBookmarks = data.bookmarks?.length ? data.bookmarks : audio.bookmarks;
      onUpdateAudio(
        {
          mode: 'tts',
          url,
          fileName: 'colab-xtts-v2.mp3',
          durationInSeconds: Number((data.durationInSeconds || duration).toFixed(2)),
          bookmarks: nextBookmarks,
        },
        bars
      );
      onSyncScenesToBookmarks(nextBookmarks, data.durationInSeconds || duration);
      setAzureStatus({
        checked: true,
        configured: true,
        message: data.message || 'Colab XTTS-v2 seslendirmesi başarıyla üretildi ve sahneler eşitlendi.',
      });
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Colab XTTS-v2 bağlantı hatası');
    } finally {
      setColabLoading(false);
    }
  };

  const handleImportBookmarksJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = JSON.parse(txt);
      if (!Array.isArray(parsed)) throw new Error('bookmarks.json bir dizi olmalıdır.');
      onUpdateAudio({ bookmarks: parsed });
      onSyncScenesToBookmarks(parsed, audio.durationInSeconds);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'bookmarks.json okunamadı');
    }
  };

  const handleUpdateBookmarkTime = (id: string, timeSec: number) => {
    const next = audio.bookmarks.map((b) => (b.id === id ? { ...b, timeSec: Math.max(0, timeSec) } : b));
    onUpdateAudio({ bookmarks: next });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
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
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AudioLines size={16} color="#22D3EE" />
            <span>Seslendirme, Tarayıcı TTS ve Azure Senkronizasyonu</span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Multi-Channel Audio Mixer (Voiceover + Music + SFX) */}
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <strong style={{ fontSize: 13, color: '#34D399' }}>
                🎚️ 3 Kanallı Ses Mikseri (Anlatım · Müzik · SFX)
              </strong>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(audio.musicTrack?.enabled)}
                  onChange={(e) =>
                    onUpdateAudio({
                      musicTrack: {
                        enabled: e.target.checked,
                        url: audio.musicTrack?.url || '/studio/audio/ambient-doc-bed.wav',
                        label: audio.musicTrack?.label || 'Sinematik Belgesel Ambiyans',
                        volume: audio.musicTrack?.volume ?? 0.16,
                      },
                    })
                  }
                />
                Arka Plan Müziği Aktif
              </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">
                  <span>Anlatım (TTS)</span>
                  <span>%{Math.round((audio.volume ?? 0.95) * 100)}</span>
                </label>
                <input
                  type="range"
                  min={0.5}
                  max={1}
                  step={0.02}
                  value={audio.volume ?? 0.95}
                  onChange={(e) => onUpdateAudio({ volume: Number(e.target.value) })}
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">
                  <span>Arka Plan Müziği</span>
                  <span>%{Math.round((audio.musicTrack?.volume ?? 0.16) * 100)}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={0.35}
                  step={0.01}
                  value={audio.musicTrack?.volume ?? 0.16}
                  onChange={(e) =>
                    onUpdateAudio({
                      musicTrack: {
                        enabled: audio.musicTrack?.enabled ?? true,
                        url: audio.musicTrack?.url || '/studio/audio/ambient-doc-bed.wav',
                        label: audio.musicTrack?.label || 'Sinematik Belgesel Ambiyans',
                        volume: Number(e.target.value),
                      },
                    })
                  }
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label className="field-label">
                  <span>Ses Efektleri (SFX)</span>
                  <span>%{Math.round((audio.sfxMasterVolume ?? 0.42) * 100)}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={0.8}
                  step={0.02}
                  value={audio.sfxMasterVolume ?? 0.42}
                  onChange={(e) => onUpdateAudio({ sfxMasterVolume: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>

          {/* Mode 0: Instant Browser Web Speech API */}
          <div
            style={{
              background: 'rgba(34, 211, 238, 0.08)',
              border:
                audio.mode === 'browser-tts'
                  ? '1px solid #22D3EE'
                  : '1px solid rgba(34, 211, 238, 0.35)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong style={{ fontSize: 13, color: '#22D3EE' }}>
                ⚡ Geçici Tarayıcı Seslendirmesi (Azure Gerektirmez · Canlı Önizleme)
              </strong>
              {audio.mode === 'browser-tts' && <span className="badge">Aktif</span>}
            </div>
            <p style={{ margin: '0 0 10px 0', fontSize: 11, color: 'var(--text-secondary)' }}>
              Videoyu oynattığınızda tarayıcının dahili Türkçe sesi (`tr-TR`) her sahneyi metinle senkronize okur. (Not: MP4 dosyasına ses gömmek için aşağıdan dosya yükleyin veya mikrofonla kaydedin.)
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={handleEnableBrowserTts}>
                <Volume2 size={14} />
                Tarayıcı Seslendirmesini Etkinleştir
              </button>
              <button className="btn" onClick={handleTestBrowserTts}>
                Sesi Test Et
              </button>
              {audio.mode === 'browser-tts' && (
                <button
                  className="btn"
                  style={{ color: '#FB7185' }}
                  onClick={() => onUpdateAudio({ mode: 'none', fileName: undefined })}
                >
                  Kapat
                </button>
              )}
            </div>
          </div>

          {/* Mode 1: Audio Upload & Mic Recording */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 13 }}>1. Ses Dosyası Yükle veya Mikrofondan Kaydet (MP4&apos;e Dahil Edilir)</strong>
              {audio.fileName && audio.mode !== 'browser-tts' && (
                <span className="badge">
                  {audio.fileName} ({audio.durationInSeconds?.toFixed(1)}s)
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
                <Upload size={14} />
                {uploading ? 'Yükleniyor...' : 'Ses Dosyası Seç'}
                <input type="file" accept="audio/*" onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>

              {!recording ? (
                <button className="btn" onClick={handleStartRecording}>
                  <Mic size={14} color="#34D399" />
                  Mikrofondan Kaydet
                </button>
              ) : (
                <button className="btn" style={{ borderColor: '#FB7185', color: '#FB7185' }} onClick={handleStopRecording}>
                  <Square size={14} />
                  Kaydı Durdur ve Ekle
                </button>
              )}

              {audio.url && (
                <button
                  className="btn"
                  onClick={() => onSyncScenesToBookmarks(audio.bookmarks, audio.durationInSeconds)}
                >
                  <RefreshCw size={14} />
                  Sahneleri Ses Süresine Göre Eşitle
                </button>
              )}

              {audio.url && (
                <button
                  className="btn"
                  style={{ color: '#FB7185' }}
                  onClick={() =>
                    onUpdateAudio(
                      { mode: 'none', url: undefined, fileName: undefined, durationInSeconds: undefined },
                      []
                    )
                  }
                >
                  Sesi Kaldır
                </button>
              )}
            </div>
          </div>

          {/* Mode 2A: Gemini 2.5 Flash TTS */}
          <div
            style={{
              background: 'rgba(56, 189, 248, 0.08)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
              <strong style={{ fontSize: 13, color: '#BAE6FD', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} color="#38BDF8" />
                Gemini 2.5 Flash TTS (AI Studio Ücretsiz Kotası · Doğal Türkçe)
              </strong>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 11, color: '#38BDF8', textDecoration: 'underline' }}
              >
                Ücretsiz API Anahtarı Al ↗
              </a>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="GEMINI_API_KEY (sunucuda yoksa buraya yapıştırın)"
                style={{ flex: 1, minWidth: 220 }}
              />
              <select value={geminiVoice} onChange={(e) => setGeminiVoice(e.target.value)} style={{ width: 120 }}>
                <option value="Kore">Kore</option>
                <option value="Puck">Puck</option>
                <option value="Charon">Charon</option>
                <option value="Fenrir">Fenrir</option>
                <option value="Aoede">Aoede</option>
              </select>
              <button className="btn btn-primary" disabled={geminiLoading} onClick={handleGeminiSynthesize}>
                {geminiLoading ? 'Gemini Üretiyor...' : 'Gemini TTS ile Seslendir ve Eşitle'}
              </button>
            </div>
          </div>

          {/* Mode 2: Google Colab XTTS-v2 (Free GPU) */}
          <div
            style={{
              background: 'rgba(167, 139, 250, 0.08)',
              border: '1px solid rgba(167, 139, 250, 0.4)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
              <strong style={{ fontSize: 13, color: '#DDD6FE', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Cpu size={15} color="#A78BFA" />
                Google Colab XTTS-v2 (Ücretsiz GPU · Doğal Türkçe + İngilizce)
              </strong>
              <a
                href="/studio/ders_takip_xtts_v2.ipynb"
                download="ders_takip_xtts_v2.ipynb"
                className="btn"
                style={{ fontSize: 11, padding: '4px 10px', textDecoration: 'none' }}
              >
                <Download size={12} />
                Colab Notebook (.ipynb) İndir
              </a>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                value={colabUrl}
                onChange={(e) => setColabUrl(e.target.value)}
                placeholder="Colab URL yapıştırın (örn: https://xxxx.trycloudflare.com)"
                style={{ flex: 1, minWidth: 240 }}
              />
              <button className="btn btn-primary" disabled={colabLoading} onClick={handleColabSynthesize}>
                {colabLoading ? 'Colab Üretiyor...' : 'Colab XTTS ile Seslendir ve Eşitle'}
              </button>
              <label className="btn" style={{ cursor: 'pointer' }}>
                <Upload size={13} />
                bookmarks.json Yükle
                <input type="file" accept=".json,application/json" onChange={handleImportBookmarksJson} style={{ display: 'none' }} />
              </label>
            </div>
          </div>

          {/* Mode 3: Azure TTS & SSML */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 13 }}>2. Azure Text-to-Speech (SSML &amp; Bookmark Senkronu)</strong>
              <button className="btn" disabled={synthesizing} onClick={handleAzureSynthesize}>
                {synthesizing ? 'Üretiliyor...' : 'Azure TTS ile Seslendir'}
              </button>
            </div>

            {azureStatus.checked && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 10px',
                  borderRadius: 8,
                  marginBottom: 10,
                  background: azureStatus.configured
                    ? 'rgba(52, 211, 153, 0.12)'
                    : 'rgba(251, 191, 36, 0.12)',
                  border: azureStatus.configured
                    ? '1px solid rgba(52, 211, 153, 0.4)'
                    : '1px solid rgba(251, 191, 36, 0.4)',
                  color: azureStatus.configured ? '#34D399' : '#FDE68A',
                  fontSize: 12,
                }}
              >
                {azureStatus.configured ? <CheckCircle2 size={15} /> : <CloudOff size={15} />}
                <span>{azureStatus.message}</span>
              </div>
            )}

            <div className="field-group">
              <label className="field-label">SSML Metni (Azure &amp; Tarayıcı TTS bu metni kullanır)</label>
              <textarea
                rows={5}
                style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}
                value={audio.ssmlText}
                onChange={(e) => onUpdateAudio({ ssmlText: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="field-label">Sahne Yer İmleri (Bookmark Zaman Damgaları)</span>
              <button
                className="btn"
                style={{ fontSize: 11, padding: '4px 10px' }}
                onClick={() => onSyncScenesToBookmarks(audio.bookmarks, audio.durationInSeconds)}
              >
                <RefreshCw size={12} />
                Sahneleri Bookmark Zamanlarına Kilitle
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {audio.bookmarks.map((bm) => {
                const matchedScene = scenes.find((s) => s.id === bm.sceneId);
                return (
                  <div
                    key={bm.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'var(--bg-input)',
                      padding: '6px 10px',
                      borderRadius: 6,
                      border: '1px solid var(--border)',
                      gap: 8,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#22D3EE' }}>{bm.id}</div>
                      <div
                        style={{
                          fontSize: 10,
                          color: 'var(--text-muted)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {matchedScene?.title || bm.label}
                      </div>
                    </div>
                    <input
                      type="number"
                      min={0}
                      step={0.5}
                      value={bm.timeSec}
                      onChange={(e) => handleUpdateBookmarkTime(bm.id, Number(e.target.value))}
                      style={{ width: 68, textAlign: 'right', fontFamily: 'var(--font-mono)' }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sahne Bazlı Ses-Görüntü Kelime Senkronizasyon Denetçisi */}
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>
              Sahne Bazlı Kelime & Zamanlama Senkronizasyon Denetçisi
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 190, overflowY: 'auto' }}>
              {scenes.map((sc, idx) => {
                const extra = sc as unknown as { wordTimings?: unknown[]; sentenceTimings?: unknown[] };
                const wordCount = Array.isArray(extra.wordTimings) ? extra.wordTimings.length : 0;
                const sentenceCount =
                  (Array.isArray(sc.sceneAudio?.sentenceTimings) ? sc.sceneAudio.sentenceTimings.length : 0) ||
                  (Array.isArray(extra.sentenceTimings) ? extra.sentenceTimings.length : 0);
                const cueCount = Array.isArray(sc.syncCues) ? sc.syncCues.length : 0;
                const hasRealAudio = Boolean(sc.sceneAudio?.url || audio.url);
                const synced = wordCount > 0 || sentenceCount > 0 || cueCount > 0;
                return (
                  <div
                    key={sc.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr auto auto auto',
                      alignItems: 'center',
                      gap: 10,
                      padding: '6px 10px',
                      borderRadius: 6,
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border)',
                      fontSize: 11,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#E2E8F0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {idx + 1}. {sc.title}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: '#94A3B8' }}>
                      {sc.startTime.toFixed(1)}s–{(sc.startTime + sc.duration).toFixed(1)}s
                    </span>
                    <span style={{ color: '#22D3EE', fontFamily: 'var(--font-mono)' }}>
                      {wordCount > 0 ? `${wordCount} kelime` : sentenceCount > 0 ? `${sentenceCount} cümle` : `${cueCount} ipucu`}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: synced && hasRealAudio ? 'rgba(52,211,153,0.16)' : 'rgba(251,191,36,0.16)',
                        color: synced && hasRealAudio ? '#34D399' : '#FBBF24',
                      }}
                    >
                      {synced && hasRealAudio ? 'Senkron' : 'Taslak'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
