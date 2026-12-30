import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadEnvConfig } from '@next/env';
import { createAnonClient } from '../utils/supabase/server-anon';
import { getLessonWeekData } from '../app/src/lib/lessonWeekData';
import { getCurriculumCalendar } from '../app/src/lib/curriculumCalendar';
import { getCurrentCurriculumWeek } from '../app/src/lib/routeParsing';
import { buildTopicPromptData } from '../app/studio/prompts/topicPromptData';
import { validateMarkdownCodeBlock, wrapPromptInMarkdownCodeBlock } from '../app/studio/prompts/markdownCodeBlock';
import { buildVideoPromptParts, buildVideoPromptTemplate, getPromptSceneCatalog } from '../app/studio/prompts/videoPromptTemplate';

loadEnvConfig(process.cwd());

const targets = [
  { title: 'Lisans Türleri', gradeOrder: 6, lessonName: 'Bilişim Teknolojileri ve Yazılım', file: 'video-prompt-ornek-lisans-turleri.md' },
  { title: 'Güneş ve Ay Tutulmaları', gradeOrder: 6, lessonName: 'Fen Bilimleri', file: 'video-prompt-ornek-gunes-ay-tutulmalari.md' },
  { title: 'Mondros Ateşkes Antlaşması ve İşgaller', gradeOrder: 8, lessonName: 'T.C. İnkılap Tarihi ve Atatürkçülük', file: 'video-prompt-ornek-mondros-ateskes-antlasmasi-ve-isgaller.md' },
];

