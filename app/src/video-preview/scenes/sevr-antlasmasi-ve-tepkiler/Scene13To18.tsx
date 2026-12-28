'use client';

import React from 'react';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  FileWarning,
  Gavel,
  Landmark,
  Lock,
  Mic,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  easeOutBack,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnatoliaAtlasMap,
  CueCard,
  MapPin,
  MapRouteArc,
  PhotoFrame,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 13 — MEBUSAN MECLİSİ KAPATILDI */
export function SevrScene13MebusanClosure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateT = easeOutCubic(cueProgress(props, "16 Mart 1920'de", 0.04, 0.22, 0.6));
  const occT = easeOutCubic(cueProgress(props, 'İstanbul resmen işgal edildi', 0.18, 0.42, 0.7));
  const closeT = easeOutCubic(cueProgress(props, 'Mebusan Meclisi kapatıldı', 0.44, 0.7, 0.7));
  const blockT = easeOutBack(cueProgress(props, 'meclis onayı alınamadı', 0.72, 0.94, 0.7));

  useSceneSfx(closeT > 0.25, props.isPlaying, 'impact', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Mebusan Meclisi Kapatıldı" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="istanbul-isgali.jpg" alt="16 Mart 1920 İstanbul işgali" caption="16 Mart 1920 • Meclis Kapatıldı" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İstanbul'un İşgali ve Mebusan Meclisinin Kapatılması"
      eyebrow="13 • Hukuki Engel"
      title="Mebusan Meclisi Kapatıldı"
      rightTag={dateT > 0.05 ? '16 Mart 1920' : undefined}
      caption="İstanbul’un işgaliyle Mebusan Meclisi kapatıldığı için antlaşma onaylanamadı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="istanbul-isgali.jpg"
            alt="16 Mart 1920 İstanbul'un işgali sırasında Galata'da işgal birlikleri"
            badge="16 Mart 1920 • İstanbul"
            caption="İstanbul Resmen İşgal Edildi"
            zoomT={occT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={closeT > 0.05} t={closeT} className="min-h-0">
            <PhotoFrame
              file="mebusan-meclisi.jpg"
              alt="Osmanlı Mebusan Meclisi"
              badge="Meclis Kapatıldı"
              caption="Osmanlı Mebusan Meclisi Dağıtıldı"
              imgHeightClass="h-[195px]"
            />
          </CueCard>

          <CueCard visible={blockT > 0.05} t={blockT}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-rose-700 text-white flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">
                  Belirleyici Hukuki Engel
                </div>
                <div className="text-[18px] font-black text-slate-900">
                  Sevr için gerekli meclis onayı alınamadı
                </div>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — SEVR HUKUKEN YÜRÜRLÜĞE GİREMEDİ */
export function SevrScene14LegalInvalidity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1T = easeOutCubic(cueProgress(props, 'imzalandı', 0.04, 0.2, 0.6));
  const s2T = easeOutCubic(cueProgress(props, 'meclis onayı gerekiyordu', 0.2, 0.4, 0.6));
  const s3T = easeOutCubic(cueProgress(props, 'onay alınamadı', 0.4, 0.62, 0.6));
  const s4T = easeOutCubic(cueProgress(props, 'hukuken yürürlüğe giremedi', 0.62, 0.82, 0.6));
  const deadT = easeOutBack(cueProgress(props, 'Ölü doğmuş bir antlaşma', 0.82, 0.98, 0.6));

  useSceneSfx(s3T > 0.25, props.isPlaying, 'impact', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sevr Hukuken Yürürlüğe Giremedi" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[36px] font-black text-slate-900">İmzalandı Ama Hukuken Yürürlüğe Giremedi</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sevr Antlaşması'nın Hukuken Yürürlüğe Girememesi"
      eyebrow="14 • Hukuki Sonuç"
      title="Sevr Hukuken Yürürlüğe Giremedi"
      rightTag="Ölü Doğmuş Antlaşma"
      caption="Mebusan Meclisi onayı olmadığı için Sevr Antlaşması hukuken geçersiz kaldı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-5">
        {/* Süreç Hattı */}
        <div className="grid grid-cols-11 gap-2 items-center">
          <div className="col-span-3 p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
            <div className="text-[12px] font-extrabold text-teal-800">1. ADIM</div>
            <div className="text-[18px] font-black text-slate-900 mt-1">Sevr İmzalandı</div>
            <div className="text-[13.5px] font-semibold text-slate-600 mt-1">10 Ağustos 1920</div>
          </div>

          <div className="col-span-1 flex justify-center">
            <ArrowRight className="w-7 h-7 text-teal-700" style={{ opacity: r2(s1T) }} />
          </div>

          <div className="col-span-3">
            <CueCard visible={s2T > 0.05} t={s2T}>
              <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm">
                <div className="text-[12px] font-extrabold text-amber-800">2. ANAYASAL ŞART</div>
                <div className="text-[18px] font-black text-slate-900 mt-1">Meclis Onayı Gerekli</div>
                <div className="text-[13.5px] font-semibold text-slate-600 mt-1">Kanun-ı Esasi hükmü</div>
              </div>
            </CueCard>
          </div>

          <div className="col-span-1 flex justify-center">
            <Ban className="w-7 h-7 text-rose-700" style={{ opacity: r2(s3T) }} />
          </div>

          <div className="col-span-3">
            <CueCard visible={s3T > 0.05} t={s3T}>
              <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm">
                <div className="text-[12px] font-extrabold text-rose-800">3. ENGEL</div>
                <div className="text-[18px] font-black text-slate-900 mt-1">Onay Alınamadı</div>
                <div className="text-[13.5px] font-semibold text-rose-900 mt-1">Mebusan Meclisi kapalıydı</div>
              </div>
            </CueCard>
          </div>
        </div>

        {/* Sonuç Kutusu */}
        <CueCard visible={s4T > 0.05} t={Math.max(s4T, deadT)}>
          <div className="p-6 rounded-2xl bg-white border-2 border-rose-400 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-100 border border-rose-300 flex items-center justify-center shrink-0">
                <FileWarning className="w-7 h-7 text-rose-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-rose-800">
                  Hukuki Durum
                </div>
                <div className="text-[24px] font-black text-slate-900">
                  Sevr Antlaşması Hukuken Yürürlüğe Giremedi
                </div>
              </div>
            </div>
            {deadT > 0.15 && (
              <div className="px-4 py-2 rounded-xl bg-rose-700 text-white text-[16px] font-black shrink-0">
                Ölü Doğmuş Antlaşma
              </div>
            )}
          </div>
        </CueCard>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — BÜYÜK MİLLET MECLİSİNİN TEPKİSİ */
export function SevrScene15TbmmRejection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tbmmT = easeOutCubic(cueProgress(props, 'Büyük Millet Meclisi', 0.04, 0.28, 0.7));
  const rejectT = easeOutBack(cueProgress(props, 'kesinlikle reddetti', 0.28, 0.52, 0.7));
  const willT = easeOutCubic(cueProgress(props, 'Türk milletinin iradesini', 0.52, 0.76, 0.7));
  const strengthT = easeOutCubic(cueProgress(props, 'siyasi kararlılığını güçlendirdi', 0.76, 0.96, 0.7));

  useSceneSfx(rejectT > 0.25, props.isPlaying, 'impact', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Büyük Millet Meclisinin Tepkisi" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="tbmm-bina.jpg" alt="Birinci TBMM Binası" caption="TBMM: Sevr'e Kesin Ret" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Büyük Millet Meclisinin Sevr Antlaşmasını Reddetmesi"
      eyebrow="15 • Millî Tepki"
      title="Büyük Millet Meclisinin Tepkisi"
      rightTag="Ankara • TBMM"
      caption="TBMM, Sevr’in Türk milletinin iradesini temsil etmediğini ilan etti"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="tbmm-bina.jpg"
            alt="Ankara'daki Birinci Türkiye Büyük Millet Meclisi binası"
            badge="Ankara • Birinci TBMM"
            caption="Büyük Millet Meclisi Binası"
            zoomT={tbmmT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          <CueCard visible={rejectT > 0.05} t={rejectT}>
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 shadow-sm flex items-center gap-3">
              <XCircle className="w-7 h-7 text-rose-700 shrink-0" />
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">TBMM Tutumu</div>
                <div className="text-[20px] font-black text-slate-900">Sevr Antlaşması Kesinlikle Reddedildi</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={willT > 0.05} t={willT} className="min-h-0">
            <PhotoFrame
              file="birinci-tbmm-toplanti.jpg"
              alt="Birinci TBMM açılış ve toplantı görüntüsü"
              badge="Millî İrade"
              caption="Antlaşma Türk milletinin iradesini temsil etmiyordu"
              imgHeightClass="h-[155px]"
            />
          </CueCard>

          <CueCard visible={strengthT > 0.05} t={strengthT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-teal-800 shrink-0" />
              <div className="text-[16px] font-black text-teal-950">
                Millî Mücadele’nin siyasi kararlılığı güçlendi
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — 19 AĞUSTOS 1920 KARARI */
export function SevrScene16TraitorResolution(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dateT = easeOutCubic(cueProgress(props, '19 Ağustos 1920', 0.04, 0.25, 0.7));
  const signersT = easeOutCubic(cueProgress(props, 'imzalayan heyet üyeleri', 0.26, 0.52, 0.7));
  const councilT = easeOutCubic(cueProgress(props, 'Saltanat Şurası mensupları', 0.52, 0.76, 0.7));
  const finalT = easeOutBack(cueProgress(props, 'tanımadığını açıkça gösterdi', 0.76, 0.96, 0.7));

  useSceneSfx(signersT > 0.25, props.isPlaying, 'impact', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="19 Ağustos 1920 Kararı" thumbnail>
        <div className="absolute inset-10 rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center">
          <div className="text-[36px] font-black text-slate-900">19 Ağustos 1920 • TBMM Kararı</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="TBMM'nin 19 Ağustos 1920 Tarihli Kararı"
      eyebrow="16 • Meclis Kararı"
      title="19 Ağustos 1920 Kararı"
      rightTag="TBMM Kararı"
      caption="TBMM, Sevr’i imzalayan ve onaylayanları vatan haini ilan ederek antlaşmayı tanımadı"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="tbmm-bina.jpg"
            alt="Birinci TBMM binası"
            badge="19 Ağustos 1920"
            caption="TBMM Tarihî Kararı Aldı"
            zoomT={dateT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5 min-h-0">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm flex items-center gap-3">
            <Gavel className="w-7 h-7 text-amber-800 shrink-0" />
            <div>
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-900">19 Ağustos 1920</div>
              <div className="text-[20px] font-black text-slate-900">Vatan Hainliği Kararı Kapsamı</div>
            </div>
          </div>

          <CueCard visible={signersT > 0.05} t={signersT}>
            <div className="p-4 rounded-2xl bg-white border-2 border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">1. Kapsam</div>
              <div className="text-[18px] font-black text-slate-900 mt-0.5">
                Sevr’i İmzalayan Heyet Üyeleri
              </div>
              <div className="text-[14px] font-semibold text-slate-600 mt-0.5">
                Vatan haini ilan edildi.
              </div>
            </div>
          </CueCard>

          <CueCard visible={councilT > 0.05} t={councilT}>
            <div className="p-4 rounded-2xl bg-white border-2 border-rose-300 shadow-sm">
              <div className="text-[12px] font-extrabold uppercase tracking-wider text-rose-800">2. Kapsam</div>
              <div className="text-[18px] font-black text-slate-900 mt-0.5">
                Antlaşmayı Onaylayan Saltanat Şurası Mensupları
              </div>
              <div className="text-[14px] font-semibold text-slate-600 mt-0.5">
                Karar kapsamına alındı.
              </div>
            </div>
          </CueCard>

          <CueCard visible={finalT > 0.05} t={finalT}>
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300 text-[16px] font-black text-teal-950 text-center">
              TBMM antlaşmayı ve kabul edenleri tanımadığını açıkça gösterdi
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — RASİH EFENDİ'NİN MECLİS TEPKİSİ */
export function SevrScene17RasihEfendi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rasihT = easeOutCubic(cueProgress(props, 'Rasih Efendi', 0.04, 0.3, 0.7));
  const rostrumT = easeOutCubic(cueProgress(props, 'Meclis kürsüsünden', 0.3, 0.56, 0.7));
  const reactT = easeOutCubic(cueProgress(props, 'sert tepkilerini dile getirdi', 0.56, 0.78, 0.7));
  const willT = easeOutBack(cueProgress(props, 'Millî iradenin kararlı tutumu', 0.78, 0.96, 0.7));

  useSceneSfx(reactT > 0.25, props.isPlaying, 'pop', 0.15);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Rasih Efendi'nin Meclis Tepkisi" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="birinci-tbmm-toplanti.jpg" alt="Birinci TBMM toplantısı" caption="Antalya Mebusu Rasih Efendi" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Antalya Mebusu Rasih Efendi'nin Meclis Kürsüsündeki Tepkisi"
      eyebrow="17 • Milletvekillerinin Tutumu"
      title="Rasih Efendi’nin Meclis Tepkisi"
      rightTag="Antalya Mebusu"
      caption="Milletvekilleri meclis kürsüsünden Sevr’e karşı millî iradenin kararlılığını gösterdi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="birinci-tbmm-toplanti.jpg"
            alt="Birinci TBMM toplantı salonu tarihî fotoğrafı"
            badge="Birinci TBMM Toplantı Salonu"
            caption="Meclis Kürsüsü ve Milletvekilleri (1920)"
            zoomT={rostrumT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueCard visible={rasihT > 0.05} t={Math.max(0.85, rasihT)}>
            <div className="p-4 rounded-2xl bg-white border border-[#D6CCB8] shadow-sm flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5 text-teal-800" />
              </div>
              <div>
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-teal-800">
                  Antalya Mebusu
                </div>
                <div className="text-[21px] font-black text-slate-900">Rasih Efendi</div>
              </div>
            </div>
          </CueCard>

          <CueCard visible={reactT > 0.05} t={reactT}>
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 shadow-sm flex items-center gap-3">
              <Mic className="w-6 h-6 text-rose-700 shrink-0" />
              <div className="text-[16.5px] font-black text-slate-900">
                Meclis kürsüsünden Sevr’e karşı sert tepkisini dile getirdi
              </div>
            </div>
          </CueCard>

          <CueCard visible={willT > 0.05} t={willT}>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 shadow-sm text-[15.5px] font-black text-amber-950">
              Millî iradenin kararlı tutumu mecliste açıkça ortaya konuldu
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — MUSTAFA KEMAL VE TÜRK MİLLETİNİN TEPKİSİ */
export function SevrScene18MustafaKemal(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mkT = easeOutCubic(cueProgress(props, 'Mustafa Kemal Paşa', 0.04, 0.24, 0.7));
  const rejectT = easeOutCubic(cueProgress(props, 'tanımadıklarını ilan ettiler', 0.24, 0.44, 0.7));
  const misakT = easeOutCubic(cueProgress(props, 'Misakımillî hedeflerinden', 0.44, 0.64, 0.7));
  const struggleT = easeOutCubic(cueProgress(props, "Millî Mücadele'yi kararlılıkla sürdürdüler", 0.64, 0.84, 0.7));
  const willT = easeOutBack(cueProgress(props, 'bağımsızlık iradesinin göstergesi', 0.82, 0.98, 0.7));

  useSceneSfx(struggleT > 0.25, props.isPlaying, 'whoosh', 0.15);

  const cLon = 34.8;
  const cLat = 39.0;
  const zoom = lerp(4.1, 4.5, clamp01(struggleT));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Mustafa Kemal ve Türk Milletinin Tepkisi" thumbnail>
        <div className="absolute inset-8 flex items-center justify-center">
          <PhotoFrame file="mustafa-kemal-ataturk.jpg" alt="Mustafa Kemal Paşa 1920" caption="Mustafa Kemal Paşa (Temmuz 1920)" imgHeightClass="h-[460px]" className="w-full" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mustafa Kemal Paşa ve Türk Milletinin Sevr'e Tepkisi"
      eyebrow="18 • Millî İrade ve Liderlik"
      title="Mustafa Kemal ve Türk Milletinin Tepkisi"
      rightTag="Sevr'e Hayır"
      caption="Sevr’e hayır, bağımsızlığa evet: Millî Mücadele kararlılıkla sürdürüldü"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 flex flex-col justify-center min-h-0">
          <PhotoFrame
            file="mustafa-kemal-ataturk.jpg"
            alt="Mustafa Kemal Paşa Temmuz 1920 Ankara'da"
            badge="Temmuz 1920 • Ankara"
            caption="Mustafa Kemal Paşa"
            zoomT={mkT}
            imgHeightClass="h-[310px]"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="relative h-[220px] min-h-0 rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white shadow-sm">
            <AnatoliaAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
              <MapRouteArc from={[32.86, 39.93]} to={[27.14, 38.42]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={struggleT} color="#0F766E" strokeWidth={4} arcLift={-18} />
              <MapRouteArc from={[32.86, 39.93]} to={[41.27, 39.9]} centerLon={cLon} centerLat={cLat} zoom={zoom} t={struggleT} color="#0F766E" strokeWidth={4} arcLift={-18} />
              <MapPin lon={32.86} lat={39.93} centerLon={cLon} centerLat={cLat} zoom={zoom} label="Ankara • Misakımillî" t={Math.max(0.7, misakT)} color="#0F766E" pulse={willT > 0.1} dyLabel={-20} />
            </AnatoliaAtlasMap>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <CueCard visible={rejectT > 0.05} t={rejectT}>
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-300">
                <div className="text-[12px] font-extrabold text-rose-800">Kesin Tavır</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Sevr’i tanımadıklarını ilan ettiler</div>
              </div>
            </CueCard>

            <CueCard visible={struggleT > 0.05} t={Math.max(struggleT, willT)}>
              <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-300">
                <div className="text-[12px] font-extrabold text-teal-800">Bağımsızlık İradesi</div>
                <div className="text-[16px] font-black text-slate-900 mt-0.5">Millî Mücadele kararlılıkla sürdü</div>
              </div>
            </CueCard>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
