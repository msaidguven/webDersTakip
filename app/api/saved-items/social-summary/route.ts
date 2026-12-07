import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export async function GET(request: NextRequest) {
  const idsParam = request.nextUrl.searchParams.get('ids') ?? '';
  const itemIds = Array.from(
    new Set(
      idsParam
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0)
    )
  ).slice(0, 100);

  if (itemIds.length === 0) {
    return NextResponse.json({ summaries: [] });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const service = createServiceClient();
  const { data, error } = await service.rpc('get_saved_item_social_summary', {
    p_item_ids: itemIds,
    p_viewer_id: user?.id ?? null,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const summaries = ((data as Array<{
    saved_item_id: number | string;
    like_count: number;
    comment_count: number;
    liked_by_me: boolean;
  }> | null) ?? []).map((row) => ({
    savedItemId: Number(row.saved_item_id),
    likeCount: Number(row.like_count ?? 0),
    commentCount: Number(row.comment_count ?? 0),
    likedByMe: Boolean(row.liked_by_me),
  }));

  return NextResponse.json({ summaries });
}
