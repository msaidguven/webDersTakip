// Veritabanındaki tüm etkileşimli dersleri (interactive_lessons) yapısal tutarlılık açısından denetler:
//   - Tekrarlayan veya bölüm/adım sırasıyla uyumsuz beat.id var mı?
//   - Aynı ders içinde birebir aynı narrationSteps metinleri var mı?
//   - Öğretim görseli parça sayısı ile narrationSteps uzunluğu uyuşuyor mu?
//
// Kullanım:
//   npx tsx scripts/audit-interactive-lessons.ts
//   npx tsx scripts/audit-interactive-lessons.ts --fix-ids

import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { expectedNarrationStepCount, type LessonDefinitionV3 } from '../app/src/lib/interactiveLesson/typesV3';

for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  if (!line.includes('=') || line.trim().startsWith('#')) continue;
  const idx = line.indexOf('=');
  const k = line.slice(0, idx).trim();
  const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
  if (!process.env[k]) process.env[k] = v;
}

const fixIds = process.argv.includes('--fix-ids');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!,
  { auth: { persistSession: false } },
);

async function main() {
  const { data, error } = await supabase
    .from('interactive_lessons')
    .select('topic_id, lesson, topics(title)')
    .order('topic_id');

  if (error) throw error;

  let issueCount = 0;
  let fixedCount = 0;

  for (const row of data ?? []) {
    const lesson = row.lesson as LessonDefinitionV3 | null;
    if (!lesson || lesson.version !== 3 || !Array.isArray(lesson.sections)) continue;

    const title = (row.topics as unknown as { title?: string } | null)?.title ?? '';
    const isDirectV33 =
      lesson.schemaVersion === '3.3' || lesson.schemaVersion === '3.4' || lesson.schemaVersion === '4.0';
    const seenIds = new Set<string>();
    const seenSteps = new Map<string, string>();
    const problems: string[] = [];
    let needsIdFix = false;

    lesson.sections.forEach((sec, sIdx) => {
      (sec.beats ?? []).forEach((beat, bIdx) => {
        const expectedId = `s${sIdx + 1}-b${bIdx + 1}`;
        if (!beat.id || seenIds.has(beat.id)) {
          problems.push(`Tekrarlayan/eksik beat.id: "${beat.id}" (olması gereken: ${expectedId})`);
          needsIdFix = true;
        }
        seenIds.add(beat.id);

        if (isDirectV33) {
          if (!beat.narration?.trim()) {
            problems.push(`Eksik narration: ${expectedId} (${beat.title})`);
          }
          return;
        }

        if (beat.narrationSteps?.length) {
          const sig = JSON.stringify(beat.narrationSteps);
          const prev = seenSteps.get(sig);
          if (prev) {
            problems.push(`Kopya narrationSteps: ${expectedId} (${beat.title}) === ${prev}`);
          } else {
            seenSteps.set(sig, `${expectedId} (${beat.title})`);
          }
        }

        const expectedSteps = expectedNarrationStepCount(beat.visual);
        if (expectedSteps >= 2 && (beat.narrationSteps?.length ?? 0) !== expectedSteps) {
          problems.push(
            `Adım sayısı uyumsuz: ${expectedId} (${beat.visual?.kind}) beklenen=${expectedSteps}, mevcut=${beat.narrationSteps?.length ?? 0}`,
          );
        }
      });
    });

    if (problems.length > 0) {
      issueCount += problems.length;
      console.log(`[${row.topic_id}] ${title}:`);
      problems.forEach((p) => console.log(`  - ${p}`));

      if (fixIds && needsIdFix) {
        lesson.sections.forEach((sec, sIdx) => {
          (sec.beats ?? []).forEach((beat, bIdx) => {
            beat.id = `s${sIdx + 1}-b${bIdx + 1}`;
          });
        });
        const { error: upErr } = await supabase
          .from('interactive_lessons')
          .update({ lesson, updated_at: new Date().toISOString() })
          .eq('topic_id', row.topic_id);
        if (upErr) throw upErr;
        fixedCount++;
        console.log(`  -> beat.id değerleri düzeltildi.`);
      }
    }
  }

  console.log(`\nDenetim tamamlandı: ${(data ?? []).length} ders tarandı, ${issueCount} sorun bulundu${fixIds ? `, ${fixedCount} dersin ID'si düzeltildi` : ''}.`);
  process.exit(issueCount > 0 && !fixIds ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