async function main() {
  const supabase = createAnonClient();
  const calendar = await getCurriculumCalendar(supabase);
  const sizes: { file: string; baseline: number; compactSchemas: number; noPerSceneConfig: number; deduplicated: number; sections: Record<string, number>; baselineSections: Record<string, number>; sceneCount: number; zodValidatedConfigCount: number; excluded: { id: string; reason: string }[] }[] = [];

  for (const target of targets) {
    const { data: grade, error: gradeError } = await supabase.from('grades').select('id, name, slug, order_no').eq('order_no', target.gradeOrder).maybeSingle();
    if (gradeError || !grade) throw new Error(`Sınıf kaydı bulunamadı (${target.gradeOrder}).`);
    const { data: lesson, error: lessonError } = await supabase.from('lessons').select('id, name, slug').eq('name', target.lessonName).eq('is_active', true).maybeSingle();
    if (lessonError || !lesson) throw new Error(`Ders kaydı bulunamadı (${target.lessonName}).`);
    const { data: lessonGrade } = await supabase.from('lesson_grades').select('is_active').eq('grade_id', grade.id).eq('lesson_id', lesson.id).maybeSingle();
    if (lessonGrade?.is_active !== true) throw new Error(`Ders-sınıf eşleşmesi yayında değil (${target.lessonName}).`);
    const { data: topic, error: topicError } = await supabase.from('topics').select('id, title, slug, unit_id').eq('title', target.title).eq('is_active', true).limit(1).maybeSingle();
    if (topicError || !topic) throw new Error(`Konu kaydı bulunamadı (${target.title}).`);
    const { data: unit, error: unitError } = await supabase.from('units').select('id, title, slug, start_week, end_week').eq('id', topic.unit_id).eq('lesson_id', lesson.id).eq('grade_id', grade.id).eq('is_active', true).maybeSingle();
    if (unitError || !unit) throw new Error(`Konu ünitesi bulunamadı (${target.title}).`);
    const { data: units } = await supabase.from('units').select('end_week, start_week').eq('lesson_id', lesson.id).eq('grade_id', grade.id).eq('is_active', true);
    const totalWeeks = Math.max(1, ...(units ?? []).map((row) => row.end_week ?? row.start_week ?? 1));
    const suggestedWeek = getCurrentCurriculumWeek(totalWeeks, calendar.termStartDate, calendar.breaks);
    const week = Math.min(unit.end_week ?? totalWeeks, Math.max(unit.start_week ?? 1, suggestedWeek));
    const pageData = await getLessonWeekData(supabase, unit.id, week, false, { id: topic.id, slug: topic.slug });
    const topicContent = pageData.contents.find((content) => content.id === topic.id);
    if (!topicContent?.contentLoaded || !topicContent.sections.length) throw new Error(`Yayındaki konu anlatımı alınamadı (${target.title}).`);

    const input = buildTopicPromptData({
      grade: grade.name,
      lesson: lesson.name,
      unit: unit.title,
      topic: topic.title,
      week,
      pageUrl: `https://www.derstakip.net/${grade.slug}/${lesson.slug}/${unit.slug}/${topic.slug}`,
      topicId: topic.id,
      outcomes: pageData.outcomes.filter((outcome) => outcome.topicId === topic.id),
      sections: topicContent.sections,
      summaryHtml: topicContent.summaryHtml,
    });
    const baselineParts = buildVideoPromptParts(input);
    const compactParts = buildVideoPromptParts(input, { compactSchemas: true });
    const noConfigParts = buildVideoPromptParts(input, { compactSchemas: true, includePerSceneExamples: false });
    const finalParts = buildVideoPromptParts(input, { compactSchemas: true, includePerSceneExamples: false, dedupeTopic: true });
    const sizesFor = (parts: typeof finalParts) => ({
      fixedRules: parts.rules.length,
      exampleJson: parts.exampleJson.length,
      scenesAndSchemas: parts.sceneText.length,
      topicData: 'KONU VERİSİ\n'.length + parts.topicText.length,
      total: parts.rules.length + parts.exampleJson.length + parts.sceneText.length + parts.topicText.length + 'KONU VERİSİ\n'.length + 6,
    });
    const stages = {
      baseline: sizesFor(baselineParts),
      compactSchemas: sizesFor(compactParts),
      noPerSceneConfig: sizesFor(noConfigParts),
      deduplicated: sizesFor(finalParts),
    };
    const prompt = buildVideoPromptTemplate(input, { compactSchemas: true, includePerSceneExamples: false, dedupeTopic: true });
    const catalog = getPromptSceneCatalog(lesson.name);
    const outputPath = path.join(process.cwd(), 'docs', target.file);
    const wrappedPrompt = wrapPromptInMarkdownCodeBlock(prompt, { language: 'text' });
    const validation = validateMarkdownCodeBlock(wrappedPrompt, { expectedLanguage: 'text' });
    if (!validation.valid) {
      throw new Error(`Prompt kod bloğu doğrulaması başarısız (${target.file}): ${validation.errors.join(' | ')}`);
    }
    await writeFile(outputPath, `# Video prompt: ${topic.title}\n\nVeri kaynağı: yayınlanmış konu sayfasının Supabase kayıtları (${topic.id}). Prompt boyutu: ${prompt.length.toLocaleString('tr-TR')} karakter.\n\n${wrappedPrompt}\n`, 'utf8');
    sizes.push({ file: target.file, baseline: stages.baseline.total, compactSchemas: stages.compactSchemas.total, noPerSceneConfig: stages.noPerSceneConfig.total, deduplicated: prompt.length, sections: { fixedRules: stages.deduplicated.fixedRules, exampleJson: stages.deduplicated.exampleJson, scenesAndSchemas: stages.deduplicated.scenesAndSchemas, topicData: stages.deduplicated.topicData }, baselineSections: { fixedRules: stages.baseline.fixedRules, exampleJson: stages.baseline.exampleJson, scenesAndSchemas: stages.baseline.scenesAndSchemas, topicData: stages.baseline.topicData }, sceneCount: catalog.scenes.length, zodValidatedConfigCount: catalog.scenes.length, excluded: catalog.excluded });
  }

  await mkdir(path.join(process.cwd(), 'docs'), { recursive: true });
  console.log(JSON.stringify(sizes, null, 2));
}

void main();
