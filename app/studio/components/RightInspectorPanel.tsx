'use client';
import React, { useState } from 'react';
import { AlertTriangle, Clapperboard, Loader2, Mic, Play, RotateCcw } from 'lucide-react';
import {
  AnimationType,
  CameraEasing,
  CameraKeyframeConfig,
  RayDirection,
  SceneDefinition,
  SceneParams,
  SceneTransitionType,
  SceneVisualType,
  SfxPresetType,
} from '../types/scenePlan';

interface RightInspectorPanelProps {
  scene: SceneDefinition;
  onUpdateScene: (sceneId: string, patch: Partial<SceneDefinition>) => void;
  onUpdateParams: (sceneId: string, patch: Partial<SceneParams>) => void;
  onPreviewScene?: (sceneId: string) => void;
  onRegenerateScene?: (sceneId: string) => void;
  onGenerateSceneTts?: (sceneId: string, provider: 'azure' | 'gemini') => Promise<void>;
  onRenderSingleScene?: (sceneId: string) => void;
  sceneTtsLoadingId?: string | null;
}

const VISUAL_TYPE_OPTIONS: { value: SceneVisualType; label: string }[] = [
  { value: 'intro_title', label: 'Giriş Sahnesi (Başlık & Kazanım)' },
  { value: 'historical_map', label: 'Tarih Haritası (Konum & Rotalar)' },
  { value: 'historical_scene', label: 'Tarihî Anlatım Sahnesi' },
  { value: 'timeline', label: 'Kronolojik Zaman Çizelgesi' },
  { value: 'geography_map', label: 'Coğrafya Haritası' },
  { value: 'science_experiment', label: 'Fen Bilimleri Deneyi' },
  { value: 'science_model', label: 'Bilimsel Model / Mekanizma' },
  { value: 'math_step', label: 'Matematik Adım Adım Çözüm' },
  { value: 'turkish_analysis', label: 'Türkçe Metin / Cümle Analizi' },
  { value: 'concept_card', label: 'Kavram Kartları' },
  { value: 'comparison', label: 'Karşılaştırma Matrisi' },
  { value: 'summary_recap', label: 'Ders Sonu Özeti' },
  { value: 'quiz_check', label: 'Pekiştirme Sorusu' },
];

const ANIMATION_GROUPS: { group: string; items: { value: AnimationType; label: string }[] }[] = [
  {
    group: 'YENİ · AI Dinamik Sahne Motoru',
    items: [
      { value: 'dynamic-lesson-scene', label: 'AI Dinamik Sahne (Ses Senkronlu)' },
    ],
  },
  {
    group: 'PRO · Katmanlı Tarih & Medeniyet Belgeseli',
    items: [
      { value: 'doc-history-intro', label: 'Tarih Belgeseli Sinematik Açılış' },
      { value: 'doc-history-map', label: 'Katmanlı Türkistan Tarih Haritası' },
      { value: 'doc-history-states', label: 'İlk Türk Devletleri, Yönetim & Ordu' },
      { value: 'doc-history-artifacts', label: 'Tarihî Eserler (Orhun, Balbal, Bezeklik)' },
      { value: 'doc-history-timeline', label: 'Kronolojik Zaman Çizelgesi & Final' },
    ],
  },
  {
    group: 'PRO · Coğrafya & Matematik Modları',
    items: [
      { value: 'doc-geography-map', label: 'Coğrafya · Yükselti ve İklim Haritası' },
      { value: 'doc-math-step', label: 'Matematik · Adım Adım Sayı Doğrusu' },
    ],
  },
  {
    group: 'PRO · Sinematik Bilişim Belgeseli',
    items: [
      { value: 'cinematic-doc-intro', label: 'Belgesel Giriş (Workstation + Başlık)' },
      { value: 'cinematic-licensed-software', label: 'Lisanslı Yazılım & Anahtar Aktivasyonu' },
      { value: 'cinematic-open-source', label: 'Açık Kaynak Kod & Topluluk Hakları' },
      { value: 'cinematic-freeware-shareware', label: 'Freeware vs. Shareware Bölünmüş Ekran' },
      { value: 'cinematic-security-risk', label: 'Siber Güvenlik Uyarısı & Kalkan' },
      { value: 'cinematic-finale-summary', label: 'Karşılaştırmalı Özet & Final Mesajı' },
    ],
  },
  {
    group: '1. Bilimsel Animasyon (Fen & Mat)',
    items: [
      { value: 'linear-propagation', label: 'Doğrusal Yayılma & Görme' },
      { value: 'specular-reflection', label: 'Düzgün Yansıma (Ayna)' },
      { value: 'diffuse-reflection', label: 'Dağınık Yansıma & Karşılaştırma' },
      { value: 'reflection-elements', label: 'Yansıma Elemanları & Kanunlar' },
      { value: 'perpendicular-ray', label: 'Dik Gelen Işın (0°)' },
      { value: 'custom-ray-lab', label: 'Özel Parametrik Optik Sahne' },
    ],
  },
  {
    group: '2. Kavram ve Hikâye Animasyonu',
    items: [
      { value: 'concept-copyright', label: 'Lisans ve Telif Hakkı' },
      { value: 'concept-license-cards', label: 'Lisans Türü Kartları' },
      { value: 'concept-comparison-matrix', label: 'Lisans Karşılaştırma Matrisi' },
      { value: 'concept-security-alert', label: 'Crack & Güvenlik Riskleri' },
      { value: 'concept-ai-ethics', label: 'Güvenilir Platformlar & YZ Etiği' },
    ],
  },
  {
    group: '3. Tarihî Belgesel ve Harita',
    items: [
      { value: 'history-map-turkistan', label: 'Türkistan Haritası & Devletler' },
      { value: 'history-state-timeline', label: 'Devlet Yönetimi, Ordu & Turan' },
      { value: 'history-culture-artifacts', label: 'Sosyal Hayat, Orhun & Bezeklik' },
      { value: 'history-islam-institutions', label: 'Hz. Muhammed & Dört Halife' },
      { value: 'history-emeviler-abbasiler', label: 'Emevîler, Kurtuba & Beytülhikme' },
    ],
  },
];

