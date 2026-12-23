"use strict";
// Local audio is unlocked by the first user gesture.
let ctx,
  bgm,
  sfx,
  step = 0,
  nextBeat = 0;
const bars = [
  [50, 57, 61, 64, 69, 73],
  [45, 52, 57, 61, 68, 71],
  [47, 54, 57, 62, 66, 69],
  [42, 49, 57, 61, 64, 66],
  [43, 50, 54, 59, 62, 71],
  [50, 57, 61, 66, 69, 73],
  [40, 47, 55, 59, 62, 67],
  [45, 52, 55, 61, 64, 69],
];
function tone(note, t, length, level, bus) {
  const hz = 440 * 2 ** ((note - 69) / 12);
  for (const [over, gain] of [
    [1, 1],
    [2, 0.21],
    [3, 0.046],
  ]) {
    const osc = ctx.createOscillator(),
      gainNode = ctx.createGain();
    osc.frequency.value = hz * over;
    gainNode.gain.setValueAtTime(0.0001, t);
    gainNode.gain.exponentialRampToValueAtTime(level * gain, t + 0.024);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, t + length / Math.sqrt(over));
    osc.connect(gainNode).connect(bus);
    osc.start(t);
    osc.stop(t + length + 0.05);
  }
}
function compose() {
  if (!ctx || ctx.state !== "running") return;
  if (nextBeat < ctx.currentTime) nextBeat = ctx.currentTime + 0.04;
  while (nextBeat < ctx.currentTime + 0.4) {
    const chord = bars[Math.floor(step / 8) % 8],
      n = step % 8;
    const key = [0, 1, 2, 3, 4, 2, 3, 1][n];
    if (n !== 7) tone(chord[key], nextBeat, n === 0 ? 4.2 : 2.3, n === 0 ? 0.16 : 0.075, bgm);
    if (n === 0 || (n === 6 && step % 16 === 6))
      tone(chord[n === 0 ? 5 : 4] + (step % 128 >= 64 ? 12 : 0), nextBeat + 0.04, 2.9, 0.12, bgm);
    step++;
    nextBeat += 0.405;
  }
}
function unlock() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    bgm = ctx.createGain();
    sfx = ctx.createGain();
    bgm.connect(ctx.destination);
    sfx.connect(ctx.destination);
    levels();
    setInterval(compose, 180);
  }
  if (ctx.state === "suspended") ctx.resume().then(compose);
  compose();
}
document.addEventListener(
  "click",
  (e) => {
    unlock();
    if (e.target.closest("button")) tone(81, ctx.currentTime, 0.29, 0.08, sfx);
  },
  true,
);
const files = Object.fromEntries(Object.entries(dialogue).map(([id, line]) => [id, line.file]));
const voices = Object.fromEntries(Object.entries(files).map(([id, file]) => [id, new Audio(file)]));
let speaking = null;
const shutter = new Audio("assets/effects/shutter.wav");
function levels() {
  $("petals").hidden = !pref.petals || ["gym", "music"].includes($("world").dataset.room);
  shutter.volume = pref.effects / 100;
  shutter.muted = pref.muted;
  $("sound").innerHTML = icon(pref.muted ? "mute" : "speaker");
  $("sound").title = pref.muted ? "开启声音" : "静音";
  $("sound").setAttribute("aria-label", $("sound").title);
  for (const a of Object.values(voices)) {
    a.volume = pref.voice / 100;
    a.muted = pref.muted;
  }
  if (ctx) {
    bgm.gain.setTargetAtTime(
      pref.muted ? 0 : pref.music * (speaking ? 0.004 : 0.009),
      ctx.currentTime,
      0.1,
    );
    sfx.gain.setTargetAtTime(pref.muted ? 0 : pref.effects / 100, ctx.currentTime, 0.02);
  }
}
function stop() {
  if (!shutter.paused) {
    shutter.pause();
    shutter.currentTime = 0;
  }
  if (speaking) {
    speaking.onended = null;
    speaking.pause();
    speaking.currentTime = 0;
    speaking = null;
    levels();
  }
}
function speak(id) {
  stop();
  const a = voices[id];
  if (!a) return;
  speaking = a;
  levels();
  a.onended = () => {
    if (speaking === a) {
      speaking = null;
      levels();
    }
  };
  a.play().catch((e) => {
    if (e.name !== "AbortError") {
      stop();
      toast("请点击姓名旁的喇叭播放语音");
    }
  });
}
function storePref() {
  write("prefs", pref);
  levels();
}
$("sound").onclick = () => {
  pref.muted = !pref.muted;
  storePref();
};
$("full").hidden = !document.fullscreenEnabled;
$("full").onclick = async () => {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen();
  } catch {
    toast("当前浏览器无法切换全屏");
  }
};
document.onfullscreenchange = () => {
  $("full").innerHTML = icon(document.fullscreenElement ? "exit" : "full");
  $("full").title = document.fullscreenElement ? "退出全屏" : "全屏";
  $("full").setAttribute("aria-label", $("full").title);
};
levels();
function knock() {
  if (!ctx) return;
  for (const offset of [0.16, 0.36]) {
    const t = ctx.currentTime + offset;
    for (const f of [185, 437, 870]) {
      const osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.8, t + 0.06);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.105);
      osc.connect(g).connect(sfx);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }
}
