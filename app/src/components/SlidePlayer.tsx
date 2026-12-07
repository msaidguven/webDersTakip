'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, Clock, ListChecks, Maximize2, MonitorPlay, PartyPopper, Ruler, Trophy, X, ZoomIn } from 'lucide-react';
import { sanitizeMathSvg } from '@/app/src/lib/sanitizeSvg';
import type { SlideDeck, SlideKind } from '@/app/src/lib/topicSlideDeck';
import { resolveTopicSimulation } from '@/app/src/lib/topicSimulations';
import { trackContentEvent } from '@/app/src/lib/contentUsage';
import { ClassroomSlideView, RichSlideText, revealStepsLeft } from '@/app/src/components/SlideKindViews';
import {
  SMART_VISUAL_LABELS,
  SmartSlideVisual,
  type SmartVisualKind,
  type SmartVisualSpec,
} from '@/app/src/components/slideVisuals/SmartSlideVisuals';
import { useViewportRemScale } from '@/app/src/hooks/useViewportRemScale';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import {
  SLIDE_ACCENTS as ACCENTS,
  NAV_BTN_CLASS,
  PLAYER_BADGE_CLASS,
  PLAYER_NAV_ROW_CLASS,
  PLAYER_TOP_BAR_CLASS,
  PlayerEyebrow,
  FontScaleControl,
  OverlayWindowButtons,
  PlayerFrame,
  useFullscreen,
  useSwipe,
} from '@/app/src/components/questionPlayer/QuestionPlayerParts';

// Renk paleti, yazı büyütme ve çerçeve test oynatıcısıyla ORTAK — bkz. questionPlayer/QuestionPlayerParts.tsx.

const SLIDE_KIND_LABELS: Record<SlideKind, string> = {
  cover: 'Kapak',
  objectives: 'Kazanımlar',
  concepts: 'Kavramlar',
  section: 'Konu',
  activity: 'Etkinlik',
  summary: 'Özet',
  discussion: 'Tartışma',
};

type SlidePlayerProps = {
  deck: SlideDeck;
  // Konu değişince sunum baştan başlasın diye (gömülü oynatıcıda deck prop'u değişebilir).
  topicId: number;
  // Sunum sonundaki "Soruları Çöz" ve üst çubuktaki "Sorulara Geç": konunun standart testini açar
  // (2026-10-23 birleştirme — sorular artık burada değil, her yerdeki AYNI test oynatıcısında çözülüyor;
  // misafirde GuestTopicTest, üyede kavrama testi). Verilmezse (ör. admin önizlemesi) soru adımı yok.
  onStartTest?: () => void;
  // 'overlay' (varsayılan): tam ekranı kaplayan, karartılmış arka planlı sunum modu (Escape/X
  // ile kapanır). 'embedded': ders sayfasına gömülü, normal sayfa akışında bir kart — kapatma
  // yok, sağ üstte sadece "tam ekranda aç" (onExpand) butonu var.
  variant?: 'overlay' | 'embedded';
  onClose?: () => void;
  onExpand?: () => void;
};

