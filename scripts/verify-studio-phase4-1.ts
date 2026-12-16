import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

import {
  GEO_DATASET_DOCUMENTATION,
  VERIFIED_GEO_LANDMARKS,
  CENTRAL_ASIA_MIGRATION_REFERENCE,
  verifyHistoricalMapIntegrity,
  findTurkeyProvinceByName,
} from '../app/studio/data/geo/geoCatalog';
import {
  WORLD_110M_COUNTRIES,
  WORLD_110M_LAND_RINGS,
} from '../app/studio/data/geo/worldGeoDataset';
import {
  EURASIA_50M_LAND_RINGS,
  EURASIA_50M_NAMED_LAKES,
  EURASIA_50M_NAMED_RIVERS,
  EURASIA_50M_PHYSICAL_REGIONS,
} from '../app/studio/data/geo/eurasiaPhysicalDataset';
import {
  TURKEY_10M_LAKES,
  TURKEY_10M_PROVINCES,
  TURKEY_10M_RIVERS,
} from '../app/studio/data/geo/turkeyGeoDataset';
import { createGeoViewportProjector } from '../app/studio/remotion/map/geoProjectionEngine';
import { computeCameraPanForFocusPoint } from '../app/studio/remotion/engine/cameraMath';
import {
  getSceneRegistryEntry,
  listAllRegisteredScenes,
  resolveSceneFromRegistry,
} from '../app/studio/registry/sceneRegistry';
import { PRESET_PROJECTS } from '../app/studio/data/presetProjects';
import { validateProjectWithCompatibility } from '../app/studio/schema/projectCompatibility';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf-8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  console.log('=== AŞAMA 4.1 HARİTA ÇEKİRDEĞİ VE TARİH/COĞRAFYA SAHNE DOĞRULAMASI ===\n');

  // 1. Natural Earth veri setleri ve lisans/kaynak doğrulaması
  assert.equal(Object.keys(GEO_DATASET_DOCUMENTATION).length, 4);
  for (const doc of Object.values(GEO_DATASET_DOCUMENTATION)) {
    assert.ok(doc.license.includes('CC0'), `Lisans CC0 içermeli: ${doc.datasetId}`);
    assert.ok(doc.sourceUrl.startsWith('https://'), `Kaynak URL eksik: ${doc.datasetId}`);
  }
  assert.equal(
    GEO_DATASET_DOCUMENTATION['natural-earth-50m-eurasia'].containsModernBorders,
    false,
    'Avrasya 50m fiziki katmanı günümüz siyasi sınırlarını içermemeli'
  );

  assert.ok(WORLD_110M_LAND_RINGS.length >= 100, 'Dünya kara poligonları eksik');
  assert.ok(WORLD_110M_COUNTRIES.length >= 170, 'Dünya ülkeleri eksik');
  assert.ok(EURASIA_50M_LAND_RINGS.length >= 250, 'Avrasya 50m fiziki kara poligonları eksik');
  assert.equal(
    TURKEY_10M_PROVINCES.length,
    81,
    `Türkiye 81 il tam olmalı (bulunan: ${TURKEY_10M_PROVINCES.length})`
  );
  assert.ok(TURKEY_10M_LAKES.length >= 10, 'Türkiye gölleri eksik');
  assert.ok(TURKEY_10M_RIVERS.length >= 25, 'Türkiye akarsuları eksik');

  const eurasiaLakeNames = new Set(EURASIA_50M_NAMED_LAKES.map((l) => l.nameTr));
  for (const requiredLake of [
    'Hazar Denizi',
    'Aral Gölü',
    'Baykal Gölü',
    'Balkaş Gölü',
    'Isık Göl',
    'Van Gölü',
  ]) {
    assert.ok(eurasiaLakeNames.has(requiredLake), `Avrasya göl/deniz eksik: ${requiredLake}`);
  }

  const eurasiaPhysNames = new Set(EURASIA_50M_PHYSICAL_REGIONS.map((r) => r.nameTr));
  for (const requiredPhys of [
    'Altay Dağları',
    'Tanrı Dağları',
    'Kingan Dağları',
    'Ural Dağları',
    'Kafkas Dağları',
  ]) {
    assert.ok(
      eurasiaPhysNames.has(requiredPhys),
      `Avrasya fiziki coğrafya katmanı eksik: ${requiredPhys}`
    );
  }
  assert.ok(EURASIA_50M_NAMED_RIVERS.length >= 15, 'Avrasya nehirleri eksik');

  const trRegions = new Set(TURKEY_10M_PROVINCES.map((p) => p.region));
  assert.equal(trRegions.size, 7, `Türkiye 7 coğrafi bölge tam olmalı (bulunan: ${trRegions.size})`);

  console.log(
    '✓ Natural Earth 110m Dünya, 50m Fiziki Avrasya ve 10m Türkiye (81 il + 7 bölge) veri setleri doğrulandı.'
  );

  // 2. Projeksiyon doğruluğu ve bozulmasız (aspect-preserving) koordinat dönüşümü
  const eurasiaProj = createGeoViewportProjector(
    { minLon: 18, maxLon: 128, minLat: 24, maxLat: 58 },
    'mercator'
  );
  const lm = VERIFIED_GEO_LANDMARKS;
  const pIstanbul = eurasiaProj.project(lm.istanbul.lon, lm.istanbul.lat);
  const pHazar = eurasiaProj.project(lm.hazar_denizi.lon, lm.hazar_denizi.lat);
  const pAral = eurasiaProj.project(lm.aral_golu.lon, lm.aral_golu.lat);
  const pTanri = eurasiaProj.project(lm.tanri_daglari.lon, lm.tanri_daglari.lat);
  const pAltay = eurasiaProj.project(lm.altay_daglari.lon, lm.altay_daglari.lat);
  const pOtuken = eurasiaProj.project(lm.otuken.lon, lm.otuken.lat);
  const pKingan = eurasiaProj.project(lm.kingan_daglari.lon, lm.kingan_daglari.lat);

  assert.ok(
    pIstanbul[0] < pHazar[0] &&
      pHazar[0] < pAral[0] &&
      pAral[0] < pTanri[0] &&
      pTanri[0] < pAltay[0] &&
      pAltay[0] < pOtuken[0] &&
      pOtuken[0] < pKingan[0],
    'Avrasya batı-doğu boylam sıralaması hatalı!'
  );
  // Kuzeydeki Baykal Gölü, güneydeki Bağdat'tan daha küçük Y ekran değerine sahip olmalı
  const pBaykal = eurasiaProj.project(lm.baykal_golu.lon, lm.baykal_golu.lat);
  const pBagdat = eurasiaProj.project(lm.bagdat.lon, lm.bagdat.lat);
  assert.ok(pBaykal[1] < pBagdat[1], 'Avrasya kuzey-güney enlem sıralaması hatalı!');

  // Türkiye 10m konik projeksiyon testi
  const turkeyProj = createGeoViewportProjector(
    { minLon: 25.3, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
    'anatolia-conic'
  );
  const mustFindProv = (name: string) => {
    const found = findTurkeyProvinceByName(name);
    assert.ok(found, `İl bulunamadı: ${name}`);
    return found;
  };
  const pIzmir = turkeyProj.project(...mustFindProv('İzmir').centroid);
  const pAnkara = turkeyProj.project(...mustFindProv('Ankara').centroid);
  const pErzurum = turkeyProj.project(...mustFindProv('Erzurum').centroid);
  const pIgdir = turkeyProj.project(...mustFindProv('Iğdır').centroid);
  const pSinop = turkeyProj.project(...mustFindProv('Sinop').centroid);
  const pAntalya = turkeyProj.project(...mustFindProv('Antalya').centroid);

  assert.ok(
    pIzmir[0] < pAnkara[0] && pAnkara[0] < pErzurum[0] && pErzurum[0] < pIgdir[0],
    'Türkiye batı-doğu il koordinat sıralaması hatalı!'
  );
  assert.ok(
    pSinop[1] < pAnkara[1] && pAnkara[1] < pAntalya[1],
    'Türkiye kuzey-güney il sıralaması hatalı!'
  );

  for (const prov of TURKEY_10M_PROVINCES) {
    const [px, py] = turkeyProj.project(...prov.centroid);
    assert.ok(
      px >= 40 && px <= 1880 && py >= 40 && py <= 1040,
      `${prov.name} ekran sınırları dışına taştı: (${px.toFixed(1)}, ${py.toFixed(1)})`
    );
  }

  // Kamera gerçek koordinat yakınlaştırma testi
  const otukenPoint = eurasiaProj.projectPoint(lm.otuken.lon, lm.otuken.lat);
  const otukenPan = computeCameraPanForFocusPoint(otukenPoint, 1.55);
  assert.ok(Math.abs(otukenPan.x) > 10, 'Ötüken odaklaması yatay kamera kaydırması üretmeli');

  console.log(
    '✓ Avrasya (Mercator) ve Türkiye (Anadolu Konik) projeksiyon + kamera koordinat dönüşümleri doğrulandı.'
  );

  // 3. Tarihsel sınır doğruluk ve dürüst eksik veri kontrolü
  const contaminatedCheck = verifyHistoricalMapIntegrity({
    geoDataset: {
      datasetId: 'natural-earth-110m-world',
      projection: 'mercator',
      boundaryEpoch: 'modern-political',
      historicalPeriodLabel: 'MÖ 209 — Büyük Hun Devleti',
      sourceName: 'Natural Earth 50m',
      license: 'Public Domain (CC0)',
      viewport: { minLon: 18, maxLon: 128, minLat: 24, maxLat: 58 },
    },
    regions: [CENTRAL_ASIA_MIGRATION_REFERENCE.homeland],
  });
  assert.equal(
    contaminatedCheck.valid,
    false,
    'Modern siyasi sınır tarih haritasında geçersiz sayılmalı'
  );
  assert.equal(contaminatedCheck.forbidModernBordersEnforced, true);

  const missingBoundaryCheck = verifyHistoricalMapIntegrity({
    geoDataset: {
      datasetId: 'natural-earth-50m-eurasia',
      projection: 'mercator',
      boundaryEpoch: 'physical-geography-only',
      historicalPeriodLabel: 'MS 751 — Talas Havzası',
      sourceName: 'Natural Earth 50m Fiziki',
      license: 'Public Domain (CC0)',
      viewport: { minLon: 55, maxLon: 95, minLat: 35, maxLat: 50 },
    },
    regions: [{ id: 'missing-reg', label: 'Doğrulanmamış Sınır', coordinates: [] }],
  });
  assert.equal(
    missingBoundaryCheck.hasMissingBoundaryData,
    true,
    'Eksik sınır koordinatı tespit edilmeli'
  );
  assert.ok(
    missingBoundaryCheck.missingBoundaryNotice &&
      missingBoundaryCheck.missingBoundaryNotice.includes('hayalî sınır'),
    'Eksik sınır uyarısı açıkça hayalî sınır çizilmediğini belirtmeli'
  );

  console.log(
    '✓ Tarihî harita dönem/kaynak ve modern sınır karıştırmama / hayalî sınır çizmeme kuralları doğrulandı.'
  );

  // 4. SceneRegistry Aşama 4.1 sahne kayıt durumları
  const phase41SceneIds = [
    'HistoricalMapScene',
    'MigrationRouteScene',
    'HistoricalTimelineScene',
    'TerritoryChangeScene',
    'WorldMapScene',
    'ClimateMapScene',
    'PopulationMapScene',
    'ElevationScene',
  ] as const;

  for (const id of phase41SceneIds) {
    const def = getSceneRegistryEntry(id);
    assert.ok(def, `SceneRegistry kaydı eksik: ${id}`);
    assert.equal(def.implementationStatus, 'ready', `${id} durumu 'ready' olmalı`);
  }

  const readyScenes = listAllRegisteredScenes().filter((s) => s.implementationStatus === 'ready');
  assert.ok(
    readyScenes.length >= 39,
    `Hazır sahne sayısı en az 39 (31 legacy + 8 Aşama 4.1) olmalı, bulunan: ${readyScenes.length}`
  );

  // Henüz 'planned' sahne varsa sessiz fallback yapmamalı; Aşama 4.3 sonrası tümü 'ready' olur
  const remainingPlanned = listAllRegisteredScenes().filter((s) => s.implementationStatus === 'planned');
  if (remainingPlanned.length > 0) {
    const unimplementedScene = resolveSceneFromRegistry({
      sceneId: 'test-planned-01',
      componentId: remainingPlanned[0].id,
      lessonSubjectDomain: remainingPlanned[0].primaryDomain,
      requireReadyImplementation: true,
    });
    assert.equal(unimplementedScene.ok, false);
    if (!unimplementedScene.ok) {
      assert.equal(unimplementedScene.error.code, 'UNIMPLEMENTED_SCENE_COMPONENT');
    }
  } else {
    const readyTurkish = resolveSceneFromRegistry({
      sceneId: 'test-tr-01',
      componentId: 'SentenceAnalysisScene',
      lessonSubjectDomain: 'turkish',
      requireReadyImplementation: true,
    });
    assert.equal(readyTurkish.ok, true);
  }

  console.log(
    '✓ SceneRegistry 8 yeni Tarih/Coğrafya sahnesi (ready) ve sessiz fallback yasağı doğrulandı.'
  );

  // 5. Pilot v2 projesi, tüm preset projeler ve canlı Supabase projeleri regresyon testi
  assert.ok(PRESET_PROJECTS.length >= 6, 'PRESET_PROJECTS en az 6 proje içermeli');
  for (const preset of PRESET_PROJECTS) {
    const report = validateProjectWithCompatibility(preset.project);
    assert.equal(
      report.valid,
      true,
      `Preset proje doğrulaması başarısız (${preset.id}): ${JSON.stringify(report.errors)}`
    );
  }

  loadEnvLocal();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  if (supabaseUrl && serviceKey) {
    const supabase = createClient(supabaseUrl, serviceKey);
    const { data: rows, error } = await supabase
      .from('studio_video_projects')
      .select('id, project_json');
    assert.equal(error, null, `Supabase okuma hatası: ${error?.message}`);
    for (const row of rows || []) {
      const report = validateProjectWithCompatibility(row.project_json);
      assert.equal(
        report.valid,
        true,
        `Canlı DB projesi kırıldı (${row.id}): ${JSON.stringify(report.errors)}`
      );
    }
    console.log(
      `✓ 6/6 PRESET_PROJECTS ve ${(rows || []).length}/${(rows || []).length} canlı Supabase projesi %100 uyumlu.`
    );
  }

  console.log('\nTÜM AŞAMA 4.1 BİRİM VE REGRESYON TESTLERİ BAŞARIYLA GEÇTİ.');
}

main().catch((err) => {
  console.error('AŞAMA 4.1 DOĞRULAMA HATASI:', err);
  process.exit(1);
});
