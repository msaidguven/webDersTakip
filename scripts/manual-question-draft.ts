// Soru worker'ının yerine elle (Antigravity/Claude) taslak yazmak için iki adımlı yardımcı.
//   npx tsx scripts/manual-question-draft.ts next [--out=dosya]   -> sıradaki alt başlığı RPC'den bulur, worker'ın
//                                                                  Gemini'ye vereceği prompt'u yazdırır/dosyaya yazar
//   npx tsx scripts/manual-question-draft.ts save <sectionId> <json-dosyası> [--model=Ad]
//                                                                -> worker'daki parseQuestionsDetailed doğrulamasından
//                                                                   geçirip ai_question_drafts'a 'pending' ekler
import { readFileSync, writeFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { generateQuestionDraftForSectionId } from '../app/src/lib/aiQuestionDraftGen';
import { QUESTION_WORKER_PROFILES } from '../app/src/lib/questionWorkerProfiles';
import { parseQuestionsDetailed } from '../app/src/lib/parseMixedQuestions';

for (const line of readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m && !(m[1].trim() in process.env)) process.env[m[1].trim()] = m[2].trim().replace(/^['"]|['"]$/g, '');
}
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!, { auth: { persistSession: false } });
const [mode, a1, a2] = process.argv.slice(2);

async function main() {
  if (mode === 'next') {
    const { data, error } = await supabase.rpc('find_next_ai_question_draft_section');
    if (error) throw new Error(error.message);
    const row = (data as { section_id: number; grade_name: string; lesson_name: string; unit_title: string; topic_title: string; section_heading: string }[])?.[0];
    if (!row) return console.log('Uygun alt başlık yok');
    const res = await generateQuestionDraftForSectionId(supabase, row.section_id, QUESTION_WORKER_PROFILES.primary, { dryRun: true });
    const out = process.argv.find((x) => x.startsWith('--out='))?.slice(6);
    console.log(`SECTION ${row.section_id} | ${row.grade_name} | ${row.lesson_name} | ${row.unit_title} | ${row.topic_title} | ${row.section_heading}`);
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
    const model = process.argv.find((x) => x.startsWith('--model='))?.slice(8) ?? 'Antigravity (Claude)';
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
    return;
  }
  console.log('Kullanım: next | save <sectionId> <json>');
}
main().catch((e) => { console.error(e); process.exit(1); });
