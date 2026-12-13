const rows=[
['模型','Pokemon-3D-api/assets','收錄 1,322 個 GLB 檔，含一般、色違和特殊型態。製作流程採用 Draco 與 WebP。','GLB'],
['網頁','Pokemon-3D-api/api-server','用 REST API 查詢圖鑑資料與模型網址。','JSON'],
['網頁','Pokemon-3D-api/showcase','用 React 與 Google model-viewer 製作的互動圖鑑範例。','React'],
['模型','PoGo-Devs/PoGo-3D-Assets','早期社群模型整理，依進度表確認各款骨架與貼圖。','DAE / FBX'],
['工具','opeious/Pokemon3DStoUnity','將 3DS 時期的模型與貼圖匯入 Unity，需使用 URP。','Unity'],
['精靈圖','dnnyngyen/codex-pokepets','收錄第 1–9 世代的預渲染動態精靈圖，視角固定，適合輕量掛件。','Sprites'],
['索引','tobiasbueschel/awesome-pokemon','跨領域的寶可夢開發資源清單，涵蓋 API、工具與應用。','Awesome'],
['索引','Sudhanshu-Ambastha/Pokemon-3D','舊專案已拆分至 Pokémon 3D API 組織，保留遷移說明與舊文件。','歷史文件']];
export const renderResources=(tr,locale)=>{

const descriptions=[
[],
['一般、异色和特殊形态的 GLB 模型。','图鉴数据与模型网址。','React 互动图鉴示例。','早期模型整理。','Unity 导入工具。','预渲染动态精灵图。','宝可梦开发资源。','旧版项目。'],
['GLB models and alternate forms.','Species data and model URLs.','Interactive React viewer.','Legacy model collection.','Unity importer.','Pre-rendered sprites.','Development resources.','Legacy project.'],
['GLB モデルと別のすがた。','図鑑データとモデル URL。','React の図鑑サンプル。','初期のモデル集。','Unity インポーター。','描画済みスプライト。','開発資料。','旧プロジェクト。'],
['GLB 모델과 다양한 모습.','도감 데이터 및 모델 주소.','React 도감 예시.','초기 모델 모음.','Unity 가져오기 도구.','렌더링된 스프라이트.','개발 자료.','이전 프로젝트.']
];
document.querySelector('#filters').replaceChildren();
for(const tag of ['全部',...new Set(rows.map(r=>r[0]))]){
 const btn=document.createElement('button');btn.textContent=tr(tag);document.querySelector('#filters').append(btn);
 btn.onclick=()=>{for(const el of document.querySelectorAll('#filters button'))el.setAttribute('aria-pressed',el===btn);
 document.querySelector('#list').innerHTML=rows.filter(r=>tag==='全部'||r[0]===tag).map(([g,u,d,f])=>'<article><a href="https://github.com/'+u+'">'+u.split('/')[1]+' ↗</a><p>'+(descriptions[locale][rows.findIndex(r=>r[1]===u)]||d)+'</p><small>'+(locale&&f==='歷史文件'?'Archive':f)+'</small></article>').join('')}}
document.querySelector('#filters button').click()}
