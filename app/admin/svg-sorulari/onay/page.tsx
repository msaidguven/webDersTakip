import Link from "@/app/src/components/AppLink";
import SvgReviewPanel from '@/app/src/components/admin/SvgReviewPanel';
import AdminThemeToggle from '@/app/src/components/admin/AdminThemeToggle';

export const dynamic = 'force-dynamic';

export default function SvgOnayPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-card border-b border-border px-4 sm:px-6 py-3 flex items-center gap-4">
        <Link href="/admin/svg-sorulari" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
          <span>←</span> SVG Sorularına Dön
        </Link>
        <h1 className="font-bold text-foreground text-sm sm:text-base flex-1">SVG Önizleme ve Onay</h1>
        <AdminThemeToggle />
      </header>
      <main className="px-4 sm:px-6 py-6 sm:py-8">
        <SvgReviewPanel />
      </main>
    </div>
  );
}
