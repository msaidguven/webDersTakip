// POST /api/public/search-log
// Tamamlanan aramaları ve tıklanan sonuçları public_search_terms tablosuna kaydeder.
// Her harf vuruşunda çağrılmaz; yalnızca sonuç seçildiğinde veya kullanıcı yazmayı
// bıraktıktan sonra ateşle-ve-unut (fire-and-forget) olarak çağrılır.
import { NextResponse } from 'next/server';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { normalizeSearchText } from '@/app/src/lib/searchNormalize';

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as {
      term?: unknown;
      matchedCount?: unknown;
      targetHref?: unknown;
    } | null;

    const rawTerm = typeof body?.term === 'string' ? body.term.trim() : '';
    const norm = normalizeSearchText(rawTerm);
    if (norm.length < 2 || norm.length > 80) {
      return NextResponse.json({ ok: true });
    }

    const matchedCount = typeof body?.matchedCount === 'number' && Number.isFinite(body.matchedCount)
      ? Math.max(0, Math.floor(body.matchedCount))
      : 0;

    const targetHref = typeof body?.targetHref === 'string' && body.targetHref.startsWith('/')
      ? body.targetHref.slice(0, 240)
      : null;

    const supabase = createAnonClient();
    await supabase.rpc('record_public_search', {
      p_normalized_term: norm,
      p_display_term: rawTerm.slice(0, 80),
      p_matched_count: matchedCount,
      p_target_href: targetHref,
    });

    return NextResponse.json({ ok: true });
  } catch {
    // Analitik kaydı kullanıcı deneyimini bozmamalı
    return NextResponse.json({ ok: true });
  }
}
