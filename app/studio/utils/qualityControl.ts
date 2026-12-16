import { SUPPORTED_ANIMATION_TYPES, SUPPORTED_EFFECTS } from '../engine/sceneGenerator';
import { auditProjectWithSceneRegistry } from '../registry/sceneRegistry';
import { QualityCheckItem, QualityCheckReport, StudioProject } from '../types/scenePlan';

const COMMON_TYPO_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(yazilim|lisansli|acik kaynak|guvenlik|ucretsiz)\b/, label: 'Türkçe karakter eksikliği (ı/ü/ş/ğ/ç)' },
  { pattern: /\s{2,}/, label: 'Çift boşluk' },
  { pattern: /undefined|NaN|TODO|FIXME/, label: 'Yer tutucu/hata metni' },
];

export function runStudioQualityCheck(project: StudioProject): QualityCheckReport {
  const items: QualityCheckItem[] = [];
  const humanReviewReasons: string[] = [];
  const sortedScenes = [...project.scenes].sort((a, b) => a.startTime - b.startTime);

  // 1. Visual consistency & unsupported animation/effect detection (never silently ignore!)
  const unsupportedAnims = sortedScenes
    .filter((s) => !SUPPORTED_ANIMATION_TYPES.has(s.animationType))
    .map((s) => `${s.id} (${s.animationType})`);
  const unsupportedEffects: string[] = [];
  for (const s of sortedScenes) {
    for (const eff of s.effects || []) {
      if (!SUPPORTED_EFFECTS.has(eff)) {
        unsupportedEffects.push(`${s.id}: ${eff}`);
      }
    }
  }

  items.push({
    id: 'qc-supported-definitions',
    category: 'visual',
    label: 'Animasyon ve Efekt Desteği Kontrolü',
    status: unsupportedAnims.length > 0 ? 'fail' : unsupportedEffects.length > 0 ? 'warn' : 'pass',
    detail:
      unsupportedAnims.length > 0
        ? `Desteklenmeyen sahne animasyonu: ${unsupportedAnims.join(', ')}`
        : unsupportedEffects.length > 0
          ? `Desteklenmeyen efekt tanımları (sessizce yutulmaz): ${unsupportedEffects.join(', ')}`
          : `Tüm ${sortedScenes.length} sahnenin animasyon ve efekt tanımları render motoruyla tam uyumlu.`,
  });

  // 1b. SceneRegistry & Anti-Silent-Fallback verification (Rules 2 & 4)
  const registryAudit = auditProjectWithSceneRegistry(project, {
    requireReadyImplementation: true,
  });
  if (!registryAudit.ok) {
    items.push({
      id: 'qc-scene-registry',
      category: 'scene-registry',
      label: 'SceneRegistry ve Eksik Sahne Kontrolü',
      status: 'fail',
      detail: registryAudit.errors.map((e) => e.message).join(' · '),
    });
  } else if (registryAudit.warnings.length > 0) {
    items.push({
      id: 'qc-scene-registry',
      category: 'scene-registry',
      label: 'SceneRegistry Ders Alanı Uyumluluğu',
      status: 'warn',
      detail: registryAudit.warnings.map((w) => w.message).join(' · '),
    });
  } else {
    items.push({
      id: 'qc-scene-registry',
      category: 'scene-registry',
      label: 'SceneRegistry ve Sahne Bileşeni Doğrulaması',
      status: 'pass',
      detail: `${registryAudit.totalScenes} sahnenin tamamı SceneRegistry içinde kayıtlı ve çalışır ('ready') durumda.`,
    });
  }
  // 2. Visual consistency across modes
  const modes = new Set(sortedScenes.map((s) => s.mode || project.project.narrativeMode || 'concept-story'));
  items.push({
    id: 'qc-visual-consistency',
    category: 'visual',
    label: 'Görsel Kimlik ve Mod Tutarlılığı',
    status: modes.size === 1 ? 'pass' : 'warn',
    detail:
      modes.size === 1
        ? `Tüm ${sortedScenes.length} sahne aynı görsel anlatım modunda (${[...modes][0]}) tutarlı.`
        : `Sahnelerde birden fazla görsel mod karışmış: ${[...modes].join(', ')}.`,
  });

  // 3. Typography, overflow & spelling checks
  const overflowIssues: string[] = [];
  const typoIssues: string[] = [];
  for (const s of sortedScenes) {
    if (s.overlays.titleText.length > 64) {
      overflowIssues.push(`${s.id}: Başlık çok uzun (${s.overlays.titleText.length} karakter)`);
    }
    if (s.overlays.explanationText.length > 240) {
      overflowIssues.push(`${s.id}: Alt metin taşma riski (${s.overlays.explanationText.length} karakter)`);
    }
    const combined = `${s.overlays.titleText} ${s.overlays.explanationText} ${s.overlays.badgeText || ''}`;
    for (const rule of COMMON_TYPO_PATTERNS) {
      if (rule.pattern.test(combined)) {
        typoIssues.push(`${s.id}: ${rule.label}`);
      }
    }
  }

  items.push({
    id: 'qc-text-overflow',
    category: 'typography',
    label: 'Metin Okunabilirliği ve Taşma Kontrolü',
    status: overflowIssues.length === 0 ? 'pass' : 'fail',
    detail:
      overflowIssues.length === 0
        ? 'Tüm başlık ve ekran yazıları güvenli tipografi sınırları içinde.'
        : overflowIssues.join(' · '),
  });

  items.push({
    id: 'qc-spelling',
    category: 'typography',
    label: 'Yazım ve Türkçe Karakter Kontrolü',
    status: typoIssues.length === 0 ? 'pass' : 'warn',
    detail:
      typoIssues.length === 0
        ? 'Yazım hatası veya yer tutucu metin tespit edilmedi.'
        : typoIssues.join(' · '),
  });

  // 4. Layers & Visual Assets integrity
  const allAssets = sortedScenes.flatMap((s) => (s.assets || []).map((a) => ({ sceneId: s.id, asset: a })));
  const invalidAssets = allAssets.filter(
    ({ asset }) => !asset.src || (!asset.src.startsWith('/') && !asset.src.startsWith('http'))
  );
  const layeredScenes = sortedScenes.filter((s) => (s.layers?.length || 0) > 0).length;
  items.push({
    id: 'qc-assets',
    category: 'assets',
    label: 'Katman Sırası ve Görsel Varlık Bütünlüğü',
    status: invalidAssets.length > 0 ? 'fail' : 'pass',
    detail:
      invalidAssets.length > 0
        ? `Geçersiz görsel yolu: ${invalidAssets.map((x) => x.sceneId).join(', ')}`
        : `${layeredScenes}/${sortedScenes.length} sahnede çok katmanlı yapı, ${allAssets.length} harici görsel varlık doğrulandı.`,
  });

  // 5. Audio-video sync & estimated vs measured timing honesty
  let gapOrOverlapIssue: string | null = null;
  for (let i = 1; i < sortedScenes.length; i++) {
    const prevEnd = sortedScenes[i - 1].startTime + sortedScenes[i - 1].duration;
    const diff = Math.abs(sortedScenes[i].startTime - prevEnd);
    if (diff > 0.25) {
      gapOrOverlapIssue = `${sortedScenes[i - 1].id} → ${sortedScenes[i].id} arasında ${diff.toFixed(2)}s zaman sapması var.`;
      break;
    }
  }
  const scenesTotalSec = sortedScenes.reduce((max, s) => Math.max(max, s.startTime + s.duration), 0);
  const audioDur = project.audio.durationInSeconds || 0;
  const syncDelta = audioDur > 0 ? Math.abs(scenesTotalSec - audioDur) : 0;
  const isEstimated = !project.audio.url || project.audio.timingSource === 'estimated';

  items.push({
    id: 'qc-audio-sync',
    category: 'audio-sync',
    label: 'Ses-Video Senkronizasyonu ve Zamanlama Kaynağı',
    status:
      isEstimated
        ? 'warn'
        : gapOrOverlapIssue || syncDelta > 1.5
          ? 'fail'
          : 'pass',
    detail: isEstimated
      ? 'Tahminî sahne zamanlaması kullanılıyor (gerçek ses dosyası henüz ölçümlenmedi — Azure TTS veya ses yükleyin).'
      : gapOrOverlapIssue
        ? gapOrOverlapIssue
        : syncDelta > 1.5
          ? `Ses (${audioDur.toFixed(1)}s) ile sahne toplamı (${scenesTotalSec.toFixed(1)}s) arasında ${syncDelta.toFixed(1)}s fark var.`
          : `Gerçek ses verisinden ölçümlendi: Ses (${audioDur.toFixed(2)}s) ve ${sortedScenes.length} sahne (${scenesTotalSec.toFixed(2)}s) tam senkronize.`,
  });

  // 5b. Word & SSML Bookmark Sync Inspection (Aşama 8 QC Kapısı)
  const wordSyncedScenes = sortedScenes.filter((s) => {
    const extra = s as unknown as {
      wordTimings?: unknown[];
      sentenceTimings?: unknown[];
    };
    return (
      (Array.isArray(extra.wordTimings) && extra.wordTimings.length > 0) ||
      (Array.isArray(s.sceneAudio?.sentenceTimings) && s.sceneAudio.sentenceTimings.length > 0) ||
      (Array.isArray(extra.sentenceTimings) && extra.sentenceTimings.length > 0) ||
      (Array.isArray(s.syncCues) && s.syncCues.length > 0)
    );
  }).length;

  items.push({
    id: 'qc-word-sync',
    category: 'audio-sync',
    label: 'Kelime ve Bookmark Senkronizasyon Denetimi',
    status:
      sortedScenes.length === 0
        ? 'fail'
        : wordSyncedScenes === sortedScenes.length
          ? 'pass'
          : 'warn',
    detail:
      wordSyncedScenes === sortedScenes.length
        ? `${wordSyncedScenes}/${sortedScenes.length} sahnede kelime/cümle zamanlaması mevcut.`
        : `${wordSyncedScenes}/${sortedScenes.length} sahnede kelime/cümle zamanlaması var; eksik sahneler için Azure TTS çalıştırın.`,
  });

  // 6. Audio levels balance
  const narrVol = project.audio.volume ?? 0.95;
  const musicVol = project.audio.musicTrack?.enabled ? project.audio.musicTrack.volume : 0;
  const sfxVol = project.audio.sfxMasterVolume ?? 0.35;
  const musicTooLoud = musicVol > 0 && musicVol >= narrVol * 0.4;
  items.push({
    id: 'qc-audio-levels',
    category: 'audio-levels',
    label: 'Ses Seviyesi Dengesi (Anlatım / Müzik / SFX)',
    status: musicTooLoud ? 'fail' : narrVol < 0.6 ? 'warn' : 'pass',
    detail: musicTooLoud
      ? `Arka plan müziği (%${Math.round(musicVol * 100)}) anlatımı (%${Math.round(narrVol * 100)}) bastırabilir; %25 altına düşürün.`
      : `Anlatım %${Math.round(narrVol * 100)}, Müzik %${Math.round(musicVol * 100)}, SFX %${Math.round(sfxVol * 100)} — konuşma net ön planda.`,
  });

  // 7. Transitions & camera motion (hem v1 camera hem v2 cameraTimeline desteklenir)
  const scenesWithCamera = sortedScenes.filter((s) =>
    Boolean(s.camera || (s.cameraTimeline && s.cameraTimeline.length > 0))
  ).length;
  const scenesWithTransition = sortedScenes.filter((s) => Boolean(s.transitionIn)).length;
  items.push({
    id: 'qc-transitions',
    category: 'transitions',
    label: 'Kamera Hareketleri ve Sahne Geçişleri',
    status: scenesWithCamera < sortedScenes.length ? 'warn' : 'pass',
    detail: `${scenesWithCamera}/${sortedScenes.length} sahnede kamera hareketi, ${scenesWithTransition}/${sortedScenes.length} sahnede geçiş tanımlı.`,
  });

  // 8. Technical render readiness
  const validRes = project.project.width === 1920 && project.project.height === 1080 && project.project.fps >= 24;
  items.push({
    id: 'qc-render-spec',
    category: 'render',
    label: 'Teknik Render Standardı (1080p · 30 FPS)',
    status: validRes ? 'pass' : 'fail',
    detail: validRes
      ? `${project.project.width}×${project.project.height} @ ${project.project.fps} FPS · Süre: ${scenesTotalSec.toFixed(1)}s.`
      : `Beklenmeyen çözünürlük/FPS: ${project.project.width}×${project.project.height} @ ${project.project.fps}.`,
  });

  // 8b. Real Remotion Render Output Visual Verification (Rule 6: JSON alone is not enough!)
  const renderAudit = project.project.renderAudit;
  if (renderAudit) {
    const failedRender =
      renderAudit.overallStatus === 'fail' ||
      renderAudit.staticSlideDetected ||
      !renderAudit.allScenesRendered;
    items.push({
      id: 'qc-render-frames',
      category: 'render-frames',
      label: 'Gerçek Remotion Render Çıktısı Görsel Denetimi',
      status: failedRender ? 'fail' : renderAudit.overallStatus === 'warn' ? 'warn' : 'pass',
      detail: renderAudit.staticSlideDetected
        ? 'Render karelerinde durağan slayt tespit edildi; animasyonlar gerçekten hareket etmeli.'
        : `Gerçek render kareleri doğrulandı (${renderAudit.sceneAudits.length} sahne, ses-görüntü farkı ${renderAudit.audioVideoDurationDeltaSec.toFixed(2)}s).`,
    });
  } else if (project.project.schemaVersion === 2) {
    humanReviewReasons.push(
      'Gerçek Remotion render çıktısı üzerinden kare bazlı görsel kalite kontrolü (renderAudit) henüz çalıştırılmadı.'
    );
    items.push({
      id: 'qc-render-frames',
      category: 'render-frames',
      label: 'Gerçek Remotion Render Çıktısı Görsel Denetimi',
      status: 'warn',
      detail: 'JSON şeması geçerli; yayın öncesi gerçek Remotion render kare denetimi yapılmalıdır.',
    });
  }

  // 9. Pedagogical & Historical Accuracy (Honest Human Review Flag)
  const hasOutcomes = project.project.outcomes.length > 0;
  const scenesNeedingReview = sortedScenes.filter((s) => s.humanReviewRequired);
  if (project.project.narrativeMode === 'historical-doc' || scenesNeedingReview.length > 0) {
    humanReviewReasons.push(
      'Tarihî harita konumları, dönem tarihleri ve temsilî eser görsellerinin ders kaynağıyla birebir uyumu için öğretmen/editör onayı önerilir.'
    );
  }
  if (isEstimated) {
    humanReviewReasons.push('Sahne süreleri tahminîdir; yayın öncesi gerçek seslendirme ile süre senkronu yapılmalıdır.');
  }

  items.push({
    id: 'qc-pedagogy',
    category: 'pedagogy',
    label: 'Eğitimsel Kapsam ve İnsan Onayı Durumu',
    status: !hasOutcomes ? 'warn' : 'pass',
    detail: hasOutcomes
      ? `${project.project.grade}. Sınıf ${project.project.subject} · ${project.project.outcomes[0]}${
          humanReviewReasons.length > 0 ? ' (İnsan onayı önerilir)' : ''
        }`
      : 'Müfredat kazanımı belirtilmemiş.',
  });

  const passCount = items.filter((i) => i.status === 'pass').length;
  const warnCount = items.filter((i) => i.status === 'warn').length;
  const failCount = items.filter((i) => i.status === 'fail').length;
  const score = Math.round(((passCount + warnCount * 0.5) / items.length) * 100);

  return {
    checkedAt: new Date().toISOString(),
    score,
    publishable: failCount === 0,
    needsHumanReview: humanReviewReasons.length > 0,
    humanReviewReasons,
    passCount,
    warnCount,
    failCount,
    items,
  };
}
