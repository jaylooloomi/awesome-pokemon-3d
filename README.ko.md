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

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6"><img src="docs/images/posters/kanto-ko.jpg" width="900" alt="리자몽 · 360° 모델 보기 ✦ 전 세대 검색"></a></p>

**브라우저에서 바로 여는 3D 포켓몬 도감입니다.** 좋아하는 포켓몬을 찾아 모델을 돌려 보고, 진화 전후의 종족값을 비교하세요. 모델이 있으면 GLB 파일도 다운로드할 수 있습니다. 별도 설치는 필요 없습니다.

**[3D 도감 열기 →](https://jaylooloomi.github.io/awesome-pokemon-3d/)** · [브케인 보기](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155)

- 이름이나 전국도감 번호로 검색하고, 다른 모습과 진화 단계를 살펴보세요.
- 모델을 회전하거나 확대해 보세요. PC의 전문가 모드에서는 와이어프레임과 메시 통계도 확인할 수 있습니다.
- [JSON 모델 색인](web/data/dex.json)에서 파일 주소를 찾을 수 있습니다. 재사용 전에는 [출처와 이용 조건](#출처와-이용-조건)을 확인하세요.

전국도감 1,025종과 다양한 모습을 포함한 GLB 경로 1,322개를 정리했습니다. 저장소에는 GLB 파일 35개가 들어 있습니다. 일부 포켓몬은 모델이 없으며, 3D 프린팅에는 추가 작업이 필요합니다.

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/explore-ko.jpg" width="900" alt="성도지방의 브케인과 진화 과정"></a><br><sub>이미지를 클릭하면 브케인을 돌려 볼 수 있습니다.</sub></p>

## 활용 방법

| 목적 | 방법 |
| --- | --- |
| 포켓몬 찾기 | 1세대부터 9세대까지 검색합니다. 브케인에서 진화 경로를 따라 마그케인과 블레이범으로 이동할 수 있습니다. |
| 3D 프린팅 준비 | 가느다란 부분과 바닥에 닿는 면을 확인하고 GLB를 내려받습니다. |
| 모델링 참고 | 정면, 측면, 뒷면의 비율을 비교하고 와이어프레임으로 표면 구조를 확인합니다. |
| Three.js 연동 | 아래 예제 파일을 불러온 뒤 색인에서 모습별 URL을 찾습니다. |
| 자료 기여 | 전국도감 번호에 맞춰 편집 가능한 원본과 GLB 미리보기, 제작 방법, 라이선스를 제출합니다. |

## 모델 살펴보기

드래그로 회전하고 두 손가락으로 확대하거나 축소하세요. PC에서는 전문가 모드에서 메시와 삼각형 개수를 확인하고 원본을 다운로드할 수 있습니다. 모바일에서는 미리보기 아래의 다운로드 버튼을 누르세요.

| 전국도감 번호 | 미리보기 | 파일 |
| --- | --- | --- |
| #0155 | [브케인](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155) | [155.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/155.glb) |
| #0006 | [리자몽](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=6) | [006.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/006.glb) |
| #0025 | [피카츄](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=25) | [025.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/025.glb) |
| #0252 | [나무지기](https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252) | [252.glb](https://jaylooloomi.github.io/awesome-pokemon-3d/models/252.glb) |

<p align="center"><img src="docs/images/inspect-ko.jpg" width="900" alt="브케인 와이어프레임과 메시 정보"></p>

## 종족값 비교

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=155"><img src="docs/images/posters/johto-ko.jpg" width="900" alt="브케인 · 진화 경로 ✦ 여섯 가지 종족값 비교"></a></p>

진화 경로에서 다른 포켓몬을 선택하세요. 실선은 현재 모습, 점선은 직전에 선택한 포켓몬을 나타냅니다. 여섯 축의 범위는 모두 0부터 255까지이며 숫자 옆에 차이가 표시됩니다. [PokéAPI 데이터](web/data/stats.json) · [갱신 스크립트](tools/build_stats.py)

## 3D 프린팅 준비

바로 출력할 수 있는 STL이나 3MF 파일은 제공하지 않습니다. 브케인의 불꽃처럼 겉으로는 이어져 보여도 메시가 분리된 부분이 있을 수 있습니다.

1. 메시 편집기에서 GLB를 열고 실제 크기를 설정한 뒤 구멍, 분리된 부분, 벽 두께를 확인합니다.
2. 메시를 보정하고 필요하면 받침대를 추가한 뒤 STL이나 3MF로 내보냅니다.
3. 슬라이서에서 각 층과 지지대를 확인합니다. 파일 공유나 출력물 판매 전에는 이용 조건을 확인하세요.

## 자료 색인

<p align="center"><a href="https://jaylooloomi.github.io/awesome-pokemon-3d/?id=252"><img src="docs/images/posters/hoenn-ko.jpg" width="900" alt="나무지기 · 와이어프레임 보기 ✦ GLB 다운로드"></a></p>

| 자료 | 파일 |
| --- | --- |
| 모델과 이미지 | [GLB](web/models/) · [PNG](web/thumb/) |
| 모습별 모델과 경로 | [dex.json](web/data/dex.json) · [availability.json](web/data/availability.json) |
| 종, 타입, 진화 | [species.json](web/data/species.json) · [types.json](web/data/types.json) · [lineage.json](web/data/lineage.json) |
| 5개 언어의 이름과 설명 | [translations.json](web/data/translations.json) |
| Three.js 뷰어 | [app.js](web/src/app.js) · [vendor](web/vendor/) |

도감 사이트의 브라우저 콘솔에서 아래 코드를 실행하면 브케인의 모델 주소를 확인할 수 있습니다. 압축 모델에는 Draco와 WebP를 지원하는 뷰어가 필요합니다.

```js
const dex = await fetch('./data/dex.json').then(response => response.json())
const entry = dex.pokemon.find(p => p.id === 155)
console.table(entry?.forms.map(({ name, model }) => ({ name, model })) ?? [])
```

<details>
<summary><b>Python 3으로 로컬 실행</b></summary>

```sh
python tools/build_community.py
python -m http.server 8793 --bind 127.0.0.1 --directory web
```

[로컬 도감 열기](http://127.0.0.1:8793/)

</details>

## 자주 묻는 질문

**도감에 있는데 모델이 없는 이유는 무엇인가요?** 종 목록과 모델 색인을 따로 관리합니다. 연결을 수정하거나 새 자료를 추가해야 할 수 있습니다.

**오프라인에서도 쓸 수 있나요?** 저장소에 포함된 파일은 사용할 수 있습니다. 외부 모델과 이미지는 인터넷 연결이 필요합니다.

## 기여 방법

기존 자료와 진행 중인 PR을 확인한 뒤 [제출 안내](web/contribute.md)에 따라 `web/community/0155/my-cyndaquil/` 같은 폴더를 만드세요. 편집 가능한 원본, GLB 미리보기, 제작자, 라이선스와 재현 방법을 포함하세요. 공유 권한이 있는 파일만 제출해 주세요.

## 출처와 이용 조건

모델과 모습별 데이터는 [Pokémon 3D API assets](https://github.com/Pokemon-3D-api/assets)와 [api-server](https://github.com/Pokemon-3D-api/api-server)에서 가져왔습니다. 다른 뷰어 예제는 [showcase](https://github.com/Pokemon-3D-api/showcase)에서 확인할 수 있습니다. 도감과 이미지의 출처는 [PokéAPI](https://github.com/PokeAPI/pokeapi)와 [sprites](https://github.com/PokeAPI/sprites)이며 일부 설명은 직접 보완했습니다.

비공식 프로젝트입니다. 캐릭터, 상표와 자료의 권리는 각 권리자에게 있습니다. 재사용 및 재배포 전에 [모델 라이선스](web/models/LICENSE-pokemon-assets.txt), [외부 라이브러리 이용 조건](web/vendor/)과 개별 작품의 조건을 확인하세요.
