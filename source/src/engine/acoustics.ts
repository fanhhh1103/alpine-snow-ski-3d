// Independent early reflections in each ear, then an increasingly dark diffuse field.
// At RT60 the amplitude envelope has fallen to 0.001 of the initial value.
export function roomResponse(ctx: AudioContext, rt60: number, tapsMs: number[]) {
  const rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(2, Math.ceil(rt60 * rate), rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    const start = Math.floor((tapsMs[1] * rate) / 1000);
    let diffuse = 0;
    let energy = 0;
    for (let i = start; i < data.length; i++) {
      const age = i / data.length;
      const white = Math.random() * 2 - 1;
      diffuse += (white - diffuse) * (0.35 - 0.28 * age);
      const envelope = Math.min(1, (i - start) / start) * Math.exp(-6.908 * age);
      data[i] = (diffuse + white * 0.17 * (1 - age)) * envelope;
      energy += data[i] * data[i];
    }
    const scale = 0.85 / Math.sqrt(energy);
    for (let i = start; i < data.length; i++) data[i] *= scale;
    tapsMs.forEach((ms, index) => {
      const side = (index + ch) % 2;
      const sample = Math.round(((ms + side * 0.52) * rate) / 1000);
      data[sample] += (side ? 0.29 : 0.4) * Math.exp(-0.28 * index);
    });
  }
  return buffer;
}

export function reverb(output: AudioNode, response: AudioBuffer) {
  const ctx = output.context;
  const convolution = ctx.createConvolver();
  convolution.normalize = false;
  convolution.buffer = response;
  const wet = ctx.createGain();
  wet.gain.value = 0;
  convolution.connect(wet).connect(output);
  return { input: convolution, gain: wet.gain };
}

export function noiseBuffer(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * 4.73), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export function modulate(param: AudioParam, ctx: AudioContext, rate: number, amount: number) {
  const lfo = ctx.createOscillator();
  const depth = ctx.createGain();
  lfo.frequency.value = rate;
  depth.gain.value = amount;
  lfo.connect(depth).connect(param);
  lfo.start();
}

// Each layer has independent pressure fluctuations and noise phase.
export function turbulence(
  output: AudioNode,
  noise: AudioBuffer,
  hz: number,
  q: number,
  gain: number,
  rate: number,
) {
  const ctx = output.context as AudioContext;
  const source = ctx.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = hz;
  band.Q.value = q;
  const level = ctx.createGain();
  level.gain.value = gain;
  modulate(band.frequency, ctx, rate, hz * 0.12);
  modulate(level.gain, ctx, rate * 1.69, gain * 0.17);
  source.connect(band).connect(level).connect(output);
  source.start(0, Math.random() * noise.duration);
}

// A short event shares its panner, attenuation and acoustic shadow across all partials.
export function eventVoice(
  output: AudioNode,
  noise: AudioBuffer,
  pan: number,
  level: number,
  cutoff: number,
) {
  const ctx = output.context;
  const filter = ctx.createBiquadFilter();
  filter.frequency.value = cutoff;
  const balance = ctx.createStereoPanner();
  balance.pan.value = pan;
  const gain = ctx.createGain();
  gain.gain.value = level;
  filter.connect(balance).connect(gain).connect(output);
  const start = ctx.currentTime + 0.004;
  // A supplied Q selects a swept noise band. Otherwise excite a sine resonance.
  return (delay: number, hz: number, endHz: number, peak: number, duration: number, q?: number) => {
    const t = start + delay;
    const env = ctx.createGain();
    env.connect(filter);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(peak, t + (q ? 0.003 : 0.0015));
    env.gain.exponentialRampToValueAtTime(peak * 0.001, t + duration);
    let frequency: AudioParam;
    if (q) {
      const source = ctx.createBufferSource();
      source.buffer = noise;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.Q.value = q;
      source.connect(band).connect(env);
      source.start(t, Math.random() * (noise.duration - duration));
      source.stop(t + duration);
      frequency = band.frequency;
    } else {
      const tone = ctx.createOscillator();
      tone.connect(env);
      tone.start(t);
      tone.stop(t + duration);
      frequency = tone.frequency;
    }
    frequency.setValueAtTime(hz, t);
    frequency.exponentialRampToValueAtTime(endHz, t + duration * 0.48);
  };
}
