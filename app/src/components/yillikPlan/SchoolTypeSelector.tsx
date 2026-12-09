'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const SUBJECTS = [
  { slug: 'cografya', label: 'Coğrafya' },
  { slug: 'biyoloji', label: 'Biyoloji' },
  { slug: 'fizik', label: 'Fizik' },
  { slug: 'kimya', label: 'Kimya' },
];

const SCHOOL_TYPES = [
  { slug: 'anadolu-lisesi', label: 'Anadolu Lisesi' },
  { slug: 'fen-lisesi', label: 'Fen Lisesi' },
  { slug: 'sosyal-bilimler-lisesi', label: 'Sosyal Bilimler Lisesi' },
];

export function SchoolTypeSelector() {
  const router = useRouter();
  const [subject, setSubject] = useState('cografya');
  const [grade, setGrade] = useState('9');
  const [schoolType, setSchoolType] = useState('anadolu-lisesi');

  useEffect(() => {
    const saved = localStorage.getItem('yillik-plan-school-type');
    if (saved) queueMicrotask(() => setSchoolType(saved));
  }, []);

  function openPlan() {
    localStorage.setItem('yillik-plan-school-type', schoolType);
    router.push(`/yillik-plan/${subject}/${grade}-sinif/${schoolType}`);
  }

  return (
    <div className="mt-5 flex flex-wrap items-end gap-3 rounded-2xl border border-default bg-surface p-4">
      <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
        Ders
        <select
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          className="h-10 rounded-xl border border-default bg-background px-3 text-sm text-default"
        >
          {SUBJECTS.map((option) => (
            <option key={option.slug} value={option.slug}>{option.label}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
        Sınıf
        <select
          value={grade}
          onChange={(event) => setGrade(event.target.value)}
          className="h-10 rounded-xl border border-default bg-background px-3 text-sm text-default"
        >
          {[9, 10, 11, 12].map((value) => (
            <option key={value} value={value}>{value}. Sınıf</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-xs font-bold text-muted-foreground">
        Okul türü
        <select
          value={schoolType}
          onChange={(event) => setSchoolType(event.target.value)}
          className="h-10 rounded-xl border border-default bg-background px-3 text-sm text-default"
        >
          {SCHOOL_TYPES.map((option) => (
            <option key={option.slug} value={option.slug}>{option.label}</option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={openPlan}
        className="h-10 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white"
      >
        Planı göster
      </button>
    </div>
  );
}
