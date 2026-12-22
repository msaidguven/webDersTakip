import React from 'react';
import type { CustomSlideProps } from '../../types';

interface SlideFrameProps extends CustomSlideProps {
  badge?: string;
  children: React.ReactNode;
}

export default function SlideFrame({
  slide,
  index,
  total,
  project,
  badge,
  children,
}: SlideFrameProps) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#f8fafc] text-slate-900">
      <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: slide.accentColor }} />

      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white"
              style={{ backgroundColor: slide.accentColor }}
            >
              {badge || `${index + 1}. Slayt`}
            </span>
            <span className="truncate text-[11px] font-semibold text-slate-500">
              {project.gradeLabel} · {project.subjectLabel} · {project.unitLabel}
            </span>
          </div>
          <h2 className="mt-0.5 truncate text-lg sm:text-xl font-black tracking-tight text-slate-900">
            {slide.title}
          </h2>
        </div>

        {slide.subtitle && (
          <p className="hidden lg:block max-w-[340px] text-right text-xs font-semibold text-slate-500 leading-snug">
            {slide.subtitle}
          </p>
        )}
      </header>

      {/* İçerik dikeyde ortalanır ve taşmayı önlemek için doğal yüksekliğini aşmaz */}
      <main className="flex flex-1 min-h-0 flex-col justify-center overflow-hidden px-6 py-3">
        <div className="w-full">{children}</div>
      </main>

      <footer className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-white px-6 py-1.5 text-[11px] font-semibold text-slate-500">
        <span className="truncate">{project.topicTitle} · {slide.learningObjective}</span>
        <span className="shrink-0 tabular-nums font-bold text-slate-700">
          {index + 1} / {total}
        </span>
      </footer>
    </div>
  );
}
