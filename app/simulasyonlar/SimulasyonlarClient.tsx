'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { MonitorPlay, Play } from 'lucide-react';
import { SIMULATION_CATALOG, type SimulationCatalogVariant } from '@/app/src/lib/topicSimulations';

const SimulationModal = dynamic(() => import('@/app/src/components/SimulationModal'), { ssr: false });

export default function SimulasyonlarClient() {
  const [active, setActive] = useState<{ title: string; variant: SimulationCatalogVariant } | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
          Etkileşimli Laboratuvar
        </span>
        <h1 className="mt-3 text-2xl font-black tracking-tight text-default sm:text-3xl">
          Etkileşimli Simülasyonlar ve Araçlar
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Derslere ve sınıf seviyelerine özel hazırlanmış uygulamalı simülasyonları doğrudan tarayıcında deneyebilir, görev kontrolleriyle öğrendiklerini pekiştirebilirsin.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {SIMULATION_CATALOG.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--edge)] bg-[var(--panel-solid)] p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.6875rem] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {item.lesson}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-black text-default">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.variants.map((v) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setActive({ title: item.title, variant: v })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/80 px-3 py-2 text-xs font-black text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {active && (
        <SimulationModal
          title={active.title}
          subtitle={active.variant.label}
          src={active.variant.src}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
}
