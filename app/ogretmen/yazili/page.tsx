import { redirect } from 'next/navigation';

// Eski /ogretmen/yazili arayüzü kaldırıldı (2026-12-28).
// Aktif yazılı hazırlama sayfası: /yazili-sorulari/[grade]/[lesson]/[exam]
export default function OgretmenYaziliRedirectPage() {
  redirect('/yazili-sorulari');
}
