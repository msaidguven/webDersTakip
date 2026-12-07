export interface SavedItemSocialSummary {
  savedItemId: number;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
}

export interface SavedItemCommentAuthor {
  displayName: string;
  avatarUrl: string | null;
  initials: string;
  profileHref: string | null;
}

export interface SavedItemComment {
  id: number;
  savedItemId: number;
  body: string;
  createdAt: string;
  canDelete: boolean;
  author: SavedItemCommentAuthor;
}

export async function fetchSavedItemsSocialSummary(
  itemIds: number[]
): Promise<Record<number, SavedItemSocialSummary>> {
  const uniqueIds = Array.from(new Set(itemIds.filter((id) => Number.isInteger(id) && id > 0))).slice(0, 100);
  if (uniqueIds.length === 0) return {};

  const res = await fetch(`/api/saved-items/social-summary?ids=${uniqueIds.join(',')}`, {
    cache: 'no-store',
  });
  if (!res.ok) return {};
  const data = (await res.json()) as { summaries?: SavedItemSocialSummary[] };
  const map: Record<number, SavedItemSocialSummary> = {};
  for (const row of data.summaries ?? []) {
    map[row.savedItemId] = row;
  }
  return map;
}

export async function toggleSavedItemLike(
  itemId: number
): Promise<{ liked: boolean; likeCount: number } | { error: string; status: number }> {
  const res = await fetch(`/api/saved-items/${itemId}/like`, {
    method: 'POST',
  });
  const data = (await res.json().catch(() => ({}))) as { liked?: boolean; likeCount?: number; error?: string };
  if (!res.ok) {
    return { error: data.error ?? 'Beğeni güncellenemedi.', status: res.status };
  }
  return {
    liked: Boolean(data.liked),
    likeCount: Number(data.likeCount ?? 0),
  };
}

export async function fetchSavedItemComments(
  itemId: number
): Promise<{ comments: SavedItemComment[] } | { error: string }> {
  const res = await fetch(`/api/saved-items/${itemId}/comments`, {
    cache: 'no-store',
  });
  const data = (await res.json().catch(() => ({}))) as { comments?: SavedItemComment[]; error?: string };
  if (!res.ok) {
    return { error: data.error ?? 'Yorumlar yüklenemedi.' };
  }
  return { comments: data.comments ?? [] };
}

export async function postSavedItemComment(
  itemId: number,
  body: string
): Promise<{ comment: SavedItemComment } | { error: string; status: number }> {
  const res = await fetch(`/api/saved-items/${itemId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ body }),
  });
  const data = (await res.json().catch(() => ({}))) as { comment?: SavedItemComment; error?: string };
  if (!res.ok || !data.comment) {
    return { error: data.error ?? 'Yorum gönderilemedi.', status: res.status };
  }
  return { comment: data.comment };
}

export async function deleteSavedItemComment(
  itemId: number,
  commentId: number
): Promise<{ ok: true } | { error: string }> {
  const res = await fetch(`/api/saved-items/${itemId}/comments?commentId=${commentId}`, {
    method: 'DELETE',
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok) {
    return { error: data.error ?? 'Yorum silinemedi.' };
  }
  return { ok: true };
}
