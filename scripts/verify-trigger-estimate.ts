import assert from 'node:assert/strict';
import { computeTriggerProgressAtSec, resolveTriggerWindow } from '../app/studio/remotion/engine/syncTimelineEngine';
const scene = { duration: 30, narrationText: 'İlk aşama. İkinci aşama. Üçüncü aşama.' } as any;
const triggers = ['İlk', 'İkinci', 'Üçüncü'].map((wordPhrase) => ({ mode: 'word-match', wordPhrase } as const));
const starts = triggers.map((trigger) => resolveTriggerWindow(trigger, undefined, scene).startSec);
assert.ok(starts[0] < starts[1] && starts[1] < starts[2], `Starts must increase: ${starts}`);
assert.equal(new Set(starts).size, 3, `Starts must differ: ${starts}`);
assert.equal(resolveTriggerWindow({ mode: 'word-match', wordPhrase: 'üçüncü' }, { durationSec: 60 } as any, scene).startSec, starts[2] * 2);
console.log(JSON.stringify({ sampleSceneDurationSec: 30, startsSec: starts, unique: new Set(starts).size }, null, 2));
