export type Track = { name: string; bpm: number; root: number; scale: number[]; motif: number[]; drone: number[]; bell?: boolean };

const HARMONIC = [0, 2, 3, 5, 7, 8, 11];
const PHRYGIAN = [0, 1, 3, 5, 7, 8, 10];
const MINOR = [0, 2, 3, 5, 7, 8, 10];

export const TRACKS: Track[] = [
  { name: "lullaby of the lantern", bpm: 84, root: 69, scale: HARMONIC, motif: [4, 2, 3, 4, -1, 2, 0, -1, 4, 5, 4, 3, 2, -1, 1, -1], drone: [33, 40] },
  { name: "midnight fog", bpm: 60, root: 62, scale: PHRYGIAN, motif: [0, -1, 2, -1, 1, -1, -1, 0, -1, 4, -1, 3, -1, -1, 2, -1], drone: [26, 33, 38], bell: true },
  { name: "witching hour", bpm: 108, root: 64, scale: MINOR, motif: [0, 2, 4, 7, 4, 2, 0, -1, 1, 3, 5, 8, 5, 3, 1, -1], drone: [28, 35] },
];

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** Haunted ambience generated live with the Web Audio API: wind, a low drone, a music box with echo, church bells and thunder. */
export class Spooky {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private bus!: GainNode;
  private noise!: AudioBuffer;
  private drone: { stop: () => void } | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private next = 0;
  private step = 0;
  track = 0;

  private init() {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const c = (this.ctx = new Ctor());
    this.master = c.createGain();
    this.master.gain.value = 0;
    this.master.connect(c.destination);
    // music-box bus with a dark, feeding-back echo
    this.bus = c.createGain();
    const echo = c.createDelay(1), fb = c.createGain(), tone = c.createBiquadFilter();
    echo.delayTime.value = 0.42; fb.gain.value = 0.4; tone.type = "lowpass"; tone.frequency.value = 1800;
    this.bus.connect(this.master); this.bus.connect(echo); echo.connect(tone); tone.connect(fb); fb.connect(echo); tone.connect(this.master);
    // one second of white noise reused for wind and thunder
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // wind: noise through a band-pass that slowly sweeps
    const w = c.createBufferSource(), bp = c.createBiquadFilter(), wg = c.createGain(), lfo = c.createOscillator(), depth = c.createGain();
    w.buffer = this.noise; w.loop = true; bp.type = "bandpass"; bp.frequency.value = 420; bp.Q.value = 0.8; wg.gain.value = 0.09;
    lfo.frequency.value = 0.07; depth.gain.value = 260; lfo.connect(depth); depth.connect(bp.frequency);
    w.connect(bp); bp.connect(wg); wg.connect(this.master); w.start(); lfo.start();
  }

  private startDrone() {
    const c = this.ctx!, g = c.createGain(), trem = c.createOscillator(), td = c.createGain(), nodes: OscillatorNode[] = [];
    g.gain.value = 0;
    g.gain.setTargetAtTime(0.05, c.currentTime, 1.2);
    trem.frequency.value = 0.18; td.gain.value = 0.02; trem.connect(td); td.connect(g.gain); trem.start(); nodes.push(trem);
    for (const m of TRACKS[this.track].drone) for (const det of [-7, 7]) {
      const o = c.createOscillator();
      o.type = det < 0 ? "sine" : "triangle"; o.frequency.value = hz(m); o.detune.value = det; o.connect(g); o.start(); nodes.push(o);
    }
    g.connect(this.master);
    this.drone = { stop: () => { g.gain.setTargetAtTime(0, c.currentTime, 0.3); setTimeout(() => nodes.forEach((n) => n.stop()), 1500); } };
  }

  private box(f: number, t: number) {
    const c = this.ctx!;
    for (const [mult, vol, type] of [[1, 0.13, "sine"], [2, 0.05, "triangle"]] as const) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = f * mult; o.detune.value = Math.random() * 8 - 4;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + 1.7);
    }
  }

  private bell(t: number) {
    const c = this.ctx!;
    [1, 2.76, 5.4, 8.93].forEach((p, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = 98 * p; g.gain.setValueAtTime(0.07 / (i + 1), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 7);
      o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + 7.2);
    });
  }

  private schedule = () => {
    const c = this.ctx!, T = TRACKS[this.track], eighth = 60 / T.bpm / 2;
    while (this.next < c.currentTime + 0.3) {
      const deg = T.motif[this.step % T.motif.length];
      if (deg >= 0 && Math.random() > 0.15) this.box(hz(T.root + T.scale[deg % 7] + 12 * Math.floor(deg / 7)), this.next);
      if (T.bell && this.step % 64 === 32) this.bell(this.next);
      this.next += eighth; this.step++;
    }
  };

  start() {
    if (!this.ctx) this.init();
    const c = this.ctx!;
    void c.resume();
    this.next = c.currentTime + 0.1;
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(this.schedule, 100);
    this.drone?.stop(); this.startDrone();
    this.master.gain.setTargetAtTime(0.6, c.currentTime, 0.4);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.drone?.stop(); this.drone = null;
    if (this.ctx) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
  }

  setTrack(i: number, playing: boolean) {
    this.track = i; this.step = 0;
    if (playing) { this.drone?.stop(); this.startDrone(); }
  }

  thunder() {
    const c = this.ctx;
    if (!c || !this.timer) return;
    const s = c.createBufferSource(), lp = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
    s.buffer = this.noise; lp.type = "lowpass"; lp.frequency.setValueAtTime(220, t); lp.frequency.exponentialRampToValueAtTime(50, t + 3.5);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
    s.connect(lp); lp.connect(g); g.connect(this.master); s.start(t); s.stop(t + 4);
  }

  dispose() { this.stop(); void this.ctx?.close(); this.ctx = null; }
}