const DIRECTIONS: { value: RayDirection; label: string }[] = [
  { value: 'down-right', label: 'Sağ Aşağı (Gelen)' },
  { value: 'down-left', label: 'Sol Aşağı' },
  { value: 'up-right', label: 'Sağ Yukarı (Yansıyan)' },
  { value: 'straight-down', label: 'Dik Aşağı (0°)' },
  { value: 'radial', label: 'Her Yöne Doğrusal' },
];

const TRANSITION_OPTIONS: { value: SceneTransitionType; label: string }[] = [
  { value: 'crossfade', label: 'Yumuşak Crossfade' },
  { value: 'cinema-wipe', label: 'Sinematik Wipe' },
  { value: 'zoom-through', label: 'Zoom Geçişi' },
  { value: 'iris-glow', label: 'Işık Parlaması (Iris Glow)' },
  { value: 'dip-to-black', label: 'Siyaha Yumuşak Geçiş' },
];

const SFX_MAP: Record<SfxPresetType, string | undefined> = {
  none: undefined,
  whoosh: '/studio/audio/sfx/whoosh.wav',
  chime: '/studio/audio/sfx/chime.wav',
  unlock: '/studio/audio/sfx/unlock.wav',
  'code-pulse': '/studio/audio/sfx/code-pulse.wav',
  'alert-tone': '/studio/audio/sfx/alert-tone.wav',
  'shield-lock': '/studio/audio/sfx/shield-lock.wav',
  'finale-swell': '/studio/audio/sfx/finale-swell.wav',
};

type InspectorTab = 'plan' | 'general' | 'layers' | 'camera' | 'media' | 'sfx';

