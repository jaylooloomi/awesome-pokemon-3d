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

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6"><img src="docs/images/posters/kanto-ja.jpg" width="900" alt="リザードン · 360° プレビュー ✦ 全世代を検索"></a></p>

**ブラウザーで使えるポケモン 3D 図鑑。** 好きなポケモンを探し、モデルを回して観察し、進化前後の種族値を比較できます。対応モデルの GLB もダウンロード可能。インストールは不要です。

**[3D 図鑑を開く →](https://jaylooloomi.github.io/awesome-pokemon-3d/)** · [ヒノアラシを 3D で見る](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

- **探す：** 名前や全国図鑑番号で検索し、利用できるフォルムや進化の流れを確認。
- **観察・比較する：** モデルの回転・拡大や種族値の比較。デスクトップの Studio ではワイヤーフレームやメッシュの統計も確認できます。
- **GLB を取得する：** 対応モデルをダウンロードするか、[JSON モデル索引](web/data/dex.json)を参照。再利用の前に[上流の素材ライセンス](web/models/LICENSE-pokemon-assets.txt)と各素材の条件を確認してください。

**収録範囲：** 1,025 種の図鑑項目、別フォルムを含む 1,322 件の GLB パス、同梱 GLB は 35 件です。全種にモデルがあるわけではなく、GLB はそのまま印刷できる STL／3MF ではありません。

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/explore-ja.jpg" width="900" alt="ジョウト図鑑のヒノアラシと進化の流れ"></a><br><sub>画像をクリックすると、ヒノアラシを 3D で見られます。</sub></p>

## 活用例

| 目的 | 使い方 |
| --- | --- |
| 好きなポケモンを探す | 第 1〜9 世代を名前や全国図鑑番号で検索。進化の流れから関連するポケモンにも移動できます。 |
| 3D プリント用の候補を選ぶ | モデルを回転し、細いパーツや接地面を確認してから GLB をダウンロードします。 |
| モデリングの参考にする | 正面、側面、背面から形を確認し、ワイヤーフレームでメッシュの構造を調べます。 |
| Web サイトに組み込む | サンプルで読み込みを試し、フォームごとの URL をインデックスから取得します。 |
| 素材を追加する | 編集可能な原本、GLB、再現手順、ライセンスを全国図鑑番号別に登録します。 |

## モデルを試す

プレビューで姿を選び、ドラッグで回転、ピンチ操作で拡大・縮小できます。PC では「スタジオ」でメッシュ数や三角形数を確認し、GLB を取得できます。スマートフォンではプレビューの下にダウンロードボタンがあります。

| 全国図鑑番号 | 3D プレビュー | 同梱ファイル |
| --- | --- | --- |
| #0155 | [ヒノアラシ](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155) | [155.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/155.glb) |
| #0006 | [リザードン](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [ピカチュウ](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [キモリ](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

<p align="center"><img src="docs/images/inspect-ja.jpg" width="900" alt="ヒノアラシのワイヤーフレームとメッシュ情報"></p>

## 種族値を比較する

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/posters/johto-ja.jpg" width="900" alt="ヒノアラシ · 進化の流れ ✦ 6つの種族値を比較"></a></p>

進化の流れから別のポケモンを選びます。実線は現在の姿、破線は直前に選んだポケモンを示します。6 軸の目盛りはすべて 0〜255 で、各数値の横に差が表示されます。[PokéAPI データ](web/data/stats.json) · [更新スクリプト](tools/build_stats.py)

## 3D プリントの準備

**ダウンロードできるのは GLB です。印刷用の STL や 3MF を自動生成する機能はありません。** 例えばヒノアラシの炎は、正面からは体とつながって見えても、メッシュが分かれている可能性があります。背面や底面からも確認してください。

1. GLB をメッシュ編集ソフトで開き、実寸を設定します。穴、分離したパーツ、壁の厚みを確認します。
2. メッシュを修正し、必要に応じて台座を追加します。STL や 3MF など、スライサーが対応する形式で書き出します。
3. スライサーで各層とサポート材を確認します。データの共有や造形物の販売前に、配布元の利用条件を確認してください。

## 素材の一覧

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252"><img src="docs/images/posters/hoenn-ja.jpg" width="900" alt="キモリ · ワイヤーフレーム表示 ✦ GLB ダウンロード"></a></p>

全国図鑑番号から、名前、サムネイル、進化、姿ごとのモデルをたどれます。第 1〜9 世代の **1,025 種**を収録し、姿違いを含めて **1,322 件の GLB パス**を参照しています。リポジトリには **35 件の GLB** が同梱され、その他の対応モデルは必要に応じてオンラインで読み込みます。

| 素材 | ファイル |
| --- | --- |
| モデルと画像 | [GLB](web/models/) · [PNG](web/thumb/) |
| 姿と配布元のパス | [dex.json](web/data/dex.json) · [availability.json](web/data/availability.json) |
| 種族、タイプ、進化 | [species.json](web/data/species.json) · [types.json](web/data/types.json) · [lineage.json](web/data/lineage.json) |
| 5 言語の名前と説明 | [translations.json](web/data/translations.json) |
| Three.js ビューアー | [app.js](web/src/app.js) · [vendor](web/vendor/) |

図鑑を開いてブラウザーのコンソールで以下を実行すると、ヒノアラシのモデル一覧を取得できます。圧縮モデルには Draco と WebP に対応したビューアーを使用してください。

```js
const dex = await fetch('./data/dex.json').then(response => response.json())
const entry = dex.pokemon.find(p => p.id === 155)
console.table(entry?.forms.map(({ name, model }) => ({ name, model })) ?? [])
```

<details>
<summary><b>Python 3 でローカル実行</b></summary>

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

[ローカル図鑑を開く](http://127.0.0.1:8793/)

</details>

## よくある質問

**図鑑に載っていてもモデルが表示されないのはなぜですか？** 種族一覧とモデルの対応表は別々に管理しています。対応表の修正や新しい素材の追加が必要な場合があります。

**すべてオフラインで使えますか？** 同梱ファイルは利用できます。外部のモデルやサムネイルにはインターネット接続が必要です。

## 素材の投稿

既存の素材と作業中の PR を確認してから、[投稿ガイド](web/contribute.md)に沿って `web/community/0155/my-cyndaquil/` のような専用フォルダーを作成してください。編集可能な原本、GLB プレビュー、作者名、ライセンス、再現手順を添えてください。共有する権利のあるファイルのみ投稿できます。

## 出典とライセンス

モデルとフォーム情報は [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets) と [api-server](https://github.com/Pokemon-3D-api/api-server) に基づきます。別の表示例は [showcase](https://github.com/Pokemon-3D-api/showcase) で確認できます。図鑑情報と画像は [PokéAPI](https://github.com/PokeAPI/pokeapi) と [sprites](https://github.com/PokeAPI/sprites) を利用し、一部の説明文は本プロジェクトで補っています。

本プロジェクトは非公式です。キャラクター、商標、素材の権利は各権利者に帰属します。再利用・再配布の前に、[素材のライセンス](web/models/LICENSE-pokemon-assets.txt)、[外部ライブラリの利用条件](web/vendor/)、各作品の条件をご確認ください。
