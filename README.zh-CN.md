<h1 align="center">Awesome Pokémon 3D</h1>

<p align="center">
  <img src="docs/images/badges/javascript.svg" alt="JavaScript" height="20">
  <img src="docs/images/badges/three.svg" alt="Three.js" height="20">
  <img src="docs/images/badges/webgl.svg" alt="WebGL 2" height="20">
  <img src="docs/images/badges/glb.svg" alt="GLB" height="20">
  <img src="docs/images/badges/draco.svg" alt="Draco" height="20">
  <img src="docs/images/badges/pokeapi.svg" alt="PokéAPI" height="20">
</p>

<p align="center">
  <a href="README.zh-TW.md"><img src="docs/images/badges/zh-TW.svg" alt="繁體中文" height="20"></a>
  <a href="README.zh-CN.md"><img src="docs/images/badges/zh-CN.svg" alt="简体中文" height="20"></a>
  <a href="README.md"><img src="docs/images/badges/en.svg" alt="English" height="20"></a>
  <a href="README.ja.md"><img src="docs/images/badges/ja.svg" alt="日本語" height="20"></a>
  <a href="README.ko.md"><img src="docs/images/badges/ko.svg" alt="한국어" height="20"></a>
</p>

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6"><img src="docs/images/posters/kanto-zh-CN.jpg" width="900" alt="喷火龙 · 360° 模型预览 ✦ 跨世代搜索"></a></p>

**在浏览器打开 3D 宝可梦图鉴。** 找到你喜欢的宝可梦，转一圈看细节、比较进化前后的能力值。有模型的话，还能下载 GLB。不用安装。