export default function SlidePlayer({ deck, topicId, onStartTest, variant = 'overlay', onClose, onExpand }: SlidePlayerProps) {
  const [index, setIndex] = useState(0);
  // Bir "section" slaydına ilk girildiğinde madde listesi tek seferde değil, ok tuşuna/
  // "İleri"ye her basışta bir madde daha açılarak (kademeli) gösterilir — öğretmenin sınıfta
  // konuşma temposuna uysun, öğrenci kendi başına çalışırken de adım adım özümsesin diye.
  const [revealedCount, setRevealedCount] = useState(1);
  // Görsel (img) ile diyagram (ham SVG markup) farklı şekilde render edildiği için (biri
  // <img src>, diğeri dangerouslySetInnerHTML) lightbox'ın ikisini de büyütebilmesi için tip
  // ayrımı gerekiyor.
  const [lightbox, setLightbox] = useState<{ kind: 'image'; src: string } | { kind: 'svg'; html: string } | null>(null);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [manualTool, setManualTool] = useState<SmartVisualKind | null>(null);
  const [simOpen, setSimOpen] = useState(false);
  const [visualTab, setVisualTab] = useState<'image' | 'svg'>('image');
  const [fontScale, setFontScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen(containerRef);

  // Slaytlar bitince ('outro') tebrik ekranı; oradan "Soruları Çöz" konunun testini açar (onStartTest).
  const [phase, setPhase] = useState<'slides' | 'outro'>('slides');
  const [prevTopicId, setPrevTopicId] = useState(topicId);
  // Deck/konu değişince (embedded SlidePlayer sayfada sabit kalıp deck prop'u değiştiği için)
  // her şeyi baştan başlat — aksi halde önceki konunun ortasında kalınırdı.
  if (topicId !== prevTopicId) {
    setPrevTopicId(topicId);
    setIndex(0);
    setRevealedCount(1);
    setPhase('slides');
    setOutlineOpen(false);
    setToolsOpen(false);
    setManualTool(null);
    setSimOpen(false);
    setVisualTab('image');
  }

  // Kullanım ölçümü (admin anasayfası "Slayt ve sesli anlatım kullanımı"): açılış ve sonuna kadar gelme.
  useEffect(() => {
    trackContentEvent('slides_open', topicId);
  }, [topicId]);
  useEffect(() => {
    if (phase === 'outro') trackContentEvent('slides_finish', topicId);
  }, [phase, topicId]);

  const total = deck.slides.length;
  const slide = deck.slides[index];
  // İpucu kutusu son ALT BAŞLIK slaydında — artık sunum özet/tartışma slaytlarıyla bitiyor.
  const lastSectionIndex = deck.slides.findLastIndex((sl) => sl.kind === 'section');
  const showTip = phase === 'slides' && index === lastSectionIndex && !!deck.tip?.content;
  const accent = ACCENTS[index % ACCENTS.length];
  const bulletsLeft = phase === 'slides' ? revealStepsLeft(slide, revealedCount) : 0;


  const goPrev = useCallback(() => {
    setOutlineOpen(false);
    if (phase === 'outro') {
      setPhase('slides');
      return;
    }
    setIndex((i) => Math.max(0, i - 1));
    setRevealedCount(1);
    setVisualTab('image');
  }, [phase]);

  const goNext = useCallback(() => {
    setOutlineOpen(false);
    if (phase === 'outro') {
      onStartTest?.();
      return;
    }
    if (bulletsLeft > 0) {
      setRevealedCount((c) => c + 1);
      return;
    }
    if (index < total - 1) {
      setIndex((i) => i + 1);
      setRevealedCount(1);
      setVisualTab('image');
      return;
    }
    setPhase('outro');
  }, [phase, bulletsLeft, index, total, onStartTest]);

  const jumpTo = useCallback((i: number) => {
    setPhase('slides');
    setIndex(i);
    setRevealedCount(1);
    setVisualTab('image');
    setOutlineOpen(false);
  }, []);

  // Kilitli (henüz açılmamış) bir maddeye tıklayınca o maddeye kadar hepsini aç — "İleri"ye
  // art arda basmak yerine öğretmen/öğrenci istediği maddeye doğrudan atlayabilsin.
  const revealUpTo = useCallback((bulletIndex: number) => {
    setRevealedCount((c) => Math.max(c, bulletIndex + 1));
  }, []);
  // Sınıf-içi slayt görünümleri (SlideKindViews) doğrudan hedef revealedCount'u veriyor.
  const revealToStep = useCallback((step: number) => {
    setRevealedCount((c) => Math.max(c, step));
  }, []);

  // Eskiden kaydırma (swipe) bir slaytın KALAN TÜM maddelerini birden açıyordu ("bu slaytla
  // işim bitti, sıradakine geç" niyeti) — ama mobilde artık her adımda TEK madde tam ekran
  // gösteriliyor (kullanıcının 2026-09-22 isteği), bu yüzden swipe da tıklama/"İleri" ile
  // AYNI tek-adım mantığına (goNext) bağlandı; aksi halde bir kaydırma mobildeki tüm madde
  // sayfalarını atlayıp doğrudan slaydın sonuna zıplardı.
  const { onTouchStart: handleTouchStart, onTouchEnd: handleTouchEnd } = useSwipe(goNext, goPrev, !!lightbox || simOpen);

  const isOverlay = variant === 'overlay';
  // Tam ekranda her şey ekran boyutuna orantılı büyür (akıllı tahta); sayfaya gömülü kartta değil.
  useViewportRemScale(isOverlay);

  // Üst çubuktaki küçük rozetler (%büyütme, D:/Y:, sayfa sayacı) +/- ile birlikte büyüsün diye
  // — eskiden sabit [9-11px] kalıyorlardı, metin kocaman olunca orantısız kalıyordu
  // (kullanıcının 2026-09-21 isteği).
  const smallBadgeStyle = useCallback(
    // rem: tam ekranda kök yazı boyutu ekrana göre büyüdüğünde (useViewportRemScale) rozetler de büyüsün.
    (basePx: number) => (fontScale !== 1 ? { fontSize: `${(basePx / 16) * fontScale}rem` } : undefined),
    [fontScale]
  );

  // Slayt (özet/kapak/tebrik) metinleri de eskiden `zoom` ile büyütülüyordu — ama zoom kutunun
  // TAMAMINI (görsel kutusu, boşluklar, sabit yükseklikli satır) büyüttüğü için, kart sabit
  // 16:9 boyda kalınca içerik card'ın dışına taşıp kırpılıyor, satırlar/görsel üst üste
  // biniyordu ("çok saçma bir şekil" — kullanıcının 2026-09-21 şikayeti). Artık test
  // oynatıcısındaki gibi SADECE metin font-size'ı (+ orantılı line-height) büyüyor, görsel kutusu ve
  // dolgular sabit kalıyor; madde listesi de taştığında kırpılmak yerine kendi içinde kayabiliyor
  // (bkz. aşağıdaki overflow-y-auto).
  const slideTextStyle = useCallback(
    (baseRem: number, lineHeight = 1.3) => (fontScale !== 1 ? { fontSize: `${baseRem * fontScale}rem`, lineHeight } : undefined),
    [fontScale]
  );

  // Klavye kısayolları (ok tuşları/boşluk/Escape) sadece overlay (tam ekran modal) modunda
  // global window listener'ı ile çalışır. Embedded (sayfaya gömülü) modda bunu global
  // dinlersek, sayfadaki bir arama kutusuna yazarken ya da başka bir formda boşluk/ok tuşuna
  // basıldığında slaytlar da kayardı — bu yüzden embedded'da klavye kısayolu yok, sadece
  // buton/tıklama ile ilerleniyor.
  useEffect(() => {
    if (!isOverlay) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightbox) return; // ayrı bir click-outside/X ile kapanıyor, aşağıda ele alınıyor
        if (simOpen) {
          setSimOpen(false);
          return;
        }
        // Tam ekrandaysak Escape'i tarayıcı zaten fullscreen'den çıkmak için kullanır —
        // sunumu da kapatırsak öğretmen tek Escape'te hem tam ekrandan hem sunumdan çıkar,
        // bu şaşırtıcı olur. Sadece tam ekran değilken sunumu kapat.
        if (!document.fullscreenElement) onClose?.();
      } else if (simOpen) {
        return;
      } else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight' || e.key === ' ') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOverlay, onClose, goPrev, goNext, lightbox, simOpen]);

  useDismissOnBack(Boolean(lightbox), () => setLightbox(null));
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);


  const cleanSvg = useMemo(() => (slide.diagramSvg ? sanitizeMathSvg(slide.diagramSvg) : null), [slide.diagramSvg]);
  const isMathDeck = useMemo(() => deck.eyebrowText.toLocaleLowerCase('tr-TR').includes('matematik'), [deck.eyebrowText]);
  const simulation = useMemo(
    () => resolveTopicSimulation({ topicId, topicTitle: deck.topicTitle, eyebrowText: deck.eyebrowText }),
    [topicId, deck.topicTitle, deck.eyebrowText],
  );
  const manualSmartSpec: SmartVisualSpec | null = useMemo(() => {
    if (!manualTool) return null;
    if (manualTool === 'fraction') return { kind: 'fraction', num: 3, den: 4 };
    if (manualTool === 'numberLine') return { kind: 'numberLine', focus: 2, min: -6, max: 6 };
    return { kind: 'angle', degrees: 60 };
  }, [manualTool]);
  const imageOnRight = index % 2 === 0;
  const visualSrc = slide.imageUrl;

  // Mobilde kart neredeyse tüm genişliği/yüksekliği kapladığı için yarı saydam beyaz butonlar
  // beyaz kartın üstüne denk gelip kayboluyordu (kullanıcının 2026-09-21 bulduğu regresyon) —
  // hem overlay hem embedded'da koyu, opak bir varyant kullanılıyor; bu hem koyu backdrop hem
  // beyaz kart üstünde okunuyor.
  // Nokta göstergesi artık her zaman beyaz kartın İÇİNDE (eskiden overlay'de kartın altında,
  // koyu arka plan üstündeydi) — bu yüzden isOverlay'e göre değil, her zaman açık zeminde
  // okunan tonda (kullanıcının 2026-09-21 isteğiyle oklar/noktalar slayda taşındı).
  const inactiveDotColor = 'rgba(15,23,42,0.18)';

  return (
    <>
      {/* Çerçeve (karartılmış arka plan / gömülü kart, dekoratif blob'lar, renkli şerit)
          soru bankası test modalıyla ortak — bkz. PlayerFrame. */}
      <PlayerFrame
        variant={variant}
        accent={accent}
        containerRef={containerRef}
        cardKey={topicId}
        progress={phase === 'outro' ? 100 : ((index + 1) / total) * 100}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        headerResetKey={`${phase}-${index}`}
        isFullscreen={isFullscreen}
        fontScale={fontScale}
        header={
          <div className={PLAYER_TOP_BAR_CLASS}>
            <div className="min-w-0 w-full sm:w-auto">
              {deck.eyebrowText && <PlayerEyebrow text={deck.eyebrowText} accent={accent} fontScale={fontScale} />}
            </div>
            <div className="relative flex shrink-0 items-center justify-end gap-1.5">
              {phase !== 'outro' && (
                <>
                  {/* Slaytların tamamını izlemeden doğrudan teste geçmek için kısayol
                      (kullanıcının 2026-09-22 "ayrı bir sekme olsa iyi olmaz mı" isteği). */}
                  {onStartTest && (
                    <button
                      type="button"
                      onClick={onStartTest}
                      aria-label="Sorulara geç"
                      title="Sorulara geç"
                      className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/90 px-1.5 sm:px-2 py-1.5 text-[0.625rem] sm:text-[0.6875rem] font-black text-slate-500 shadow-sm transition-colors hover:bg-slate-100"
                    >
                      <ListChecks className="h-3.5 w-3.5 shrink-0" />
                      {/* Diğer üst çubuk rozetleri (%büyütme, D:/Y:, sayfa sayacı) +/- ile
                          büyüyor ama bu yazı unutulmuştu — sabit kalıyordu (kullanıcının
                          2026-09-22 bulduğu eksiklik). */}
                      <span className="hidden sm:inline" style={smallBadgeStyle(11)}>Sorulara Geç</span>
                    </button>
                  )}
                  <FontScaleControl fontScale={fontScale} onChange={setFontScale} badgeStyle={smallBadgeStyle(10)} />
                  {simulation && (
                    <button
                      type="button"
                      onClick={() => { setSimOpen((s) => !s); setOutlineOpen(false); setToolsOpen(false); }}
                      aria-pressed={simOpen}
                      aria-label={simOpen ? 'Slayta dön' : simulation.title}
                      title={`${simulation.title} (${simulation.subtitle})`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2 sm:px-2.5 py-1.5 text-[0.625rem] sm:text-[0.6875rem] font-black shadow-sm transition-colors ${
                        simOpen
                          ? 'border-indigo-300 bg-indigo-600 text-white hover:bg-indigo-700'
                          : 'border-indigo-200 bg-indigo-50/90 text-indigo-700 hover:bg-indigo-100'
                      }`}
                    >
                      {simOpen ? <ArrowLeft className="h-3.5 w-3.5 shrink-0" /> : <MonitorPlay className="h-3.5 w-3.5 shrink-0" />}
                      <span className="hidden sm:inline" style={smallBadgeStyle(11)}>
                        {simOpen ? 'Slayta Dön' : simulation.title}
                      </span>
                    </button>
                  )}
                  {slide.kind === 'section' && isMathDeck && !simOpen && (
                    <button
                      type="button"
                      onClick={() => { setToolsOpen((t) => !t); setOutlineOpen(false); }}
                      aria-expanded={toolsOpen}
                      aria-label="Tahta araçları"
                      title="İnteraktif tahta aracı"
                      className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[0.6875rem] font-black shadow-sm transition-colors ${
                        manualTool
                          ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white/90 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <Ruler className="h-3.5 w-3.5 shrink-0" />
                      <span className="hidden md:inline" style={smallBadgeStyle(11)}>
                        {manualTool ? SMART_VISUAL_LABELS[manualTool] : 'Araçlar'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => { setOutlineOpen((o) => !o); setToolsOpen(false); }}
                    aria-expanded={outlineOpen}
                    aria-label="Slayt içindekiler"
                    title="Slayt listesini aç"
                    className={`inline-flex items-center gap-1 text-slate-600 transition-colors hover:bg-slate-100 ${PLAYER_BADGE_CLASS}`}
                    style={smallBadgeStyle(11)}
                  >
                    <span>{index + 1}/{total}</span>
                    <ChevronDown className={`h-3 w-3 transition-transform ${outlineOpen ? 'rotate-180' : ''}`} />
                  </button>
                </>
              )}
              {isOverlay ? (
                <OverlayWindowButtons isFullscreen={isFullscreen} onToggleFullscreen={toggleFullscreen} onClose={onClose} />
              ) : (
                <button
                  type="button"
                  onClick={onExpand}
                  aria-label="Tam ekranda aç"
                  title="Tam ekranda aç"
                  className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-slate-900/60 text-white hover:bg-slate-900/80 transition-colors shadow-sm"
                >
                  <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              )}

              {toolsOpen && phase !== 'outro' && (
                <div className="absolute right-0 top-full z-40 mt-2 w-52 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md">
                  {(Object.keys(SMART_VISUAL_LABELS) as SmartVisualKind[]).map((kind) => {
                    const active = manualTool === kind;
                    return (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => {
                          setManualTool(active ? null : kind);
                          setToolsOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                          active ? 'font-black text-slate-900' : 'font-semibold text-slate-600 hover:bg-slate-100/80'
                        }`}
                        style={active ? { background: accent.soft } : undefined}
                      >
                        <span>{SMART_VISUAL_LABELS[kind]}</span>
                        {active && <span className="text-[0.625rem] font-black" style={{ color: accent.bar }}>Açık</span>}
                      </button>
                    );
                  })}
                  {manualTool && (
                    <button
                      type="button"
                      onClick={() => { setManualTool(null); setToolsOpen(false); }}
                      className="mt-1 w-full rounded-xl border-t border-slate-100 px-3 py-1.5 text-left text-[0.6875rem] font-bold text-slate-400 hover:text-slate-600"
                    >
                      Aracı kapat
                    </button>
                  )}
                </div>
              )}

              {outlineOpen && phase !== 'outro' && (
                <div className="absolute right-0 top-full z-40 mt-2 w-72 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md">
                  {deck.slides.map((sl, i) => {
                    const active = i === index;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => jumpTo(i)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                          active ? 'font-black text-slate-900' : 'font-semibold text-slate-600 hover:bg-slate-100/80'
                        }`}
                        style={active ? { background: accent.soft } : undefined}
                      >
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[0.625rem] font-black text-white"
                          style={{ background: active ? `linear-gradient(135deg, ${accent.from}, ${accent.to})` : 'rgb(148 163 184)' }}
                        >
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1 truncate">{sl.heading}</span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[0.5625rem] font-bold text-slate-500">
                          {SLIDE_KIND_LABELS[sl.kind]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        }
      >
          {/* Tek, akışta (absolute değil) üst kontrol çubuğu — küçültme/büyütme, sayfa sayacı ve
              tam ekran/kapat butonları burada birleşiyor. Eskiden bu kontroller kartın üstüne
              absolute konumlanıyordu ve dar ekranlarda alt satıra sarınca başlığın üstüne
              biniyordu (kullanıcının 2026-09-21 bulduğu regresyon) — artık normal akışta kendi
              satırını kaplıyor, başlık her zaman bunun altından başlıyor. */}
          {/* Mobilde eskiden eyebrow rozeti (sınıf · ders · ünite zinciri, tek satırda 40+
              karakter) ile sağdaki kontrol grubu AYNI satırda yan yana sıkıştırılıyordu —
              dar ekranda rozet 3-4 satıra sarınca kontroller (büyüt/küçült, sayfa sayacı,
              tam ekran, X) rozetin yanına küçük ve sıkışık kalıyordu (kullanıcının
              2026-09-24 "üst üste/sıkışık, X butonu falan olsa iyi olur" şikayeti — buton
              zaten vardı ama görünürlüğü zayıftı). Artık mobilde iki ayrı, ferah satır:
              rozet KENDİ satırında tek satıra kırpılıyor (truncate), kontroller altında tam
              genişlikte kendi satırını kaplıyor. sm+ ekranda eskisi gibi tek satır. */}
          {simOpen && simulation ? (
            <div className="flex flex-1 min-h-0 flex-col bg-slate-50">
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <MonitorPlay className="h-4 w-4 shrink-0" style={{ color: accent.bar }} />
                  <span className="truncate font-black text-slate-800">{simulation.title}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[0.6875rem] font-bold text-slate-600">
                    {simulation.subtitle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimOpen(false)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[0.6875rem] font-black text-slate-600 hover:bg-slate-100"
                >
                  <ArrowLeft className="h-3 w-3" /> Slayta Dön
                </button>
              </div>
              <iframe
                src={simulation.src}
                title={`${simulation.title} — ${simulation.subtitle}`}
                sandbox="allow-scripts allow-same-origin allow-modals"
                className="w-full flex-1 min-h-0 border-0 bg-white"
              />
            </div>
          ) : (
          <div key={`${phase}-${index}`} className="animate-slide-content-in flex flex-1 min-h-0 flex-col">
            {phase === 'outro' ? (
              <div className="relative flex flex-1 min-h-0 flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-4 text-center" style={{ background: `radial-gradient(circle at 50% 25%, ${accent.soft}90, transparent 70%)` }}>
                <div
                  className="relative z-[1] flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shadow-lg shrink-0"
                  style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
                >
                  <Trophy className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                </div>
                <h2 className="relative z-[1] text-xl sm:text-3xl font-black text-slate-800" style={slideTextStyle(1.875, 1.2)}>
                  <PartyPopper className="mr-2 inline h-5 w-5 sm:h-7 sm:w-7 text-amber-500" />
                  Tebrikler, konuyu tamamladın!
                </h2>
                <p className="relative z-[1] max-w-md text-sm sm:text-base font-medium text-slate-500" style={slideTextStyle(1, 1.4)}>
                  {deck.topicTitle} konusunu baştan sona bitirdin. Şimdi öğrendiklerini sorularla pekiştirmeye ne dersin?
                </p>
                {onStartTest && (
                  <button
                    type="button"
                    onClick={onStartTest}
                    className="relative z-[1] mt-1 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-black text-white shadow-lg transition-transform hover:scale-105"
                    style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
                  >
                    Soruları Çöz →
                  </button>
                )}
              </div>
            ) : slide.kind === 'cover' ? (
              <div
                className={`relative flex flex-1 min-h-0 items-center gap-6 overflow-y-auto px-6 sm:px-12 py-4 sm:py-2 ${
                  slide.imageUrl ? '' : 'justify-center text-center'
                }`}
                style={{ background: `radial-gradient(circle at 20% 25%, ${accent.soft}95, transparent 65%)` }}
              >
                <div className={slide.imageUrl ? 'relative z-[1] flex-1 min-w-0' : 'relative z-[1] max-w-3xl'}>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-800 leading-tight" style={slideTextStyle(1.875, 1.15)}>{slide.heading}</h1>
                  {slide.subtitle && (
                    <p className={`mt-3 text-base text-slate-500 font-medium ${slide.imageUrl ? 'max-w-xl' : 'mx-auto max-w-2xl'}`} style={slideTextStyle(1, 1.45)}>
                      {slide.subtitle}
                    </p>
                  )}
                  {deck.estimatedMinutes ? (
                    <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-black text-slate-600 shadow-sm" style={slideTextStyle(0.75, 1.3)}>
                      <Clock className="h-3.5 w-3.5" style={{ color: accent.bar }} /> Yaklaşık {deck.estimatedMinutes} dk · {total} slayt
                    </p>
                  ) : null}
                </div>
                {slide.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setLightbox({ kind: 'image', src: slide.imageUrl! })}
                    className="light group relative z-[1] hidden sm:flex h-[74%] aspect-square shrink-0 items-center justify-center rounded-2xl border bg-white p-3 shadow-md cursor-zoom-in overflow-hidden"
                    style={{ borderColor: `${accent.bar}26` }}
                  >
                    <img src={slide.imageUrl} alt={slide.heading} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                    <ZoomIn className="absolute bottom-2.5 right-2.5 h-6 w-6 rounded-md bg-black/45 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                )}
              </div>
            ) : slide.kind !== 'section' ? (
              <ClassroomSlideView slide={slide} accent={accent} revealedCount={revealedCount} onReveal={revealToStep} textStyle={slideTextStyle} />
            ) : (() => {
              const activeSmartSpec = manualSmartSpec;
              const hasVisual = Boolean(visualSrc || cleanSvg || activeSmartSpec);
              const hasBothVisuals = Boolean(!activeSmartSpec && visualSrc && cleanSvg);
              const showSvg = Boolean(cleanSvg && (!visualSrc || visualTab === 'svg'));
              const useTwoColCards = !hasVisual && slide.bullets.length >= 3;
              const recapBanner = !showTip ? (slide.recap?.warning || slide.recap?.note || null) : null;
              const isWarningBanner = !showTip && Boolean(slide.recap?.warning);
              return (
                <div className="relative flex flex-1 min-h-0 flex-col px-4 sm:px-8 pt-2 pb-4 sm:pb-6">
                  <div className="mb-3 sm:mb-4 flex shrink-0 flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg sm:text-2xl font-black tracking-tight text-slate-800" style={slideTextStyle(1.5, 1.25)}>{slide.heading}</h2>
                    {slide.recap?.tags?.length ? (
                      <div className="hidden sm:flex flex-wrap items-center gap-1.5">
                        {slide.recap.tags.map((tag, ti) => (
                          <span
                            key={ti}
                            className="rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-bold text-slate-600"
                            style={{ borderColor: `${accent.bar}30`, background: `${accent.soft}80` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className={`relative z-[1] flex flex-1 min-h-0 gap-4 sm:gap-6 ${hasVisual && !imageOnRight ? 'flex-row-reverse' : ''}`}>
                    {/* Madde listesi büyük font'ta sığmayabilir — kendi içinde dikey kayabiliyor. */}
                    <div
                      className={`hidden sm:flex flex-1 min-w-0 flex-col justify-start overflow-y-auto py-1 ${
                        useTwoColCards ? '' : hasVisual ? 'gap-2.5' : 'gap-3 max-w-4xl'
                      }`}
                    >
                      {slide.bullets.length ? (
                        <div className={useTwoColCards ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-2.5'}>
                          {slide.bullets.map((bullet, i) => {
                            const revealed = i < revealedCount;
                            const isCurrent = i === revealedCount - 1;
                            const isNextUp = i === revealedCount;
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => revealUpTo(i)}
                                disabled={revealed}
                                className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                                  revealed
                                    ? isCurrent
                                      ? 'opacity-100 translate-y-0 shadow-md'
                                      : 'opacity-90 translate-y-0 shadow-sm'
                                    : isNextUp
                                      ? 'opacity-45 cursor-pointer hover:opacity-75'
                                      : 'opacity-0 -translate-y-1.5 pointer-events-none'
                                }`}
                                style={{
                                  borderColor: revealed ? (isCurrent ? `${accent.bar}55` : `${accent.bar}24`) : 'transparent',
                                  borderLeftWidth: revealed && isCurrent ? '4px' : undefined,
                                  borderLeftColor: revealed && isCurrent ? accent.bar : undefined,
                                  background: revealed
                                    ? isCurrent
                                      ? `linear-gradient(120deg, ${accent.soft}90, white 70%)`
                                      : 'rgba(255,255,255,0.92)'
                                    : 'transparent',
                                }}
                              >
                                <span
                                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[0.6875rem] font-black text-white shadow-sm"
                                  style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
                                >
                                  {i + 1}
                                </span>
                                <span className="text-sm sm:text-[0.9375rem] font-medium text-slate-700 leading-snug" style={slideTextStyle(0.9375, 1.45)}>
                                  <RichSlideText text={bullet} accentColor={accent.bar} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-sm italic text-slate-400">İçerik özetlenemedi</p>
                      )}
                    </div>

                    {/* Mobil: her dokunuşta tek madde tam ekran odak */}
                    <div className="flex sm:hidden flex-1 min-w-0 flex-col items-center justify-center gap-4 px-2 text-center">
                      {slide.bullets.length ? (
                        (() => {
                          const i = Math.min(revealedCount - 1, slide.bullets.length - 1);
                          return (
                            <>
                              <span
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white shadow"
                                style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
                              >
                                {i + 1}
                              </span>
                              <p className="text-lg font-bold leading-snug text-slate-700" style={slideTextStyle(1.25, 1.5)}>
                                <RichSlideText text={slide.bullets[i]} accentColor={accent.bar} />
                              </p>
                              {slide.bullets.length > 1 && (
                                <span className="text-[0.6875rem] font-black uppercase tracking-wide text-slate-400">
                                  {i + 1} / {slide.bullets.length}
                                </span>
                              )}
                            </>
                          );
                        })()
                      ) : (
                        <p className="text-sm italic text-slate-400">İçerik özetlenemedi</p>
                      )}
                    </div>

                    {hasVisual && (
                      <div
                        className="hidden sm:flex w-[38%] shrink-0 flex-col rounded-2xl border bg-white shadow-sm overflow-hidden"
                        style={{ borderColor: `${accent.bar}26` }}
                      >
                        {hasBothVisuals && (
                          <div className="flex shrink-0 items-center justify-center gap-1 border-b border-slate-100 bg-slate-50/70 px-2 py-1.5">
                            <button
                              type="button"
                              onClick={() => setVisualTab('image')}
                              className={`rounded-lg px-2.5 py-1 text-[0.6875rem] font-black transition-colors ${
                                !showSvg ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                              }`}
                            >
                              Görsel
                            </button>
                            <button
                              type="button"
                              onClick={() => setVisualTab('svg')}
                              className={`rounded-lg px-2.5 py-1 text-[0.6875rem] font-black transition-colors ${
                                showSvg ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                              }`}
                            >
                              Diyagram
                            </button>
                          </div>
                        )}
                        <div className="flex flex-1 min-h-0 items-center justify-center">
                          {activeSmartSpec ? (
                            <SmartSlideVisual spec={activeSmartSpec} accent={accent} />
                          ) : showSvg && cleanSvg ? (
                            <button
                              type="button"
                              onClick={() => setLightbox({ kind: 'svg', html: cleanSvg })}
                              className="light group relative h-full w-full flex items-center justify-center bg-white p-3 cursor-zoom-in overflow-hidden"
                            >
                              <div
                                className="h-full w-full transition-transform duration-300 group-hover:scale-105 [&_svg]:h-full [&_svg]:w-full"
                                dangerouslySetInnerHTML={{ __html: cleanSvg }}
                              />
                              <ZoomIn className="absolute bottom-2.5 right-2.5 h-5 w-5 rounded-md bg-black/45 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                            </button>
                          ) : visualSrc ? (
                            <button
                              type="button"
                              onClick={() => setLightbox({ kind: 'image', src: visualSrc })}
                              className="light group relative h-full w-full flex items-center justify-center bg-white p-3 cursor-zoom-in overflow-hidden"
                            >
                              <img src={visualSrc} alt={slide.heading} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
                              <ZoomIn className="absolute bottom-2.5 right-2.5 h-5 w-5 rounded-md bg-black/45 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                  {showTip && deck.tip ? (
                    <div className="relative z-[1] mt-3 shrink-0 rounded-xl border border-[#F5C453] bg-gradient-to-r from-[#FFF7E6] to-[#FFEFC9] px-3 sm:px-4 py-2 sm:py-2.5 text-xs shadow-sm" style={slideTextStyle(0.75, 1.35)}>
                      <span className="font-black text-amber-800">💡 {deck.tip.title}: </span>
                      <span className="text-amber-900">{deck.tip.content}</span>
                    </div>
                  ) : recapBanner ? (
                    <div
                      className={`relative z-[1] mt-3 shrink-0 rounded-xl border px-3 sm:px-4 py-2 sm:py-2.5 text-xs shadow-sm ${
                        isWarningBanner
                          ? 'border-rose-200 bg-rose-50/90 text-rose-900'
                          : 'border-sky-200 bg-sky-50/90 text-sky-900'
                      }`}
                      style={slideTextStyle(0.75, 1.35)}
                    >
                      <span className="font-black">{isWarningBanner ? '⚠️ Dikkat: ' : '📌 Not: '}</span>
                      <RichSlideText text={recapBanner} />
                    </div>
                  ) : null}
                </div>
              );
            })()}
          </div>
          )}

          {/* İleri/geri okları artık ekranın kenarlarında havada değil, slaydın kendi alt
              çubuğunda — nokta göstergesiyle aynı satırda (kullanıcının 2026-09-21 isteği). */}
          {!simOpen && (
          <div className={PLAYER_NAV_ROW_CLASS}>
            <button
              type="button"
              onClick={goPrev}
              disabled={phase === 'slides' && index === 0}
              aria-label="Önceki"
              className={NAV_BTN_CLASS}
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {phase !== 'outro' ? (
              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.625rem] font-black uppercase tracking-wider text-slate-500">
                  {SLIDE_KIND_LABELS[slide.kind]}
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {deck.slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-label={`${i + 1}. slayta git`}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: i === index ? '1.75rem' : '0.5rem',
                        background: i === index ? `linear-gradient(90deg, ${accent.from}, ${accent.to})` : inactiveDotColor,
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            <button
              type="button"
              onClick={goNext}
              // 'slides' fazında son slayttan sonra "İleri" tebrik ekranına geçer; tebrik ekranında testi açar.
              disabled={phase === 'outro' && !onStartTest}
              aria-label="Sonraki"
              className={NAV_BTN_CLASS}
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
          )}
      </PlayerFrame>

      {lightbox && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-6 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          {lightbox.kind === 'image' ? (
            <img src={lightbox.src} alt="" className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
          ) : (
            <div
              className="light max-h-[85vh] w-[min(90vw,42rem)] overflow-auto rounded-lg bg-white p-6 shadow-2xl [&_svg]:h-auto [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: lightbox.html }}
            />
          )}
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Kapat"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
