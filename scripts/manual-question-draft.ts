// Soru worker'ının yerine elle (Antigravity/Claude/Gemini) taslak yazmak ve yayınlamak için yardımcı.
//   npx tsx scripts/manual-question-draft.ts next [--skip=2] [--out=dosya]
//   npx tsx scripts/manual-question-draft.ts sections "<konu>" "<sınıf/ders>"
//   npx tsx scripts/manual-question-draft.ts prompt <sectionId> [--out=dosya]
//   npx tsx scripts/manual-question-draft.ts save <sectionId> <json-dosyası> [--model=Ad] [--publish]
//   NODE_OPTIONS=--conditions=react-server npx tsx scripts/manual-question-draft.ts publish <draftId>
//   (--publish veya publish komutu NODE_OPTIONS=--conditions=react-server gerektirir)
import { readFileSync, writeFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { generateQuestionDraftForSectionId } from '../app/src/lib/aiQuestionDraftGen';
import { QUESTION_WORKER_PROFILES } from '../app/src/lib/questionWorkerProfiles';
import { parseQuestions, parseQuestionsDetailed } from '../app/src/lib/parseMixedQuestions';

for (const line of readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m && !(m[1].trim() in process.env)) process.env[m[1].trim()] = m[2].trim().replace(/^['"]|['"]$/g, '');
}
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!, { auth: { persistSession: false } });
const [mode, a1, a2] = process.argv.slice(2);

async function publishDraftById(draftId: number) {
  process.env.WORKER_REVALIDATE_URL ||= 'https://www.derstakip.net/api/internal/revalidate';
  const { insertQuestions, sectionOutcomeIds, topicOutcomeIds } = await import('../app/src/lib/questionInsert');
  const { revalidateHomepage, revalidateUnitPagesForTopics } = await import('../app/src/lib/topicPageRevalidation');
  const { flushRemoteRevalidation } = await import('../app/src/lib/cacheInvalidation');

  const { data: draft, error: fetchErr } = await supabase
    .from('ai_question_drafts')
    .select('id, section_id, topic_id, ai_model, questions, status')
    .eq('id', draftId)
    .maybeSingle();
  if (fetchErr) throw new Error(fetchErr.message);
  if (!draft) throw new Error(`Taslak bulunamadı: ${draftId}`);
  if (draft.status === 'auto_published' || draft.status === 'approved') {
    console.log(`Zaten yayında: draft ${draftId} (status=${draft.status})`);
    return;
  }

  const questions = parseQuestions({ questions: draft.questions }, 20);
  if (!questions) {
    await supabase.from('ai_question_drafts').update({ status: 'failed', fail_reason: 'Yayın sırasında şema hatası' }).eq('id', draftId);
    throw new Error(`Taslak ${draftId} şema doğrulamasından geçemedi`);
  }

  const sectionOutcomes = draft.section_id != null ? await sectionOutcomeIds(supabase, draft.section_id) : null;
  const outcomeIds = sectionOutcomes?.length ? sectionOutcomes : (await topicOutcomeIds(supabase, draft.topic_id)) ?? [];

  const result = await insertQuestions(supabase, {
    topicId: draft.topic_id,
    sectionId: draft.section_id,
    outcomeIds,
    questions,
    aiModel: draft.ai_model,
  });

  await supabase
    .from('ai_question_drafts')
    .update(result.ok ? { status: 'auto_published', reviewed_at: new Date().toISOString() } : { status: 'failed', fail_reason: result.error })
    .eq('id', draftId);

  if (!result.ok) throw new Error(`Yayın başarısız (draft ${draftId}): ${result.error}`);

  if (result.savedCount > 0) {
    await revalidateUnitPagesForTopics(supabase, [draft.topic_id]);
    revalidateHomepage();
    const reval = await flushRemoteRevalidation();
    if (reval.error) console.warn(`Önbellek yenileme uyarısı: ${reval.error}`);
  }

  console.log(
    `Yayınlandı: draft ${draftId}, ${result.savedCount} soru eklendi (${result.svgPendingCount} çizim bekliyor, ${result.skippedDuplicateCount} tekrar atlandı)`
  );
}

async function main() {
  if (mode === 'next') {
    const skipArg = process.argv.find((x) => x.startsWith('--skip='))?.slice(7);
    const skipTopics = skipArg !== undefined ? Math.max(0, Math.floor(Number(skipArg))) : 2;
    if (!Number.isFinite(skipTopics)) throw new Error(`Geçersiz --skip değeri: ${skipArg}`);
    const { data, error } = await supabase.rpc('find_next_ai_question_draft_topic', { p_skip_topics: skipTopics });
    if (error) throw new Error(error.message);
    const row = (data as {
      section_id: number;
      topic_id: number;
      grade_name: string;
      lesson_name: string;
      unit_title: string;
      topic_title: string;
      section_heading: string;
      selected_topic_rank: number;
      total_candidate_topics: number;
    }[])?.[0];
    if (!row) return console.log('Uygun alt başlık yok');
    const res = await generateQuestionDraftForSectionId(supabase, row.section_id, QUESTION_WORKER_PROFILES.primary, { dryRun: true });
    const out = process.argv.find((x) => x.startsWith('--out='))?.slice(6);
    console.log(
      `TOPIC ${row.topic_id} (sıra: ${row.selected_topic_rank}/${row.total_candidate_topics}, skip=${skipTopics}) | SECTION ${row.section_id} | ${row.grade_name} | ${row.lesson_name} | ${row.unit_title} | ${row.topic_title} | ${row.section_heading}`
    );
    if (out) writeFileSync(out, res.prompt ?? res.reason ?? '');
    else console.log(res.prompt ?? res.reason);
    return;
  }
  if (mode === 'sections') {
    // sections <konu başlığı parçası> [sınıf adı parçası]  -> eşleşen konuların alt başlıkları + soru/taslak durumu
    const { data: topics } = await supabase
      .from('topics')
      .select('id, title, units!inner(title, lessons!inner(name), grades!inner(name))')
      .ilike('title', `%${a1}%`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const t of (topics as any[]) ?? []) {
      const u = Array.isArray(t.units) ? t.units[0] : t.units;
      const g = (Array.isArray(u.grades) ? u.grades[0] : u.grades).name as string;
      const l = (Array.isArray(u.lessons) ? u.lessons[0] : u.lessons).name as string;
      if (a2 && !(g + ' ' + l).toLowerCase().includes(a2.toLowerCase())) continue;
      console.log(`TOPIC ${t.id} | ${g} | ${l} | ${u.title} | ${t.title}`);
      const { data: secs } = await supabase.from('topic_content_sections').select('id, heading, topic_contents!inner(topic_id)').eq('topic_contents.topic_id', t.id).order('id');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const sec of (secs as any[]) ?? []) {
        const { count: qc } = await supabase.from('questions').select('id', { count: 'exact', head: true }).eq('section_id', sec.id);
        const { data: dr } = await supabase.from('ai_question_drafts').select('status').eq('section_id', sec.id);
        console.log(`  SECTION ${sec.id} | ${sec.heading} | soru:${qc ?? '?'} | taslak:${(dr ?? []).map((d: { status: string }) => d.status).join(',') || '-'}`);
      }
    }
    return;
  }
  if (mode === 'prompt') {
    const res = await generateQuestionDraftForSectionId(supabase, Number(a1), QUESTION_WORKER_PROFILES.primary, { dryRun: true });
    const out = process.argv.find((x) => x.startsWith('--out='))?.slice(6);
    if (out) writeFileSync(out, res.prompt ?? res.reason ?? '');
    else console.log(res.prompt ?? res.reason);
    return;
  }
  if (mode === 'save') {
    const sectionId = Number(a1);
    const raw = JSON.parse(readFileSync(a2, 'utf8'));
    const model = process.argv.find((x) => x.startsWith('--model='))?.slice(8) ?? 'Antigravity (Gemini)';
    const shouldPublish = process.argv.includes('--publish');
    const parsed = parseQuestionsDetailed(raw, 7);
    if (parsed.rejected.length) console.log('Reddedilen:', JSON.stringify(parsed.rejected.map((r) => ({ i: r.index + 1, reason: r.reason }))));
    if (!parsed.validRaw.length) throw new Error(`Geçerli soru yok: ${parsed.fatalReason ?? ''}`);
    const { data } = await supabase
      .from('topic_content_sections')
      .select('id, topic_contents!inner(topic_id, topics!inner(unit_id, units!inner(lesson_id, grade_id)))')
      .eq('id', sectionId)
      .maybeSingle();
    const one = <T,>(v: T | T[]): T => (Array.isArray(v) ? v[0] : v);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tc: any = one((data as any).topic_contents);
    const topic = one(tc.topics);
    const unit = one(topic.units);
    const { data: ins, error } = await supabase
      .from('ai_question_drafts')
      .insert({ section_id: sectionId, topic_id: tc.topic_id, unit_id: topic.unit_id, lesson_id: unit.lesson_id, grade_id: unit.grade_id, ai_model: model, questions: parsed.validRaw, status: 'pending' })
      .select('id')
      .single();
    if (error) throw new Error(error.message);
    console.log(`Kaydedildi: draft ${ins.id}, ${parsed.validRaw.length} soru`);
    if (shouldPublish) await publishDraftById(ins.id);
    return;
  }
  if (mode === 'publish') {
    const draftId = Number(a1);
    if (!draftId) throw new Error('Kullanım: publish <draftId>');
    await publishDraftById(draftId);
    return;
  }
  console.log('Kullanım: next | sections | prompt | save <sectionId> <json> [--publish] | publish <draftId>');
}
main().catch((e) => { console.error(e); process.exit(1); });
