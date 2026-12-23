"use strict";
const scenes = {
  music: { label: "音乐教室", image: "assets/backgrounds/music.webp" },
  class: { label: "高二三班", image: "assets/backgrounds/class.webp" },
  hall: { label: "教学楼连廊", image: "assets/backgrounds/hall.webp" },
  gym: { label: "体育馆", image: "assets/backgrounds/gym.webp" },
};
const photos = {
  piano: {
    file: "assets/photos/piano.webp",
    label: "三角钢琴",
    alt: "琴盖上倒映着整树樱花，底下只露出一排琴键",
  },
  book: {
    file: "assets/photos/book.webp",
    label: "新课本",
    alt: "新发的音乐课本正合起来，两侧的书页悬在半空",
  },
  shoes: {
    file: "assets/photos/shoes.webp",
    label: "室内鞋",
    alt: "新旧两双室内鞋并排放着，旧鞋的后跟写着 2-3",
  },
};
const sprites = {
  camera: "assets/characters/camera.webp",
  glance: "assets/characters/glance.webp",
  wave: $("portrait").getAttribute("src"),
  smile: "assets/characters/smile.webp",
  map: "assets/characters/map.webp",
  shy: "assets/characters/shy.webp",
  laugh: "assets/characters/laugh.webp",
};
const descriptions = {
  camera: "小春捧着相机，得意地微笑",
  glance: "小春抱着相机，有些不好意思地瞥向一旁",
  wave: "朝仓小春从前座回头挥手",
  smile: "小春回过头，笑弯了眼睛",
  map: "小春摊开折好的校园地图",
  shy: "小春拿着地图，有些不好意思地移开视线",
  laugh: "小春捧着地图笑了起来",
};
const pics = Object.values(sprites)
  .concat(Object.values(photos).map((p) => p.file))
  .concat(Object.values(scenes).map((s) => s.image))
  .map((url) => {
    const img = new Image();
    img.src = url;
    return img;
  });
let picks = [],
  pages = makeRoute([]),
  index = 0,
  screen = "home",
  auto = false,
  typing,
  deadline = 0,
  hidden = false,
  popup = "",
  paused = false;
