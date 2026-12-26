# 雪境 · 落日雪道

打开网页就能玩的第一人称滑雪。从山顶小屋出发，在落日里滑 4 公里，躲过雪崩、穿过冰洞，一路滑进亮着灯笼的小镇，镇上有四个小伙伴在等你。

**在线试玩：https://fanhhh1103.github.io/alpine-snow-ski-3d/**

> First-person skiing in the browser: a 4 km sunset descent to a lantern-lit village. Three.js + WebGL 2. Code, character models and textures are MIT; the sounds are CC0. See [NOTICE.md](NOTICE.md) for details.

## 怎么玩

| 操作 | 按键 |
| --- | --- |
| 加速、刹车 | W / S，或 ↑ ↓ |
| 压弯 | A / D，或 ← → |
| 跳跃、空中抓板 | 空格 |
| 转体 | E |
| 换成跟拍视角 | V |
| 回头看 | C |
| 重来 | R |

手机上按住左右键压弯，轻点跳跃。滑完会给一张成绩单。

## 在自己电脑上跑

先装好 [Node.js](https://nodejs.org/)（18、20，或 22 以上）和 Git，再用一个支持 WebGL 2 的浏览器打开。

```sh
git clone https://github.com/fanhhh1103/alpine-snow-ski-3d.git
cd alpine-snow-ski-3d/source
npm ci
npm run dev
```

然后打开 http://127.0.0.1:5180/ ，改了代码保存就能看到。

要生成能放到网上的成品：

```sh
npm run build
npm run preview
```

成品在 `source/dist/`，打开 http://127.0.0.1:4180/ 就能看。不改代码的话，构建出来的文件和线上试玩用的一模一样，可以自己比一下：

```sh
for d in assets audio gi materials; do diff -r dist/$d ../$d; done; diff dist/index.html ../index.html && echo 比完了，上面没有别的输出就是一样
```

## 文件夹里都是什么

| 位置 | 内容 |
| --- | --- |
| `source/` | 源代码，要改就改这里 |
| `source/src/main.ts` | 从这里看起：按键、镜头和主循环 |
| `source/src/engine/slope.ts`、`course.ts` | 雪山地形和雪道 |
| `source/src/engine/snow.ts`、`spray.ts`、`avalanche.ts` | 雪面、溅起的雪、雪崩 |
| `source/src/engine/resort/` | 小镇、缆车和木屋 |
| `source/dimillian-studio/probe/` | 调试和拍照用的小工具，按 H 可以叫出面板 |
| `index.html`、`assets/`、`audio/`、`gi/`、`materials/` | 构建好的成品，线上试玩直接用的就是这些 |

模型、贴图、声音只在根目录放一份，构建时会自动复制到 `source/public/`。
`gi/` 是两间木屋里的光照，用自己写的光线追踪程序提前算好存成图片。那个程序没有放进来，不影响运行。

## 用了哪些别人的东西

| 东西 | 用在哪 | 许可 |
| --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | 画 3D 画面 | MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt) |
| [Vite](https://github.com/vitejs/vite)、[TypeScript](https://github.com/microsoft/TypeScript) | 开发和构建工具 | MIT、Apache 2.0 |
| 8 段 [Freesound](https://freesound.org/) 实录 | 雪崩、缆车、欢呼、风铃 | CC0 1.0，逐条列在 [NOTICE.md](NOTICE.md) |

五个角色模型用 Tripo AI 生成后再绑骨，木头、石头、毛毯这些贴图用 AI 图像工具生成。没有带字体文件。

灵感来自 [@Jackson77li](https://x.com/Jackson77li/status/2134466757062709751) 的 *PROJECT WHITEOUT*。

## 许可

代码、角色模型和贴图都是 [MIT](LICENSE)，可以随便用、改了再发、拿去商用，留着版权声明就行。声音是 CC0 1.0，连署名都不用。

每个文件的来历和许可见 [NOTICE.md](NOTICE.md)。

© 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）
