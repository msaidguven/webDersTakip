'use client';

// Öğretmen profili (2026-10-25; 2026-12-27'de düzenlendi): /profil aynı adres, öğretmen öğrenci
// istatistikleri yerine özet sayaçlarını, derslerini (teacher_lessons), araçlarını ve hesap durumunu görür.
import { useState } from 'react';
import useSWR from 'swr';
import Link from '@/app/src/components/AppLink';
import {
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileText,
  FolderKanban,
  Mail,
  MailCheck,
  MonitorPlay,
  Table2,
} from 'lucide-react';
import { MAX_TEACHER_LESSONS, TeacherLessonsEditor } from '@/app/src/components/teacher/TeacherLessonsEditor';
import { TeacherVerifiedBadge } from '@/app/src/components/teacher/TeacherVerifiedBadge';
import type { TeacherDashboardSummary } from '@/app/api/ogretmen/ozet/route';
import r from '@/app/src/components/robotic/robotic.module.css';

const TOOLS = [
  { href: '/ogretmen/yazili', label: 'Yazılı Hazırla', desc: 'Kağıt ve cevap anahtarı', Icon: FileText },
  { href: '/ogretmen/paketler', label: 'Soru Paketlerim', desc: 'Karışık test ve tahta', Icon: FolderKanban },
  { href: '/yazili-sorulari', label: 'Yazılı Soruları', desc: 'Açık uçlu soru havuzu', Icon: ClipboardList },
  { href: '/yillik-plan', label: 'Yıllık Plan', desc: 'Haftalık müfredat akışı', Icon: CalendarDays },
  { href: '/ders-takip-cizelgesi', label: 'Takip Çizelgesi', desc: 'Kazanım takip tablosu', Icon: Table2 },
  { href: '/simulasyonlar', label: 'Simülasyonlar', desc: 'Etkileşimli ders araçları', Icon: MonitorPlay },
] as const;

const EMAIL_RESULT: Record<string, { ok: boolean; text: string }> = {
  dogrulandi: { ok: true, text: 'E-posta adresin doğrulandı. Teşekkürler!' },
  'suresi-doldu': { ok: false, text: 'Bağlantının süresi dolmuş. Yeni bir bağlantı gönderebilirsin.' },
  gecersiz: { ok: false, text: 'Bağlantı geçersiz ya da daha önce kullanılmış.' },
};

const fetchTeacherSummary = async (): Promise<TeacherDashboardSummary> => {
  const res = await fetch('/api/ogretmen/ozet');
  if (!res.ok) throw new Error('Öğretmen özeti yüklenemedi');
  return (await res.json()) as TeacherDashboardSummary;
};

function StatBox({ label, value }: { label: string; value: number | string }) {
  return (
    <div className={`flex flex-col gap-1 px-4 py-3 ${r.stat}`}>
      <span className={r.label}>{label}</span>
      <span className={`text-xl ${r.statValue}`}>{value}</span>
    </div>
  );
}

