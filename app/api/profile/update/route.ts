import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { USERNAME_PATTERN, USERNAME_RULES_MESSAGE } from '@/app/src/lib/username';
import { parseTeacherSchool } from '@/app/src/lib/teacherSchool';
import { isHighSchoolType } from '@/app/src/lib/highSchoolType';
import { DEFAULT_STUDENT_AVATAR_URL, DEFAULT_TEACHER_AVATAR_URL, isPresetAvatarUrl } from '@/app/src/lib/presetAvatars';

const EDITABLE_FIELDS = ['full_name', 'username', 'nickname', 'use_nickname', 'avatar_url', 'grade_id', 'city_id', 'district_id', 'school_id', 'school_name', 'high_school_type', 'public_profile'] as const;
// Sıralamadaki takma ad (bkz. leaderboard_full_names_and_nickname.sql): harf, rakam, boşluk, . _ -
const NICKNAME_PATTERN = /^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,22}[\p{L}\p{N}]$/u;
const MAX_TEACHER_LESSONS = 10;

// Kullanıcı adı kuralı app/src/lib/username.ts'te (DB'de profiles_username_format CHECK'i
// ile aynı). Liderlik tablosu ve yorumlar bu alanı gösteriyor (full_name yerine, gizlilik
// için — bkz. add_weekly_leaderboard_rpc.sql).

// /profil sayfası artık tamamen client-side render oluyor (bkz. ProfilClient.tsx) — sayfa
// kabuğu (Sidebar/TopBar) bekletilmeden hemen çizilsin diye kendi profilini okuma da
// buradan, mount sonrası fetch ile yapılıyor. profiles'ta kullanıcı bazlı SELECT RLS
// politikası olmadığından (PATCH'teki gibi) servis rolüyle okuyup uygulama katmanında
// yetkilendiriyoruz — auth.getUser() burada bir API route içinde çalıştığı için artık
// sayfanın ilk HTML'ini bloklamıyor.
export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const service = createServiceClient();
  const { data: profileRow } = await service
    .from('profiles')
    .select('full_name, username, nickname, use_nickname, avatar_url, grade_id, daily_goal, city_id, district_id, school_id, school_name, high_school_type, role, is_verified, email_verified_at, onboarding_completed, profile_prompt_pending')
    .eq('id', user.id)
    .maybeSingle();

  let gradeName: string | null = null;
  let gradeSlug: string | null = null;
  if (profileRow?.grade_id) {
    const { data: gradeRow } = await service
      .from('grades')
      .select('name, slug')
      .eq('id', profileRow.grade_id)
      .maybeSingle();
    const g = gradeRow as { name: string | null; slug: string | null } | null;
    gradeName = g?.name || null;
    gradeSlug = g?.slug || null;
  }

  // Üye profil kartı tercihi (public_profile_card.sql) AYRI okunur: migration çalışmadan önce sütun
  // yoksa ana sorgu bozulmasın — hata olursa tercih "kapalı" sayılır.
  // public_slug: kartın genel kimliği (public_profile_slug.sql) — "Kartımı gör" linki için.
  let publicProfile = false;
  let publicSlug: string | null = null;
  let deletionRequestedAt: string | null = null;
  if (profileRow) {
    const { data: pubRow, error: pubError } = await service.from('profiles').select('public_profile, public_slug, deletion_requested_at').eq('id', user.id).maybeSingle();
    const pub = pubError ? null : (pubRow as { public_profile?: boolean; public_slug?: string; deletion_requested_at?: string | null } | null);
    publicProfile = pub?.public_profile === true;
    publicSlug = pub?.public_slug ?? null;
    deletionRequestedAt = pub?.deletion_requested_at ?? null;
  }

  return NextResponse.json({ profile: profileRow ? { ...profileRow, public_profile: publicProfile, public_slug: publicSlug, deletion_requested_at: deletionRequestedAt } : null, gradeName, gradeSlug });
}

