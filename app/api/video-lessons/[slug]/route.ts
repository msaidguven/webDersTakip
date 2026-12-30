import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { ALLOWED_VIDEO_VOICE_IDS, DEFAULT_VIDEO_VOICE, type VideoLessonStatus } from '@/app/src/video-core/types';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return NextResponse.json({ error: 'Geçersiz video kimliği.' }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('video_lessons')
    .select('slug, topic_route, title, status, voice, published_at, updated_at')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: 'Video bilgisi alınamadı.' }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ status: 'draft', voice: DEFAULT_VIDEO_VOICE, exists: false });
  }
  return NextResponse.json({ ...data, exists: true });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const { slug } = await context.params;
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return NextResponse.json({ error: 'Geçersiz video kimliği.' }, { status: 400 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    status?: unknown;
    voice?: unknown;
    topicRoute?: unknown;
    title?: unknown;
  };

  const status: VideoLessonStatus = body.status === 'published' ? 'published' : 'draft';
  const voice =
    typeof body.voice === 'string' && ALLOWED_VIDEO_VOICE_IDS.has(body.voice)
      ? body.voice
      : DEFAULT_VIDEO_VOICE;
  const topicRoute = typeof body.topicRoute === 'string' ? body.topicRoute.trim().slice(0, 300) : '';
  const title = typeof body.title === 'string' ? body.title.trim().slice(0, 200) : slug;

  if (!topicRoute || !topicRoute.startsWith('/')) {
    return NextResponse.json({ error: 'Geçerli topicRoute gerekli.' }, { status: 400 });
  }

  const now = new Date().toISOString();
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('video_lessons')
    .upsert(
      {
        slug,
        topic_route: topicRoute,
        title,
        status,
        voice,
        published_at: status === 'published' ? now : null,
        updated_at: now,
      },
      { onConflict: 'slug' },
    )
    .select('slug, topic_route, title, status, voice, published_at, updated_at')
    .single();

  if (error) {
    return NextResponse.json({ error: 'Video durumu kaydedilemedi.' }, { status: 500 });
  }

  return NextResponse.json(data);
}
