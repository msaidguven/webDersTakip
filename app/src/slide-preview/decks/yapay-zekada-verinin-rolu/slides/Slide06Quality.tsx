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
    desc: 'Veriler farklı durum ve örnekleri kapsamalıdır.',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    title: '3. Güncellik',
    desc: 'Veriler konunun bugünkü güncel koşullarını temsil etmelidir.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    title: '4. Netlik & Kaynak',
    desc: 'Farklı kaynaklardan toplanmalı, gereksiz detaylardan arındırılmalıdır.',
    color: '#d97706',
    bg: '#fffbeb',
  },
];

export default function Slide06Quality(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="3. Bölüm · Veri Kalitesi">
      <div className="grid h-full grid-cols-12 gap-5 items-stretch">
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-3.5">
          {PILLARS.map((q) => (
            <div
              key={q.title}
              className="flex flex-col justify-center rounded-2xl border-2 p-4"
              style={{ borderColor: q.color, backgroundColor: q.bg }}
            >
              <span
                className="inline-block w-fit rounded-lg px-2.5 py-1 text-xs font-black text-white"
                style={{ backgroundColor: q.color }}
              >
                {q.title}
              </span>
              <p className="mt-2.5 text-sm font-semibold text-slate-800 leading-relaxed">{q.desc}</p>
            </div>
          ))}
        </div>

        {/* Sağ: Çeşitlilik Örneği SVG (Güneşli vs Bulutlu Hava) */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-4">
          <div>
            <span className="inline-block rounded-md bg-blue-600 px-2.5 py-0.5 text-[11px] font-black text-white">
              Çeşitlilik Neden Önemli?
            </span>
            <h3 className="mt-2 text-base font-black text-slate-900">
              Tek Koşulla Eğitilen Sistem Yanılır
            </h3>
          </div>

          <svg
            viewBox="0 0 380 210"
            className="my-2 flex-1 min-h-0 w-full"
            role="img"
            aria-label="Sadece güneşli hava fotoğraflarıyla eğitilen sistemin bulutlu havada zorlanması"
          >
            <rect x="10" y="10" width="170" height="125" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="95" cy="52" r="22" fill="#f59e0b" />
            <text x="95" y="98" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="900">Sadece Güneşli</text>
            <text x="95" y="118" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">Fotoğraflar ✓</text>

            <rect x="200" y="10" width="170" height="125" rx="14" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
            <ellipse cx="285" cy="54" rx="34" ry="18" fill="#60a5fa" />
            <text x="285" y="98" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="900">Bulutlu Hava</text>
            <text x="285" y="118" textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="900">Tanımakta Zorlanır ✗</text>

            <rect x="10" y="150" width="360" height="48" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="190" y="179" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="900">
              Çözüm: Güneşli + Bulutlu + Yağmurlu Çeşitli Veri
            </text>
          </svg>

          <p className="text-xs font-semibold text-slate-600">
            Yapay zekânın her koşulda doğru çalışması için farklı örneklerle beslenmesi gerekir.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