// Kullanıcının kendi profilini güncellemesi için: oturumu doğrular, sadece kendi
// satırını (id = session user id) günceller. profiles tablosunda kullanıcı bazlı
// UPDATE RLS politikası olmadığından yetki kontrolünü burada, uygulama katmanında yapıyoruz.
export async function PATCH(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const body = await request.json().catch(() => null) as { patch?: unknown } | null;
  const rawPatch = body?.patch && typeof body.patch === 'object' ? (body.patch as Record<string, unknown>) : null;
  if (!rawPatch) {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const patch: Record<string, unknown> = {};
  for (const key of EDITABLE_FIELDS) {
    if (key in rawPatch) patch[key] = rawPatch[key];
  }
  // Yeni üye "profilini güncelle" uyarısı: sadece kapatılabilir (false), kullanıcı geri açamaz.
  if (rawPatch.profile_prompt_pending === false) patch.profile_prompt_pending = false;
  if (!Object.keys(patch).length) {
    return NextResponse.json({ error: 'Güncellenecek alan yok' }, { status: 400 });
  }

  if ('full_name' in patch) {
    const raw = typeof patch.full_name === 'string' ? patch.full_name.replace(/\s+/g, ' ').trim() : null;
    if (!raw || raw.length > 100) {
      return NextResponse.json({ error: 'Ad soyad 1-100 karakter arasında olmalıdır' }, { status: 400 });
    }
    patch.full_name = raw;
  }

  if ('school_name' in patch) {
    const raw = typeof patch.school_name === 'string' ? patch.school_name.trim() : patch.school_name;
    if (raw === null || raw === '') {
      patch.school_name = null;
    } else if (typeof raw !== 'string' || raw.length > 150) {
      return NextResponse.json({ error: 'Okul adı en fazla 150 karakter olabilir' }, { status: 400 });
    } else {
      patch.school_name = raw;
    }
  }

  if ('avatar_url' in patch) {
    const raw = patch.avatar_url;
    const isValid =
      raw === null ||
      (typeof raw === 'string' && raw.length <= 500 && (isPresetAvatarUrl(raw) || /^https:\/\/.+/i.test(raw)));
    if (!isValid) {
      return NextResponse.json({ error: 'Geçersiz profil fotoğrafı adresi' }, { status: 400 });
    }
  }

  for (const idField of ['grade_id', 'city_id', 'district_id', 'school_id'] as const) {
    if (idField in patch) {
      const raw = patch[idField];
      if (raw !== null && (typeof raw !== 'number' || !Number.isInteger(raw) || raw <= 0)) {
        return NextResponse.json({ error: 'Geçersiz seçim değeri' }, { status: 400 });
      }
    }
  }

  if ('username' in patch) {
    const raw = patch.username;
    if (raw === null) {
      // kullanıcı adını kaldırmasına izin veriliyor (leaderboard/yorumlarda 'Öğrenci' gösterilir)
    } else if (typeof raw !== 'string' || !USERNAME_PATTERN.test(raw)) {
      return NextResponse.json({ error: USERNAME_RULES_MESSAGE }, { status: 400 });
    }
  }

  if ('nickname' in patch) {
    const raw = typeof patch.nickname === 'string' ? patch.nickname.replace(/\s+/g, ' ').trim() : patch.nickname;
    if (raw === null || raw === '') {
      patch.nickname = null;
    } else if (typeof raw !== 'string' || !NICKNAME_PATTERN.test(raw)) {
      return NextResponse.json({ error: 'Takma ad 2-24 karakter olmalı; harf, rakam, boşluk ve . _ - içerebilir' }, { status: 400 });
    } else {
      patch.nickname = raw;
    }
  }
  if ('use_nickname' in patch && typeof patch.use_nickname !== 'boolean') {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }
  if ('public_profile' in patch && typeof patch.public_profile !== 'boolean') {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }
  if ('high_school_type' in patch) {
    const raw = patch.high_school_type;
    if (raw === null || raw === '') {
      patch.high_school_type = null;
    } else if (!isHighSchoolType(raw)) {
      return NextResponse.json({ error: 'Geçersiz lise türü' }, { status: 400 });
    }
  }

  // Profilde herhangi bir şeyi kaydeden kullanıcı uyarının amacını yerine getirmiş olur.
  patch.profile_prompt_pending = false;

  const service = createServiceClient();
  const { error } = await service.from('profiles').update(patch).eq('id', user.id);
  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'Bu kullanıcı adı zaten alınmış' }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// Öğretmenin profilinden branşlarını (teacher_lessons) değiştirmesi — 2026-10-25'e kadar branş yalnız
// kayıtta seçilebiliyordu. Liste olduğu gibi değiştirilir: önce yeniler eklenir, sonra listede olmayanlar
// silinir; arada hata olsa bile öğretmen hiçbir zaman branşsız kalmaz. Onay (is_verified) etkilenmez.
// Admin de kendi derslerini seçebilir (öğretmen anasayfası/paneli onun için de bu listeyle gelir).
export async function PUT(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const service = createServiceClient();
  const { data: roleRow } = await service.from('profiles').select('role').eq('id', user.id).maybeSingle();
  const role = (roleRow as { role: string | null } | null)?.role;
  if (role !== 'teacher' && role !== 'admin') {
    return NextResponse.json({ error: 'Yalnız öğretmen hesapları ders seçebilir' }, { status: 403 });
  }

  const body = await request.json().catch(() => null) as { lessonIds?: unknown; lessonGrades?: unknown } | null;
  const lessonIds = Array.isArray(body?.lessonIds)
    ? [...new Set((body!.lessonIds as unknown[]).filter((v): v is number => typeof v === 'number' && Number.isInteger(v)))]
    : [];
  if (!lessonIds.length || lessonIds.length > MAX_TEACHER_LESSONS) {
    return NextResponse.json({ error: `1-${MAX_TEACHER_LESSONS} arası branş (ders) seçmelisin` }, { status: 400 });
  }

  const { data: validRows } = await service.from('lessons').select('id').in('id', lessonIds).eq('is_active', true);
  if ((validRows?.length ?? 0) !== lessonIds.length) {
    return NextResponse.json({ error: 'Geçersiz ders seçimi' }, { status: 400 });
  }

  // İsteğe bağlı sınıf seçimleri: lessonGrades = { [lessonId]: number[] }.
  // Boş veya gönderilmeyen ders için grade_ids = null ("Tüm sınıflar").
  const rawLessonGrades =
    body?.lessonGrades && typeof body.lessonGrades === 'object' && !Array.isArray(body.lessonGrades)
      ? (body.lessonGrades as Record<string, unknown>)
      : null;

  const { data: activeGradeRows } = await service.from('grades').select('id').eq('is_active', true);
  const validGradeIds = new Set(((activeGradeRows as { id: number }[] | null) ?? []).map((g) => Number(g.id)));

  const rowsToUpsert = lessonIds.map((lessonId) => {
    const raw = rawLessonGrades?.[String(lessonId)];
    const cleaned = Array.isArray(raw)
      ? [...new Set(raw.filter((v): v is number => typeof v === 'number' && Number.isInteger(v) && validGradeIds.has(v)))].sort((a, b) => a - b)
      : [];
    return {
      teacher_id: user.id,
      lesson_id: lessonId,
      grade_ids: cleaned.length > 0 ? cleaned : null,
    };
  });

  const { error: insertError } = await service
    .from('teacher_lessons')
    .upsert(rowsToUpsert, { onConflict: 'teacher_id,lesson_id' });
  if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 });

  const { error: deleteError } = await service
    .from('teacher_lessons')
    .delete()
    .eq('teacher_id', user.id)
    .not('lesson_id', 'in', `(${lessonIds.join(',')})`);
  if (deleteError) return NextResponse.json({ error: deleteError.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}

// OAuth (Google vb.) ile İLK kez giriş yapan kullanıcının profili role/sınıf/branş
// bilinmeden oluşturulur (bkz. app/auth/callback/route.ts, onboarding_completed:false) —
// bu kullanıcı /profil'e yönlendirilip burada öğrenci/öğretmen seçip sınıf/branşını
// tamamlar. `role` normal PATCH'teki EDITABLE_FIELDS'a BİLEREK dahil değil (herkesin
// kendi rolünü — ör. 'admin' — serbestçe değiştirebilmesini önlemek için) — bu ayrı,
// tek-seferlik tamamlama eylemi SADECE onboarding_completed:false olan bir profili
// student/teacher'a çevirebilir, başka bir role asla izin vermez.
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const body = await request.json().catch(() => null) as { role?: unknown; gradeId?: unknown; avatarUrl?: unknown; lessonIds?: unknown; school?: unknown } | null;
  const role = body?.role === 'teacher' ? 'teacher' : body?.role === 'student' ? 'student' : null;
  if (!role) {
    return NextResponse.json({ error: 'Öğrenci veya öğretmen seçmelisin' }, { status: 400 });
  }

  const service = createServiceClient();

  const { data: currentProfile } = await service
    .from('profiles')
    .select('onboarding_completed, avatar_url')
    .eq('id', user.id)
    .maybeSingle();
  const currentRow = currentProfile as { onboarding_completed?: boolean; avatar_url?: string | null } | null;
  if (currentRow?.onboarding_completed !== false) {
    return NextResponse.json({ error: 'Hesap kurulumu zaten tamamlanmış' }, { status: 409 });
  }

  if (role === 'student') {
    const gradeId = typeof body?.gradeId === 'number' && Number.isInteger(body.gradeId) ? body.gradeId : null;
    if (!gradeId) {
      return NextResponse.json({ error: 'Sınıfını seçmelisin' }, { status: 400 });
    }
    const chosenAvatar =
      typeof body?.avatarUrl === 'string' && isPresetAvatarUrl(body.avatarUrl)
        ? body.avatarUrl
        : !currentRow?.avatar_url
          ? DEFAULT_STUDENT_AVATAR_URL
          : undefined;
    const { error } = await service
      .from('profiles')
      .update({
        role: 'student',
        grade_id: gradeId,
        onboarding_completed: true,
        ...(chosenAvatar ? { avatar_url: chosenAvatar } : {}),
      })
      .eq('id', user.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const lessonIds = Array.isArray(body?.lessonIds)
      ? (body!.lessonIds as unknown[]).filter((v): v is number => typeof v === 'number' && Number.isInteger(v))
      : [];
    if (!lessonIds.length || lessonIds.length > MAX_TEACHER_LESSONS) {
      return NextResponse.json({ error: `1-${MAX_TEACHER_LESSONS} arası branş (ders) seçmelisin` }, { status: 400 });
    }
    const school = await parseTeacherSchool(service, body?.school);
    if (school && 'error' in school) return NextResponse.json({ error: school.error }, { status: 400 });
    // Google ile girişte adres Google tarafından doğrulanmış sayılır (e-posta doğrulaması, emailVerification.ts).
    const googleVerified = user.app_metadata?.provider === 'google' ? { email_verified_at: new Date().toISOString() } : {};
    // Öğretmen her zaman is_verified:false ile başlar — yönetici onayı gerekir (bkz.
    // app/src/lib/teacherAuth.ts, app/api/auth/register/route.ts'teki AYNI ilke).
    const chosenAvatar =
      typeof body?.avatarUrl === 'string' && isPresetAvatarUrl(body.avatarUrl)
        ? body.avatarUrl
        : !currentRow?.avatar_url
          ? DEFAULT_TEACHER_AVATAR_URL
          : undefined;
    const { error: profileError } = await service
      .from('profiles')
      .update({
        role: 'teacher',
        is_verified: false,
        onboarding_completed: true,
        ...(chosenAvatar ? { avatar_url: chosenAvatar } : {}),
        ...school,
        ...googleVerified,
      })
      .eq('id', user.id);
    if (profileError) return NextResponse.json({ error: profileError.message }, { status: 500 });

    const { error: lessonsError } = await service
      .from('teacher_lessons')
      .insert(lessonIds.map((lessonId) => ({ teacher_id: user.id, lesson_id: lessonId })));
    if (lessonsError) return NextResponse.json({ error: lessonsError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, role });
}