export const RightInspectorPanel: React.FC<RightInspectorPanelProps> = ({
  scene,
  onUpdateScene,
  onUpdateParams,
  onPreviewScene,
  onRegenerateScene,
  onGenerateSceneTts,
  onRenderSingleScene,
  sceneTtsLoadingId,
}) => {
  const [tab, setTab] = useState<InspectorTab>('plan');
  const isTtsBusy = sceneTtsLoadingId === scene.id;
  const { params, overlays } = scene;
  const isPhysics =
    scene.mode === 'scientific' ||
    [
      'linear-propagation',
      'specular-reflection',
      'diffuse-reflection',
      'reflection-elements',
      'perpendicular-ray',
      'custom-ray-lab',
    ].includes(scene.animationType);

  const camera: CameraKeyframeConfig = scene.camera ?? {
    startX: 0,
    startY: 0,
    startZoom: 1,
    endX: 0,
    endY: 0,
    endZoom: 1.06,
    tiltX: 0,
    tiltY: 0,
    easing: 'ease-in-out',
  };

  const updateCamera = (patch: Partial<CameraKeyframeConfig>) => {
    onUpdateScene(scene.id, { camera: { ...camera, ...patch } });
  };

  return (
    <aside className="panel panel-right">
      <div className="panel-header">
        <span>Sahne Prodüksiyonu</span>
        <div style={{ display: 'flex', gap: 4 }}>
          {onPreviewScene && (
            <button
              className="btn btn-icon"
              title="Bu Sahneyi Önizle"
              onClick={() => onPreviewScene(scene.id)}
            >
              <Play size={12} color="#22D3EE" />
            </button>
          )}
          {onRegenerateScene && (
            <button
              className="btn btn-icon"
              title="Sahneyi Varsayılana Yeniden Üret"
              onClick={() => onRegenerateScene(scene.id)}
            >
              <RotateCcw size={12} color="#FBBF24" />
            </button>
          )}
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: 3,
          padding: '8px 6px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-panel-alt)',
        }}
      >
        {(
          [
            { id: 'plan', label: 'AI Plan' },
            { id: 'general', label: 'Sahne' },
            { id: 'layers', label: 'Katman' },
            { id: 'camera', label: 'Kamera' },
            { id: 'media', label: 'Geçiş' },
            { id: 'sfx', label: 'SFX' },
          ] as { id: InspectorTab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '5px 3px',
              borderRadius: 6,
              fontSize: 10.5,
              fontWeight: 700,
              cursor: 'pointer',
              border: tab === t.id ? '1px solid var(--accent-cyan)' : '1px solid transparent',
              background: tab === t.id ? 'rgba(34,211,238,0.14)' : 'transparent',
              color: tab === t.id ? '#22D3EE' : 'var(--text-secondary)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="panel-body">
        {tab === 'plan' && (
          <>
            {scene.sourceVerification?.needsVerification && (
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: 'rgba(245, 158, 11, 0.14)',
                  border: '1px solid rgba(245, 158, 11, 0.45)',
                  color: '#FDE68A',
                  fontSize: 11,
                  marginBottom: 10,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                }}
              >
                <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontWeight: 700 }}>Kaynak Doğrulama Gerekli</div>
                  <div>{scene.sourceVerification.verificationNote || 'Kaynak dışı ek açıklama içeriyor.'}</div>
                  {scene.sourceVerification.extraExplanation && (
                    <div style={{ marginTop: 4, opacity: 0.9 }}>
                      Ek açıklama: {scene.sourceVerification.extraExplanation}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="field-group">
              <label className="field-label">Görsel Anlatım Türü</label>
              <select
                value={scene.visualType || 'concept_card'}
                onChange={(e) =>
                  onUpdateScene(scene.id, {
                    visualType: e.target.value as SceneVisualType,
                  })
                }
              >
                {VISUAL_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Öğretim Amacı</label>
              <textarea
                rows={2}
                value={scene.learningObjective || ''}
                placeholder="Bu sahnenin tek cümlelik öğrenme hedefi..."
                onChange={(e) => onUpdateScene(scene.id, { learningObjective: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Öğretmen Anlatım & Seslendirme Metni</label>
              <textarea
                rows={4}
                value={scene.narrationText || ''}
                placeholder="Doğal öğretmen anlatımı..."
                onChange={(e) => onUpdateScene(scene.id, { narrationText: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Görsel Üretim / Sahne Yönlendirme Promptu</label>
              <textarea
                rows={3}
                value={scene.visualPrompt || ''}
                placeholder="Görsel sahne açıklaması..."
                onChange={(e) => onUpdateScene(scene.id, { visualPrompt: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Ekrandaki Kısa Metinler (Her satır 1 madde)</label>
              <textarea
                rows={3}
                value={(scene.onScreenTexts || []).join('\n')}
                onChange={(e) =>
                  onUpdateScene(scene.id, {
                    onScreenTexts: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label">Vurgulanacak Kavramlar (Virgülle ayırın)</label>
              <input
                value={(scene.highlights || []).join(', ')}
                onChange={(e) =>
                  onUpdateScene(scene.id, {
                    highlights: e.target.value
                      .split(',')
                      .map((h) => h.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>

            {/* Per-scene TTS & Single-Scene Render Actions */}
            <div
              style={{
                padding: 10,
                borderRadius: 8,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginTop: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#34D399' }}>
                  Sahne Ses & Senkron
                </span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                  {scene.sceneAudio?.durationSec
                    ? `${scene.sceneAudio.durationSec}s · ${scene.sceneAudio.timingSource === 'measured' ? 'Kesin' : 'Tahminî'}`
                    : 'Ses üretilmedi'}
                </span>
              </div>

              {onGenerateSceneTts && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <button
                    className="btn btn-primary"
                    disabled={isTtsBusy}
                    style={{ fontSize: 11, justifyContent: 'center' }}
                    onClick={() => onGenerateSceneTts(scene.id, 'azure')}
                  >
                    {isTtsBusy ? <Loader2 size={12} className="spin" /> : <Mic size={12} />}
                    Azure TTS
                  </button>
                  <button
                    className="btn"
                    disabled={isTtsBusy}
                    style={{ fontSize: 11, justifyContent: 'center' }}
                    onClick={() => onGenerateSceneTts(scene.id, 'gemini')}
                  >
                    {isTtsBusy ? <Loader2 size={12} className="spin" /> : <Mic size={12} color="#A78BFA" />}
                    Gemini TTS
                  </button>
                </div>
              )}

              {onRenderSingleScene && (
                <button
                  className="btn"
                  style={{ fontSize: 11, justifyContent: 'center', borderColor: 'rgba(34,211,238,0.45)' }}
                  onClick={() => onRenderSingleScene(scene.id)}
                >
                  <Clapperboard size={12} color="#22D3EE" />
                  Bu Sahneyi Tek Render Et (MP4)
                </button>
              )}

              {scene.syncCues && scene.syncCues.length > 0 && (
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  Aktif Senkron İpuçları ({scene.syncCues.length}):
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 4 }}>
                    {scene.syncCues.slice(0, 4).map((c) => (
                      <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          • {c.text}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', color: '#22D3EE', flexShrink: 0 }}>
                          {c.startSec}s–{c.endSec}s
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'general' && (
          <>
            <div className="field-group">
              <label className="field-label">Sahne Adı</label>
              <input
                value={scene.title}
                onChange={(e) => onUpdateScene(scene.id, { title: e.target.value })}
              />
            </div>

            <div className="field-group">
              <label className="field-label">Sahne Şablonu</label>
              <select
                value={scene.animationType}
                onChange={(e) =>
                  onUpdateScene(scene.id, { animationType: e.target.value as AnimationType })
                }
              >
                {ANIMATION_GROUPS.map((grp) => (
                  <optgroup key={grp.group} label={grp.group}>
                    {grp.items.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">Başlangıç (sn)</label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={scene.startTime}
                  onChange={(e) =>
                    onUpdateScene(scene.id, { startTime: Math.max(0, Number(e.target.value)) })
                  }
                />
              </div>
              <div className="field-group">
                <label className="field-label">
                  Süre (sn){' '}
                  <span style={{ color: 'var(--text-muted)' }}>
                    → {(scene.startTime + scene.duration).toFixed(1)}s
                  </span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  step={0.1}
                  value={scene.duration}
                  onChange={(e) =>
                    onUpdateScene(scene.id, { duration: Math.max(1, Number(e.target.value)) })
                  }
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Harita Görünüm Modu</label>
              <select
                value={params.mapViewMode || 'atlas'}
                onChange={(e) =>
                  onUpdateParams(scene.id, {
                    mapViewMode: e.target.value as 'atlas' | 'schematic',
                  })
                }
              >
                <option value="atlas">Gerçek Coğrafi Tarih Atlası (Natural Earth 50m)</option>
                <option value="schematic">Sinematik Şematik Görünüm</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Ekran Başlığı</label>
              <input
                value={overlays.titleText}
                onChange={(e) =>
                  onUpdateScene(scene.id, { overlays: { ...overlays, titleText: e.target.value } })
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label">Rozet / Bölüm Etiketi</label>
              <input
                value={overlays.badgeText || ''}
                onChange={(e) =>
                  onUpdateScene(scene.id, { overlays: { ...overlays, badgeText: e.target.value } })
                }
              />
            </div>

            <div className="field-group">
              <label className="field-label">Anlatım / Alt Metin</label>
              <textarea
                rows={3}
                value={overlays.explanationText}
                onChange={(e) =>
                  onUpdateScene(scene.id, {
                    overlays: { ...overlays, explanationText: e.target.value },
                  })
                }
              />
            </div>

            {isPhysics && (
              <>
                <div className="grid-2">
                  <div className="field-group">
                    <label className="field-label">Yüzey</label>
                    <select
                      value={params.surfaceType}
                      onChange={(e) =>
                        onUpdateParams(scene.id, {
                          surfaceType: e.target.value as SceneParams['surfaceType'],
                        })
                      }
                    >
                      <option value="mirror">Düzlem Ayna</option>
                      <option value="rough">Pürüzlü Yüzey</option>
                      <option value="both">Karşılaştırmalı</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Yön</label>
                    <select
                      value={params.direction}
                      onChange={(e) =>
                        onUpdateParams(scene.id, { direction: e.target.value as RayDirection })
                      }
                    >
                      {DIRECTIONS.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">
                    <span>Gelme / Yansıma Açısı</span>
                    <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                      {params.incidenceAngleDeg}°
                    </span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={72}
                    value={params.incidenceAngleDeg}
                    onChange={(e) =>
                      onUpdateParams(scene.id, { incidenceAngleDeg: Number(e.target.value) })
                    }
                  />
                </div>
              </>
            )}
          </>
        )}

        {tab === 'layers' && (
          <>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 10 }}>
              Sahne katmanlarını ayrı ayrı açıp kapatabilir, opaklığını ve konumunu düzenleyebilirsiniz.
            </div>
            {scene.layers && scene.layers.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {scene.layers.map((layer, idx) => (
                  <div
                    key={layer.id}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={layer.visible}
                          onChange={(e) => {
                            const next = [...(scene.layers || [])];
                            next[idx] = { ...layer, visible: e.target.checked };
                            onUpdateScene(scene.id, { layers: next });
                          }}
                        />
                        {layer.label}
                      </label>
                      <span style={{ fontSize: 10, color: '#22D3EE', fontFamily: 'var(--font-mono)' }}>
                        z:{layer.zIndex}
                      </span>
                    </div>
                    <div className="field-group" style={{ marginBottom: 0 }}>
                      <label className="field-label" style={{ fontSize: 10 }}>
                        <span>Opaklık</span>
                        <span>%{Math.round(layer.opacity * 100)}</span>
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={layer.opacity}
                        onChange={(e) => {
                          const next = [...(scene.layers || [])];
                          next[idx] = { ...layer, opacity: Number(e.target.value) };
                          onUpdateScene(scene.id, { layers: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Bu sahne için özel katman listesi tanımlanmamış.
              </div>
            )}
          </>
        )}

        {tab === 'camera' && (
          <>
            <div className="field-group">
              <label className="field-label">Hareket Eğrisi (Easing)</label>
              <select
                value={camera.easing}
                onChange={(e) => updateCamera({ easing: e.target.value as CameraEasing })}
              >
                <option value="cinematic-drift">Sinematik Drift (Yumuşak)</option>
                <option value="ease-in-out">Ease In-Out (Dengeli)</option>
                <option value="ease-out">Ease Out (Hızlı Giriş)</option>
                <option value="spring">Spring (Doğal Esneme)</option>
              </select>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">
                  <span>Başlangıç Zoom</span>
                  <span>{camera.startZoom.toFixed(2)}x</span>
                </label>
                <input
                  type="range"
                  min={0.9}
                  max={1.3}
                  step={0.01}
                  value={camera.startZoom}
                  onChange={(e) => updateCamera({ startZoom: Number(e.target.value) })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">
                  <span>Bitiş Zoom</span>
                  <span>{camera.endZoom.toFixed(2)}x</span>
                </label>
                <input
                  type="range"
                  min={0.9}
                  max={1.3}
                  step={0.01}
                  value={camera.endZoom}
                  onChange={(e) => updateCamera({ endZoom: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">Başlangıç X ({camera.startX}px)</label>
                <input
                  type="range"
                  min={-120}
                  max={120}
                  value={camera.startX}
                  onChange={(e) => updateCamera({ startX: Number(e.target.value) })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Bitiş X ({camera.endX}px)</label>
                <input
                  type="range"
                  min={-120}
                  max={120}
                  value={camera.endX}
                  onChange={(e) => updateCamera({ endX: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">Başlangıç Y ({camera.startY}px)</label>
                <input
                  type="range"
                  min={-80}
                  max={80}
                  value={camera.startY}
                  onChange={(e) => updateCamera({ startY: Number(e.target.value) })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Bitiş Y ({camera.endY}px)</label>
                <input
                  type="range"
                  min={-80}
                  max={80}
                  value={camera.endY}
                  onChange={(e) => updateCamera({ endY: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">2.5D Tilt X ({(camera.tiltX ?? 0).toFixed(1)}°)</label>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={0.2}
                  value={camera.tiltX ?? 0}
                  onChange={(e) => updateCamera({ tiltX: Number(e.target.value) })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">2.5D Tilt Y ({(camera.tiltY ?? 0).toFixed(1)}°)</label>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={0.2}
                  value={camera.tiltY ?? 0}
                  onChange={(e) => updateCamera({ tiltY: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Görsel Odak Noktası</label>
              <input
                value={camera.focalPoint || ''}
                placeholder="Örn: Bilgisayar ekranı ve başlık"
                onChange={(e) => updateCamera({ focalPoint: e.target.value })}
              />
            </div>
          </>
        )}

        {tab === 'media' && (
          <>
            <div className="field-group">
              <label className="field-label">Sahne Giriş Geçişi</label>
              <select
                value={scene.transitionIn || 'crossfade'}
                onChange={(e) =>
                  onUpdateScene(scene.id, { transitionIn: e.target.value as SceneTransitionType })
                }
              >
                {TRANSITION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Sahne Çıkış Geçişi</label>
              <select
                value={scene.transitionOut || 'crossfade'}
                onChange={(e) =>
                  onUpdateScene(scene.id, { transitionOut: e.target.value as SceneTransitionType })
                }
              >
                {TRANSITION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label">Görsel Varlıklar ({scene.assets?.length || 0})</label>
              {scene.assets && scene.assets.length > 0 ? (
                scene.assets.map((asset, idx) => (
                  <div
                    key={asset.id}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#22D3EE', marginBottom: 6 }}>
                      {asset.role.toUpperCase()} · {asset.id}
                    </div>
                    <input
                      value={asset.src}
                      onChange={(e) => {
                        const next = [...(scene.assets || [])];
                        next[idx] = { ...asset, src: e.target.value };
                        onUpdateScene(scene.id, { assets: next });
                      }}
                    />
                  </div>
                ))
              ) : (
                <div style={{ fontSize: 11, color: 'var(--text-muted)', padding: '6px 0' }}>
                  Bu sahne katmanlı motion graphics &amp; 2.5D cam arayüzü kullanıyor.
                </div>
              )}
            </div>
          </>
        )}

        {tab === 'sfx' && (
          <>
            <div className="field-group">
              <label className="field-label">Sahne Ses Efekti (SFX)</label>
              <select
                value={scene.audioCue?.sfxPreset || 'none'}
                onChange={(e) => {
                  const preset = e.target.value as SfxPresetType;
                  onUpdateScene(scene.id, {
                    audioCue: {
                      ...scene.audioCue,
                      sfxPreset: preset,
                      sfxUrl: SFX_MAP[preset],
                    },
                  });
                }}
              >
                <option value="none">Ses Efekti Yok</option>
                <option value="chime">Dijital Giriş Parıltısı (Chime)</option>
                <option value="whoosh">Sinematik Geçiş (Whoosh)</option>
                <option value="unlock">Lisans Aktivasyon Onayı (Unlock)</option>
                <option value="code-pulse">Açık Kaynak Kod Nabzı (Code Pulse)</option>
                <option value="alert-tone">Güvenlik Uyarı Tonu (Alert)</option>
                <option value="shield-lock">Koruma Kalkanı Kilidi (Shield)</option>
                <option value="finale-swell">Final Rezonans (Finale Swell)</option>
              </select>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label">SFX Zamanı (sn)</label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={scene.audioCue?.sfxAtSec ?? 0.1}
                  onChange={(e) =>
                    onUpdateScene(scene.id, {
                      audioCue: { ...scene.audioCue, sfxAtSec: Math.max(0, Number(e.target.value)) },
                    })
                  }
                />
              </div>
              <div className="field-group">
                <label className="field-label">
                  <span>SFX Seviyesi</span>
                  <span>%{Math.round((scene.audioCue?.sfxVolume ?? 0.65) * 100)}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={scene.audioCue?.sfxVolume ?? 0.65}
                  onChange={(e) =>
                    onUpdateScene(scene.id, {
                      audioCue: { ...scene.audioCue, sfxVolume: Number(e.target.value) },
                    })
                  }
                />
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
