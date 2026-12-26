# 每个文件的许可和来历

代码、角色模型、贴图和烘焙光照都按 [LICENSE](LICENSE) 里的 MIT 提供，声音是 CC0 1.0。

> The code, character models, textures and baked lighting are provided under the MIT License in LICENSE. The sounds are CC0 1.0.

## 代码：MIT

- `source/` 里的全部代码。
- 根目录的 `index.html` 和 `assets/` 里的 `.js` 文件，它们是 `source/` 构建出来的。里面打包了 Three.js，那部分是 three.js authors 的 MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt)。

## 模型、贴图和光照：MIT

| 文件 | 是什么 | 来历 |
| --- | --- | --- |
| `assets/*_chibi_rigged.glb` | 五个角色：大肥鱼、小克、白龙、Grok娘、哈基米 | Tripo AI 生成，再绑骨、做动作 |
| `materials/*.webp` | 云杉木、胡桃木、地板、炉石、岩石、旧铁、毛毯、粉雪、针叶的贴图 | AI 图像工具（imagegen）生成 |
| `gi/` | 山顶小屋和山下热汤屋里的光照 | 自己写的光线追踪程序算的 |

© 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）。可以用到自己的作品里、改了再发、拿去商用，留着版权声明就行。

## 声音：CC0 1.0

`audio/` 里的声音都是从下面这些实录里剪出来的，做了剪切、叠加、滤波和音量调整。原录音都是 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，剪好的文件也同样按 CC0 1.0 提供。CC0 不要求署名，这里列出来是为了致谢，也方便你找到原声。

| 文件 | 原录音 | 作者 |
| --- | --- | --- |
| `rumble.mp3` | [G43-11-Earth Quake.wav](https://freesound.org/people/craigsmith/sounds/438690/) | craigsmith |
| `slide.mp3` | [Snow - Collapse and fall](https://freesound.org/people/Vrymaa/sounds/775014/) | Vrymaa |
| `gondola.mp3` | [chairlift.aif](https://freesound.org/people/dmartinp/sounds/263134/)、[remontée mécanique ski moteur.wav](https://freesound.org/people/indieground/sounds/223829/) | dmartinp、indieground |
| `sheave.mp3` | [Passing Chairlift Tower](https://freesound.org/people/andriiperevodchyk/sounds/519459/) | andriiperevodchyk |
| `cheer.mp3` | [Small crowd cheering](https://freesound.org/people/misjoc/sounds/400590/)、[yay.wav](https://freesound.org/people/dr_skitz/sounds/353923/) | misjoc、dr_skitz |
| `chimes.mp3` | [Wind Chimes.wav](https://freesound.org/people/MrCisum/sounds/336664/) | MrCisum |
