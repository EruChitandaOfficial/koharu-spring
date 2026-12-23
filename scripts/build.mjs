// 使用本地文件生成一份可直接分享的 HTML。无需网络、包管理器或压缩插件。
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
export function bundle() {
  const notices = ["LICENSE", "CONTENT.md", "VOICE.md"].map(read).join("\n");
  const html = read("src/index.html")
    .replace(
      /<link rel="stylesheet" href="([\w.-]+\.css)"\s*\/?>/,
      (_, file) => "<style>\n" + read("src/" + file) + "</style>",
    )
    .replace(
      /<script src="([\w.-]+\.js)"><\/script>/g,
      (_, file) =>
        "<script>\n" + read("src/" + file).replace(/<\/script/gi, "<\\/script") + "</script>",
    )
    .replace(/assets\/[a-z0-9_/-]+\.(webp|wav)/gi, (path, ext) => {
      const data = readFileSync(new URL("src/" + path, root));
      return (
        "data:" + (ext === "wav" ? "audio/wav" : "image/webp") + ";base64," + data.toString("base64")
      );
    });
  if (/(?:src|href)="(?!#|data:)|["']assets\//.test(html)) throw Error("仍有未内嵌的资源");
  return html.replace(
    '<html lang="zh-CN">',
    () => '<html lang="zh-CN">\n<!--\n' + notices.replaceAll("--", "—") + "\n-->",
  );
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const out = new URL("index.html", root),
    html = bundle();
  writeFileSync(out, html);
  console.log(fileURLToPath(out), Buffer.byteLength(html), "bytes");
}
