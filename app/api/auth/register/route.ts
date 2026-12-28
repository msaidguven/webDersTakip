import { NextRequest, NextResponse } from 'next/server';
import { parseTeacherSchool, type TeacherSchool } from '@/app/src/lib/teacherSchool';
import { sendTeacherVerificationEmail } from '@/app/src/lib/emailVerification';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { USERNAME_PATTERN, USERNAME_RULES_MESSAGE } from '@/app/src/lib/username';
import { getClientIp, checkAuthRateLimit, recordAuthAttempt, verifyBotChallenge } from '@/app/src/lib/authSecurity';
import { MIN_PASSWORD_LENGTH, translateSupabasePasswordError, validatePassword } from '@/app/src/lib/password';
import { ACQUISITION_COOKIE, parseAcquisition } from '@/app/src/lib/acquisition';
import { inferHighSchoolTypeFromSchoolName, isHighSchoolType } from '@/app/src/lib/highSchoolType';
import { DEFAULT_STUDENT_AVATAR_URL, DEFAULT_TEACHER_AVATAR_URL, isPresetAvatarUrl } from '@/app/src/lib/presetAvatars';

// Öğrenci VE öğretmen kaydı — ayrı bir "Öğretmen Girişi" sayfası kaldırıldı (kullanıcı
// isteği, 2026-09-12), tek form role'e göre dallanıyor. Bot koruması ve rate limit sadece
// sunucuda geçerliyse işe yarar, bu yüzden auth.signUp de artık client'tan değil buradan
// (admin API ile) yapılıyor — önceki öğretmen akışı client-side signUp() kullanıyordu ve
// hiç bot korumasından geçmiyordu, bu birleştirmeyle o boşluk da kapanmış oldu.
const MAX_TEACHER_LESSONS = 10;

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  const rateLimit = await checkAuthRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: `Çok fazla deneme yapıldı. Lütfen ${Math.ceil(rateLimit.retryAfterSeconds / 60)} dakika sonra tekrar deneyin.` },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null) as {
    email?: unknown;
    password?: unknown;
    fullName?: unknown;
    username?: unknown;
    role?: unknown;
    gradeId?: unknown;
    highSchoolType?: unknown;
    avatarUrl?: unknown;
    lessonIds?: unknown;
    school?: unknown;
    honeypot?: unknown;
    formRenderedAt?: unknown;
    mathA?: unknown;
    mathB?: unknown;
    mathAnswer?: unknown;
    acceptedPrivacy?: unknown;
  } | null;

  if (!body || !verifyBotChallenge(body)) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: 'Doğrulama başarısız. Lütfen sayfayı yenileyip tekrar deneyin.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const username = typeof body.username === 'string' ? body.username.trim() : '';
  const role = body.role === 'teacher' ? 'teacher' : 'student';
  const gradeId = typeof body.gradeId === 'number' && Number.isInteger(body.gradeId) ? body.gradeId : null;
  const lessonIds = Array.isArray(body.lessonIds)
    ? (body.lessonIds as unknown[]).filter((v): v is number => typeof v === 'number' && Number.isInteger(v))
    : [];

  if (!email || !fullName) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: 'E-posta ve ad soyad gerekli' }, { status: 400 });
  }
  const passwordError = validatePassword(password);
  if (passwordError) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: passwordError }, { status: 400 });
  }
  // KVKK: Gizlilik Politikası onayı olmadan hesap açılmaz; onay zamanı profile yazılır.
  if (body.acceptedPrivacy !== true) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: 'Devam etmek için Gizlilik Politikası’nı kabul etmelisin' }, { status: 400 });
  }
  const privacyAcceptedAt = new Date().toISOString();
  if (!USERNAME_PATTERN.test(username)) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: USERNAME_RULES_MESSAGE }, { status: 400 });
  }
  if (role === 'student' && !gradeId) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: 'Sınıfını seçmelisin' }, { status: 400 });
  }
  if (role === 'teacher' && (!lessonIds.length || lessonIds.length > MAX_TEACHER_LESSONS)) {
    await recordAuthAttempt(ip, 'register', false);
    return NextResponse.json({ error: `1-${MAX_TEACHER_LESSONS} arası branş (ders) seçmelisin` }, { status: 400 });
  }

  const service = createServiceClient();

  // Öğretmenin okulu isteğe bağlı; verildiyse hesap açılmadan önce doğrulanır (teacherSchool.ts).
  let school: TeacherSchool | null = null;
  if (role === 'teacher') {
    const parsed = await parseTeacherSchool(service, body.school);
    if (parsed && 'error' in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });
    school = parsed;
  }

  // Auth hesabı açılmadan ÖNCE: alınmış kullanıcı adı yüzünden hesap açılıp hemen geri
  // silinmesin. Aradaki yarış (iki kişi aynı anda) aşağıda 23505 ile ayrıca yakalanıyor.
  const { data: takenRow } = await service.from('profiles').select('id').eq('username', username).maybeSingle();
  if (takenRow) {
    return NextResponse.json({ error: 'Bu kullanıcı adı zaten alınmış' }, { status: 409 });
  }

  // email_confirm:true — admin.createUser onay maili GÖNDERMİYOR; bu bayrak olmadan hesap
  // sonsuza kadar "onaylanmamış" kalıyor ve aşağıdaki signInWithPassword "Email not
  // confirmed" ile düşüyordu (e-postayla kayıt olan herkes hiç giriş yapamıyordu, bulgu
  // 2026-09-26). Kullanıcı isteği: şimdilik e-posta onayı yok, kayıt olan direkt girer.
  const { data: created, error: createError } = await service.auth.admin.createUser({ email, password, email_confirm: true });
  if (createError || !created.user) {
    await recordAuthAttempt(ip, 'register', false);
    const raw = createError?.message?.toLowerCase() ?? '';
    const message = raw.includes('already been registered')
      ? 'Bu e-posta adresi zaten kayıtlı'
      : translateSupabasePasswordError(createError, 'Kayıt yapılamadı');
    return NextResponse.json({ error: message }, { status: 400 });
  }

  // Öğretmen kaydı her zaman is_verified:false ile başlar (yönetici onayı gerekir) —
  // "role alanı kendi başına yeterli değil, herkes bunu seçebilir" ilkesi (bkz.
  // app/src/lib/teacherAuth.ts'teki aynı yorum). onboarding_completed:true — bu formu
  // dolduran zaten öğrenci/öğretmen seçimini burada tamamlamış oluyor (bkz. OAuth akışında
  // AYNI sütunun false başlayıp /profil'de tamamlanması, app/auth/callback/route.ts).
  // Kayıt kaynağı (ilk temas çerezi, bkz. lib/acquisition.ts): yoksa ya da bozuksa null kalır.
  const acquisition = { signup_method: 'email', acquisition: parseAcquisition(request.cookies.get(ACQUISITION_COOKIE)?.value) };
  const resolvedHighSchoolType = isHighSchoolType(body?.highSchoolType)
    ? body.highSchoolType
    : role === 'teacher' && school?.school_name
      ? inferHighSchoolTypeFromSchoolName(school.school_name)
      : null;
  const resolvedAvatarUrl =
    typeof body?.avatarUrl === 'string' && isPresetAvatarUrl(body.avatarUrl)
      ? body.avatarUrl
      : role === 'teacher'
        ? DEFAULT_TEACHER_AVATAR_URL
        : DEFAULT_STUDENT_AVATAR_URL;
  const { error: profileError } = await service.from('profiles').insert(
    role === 'teacher'
      ? { id: created.user.id, full_name: fullName, username, role: 'teacher', is_verified: false, avatar_url: resolvedAvatarUrl, ...school, ...(resolvedHighSchoolType ? { high_school_type: resolvedHighSchoolType } : {}), onboarding_completed: true, profile_prompt_pending: true, privacy_accepted_at: privacyAcceptedAt, ...acquisition }
      : { id: created.user.id, full_name: fullName, username, role: 'student', grade_id: gradeId, avatar_url: resolvedAvatarUrl, ...(resolvedHighSchoolType ? { high_school_type: resolvedHighSchoolType } : {}), onboarding_completed: true, profile_prompt_pending: true, privacy_accepted_at: privacyAcceptedAt, ...acquisition }
  );

  if (profileError) {
    await service.auth.admin.deleteUser(created.user.id);
    await recordAuthAttempt(ip, 'register', false);
    if (profileError.code === '23505') {
      return NextResponse.json({ error: 'Bu kullanıcı adı zaten alınmış' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Kayıt yapılamadı' }, { status: 500 });
  }

  if (role === 'teacher') {
    const { error: lessonsError } = await service
      .from('teacher_lessons')
      .insert(lessonIds.map((lessonId) => ({ teacher_id: created.user.id, lesson_id: lessonId })));
    if (lessonsError) {
      await service.auth.admin.deleteUser(created.user.id);
      await recordAuthAttempt(ip, 'register', false);
      return NextResponse.json({ error: 'Kayıt yapılamadı' }, { status: 500 });
    }
  }

  await recordAuthAttempt(ip, 'register', true);

  // Öğretmene e-posta doğrulama bağlantısı (rozet onayının ön şartı). Gönderilemezse kayıt bozulmaz;
  // öğretmen profilinden yeniden isteyebilir.
  if (role === 'teacher') {
    const sent = await sendTeacherVerificationEmail(service, created.user.id, email, fullName);
    if (!sent.ok) console.error('[auth/register] doğrulama e-postası:', sent.error);
  }

  // Eski akışta client-side signUp() kullanıcıyı doğrudan oturum açık bırakıyordu; burada
  // aynı deneyimi korumak için hesap sunucuda oluşturulduktan sonra aynı bilgilerle oturum
  // açılıp access/refresh token'lar response'ta dönüyor. Client bunları kendi Supabase
  // instance'ına setSession() ile yükleyip cookie'leri KENDİSİ yazıyor — bunu server'da
  // (cookie-bound client ile) yapmak session'ı sunucu tarafında set eder ama tarayıcıdaki
  // Supabase client'ının (AuthContext'in dinlediği) belleğindeki oturumu GÜNCELLEMEZ; kullanıcı
  // sayfayı yenileyene kadar hâlâ "giriş yapmamış" görünür (bkz. kullanıcının 2026-09-05
  // bildirdiği bug). Oturum açma başarısız olursa (ağ hatası vb.) session'sız dönülür —
  // kullanıcı normal şekilde /login üzerinden giriş yapar.
  let session: { access_token: string; refresh_token: string } | null = null;
  try {
    const anon = createAnonClient();
    const { data: signInData } = await anon.auth.signInWithPassword({ email, password });
    if (signInData.session) {
      session = { access_token: signInData.session.access_token, refresh_token: signInData.session.refresh_token };
    }
  } catch {
    // yoksay — hesap oluşturuldu, otomatik oturum açma zorunlu değil
  }

  return NextResponse.json({ ok: true, session, role });
}
