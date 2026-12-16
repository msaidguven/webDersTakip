import { runRenderWorker } from './renderWorker';

const isOnce = process.argv.includes('--once');

runRenderWorker({ once: isOnce })
  .then((summary) => {
    console.log(
      `[RenderWorker] Çıkış: işlenen=${summary.processedCount}, başarılı=${summary.succeededCount}, hatalı=${summary.failedCount}`
    );
    process.exit(0);
  })
  .catch((err) => {
    console.error('[RenderWorker] Kritik hata:', err);
    process.exit(1);
  });
