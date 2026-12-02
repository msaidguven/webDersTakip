import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { safeRedirectPath } from '@/app/src/lib/safeRedirect';
import { getPublicOrigin } from '@/app/src/lib/site';
import { ACQUISITION_COOKIE, parseAcquisition } from '@/app/src/lib/acquisition';
import type { User } from '@supabase/supabase-js';

// Kayıt kaynağı yalnızca birkaç dakika önce açılmış hesaba yazılır: profil auth.users tetikleyicisiyle
// zaten oluşuyor, eski bir hesaba bugünkü ziyaret çerezi yazılırsa yanlış kaynak kaydı olur.
const NEW_ACCOUNT_WINDOW_MS = 10 * 60 * 1000;

async function recordNewUserAcquisition(user: User, cookieValue: string | undefined) {
  if (Date.now() - Date.parse(user.created_at) > NEW_ACCOUNT_WINDOW_MS) return;
  const provider = user.app_metadata?.provider;
  const signupMethod = provider === 'google' || provider === 'email' ? provider : null;
  const acquisition = parseAcquisition(cookieValue);
  if (!signupMethod && !acquisition) return;
  const service = createServiceClient();
  // Tek seferlik: alanlar zaten doluysa (ör. yeniden giriş) dokunulmaz.
  const { error } = await service
    .from('profiles')
    .update({ signup_method: signupMethod, acquisition })
    .eq('id', user.id)
    .is('acquisition', null)
    .is('signup_method', null);
  if (error) console.error('OAuth kayıt kaynağı yazılamadı:', error, { userId: user.id });
}

// Google (ve ileride eklenebilecek başka OAuth sağlayıcıların) giriş akışının
// döndüğü yer: Supabase bize bir "code" verir, bunu oturuma çeviriyoruz. İlk kez
// giriş yapan bir Google kullanıcısının profiles tablosunda satırı olmaz (o satır
// e-posta/şifre kayıt formunda elle oluşturuluyordu) — burada yoksa Google'ın
// verdiği ad/avatar ile bir tane oluşturuyoruz ki geri kalan uygulama (rol
// kontrolü, avatar gösterimi, RAG/yorum akışları vb.) sorunsuz çalışsın.
//
// Google sadece ad/avatar verir — öğrenci mi öğretmen mi, sınıfı/branşı ne, hiç
// bilinmez. Bu yüzden yeni oluşturulan profil onboarding_completed:false ile
// başlıyor (kullanıcı isteği, 2026-09-12: "gmail ile otomatik giriş yapıldıysa önce
// profile gitsin, orada sınıf ya da ders seçsin öğrenci veya öğretmen") — normal
// varış adresine gitmeden ÖNCE /profil'e yönlendirilip bu seçimi tamamlaması
// isteniyor, tamamladıktan sonra asıl hedefe (next) devam ediyor. DEFAULT true ile
// eklenen migration sayesinde bu SADECE bundan sonra oluşturulan yeni OAuth
// profillerini etkiliyor — mevcut kullanıcılar hiç etkilenmiyor.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const origin = getPublicOrigin(request);
  const code = searchParams.get('code');
  const rawRedirect = searchParams.get('redirectTo') || '/';
  // Açık yönlendirme (open redirect) riskine karşı sadece aynı site içi, göreli yollar —
  // eski kontrol "/\evil.com" biçimini kaçırıyordu (bkz. safeRedirect.ts).
  const redirectTo = safeRedirectPath(rawRedirect, '/');

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id, onboarding_completed')
        .eq('id', data.user.id)
        .maybeSingle();

      await recordNewUserAcquisition(data.user, request.cookies.get(ACQUISITION_COOKIE)?.value);

      let needsOnboarding = false;

      if (!existingProfile) {
        // Profil normalde auth.users insert trigger'ında oluşuyor (bkz.
        // supabase/migrations/oauth_profile_on_signup_trigger.sql); bu sadece emniyet ağı.
        // Service role ile: kullanıcının kendi oturumuyla yapılan insert RLS'e takılıp 7
        // Google kullanıcısını profilsiz bırakmıştı. Alanlar sabit — client'tan bir şey
        // alınmıyor, user id exchangeCodeForSession'dan doğrulanmış geliyor.
        const meta = data.user.user_metadata || {};
        const service = createServiceClient();
        // Trigger'la aynı kural: e-postanın @ öncesinden, boşta olan bir kullanıcı adı.
        const { data: username } = await service.rpc('make_unique_username', { p_seed: data.user.email ?? '' });
        const { error: insertError } = await service.from('profiles').upsert({
          id: data.user.id,
          full_name: meta.full_name || meta.name || null,
          avatar_url: meta.avatar_url || meta.picture || null,
          username: typeof username === 'string' ? username : null,
          role: 'student',
          onboarding_completed: false,
          profile_prompt_pending: true,
        }, { onConflict: 'id', ignoreDuplicates: true });

        if (insertError) {
          console.error('OAuth profil oluşturma hatası:', insertError, { userId: data.user.id });
          return NextResponse.redirect(`${origin}/login?error=profile_creation_failed`);
        }
        needsOnboarding = true;
      } else if ((existingProfile as { onboarding_completed: boolean }).onboarding_completed === false) {
        needsOnboarding = true;
      }

      if (needsOnboarding) {
        return NextResponse.redirect(`${origin}/profil?completeProfile=1&next=${encodeURIComponent(redirectTo)}`);
      }

      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
