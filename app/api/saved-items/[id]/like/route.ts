import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { getSavedItemAccess, getViewerProfileState } from '@/app/src/lib/savedItemSocialServer';

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const itemId = Number(id);
  if (!Number.isInteger(itemId) || itemId <= 0) {
    return NextResponse.json({ error: 'Geçersiz paylaşım kimliği.' }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Beğenmek için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();
  const viewerState = await getViewerProfileState(service, user.id);
  if (viewerState.isBanned) {
    return NextResponse.json({ error: 'Hesabın kısıtlı olduğu için işlem yapılamıyor.' }, { status: 403 });
  }

  const access = await getSavedItemAccess(service, itemId, user.id);
  if (!access) {
    return NextResponse.json({ error: 'Paylaşım bulunamadı.' }, { status: 404 });
  }

  const { data: existing } = await service
    .from('student_saved_item_likes')
    .select('id')
    .eq('saved_item_id', itemId)
    .eq('user_id', user.id)
    .maybeSingle();

  let liked = false;
  if (existing?.id) {
    const { error: delError } = await service
      .from('student_saved_item_likes')
      .delete()
      .eq('id', existing.id);
    if (delError) {
      return NextResponse.json({ error: delError.message }, { status: 500 });
    }
    liked = false;
  } else {
    const { error: insError } = await service
      .from('student_saved_item_likes')
      .insert({ saved_item_id: itemId, user_id: user.id });
    if (insError) {
      return NextResponse.json({ error: insError.message }, { status: 500 });
    }
    liked = true;
  }

  const { count } = await service
    .from('student_saved_item_likes')
    .select('id', { count: 'exact', head: true })
    .eq('saved_item_id', itemId);

  return NextResponse.json({
    liked,
    likeCount: count ?? 0,
  });
}
