<h1 align="center">Awesome Pokémon 3D</h1>

<p align="center">
  <b>ポケモンを探して、メッシュを確認し、GLB をダウンロード。</b><br>
  Web 制作、モデリングの資料探し、3D プリントの準備に使えるポケモンの 3D 素材ライブラリです。
</p>

<p align="center">
  <a href="web/data/species.json"><img src="https://img.shields.io/badge/species-1%2C025-ffda56" alt="1,025 species"></a>
  <a href="web/data/availability.json"><img src="https://img.shields.io/badge/GLB_paths-1%2C322-49cfc2" alt="1,322 indexed GLB paths"></a>
  <a href="web/models/"><img src="https://img.shields.io/badge/bundled_GLBs-35-blue" alt="35 bundled GLBs"></a>
</p>

<p align="center">
  🌐 <a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>日本語</b>
</p>

<p align="center">
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/"><b>3D 図鑑を開く</b></a> ·
  <a href="https://jaylooloomi.github.io/awesome-pokemon-3d/#resources">関連資料</a> ·
  <a href="web/data/dex.json">モデル一覧</a> ·
  <a href="web/contribute.md">投稿方法</a>
</p>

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

進化の流れから別のポケモンを選びます。実線は現在の姿、破線は直前に選んだポケモンを示します。6 軸の目盛りはすべて 0〜255 で、各数値の横に差が表示されます。[PokéAPI データ](web/data/stats.json) · [更新スクリプト](tools/build_stats.py)

## 3D プリントの準備

**ダウンロードできるのは GLB です。印刷用の STL や 3MF を自動生成する機能はありません。** 例えばヒノアラシの炎は、正面からは体とつながって見えても、メッシュが分かれている可能性があります。背面や底面からも確認してください。

1. GLB をメッシュ編集ソフトで開き、実寸を設定します。穴、分離したパーツ、壁の厚みを確認します。
2. メッシュを修正し、必要に応じて台座を追加します。STL や 3MF など、スライサーが対応する形式で書き出します。
3. スライサーで各層とサポート材を確認します。データの共有や造形物の販売前に、配布元の利用条件を確認してください。

## 素材の一覧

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
