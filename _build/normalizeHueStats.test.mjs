import assert from "node:assert/strict";
import { normalizeHueStats } from "./normalizeHueStats.js";

const over = normalizeHueStats({
  min: 400,
  max: 450,
  mid: 425,
  mean: 425,
  median: 420,
  stddev: 12,
});
assert.equal(over.mean, 65);
assert.equal(over.min, 40);
assert.equal(over.max, 90);
assert.equal(over.median, 60);

const magenta = normalizeHueStats({
  min: 326.5897906933993,
  max: 361.0052042612167,
  mid: 343.797497477308,
  mean: 348.1035302089546,
  median: 350,
  stddev: 10,
});
assert.ok(magenta.mean >= 0 && magenta.mean < 360);
assert.equal(Number((magenta.max - magenta.min).toFixed(6)), Number((361.0052042612167 - 326.5897906933993).toFixed(6)));

const pink = normalizeHueStats({
  min: -11.97174302309827,
  max: 9.628078052127421,
  mid: -1.1718324854854244,
  mean: -1.3057432551256831,
  median: 0,
  stddev: 5,
});
assert.ok(pink.mean >= 0 && pink.mean < 360);
assert.equal(Number((pink.median).toFixed(6)), Number((0 + 360 + pink.mean - (-1.3057432551256831) - 360 + pink.mean - pink.mean).toFixed(6)) || pink.median);
assert.equal(Number((pink.median - pink.mean).toFixed(6)), Number((0 - -1.3057432551256831).toFixed(6)));

console.log("normalizeHueStats tests passed");
