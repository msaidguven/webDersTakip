import fs from 'node:fs';
import path from 'node:path';
import { TOPIC_VIDEO_PREVIEW_REGISTRY } from '../app/src/video-preview/topicVideoRegistry';
import type { PreviewSceneDefinition } from '../app/src/video-preview/types';

interface ValidationIssue {
  slug: string;
  sceneId: string;
  componentName: string;
  severity: 'ERROR' | 'WARN';
  code: string;
  message: string;
}

function normalizeWordToken(token: string): string {
  return token
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .trim();
}

function countPhraseHits(narrationText: string, phrase: string): number {
  const words = narrationText
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  const tokens = phrase
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  if (words.length === 0 || tokens.length === 0) return 0;

  let hits = 0;
  for (let i = 0; i <= words.length - tokens.length; i++) {
    let matched = true;
    for (let offset = 0; offset < tokens.length; offset++) {
      const w = words[i + offset];
      const tok = tokens[offset];
      if (!w || (!w.includes(tok) && w !== tok)) {
        matched = false;
        break;
      }
    }
    if (matched) {
      hits += 1;
    }
  }
  return hits;
}

function getSceneNarrationText(scene: PreviewSceneDefinition): string {
  if (scene.narrationSegments && scene.narrationSegments.length > 0) {
    return scene.narrationSegments.map((s) => s.text).join(' ');
  }
  return scene.narrationScript || '';
}

function collectSceneSources(): Map<string, { filePath: string; body: string }> {
  const scenesRoot = path.resolve(process.cwd(), 'app/src/video-preview/scenes');
  const map = new Map<string, { filePath: string; body: string }>();

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.tsx')) continue;
      const content = fs.readFileSync(full, 'utf8');
      const exportRegex = /export\s+function\s+([A-Za-z0-9_]+)\s*\(/g;
      const matches = Array.from(content.matchAll(exportRegex));
      for (let i = 0; i < matches.length; i++) {
        const fnName = matches[i][1];
        const startIdx = matches[i].index ?? 0;
        const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? content.length) : content.length;
        map.set(fnName, {
          filePath: path.relative(process.cwd(), full),
          body: content.slice(startIdx, endIdx),
        });
      }
    }
  }

  walk(scenesRoot);
  return map;
}

