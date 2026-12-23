# 前座的春天 · 春日篇

**纸上的窗 · 樱花除外**　｜　校园百合视觉小说 · 开场试读　｜　简体中文界面与字幕 · 日语配音

[下载单文件游戏](https://github.com/EruChitandaOfficial/koharu-spring/releases/download/v1.2.0/koharu-spring-1.2.0.html)　·　[下载完整工程 ZIP](https://github.com/EruChitandaOfficial/koharu-spring/releases/download/v1.2.0/koharu-spring-1.2.0.zip)　·　[版本说明](https://github.com/EruChitandaOfficial/koharu-spring/releases/tag/v1.2.0)

![春日篇标题画面，朝仓小春从前座回头挥手](docs/title.jpg)

四月八日，京都府立青叶高中。你是水野澪，校刊部里负责画图的女生。高二分班第一天，坐在你前面的朝仓小春正用指尖蹭校刊上的一块灰。

那张图是你画的。你刚摸出橡皮，她就回过头来。

**四月九日《樱花除外》**　放学后，你在音乐教室遇到了带着相机的小春。摄影部要她拍一张春天的照片，唯一的条件是不能拍樱花。

![音乐教室里的小春](docs/music.jpg)

本次试读写到开学第二天下午。两天共有六次选择、64 种组合，结尾有两段小插曲。每条路线能听到 30 句小春的日语配音，全部分支共用 46 条录音。你们拍下的照片会出现在最后一次选择里。

## 开始游戏

把上方的 HTML 保存到电脑，或解压工程后双击根目录的 `index.html`。推荐使用新版 Chrome 或 Edge。图片和声音已内嵌，可以断网游玩，无需安装程序或启动服务器。转发游戏时只需发送这一份 HTML。

**读过第一天？** 在标题页选「从第二天开始」，确认或改选昨天的三件小事。能读取本机自动存档时会优先选中上次的回答。进入第二天后，仍可通过「回看」回到第一天。

| 操作 | 用法 |
| --- | --- |
| 阅读 | 点击画面或按空格。文字出现时再按一次可显示整句 |
| 选择 | 点击选项或按数字键 1、2 |
| 重听和改选 | 点姓名旁的喇叭，或打开「回看」重播、重新选择 |
| 自动与快进 | 自动会等待语音结束，快进会停在下次选择或本段最后一句 |
| 界面 | H 隐藏或恢复界面，Esc 打开设置或关闭弹窗 |
| 进度 | 一个自动存档、三个手动存档，保存在当前浏览器 |

本版沿用 v1.1 的存档格式。浏览器限制本地存储时只能临时存档。不同设备、浏览器或文件位置之间，进度不会自动同步。

## 修改工程

直接用浏览器打开 [src/index.html](src/index.html) 可调试分文件版本。保留目录结构，修改后刷新。请从 `src/` 开始编辑，重新构建时会覆盖根目录的 `index.html`。

| 位置 | 内容 |
| --- | --- |
| [src/story.js](src/story.js) | 角色台词、日语朗读稿、语音路径、选项和场景顺序 |
| [src/game.js](src/game.js) | 画面调度、文本、回看、读档和输入 |
| [src/ui.js](src/ui.js)、[src/style.css](src/style.css) | 图标、偏好设置、桌面和移动端布局 |
| [src/audio.js](src/audio.js) | 声音播放、Web Audio 实时演奏的伴奏、按键声与轻敲声 |
| [src/assets/voice](src/assets/voice) | 按台词 ID 命名的单声道 WAV |
| [src/assets/effects](src/assets/effects) | 拍摄时的快门音效 |
| [art/photos](art/photos) 和 [src/assets/photos](src/assets/photos) | 三张剧情照片的 PNG 原图与 WebP 文件 |
| [art/backgrounds](art/backgrounds)、[art/characters](art/characters) | 四张背景与七张透明角色立绘的 PNG 原图 |
| [src/assets/backgrounds](src/assets/backgrounds)、[src/assets/characters](src/assets/characters) | 游戏实际加载的同名 WebP |
| [scripts](scripts) | 离线打包和分支测试脚本 |

更换美术时请同步替换 PNG 原图和 WebP 运行文件。添加台词时用同一个 ID 关联 `dialogue`、`say()` 与 WAV 文件。小春的语音随台词播放，澪以第一人称叙述。

用 Node.js 20 或更新版本在仓库根目录运行以下命令。两项脚本只依赖 Node.js 内置模块。

```sh
node scripts/build.mjs
node scripts/test.mjs
```

构建命令生成单文件游戏，并将三份授权说明嵌入文件。测试遍历 64 种选择组合，检查语音、图像、分支连续性及打包结果是否与源码一致。

## 授权与署名

- 程序代码采用 [MIT](LICENSE)。
- 原创剧本及美术采用 [CC BY 4.0](CONTENT.md)。立绘与场景使用 AI 辅助绘制。
- 合成配音和相机音效单列，来源与替换方法见 [声音说明](VOICE.md)。
