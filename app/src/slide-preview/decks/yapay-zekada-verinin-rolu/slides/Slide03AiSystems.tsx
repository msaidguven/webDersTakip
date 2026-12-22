import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const EXAMPLES = [
  { title: 'Sesli Asistanlar', desc: 'Konuşmaları algılar ve yanıtlar.', color: '#2563eb', bg: '#eff6ff' },
  { title: 'Yüz Tanıma', desc: 'Kamera görüntüsünden kişiyi tanır.', color: '#7c3aed', bg: '#f5f3ff' },
  { title: 'Öneri Motorları', desc: 'İlgi alanına göre içerik önerir.', color: '#059669', bg: '#ecfdf5' },
];

export default function Slide03AiSystems(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="1. Bölüm · Yapay Zekâ">
      <div className="space-y-5">
        <div className="rounded-2xl border-2 border-sky-300 bg-sky-50/80 p-5">
          <h3 className="text-xl font-black text-sky-950">Yapay Zekâ Nedir?</h3>
          <p className="mt-2 text-base font-medium text-slate-800 leading-relaxed">
            Verilerden öğrenebilen, karar verebilen ve insan benzeri zihinsel işlevler ile
            davranışlar sergileyebilen akıllı sistemlerdir. Çalışabilmesi için{' '}
            <strong>verilerle beslenmesi ve eğitilmesi</strong> gerekir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-2xl border-2 p-4"
              style={{ borderColor: ex.color, backgroundColor: ex.bg }}
            >
              <span
                className="inline-block rounded-lg px-2.5 py-1 text-xs font-black text-white"
                style={{ backgroundColor: ex.color }}
              >
                Günlük Yaşam Örneği
              </span>
              <h4 className="mt-3 text-lg font-black text-slate-900">{ex.title}</h4>
              <p className="mt-1 text-sm font-medium text-slate-700">{ex.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-3.5">
          <span className="shrink-0 rounded-lg bg-rose-600 px-3 py-1 text-xs font-black text-white">
            DİKKAT
          </span>
          <p className="text-sm sm:text-base font-bold text-rose-950">
            Yapay zekâ, dışarıdan veri aktarımı olmadan kendi kendine düşünerek doğru karar veremez.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
