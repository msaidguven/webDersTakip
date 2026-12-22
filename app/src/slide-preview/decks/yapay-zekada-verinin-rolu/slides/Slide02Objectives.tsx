import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const STEPS = [
  {
    code: 'a',
    title: 'Araçları Belirle',
    desc: 'Bilgiye ulaşmak için kullanacağın araçları seçersin.',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    code: 'b',
    title: 'Bilgileri Bul',
    desc: 'Belirlediğin araçlarla yapay zekâ girdilerini araştırırsın.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    code: 'c',
    title: 'Bilgileri Doğrula',
    desc: 'Ulaşılan bilgileri resmî ve bilimsel kaynaklarla teyit edersin.',
    color: '#059669',
    bg: '#ecfdf5',
  },
  {
    code: 'ç',
    title: 'Bilgileri Kaydet',
    desc: 'Doğrulanan bilgileri kaynak ve tarih ile düzenli kaydedersin.',
    color: '#d97706',
    bg: '#fffbeb',
  },
];

export default function Slide02Objectives(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="Kazanımlar & Yol Haritası">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-indigo-200 bg-indigo-50 px-5 py-3.5">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
              MEB Öğrenme Çıktısı · BTY.6.5.1
            </span>
            <p className="text-lg sm:text-xl font-black text-slate-900">
              Yapay zekâ girdileri hakkında bilgi toplayabilme
            </p>
          </div>
          <span className="hidden sm:inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white">
            4 Süreç Bileşeni
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((st, idx) => (
            <div
              key={st.code}
              className="flex flex-col justify-between rounded-2xl border-2 p-5"
              style={{ borderColor: st.color, backgroundColor: st.bg }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-lg font-black text-white"
                  style={{ backgroundColor: st.color }}
                >
                  {st.code}
                </span>
                <span className="text-xs font-extrabold text-slate-500">Adım {idx + 1}</span>
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-black text-slate-900">{st.title}</h3>
                <p className="mt-2 text-sm font-medium text-slate-700 leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
