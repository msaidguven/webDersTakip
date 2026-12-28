'use client';

import React from 'react';
import { CheckCircle2, FolderCheck, Keyboard, Save, SlidersHorizontal } from 'lucide-react';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  asset,
  CueReveal,
  PresentationAppMockup,
  PresentationStage,
  SP_COLORS,
  useSceneSfx,
} from './shared';

export const InterfaceOverviewScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const frameReached = hasReachedCue(props, 'ekran bölümlerine arayüz denir', 0.25);
  const partsReached = hasReachedCue(props, 'arayüzünü tanımak', 0.52);
  const fastReached = hasReachedCue(props, 'daha hızlı hazırlayabiliriz', 0.76);

  useSceneSfx(frameReached, isPlaying, 'pop', 0.18);

  const highlight = fastReached
    ? 'workspace'
    : partsReached
      ? 'ribbon'
      : frameReached
        ? 'slides'
        : 'none';

  return (
    <PresentationStage
      ariaLabel="Programın Ekranını Tanıyalım"
      title="Programın Ekranını Tanıyalım"
      tag="Arayüz"
      caption="Arayüz = Programın Çalışma Ekranı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[126px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-9 min-h-0">
          <PresentationAppMockup
            activeTab={fastReached ? 'Ekle' : 'Giriş'}
            highlightRegion={highlight}
            pointerPos={fastReached ? { x: 260, y: 66 } : { x: 520, y: 240 }}
            pointerClicking={fastReached}
            slideContent={
              <div className="w-full h-full p-6 flex items-center justify-between gap-4 bg-white">
                <div>
                  <div className="text-[13px] font-extrabold uppercase text-sky-700">
                    Çalışma Ekranı
                  </div>
                  <div className="text-[28px] font-black text-slate-900 mt-1">Güneş Sistemi</div>
                  <div className="text-[15px] font-semibold text-slate-600 mt-1">
                    Araçları tanımak hız kazandırır.
                  </div>
                </div>
                <div className="w-[180px] h-[180px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                  <img
                    src={asset('solar-system.jpg')}
                    alt="Güneş Sistemi"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            }
          />
        </div>

        <div className="col-span-3 flex flex-col justify-center gap-3">
          <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-sm">
            <div className="text-[16px] font-black text-slate-900">1. Menü Şeridi</div>
            <div className="text-[14px] font-semibold text-slate-600">Üst araç sekmeleri</div>
          </div>
          <CueReveal visible={frameReached}>
            <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="text-[16px] font-black text-slate-900">2. Slayt Paneli</div>
              <div className="text-[14px] font-semibold text-slate-600">Sol sayfa listesi</div>
            </div>
          </CueReveal>
          <CueReveal visible={partsReached}>
            <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="text-[16px] font-black text-slate-900">3. Çalışma Alanı</div>
              <div className="text-[14px] font-semibold text-slate-600">Orta düzenleme alanı</div>
            </div>
          </CueReveal>
          <CueReveal visible={fastReached}>
            <div className="rounded-xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[16px] font-black text-sky-900">4. Durum Çubuğu</div>
              <div className="text-[14px] font-semibold text-sky-800">Alt bilgi ve yakınlaştırma</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const InterfaceToolbarAndPanelScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const tabsReached = hasReachedCue(props, 'Giriş, Ekle, Tasarım ve Animasyonlar', 0.12);
  const ribbonReached = hasReachedCue(props, 'menü şeridi denir', 0.32);
  const toolsReached = hasReachedCue(props, 'farklı araçlara ulaşabiliriz', 0.48);
  const panelReached = hasReachedCue(props, 'slayt paneli bulunur', 0.68);
  const thumbsReached = hasReachedCue(props, 'küçük resimler hâlinde', 0.84);

  useSceneSfx(panelReached, isPlaying, 'tick', 0.18);

  const activeTab = toolsReached ? 'Ekle' : tabsReached ? 'Tasarım' : 'Giriş';
  const highlight = panelReached ? 'slides' : ribbonReached || tabsReached ? 'ribbon' : 'none';

  return (
    <PresentationStage
      ariaLabel="Araçlar ve Slaytlar Nerede?"
      title="Araçlar ve Slaytlar Nerede?"
      tag="Menü Şeridi & Panel"
      caption="Menü Şeridi (Üst)  •  Slayt Paneli (Sol)"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[126px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-9 min-h-0">
          <PresentationAppMockup
            activeTab={activeTab}
            showRibbonTools={toolsReached}
            highlightRegion={highlight}
            activeSlideIndex={thumbsReached ? 1 : 0}
            pointerPos={panelReached ? { x: 96, y: 210 } : { x: 185, y: 66 }}
            pointerClicking={toolsReached || thumbsReached}
            slideContent={
              <div className="w-full h-full p-6 flex flex-col justify-center bg-white">
                <div className="text-[13px] font-extrabold uppercase text-sky-700">
                  {panelReached ? 'Seçili Slayt Önizlemesi' : 'Aktif Sekme Araçları'}
                </div>
                <div className="text-[28px] font-black text-slate-900 mt-1">
                  {thumbsReached ? '2. Gezegenler' : '1. Güneş Sistemi'}
                </div>
                <div className="text-[16px] font-semibold text-slate-600 mt-2">
                  {panelReached
                    ? 'Sol panelden slaytlar arasında tek tıkla geçiş yapılır.'
                    : 'Sekmeler ilgili araç gruplarını açar.'}
                </div>
              </div>
            }
          />
        </div>

        <div className="col-span-3 flex flex-col justify-center gap-4">
          <div
            className="rounded-2xl bg-white border-2 p-4 shadow-sm transition-colors"
            style={{ borderColor: ribbonReached ? SP_COLORS.accent : '#CBD5E1' }}
          >
            <div className="text-[13px] font-extrabold uppercase text-sky-700">Üst Bölüm</div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">Menü Şeridi</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">
              Giriş, Ekle, Tasarım ve Animasyonlar sekmelerini taşır.
            </div>
          </div>

          <CueReveal visible={panelReached}>
            <div className="rounded-2xl bg-white border-2 border-indigo-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase text-indigo-700">Sol Bölüm</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Slayt Paneli</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">
                Slaytları küçük resimler hâlinde ve sırayla gösterir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const InterfaceWorkspaceStatusScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const workReached = hasReachedCue(props, 'çalışma alanıdır', 0.1);
  const contentReached = hasReachedCue(props, 'başlıkları yazabilir ve görselleri yerleştirebiliriz', 0.3);
  const notesReached = hasReachedCue(props, 'konuşmacı notları bölümü', 0.54);
  const noteTextReached = hasReachedCue(props, 'hatırlamak istediğimiz bilgileri', 0.68);
  const statusReached = hasReachedCue(props, 'durum çubuğu', 0.84);
  const zoomP = cueProgress(props, 'durum çubuğu', 0.84, 0.98, 1.2);

  useSceneSfx(notesReached, isPlaying, 'tick', 0.16);

  const highlight = statusReached
    ? 'status'
    : notesReached
      ? 'notes'
      : workReached
        ? 'workspace'
        : 'none';

  return (
    <PresentationStage
      ariaLabel="Slayt Nerede Düzenlenir?"
      title="Slayt Nerede Düzenlenir?"
      tag="Çalışma Alanı & Durum"
      caption="Çalışma Alanı • Konuşmacı Notları • Durum Çubuğu"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[126px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-9 min-h-0">
          <PresentationAppMockup
            activeTab="Giriş"
            highlightRegion={highlight}
            activeSlideIndex={2}
            showNotes
            notesText={
              noteTextReached
                ? 'Hatırlatma: Dünya üzerindeki su ve atmosferi sınıf örneğiyle anlat.'
                : 'Konuşmacı notları buraya yazılır...'
            }
            zoomPercent={Math.round(lerp(100, 125, zoomP))}
            slideContent={
              <div className="w-full h-full p-6 flex items-center justify-between gap-4 bg-white">
                <div>
                  <div className="text-[13px] font-extrabold uppercase text-sky-700">
                    Çalışma Alanı
                  </div>
                  <div className="text-[28px] font-black text-slate-900 mt-1">
                    {contentReached ? 'Dünya’nın Özellikleri' : 'Boş Slayt'}
                  </div>
                  <div className="text-[15px] font-semibold text-slate-600 mt-1">
                    {contentReached
                      ? 'Su, oksijen ve yaşam'
                      : 'Başlık ve görsel bu alana eklenir.'}
                  </div>
                </div>
                {contentReached && (
                  <div className="w-[170px] h-[170px] shrink-0 rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                    <img
                      src={asset('earth-apollo17.jpg')}
                      alt="Dünya"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
              </div>
            }
          />
        </div>

        <div className="col-span-3 flex flex-col justify-center gap-3">
          <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-sm">
            <div className="text-[16px] font-black text-slate-900">Çalışma Alanı</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-0.5">
              Seçili slaytı düzenlediğimiz orta bölüm.
            </div>
          </div>
          <CueReveal visible={notesReached}>
            <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="text-[16px] font-black text-slate-900">Konuşmacı Notları</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-0.5">
                Sunumda hatırlanacak kısa notlar.
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={statusReached}>
            <div className="rounded-xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[16px] font-black text-sky-900">
                <SlidersHorizontal className="w-4 h-4" />
                <span>Durum Çubuğu</span>
              </div>
              <div className="text-[14px] font-semibold text-sky-800 mt-0.5">
                Slayt sayısı, görünüm ve yakınlaştırma.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const ShortcutsAndSaveScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const shortcutsReached = hasReachedCue(props, 'klavye kısayollarından yararlanmak', 0.14);
  const saveIconReached = hasReachedCue(props, 'sık sık kaydetmeliyiz', 0.45);
  const ctrlSReached = hasReachedCue(props, 'kontrol ve S tuşlarına', 0.66);
  const savedReached = hasReachedCue(props, 'kaydetme işlemini', 0.82);

  useSceneSfx(savedReached, isPlaying, 'victory', 0.22);

  return (
    <PresentationStage
      ariaLabel="Çalışmanı Güvende Tut"
      title="Çalışmanı Güvende Tut"
      tag="Kısayol & Kayıt"
      caption="Ctrl + S = Kaydet"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Keyboard Shortcut Visual */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-300 shadow-sm p-6 flex flex-col items-center justify-center gap-5 h-[360px]">
          <div className="flex items-center gap-2 text-sky-800 font-extrabold text-[16px]">
            <Keyboard className="w-5 h-5" />
            <span>{shortcutsReached ? 'Hızlı Kaydetme Kısayolu' : 'Klavye Kısayolu'}</span>
          </div>

          <div className="flex items-center gap-4">
            <div
              className="px-6 py-4 rounded-2xl border-2 font-black text-[28px] shadow-sm transition-all"
              style={{
                backgroundColor: ctrlSReached ? SP_COLORS.accentSoft : '#F8FAFC',
                borderColor: ctrlSReached ? SP_COLORS.accent : '#CBD5E1',
                color: SP_COLORS.text,
                transform: ctrlSReached ? 'translateY(3px)' : 'translateY(0px)',
              }}
            >
              Ctrl
            </div>
            <span className="text-[28px] font-black text-slate-500">+</span>
            <div
              className="px-7 py-4 rounded-2xl border-2 font-black text-[28px] shadow-sm transition-all"
              style={{
                backgroundColor: ctrlSReached ? SP_COLORS.accentSoft : '#F8FAFC',
                borderColor: ctrlSReached ? SP_COLORS.accent : '#CBD5E1',
                color: SP_COLORS.text,
                transform: ctrlSReached ? 'translateY(3px)' : 'translateY(0px)',
              }}
            >
              S
            </div>
          </div>

          <div className="text-[16px] font-bold text-slate-600 text-center">
            Düzenli kaydetmek emeğinin kaybolmasını önler.
          </div>
        </div>

        {/* Right: Save Dialog -> Saved Confirmation */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-slate-300 shadow-md p-6 flex flex-col justify-between h-[360px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2 font-black text-[19px] text-slate-900">
              <Save className="w-5 h-5 text-sky-700" />
              <span>Dosyayı Kaydet</span>
            </div>
            <span
              className="px-3 py-1 rounded-full text-[13px] font-extrabold"
              style={{
                backgroundColor: savedReached
                  ? SP_COLORS.successSoft
                  : saveIconReached
                    ? SP_COLORS.warningSoft
                    : '#F1F5F9',
                color: savedReached
                  ? SP_COLORS.success
                  : saveIconReached
                    ? SP_COLORS.warning
                    : '#475569',
              }}
            >
              {savedReached ? 'Kaydedildi' : 'Hazır'}
            </span>
          </div>

          <div className="space-y-3 my-auto">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[12px] font-extrabold uppercase text-slate-500">Dosya Adı</div>
              <div className="text-[18px] font-black text-slate-900 mt-0.5">
                Gunes_Sistemi_Odevi.pptx
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center justify-between">
              <div>
                <div className="text-[12px] font-extrabold uppercase text-slate-500">Konum</div>
                <div className="text-[16px] font-bold text-slate-800">Belgeler / 5. Sınıf Bilişim</div>
              </div>
              <FolderCheck className="w-6 h-6 text-sky-700" />
            </div>
          </div>

          <CueReveal visible={savedReached}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 flex items-center gap-2.5 text-emerald-950 font-extrabold text-[16px]">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>Çalışma güvenle kaydedildi!</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </PresentationStage>
  );
};

export const TraditionalPresentationToolsScene: React.FC<PreviewSceneProps> = (props) => {
  const { thumbnail = false, isPlaying } = props;
  const pptReached = hasReachedCue(props, 'Microsoft PowerPoint', 0.28);
  const impressReached = hasReachedCue(props, 'LibreOffice Impress', 0.45);
  const slidesReached = hasReachedCue(props, 'Google Slaytlar', 0.6);
  const controlReached = hasReachedCue(props, 'ihtiyacımıza göre değiştirebiliriz', 0.78);

  useSceneSfx(slidesReached, isPlaying, 'pop', 0.18);

  const tools = [
    {
      name: 'Microsoft PowerPoint',
      desc: 'Masaüstü ve çevrim içi yaygın sunum aracı',
      logo: asset('powerpoint-logo.svg'),
      show: pptReached,
    },
    {
      name: 'LibreOffice Impress',
      desc: 'Ücretsiz ve açık kaynaklı sunum yazılımı',
      logo: asset('libreoffice-impress-logo.svg'),
      show: impressReached,
    },
    {
      name: 'Google Slaytlar',
      desc: 'Tarayıcı üzerinden ortak çalışma destekli araç',
      logo: asset('google-slides-logo.svg'),
      show: slidesReached,
    },
  ];

  return (
    <PresentationStage
      ariaLabel="Sunumu Kendin Tasarla"
      title="Sunumu Kendin Tasarla"
      tag="Geleneksel Programlar"
      caption="PowerPoint • LibreOffice Impress • Google Slaytlar"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[128px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: User-Designed Slide */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-5 flex flex-col justify-between overflow-hidden">
          <div className="text-[13px] font-extrabold uppercase text-sky-700">
            Kullanıcı Denetimi
          </div>
          <div>
            <div className="text-[26px] font-black text-slate-900">Kendi Tasarımını Kur</div>
            <p className="text-[16px] font-semibold text-slate-700 mt-2">
              {controlReached
                ? 'Renk, yazı tipi, görsel ve düzeni ihtiyacına göre seç.'
                : 'Slayt düzeni ve içerik kullanıcı tarafından oluşturulur.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {['Renk Paleti', 'Yazı Tipi', 'Görsel Yerleşimi', 'Slayt Düzeni'].map((item) => (
              <div
                key={item}
                className="px-3 py-2 rounded-lg bg-sky-50 border border-sky-200 text-[14px] font-bold text-sky-950"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right: 3 Official Software Cards */}
        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          {tools.map((t) => (
            <CueReveal key={t.name} visible={t.show}>
              <div className="rounded-2xl bg-white border border-slate-300 shadow-sm px-5 py-4 flex items-center gap-5">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
                  <img src={t.logo} alt={t.name} className="w-full h-full object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="text-[20px] font-black text-slate-900">{t.name}</div>
                  <div className="text-[15px] font-semibold text-slate-600">{t.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </PresentationStage>
  );
};