**[打开 3D 图鉴 →](https://jaylooloomi.github.io/awesome-pokemon-3d/)** · [试看火球鼠](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

- **找宝可梦：** 用名称或全国图鉴编号搜索，切换可用形态、查看进化路线。
- **看模型、比能力值：** 旋转、缩放；桌面专业模式还能看线框与网格统计。
- **取得 GLB：** 有匹配模型即可下载，也能从 [JSON 模型索引](web/data/dex.json) 查对应文件。重用前请先看[来源与授权说明](#来源与授权)。

**收录范围：** 1,025 种图鉴条目、1,322 笔 GLB 路径（含不同形态），其中 35 个 GLB 随附于仓库。不是每种宝可梦都有模型，GLB 也不是可直接打印的 STL／3MF。

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/explore-cn.jpg" width="900" alt="城都图鉴中的火球鼠与完整进化路线"></a><br><sub>点图即可旋转查看火球鼠。</sub></p>

## 使用情境

| 想做什么 | 怎么用 |
| --- | --- |
| 快速找到喜欢的宝可梦 | 用名称或全国编号跨九个世代搜索。只记得火球鼠，也能沿进化路线找到火岩鼠和火暴兽。 |
| 挑选 3D 打印素材 | 旋转查看轮廓、细小零件与接地位置，再下载 GLB 修模和切片。 |
| 参考造型自己建模 | 切换正面、侧面和背面比对比例，再开线框观察表面如何构成。 |
| 开发 Three.js 网站 | 先用下方范例测试加载，再从形态索引查出各模型网址。 |
| 补齐缺少的素材 | 依图鉴编号提交可编辑源文件、GLB 预览、重建说明和授权。 |

## 从一只宝可梦开始

打开预览，选择可用形态，拖曳旋转或缩放。电脑版切换到「专业模式」可看网格数、三角面数、线框及下载源文件。手机版可直接从预览下方下载。

| 全国编号 | 交互预览 | 内附文件 |
| --- | --- | --- |
| #0155 | [火球鼠 Cyndaquil](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155) | [155.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/155.glb) |
| #0006 | [喷火龙 Charizard](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [皮卡丘 Pikachu](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [木守宫 Treecko](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

<p align="center"><img src="docs/images/inspect-cn.jpg" width="900" alt="火球鼠线框与网格数据"></p>

## 比较种族值

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/posters/johto-zh-CN.jpg" width="900" alt="火球鼠 · 进化路线 ✦ 六项种族值对比"></a></p>

点击进化路线中的另一只宝可梦。实线是目前形态，虚线是上一次选取的对象。六轴统一使用 0 到 255 的刻度，能力旁的正负数代表差值。[PokéAPI 数据](web/data/stats.json) · [更新脚本](tools/build_stats.py)

## 如何准备 3D 打印

**网站提供 GLB 预览和下载，尚未提供可直接打印的 STL 或 3MF。** 例如火球鼠背上的火焰，从正面看似连在身上，实际网格可能分离。选模时先从背面和底部检查接点。

1. 将 GLB 导入网格编辑器，设置成品尺寸，检查破洞、分离零件和薄壁。
2. 修补网格，视需要加底座，再导出切片软件支持的 STL 或 3MF。
3. 在切片软件逐层预览，确认支撑与接地面。分享文件或贩售成品前请确认来源授权。

## 素材索引

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252"><img src="docs/images/posters/hoenn-zh-CN.jpg" width="900" alt="木守宫 · 线框查看 ✦ 下载 GLB 模型"></a></p>

全国图鉴编号串起名称、缩略图、进化数据和各种形态。目前收录第 1 至 9 世代共 **1,025 个物种**，**1,322 个上游 GLB 路径**包含同一物种的不同形态。仓库内附 **35 个 GLB**，其余已匹配模型按需连接加载。

| 资源 | 文件 |
| --- | --- |
| 模型与缩略图 | [GLB](web/models/) · [PNG](web/thumb/) |
| 形态和上游路径 | [dex.json](web/data/dex.json) · [availability.json](web/data/availability.json) |
| 物种、属性和进化 | [species.json](web/data/species.json) · [types.json](web/data/types.json) · [lineage.json](web/data/lineage.json) |
| 繁中、简中、英文、日文、韩文名称与介绍 | [translations.json](web/data/translations.json) |
| Three.js 查看器 | [app.js](web/src/app.js) · [vendor](web/vendor/) |

在图鉴网站的浏览器控制台运行以下范例，列出火球鼠的形态和网址。加载压缩模型时，查看器需支持 Draco 和 WebP。

```js
const dex = await fetch('./data/dex.json').then(response => response.json())
const entry = dex.pokemon.find(p => p.id === 155)
console.table(entry?.forms.map(({ name, model }) => ({ name, model })) ?? [])
```

<details>
<summary><b>使用 Python 3 在本机预览</b></summary>

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

[打开本机图鉴](http://127.0.0.1:8793/)

</details>

## 常见问题

**为什么图鉴有这只，却没有模型？** 物种清单和模型索引分开维护。尚未匹配可能需要修正网址或补上新素材。

**下载仓库就能全部脱机使用吗？** 内附文件可以脱机取得，外部模型与缩略图仍需连接。

## 贡献素材

先核对现有素材与进行中的 PR，再依[投稿规格](web/contribute.md)创建独立目录，例如 `web/community/0155/my-cyndaquil/`。请附上可编辑源文件、GLB 预览、作者、授权与重建步骤。只提交有权分享的文件。

## 来源与授权

模型与形态数据来自 [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets) 和 [api-server](https://github.com/Pokemon-3D-api/api-server)。另一个交互查看器可参考 [showcase](https://github.com/Pokemon-3D-api/showcase)。图鉴数据和图片来自 [PokéAPI](https://github.com/PokeAPI/pokeapi) 与 [sprites](https://github.com/PokeAPI/sprites)，部分介绍由本项目补写。

本项目为非官方整理。角色、商标与素材权利归各权利人所有。使用或再散布前，请分别确认[上游模型授权](web/models/LICENSE-pokemon-assets.txt)、[第三方程序授权](web/vendor/)与个别作品的使用条件。
