# Awesome Pokémon 3D

[開啟 3D 寶可夢圖鑑](https://jaylooloomi.github.io/awesome-pokemon-3d/)

互動式全國圖鑑與 Three.js 模型檢視器。支援跨世代搜尋、五語介紹、進化路線、探索模式及線框檢視。

## 本機預覽

從專案根目錄執行下列指令，使用瀏覽器開啟 http://127.0.0.1:8793/ 。

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

## 目錄

- `web/index.html` 為入口，舊的 pokemon-3d.html 連結會自動轉向。
- `web/src/` 收錄 Three.js 檢視器、介面樣式、語系與資源庫。
- `web/data/` 保存物種、型態、進化、翻譯和上游檔案索引。
- `web/models/` 與 `web/thumb/` 提供常用模型及縮圖，其他項目按需連線載入。
- `web/assets/` 與 `web/vendor/` 存放介面圖像及第三方依賴。
- `web/community/` 收錄社群作品。請參閱[投稿規格](web/contribute.md)。

## 來源與權利

圖鑑資料及圖片來自 [PokéAPI](https://github.com/PokeAPI/pokeapi) 與 [sprites](https://github.com/PokeAPI/sprites)。模型與網址資料來自 [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets) 及 [api-server](https://github.com/Pokemon-3D-api/api-server)。部分說明經補寫。Three.js、Draco、Octicons 與模型庫的授權文件分別保存在 vendor 和 models 目錄。

本專案為非官方作品。角色、商標與素材權利歸原權利人所有，公開散布前請確認各項授權。

