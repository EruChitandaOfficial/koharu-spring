"use strict";
const $ = (id) => document.getElementById(id);
const icons = {
  play: '<path d="M6 4 20 12 6 20Z" fill="currentColor"/>',
  gear: '<path d="m10 2 4 0 .8 2.5 2.1 1.2 2.6-.5 2 3.5-1.8 2v2.6l1.8 2-2 3.5-2.6-.5-2.1 1.2L14 22h-4l-.8-2.5-2.1-1.2-2.6.5-2-3.5 1.8-2v-2.6l-1.8-2 2-3.5 2.6.5 2.1-1.2Z"/><circle cx="12" cy="12" r="3.4"/>',
  book: '<path d="M12 6C9 4 6 4 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  speaker: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',
  mute: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
  full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  exit: '<path d="M9 3v6H3m12-6v6h6m-6 12v-6h6M9 21v-6H3"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1" stroke-width="2.3"/>',
  down: '<path d="m4 8 8 8 8-8Z" fill="currentColor"/>',
  auto: '<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z" fill="currentColor"/>',
  skip: '<path d="m3 5 9 7-9 7Zm9 0 9 7-9 7Z"/>',
  save: '<path d="M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-8h10v8"/>',
  hide: '<path d="m3 3 18 18M9 5q7-2 13 7l-3 4m-3 2Q8 22 2 12q1-3 4-5m3 3a3.5 3.5 0 0 0 5 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  home: '<path d="M2 11 12 3 22 11M5 9v12h5v-7h4v7h5V9"/>',
};
const icon = (k) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' + icons[k] + "</svg>";
document
  .querySelectorAll("[data-i]")
  .forEach((b) => b.insertAdjacentHTML("afterbegin", icon(b.dataset.i)));
document
  .querySelectorAll("[data-path]")
  .forEach((b) =>
    b.insertAdjacentHTML("afterbegin", '<svg class="flower"><use href="#blossom"/></svg>'),
  );
for (let i = 0; i < 22; i++) {
  const p = document.createElement("i");
  p.style.cssText =
    "--left:" +
    (((i * 37) % 115) - 25) +
    "%;--w:" +
    (8 + ((i * 7) % 15)) +
    "px;--t:" +
    (11 + ((i * 3) % 13)) +
    "s;--delay:-" +
    i * 2.73 +
    "s";
  $("petals").append(p);
}
const prefix = "koharu.spring.v3.";
const cache = {};
function read(k) {
  try {
    return JSON.parse(localStorage.getItem(prefix + k));
  } catch {
    return cache[k];
  }
}
function write(k, v) {
  cache[k] = v;
  try {
    localStorage.setItem(prefix + k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}
const defaults = { music: 28, voice: 95, effects: 35, speed: 66, wait: 18, petals: true, muted: false };
let pref = { ...defaults, ...read("prefs") };
let toastTimer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("toast").hidden = true), 1900);
}
