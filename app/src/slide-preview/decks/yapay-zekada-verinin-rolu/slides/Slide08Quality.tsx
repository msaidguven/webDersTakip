import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const PILLARS = [
  {
    title: '1. Doğruluk',
    desc: 'Verilerin gerçeği yansıtması ve doğru etiketlenmesi gerekir.',
    color: '#059669',
    bg: '#ecfdf5',
  },
  {
    title: '2. Çeşitlilik',
    desc: 'Veriler farklı durumları ve örnekleri kapsamalıdır.',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    title: '3. Güncellik',
    desc: 'Veriler konunun bugünkü güncel durumunu yansıtmalıdır.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    title: '4. Netlik & Farklı Kaynak',
    desc: 'Veriler net ifadeler içermeli, farklı kaynaklardan toplanıp detaylardan arındırılmalıdır.',
    color: '#d97706',
    bg: '#fffbeb',
  },
];

export default function Slide08Quality(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="3. Bölüm · Veri Kalitesi">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PILLARS.map((q) => (
          <div
            key={q.title}
            className="rounded-2xl border-2 p-5"
            style={{ borderColor: q.color, backgroundColor: q.bg }}
          >
            <span
              className="inline-block rounded-lg px-3 py-1 text-xs font-black text-white"
              style={{ backgroundColor: q.color }}
            >
              {q.title}
            </span>
            <p className="mt-3 text-base font-semibold text-slate-800 leading-relaxed">{q.desc}</p>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
