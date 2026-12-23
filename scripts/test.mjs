import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
import { bundle } from "./build.mjs";

const base = new URL("../src/", import.meta.url);
const bytes = (name) => readFileSync(new URL(name, base));
const story = bytes("story.js").toString();
const { makeRoute, dialogue, options, endings } = runInNewContext(
  story + "\n;({makeRoute,dialogue,options,endings})",
);
const played = new Set(),
  visited = new Set();
const lengths = [];
let paths = 0;
function check(picks) {
  const pages = makeRoute(picks);
  const decisions = pages.filter((p) => p.decision !== undefined);
  for (const [i, page] of pages.entries()) {
    assert.ok(page.text.trim());
    assert.ok(["class", "hall", "gym", "music"].includes(page.room));
    assert.ok(["", "wave", "map", "smile", "shy", "laugh", "camera", "glance"].includes(page.sprite));
    if (page.photo) assert.ok(bytes("assets/photos/" + page.photo + ".webp").length);
    if (page.sound === "shutter")
      assert.equal(bytes("assets/effects/shutter.wav").toString("ascii", 8, 12), "WAVE");
    if (page.voice) {
      assert.equal(page.text, dialogue[page.voice].zh);
      assert.ok(dialogue[page.voice].ja.trim());
      played.add(page.voice);
    }
    if (page.decision !== undefined) {
      assert.equal(page.text, pages[i - 1].text);
      assert.equal(page.decision, decisions.indexOf(page));
    }
  }
  if (picks.length < options.length) {
    const n = picks.length;
    assert.equal(pages.at(-1).decision, n);
    assert.equal(options[n].length, 2);
    for (const [j, answer] of options[n].entries()) {
      assert.ok(answer.trim());
      const next = [...picks, j];
      assert.deepEqual(makeRoute(next).slice(0, pages.length), pages, "选择不得改变之前的记录");
      check(next);
    }
  } else {
    assert.equal(decisions.length, options.length);
    assert.equal(pages.at(-1).decision, undefined);
    assert.equal(pages.at(-1).room, "music");
    assert.equal(
      pages.find((p) => ["called", "heard"].includes(p.voice)).voice,
      picks[1] ? "called" : "heard",
    );
    assert.equal(
      pages.find((p) => ["detour", "sleeve"].includes(p.voice)).voice,
      picks[0] ? "detour" : "sleeve",
    );
    const split = pages.findIndex((p) => p.date === "04.09");
    assert.equal(split, picks[2] ? 34 : 35);
    assert.equal(pages[split - 2].voice, picks[2] ? "pencil" : "first");
    const first = pages.slice(0, split),
      next = pages.slice(split);
    for (const [group, date] of [
      [first, "04.08"],
      [next, "04.09"],
    ]) {
      assert.ok(group.every((p) => p.date === date));
      assert.equal(group.filter((p) => p.voice && p.decision === undefined).length, 15);
    }
    const voiced = next.map((p) => p.voice);
    assert.ok(voiced.includes(picks[3] ? "defense" : "senior"));
    assert.deepEqual(
      Array.from(
        next.filter((p) => p.photo),
        (p) => p.photo,
      ),
      ["piano", picks[4] ? "shoes" : "book"],
    );
    assert.equal(next.filter((p) => p.sound === "shutter").length, 2);
    assert.ok(voiced.includes(picks[5] ? "again" : "space"));
    assert.equal(pages.at(-1).voice, "keys");
    const text =
      pages
        .map((p) => (p.decision === undefined ? p.text : options[p.decision][picks[p.decision]]))
        .join("") + endings[picks.at(-1)][1];
    lengths.push(text.match(/[\u4e00-\u9fff]/g).length);
    visited.add(picks.at(-1));
    paths++;
  }
}
check([]);
assert.equal(paths, 64);
console.log(
  "Han characters per playthrough:",
  Math.min(...lengths),
  lengths.reduce((a, b) => a + b, 0) / paths,
  Math.max(...lengths),
);
assert.equal(visited.size, endings.length);
assert.deepEqual([...played].sort(), Object.keys(dialogue).sort());
const files = (dir) =>
  readdirSync(new URL("assets/" + dir + "/", base))
    .filter((x) => !x.startsWith("."))
    .sort();
assert.deepEqual(
  files("voice"),
  Object.keys(dialogue)
    .map((k) => k + ".wav")
    .sort(),
);
for (const [id, item] of Object.entries(dialogue)) {
  assert.equal(item.file, "assets/voice/" + id + ".wav");
  const audio = bytes(item.file);
  assert.equal(audio.toString("ascii", 0, 4), "RIFF");
  assert.equal(audio.toString("ascii", 8, 12), "WAVE");
  assert.equal(audio.readUInt32LE(4) + 8, audio.length);
  assert.ok(audio.length > 24000);
}
for (const group of ["backgrounds", "characters", "photos"])
  for (const file of files(group)) {
    assert.equal(bytes("assets/" + group + "/" + file).toString("ascii", 8, 12), "WEBP");
    assert.equal(
      bytes("../art/" + group + "/" + file.replace(".webp", ".png")).toString("ascii", 1, 4),
      "PNG",
    );
  }
const packed = bundle();
assert.equal(packed.split("data:audio/wav;base64,").length - 1, played.size + files("effects").length);
assert.equal(
  packed.split("data:image/webp;base64,").length - 1,
  files("characters").length + files("backgrounds").length + files("photos").length,
);
assert.ok(
  packed === bytes("../index.html").toString(),
  "请先执行 node scripts/build.mjs 更新单文件游戏",
);
console.log("OK ·", paths, "paths ·", played.size, "voices · standalone HTML synchronized");
