import Link from "@/app/src/components/AppLink";
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import PaketlerClient from './PaketlerClient';

export const dynamic = 'force-dynamic';

export default async function OgretmenPaketlerPage() {
  const access = await getTeacherAccess();

  if (!access.ok) {
    return (
      <div className={`${roboticFontVars} ${r.root} min-h-[70vh]`}>
        <main className="mx-auto max-w-3xl px-4 py-10">
          {access.reason === 'login' ? (
            <AuthPrompt message="Öğretmen Soru Paketleri alanına erişmek için giriş yapmalısın." />
          ) : (
            <section className={`p-6 text-center ${r.panel}`}>
              <h1 className="text-lg font-bold text-default">Bu alan sadece öğretmenler içindir</h1>
              <p className="mt-2 text-sm text-muted-foreground">Öğretmen hesabıyla giriş yaptığında soru paketlerini buradan yönetebilirsin.</p>
              <Link href="/" className={`mt-4 inline-flex min-h-10 items-center rounded-xl px-4 text-sm font-bold ${r.btnNeon} ${r.btnText}`}>
                Ana sayfaya dön
              </Link>
            </section>
          )}
        </main>
      </div>
    );
  }

  const { data: profile } = await createServiceClient()
    .from('profiles')
    .select('full_name, school_name')
    .eq('id', access.user.id)
    .maybeSingle();

  const p = profile as { full_name?: string | null; school_name?: string | null } | null;

  return (
    <PaketlerClient
      profileDefaults={{
        school: p?.school_name?.trim() || '',
        teacherName: p?.full_name?.trim() || '',
      }}
    />
  );
}
