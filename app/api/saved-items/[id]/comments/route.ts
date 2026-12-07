import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import {
  formatCommentAuthor,
  getSavedItemAccess,
  getViewerProfileState,
  type ProfileSnippet,
} from '@/app/src/lib/savedItemSocialServer';

const COMMENT_SELECT =
  'id, saved_item_id, user_id, body, created_at, profiles!student_saved_item_comments_user_id_fkey(username, full_name, avatar_url, public_profile, public_slug)';

const LINK_RE = /(https?:\/\/|www\.|discord\.gg|t\.me\/)/i;

type RawCommentRow = {
  id: number;
  saved_item_id: number;
  user_id: string;
  body: string;
  created_at: string;
  profiles: ProfileSnippet | ProfileSnippet[] | null;
};

export async function GET(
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

  const service = createServiceClient();
  const access = await getSavedItemAccess(service, itemId, user?.id ?? null);
  if (!access) {
    return NextResponse.json({ error: 'Paylaşım bulunamadı.' }, { status: 404 });
  }

  const viewerState = user ? await getViewerProfileState(service, user.id) : { isBanned: false, isAdmin: false };

  const { data, error } = await service
    .from('student_saved_item_comments')
    .select(COMMENT_SELECT)
    .eq('saved_item_id', itemId)
    .eq('status', 'published')
    .order('created_at', { ascending: true })
    .limit(100);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const comments = ((data as RawCommentRow[] | null) ?? []).map((row) => ({
    id: Number(row.id),
    savedItemId: Number(row.saved_item_id),
    body: row.body,
    createdAt: row.created_at,
    canDelete: Boolean(
      user && (row.user_id === user.id || access.user_id === user.id || viewerState.isAdmin)
    ),
    author: formatCommentAuthor(row.profiles),
  }));

  return NextResponse.json({ comments });
}

export async function POST(
  request: NextRequest,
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
    return NextResponse.json({ error: 'Yorum yazmak için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();
  const viewerState = await getViewerProfileState(service, user.id);
  if (viewerState.isBanned) {
    return NextResponse.json({ error: 'Hesabın kısıtlı olduğu için yorum yazılamıyor.' }, { status: 403 });
  }

  const access = await getSavedItemAccess(service, itemId, user.id);
  if (!access) {
    return NextResponse.json({ error: 'Paylaşım bulunamadı.' }, { status: 404 });
  }

  let rawBody = '';
  try {
    const json = (await request.json()) as { body?: unknown };
    rawBody = typeof json.body === 'string' ? json.body : '';
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek gövdesi.' }, { status: 400 });
  }

  const cleanBody = rawBody.replace(/\s+/g, ' ').trim();
  if (cleanBody.length < 2) {
    return NextResponse.json({ error: 'Yorum en az 2 karakter olmalı.' }, { status: 400 });
  }
  if (cleanBody.length > 400) {
    return NextResponse.json({ error: 'Yorum en fazla 400 karakter olabilir.' }, { status: 400 });
  }
  if (LINK_RE.test(cleanBody)) {
    return NextResponse.json({ error: 'Yorumlarda bağlantı paylaşımına izin verilmiyor.' }, { status: 400 });
  }

  // Basit spam koruması: son 8 saniye içinde aynı kullanıcının başka yorumu varsa beklet
  const recentCutoff = new Date(Date.now() - 8_000).toISOString();
  const { data: recentRows } = await service
    .from('student_saved_item_comments')
    .select('id')
    .eq('user_id', user.id)
    .gte('created_at', recentCutoff)
    .limit(1);

  if (recentRows && recentRows.length > 0) {
    return NextResponse.json({ error: 'Yeni yorum göndermeden önce birkaç saniye bekle.' }, { status: 429 });
  }

  const { data: inserted, error: insError } = await service
    .from('student_saved_item_comments')
    .insert({
      saved_item_id: itemId,
      user_id: user.id,
      body: cleanBody,
      status: 'published',
    })
    .select(COMMENT_SELECT)
    .single();

  if (insError || !inserted) {
    return NextResponse.json({ error: insError?.message ?? 'Yorum kaydedilemedi.' }, { status: 500 });
  }

  const row = inserted as RawCommentRow;
  return NextResponse.json(
    {
      comment: {
        id: Number(row.id),
        savedItemId: Number(row.saved_item_id),
        body: row.body,
        createdAt: row.created_at,
        canDelete: true,
        author: formatCommentAuthor(row.profiles),
      },
    },
    { status: 201 }
  );
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const itemId = Number(id);
  const commentId = Number(request.nextUrl.searchParams.get('commentId'));
  if (!Number.isInteger(itemId) || itemId <= 0 || !Number.isInteger(commentId) || commentId <= 0) {
    return NextResponse.json({ error: 'Geçersiz kimlik.' }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Yetkisiz işlem.' }, { status: 401 });
  }

  const service = createServiceClient();
  const viewerState = await getViewerProfileState(service, user.id);

  const { data: commentRow } = await service
    .from('student_saved_item_comments')
    .select('id, user_id, saved_item_id')
    .eq('id', commentId)
    .eq('saved_item_id', itemId)
    .maybeSingle();

  if (!commentRow) {
    return NextResponse.json({ error: 'Yorum bulunamadı.' }, { status: 404 });
  }

  const { data: itemRow } = await service
    .from('student_saved_items')
    .select('user_id')
    .eq('id', itemId)
    .maybeSingle();

  const cRow = commentRow as { id: number; user_id: string };
  const ownerId = (itemRow as { user_id?: string } | null)?.user_id;

  const allowed = cRow.user_id === user.id || ownerId === user.id || viewerState.isAdmin;
  if (!allowed) {
    return NextResponse.json({ error: 'Bu yorumu silme yetkin yok.' }, { status: 403 });
  }

  const { error: updError } = await service
    .from('student_saved_item_comments')
    .update({ status: 'deleted' })
    .eq('id', commentId);

  if (updError) {
    return NextResponse.json({ error: updError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
