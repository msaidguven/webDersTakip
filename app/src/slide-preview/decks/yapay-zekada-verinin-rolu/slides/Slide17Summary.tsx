import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const GROUPS = [
  {
    title: '1. Temel Yapı Taşları',
    color: '#2563eb',
    bg: '#eff6ff',
    items: [
      { term: 'Yapay Zekâ', desc: 'Verilerden öğrenebilen ve karar verebilen yazılım sistemleridir.' },
      { term: 'Girdi', desc: 'Öğrenme ve çalışma için sisteme aktarılan her türlü veridir.' },
      { term: 'Veri', desc: 'Sisteme yüklenerek işlenen ham bilgilerdir.' },
      { term: 'Etiketleme', desc: 'Verilerin doğru sınıflandırılması için tanımlanmasıdır.' },
    ],
  },
  {
    title: '2. Güvenilirlik & Girdi Türleri',
    color: '#7c3aed',
    bg: '#f5f3ff',
    items: [
      { term: 'Doğrulama', desc: 'Verilerin bilimsel ve resmî kaynaklardan teyit edilmesidir.' },
      { term: 'Eğitim Veri Seti', desc: 'Öğrenme sürecinde kullanılan verilerin tamamıdır.' },
      { term: 'Metin Girdisi', desc: 'Yazılı cümleler, sorular ve komutlardır.' },
      { term: 'Görsel Girdisi', desc: 'Fotoğraf, resim ve kamera görüntüleridir.' },
    ],
  },
  {
    title: '3. Ölçüm, Bilgi & Grafikler',
    color: '#059669',
    bg: '#ecfdf5',
    items: [
      { term: 'Sensör Bilgisi', desc: 'Sıcaklık, nem ve hareket gibi ölçüm girdileridir.' },
      { term: 'Nesnel Bilgi', desc: 'Kanıtlanabilir ve kişiden bağımsız doğrulanmış bilgidir.' },
      { term: 'Sütun Grafiği', desc: 'Kategorilerin miktarını karşılaştırıp eksiği gösterir.' },
      { term: 'Pasta Grafiği', desc: 'Kategorilerin bütün içindeki oranını ve dengesini gösterir.' },
    ],
  },
];

export default function Slide17Summary(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="Konu Özeti · 12 Kavram">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {GROUPS.map((grp) => (
          <div
            key={grp.title}
            className="rounded-2xl border-2 p-3"
            style={{ borderColor: grp.color, backgroundColor: grp.bg }}
          >
            <div
              className="mb-2 rounded-lg px-3 py-1 text-xs font-black text-white"
              style={{ backgroundColor: grp.color }}
            >
              {grp.title}
            </div>
            <div className="space-y-1.5">
              {grp.items.map((item) => (
                <div key={item.term} className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5">
                  <p className="text-xs font-black text-slate-900">{item.term}</p>
                  <p className="text-[11px] font-medium text-slate-600 leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
