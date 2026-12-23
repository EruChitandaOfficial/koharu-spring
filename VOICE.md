# 日语合成配音

小春在本试读版中的日语对白使用 Microsoft 在线合成语音 ja-JP-NanamiNeural，经 edge-tts 合成并调整停顿。项目随附已生成的 WAV，游戏运行时不会请求语音服务。没有随包分发语音模型。水野澪由玩家代入，不配音。

音频范围包括 src/assets/voice/ 下的 WAV 和离线 HTML 中内嵌的同一批音频。项目对这批合成录音不另授 MIT 或 CC BY 4.0 许可，也不代表服务提供方授予独立提取、再许可或其他用途的权利。需要复用录音时，请向相应的服务提供方核实适用条件。日文朗读稿与中文台词按 CONTENT.md 单独授权。

## 换用自己的配音

1. 在 src/story.js 的 dialogue 中找到台词 ID。zh 是中文字幕，ja 是日文朗读稿，file 是相对于 src/ 的音频路径。
2. 将自行录制或已取得授权的音频导出为标准 PCM WAV，沿用文件名替换。现有录音为单声道、16 位、25 kHz。
3. 同步更新本说明，再执行 node scripts/build.mjs 和 node scripts/test.mjs。请检查各条分支的语速、音量和回看重播效果。

背景音乐、按钮音效和轻敲声由 src/audio.js 在浏览器本地生成。

## 相机音效

src/assets/effects/shutter.wav 是使用 OpenAI Sound 生成并剪辑的单次快门声，随游戏提供，使用「按键音效」滑块调整音量。该文件与 HTML 中的内嵌副本单列，不另授 MIT 或 CC BY 4.0 许可。若要替换，可以沿用文件名放入自己的 WAV 文件，随后重新打包。
