import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const TYPES = [
  { title: '1. Metin Girdisi', desc: 'Yazılı cümleler, sorular ve komutlar (Sohbet robotları).', color: '#2563eb', bg: '#eff6ff' },
  { title: '2. Görsel Girdi', desc: 'Fotoğraflar, resimler ve kamera görüntüleri (Yüz tanıma, bitki teşhis).', color: '#7c3aed', bg: '#f5f3ff' },
  { title: '3. Ses Girdisi', desc: 'Konuşma kayıtları ve sesli komutlar (Sesli asistanlar).', color: '#e11d48', bg: '#fff1f2' },
  { title: '4. Sayısal Veri', desc: 'Ölçüm sonuçları, sıcaklık değerleri, anket puanları.', color: '#059669', bg: '#ecfdf5' },
  { title: '5. Sensör Bilgisi', desc: 'Sıcaklık, ışık, nem ve hareket ölçümleri (Akıllı seralar).', color: '#d97706', bg: '#fffbeb' },
];

export default function Slide06InputTypes(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="2. Bölüm · Girdi Türleri">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {TYPES.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border-2 p-4"
              style={{ borderColor: t.color, backgroundColor: t.bg }}
            >
              <span
                className="inline-block rounded-lg px-2.5 py-1 text-xs font-black text-white"
                style={{ backgroundColor: t.color }}
              >
                {t.title}
              </span>
              <p className="mt-2.5 text-sm font-semibold text-slate-800 leading-relaxed">{t.desc}</p>
            </div>
          ))}

          {/* 6. kutu: Çoklu Girdi Notu */}
          <div className="flex flex-col justify-center rounded-2xl border-2 border-indigo-400 bg-indigo-50 p-4">
            <span className="inline-block w-fit rounded-lg bg-indigo-700 px-2.5 py-1 text-xs font-black text-white">
              ÖNEMLİ NOT
            </span>
            <p className="mt-2.5 text-sm font-bold text-indigo-950 leading-relaxed">
              Bir yapay zekâ sistemi tek bir girdi türüyle çalışabileceği gibi{' '}
              <strong>birden fazla girdi türünü aynı anda</strong> işleyebilir.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
