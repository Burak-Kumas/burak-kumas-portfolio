// Mekân sesi: dosya yok, tarayıcıda üretilir. Dışarıda rüzgâr, içeri girdikçe uğultu ve yumuşak bir akor.
export type Sound = { stop(): void };
export function startSound(depth: () => number): Sound {
  const c = new AudioContext(), out = c.createGain(); out.gain.value = 0; out.connect(c.destination); out.gain.linearRampToValueAtTime(0.5, c.currentTime + 2);
  const len = c.sampleRate * 6, buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let b = 0; for (let i = 0; i < len; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = b * 3.2; } for (let i = 0; i < 4000; i++) d[i] = (d[i] * i + d[len - 4000 + i] * (4000 - i)) / 4000; }
  const air = c.createBufferSource(); air.buffer = buf; air.loop = true; air.loopEnd = (len - 4000) / c.sampleRate;
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; const ag = c.createGain(); ag.gain.value = 0.5; air.connect(lp).connect(ag).connect(out); air.start();
  const pad = c.createGain(); pad.gain.value = 0; pad.connect(out);
  const oscs = [110, 164.8, 220.6, 277.2, 330.4].map((f, i) => { const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.frequency.value = f; g.gain.value = 0.03; l.frequency.value = 0.05 + i * 0.023; lg.gain.value = 0.022; l.connect(lg).connect(g.gain); o.connect(g).connect(pad); o.start(); l.start(); return [o, l]; }).flat();
  const id = setInterval(() => { const d = depth(), t = c.currentTime; lp.frequency.setTargetAtTime(620 - 430 * Math.min(1, d * 3), t, 0.6); pad.gain.setTargetAtTime(Math.min(1, d * 1.4), t, 1); }, 200);
  return { stop() { clearInterval(id); out.gain.cancelScheduledValues(c.currentTime); out.gain.setTargetAtTime(0, c.currentTime, 0.15); setTimeout(() => { oscs.forEach(o => o.stop()); air.stop(); void c.close(); }, 700); } };
}
