const { nowNs } = require("../utils/timer");

export function bench(fn: (s: string, t: string) => boolean, pairs: [string, string][]) {
  const samples: number[] = [];
  for (let i = 0; i < pairs.length; i++) {
    const [a, b] = pairs[i];
    const t0 = nowNs();
    fn(a, b);
    const t1 = nowNs();
    samples.push(Number(t1 - t0));
  }

  samples.sort((x, y) => x - y);
  const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
  const p95 = samples[Math.floor(samples.length * 0.95)];
  return { avg, p95 };
}