export function TeacherProfile({
  isVerified,
  emailVerified,
  emailResult,
}: {
  isVerified: boolean;
  emailVerified: boolean;
  emailResult: string | null;
}) {
  const { data: summary, isLoading, mutate } = useSWR<TeacherDashboardSummary>(
    'teacher-home-summary',
    fetchTeacherSummary,
    { revalidateOnFocus: false }
  );

  const stats = summary?.stats;
  const isEmailOk = emailVerified || EMAIL_RESULT[emailResult ?? '']?.ok === true;

  return (
    <>
      {/* 1. ÖZET GÖSTERGELER */}
      <section aria-labelledby="ogretmen-ozet" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="ogretmen-ozet" className={r.label}>Çalışma özeti</h2>
          <Link href="/" className={`text-xs font-semibold ${r.accent} hover:underline`}>
            Çalışma paneline git →
          </Link>
        </div>
        {isLoading && !stats ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-busy="true" aria-label="Özet yükleniyor">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`h-[68px] animate-pulse ${r.stat}`} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatBox label="Seçili ders" value={stats?.lessonCount ?? '—'} />
            <StatBox label="Soru paketi" value={stats?.setCount ?? '—'} />
            <StatBox label="Yazılı taslağı" value={stats?.draftCount ?? '—'} />
            <StatBox label="İndirilen kağıt" value={stats?.downloadCount ?? '—'} />
          </div>
        )}
      </section>

      {/* 2. DERSLERİM */}
      <section aria-labelledby="derslerim" className={`flex flex-col gap-4 p-5 sm:p-6 ${r.panel}`}>
        <div>
          <h2 id="derslerim" className={r.label}>Derslerim</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Girdiğin ya da incelemek istediğin dersleri seç (en fazla {MAX_TEACHER_LESSONS}). Anasayfan ve öğretmen araçları buna göre gelir.
          </p>
        </div>
        <TeacherLessonsEditor onSaved={() => void mutate()} />
      </section>

      {/* 3. ÖĞRETMEN ARAÇLARI */}
      <section aria-labelledby="ogretmen-araclari" className="flex flex-col gap-3">
        <h2 id="ogretmen-araclari" className={r.label}>Öğretmen araçları</h2>
        <nav aria-label="Öğretmen araçları" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TOOLS.map(({ href, label, desc, Icon }) => (
            <Link key={href} href={href} className={`group flex items-center gap-3.5 rounded-2xl p-4 ${r.item}`}>
              <span className={`h-10 w-10 shrink-0 ${r.chipBox}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-default">{label}</span>
                <span className="block truncate text-xs text-muted-foreground">{desc}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>

      {/* 4. HESAP DURUMU */}
      <section aria-labelledby="ogretmen-durum" className={`flex flex-col gap-3 p-4 sm:p-5 ${r.panel}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="ogretmen-durum" className={r.label}>Hesap durumu</h2>
          {isVerified && <TeacherVerifiedBadge verified />}
        </div>
        <EmailVerification verified={isEmailOk} result={EMAIL_RESULT[emailResult ?? ''] ?? null} />
      </section>
    </>
  );
}

// E-posta doğrulaması (2026-10-28): rozet onayının ön şartı (öğretmene onaydan söz edilmez); bağlantı kayıtta
// gider, buradan yeniden istenir.
function EmailVerification({ verified, result }: { verified: boolean; result: { ok: boolean; text: string } | null }) {
  const [state, setState] = useState<{ busy: boolean; message: { ok: boolean; text: string } | null }>({ busy: false, message: result });

  const send = async () => {
    setState({ busy: true, message: null });
    const res = await fetch('/api/auth/eposta-dogrula/gonder', { method: 'POST' }).catch(() => null);
    const data = await res?.json().catch(() => null);
    setState({
      busy: false,
      message: res?.ok
        ? { ok: true, text: 'Doğrulama bağlantısı e-postana gönderildi. Gelen kutunu (ve gereksiz klasörünü) kontrol et.' }
        : { ok: false, text: data?.error || 'Gönderilemedi, tekrar dene.' },
    });
  };

  return (
    <div className="flex flex-col gap-2">
      {verified ? (
        <p className="flex items-center gap-1.5 text-sm text-default">
          <MailCheck className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
          E-posta adresin doğrulandı.
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            E-posta adresini doğrulayabilirsin.
          </p>
          <button
            type="button"
            onClick={() => void send()}
            disabled={state.busy}
            className={`inline-flex min-h-9 items-center rounded-xl px-4 text-sm font-bold disabled:opacity-50 ${r.btnGhost}`}
          >
            {state.busy ? 'Gönderiliyor…' : 'Doğrulama bağlantısı gönder'}
          </button>
        </div>
      )}
      {state.message && (
        <p role={state.message.ok ? 'status' : 'alert'} className={`text-sm font-semibold ${state.message.ok ? 'text-emerald-500' : 'text-red-500'}`}>
          {state.message.text}
        </p>
      )}
    </div>
  );
}