function extractCueCalls(body: string): Array<{ fn: string; phrase: string; occurrence: number }> {
  const results: Array<{ fn: string; phrase: string; occurrence: number }> = [];

  // cueProgress(props, 'phrase', fallbackStart, fallbackEnd, windowSec?, occurrence?)
  const cueProgRe = /cueProgress\s*\(\s*props\s*,\s*['"`]([^'"`]+)['"`]([^)]*)\)/g;
  for (const m of body.matchAll(cueProgRe)) {
    const tailParts = (m[2] || '').split(',').map((s) => s.trim()).filter(Boolean);
    const occRaw = tailParts.length >= 4 ? Number(tailParts[3]) : 1;
    results.push({
      fn: 'cueProgress',
      phrase: m[1],
      occurrence: Number.isFinite(occRaw) && occRaw >= 1 ? occRaw : 1,
    });
  }

  // hasReachedCue(props, 'phrase', fallbackProgress, occurrence?)
  const reachedRe = /hasReachedCue\s*\(\s*props\s*,\s*['"`]([^'"`]+)['"`]\s*,\s*[^,)]+(?:,\s*(\d+))?/g;
  for (const m of body.matchAll(reachedRe)) {
    const occ = m[2] ? Number(m[2]) : 1;
    results.push({ fn: 'hasReachedCue', phrase: m[1], occurrence: occ });
  }

  // cueStage(props, [ { phrase: '...', occurrence?: 2, ... }, ... ])
  const stageBlockRe = /cueStage\s*\(\s*props\s*,\s*\[([\s\S]*?)\]/g;
  for (const blockMatch of body.matchAll(stageBlockRe)) {
    const block = blockMatch[1];
    const itemRe = /\{[^}]*phrase\s*:\s*['"`]([^'"`]+)['"`][^}]*\}/g;
    for (const itemMatch of block.matchAll(itemRe)) {
      const occMatch = itemMatch[0].match(/occurrence\s*:\s*(\d+)/);
      results.push({
        fn: 'cueStage',
        phrase: itemMatch[1],
        occurrence: occMatch ? Number(occMatch[1]) : 1,
      });
    }
  }

  return results;
}

function detectStaticProgressSlicing(body: string): string[] {
  const findings: string[] = [];
  if (/Math\.floor\s*\(\s*progress\s*\*/.test(body)) {
    findings.push('Math.floor(progress * ...) ile eşit dilimleme');
  }
  if (/(?:stage|step|stepIndex|group|qIdx|activeIdx|part)\s*=[\s\S]{0,140}?\bprogress\s*(?:<|<=|>|>=)\s*0\.\d+/.test(body)) {
    findings.push('progress < / >= 0.xx ile sabit aşama bölme');
  }
  if (/(?:showAnswer|revealed)\s*=[\s\S]{0,60}?(?:localT|progress)\s*(?:>|>=)\s*0\.\d+/.test(body)) {
    findings.push('showAnswer/revealed sabit progress/localT eşiğine bağlı');
  }
  return findings;
}

async function main() {
  const args = process.argv.slice(2);
  const slugArgIdx = args.indexOf('--slug');
  const filterSlug = slugArgIdx >= 0 ? args[slugArgIdx + 1] : null;

  const sceneSources = collectSceneSources();
  const issues: ValidationIssue[] = [];

  for (const entry of TOPIC_VIDEO_PREVIEW_REGISTRY) {
    if (filterSlug && entry.slug !== filterSlug) continue;
    const loaded = await entry.load();

    for (const scene of loaded.project.scenes) {
      const comp = loaded.sceneComponents[scene.id];
      const compName = comp?.name || '';
      const source = compName ? sceneSources.get(compName) : undefined;
      if (!source) continue; // LessonIntroScene veya anonim bileşen olabilir

      const narrationText = getSceneNarrationText(scene);
      const cueCalls = extractCueCalls(source.body);

      for (const cue of cueCalls) {
        const hits = countPhraseHits(narrationText, cue.phrase);
        if (hits === 0) {
          issues.push({
            slug: entry.slug,
            sceneId: scene.id,
            componentName: compName,
            severity: 'ERROR',
            code: 'DEAD_CUE',
            message: `${cue.fn}("${cue.phrase}") metinde hiç geçmiyor (fallback'e düşer).`,
          });
        } else if (hits < cue.occurrence) {
          issues.push({
            slug: entry.slug,
            sceneId: scene.id,
            componentName: compName,
            severity: 'ERROR',
            code: 'CUE_OCCURRENCE',
            message: `${cue.fn}("${cue.phrase}", occ=${cue.occurrence}) metinde yalnızca ${hits} kez geçiyor.`,
          });
        }
      }

      const staticFindings = detectStaticProgressSlicing(source.body);
      for (const finding of staticFindings) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'WARN',
          code: 'STATIC_PROGRESS_SLICE',
          message: `${finding} (${source.filePath}).`,
        });
      }

      const hasPause = Boolean(scene.narrationSegments?.some((s) => (s.pauseAfterSec || 0) > 0));
      if (hasPause && cueCalls.length === 0) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'ERROR',
          code: 'PAUSE_WITHOUT_CUE',
          message: `Sahne narrationSegments içinde pauseAfterSec içeriyor ancak cueStage/hasReachedCue/cueProgress kullanmıyor.`,
        });
      }
    }
  }

  const errors = issues.filter((i) => i.severity === 'ERROR');
  const warnings = issues.filter((i) => i.severity === 'WARN');

  console.log(`\nVideo Önizleme Zamanlama Kontrolü: ${errors.length} hata, ${warnings.length} uyarı\n`);
  for (const issue of issues) {
    console.log(`[${issue.severity}] ${issue.slug} | ${issue.sceneId} (${issue.componentName}) -> ${issue.code}: ${issue.message}`);
  }

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}

void main();
