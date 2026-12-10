// Tiny Web Audio sound effects, synthesized on the fly (no audio files to load or license).
// Browsers only allow audio after a user gesture, so call one of these from a click/submit
// handler first: that creates and resumes the shared context, and later sounds can then play.

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function audio() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(c: AudioContext) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate); // 1s of white noise, reused
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noise;
}

/** Call inside a user gesture when a sound will follow later (e.g. after a fetch). */
export function unlockAudio() {
  audio();
}

/** One hand clap: a few very fast noise bursts through a band-pass, then a short decay. */
function clapAt(c: AudioContext, t: number, gain: number) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const band = c.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1100 + Math.random() * 400;
  band.Q.value = 0.9;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  // the "smeared" attack of a real clap: three spikes ~10ms apart
  for (let i = 0; i < 3; i++) {
    g.gain.linearRampToValueAtTime(gain, t + i * 0.01 + 0.001);
    g.gain.exponentialRampToValueAtTime(gain * 0.25, t + i * 0.01 + 0.009);
  }
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03 + 0.14);
  src.connect(band).connect(g).connect(c.destination);
  src.start(t, Math.random() * 0.5);
  src.stop(t + 0.2);
}

// public/sounds/clap.mp3 is a 17s applause recording: the claps start 1s in, and the opener only needs ~2.6s of them
const CLAP_FROM = 1; // s into the file
const CLAP_VOLUME = 0.05; // kept subtle: the recording is loud; 0..1
const CLAP_FADE_AT = 1700; // ms after the click: fade with the lights going out
const CLAP_FADE_MS = 900;
let clip: HTMLAudioElement | null = null;

/** Start fetching the clap clip early so the first click plays it at once. */
export function preloadClap() {
  clip ??= new Audio("/sounds/clap.mp3");
}

/** Clap for the lights-on button: the recorded clip, or the synth round if it can't play. */
export function playClapSound() {
  audio(); // unlock the context too, in case the synth fallback runs after the clip fails
  preloadClap();
  const a = clip!;
  a.currentTime = CLAP_FROM;
  a.volume = CLAP_VOLUME;
  a.play()
    .then(() => {
      // fade by stepping volume (iOS ignores volume, so there it just stops at the end of the fade)
      setTimeout(() => {
        const steps = 18;
        let n = 0;
        const id = setInterval(() => {
          n++;
          a.volume = Math.max(0, CLAP_VOLUME * (1 - n / steps));
          if (n >= steps) {
            clearInterval(id);
            a.pause();
          }
        }, CLAP_FADE_MS / steps);
      }, CLAP_FADE_AT);
    })
    .catch(playClaps);
}

/** A short round of synthesized claps. */
function playClaps() {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + 0.02;
  [0, 0.16, 0.3, 0.42, 0.5, 0.62].forEach((dt, i) => clapAt(c, t + dt + Math.random() * 0.03, i < 3 ? 0.9 : 0.6));
}

/** One peg of the prize wheel hitting the pointer. */
export function playTick() {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  const osc = c.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1900, t);
  osc.frequency.exponentialRampToValueAtTime(900, t + 0.03);
  const g = c.createGain();
  g.gain.setValueAtTime(0.25, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.05);
}

const sfx = new Map<string, HTMLAudioElement>();
const sfxStop = new Map<string, ReturnType<typeof setTimeout>>();

/**
 * Play a recorded clip from /public, restarting it if it's already playing.
 * forMs: loop it for that long, then fade it out. Needs a user gesture somewhere on the page first.
 */
export function playSfx(src: string, volume = 0.4, forMs?: number) {
  let a = sfx.get(src);
  if (!a) sfx.set(src, (a = new Audio(src)));
  clearTimeout(sfxStop.get(src));
  a.volume = volume;
  a.loop = forMs !== undefined;
  a.currentTime = 0;
  void a.play().catch(() => {});
  if (forMs === undefined) return;
  const clip = a;
  sfxStop.set(
    src,
    setTimeout(() => {
      // ~400ms fade, then stop
      const step = setInterval(() => {
        clip.volume = Math.max(0, clip.volume - volume / 8);
        if (clip.volume > 0) return;
        clearInterval(step);
        clip.pause();
      }, 50);
    }, forMs),
  );
}
