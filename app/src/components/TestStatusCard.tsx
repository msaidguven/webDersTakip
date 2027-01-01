'use client';

// Soru bankası sayfalarındaki (konu ve ünite seviyesi) "Teste Başla"/"Teste Devam Et" kartı.
// Sayfanın geri kalanı (SEO içeriği, İncele modu) statik/ISR kalsın diye bu kart kendi
// durumunu (topic-status/unit-status) client'ta ayrıca çeker (DersClientCards.tsx'teki
// topicCount fetch'iyle aynı desen) — sonuca göre ya "Teste Başla" (+ bu konuda/ünitede
// bugüne kadarki doğru/yanlış) ya da "Teste Devam Et" (+ yarım kalan oturumun ilerlemesi,
// dairesel gösterge ile) gösterir.
//
// ÖNEMLİ (kullanıcının 2026-09-05 isteği, sertçe tekrarlandı): tıklama URL'İ HİÇ
// DEĞİŞTİRMEZ. Önceki sürüm Next.js intercepting route (app/soru-bankasi/@modal) ile
// /.../kavrama-testi URL'ine "sanal" geçiş yapıyordu — bu teknik olarak doğru çalışıyordu
// (adres çubuğu değişse de görsel olarak modal açılıyordu) ama kullanıcı adres çubuğunun
// değişmesini istemiyor, özellikle ?soru=ID gibi bir konuma deep-link'lenmişken o URL'de
// kalınmasını istiyor. Bu yüzden artık HİÇ navigasyon yok: tıklanınca /api/soru-bankasi/
// topic-test veya unit-test'ten QuizWithAsk'ın ihtiyaç duyduğu HER ŞEY tek istekte çekilir,
// sonuç saf React state'te tutulup QuizWithAsk (presentation="player", tam ekran) aynı sayfada
// render edilir. Ayrı kavrama-testi/unite-testi sayfaları 2026-10-24'te kaldırıldı; testin tek
// yeri bu kart. href (orta-tık yeni sekme için) kartın kendi soru bankası sayfasını gösterir —
// düz sol tık preventDefault ile yakalanıp yukarıdaki akışa yönlendiriliyor.
import { useCallback, useEffect, useRef, useState } from 'react';
import { QUESTION_BANK_STATS_REFRESH_EVENT } from '@/app/src/hooks/useQuestionBankViewer';
import { START_TOPIC_TEST_EVENT, START_UNIT_TEST_EVENT } from '@/app/src/lib/soruBankasiEvents';
import { useProfileRole } from '@/app/src/hooks/useIsAdmin';
import Link from "@/app/src/components/AppLink";
import { usePathname } from 'next/navigation';
import { ArrowRight, Loader2 } from 'lucide-react';
import type { SoruBankasiTestStatus } from '@/app/src/lib/soruBankasiStatus';
import { topicTestEndpoint, unitTestEndpoint, useQuizTestLauncher } from '@/app/src/hooks/useQuizTestLauncher';
import { withPublicFlag } from '@/app/src/lib/clientSession';
import r from './robotic/robotic.module.css';

interface TestStatusCardProps {
  scope: 'topic' | 'unit';
  gradeSlug: string;
  lessonSlug: string;
  unitSlug: string;
  topicSlug?: string;
  topicId?: number;
  unitId: number;
  title: string;
  color: 'indigo' | 'emerald';
  // Misafire gösterilecek özel içerik (ör. konu sayfasındaki kapak + mini test, bkz.
  // GuestTestCover). Verilmezse varsayılan üyelik çağrısı (GuestTestCta).
  guestContent?: React.ReactNode;
  // Konu sayfasında StudentTopicScorecard zaten ilerleme/doğruluk grafiklerini gösterdiği için
  // öğrencide tekrar eden çubuk + doğru/yanlış satırını gizler, yalnız test başlatma aksiyonu kalır.
  compactForStudent?: boolean;
}