const current = () => pages[index];
const isPlaying = () => screen === "play";
function isDecision() {
  return isPlaying() && current().decision !== undefined;
}
function setAuto(value) {
  auto = value;
  $("auto").classList.toggle("on", value);
  $("auto").setAttribute("aria-pressed", String(value));
  deadline = 0;
}
function finishText() {
  clearInterval(typing);
  typing = null;
  $("text").textContent = current().text;
  $("go").hidden = isDecision();
  deadline = 0;
}
function showText(instant) {
  const s = current().text;
  $("text").textContent = "";
  $("go").hidden = true;
  if (instant || pref.speed >= 100) {
    finishText();
    return;
  }
  let i = 0;
  typing = setInterval(
    () => {
      if ($("modal").open) return;
      $("text").textContent = s.slice(0, ++i);
      if (i >= s.length) finishText();
    },
    12 + (100 - pref.speed) * 0.86,
  );
}
function hideUI(value) {
  hidden = value;
  $("choices").hidden = value || !isDecision();
  $("panel").hidden = $("day").hidden = $("corner").hidden = value;
}
const choiceButtons = [...document.querySelectorAll("#choices button")];
const roomEl = document.querySelector(".room");
function drawScene(room, sprite) {
  if (roomEl.dataset.room !== room) {
    roomEl.dataset.room = room;
    roomEl.style.backgroundImage = 'url("' + scenes[room].image + '")';
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      roomEl.animate([{ opacity: 0.32 }, { opacity: 1 }], { duration: 510, easing: "ease-out" });
  }
  $("world").dataset.room = room;
  $("place").textContent = scenes[room].label;
  $("portrait").classList.toggle("away", !sprite);
  if (sprite && $("portrait").dataset.pose !== sprite) {
    $("portrait").src = sprites[sprite];
    $("portrait").alt = descriptions[sprite];
    $("portrait").dataset.pose = sprite;
  }
  $("petals").hidden = !pref.petals || ["gym", "music"].includes(room);
}
function resetFrame(mode) {
  stop();
  clearInterval(typing);
  typing = null;
  deadline = 0;
  $("toast").hidden = true;
  screen = mode;
  if (mode !== "play" || isDecision()) setAuto(false);
  $("title").hidden = screen !== "home";
  $("scene").hidden = !isPlaying();
  $("end").hidden = screen !== "end";
  $("world").classList.toggle("home", screen === "home");
  $("world").classList.toggle("choosing", isDecision());
  hideUI(false);
}
function home() {
  $("world").classList.remove("hasPhoto");
  resetFrame("home");
  drawScene("class", "wave");
}
function ending() {
  resetFrame("end");
  const [heading, tail] = endings[picks.at(-1)];
  $("end-title").textContent = heading;
  $("ending").textContent = tail;
}
function snapshot() {
  return { picks: [...picks], index, time: Date.now() };
}
// 最后的选择使用玩家刚刚参与拍摄的照片。读档和改选都会重新生成此处的配对。
function showPageArt(page) {
  const compare = page.decision === options.length - 1;
  $("choices").classList.toggle("compare", compare);
  const image = photos[page.photo];
  $("photoPane").hidden = !image;
  if (image) {
    $("photo").src = image.file;
    $("photo").alt = image.alt;
  }
  $("world").classList.toggle("hasPhoto", Boolean(image));
  drawScene(page.room, compare ? "" : page.sprite);
  $("date").textContent = page.date;
  if (!isDecision()) return;
  choiceButtons.forEach((b, j) => {
    b.querySelector("span").textContent = options[page.decision][j];
    b.querySelector("img")?.remove();
    if (compare) {
      const shot = photos[j ? (picks[4] ? "shoes" : "book") : "piano"];
      const preview = new Image();
      preview.src = shot.file;
      preview.alt = shot.alt;
      b.prepend(preview);
      b.querySelector("span").textContent = shot.label;
    }
  });
}
function render(i, fast = false) {
  index = i;
  resetFrame("play");
  const p = current(),
    ask = isDecision();
  showPageArt(p);
  $("who").classList.toggle("narrator", !p.voice);
  $("speaker").textContent = p.voice ? "朝仓小春" : "水野澪";
  $("again").hidden = !p.voice;
  showText(fast || ask);
  if (!ask && !fast) {
    if (p.sound === "knock") knock();
    if (p.sound === "shutter") {
      shutter.currentTime = 0;
      shutter.play().catch(() => {});
    }
    if (p.voice) speak(p.voice);
  }
  if (!write("slot0", snapshot()) && index === 0) toast("当前浏览器仅能临时存档");
}
function resume(data) {
  picks = [...data.picks];
  pages = makeRoute(picks);
  render(data.index);
}
function revisit(n) {
  picks = picks.slice(0, n);
  pages = makeRoute(picks);
  render(pages.length - 1);
}
function advance() {
  if (hidden) {
    hideUI(false);
    return;
  }
  if (!isPlaying() || isDecision() || $("modal").open) return;
  if (typing) {
    finishText();
    return;
  }
  if (index + 1 >= pages.length) ending();
  else render(index + 1);
}
$("start").onclick = () => resume({ picks: [], index: 0 });
$("scene").onclick = (e) => {
  if (!e.target.closest("button,nav,#who")) advance();
};
$("again").onclick = () => {
  setAuto(false);
  speak(current().voice);
};
$("auto").onclick = () => setAuto(!auto);
$("skip").onclick = () => {
  setAuto(false);
  if (isDecision()) return;
  if (index === pages.length - 1) ending();
  else render(pages.length - 1);
};
$("skip").title = "快进到下一个选择或最后一句";
$("hide").onclick = () => {
  setAuto(false);
  hideUI(true);
};
$("retry").onclick = () => revisit(options.length - 1);
$("restart").onclick = () => revisit(0);
$("back").onclick = home;
choiceButtons.forEach(
  (button, j) =>
    (button.onclick = () => {
      if (!isDecision() || hidden) return;
      picks.push(j);
      pages = makeRoute(picks);
      render(index + 1);
    }),
);
setInterval(() => {
  if (!auto || speaking || typing || hidden || $("modal").open || document.hidden) {
    deadline = 0;
    return;
  }
  if (!deadline) deadline = Date.now() + pref.wait * 100;
  if (deadline <= Date.now()) advance();
}, 90);
function logItems() {
  const entries = [];
  for (let i = 0; i <= index; i++) {
    const p = pages[i];
    if (p.decision === undefined) entries.push([p.voice ? "朝仓小春" : "水野澪", p.text, p.voice]);
    else if (p.decision < picks.length)
      entries.push(["水野澪", options[p.decision][picks[p.decision]], null, p.decision]);
  }
  return entries;
}
function getSave(id) {
  const data = read("slot" + id);
  if (
    !data ||
    !Array.isArray(data.picks) ||
    data.picks.length > options.length ||
    !data.picks.every((n) => n === 0 || n === 1) ||
    !Number.isInteger(data.index)
  )
    return;
  const route = makeRoute(data.picks),
    p = route[data.index];
  if (
    !p ||
    route.slice(0, data.index).filter((x) => x.decision !== undefined).length !== data.picks.length
  )
    return;
  return {
    ...data,
    label:
      p.date + " · " + scenes[p.room].label + " · " + (p.decision !== undefined ? "选择回答" : p.text),
  };
}
const names = {
  chapter: "四月九日 · 樱花除外",
  settings: "游戏设置",
  history: "对话回看",
  save: "保存进度",
  load: "读取存档",
};
function closeMenu() {
  $("modal").close();
  if (popup === "history") stop();
  if (paused && speaking) {
    const track = speaking;
    track.play().catch(() => {
      if (track === speaking) stop();
    });
  }
  paused = false;
  popup = "";
}
// 无旧存档时也可从第二天起读，先确认前一天的选项，沿用相同的剧情与回看逻辑。
function buildRecap(box) {
  const saved = getSave(0)?.picks || [];
  const firstDay = recapLabels.map((_, i) => saved[i] ?? 0);
  box.append($("recap").content.cloneNode(true));
  const labels = ["带路", "招呼", "午休"];
  recapLabels.forEach((pair, i) => {
    const row = document.createElement("div");
    row.className = "recapRow";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", labels[i]);
    const tag = document.createElement("b");
    tag.textContent = labels[i];
    row.append(tag);
    pair.forEach((label, j) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.setAttribute("aria-pressed", String(firstDay[i] === j));
      b.onclick = () => {
        firstDay[i] = j;
        row
          .querySelectorAll("button")
          .forEach((button, k) => button.setAttribute("aria-pressed", String(k === j)));
      };
      row.append(b);
    });
    box.querySelector(".recapRows").append(row);
  });
  $("beginDay").onclick = () => {
    const start = makeRoute(firstDay).findIndex((p) => p.date === "04.09");
    closeMenu();
    resume({ picks: firstDay, index: start });
  };
}
function menu(kind) {
  if (!$("modal").open) {
    setAuto(false);
    if (speaking) {
      if (kind === "history") stop();
      else {
        speaking.pause();
        paused = true;
      }
    }
  }
  popup = kind;
  $("heading").textContent = names[kind];
  const box = $("content");
  box.replaceChildren();
  if (kind === "chapter") {
    buildRecap(box);
  } else if (kind === "settings") {
    const defs = [
      ["voice", "小春语音", 0, 100],
      ["music", "背景音乐", 0, 100],
      ["effects", "按键音效", 0, 100],
      ["speed", "文字速度", 0, 100],
      ["wait", "自动间隔", 5, 50],
    ];
    const label = (k) =>
      k === "wait"
        ? (pref[k] / 10).toFixed(1) + "秒"
        : k === "speed" && pref[k] === 100
          ? "瞬显"
          : pref[k] + "%";
    for (const [key, title, min, max] of defs) {
      const row = document.createElement("label");
      row.className = "setting";
      row.innerHTML =
        title +
        '<input type="range" min="' +
        min +
        '" max="' +
        max +
        '" value="' +
        pref[key] +
        '"><output>' +
        label(key) +
        "</output>";
      row.querySelector("input").oninput = (e) => {
        pref[key] = +e.target.value;
        row.lastChild.textContent = label(key);
        storePref();
      };
      box.append(row);
    }
    box.insertAdjacentHTML(
      "beforeend",
      '<div class="toggles"><label><input id="fx" type="checkbox">飘落花瓣</label><label><input id="mute" type="checkbox">全部静音</label></div><p class="hint">点击画面或按空格推进，按 H 隐藏界面，按 Esc 返回。自动模式会等小春说完再计时。</p><footer><button class="flat" id="reset">恢复默认</button><button id="return" class="flat">' +
        icon(isPlaying() ? "home" : "close") +
        (isPlaying() ? "返回标题" : "关闭设置") +
        "</button></footer>",
    );
    $("fx").checked = pref.petals;
    $("mute").checked = pref.muted;
    $("fx").onchange = (e) => {
      pref.petals = e.target.checked;
      storePref();
    };
    $("mute").onchange = (e) => {
      pref.muted = e.target.checked;
      storePref();
    };
    $("reset").onclick = () => {
      pref = { ...defaults };
      storePref();
      menu(kind);
    };
    $("return").onclick = () => {
      const playing = isPlaying();
      closeMenu();
      if (playing) home();
    };
  } else if (kind === "history") {
    for (const [i, [name, txt, key, decision]] of logItems().entries()) {
      if (!i || pages[i - 1].date !== pages[i].date) {
        const heading = document.createElement("h3");
        heading.className = "logChapter";
        heading.textContent = pages[i].date === "04.08" ? "04.08　纸上的窗" : "04.09　樱花除外";
        box.append(heading);
      }
      const item = document.createElement("div");
      item.className = "log";
      item.innerHTML =
        "<b>" +
        name +
        "</b>" +
        (voices[key] ? '<button aria-label="重听语音">' + icon("speaker") + "</button>" : "") +
        "<div>" +
        txt +
        "</div>";
      if (voices[key]) item.querySelector("button").onclick = () => speak(key);
      if (decision !== undefined) {
        const redo = document.createElement("button");
        redo.textContent = "重新选择";
        redo.className = "redo";
        redo.onclick = () => {
          closeMenu();
          revisit(decision);
        };
        item.prepend(redo);
      }
      box.append(item);
    }
  } else {
    const saving = kind === "save";
    for (let i = saving ? 1 : 0; i <= 3; i++) {
      const data = getSave(i),
        b = document.createElement("button");
      b.className = "slot";
      b.disabled = !saving && !data;
      b.innerHTML =
        "<b>" +
        (i ? "存档 0" + i : "自动存档") +
        "</b>" +
        (data
          ? "<time>" +
            new Date(data.time).toLocaleString("zh-CN", {
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            }) +
            "</time>"
          : "") +
        "<div>" +
        (data ? data.label : "空白存档") +
        "</div>";
      b.onclick = () => {
        if (!saving) {
          closeMenu();
          resume(data);
          return;
        }
        if (data && !b.dataset.confirm) {
          b.dataset.confirm = 1;
          b.lastChild.textContent = "再次点击，确认覆盖此存档";
          return;
        }
        const ok = write("slot" + i, snapshot());
        closeMenu();
        toast(ok ? "进度已保存" : "已临时保存，关闭页面后失效");
      };
      box.append(b);
    }
    if (!saving && !getSave(0))
      box.insertAdjacentHTML("beforeend", '<p class="hint">开始游戏后，会自动记录阅读进度。</p>');
  }
  if (!$("modal").open) $("modal").showModal();
  $("modal").scrollTop = kind === "history" ? $("modal").scrollHeight : 0;
}
document.querySelectorAll("[data-do]").forEach((b) => (b.onclick = () => menu(b.dataset.do)));
$("modal").oncancel = (e) => {
  e.preventDefault();
  closeMenu();
};
$("modal").onclick = (e) => {
  if (e.target === $("modal")) {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      closeMenu();
  }
};
$("close").onclick = closeMenu;
document.addEventListener("keydown", (e) => {
  if ($("modal").open || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  if (e.key === "Escape" && hidden) {
    hideUI(false);
    return;
  }
  if (!isPlaying()) return;
  if (e.key === "Escape") {
    menu("settings");
    return;
  }
  if (e.key.toLowerCase() === "h") {
    setAuto(false);
    hideUI(!hidden);
    return;
  }
  if (isDecision() && !hidden) {
    if (e.key === "1" || e.key === "2") choiceButtons[Number(e.key) - 1].click();
    return;
  }
  if (e.code === "Space" || (e.key === "Enter" && !e.target.matches("button:focus-visible"))) {
    e.preventDefault();
    unlock();
    advance();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (ctx) ctx.suspend();
    if (speaking) speaking.pause();
  } else {
    if (ctx) ctx.resume();
    if (speaking && !paused) speaking.play().catch(stop);
  }
});

home();
