import Link from "@/app/src/components/AppLink";
import SvgQuestionsPanel from '@/app/src/components/admin/SvgQuestionsPanel';
import AdminThemeToggle from '@/app/src/components/admin/AdminThemeToggle';

export const dynamic = 'force-dynamic';

export default async function SvgSorulariPage({ searchParams }: { searchParams: Promise<{ tur?: string }> }) {
  const { tur } = await searchParams;
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-card border-b border-border px-4 sm:px-6 py-3 flex items-center gap-4">
        <Link href="/admin" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
          <span>←</span> Admin Paneline Dön
        </Link>
        <h1 className="font-bold text-foreground text-sm sm:text-base flex-1">SVG Soruları</h1>
        <Link
          href="/admin/svg-sorulari/onay"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-400 hover:bg-amber-500/20 transition-colors whitespace-nowrap"
        >
          Önizleme &amp; Onay →
        </Link>
        <AdminThemeToggle />
      </header>
      <main className="px-4 sm:px-6 py-6 sm:py-8">
        <SvgQuestionsPanel initialClassicalOnly={tur === 'klasik'} initialMode={tur === 'cevap' ? 'answer' : tur === 'kart' ? 'card' : 'question'} />
      </main>
    </div>
  );
}
