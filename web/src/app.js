import {drawRadar,typeKeys} from './radar.js?v=2';
import {renderResources} from './resources.js';
import {codes,lang,t,typeName,regionNames,initLanguage,choose,descriptions,years,memory} from './language.js';
import * as T from 'three';
import {GLTFLoader} from '../vendor/loaders/GLTFLoader.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
const stage=document.querySelector('#stage'), msg=document.querySelector('#msg');
async function start(){
 const renderer=new T.WebGLRenderer({preserveDrawingBuffer:true,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 stage.append(renderer.domElement);
 const world=new T.Scene(), camera=new T.PerspectiveCamera(35,1,.01,100);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enablePan=false;
 const ambient=new T.HemisphereLight(0xfffaff,0xffe1cc,1.49);world.add(ambient);
 for(const [x,y,z,i] of [[4,6,5,2],[-4,3,-5,1.6]]){
  const light=new T.DirectionalLight(0xffffff,i);
  light.position.set(x,y,z);world.add(light);
 }
 const draw=()=>renderer.render(world,camera);
 const $=id=>document.getElementById(id);
 const [snapshot,available,species,community,types,lineage,translations,stats]=await Promise.all(['dex.json','availability.json','species.json','community/index.json','types.json','lineage.json','translations.json','stats.json'].map(u=>fetch(u.startsWith('community/')?u:'data/'+u).then(r=>r.json())));
 const phone=matchMedia('(max-width:767px), (max-width:960px) and (max-height:500px)');
 const body=document.body;
 let listScroll=0;
 function menu(open){
  body.classList.toggle('menuOpen',open);
  $('menu').setAttribute('aria-expanded',open);
 }
 function panel(id){
  if(body.classList.contains('browsing'))listScroll=scrollY;
  if(id==='browse' && !body.classList.contains('browsing') && !$('query').value && current.gen!==gen)changeGen(current.gen,current);
  menu(false);
  if(!$('resources').hidden)location.hash='dex';
  body.classList.toggle('browsing',id==='browse');
  for(const b of $('dock').children)b.setAttribute('aria-pressed',b.id===id);
  setMode(id==='inspect');
  window.scrollTo(0,id==='browse'?listScroll:0);
  schedule();
 }
 initLanguage();choose(localStorage.dexLanguage||'zh-TW');

 const paths=new Set(available.paths);
 const base='https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/';
 const draco=new DRACOLoader().setDecoderPath('./vendor/');
 const loader=new GLTFLoader().setDRACOLoader(draco);
 const slider=document.querySelector('input[type=range]');
 let current,serial=0,root,distance,records,filter='',active;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const description=descriptions($,motion);
 const rim=new T.DirectionalLight(0x76eaff,.75);
 world.add(rim);
 const orbit=$('orbit');
 let rotating=localStorage.dexOrbit!=="off", tickId=0, last=0, readyAt=0;
 controls.autoRotateSpeed=1.65;
 function schedule(){
  cancelAnimationFrame(tickId);
  controls.autoRotate=rotating;
  orbit.setAttribute('aria-pressed',String(rotating));
  orbit.textContent=rotating?t('Ⅱ  暫停環繞'):t('▷  自動環繞');
  last=0;
  if(!(phone.matches && body.classList.contains('browsing')) && rotating && root && !document.hidden && $('resources').hidden)tickId=requestAnimationFrame(tick);
 }
 function tick(now){
  if(now>=readyAt && controls.state===-1){
   controls.update(last?Math.min(.08,(now-last)/1000):0);
   last=now;
  }
  tickId=requestAnimationFrame(tick);
 }

 orbit.onclick=()=>{rotating=!rotating;localStorage.dexOrbit=rotating?"on":"off";readyAt=0;schedule()};
 controls.addEventListener('end',()=>{last=0;readyAt=0;schedule()});
 document.addEventListener('visibilitychange',schedule);

 schedule();
 controls.addEventListener('change',()=>{
  rim.position.set(-camera.position.x-camera.position.z*.5,2,-camera.position.z+camera.position.x*.5);
  slider.value=Math.round(T.MathUtils.radToDeg(Math.atan2(camera.position.x,camera.position.z)));draw()});
 // Measure the posed mesh once, including skinning, then fit its projection.
 let vertices;
 function measure(){
  root.updateMatrixWorld(true);
  const v=new T.Vector3(), points=[];
  root.traverseVisible(m=>{
   if(!m.isMesh)return;
   const count=m.geometry.attributes.position.count;
   for(let i=0;i<count;i++){
    m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);
    points.push(v.x,v.y,v.z);
   }
  });
  vertices=new Float32Array(points);
 }
 function frame(){
  if(!vertices)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  camera.updateMatrixWorld();
  const m=camera.matrixWorld.elements;
  const f=h/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)));
  const mobile=w<540;
  const reading=w>=675;
  const limitW=w*(reading ? .485 : mobile ? .80 : .65),limitH=h*(mobile ? .67 : .76);
  const floor=h*(mobile ? .84 : .90);
  let left,right,top,bottom;
  function bounds(z){
   left=bottom=Infinity;right=top=-Infinity;
   for(let i=0;i<vertices.length;i+=3){
    const x=vertices[i],y=vertices[i+1],v=vertices[i+2];
    const scale=f/(z-x*m[8]-y*m[9]-v*m[10]);
    const u=(x*m[0]+y*m[1]+v*m[2])*scale;
    const t=(x*m[4]+y*m[5]+v*m[6])*scale;
    left=Math.min(left,u);right=Math.max(right,u);bottom=Math.min(bottom,t);top=Math.max(top,t);
   }
  }
  let lo=1.22,hi=12;
  for(let i=0;i<13;i++){
   const mid=(lo+hi)/2;bounds(mid);
   if(right-left>limitW||top-bottom>limitH)lo=mid;else hi=mid;
  }
  distance=hi;bounds(hi);
  controls.maxDistance=hi*3;
  camera.position.setLength(hi);
  camera.setViewOffset(w,h,(left+right)/2+(reading?w*.047:0),h/2-floor-bottom,w,h);
  controls.update(0);draw();
 }
 function defaultAngle(){return current?.id===155 ? 90 : -32}
 function view(a){
  const r=T.MathUtils.degToRad(a);
  camera.position.set(Math.sin(r),.1,Math.cos(r)).setLength(distance);
  controls.update(0);slider.value=a;frame();draw();
 }
 function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  distance=3.25/Math.min(1,camera.aspect*.98);
  controls.minDistance=.75;controls.maxDistance=distance*2;
  camera.position.setLength(distance);camera.setViewOffset(w,h,0,-h*.055,w,h);controls.update(0);draw();
 }
 resize();view(defaultAngle());new ResizeObserver(()=>{resize();frame()}).observe(stage);
 slider.oninput=()=>{readyAt=performance.now()+600;view(+slider.value)};
 for(const b of document.querySelectorAll('[data-angle]'))b.onclick=()=>{readyAt=performance.now()+600;view(b.dataset.angle==='reset'?defaultAngle():+b.dataset.angle)};
 function dispose(o){
  o?.traverse(m=>{if(!m.isMesh)return;m.geometry.dispose();for(const mat of [].concat(m.material)){
    for(const v of Object.values(mat))if(v?.isTexture)v.dispose();mat.dispose();
  }});
 }
 let previous=null,selectedData;
 function chart(){
  drawRadar($('radar'),selectedData,previous,lang,()=>{previous=null;chart()});
 }
 function updateStats(f){
  const path=f?.model.slice(base.length);
  const standard=!f || f.community || /^(regular|shiny|gmax)$/.test(f.formName);
  selectedData=Object.hasOwn(stats,path)?stats[path]:standard?stats[current.id]:null;
  const keys=selectedData?.[1].map(n=>typeKeys[n])||types[current.id];
  current.labels=keys.map(typeName);
  const colors={'草':'#248655','水':'#2379af','火':'#b34829','毒':'#8850ac','飛行':'#465ca4','電':'#947412'};
  $('types').replaceChildren(...keys.map(t=>{
   const chip=document.createElement('span');chip.textContent=typeName(t);chip.style.background=colors[t]||'#486478';return chip;
  }));
  chart();
  if(!pro)description.play(current);
 }
 async function show(f){
  updateStats(f);
  axes.visible=false;materials.clear();modelUrl=null;$('getModel').disabled=$('download').disabled=true;$('meshes').textContent=$('tri').textContent='—';
  const token=++serial;vertices=null;
  cancelAnimationFrame(tickId);stage.classList.remove('scanning');
  controls.autoRotate=false;orbit.disabled=true;
  if(root){world.remove(root);dispose(root);root=null;draw()}
  $('forms').disabled=!f;
  msg.hidden=false;msg.textContent=t('正在載入…');
  $('credit').replaceChildren();
  if(!f && phone.matches){
   const img=new Image();img.src=thumb(current.id);img.alt=current.local;
   msg.replaceChildren(img,t('尚未配對模型 · 請見下方投稿說明'));
   $('credit').innerHTML='<a href="#resources">'+$('libraryBtn').textContent+' ↗</a>';
   return;
  }
  if(!f){msg.textContent=t('尚未配對模型 · 請見下方投稿說明');return}
  const url=f.model;
  const src=localIds.has(current.id)&&url===base+'models/opt/regular/'+current.id+'.glb'
   ?'models/'+String(current.id).padStart(3,'0')+'.glb':url;
  $('credit').innerHTML='<a href="https://github.com/Pokemon-3D-api/assets">Pokémon 3D API</a> · ';
  if(f?.community){
   const source=document.createElement('a');
   source.href=f.source;source.download='';source.textContent=t('下載原始檔');
   $('credit').replaceChildren(f.author+' · '+f.license+' · ',source);
  }else $('credit').append(f.name);
  const link=document.createElement('a');link.href=src;link.textContent=' GLB ↗';link.download='';$('credit').append(link);
  try{
   const {scene}=await loader.loadAsync(src);
   if(token!==serial){dispose(scene);return}
   scene.updateMatrixWorld(true);scene.traverse(o=>{if(o.isSkinnedMesh){o.skeleton.update();o.frustumCulled=false}});const box=new T.Box3().setFromObject(scene,true);
   const factor=1.36/Math.max(...box.getSize(new T.Vector3()).toArray());
   root=new T.Group();root.add(scene);root.scale.setScalar(factor);
   root.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-factor);world.add(root);
   inspect(scene,src);measure();view(defaultAngle());msg.hidden=true;
   stage.classList.add('scanning');orbit.disabled=false;
   readyAt=performance.now()+1150;schedule();
  }catch(e){if(token===serial){msg.textContent=t('載入失敗，請重新點選或查看 GLB 來源');if(phone.matches){
    const retry=document.createElement('button');
    retry.textContent=['重試','重试','Retry','再試行','다시 시도'][lang];
    retry.onclick=()=>show(f);msg.append(retry);
   }
   console.error(e)}}
 }
 function matches(f){
  if(filter==='starter')return f.formName==='regular';
  const s=(f.formName+' '+f.name).toLowerCase();
  return !filter|| (filter==='region'?/alolan|galar|hisuian|paldea/.test(s):filter==='regular'?f.formName==='regular':s.includes(filter));
 }
 function select(p,compare=null){
  previous=compare;
  current=p;family(p);
  $('english').textContent=lang===2?'':p.en;
  document.title=p.local+' · Pokémon 3D CAD';$('title').textContent=p.local;$('number').textContent='#'+String(p.id).padStart(4,'0');
  $('forms').replaceChildren(...p.valid.map((f,i)=>new Option(f.formName==='regular'?t('一般型態'):f.formName==='shiny'?t('色違'):f.name,i)));
  $('forms').selectedIndex=Math.max(0,p.valid.findIndex(matches));
  active?.removeAttribute('aria-pressed');active=$('entry'+p.id);active?.setAttribute('aria-pressed',true);
  if(active && results.scrollWidth> results.clientWidth) results.scrollLeft=active.offsetLeft-results.offsetLeft-20;
  history.replaceState(null,'','?id='+p.id+location.hash);
  show(p.valid[$('forms').selectedIndex]);
 }
 $('forms').onchange=()=>show(current.valid[$('forms').selectedIndex]);

 const localIds=new Set([153,1, 2, 3, 4, 5, 6, 7, 8, 9, 25, 152, 155, 158, 252, 255, 258, 387, 390, 393, 495, 498, 501, 650, 653, 656, 722, 725, 728, 810, 813, 816, 906, 909, 912]);
 const thumbnails=new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 152, 153, 154, 155, 156, 157, 158, 159, 160, 252, 253, 254, 255, 256, 257, 258, 259, 260, 387, 388, 389, 390, 391, 392, 393, 394, 395, 494, 495, 496, 497, 498, 499, 500, 501, 502, 503, 650, 651, 652, 653, 654, 655, 656, 657, 658, 722, 723, 724, 725, 726, 727, 728, 729, 730, 810, 811, 812, 813, 814, 815, 816, 817, 818, 906, 907, 908, 909, 910, 911, 912, 913, 914]);
 function thumb(id){return thumbnails.has(id)?'thumb/'+id+'.png':'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/'+id+'.png'}
 const starters=new Set([1,152,252,387,495,650,722,810,906].flatMap(n=>[n,n+3,n+6]));
 let regions=regionNames();
 let gen=1;
 function reveal(){
  const box=$('results');
  if(active?.isConnected)box.scrollTop=Math.max(0,active.offsetTop-box.clientHeight/3);
 }
 const stops=regions.map((name,i)=>{
  const x=116+i*152,y=[150,104,140,98,129,168,118,82,125,160][i];
  const b=document.createElement('button');
  b.className='stop';b.style.left=x/16+'%';b.style.top=y/3+'%';
  b.setAttribute('aria-label','第 '+(i+1)+' 世代 '+name);
  b.onclick=()=>i===9?$('future').showModal():changeGen(i+1);
  $('route').append(b);return {b,x,y,name};
 });
 $('track').setAttribute('d',stops.map(({x,y},i)=>i?' C '+(x-76)+' '+stops[i-1].y+' '+(x-76)+' '+y+' '+x+' '+y:'M '+x+' '+y).join(''));
 function changeGen(n,p,compare=null){
  listScroll=0;gen=n;$('query').value='';$('kind').value='';
  $('memory').textContent=memory(n-1);
  for(const [i,{b}] of stops.entries()){
   const name=regions[i];
   b.setAttribute('aria-label',name+' '+years[i]);
   const on=i+1===n,num=String(i+1).padStart(2,'0');
   b.setAttribute('aria-pressed',on);
   b.innerHTML=(on?'<i class="pin"></i>':num)+'<span>'+(on?num+'　':'')+name+'</span><small>'+years[i]+'</small>';
  }
  const stop=stops[n-1].b;
  stop.parentNode.parentNode.scrollLeft=stop.offsetLeft-stop.parentNode.parentNode.clientWidth/2;
  $('region').textContent=regions[n-1]+['圖鑑','图鉴',' Dex','図鑑','도감'][lang];$('badge').textContent='GEN '+String(n).padStart(2,'0');
  const entries=records.filter(r=>r.gen===gen);
  p=p||entries.find(r=>starters.has(r.id))||entries[0];
  list();select(p,compare);reveal();
 }
 function list(){
  filter=$('kind').value;
  const q=$('query').value.trim().toLowerCase().replace(/^#?0+(?=\d)/,'');
  const found=records.filter(p=>(p.gen===gen||(phone.matches&&q))&&(filter==='starter'?starters.has(p.id):!filter||p.valid.some(matches))&&
    (!q||p.aliases.some(x=>x.includes(q))||String(p.id).startsWith(q)));
  if(phone.matches)$('region').textContent=q?$('dexTab').textContent:regions[gen-1];
  $('total').textContent=found.length+[' 隻',' 只','',' 匹',' 마리'][lang];
  $('results').replaceChildren(...found.map(p=>{
   const b=document.createElement('button');b.id='entry'+p.id;b.className='card';
   const img=new Image();img.loading='lazy';img.alt='';
   img.onerror=()=>{img.hidden=true};
   img.src=thumb(p.id);
   const no=document.createElement('small');no.textContent='#'+String(p.id).padStart(3,'0');
   b.append(no,img,p.local);if(p.valid.length)b.append(document.createElement('i'));
   b.onclick=()=>{
    if(phone.matches){
     const q=$('query').value,kind=$('kind').value;
     panel('preview');
     if(p.gen!==gen){
      changeGen(p.gen,p);
      $('query').value=q;$('kind').value=kind;list();
     }else select(p);
    }else select(p);
   };if(p.id===current?.id){active=b;b.setAttribute('aria-pressed',true)}return b;
  }));
  if(!found.length)$('results').append(t('尚無符合項目'));
  $('results').scrollTop=0;
  return found;
 }
 $('full').onclick=()=>{
  if(document.fullscreenElement)return document.exitFullscreen();
  const viewer=$('viewer');
  if(document.fullscreenEnabled)return viewer.requestFullscreen();
  viewer.classList.toggle('expanded');
 };
 records=species.map(p=>({...p,valid:[]}));
 const byId=new Map(records.map(p=>[p.id,p]));
 function merge(data){
  for(const row of data){
   for(const f of row.forms||[]){
    // Upstream stores Galarian Weezing under Koffing's number.
    const p=byId.get(f.model?.endsWith('/galar/109.glb')?110:row.id);
    if(!p)continue;
    if(!f.model?.startsWith(base)||!paths.has(f.model.slice(base.length))||p.valid.some(v=>v.model===f.model))continue;
    p.valid.push({name:f.name,model:f.model,formName:f.formName});
    if(current===p){
     $('forms').add(new Option(f.name,p.valid.length-1));
     if(p.valid.length===1)show(p.valid[0]);
    }
   }
  }
 }
 merge(snapshot.pokemon);
 for(const p of records)p.valid.sort((a,b)=>Number(b.formName==='regular')-Number(a.formName==='regular'));
 for(const item of community){
  const prefix='./community/'+item.directory+'/';
  byId.get(item.id)?.valid.push({...item,community:true,name:'社群 · '+item.title,
   formName:'community',model:prefix+'preview.glb',source:prefix+item.source});
 }
 // The same camera and GLB serve both layouts.
 let pro=false,modelUrl;
 const materials=new Map(),axes=new T.AxesHelper(.55);
 axes.position.set(-.76,-.47,0);axes.visible=false;world.add(axes);
 function inspect(scene,url){
  let count=0,triangles=0;
  scene.traverseVisible(m=>{
   if(!m.isMesh)return;
   count++;triangles+=(m.geometry.index||m.geometry.attributes.position).count/3;
   for(const mat of [].concat(m.material))if(mat.color&&!materials.has(mat))materials.set(mat,mat.color.clone());
  });
  $('meshes').textContent=count;
  $('tri').textContent=Math.round(triangles).toLocaleString();
  $('getModel').textContent=$('download').textContent=t('下載 GLB 原檔');modelUrl=url;$('getModel').disabled=$('download').disabled=false;settings();
 }
 function settings(){
  const wire=pro&&$('wire').getAttribute('aria-pressed')==='true';
  for(const [mat,original] of materials){
   mat.color.copy(original);
   if(pro)mat.color.multiply(new T.Color($('tint').value));
   if(mat.wireframe!==wire){mat.wireframe=wire;mat.needsUpdate=true}
  }
  $('brightness').textContent=$('light').value+'%';
  ambient.intensity=1.49*(pro?+$('light').value/100:1);
  axes.visible=pro&&$('axes').checked&&!!root;
  stage.classList.toggle('gridded',pro&&$('grid').checked);
  draw();
 }
 function setMode(value){
  if(pro===value)return;
  if(value)description.stop();else description.play(current);
  pro=value;document.body.classList.toggle('pro',pro);
  $('explore').setAttribute('aria-pressed',!pro);$('studio').setAttribute('aria-pressed',pro);

  settings();
 }
 $('explore').onclick=()=>setMode(false);$('studio').onclick=()=>setMode(true);
 function renderStyle(wire){
  $('wire').setAttribute('aria-pressed',wire);
  $('solid').setAttribute('aria-pressed',!wire);settings();
 }
 $('solid').onclick=()=>renderStyle(false);$('wire').onclick=()=>renderStyle(true);
 for(const key of ['light','tint','axes','grid'])$(key).oninput=settings;
 $('defaults').onclick=()=>{
  $('light').value=100;$('tint').value='#ffffff';$('axes').checked=$('grid').checked=true;renderStyle(false);
 };
 $('download').onclick=async()=>{
  const url=modelUrl,name=current.id+'-'+current.en+'.glb';
  if(!url)return;
  try{
   const res=await fetch(url);if(!res.ok)throw Error();
   const a=document.createElement('a');a.href=URL.createObjectURL(await res.blob());a.download=name;
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }catch{$('getModel').textContent=$('download').textContent=t('下載失敗，點此重試')}
 };
 // Each species has at most one parent. Keep sibling branches on separate paths.
 const children=new Map();
 for(const p of records){
  const parent=lineage[p.id][0];
  if(!children.has(parent))children.set(parent,[]);
  children.get(parent).push(p.id);
 }
 function family(p){
  const [parent,height,weight]=lineage[p.id];
  $('height').textContent=height+' m';$('weight').textContent=weight+' kg';
  let first=parent||p.id;
  while(lineage[first][0])first=lineage[first][0];
  const target=$('evolution');target.replaceChildren();
  function visit(id,path){
   const next=children.get(id),route=[...path,id];
   if(next){for(const child of next)visit(child,route);return}
   const row=document.createElement('div');row.className='path';
   for(const n of route){
    const entry=byId.get(n),b=document.createElement('button'),img=new Image();
    img.alt='';img.onerror=()=>img.hidden=true;
    img.src=thumb(n);
    b.setAttribute('aria-pressed',n===p.id);
    b.append(img,entry.local);b.onclick=()=>{
     const form=current.valid[$('forms').selectedIndex];
     const variant=form && !['regular','shiny'].includes(form.formName);
     const compare=entry!==current && selectedData?{p:current,data:selectedData,variant:variant?form.name:null}:null;
     changeGen(entry.gen,entry,compare);
     if(pro)setMode(false);
     if(phone.matches){
      $('preview').setAttribute('aria-pressed',true);
      $('inspect').setAttribute('aria-pressed',false);
     }
     $('radar').scrollIntoView({block:'nearest'});
    };
    if(row.childElementCount)row.append('→');
    row.append(b);
   }
   if(route.length===1)row.append(t('無其他進化階段'));
   target.append(row);
  }
  visit(first,[]);
 }
 const libraryText=document.querySelectorAll('#resources footer,#resources p');
 const originalText=Array.from(libraryText,node=>node.innerHTML);
 const libraryCopy=[originalText,
 ['图鉴和缩略图来自 PokéAPI。进化路线按物种整理。','提交作品时请附源文件、GLB、作者和许可。','非官方项目，素材权利归各自所有者。'],
 ['Species, evolution and artwork from PokéAPI. Regional variations and evolution conditions are omitted.','Include editable sources, a GLB preview, author and license with your contribution.','Unofficial project. Check each source for usage rights.'],
 ['図鑑と画像の出典は PokéAPI。進化条件と地域差は省略しています。','投稿には編集用ファイル、GLB、作者とライセンスを添えてください。','非公式プロジェクト。各素材の利用条件をご確認ください。'],
 ['도감과 이미지 출처는 PokéAPI입니다. 진화 조건과 지역 차이는 제외됩니다.','원본 파일, GLB, 제작자 및 라이선스를 포함하세요.','비공식 프로젝트입니다. 자료별 사용 조건을 확인하세요.']];
 function localize(){
  libraryText.forEach((node,i)=>{
   node.innerHTML=libraryCopy[lang][i];
   if(lang&&i===1){const a=document.createElement('a');a.href='./contribute.md';a.textContent=' '+t('閱讀投稿規格 ↗');node.append(a)}
  });
  renderResources(t,lang);
  const labels=[
   ['圖鑑','預覽','檢查','搜尋','選單'],['图鉴','预览','检查','搜索','菜单'],
   ['Dex','Preview','Inspect','Search','Menu'],['図鑑','プレビュー','検査','検索','メニュー'],['도감','미리보기','검사','검색','메뉴']
  ][lang];
  ['browse','preview','inspect','find','menu'].forEach((id,i)=>{
   $(id).querySelector('span').textContent=labels[i];
   $(id).setAttribute('aria-label',labels[i]);
  });
  $('locale').value=codes[lang];
  for(const p of records){
   [p.local,p.note]=translations[codes[lang]][p.id];
   p.aliases=codes.map(l=>translations[l][p.id][0].toLowerCase());
   p.labels=types[p.id].map(typeName);
  }
  regions=regionNames();
  $('libraryBtn').textContent=['資源庫','资源库','Resources','資料集','자료실'][lang];
  const hint=['搜尋全國圖鑑','搜索全国图鉴','Search all generations','全国図鑑を検索','전국도감 검색'][lang];
  $('allSearch').placeholder=hint;$('allSearch').setAttribute('aria-label',hint);
  schedule();
 }
 localize();
 $('locale').onchange=e=>{
  localStorage.dexLanguage=e.target.value;choose(e.target.value);localize();
  const index=$('forms').selectedIndex;
  changeGen(current.gen,current,previous);
  if(index>0){$('forms').selectedIndex=index;show(current.valid[index])}
 };
 function route(){
  menu(false);
  const library=['#resources','#contribute'].includes(location.hash);
  document.body.classList.toggle('showLibrary',library);
  $('resources').hidden=!library;
  for(const id of ['dexTab','libraryBtn']){
   if((id==='libraryBtn')===library)$(id).setAttribute('aria-current','page');
   else $(id).removeAttribute('aria-current');
  }
  if(library)cancelAnimationFrame(tickId);
  else schedule();
  if(location.hash==='#contribute')$('contribute').scrollIntoView();
  else window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',route);
 route();
 const global=$('allSearch'),matchesBox=$('matches');
 function searchAll(){
  const q=global.value.trim().toLowerCase().replace(/^#?0+(?=\d)/,'');
  matchesBox.replaceChildren();matchesBox.hidden=!q;
  if(!q)return;
  const found=records.filter(p=>p.aliases.some(x=>x.includes(q))||String(p.id).startsWith(q));
  for(const p of found){
   const b=document.createElement('button');
   b.textContent='#'+String(p.id).padStart(4,'0')+'  '+p.local+' · '+regions[p.gen-1];
   b.onclick=()=>{global.value='';matchesBox.hidden=true;if(!$('resources').hidden){history.replaceState(null,'',location.pathname+location.search);route()}changeGen(p.gen,p)};
   matchesBox.append(b);
  }
  if(!found.length)matchesBox.textContent=t(t('尚無符合項目'));
 }
 global.oninput=global.onfocus=searchAll;
 global.onkeydown=e=>{
  if(e.key==='Enter')matchesBox.querySelector('button')?.click();
  if(e.key==='Escape')matchesBox.hidden=true;
 };
 document.addEventListener('click',e=>{if(!global.parentElement.contains(e.target))matchesBox.hidden=true});
 const initial=byId.get(Number(new URLSearchParams(location.search).get('id')))||byId.get(155);
 changeGen(initial.gen,initial);
 $('query').oninput=()=>{listScroll=0;list()};
 $('getModel').onclick=()=>$('download').click();
 $('menu').onclick=()=>menu(!body.classList.contains('menuOpen'));
 $('dexTab').onclick=()=>{if(phone.matches)panel('browse')};
 $('find').onclick=()=>{
  panel('browse');listScroll=0;window.scrollTo(0,0);
  $('query').focus({preventScroll:true});
 };
 for(const b of $('dock').children)b.onclick=()=>panel(b.id);
 $('preview').setAttribute('aria-pressed',true);
 phone.onchange=()=>{
  menu(false);body.classList.remove('browsing');
  $('preview').setAttribute('aria-pressed',!pro);
  $('inspect').setAttribute('aria-pressed',pro);
  $('browse').setAttribute('aria-pressed',false);
  list();schedule();
 };
 document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
 $('kind').oninput=()=>{const found=list();listScroll=0;if(!phone.matches&&found.length)select(found[0])};
 fetch('https://pokemon-3d-api.onrender.com/v1/pokemon',{signal:AbortSignal.timeout(8000)})
 .then(r=>r.json()).then(d=>{
  const scroll=$('results').scrollTop;merge(d.pokemon||d);list();$('results').scrollTop=scroll;
 }).catch(()=>{/* bundled API snapshot remains available */});
}
import {DRACOLoader} from '../vendor/loaders/DRACOLoader.js';
start().catch(e=>{msg.textContent='無法初始化圖鑑';console.error(e)});
