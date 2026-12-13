export const codes=['zh-TW','zh-CN','en-US','ja-JP','ko-KR'];
const entries=`全國圖鑑|全国图鉴|Pokédex|全国図鑑|전국도감
探索模式|探索模式|Explore|探索|탐색
專業模式|专业模式|Studio|スタジオ|전문가
搜尋寶可夢或編號|搜索宝可梦或编号|Name or number|名前・番号で検索|이름 또는 번호
搜尋寶可夢|搜索宝可梦|Search|検索|검색
全部型態|全部形态|All forms|すべて|모든 모습
御三家|御三家|Starters|最初の3匹|스타팅
一般|一般|Normal|ノーマル|노말
一般型態|一般形态|Regular|通常|일반
色違|异色|Shiny|色違い|색이 다른
超極巨化|超极巨化|G-Max|キョダイマックス|거다이맥스
地區型態|地区形态|Regional|リージョン|지역 모습
型態|形态|Form|すがた|모습
選擇型態|选择形态|Choose form|すがたを選択|모습 선택
切換世代|切换世代|Generation|世代|세대
Ⅱ  暫停環繞|Ⅱ  暂停环绕|Ⅱ  Pause|Ⅱ  停止|Ⅱ  정지
▷  自動環繞|▷  自动环绕|▷  Orbit|▷  自動回転|▷  자동 회전
顯示全文|显示全文|Show all|全文表示|전체 보기
重新播放|重新播放|Replay|もう一度|다시 재생
拖曳旋轉 · 滾輪縮放|拖动旋转 · 滚轮缩放|Drag · Zoom|ドラッグ・ズーム|드래그 · 확대
水平旋轉|水平旋转|Rotate|回転|회전
正面|正面|Front|正面|정면
側面|侧面|Side|側面|측면
背面|背面|Back|背面|후면
重設|重置|Reset|リセット|초기화
全螢幕|全屏|Fullscreen|全画面|전체 화면
模型檢視器|模型查看器|Inspector|モデル情報|모델 정보
圖鑑身高|图鉴身高|Height|高さ|키
圖鑑體重|图鉴体重|Weight|重さ|몸무게
網格|网格|Meshes|メッシュ|메시
三角面|三角面|Triangles|三角形|삼각형
實體|实体|Solid|ソリッド|솔리드
線框|线框|Wireframe|ワイヤー|와이어
環境光|环境光|Ambient light|環境光|환경광
材質疊色|材质叠色|Tint|色調|색조
顯示座標軸|显示坐标轴|Axes|座標軸|좌표축
顯示網格|显示网格|Grid|グリッド|그리드
重設檢視設定|重置查看设置|Reset settings|設定をリセット|설정 초기화
下載 GLB 原檔|下载 GLB 原文件|Download GLB|GLB を保存|GLB 다운로드
下載原始檔|下载源文件|Source|ソース|원본
下載失敗，點此重試|下载失败，点击重试|Retry download|再ダウンロード|다운로드 재시도
進化路線|进化路线|Evolution|進化の流れ|진화 경로
無其他進化階段|无其他进化阶段|No evolutions|進化なし|진화 없음
正在載入…|正在加载…|Loading…|読み込み中…|불러오는 중…
尚未配對模型 · 請見下方投稿說明|尚未配对模型|No model yet|モデル未登録|등록된 모델 없음
載入失敗，請重新點選或查看 GLB 來源|加载失败，请重试|Model unavailable. Try again.|読み込み失敗。再試行してください|불러오기 실패. 다시 시도하세요
尚無符合項目|没有匹配项|No results|該当なし|검색 결과 없음
第十世代預告 · 等待全國編號公布|第十世代预告 · 等待全国编号公布|Generation 10 · Numbers pending|第10世代・番号未発表|10세대 · 번호 미정
關閉|关闭|Close|閉じる|닫기
🟢 已配對 3D 模型|🟢 已匹配 3D 模型|🟢 3D model available|🟢 3D モデルあり|🟢 3D 모델 있음
閱讀投稿規格 ↗|阅读投稿规范 ↗|Submission guide ↗|投稿ガイド ↗|참여 안내 ↗
全部|全部|All|すべて|전체
模型|模型|Models|モデル|모델
網頁|网页|Web|ウェブ|웹
工具|工具|Tools|ツール|도구
精靈圖|精灵图|Sprites|スプライト|스프라이트
索引|索引|Index|索引|색인`;
const strings=new Map(entries.split('\n').map(line=>{const row=line.split('|');return [row[0],row]}));
const regions=['關都 城都 豐緣 神奧 合眾 卡洛斯 阿羅拉 伽勒爾 帕底亞 預告','关都 城都 丰缘 神奥 合众 卡洛斯 阿罗拉 伽勒尔 帕底亚 预告','Kanto Johto Hoenn Sinnoh Unova Kalos Alola Galar Paldea Soon','カントー ジョウト ホウエン シンオウ イッシュ カロス アローラ ガラル パルデア 予告','관동 성도 호연 신오 하나 칼로스 알로라 가라르 팔데아 예고'];
const types=['一般 格鬥 飛行 毒 地面 岩石 蟲 幽靈 鋼 火 水 草 電 超能力 冰 龍 惡 妖精','一般 格斗 飞行 毒 地面 岩石 虫 幽灵 钢 火 水 草 电 超能力 冰 龙 恶 妖精','Normal Fighting Flying Poison Ground Rock Bug Ghost Steel Fire Water Grass Electric Psychic Ice Dragon Dark Fairy','ノーマル かくとう ひこう どく じめん いわ むし ゴースト はがね ほのお みず くさ でんき エスパー こおり ドラゴン あく フェアリー','노말 격투 비행 독 땅 바위 벌레 고스트 강철 불꽃 물 풀 전기 에스퍼 얼음 드래곤 악 페어리'].map(x=>x.split(' '));
export let lang=0;
export const t=key=>strings.get(key)?.[lang]??key;
export const typeName=type=>types[lang][types[0].indexOf(type)]||type;
export const regionNames=()=>regions[lang].split(' ');
const bindings=[];
export function initLanguage(){
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walk.nextNode()){
  const node=walk.currentNode,key=node.data.trim();
  if(strings.has(key))bindings.push(()=>node.data=t(key));
 }
 for(const node of document.querySelectorAll('[aria-label],[placeholder]')){
  for(const key of ['aria-label','placeholder']){
   const value=node.getAttribute(key);
   if(strings.has(value))bindings.push(()=>node.setAttribute(key,t(value)));
  }
 }
}
export function choose(locale){
 lang=Math.max(0,codes.indexOf(locale));
 document.documentElement.lang=codes[lang];
 bindings.forEach(render=>render());
}
export const years=[1996,1999,2002,2006,2010,2013,2016,2019,2022,2027];
const memories=[
['紅・綠｜用傳輸線交換，和朋友一起補齊圖鑑。','金・銀｜同一片草叢，白天和夜晚有不同的相遇。','紅寶石・藍寶石｜第一次派出兩位夥伴並肩對戰。','鑽石・珍珠｜在雙螢幕上探索神奧的地下世界。','黑・白｜季節更迭，熟悉的道路換了風景。','X・Y｜第一次在 3DS 上見證超級進化。','太陽・月亮｜跟著島嶼巡禮，挑戰霸主寶可夢。','劍・盾｜在滿場歡呼中，寶可夢極巨化。','朱・紫｜騎上夥伴，自己決定尋寶的方向。'],
['红・绿｜用连接线交换，和朋友一起补齐图鉴。','金・银｜同一片草丛，白天和夜晚有不同的相遇。','红宝石・蓝宝石｜第一次派出两位伙伴并肩对战。','钻石・珍珠｜在双屏上探索神奥的地下世界。','黑・白｜季节更迭，熟悉的道路换了风景。','X・Y｜第一次在 3DS 上见证超级进化。','太阳・月亮｜跟着诸岛巡礼，挑战霸主宝可梦。','剑・盾｜在满场欢呼中，宝可梦极巨化。','朱・紫｜骑上伙伴，自己决定寻宝的方向。'],
['Red & Green · Trading by link cable to fill the Pokédex together.','Gold & Silver · New encounters after dark.','Ruby & Sapphire · Two partners side by side in Double Battles.','Diamond & Pearl · Exploring the Underground on two screens.','Black & White · Familiar paths changed with the seasons.','X & Y · Mega Evolution debuted on 3DS.','Sun & Moon · Island trials and Totem Pokémon.','Sword & Shield · Dynamax under stadium lights.','Scarlet & Violet · Choose your own treasure hunt.'],
['赤・緑｜通信ケーブルで交換して図鑑を完成。','金・銀｜昼と夜で変わる草むらの出会い。','ルビー・サファイア｜ふたり並んでダブルバトル。','ダイヤモンド・パール｜２画面で地下通路を探検。','ブラック・ホワイト｜季節で変わる道の風景。','X・Y｜3DSで初めてのメガシンカ。','サン・ムーン｜島めぐりでぬしポケモンに挑戦。','ソード・シールド｜大歓声の中でダイマックス。','スカーレット・バイオレット｜自由な宝探しの旅へ。'],
['레드・그린｜통신 케이블로 친구와 도감을 완성하던 날.','금・은｜낮과 밤이 다른 풀숲의 만남.','루비・사파이어｜둘이 함께하는 더블배틀.','디아루가・펄기아｜두 화면으로 지하통로를 탐험.','블랙・화이트｜계절마다 달라지는 길.','X・Y｜3DS에서 만난 메가진화.','썬・문｜섬 순례와 주인 포켓몬.','소드・실드｜환호 속의 다이맥스.','스칼렛・바이올렛｜자유로운 보물찾기.']
];
export const memory=i=>years[i]+'   ·   '+memories[lang][i];
export function descriptions($,motion){
 let timer;
 function stop(){clearInterval(timer)}
 function play(p){
  stop();
  const bio=$('bio'),words=$('words'),skip=$('skip');
  const text=p.note,chars=Array.from(text);
  $('bioTitle').textContent=p.labels.join(' · ')+['屬性','属性','','タイプ',' 타입'][lang];
  bio.setAttribute('aria-label',p.local+'。'+p.labels.join('、')+'。'+text);
  function finish(){
   stop();words.textContent=text;skip.textContent=motion.matches?'':t('重新播放');
   bio.classList.remove('typing');bio.onclick=()=>play(p);
  }
  if(motion.matches){finish();return}
  words.textContent='';bio.onclick=finish;
  bio.classList.add('typing');skip.textContent=t('顯示全文');
  let offset=0;
  timer=setInterval(()=>{
   words.textContent+=chars[offset++];
   if(offset>=chars.length)finish();
  },lang===2?30:65);
 }
 return {play,stop};
}
