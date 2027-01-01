'use client';

// Haftalık sıralama (İlerlemem'in alt sayfası). Görünüm: robotik tema (2026-10-19, İlerlemem ile aynı).
import React from 'react';
import Link from "@/app/src/components/AppLink";
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../src/context/AuthContext';
import { AuthPrompt } from '../../src/components/AuthPrompt';
import { LeaderboardCard } from '../../src/components/LeaderboardCard';
import { useMyProfileBasics } from '../../src/hooks/useMyGradeSlug';
import { roboticFontVars } from '../../src/components/robotic/fonts';
import r from '../../src/components/robotic/robotic.module.css';

export default function LeaderboardPage() {
  const { user, loading: authLoading } = useAuth();
  const profile = useMyProfileBasics();
  const meta = [profile?.gradeName, profile?.fullName].filter(Boolean).join(' · ');

  return (
    <div className={`${roboticFontVars} ${r.root}`}>
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 pb-6 pt-6 sm:gap-6 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
        <Link href="/ilerlemem" className={`inline-flex w-fit items-center gap-1.5 text-sm font-bold hover:underline ${r.accent}`}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> İlerlemem
        </Link>

        <header className={`flex flex-col gap-1.5 p-4 sm:gap-2 sm:p-6 ${r.panel} ${r.hero}`}>
          <span className={r.scan} aria-hidden="true" />
          <span className={`inline-flex w-fit items-center gap-2 ${r.label}`}>
            <i className={r.led} aria-hidden="true" />
            {user && meta ? meta : 'Canlı sıralama'}
          </span>
          <h1 className={`text-2xl leading-tight sm:text-4xl ${r.chrome}`}>Haftalık sıralama</h1>
          <p className="text-sm text-muted-foreground">Tüm sınıflardan en çok soru çözen ilk 20 öğrenci · Her pazartesi sıfırlanır.</p>
        </header>

        {authLoading ? (
          <div className={`h-56 animate-pulse rounded-[18px] ${r.panel}`} />
        ) : !user ? (
          <AuthPrompt message="Sıralamanı görmek için giriş yap." />
        ) : (
          <LeaderboardCard limit={20} showSeeAll={false} showPreviousWeek />
        )}
      </main>
    </div>
  );
}
