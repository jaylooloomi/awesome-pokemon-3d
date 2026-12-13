<h1 align="center">Awesome Pokémon 3D</h1>

<p align="center">
  <strong>用全國圖鑑找 3D 素材，在瀏覽器檢查模型，再取得 GLB 原檔。</strong><br>
  A searchable Pokémon 3D asset library with live mesh previews.
</p>

<p align="center">
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/">開啟 3D 圖鑑</a> ·
  <a href="web/models/">瀏覽 GLB 檔案</a> ·
  <a href="web/data/dex.json">查看模型索引</a> ·
  <a href="web/contribute.md">貢獻素材</a>
</p>

[![火球鼠探索模式實際畫面，依世代瀏覽寶可夢與 3D 模型](docs/images/explore.jpg)](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

## 這座素材庫解決什麼問題？

同一隻寶可夢可能有多種型態，模型、縮圖和圖鑑資料也常分散在不同專案。Awesome Pokémon 3D 用**全國圖鑑編號**把這些資源串起來，讓創作者和開發者能從角色名稱一路找到可用的檔案和出處。

- **找對型態**　跨世代搜尋名稱或編號，切換已收錄的型態，沿著進化路線比較外觀。
- **下載前先檢查**　直接旋轉、縮放模型，切到專業模式查看線框、網格數和三角面數，評估是否適合自己的場景。
- **讓下一個人接著做**　社群作品可保留不同作者的版本，附上可編輯原始檔、GLB 預覽、重建步驟與授權，方便其他人重現與改進。

## 從一個模型開始

| 全國編號 | 線上預覽 | 直接取得 GLB |
| --- | --- | --- |
| #0006 | [噴火龍 Charizard](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [皮卡丘 Pikachu](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [木守宮 Treecko](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

[![火球鼠專業模式實際畫面，用線框檢視模型拓撲與三角面數](docs/images/inspect.jpg)](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

## 素材與資料索引

目前的圖鑑涵蓋第 1 至 9 世代，共 **1,025 個物種**。上游索引列出 **1,322 個 GLB 路徑**，同一物種的不同型態會分開計算。倉庫內附 **35 個 GLB**，其餘已配對模型按需連線載入。下載整個倉庫只能離線取得內附素材。

| 需要的資源 | 從這裡開始 |
| --- | --- |
| 模型與縮圖 | [內附 GLB](web/models/) · [PNG 縮圖](web/thumb/) |
| 各型態的模型網址 | [編號與型態對照](web/data/dex.json) · [上游檔案清單](web/data/availability.json) |
| 世代、屬性與進化 | [物種](web/data/species.json) · [屬性](web/data/types.json) · [進化、身高與體重](web/data/lineage.json) |
| 繁中、簡中、英文、日文與韓文 | [名稱與圖鑑介紹](web/data/translations.json) |
| 網頁整合 | [Three.js 檢視器](web/src/app.js) · [第三方函式庫](web/vendor/) |

串接時先以 `species.json` 的 `id` 查找 `dex.json` 的 `pokemon` 陣列，再讀取對應的 `forms[].model`。各型態的路徑可能不同，請使用索引中的網址。載入壓縮模型時，檢視器需支援 Draco 和 WebP。

## 補上缺少的素材

「待補」表示尚未配對到模型。請先核對上游檔案與現有 PR，再依[投稿規格](web/contribute.md)把作品放入 `web/community/全國編號/作品代號/`，例如 `web/community/0006/my-charizard/`。只提交有權分享的檔案。

## 本機預覽

在專案根目錄執行以下指令，再開啟 [本機圖鑑](http://127.0.0.1:8793/)。

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

## 來源與使用權

模型來自 [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets)，型態與網址資料來自 [api-server](https://github.com/Pokemon-3D-api/api-server)。互動展示可參考 [showcase](https://github.com/Pokemon-3D-api/showcase)。圖鑑資料與圖片來自 [PokéAPI](https://github.com/PokeAPI/pokeapi) 和 [sprites](https://github.com/PokeAPI/sprites)，部分介紹由本專案補寫。

本專案為非官方整理。角色、商標和素材權利歸各權利人所有。使用或再散布前，請分別確認[上游模型授權](web/models/LICENSE-pokemon-assets.txt)、[第三方程式授權](web/vendor/)與個別作品的使用條件。