const COLOR_CLASSES = {
  // indigo: soru bankasında robotik tema neon düğmesi/çubuğu (2026-10-19).
  indigo: { button: r.btnNeon, bar: r.fill },
  emerald: { button: 'bg-emerald-600 hover:bg-emerald-700', bar: 'bg-emerald-500' },
} as const;

// 2026-09-26 sadeleştirmesi: kart eskiden iki ayrı istatistik bloğu (genel 3 kutu + yarım
// kalan test için halka ve 4 kutu) gösteriyordu, "0/10" ile "10 soru · 0 çözülen" aynı şeyi
// iki kez söylüyordu. Artık: tek ilerleme çubuğu + tek satır doğru/yanlış/başarı özeti +
// tek buton; yarım kalan testin durumu butonun alt satırında.
function SolvedProgressBar({ solved, total, barClass }: { solved: number; total: number; barClass: string }) {
  const pct = total > 0 ? Math.min(100, Math.round((solved / total) * 100)) : 0;
  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-muted-foreground">
        <span>
          <span className="text-default">{solved}/{total}</span> soru çözüldü
        </span>
        <span className="font-black text-default">%{pct}</span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-background"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Çözülen soru oranı"
      >
        <div className={`h-full rounded-full ${barClass} transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function ResultSummary({ correct, wrong, solved }: { correct: number; wrong: number; solved: number }) {
  if (solved === 0) return null;
  return (
    <p className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
      <span className="text-emerald-600">✓ {correct} doğru</span>
      <span className="text-rose-600">✗ {wrong} yanlış</span>
      <span className="text-muted-foreground">%{Math.round((correct / solved) * 100)} doğruluk</span>
    </p>
  );
}

export default function TestStatusCard({ scope, gradeSlug, lessonSlug, unitSlug, topicSlug, topicId, unitId, title, color, guestContent, compactForStudent = false }: TestStatusCardProps) {
  const role = useProfileRole();
  const [status, setStatus] = useState<SoruBankasiTestStatus | null>(null);
  const classes = COLOR_CLASSES[color];
  const hideRedundantStats = compactForStudent && role === 'student';

  // Ayrı test sayfaları kaldırıldı (2026-10-24) — yedek href artık kartın bulunduğu soru bankası sayfası.
  const testHref = `/soru-bankasi/${gradeSlug}/${lessonSlug}/${unitSlug}${scope === 'topic' ? `/${topicSlug}` : ''}`;

  const fetchStatus = useCallback(
    (onDone: (data: SoruBankasiTestStatus | null) => void) => {
      const url =
        scope === 'topic'
          ? `/api/soru-bankasi/topic-status?topicId=${topicId}&unitId=${unitId}`
          : `/api/soru-bankasi/unit-status?unitId=${unitId}`;
      withPublicFlag(url)
        .then((u) => fetch(u))
        .then((res) => (res.ok ? res.json() : null))
        .then(onDone)
        .catch(() => onDone(null));
    },
    [scope, topicId, unitId]
  );

  // Test kapandığında (bkz. closeTest) durumu tazelemek için — bir sonraki soru/oturum
  // için "kaç çözüldü" sayısı güncel kalsın diye. Kasıtlı olarak eski cevabı hemen
  // sıfırlamıyor (setStatus(null)) — kapanış anında kısa bir "yükleniyor" flaşı yerine
  // yeni veri gelene kadar eski sayılar görünmeye devam etsin diye.
  const refetchStatus = useCallback(() => fetchStatus(setStatus), [fetchStatus]);

  useEffect(() => {
    let cancelled = false;
    setStatus(null);
    fetchStatus((data) => {
      if (!cancelled) setStatus(data);
    });
    return () => {
      cancelled = true;
    };
  }, [fetchStatus]);

  // Test kapandığında durumu ve sayfadaki "çözdüğün sorular" listesini (useQuestionBankViewer) tazele.
  const onTestClosed = useCallback(() => {
    refetchStatus();
    window.dispatchEvent(new Event(QUESTION_BANK_STATS_REFRESH_EVENT));
  }, [refetchStatus]);
  const { open, loading: testLoading, error: testError, conflict: conflictInfo, player } = useQuizTestLauncher(onTestClosed);
  const requestTest = useCallback(
    (forceNew: boolean) =>
      open(
        scope === 'topic' ? topicTestEndpoint(gradeSlug, lessonSlug, unitSlug, topicSlug!) : unitTestEndpoint(gradeSlug, lessonSlug, unitSlug),
        testHref,
        forceNew
      ),
    [open, scope, gradeSlug, lessonSlug, unitSlug, topicSlug, testHref]
  );

  const startOrResumeTest = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      // Orta tık / cmd-tık / ctrl-tık / shift-tık: tarayıcının doğal "yeni sekmede aç"
      // davranışına bırak, sadece düz sol tıkı yakalıyoruz.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      void requestTest(false);
    },
    [requestTest]
  );

  // "Aynı ünitede yarım kalmış testin var" uyarısındaki "Yeni Test Başlat" — eski (çakışan)
  // oturum kapatılıp bu test normal şekilde başlatılır (bkz. quizPageData.ts'teki forceNew).
  const startNewIgnoringConflict = useCallback(() => void requestTest(true), [requestTest]);

  // İlerlemem'deki "devam et" linki ?devam=1 ile gelir: yarım test varsa oynatıcı hemen açılır.
  // window.location ile okunuyor (useSearchParams ISR sayfasını dinamik yapardı); parametre bir
  // kez kullanılıp adresten silinir ki yenilemede/geri gelişte tekrar açılmasın.
  const resumeRequested = useRef(false);
  useEffect(() => {
    if (resumeRequested.current || !status) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('devam') !== '1') return;
    resumeRequested.current = true;
    params.delete('devam');
    const query = params.toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
    if (status.loggedIn && status.resumable) void requestTest(false);
  }, [status, requestTest]);

  // Konu/ünite karnesindeki "Teste başla" düğmesi bu olayı tetikler → aynı sayfa içi testi açar.
  useEffect(() => {
    const eventName = scope === 'topic' ? START_TOPIC_TEST_EVENT : START_UNIT_TEST_EVENT;
    const onStart = () => {
      void requestTest(false);
    };
    window.addEventListener(eventName, onStart);
    return () => window.removeEventListener(eventName, onStart);
  }, [scope, requestTest]);

  const resumable = status?.resumable ?? null;

  // Öğretmen için ünite testi kartı gizlenir (2027-01-01 kullanıcı isteği): öğretmen
  // gerekirse doğrudan konu sayfasına girip tüm soruları + cevap anahtarlarını görür.
  if (scope === 'unit' && role === 'teacher') {
    return null;
  }

  // Konu sayfasında girişli öğrenci için "Konu Gelişimin" karnesindeki Çözmediklerim/Tamamlandı
  // kartı zaten aynı testi başlatıyor. Çift aksiyon ve mobilde halkanın aşağı itilmesini önlemek
  // için normal durumda kartı gizle; yarım kalan test, çakışma veya hata varsa göster.
  // Oynatıcı (player) ve START_TOPIC_TEST_EVENT dinleyicisi arka planda mounted kalır.
  if (hideRedundantStats && (!status || (status.loggedIn && !resumable && !conflictInfo && !testError))) {
    return <>{player}</>;
  }

  return (
    // İnce, zarif test başlatma kartı (öğretmen/misafir/öğrenci).
    <div className={`relative overflow-hidden rounded-[20px] p-3.5 sm:p-4 flex flex-col gap-3 ${r.panel}`}>
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500/60 via-sky-500/60 to-cyan-400/60"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between gap-2">
        <p className={`text-[13px] font-extrabold tracking-wide uppercase text-default ${r.display}`}>
          {title}
        </p>
        {status?.loggedIn && !resumable && !conflictInfo && (
          <span className="shrink-0 rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
            {status.testSize} soru
          </span>
        )}
      </div>

      {!status ? (
        <div className="w-full animate-pulse space-y-2" role="status" aria-label="Durum yükleniyor">
          <div className="h-3 w-2/3 rounded-full bg-background" />
          <div className="h-10 rounded-xl bg-background" />
        </div>
      ) : !status.loggedIn ? (
        guestContent ?? <GuestTestCta questionCount={status.poolSize} />
      ) : (
        <>
          {!hideRedundantStats && (
            <div className="flex flex-col gap-1.5">
              <SolvedProgressBar solved={status.solved} total={status.poolSize} barClass={classes.bar} />
              <ResultSummary correct={status.correct} wrong={status.wrong} solved={status.solved} />
            </div>
          )}

          {resumable ? (
            <a
              href={testHref}
              onClick={startOrResumeTest}
              className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl ${classes.button} px-4 py-2 text-white shadow-sm shadow-sky-500/20 transition-all hover:brightness-105 active:scale-[0.99] ${testLoading ? 'pointer-events-none opacity-60' : ''}`}
            >
              {testLoading ? (
                <Loader2 className="mx-auto h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span className="min-w-0 text-left">
                    <span className="block text-sm font-bold leading-tight">Teste devam et</span>
                    <span className="block truncate text-[11px] text-white/85">
                      {resumable.answeredCount}/{resumable.total} soru
                      {resumable.answeredCount > 0 ? ` · ${resumable.correctCount}D ${resumable.wrongCount}Y` : ''}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </>
              )}
            </a>
          ) : conflictInfo ? (
            <div className="w-full rounded-xl border border-amber-300/70 bg-amber-50 p-3 text-left">
              <p className="text-xs font-bold text-amber-800">
                Bu ünitede yarım kalmış bir testin var: {conflictInfo.scopeLabel} ({conflictInfo.answeredCount}/{conflictInfo.total})
              </p>
              <div className="mt-2.5 flex gap-2">
                <Link
                  href={conflictInfo.href}
                  className="flex-1 rounded-lg border border-amber-300 bg-white px-3 py-2 text-center text-xs font-black text-amber-800 transition-colors hover:bg-amber-100"
                >
                  Yarım Kalan Teste Git
                </Link>
                <button
                  type="button"
                  onClick={startNewIgnoringConflict}
                  disabled={testLoading}
                  className="flex-1 rounded-lg bg-amber-600 px-3 py-2 text-center text-xs font-black text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
                >
                  {testLoading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Yeni Test Başlat'}
                </button>
              </div>
            </div>
          ) : (
            <a
              href={testHref}
              onClick={startOrResumeTest}
              className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl ${classes.button} px-4 py-2 text-sm font-bold text-white shadow-sm shadow-sky-500/20 transition-all hover:brightness-105 active:scale-[0.99] ${testLoading ? 'pointer-events-none opacity-60' : ''}`}
            >
              {testLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Teste başla</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </a>
          )}
        </>
      )}

      {testError && <p className="text-xs font-bold text-rose-500">{testError}</p>}

      {player}
    </div>
  );
}

function GuestTestCta({ questionCount }: { questionCount: number }) {
  const pathname = usePathname();
  return (
    <div className="flex w-full flex-col gap-3">
      <p className="text-sm text-muted-foreground">
        Üye ol, {questionCount} soruluk bu testi çöz — doğru/yanlışların kaydedilsin, eksik konuların sana hatırlatılsın.
      </p>
      <div className="flex w-full flex-col gap-2">
        <Link
          href="/register"
          className={`flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold ${r.btnNeon} ${r.btnText}`}
        >
          Ücretsiz üye ol
        </Link>
        <Link
          href={`/login?redirectTo=${encodeURIComponent(pathname || '/')}`}
          className={`flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold ${r.btnGhost} ${r.btnText}`}
        >
          Giriş yap
        </Link>
      </div>
    </div>
  );
}
