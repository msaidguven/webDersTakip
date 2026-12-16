import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import {
  analyzeTopicNarrativeWithAI,
  NarrativeAnalyzeInput,
} from '@/app/studio/engine/narrativeAnalyzer';
import { listNarrativeStyles } from '@/app/studio/types/narrativeLibrary';

export async function GET() {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  return NextResponse.json({
    styles: listNarrativeStyles(),
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as Partial<NarrativeAnalyzeInput>;
    if (!body.topic || !body.sourceText || body.sourceText.trim().length < 20) {
      return NextResponse.json(
        { error: 'Konu adı ve en az 20 karakterlik kaynak ders metni zorunludur.' },
        { status: 400 }
      );
    }

    const input: NarrativeAnalyzeInput = {
      grade: Number(body.grade) || 6,
      subject: body.subject?.trim() || 'Sosyal Bilgiler',
      unit: body.unit?.trim() || 'Genel',
      topic: body.topic.trim(),
      subtopicFocus: body.subtopicFocus?.trim() || undefined,
      outcomes: Array.isArray(body.outcomes) ? body.outcomes.filter(Boolean) : [],
      sourceText: body.sourceText.trim(),
      preferredPrimaryNarrative: body.preferredPrimaryNarrative,
    };

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_API_KEY ||
      process.env.GEMINI_API_KEY_1;

    const plan = await analyzeTopicNarrativeWithAI(input, geminiKey);

    return NextResponse.json({
      plan,
      styles: listNarrativeStyles(),
      engine: plan.generatedBy || 'deterministic-analyzer',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Anlatım planı üretilemedi.' },
      { status: 500 }
    );
  }
}
