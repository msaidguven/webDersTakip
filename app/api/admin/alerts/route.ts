import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

// Admin'in elle yapması gereken işler — iki tüketicisi var:
//   /admin "Senin yapman gerekenler" kutusu (AdminAlerts, 2026-10-12): ?includeTeachers=0 ile çağırır, Auth sorgusu atmaz.
//     svgPending      — AI'nin görsel istediği, çizimi henüz eklenmemiş (yayında olmayan) sorular
//     openReports     — öğrencilerin açık "Hatalı soru" bildirimi olan soru sayısı
//     studentReplies  — öğrencinin geri yazıp admin cevabı beklediği bildirim (destek talebi) sayısı
//     autoHidden      — 3+ "cevap yanlış" bildirimiyle otomatik gizlenmiş sorular
//     failedBatches   — hiç soru üretilemeyen / yayında hata alan konu partileri (kitabı hazır ünitelerde; 1 gün sonra
//                       aynı tur yeniden denenir — count_failed_topic_batches)
//     awaitingReview  — yayından önce inceleme bekleyen (Türkçe) konu partileri
//     recapFiguresPending — şekil tarifi olup SVG'si çizilmemiş hap bilgi örnekleri (çizilene kadar örnek gizli)
//     recapFailed     — 3 denemede hap bilgi kartı üretilemeyen konular (worker artık denemiyor)
//   Admin anasayfası → "Acil uyarılar" (AdminHome, 2026-10-22): kullanıcı "Göster"e tıklayınca yükler.
//     pendingTeachers — onay bekleyen öğretmenler. Sıradaki adaylar: başarısız worker/cron, okunmamış hata
//     bildirimleri, sınava yakın yazılılarda eksik soru havuzu.
export const dynamic = 'force-dynamic';

type PendingRow = { id: string; full_name: string | null; school_name: string | null; email_verified_at: string | null; teacher_lessons: { lessons: { name: string } | null }[] };
type AuthMetaRow = { id: string; email: string | null; created_at: string | null };

export async function GET(request: NextRequest) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;
  const includeTeachers = request.nextUrl.searchParams.get('includeTeachers') !== '0';
  const supabase = createServiceClient();

  const [svg, svgReview, reports, hidden, failed, awaiting, teachers, recapFigures, recapFailed, replies, newFeedback, newTeacherFeedback] = await Promise.all([
    supabase.from('questions').select('id', { count: 'exact', head: true }).not('svg_prompt', 'is', null).is('svg_content', null),
    supabase.from('questions').select('id', { count: 'exact', head: true }).not('svg_prompt', 'is', null).not('svg_content', 'is', null).eq('is_active', false),
    supabase.from('question_reports').select('question_id').eq('status', 'open').limit(1000),
    supabase.from('questions').select('id', { count: 'exact', head: true }).not('auto_hidden_at', 'is', null),
    supabase.rpc('count_failed_topic_batches'),
    supabase.from('ai_topic_question_batches').select('topic_id', { count: 'exact', head: true }).eq('status', 'awaiting_review'),
    includeTeachers
      ? supabase
          .from('profiles')
          .select('id, full_name, school_name, email_verified_at, teacher_lessons(lessons(name))', { count: 'exact' })
          .eq('role', 'teacher')
          .eq('is_verified', false)
          .not('is_banned', 'is', true)
          .limit(50)
      : supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true })
          .eq('role', 'teacher')
          .eq('is_verified', false)
          .not('is_banned', 'is', true),
    supabase
      .from('topic_content_sections')
      .select('id', { count: 'exact', head: true })
      .not('recap_card->example->>figure_prompt', 'is', null)
      .is('recap_card->example->>figure_svg', null),
    supabase.rpc('count_recap_card_failed_topics'),
    supabase.from('question_reports').select('id', { count: 'exact', head: true }).not('awaiting_admin_at', 'is', null),
    supabase.from('site_feedback').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('site_feedback').select('id', { count: 'exact', head: true }).eq('status', 'new').eq('role', 'teacher'),
  ]);
  if (teachers.error) return NextResponse.json({ error: teachers.error.message }, { status: 500 });
  const rows = includeTeachers ? ((teachers.data as unknown as PendingRow[] | null) ?? []) : [];
  const pendingTeachersCount = teachers.count ?? rows.length;

  // E-posta ve kayıt tarihi auth.users'ta — gerçek öğretmen olup olmadığına karar verirken admin'e yardımcı.
  // admin_get_auth_users_meta RPC'si ile tek DB sorgusunda yalnız bu ID'ler çekilir (0 Auth API isteği, 1000 kullanıcı sınırı yok).
  const authById = new Map<string, { email: string | null; created_at: string | null }>();
  if (includeTeachers && rows.length > 0) {
    try {
      const { data: metaRows, error: metaErr } = await supabase.rpc('admin_get_auth_users_meta', {
        p_ids: rows.map((r) => r.id),
      });
      if (!metaErr && Array.isArray(metaRows)) {
        for (const u of metaRows as AuthMetaRow[]) {
          authById.set(u.id, { email: u.email ?? null, created_at: u.created_at ?? null });
        }
      }
    } catch {
      // RPC erişilemezse e-posta/kayıt tarihi olmadan devam et
    }
  }
  const pendingTeachers = rows
    .map((r) => {
      const u = authById.get(r.id);
      return {
        id: r.id,
        name: r.full_name?.trim() || 'Adsız',
        email: u?.email ?? null,
        signedUpAt: u?.created_at ?? null,
        school: r.school_name,
        emailVerified: !!r.email_verified_at,
        lessons: r.teacher_lessons.flatMap((t) => (t.lessons ? [t.lessons.name] : [])),
      };
    })
    .sort((a, b) => (a.signedUpAt ?? '').localeCompare(b.signedUpAt ?? ''));

  return NextResponse.json({
    svgPending: svg.count ?? 0,
    svgReviewPending: svgReview.count ?? 0,
    openReports: new Set(((reports.data as { question_id: number }[] | null) || []).map((r) => r.question_id)).size,
    studentReplies: replies.count ?? 0,
    autoHidden: hidden.count ?? 0,
    failedBatches: (failed.data as number | null) ?? 0,
    awaitingReview: awaiting.count ?? 0,
    recapFiguresPending: recapFigures.count ?? 0,
    recapFailed: (recapFailed.data as number | null) ?? 0,
    newFeedback: newFeedback.count ?? 0,
    newTeacherFeedback: newTeacherFeedback.count ?? 0,
    pendingTeachersCount,
    pendingTeachers,
  });
}
