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

**在瀏覽器打開 3D 寶可夢圖鑑。** 找到你喜歡的寶可夢，轉一圈看細節、比較進化前後的能力值。有模型的話，還能下載 GLB。不用安裝。

**[打開 3D 圖鑑 →](https://jaylooloomi.github.io/awesome-pokemon-3d/)** · [試看火球鼠](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

- **找寶可夢：** 用名稱或全國圖鑑編號搜尋，切換可用型態、查看進化路線。
- **看模型、比能力值：** 旋轉、縮放；桌面專業模式還能看線框與網格統計。
- **取得 GLB：** 有配對模型即可下載，也能從 [JSON 模型索引](web/data/dex.json) 查對應檔案。重用前請先看[來源與授權說明](#來源與授權)。

<p align="center"><a href="https://cdn.jsdelivr.net/gh/jaylooloomi/awesome-pokemon-3d@main/docs/media/pokemon-3d-intro-zh-TW.mp4"><img src="docs/media/pokemon-3d-demo-zh-TW.gif" width="720" alt="動態示範：時間軸從關都滑到帕底亞，火球鼠顯示進化路線，模型 360° 旋轉並切換正面、側面、背面，最後專業模式顯示線框"></a><br><sub>▶ 點圖看有配樂的完整影片</sub></p>

**收錄範圍：** 1,025 種圖鑑條目、1,322 筆 GLB 路徑（含不同型態），其中 35 個 GLB 隨附於倉庫。不是每種寶可夢都有模型，GLB 也不是可直接列印的 STL／3MF。

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/explore.jpg" width="900" alt="城都圖鑑中的火球鼠與完整進化路線"></a><br><sub>點圖即可旋轉查看火球鼠。</sub></p>

## 使用情境

| 想做什麼 | 怎麼用 |
| --- | --- |
| 快速找到喜歡的寶可夢 | 用名稱或全國編號跨九個世代搜尋。只記得火球鼠，也能沿進化路線找到火岩鼠和火爆獸。 |
| 挑選 3D 列印素材 | 旋轉查看輪廓、細小零件與接地位置，再下載 GLB 修模和切片。 |
| 參考造型自己建模 | 切換正面、側面和背面比對比例，再開線框觀察表面如何構成。 |
| 開發 Three.js 網站 | 先用下方範例測試載入，再從型態索引查出各模型網址。 |
| 補齊缺少的素材 | 依圖鑑編號提交可編輯原檔、GLB 預覽、重建說明和授權。 |

## 從一隻寶可夢開始

開啟預覽，選擇可用型態，拖曳旋轉或縮放。電腦版切換到「專業模式」可看網格數、三角面數、線框及下載原檔。手機版可直接從預覽下方下載。

| 全國編號 | 互動預覽 | 內附檔案 |
| --- | --- | --- |
| #0155 | [火球鼠 Cyndaquil](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155) | [155.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/155.glb) |
| #0006 | [噴火龍 Charizard](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [皮卡丘 Pikachu](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [木守宮 Treecko](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

<p align="center"><img src="docs/images/inspect.jpg" width="900" alt="火球鼠線框與網格資料"></p>

## 比較種族值

點選進化路線中的另一隻寶可夢。實線是目前型態，虛線是上一次選取的對象。六軸統一使用 0 到 255 的刻度，能力旁的正負數代表差值。[PokéAPI 數據](web/data/stats.json) · [更新腳本](tools/build_stats.py)

## 如何準備 3D 列印

**網站提供 GLB 預覽和下載，尚未提供可直接列印的 STL 或 3MF。** 例如火球鼠背上的火焰，從正面看似連在身上，實際網格可能分離。選模時先從背面和底部檢查接點。

1. 將 GLB 匯入網格編輯器，設定成品尺寸，檢查破洞、分離零件和薄壁。
2. 修補網格，視需要加底座，再匯出切片軟體支援的 STL 或 3MF。
3. 在切片軟體逐層預覽，確認支撐與接地面。分享檔案或販售成品前請確認來源授權。

## 素材索引

全國圖鑑編號串起名稱、縮圖、進化資料和各種型態。目前收錄第 1 至 9 世代共 **1,025 個物種**，**1,322 個上游 GLB 路徑**包含同一物種的不同型態。倉庫內附 **35 個 GLB**，其餘已配對模型按需連線載入。

| 資源 | 檔案 |
| --- | --- |
| 模型與縮圖 | [GLB](web/models/) · [PNG](web/thumb/) |
| 型態和上游路徑 | [dex.json](web/data/dex.json) · [availability.json](web/data/availability.json) |
| 物種、屬性和進化 | [species.json](web/data/species.json) · [types.json](web/data/types.json) · [lineage.json](web/data/lineage.json) |
| 繁中、簡中、英文、日文、韓文名稱與介紹 | [translations.json](web/data/translations.json) |
| Three.js 檢視器 | [app.js](web/src/app.js) · [vendor](web/vendor/) |

在圖鑑網站的瀏覽器主控台執行以下範例，列出火球鼠的型態和網址。載入壓縮模型時，檢視器需支援 Draco 和 WebP。

```js
const dex = await fetch('./data/dex.json').then(response => response.json())
const entry = dex.pokemon.find(p => p.id === 155)
console.table(entry?.forms.map(({ name, model }) => ({ name, model })) ?? [])
```

<details>
<summary><b>使用 Python 3 在本機預覽</b></summary>

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

[開啟本機圖鑑](http://127.0.0.1:8793/)

</details>

## 常見問題

**為什麼圖鑑有這隻，卻沒有模型？** 物種清單和模型索引分開維護。尚未配對可能需要修正網址或補上新素材。

**下載倉庫就能全部離線使用嗎？** 內附檔案可以離線取得，外部模型與縮圖仍需連線。

## 貢獻素材

先核對現有素材與進行中的 PR，再依[投稿規格](web/contribute.md)建立獨立目錄，例如 `web/community/0155/my-cyndaquil/`。請附上可編輯原檔、GLB 預覽、作者、授權與重建步驟。只提交有權分享的檔案。

## 來源與授權

模型與型態資料來自 [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets) 和 [api-server](https://github.com/Pokemon-3D-api/api-server)。另一個互動檢視器可參考 [showcase](https://github.com/Pokemon-3D-api/showcase)。圖鑑資料和圖片來自 [PokéAPI](https://github.com/PokeAPI/pokeapi) 與 [sprites](https://github.com/PokeAPI/sprites)，部分介紹由本專案補寫。

本專案為非官方整理。角色、商標與素材權利歸各權利人所有。使用或再散布前，請分別確認[上游模型授權](web/models/LICENSE-pokemon-assets.txt)、[第三方程式授權](web/vendor/)與個別作品的使用條件。

<p align="center">
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6"><img src="docs/images/posters/kanto-zh-TW.jpg" width="32%" alt="噴火龍 · 360° 模型預覽 ✦ 跨世代搜尋"></a>
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/posters/johto-zh-TW.jpg" width="32%" alt="火球鼠 · 進化路線 ✦ 六維種族值比較"></a>
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252"><img src="docs/images/posters/hoenn-zh-TW.jpg" width="32%" alt="木守宮 · 線框檢視 ✦ GLB 模型下載"></a>
</p>

<p align="center">
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6"><img src="docs/images/posters/kanto-original-zh-TW.jpg" width="32%" alt="噴火龍 · 360° 模型預覽 ✦ 跨世代搜尋"></a>
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/posters/johto-original-zh-TW.jpg" width="32%" alt="火球鼠 · 進化路線 ✦ 六維種族值比較"></a>
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252"><img src="docs/images/posters/hoenn-original-zh-TW.jpg" width="32%" alt="木守宮 · 線框檢視 ✦ GLB 模型下載"></a>
</p>
