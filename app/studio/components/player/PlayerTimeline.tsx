'use client';
import React, { useCallback, useRef, useState } from 'react';
import { formatPlayerTime } from './timelineAdapter';
import type { PlayerBookmarkItem, PlayerSceneItem } from './types';

interface PlayerTimelineProps {
  currentSec: number;
  totalDurationSec: number;
  scenes: PlayerSceneItem[];
  bookmarks: PlayerBookmarkItem[];
  onSeekSec: (sec: number) => void;
}

export const PlayerTimeline: React.FC<PlayerTimelineProps> = ({
  currentSec,
  totalDurationSec,
  scenes,
  bookmarks,
  onSeekSec,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [hoverSec, setHoverSec] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState<number>(0);

  const safeTotal = Math.max(0.1, totalDurationSec);
  const progressPct = Math.max(0, Math.min(100, (currentSec / safeTotal) * 100));

  const computeSecFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return { sec: 0, pct: 0 };
      const rect = el.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      return {
        sec: ratio * safeTotal,
        pct: ratio * 100,
      };
    },
    [safeTotal]
  );

  const hoveredScene =
    hoverSec !== null
      ? scenes.find((s) => hoverSec >= s.startSec && hoverSec < s.endSec) ||
        scenes[scenes.length - 1]
      : null;

  return (
    <div className="relative w-full select-none py-0.5">
      {/* Hover preview tooltip */}
      {hoverSec !== null && (
        <div
          style={{ left: `${Math.max(8, Math.min(92, hoverPercent))}%` }}
          className="pointer-events-none absolute -top-11 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-slate-950/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xl"
        >
          <span className="font-mono text-cyan-300">{formatPlayerTime(hoverSec)}</span>
          {hoveredScene && (
            <span className="ml-1.5 text-slate-300">· {hoveredScene.title}</span>
          )}
        </div>
      )}

      {/* Interactive Scrub Track */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Video zaman çizelgesi"
        aria-valuemin={0}
        aria-valuemax={Math.round(safeTotal)}
        aria-valuenow={Math.round(currentSec)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          const { sec } = computeSecFromClientX(e.clientX);
          onSeekSec(sec);
        }}
        onPointerMove={(e) => {
          const { sec, pct } = computeSecFromClientX(e.clientX);
          setHoverSec(sec);
          setHoverPercent(pct);
          if (e.buttons === 1) {
            onSeekSec(sec);
          }
        }}
        onPointerLeave={() => setHoverSec(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            onSeekSec(Math.min(safeTotal, currentSec + 5));
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            onSeekSec(Math.max(0, currentSec - 5));
          }
        }}
        className="group relative flex h-5 cursor-pointer items-center touch-none"
      >
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/25 transition-all group-hover:h-2.5">
          {/* Played progress */}
          <div
            style={{ width: `${progressPct}%` }}
            className="absolute inset-y-0 left-0 rounded-full bg-cyan-400"
          />

          {/* Scene segment dividers */}
          {scenes.slice(1).map((scene) => {
            const leftPct = Math.max(0.5, Math.min(99.5, (scene.startSec / safeTotal) * 100));
            return (
              <span
                key={scene.id}
                style={{ left: `${leftPct}%` }}
                title={`${formatPlayerTime(scene.startSec)} · ${scene.title}`}
                className="absolute inset-y-0 w-0.5 bg-slate-950/90"
              />
            );
          })}
        </div>

        {/* Concept / Bookmark markers */}
        {bookmarks.slice(0, 24).map((bm) => {
          const leftPct = Math.max(1, Math.min(99, (bm.timeSec / safeTotal) * 100));
          return (
            <span
              key={bm.id}
              style={{ left: `${leftPct}%` }}
              title={`${formatPlayerTime(bm.timeSec)} · ${bm.label}`}
              className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-950 bg-amber-400 opacity-85"
            />
          );
        })}

        {/* Scrub Thumb */}
        <span
          style={{ left: `${progressPct}%` }}
          className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-cyan-400 shadow-md transition-transform group-hover:scale-125"
        />
      </div>
    </div>
  );
};
