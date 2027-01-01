'use client';

// Soru bankası konu sayfasının soru listesi bölümü (2026-10-03 yenilemesi): artık HERKESTE AÇIK
// (eskiden katlanmış kutu — sayfanın asıl içeriği olan sorular tıklanmadan görünmüyordu).
// Başlık izleyene göre değişir: öğrenci yalnız testte çözdüğü soruları görür (bkz.
// useQuestionBankViewer), misafir/öğretmen/admin tüm cevap anahtarını.
//
// SEO KRİTİK: children (QuestionBankBoard, TÜM soruları içeren) her zaman koşulsuz render edilir.
// Başlık metni sunucuda misafir sürümüyle gelir; öğrenci başlığı client'ta değişir.
import { useEffect } from 'react';
import { Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuestionBankViewer } from '../hooks/useQuestionBankViewer';
import { OPEN_QUESTION_LIST_EVENT } from '../lib/soruBankasiEvents';
import r from './robotic/robotic.module.css';

export default function SoruBankasiBrowseSection({ questionCount, questionIds, children }: { questionCount: number; questionIds: number[]; children: React.ReactNode }) {
  const { user } = useAuth();
  const viewer = useQuestionBankViewer(questionIds);
  const studentMode = viewer.status === 'student';

  // Eski "N soruyu incele" bağlantıları (OPEN_QUESTION_LIST_EVENT) artık yalnız listeye kaydırır.
  useEffect(() => {
    const handler = () => document.getElementById('sorular')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.addEventListener(OPEN_QUESTION_LIST_EVENT, handler);
    return () => window.removeEventListener(OPEN_QUESTION_LIST_EVENT, handler);
  }, []);

  return (
    <section aria-labelledby="sorular" className="flex flex-col">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h2 id="sorular" className={`scroll-mt-24 text-base font-extrabold tracking-tight text-default uppercase sm:text-lg ${r.display}`}>
          {studentMode ? 'Konu gelişimin' : 'Sorular ve cevap anahtarı'}
        </h2>
        <span className="text-xs font-medium text-muted-foreground">
          {studentMode ? 'Duruma göre incele veya teste başla' : `${questionCount} soru`}
        </span>
      </div>
      {user && viewer.status === 'staff' && (
        <p className={`mb-3 inline-flex w-fit max-w-full items-center gap-1.5 rounded-xl border border-sky-500/20 bg-sky-500/[0.06] px-2.5 py-1.5 text-xs font-medium ${r.accent}`}>
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Öğretmen/admin görünümü: tüm sorular açık.</span>
        </p>
      )}
      <div id="soru-bankasi-listesi">{children}</div>
    </section>
  );
}
