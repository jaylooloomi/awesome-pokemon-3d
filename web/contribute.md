# Pokémon 3D CAD 投稿規格

維護者在 web/data/species.json 定義全國圖鑑編號、繁中與英文名稱及世代。外部 API 的 dex.json 與 assets 的 availability.json 只用於配對展示模型。待補代表尚未配對，不保證上游缺檔。先查同編號現有作品與進行中的 PR。

每份作品新增獨立目錄 web/community/0006/your-slug/。編號補足四位，作品代號用小寫英文、數字和連字號。一般、色違、特殊型態與不同作者可各自提交，標題請註明型態。目錄包含

- model.json，格式範例如下
- 可編輯原始檔，例如 model.scad，支援 scad、sculta、blend、step、stp、fcstd、rs、py、js。附上必要依賴與 README，說明工具版本、單位及重建步驟。
- preview.glb，靜態 GLB 2.0，內嵌網格與貼圖，Y 軸向上，正面朝 +Z。
- LICENSE 與素材來源。僅提交有權分享的檔案。程式碼、模型與角色權利各自獨立，外部 GLB 可下載不代表可重新授權。

```json
{"title":"一般型態","author":"your-handle","license":"CC-BY-4.0","source":"model.scad"}
```

從 repo 根目錄執行 python tools/build_community.py，再執行 python -m http.server 8793 --bind 127.0.0.1 --directory web 。開啟 http://127.0.0.1:8793/?id=6 選擇對應作品，檢查正面、側面和背面。索引程式只做基本格式檢查，不執行投稿程式碼。

只 commit 自己的作品目錄，PR 附圖鑑編號、型態、來源、授權、重建指令和預覽截圖。維護者審核並合併後，在發布前重新執行 python tools/build_community.py 產生 community/index.json，避免多人手改索引。
