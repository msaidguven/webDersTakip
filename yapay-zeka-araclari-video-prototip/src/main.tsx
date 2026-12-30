import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { VIDEO_INFO } from './videoData';
import { VideoPlayer } from './components/VideoPlayer';

const App: React.FC = () => {
  return (
    <main className="app-shell">
      <header className="top-meta">
        <div className="top-brand">
          <div className="top-dot" />
          <div>
            <div className="top-title">
              {VIDEO_INFO.title} — {VIDEO_INFO.subtitle}
            </div>
            <div className="top-sub">
              {VIDEO_INFO.grade} · {VIDEO_INFO.subject} · {VIDEO_INFO.unit}
            </div>
          </div>
        </div>
        <div className="top-badges">
          <span className="pill pill-accent">BTY.6.5.2</span>
          <span className="pill">İzole Animasyon Prototipi</span>
        </div>
      </header>

      <VideoPlayer />
    </main>
  );
};

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
