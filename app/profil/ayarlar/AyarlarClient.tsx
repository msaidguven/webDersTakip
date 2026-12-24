'use client';

// Profil → Ayarlar (2026-10-20): profil sayfasından ayrılan tercihler. Solda menü (dar ekranda üstte
// sekmeler): Hesap, Okul, Bildirimler ve hedef. Seçili bölüm ?bolum= ile URL'de — doğrudan bağlantı
// verilebilir (ör. anasayfadaki hatırlatma kartı → ?bolum=bildirimler) ve geri tuşu çalışır.
import Link from "@/app/src/components/AppLink";
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Bell, ChevronLeft, School, Shield, UserRound, type LucideIcon } from 'lucide-react';
import { useAuth } from '@/app/src/context/AuthContext';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import { AuthPrompt } from '@/app/src/components/AuthPrompt';
import { roboticFontVars } from '@/app/src/components/robotic/fonts';
import r from '@/app/src/components/robotic/robotic.module.css';
import { PersonalInfoCard, SchoolInfoCard } from '../AccountCards';
import { SettingsCard } from '../SettingsCard';
import { SecurityCard } from '../SecurityCard';
import { PublicProfileToggle } from '../PublicProfileToggle';
import type { ProfileRow } from '../ProfilClient';

type SectionId = 'hesap' | 'okul' | 'tercihler' | 'guvenlik';
const SECTIONS: { id: SectionId; label: string; hint: string; Icon: LucideIcon }[] = [
  { id: 'hesap', label: 'Hesap', hint: 'Profil kartı, ad, kullanıcı adı', Icon: UserRound },
  { id: 'okul', label: 'Okul', hint: 'Sınıf, il, ilçe, okul', Icon: School },
  { id: 'tercihler', label: 'Görünüm ve bildirimler', hint: 'Tema, hatırlatma, günlük hedef', Icon: Bell },
  { id: 'guvenlik', label: 'Güvenlik', hint: 'Şifre, oturum ve hesap silme', Icon: Shield },
];
const normalizeSection = (v: string | null): SectionId => {
  if (v === 'bildirimler') return 'tercihler';
  return SECTIONS.some((x) => x.id === v) ? (v as SectionId) : 'hesap';
};

export default function AyarlarClient() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params?.get('bolum') ?? null;
  const active: SectionId = normalizeSection(raw);
  const { user, loading } = useAuth();
  const effectiveRole = useProfileRole();
  const [profile, setProfile] = useState<ProfileRow | null | undefined>(undefined);
  const isTeacher = effectiveRole === 'teacher' || (effectiveRole === null && profile?.role === 'teacher');

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    fetch('/api/profile/update')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { profile: ProfileRow | null } | null) => {
        if (!cancelled) setProfile(data?.profile ?? null);
      })
      .catch(() => {
        if (!cancelled) setProfile(null);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const select = (id: SectionId) => router.replace(`/profil/ayarlar?bolum=${id}`, { scroll: false });

  const shell = (body: React.ReactNode) => (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <Link href="/profil" className={`inline-flex w-fit items-center gap-1 text-sm font-bold hover:underline ${r.accent}`}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Profilim
        </Link>
        <h1 className={`text-3xl font-bold uppercase text-default sm:text-4xl ${r.display}`}>Ayarlar</h1>
        {body}
      </main>
    </div>
  );

  if (loading) return shell(<div aria-busy="true" aria-label="Ayarlar yükleniyor" className={`h-64 animate-pulse rounded-[18px] ${r.panel}`} />);
  if (!user) return shell(<AuthPrompt message="Ayarlarını görmek için giriş yap." />);

  return shell(
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <nav aria-label="Ayar bölümleri" className={`p-2 lg:!sticky lg:top-24 ${r.panel}`}>
        <ul className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-col lg:gap-1">
          {SECTIONS.map(({ id, label, hint, Icon }) => {
            const on = id === active;
            return (
              <li key={id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => select(id)}
                  aria-current={on ? 'page' : undefined}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${on ? `${r.neonBorder} ${r.tint}` : 'border-transparent hover:bg-[color-mix(in_srgb,var(--neon)_8%,transparent)]'}`}
                >
                  <Icon className={`h-[18px] w-[18px] shrink-0 ${on ? r.accent : 'text-muted-foreground'}`} aria-hidden="true" />
                  <span className="min-w-0">
                    <span className={`block truncate text-sm font-semibold ${on ? r.accent : 'text-default'}`}>{label}</span>
                    <span className="hidden text-xs text-muted-foreground lg:block">{hint}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <section aria-label={SECTIONS.find((x) => x.id === active)?.label} className="min-w-0">
        {profile === undefined ? (
          <div aria-busy="true" aria-label="Bilgiler yükleniyor" className={`h-64 animate-pulse rounded-[18px] ${r.panel}`} />
        ) : active === 'tercihler' ? (
          <SettingsCard isStudent={!isTeacher} />
        ) : active === 'guvenlik' ? (
          <SecurityCard email={user.email} deletionRequestedAt={profile?.deletion_requested_at} />
        ) : active === 'hesap' ? (
          <div className="flex flex-col gap-6">
            {profile && !isTeacher && (
              <PublicProfileToggle
                slug={profile.public_slug ?? null}
                initialOn={profile.public_profile === true}
                onChange={(on) => setProfile((p) => (p ? { ...p, public_profile: on } : p))}
              />
            )}
            <PersonalInfoCard
              isTeacher={isTeacher}
              email={user.email}
              initialFullName={profile?.full_name ?? (user.user_metadata?.full_name as string | undefined) ?? ''}
              initialUsername={profile?.username ?? null}
              initialNickname={profile?.nickname ?? null}
              initialUseNickname={profile?.use_nickname ?? false}
              onSaved={(name, uname, nickname, useNickname) =>
                setProfile((p) => (p ? { ...p, full_name: name, username: uname, nickname, use_nickname: useNickname } : p))
              }
            />
          </div>
        ) : (
          <SchoolInfoCard
            initialProfile={profile}
            isTeacher={isTeacher}
            onSaved={(patch) => setProfile((p) => (p ? { ...p, ...patch } : p))}
          />
        )}
      </section>
    </div>
  );
}
