import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { cleanLessonText } from '@/app/studio/engine/cleanLessonText';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

function parseGradeNumber(gradeName?: string | null, gradeSlug?: string | null): number {
  const source = `${gradeName || ''} ${gradeSlug || ''}`;
  const match = source.match(/(\d{1,2})/);
  return match ? Number(match[1]) : 6;
}

function stripHtml(html: string): string {
  return cleanLessonText(html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  );
}

export async function GET(request: NextRequest) {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  try {
    const supabase = createServiceClient();
    const topicIdParam = request.nextUrl.searchParams.get('topicId');
    const topicUrlParam = request.nextUrl.searchParams.get('url');
    const gradeIdParam = request.nextUrl.searchParams.get('gradeId');
    const lessonIdParam = request.nextUrl.searchParams.get('lessonId');
    const unitIdParam = request.nextUrl.searchParams.get('unitId');

    // 1) Tek bir konu seçilmişse tüm kazanım ve kaynak özetini döndür
    if (topicIdParam || topicUrlParam) {
      const topicSelect =
        'id, title, slug, learning_outcome, unit_id, units(id, title, slug, grades(id, name, slug), lessons(id, name, slug))';
      type TopicRow = {
        id: number;
        title: string;
        slug: string;
        learning_outcome?: string | null;
        units?: {
          id?: number;
          title?: string;
          slug?: string;
          grades?: { id?: number; name?: string; slug?: string } | null;
          lessons?: { id?: number; name?: string; slug?: string } | null;
        } | null;
      };

      let topicRow: TopicRow | null = null;
      if (topicIdParam) {
        const topicId = Number(topicIdParam);
        if (!Number.isFinite(topicId) || topicId <= 0) {
          return NextResponse.json({ error: 'Geçersiz topicId.' }, { status: 400 });
        }
        const { data, error } = await supabase.from('topics').select(topicSelect).eq('id', topicId).maybeSingle();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        topicRow = data as TopicRow | null;
      } else if (topicUrlParam) {
        let parsedUrl: URL;
        try {
          parsedUrl = new URL(topicUrlParam);
        } catch {
          return NextResponse.json({ error: 'Geçerli bir Ders Takip konu URL’si girin.' }, { status: 400 });
        }
        if (!['www.derstakip.net', 'derstakip.net'].includes(parsedUrl.hostname)) {
          return NextResponse.json({ error: 'Yalnızca derstakip.net konu URL’leri desteklenir.' }, { status: 400 });
        }
        const slugs = parsedUrl.pathname.split('/').filter(Boolean);
        if (slugs.length !== 4) {
          return NextResponse.json({ error: 'URL sınıf/ders/ünite/konu biçiminde olmalı.' }, { status: 400 });
        }
        const [gradeSlug, lessonSlug, unitSlug, topicSlug] = slugs;
        const { data, error } = await supabase.from('topics').select(topicSelect).eq('slug', topicSlug);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        topicRow = ((data || []) as TopicRow[]).find((candidate) =>
          candidate.units?.slug === unitSlug &&
          candidate.units.grades?.slug === gradeSlug &&
          candidate.units.lessons?.slug === lessonSlug
        ) || null;
      }

      if (!topicRow) return NextResponse.json({ error: 'URL’deki konu müfredatta bulunamadı.' }, { status: 404 });
      const topicId = Number(topicRow.id);

      const [{ data: outcomeRows, error: outcomeErr }, { data: contentRow, error: contentErr }] =
        await Promise.all([
          supabase
            .from('topic_learning_outcomes')
            .select('id, code, title, outcomes(id, code, description, order_index)')
            .eq('topic_id', topicId)
            .order('id', { ascending: true }),
          supabase
            .from('topic_contents')
            .select('id, title, summary_markdown, topic_content_sections(id, heading, body_markdown, order_no, image_url, image_alt)')
            .eq('topic_id', topicId)
            .eq('is_published', true)
            .order('version_no', { ascending: false })
            .limit(1)
            .maybeSingle(),
        ]);
      if (outcomeErr) return NextResponse.json({ error: outcomeErr.message }, { status: 500 });
      if (contentErr) return NextResponse.json({ error: contentErr.message }, { status: 500 });

      const unitObj = topicRow.units as unknown as {
        id?: number;
        title?: string;
        slug?: string;
        grades?: { id?: number; name?: string; slug?: string } | null;
        lessons?: { id?: number; name?: string; slug?: string } | null;
      } | null;

      const outcomeLines: string[] = [];
      for (const grp of (outcomeRows || []) as Array<{
        code?: string | null;
        title?: string | null;
        outcomes?: Array<{ code?: string | null; description?: string | null }> | null;
      }>) {
        if (grp.code || grp.title) {
          outcomeLines.push([grp.code, grp.title].filter(Boolean).join(': '));
        }
        if (Array.isArray(grp.outcomes)) {
          for (const item of grp.outcomes) {
            const text = [item.code, item.description].filter(Boolean).join(': ');
            if (text) outcomeLines.push(text);
          }
        }
      }
      if (outcomeLines.length === 0 && topicRow.learning_outcome) {
        outcomeLines.push(String(topicRow.learning_outcome));
      }

      const sections = ((contentRow?.topic_content_sections || []) as Array<{
        id: number;
        heading: string;
        body_markdown: string | null;
        order_no: number;
        image_url?: string | null;
        image_alt?: string | null;
      }>)
        .filter((section) => section.body_markdown?.trim())
        .sort((a, b) => a.order_no - b.order_no)
        .map((section) => ({
          id: section.id,
          heading: cleanLessonText(section.heading || ''),
          body: cleanLessonText(section.body_markdown?.trim() || ''),
          imageUrl: section.image_url || undefined,
          imageAlt: section.image_alt || undefined,
        }));
      const summary = contentRow?.summary_markdown
        ? cleanLessonText(String(contentRow.summary_markdown).trim())
        : '';
      const sourceText = sections.length > 0
        ? sections.map((section) => `${section.heading}\n${section.body}`).join('\n\n')
        : stripHtml(summary);
      if (topicUrlParam && sourceText.length < 20) {
        return NextResponse.json({ error: 'Bu konu için yayımlanmış anlatım metni bulunamadı.' }, { status: 422 });
      }
      const gradeSlug = unitObj?.grades?.slug;
      const lessonSlug = unitObj?.lessons?.slug;
      const unitSlug = unitObj?.slug || '';
      const sourceUrl = gradeSlug && lessonSlug && unitSlug
        ? `https://www.derstakip.net/${gradeSlug}/${lessonSlug}/${unitSlug}/${topicRow.slug}`
        : undefined;

      return NextResponse.json({
        topic: {
          id: topicRow.id,
          title: topicRow.title,
          slug: topicRow.slug,
          grade: parseGradeNumber(unitObj?.grades?.name, unitObj?.grades?.slug),
          subject: unitObj?.lessons?.name || 'Sosyal Bilgiler',
          unit: unitObj?.title || '',
          outcomes: outcomeLines,
          sourceText,
          summary,
          sections,
          sourceUrl,
        },
      });
    }

    // 2) Kademeli seçim listeleri (grades, lessons, units, topics)
    const [{ data: grades }, { data: lessons }] = await Promise.all([
      supabase.from('grades').select('id, name, slug').order('id', { ascending: true }),
      supabase.from('lessons').select('id, name, slug').order('name', { ascending: true }),
    ]);

    let units: Array<{ id: number; title: string; slug: string }> = [];
    if (gradeIdParam && lessonIdParam) {
      const { data: unitRows } = await supabase
        .from('units')
        .select('id, title, slug')
        .eq('grade_id', Number(gradeIdParam))
        .eq('lesson_id', Number(lessonIdParam))
        .order('order_no', { ascending: true });
      units = (unitRows || []) as Array<{ id: number; title: string; slug: string }>;
    }

    let topics: Array<{ id: number; title: string; slug: string }> = [];
    if (unitIdParam) {
      const { data: topicRows } = await supabase
        .from('topics')
        .select('id, title, slug')
        .eq('unit_id', Number(unitIdParam))
        .eq('is_archived', false)
        .order('order_no', { ascending: true });
      topics = (topicRows || []) as Array<{ id: number; title: string; slug: string }>;
    }

    return NextResponse.json({
      grades: grades || [],
      lessons: lessons || [],
      units,
      topics,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Müfredat verileri okunamadı.' },
      { status: 500 }
    );
  }
}
