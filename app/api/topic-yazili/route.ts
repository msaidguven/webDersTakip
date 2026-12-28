import { NextRequest, NextResponse } from 'next/server';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { TYPE_ID } from '@/app/src/lib/parseMixedQuestions';

export type TopicYaziliQuestion = {
  id: number;
  text: string;
  svgContent: string | null;
  svgPosition: 'above' | 'below';
  difficulty: number | null;
  modelAnswer: string;
  keyTerms: string[];
  answerSvgContent: string | null;
  version: number;
};

// Konu anlatımı sayfasındaki "Örnek yazılı soruları" penceresi için aktif klasik soruları döndürür.
export async function GET(request: NextRequest) {
  const topicId = Number(request.nextUrl.searchParams.get('topicId'));
  if (!Number.isInteger(topicId) || topicId <= 0) {
    return NextResponse.json({ error: 'Geçersiz konu' }, { status: 400 });
  }

  const supabase = createAnonClient();
  const { data, error } = await supabase
    .from('questions')
    .select(
      'id, question_text, svg_content, svg_position, difficulty, question_classical(model_answer, key_terms, answer_svg_content, prompt_version)',
    )
    .eq('topic_id', topicId)
    .eq('question_type_id', TYPE_ID.classical)
    .eq('is_active', true)
    .order('difficulty', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });

  if (error) {
    return NextResponse.json({ error: 'Yazılı soruları yüklenemedi' }, { status: 500 });
  }

  type Row = {
    id: number;
    question_text: string;
    svg_content: string | null;
    svg_position: string | null;
    difficulty: number | null;
    question_classical: {
      model_answer: string;
      key_terms: string[] | null;
      answer_svg_content: string | null;
      prompt_version: number | null;
    } | null;
  };

  const questions: TopicYaziliQuestion[] = ((data as unknown as Row[] | null) ?? [])
    .filter((r) => Boolean(r.question_classical))
    .map((r) => ({
      id: r.id,
      text: r.question_text,
      svgContent: r.svg_content ?? null,
      svgPosition: (r.svg_position === 'above' ? 'above' : 'below') as 'above' | 'below',
      difficulty: r.difficulty ?? null,
      modelAnswer: r.question_classical!.model_answer,
      keyTerms: r.question_classical!.key_terms ?? [],
      answerSvgContent: r.question_classical!.answer_svg_content ?? null,
      version: r.question_classical!.prompt_version ?? 0,
    }))
    .sort((a, b) => b.version - a.version);

  return NextResponse.json(
    { questions },
    { headers: { 'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=604800' } },
  );
}
