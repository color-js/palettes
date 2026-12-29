import { normalizeAngle } from "./filters.js";

/**
 * Put hue aggregate stats in degrees around a mean in [0, 360),
 * preserving the contiguous cluster width (max - min) from the
 * pre-wrap pass (issue #5).
 */
export function normalizeHueStats ({ min, max, mid, mean, median, stddev }) {
  const width = max - min;
  const normMean = normalizeAngle(mean);
  const shift = normMean - mean;
  const half = width / 2;
  return {
    min: normMean - half,
    max: normMean + half,
    mid: normMean,
    mean: normMean,
    median: median + shift,
    stddev,
  };
}
