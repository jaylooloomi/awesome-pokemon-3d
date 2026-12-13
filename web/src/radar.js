// Stats use PokéAPI stat_id order. The chart puts Speed opposite HP.
const order=[0,1,2,5,4,3];
const labels=[
 ['種族值','合計','HP','攻擊','防禦','速度','特防','特攻','取消比較','此型態無獨立數據'],
 ['种族值','合计','HP','攻击','防御','速度','特防','特攻','取消比较','此形态无独立数据'],
 ['Base stats','Total','HP','Atk','Def','Spe','SpD','SpA','Clear comparison','No data for this form'],
 ['種族値','合計','HP','攻撃','防御','素早さ','特防','特攻','比較を解除','この姿のデータなし'],
 ['종족값','합계','HP','공격','방어','스피드','특방','특공','비교 해제','이 모습의 데이터 없음']
];
const colors=['','#bcc5d0','#ff8763','#a7bcff','#d797ff','#edba7b','#dbc478','#b7db50','#b398fd','#b4d2e0','#ff8351','#59b8ff','#6ddc87','#ffdb45','#ff84ae','#68dfed','#9d94ff','#ccabab','#ffadd8'];
export const typeKeys='- 一般 格鬥 飛行 毒 地面 岩石 蟲 幽靈 鋼 火 水 草 電 超能力 冰 龍 惡 妖精'.split(' ');
const sum=values=>values.reduce((a,b)=>a+b,0);
const delta=n=>n>0?'+'+n:String(n);
function point(i,r){
 const angle=i*Math.PI/3;
 return [128+Math.sin(angle)*r,86-Math.cos(angle)*r].join(',');
}
function shape(values,kind){
 const points=order.map((key,i)=>point(i,58*values[key]/255));
 return `<polygon class="${kind}" points="${points.join(' ')}"/>`;
}
// Wait for the chart itself to enter the viewport, especially below the mobile fold.
const reveal='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.intersectionRatio<.55)continue;
  entry.target.classList.add('revealed');
  reveal.unobserve(entry.target);
 }
},{threshold:.55}):null;

export function drawRadar(target,data,previous,lang,clear){
 const prior=target.querySelector('svg');
 if(prior)reveal?.unobserve(prior);
 const [title,total,...text]=labels[lang];
 if(!data){target.textContent=text[7];return}
 const [stats,types]=data,old=previous?.data?.[0];
 target.style.setProperty('--stat',colors[types[0]]);
 const diff=old?' ('+delta(sum(stats)-sum(old))+')':'';
 const grid=[51,102,153,204,255].map(v=>shape(Array(6).fill(v),'ring')).join('');
 const axes=order.map((k,i)=>`<path d="M128,86 L${point(i,58)}"/>`).join('');
 const captions=order.map((k,i)=>{
  const x=[128,218,218,128,38,38][i], y=[14,48,111,164,111,48][i];
  const change=old?`<tspan class="difference"> ${delta(stats[k]-old[k])}</tspan>`:'';
  return `<text x="${x}" y="${y}">${text[i]}<tspan x="${x}" dy="16" class="value">${stats[k]}</tspan>${change}</text>`;
 }).join('');
 target.innerHTML=`<div class="statTitle">${title}<b>${total} ${sum(stats)}${diff}</b></div>
 <svg viewBox="0 0 256 188" role="img" xmlns="http://www.w3.org/2000/svg">
 <g fill="none" stroke="#405a6a">${grid}${axes}</g>
 ${old?shape(old,'previous'):''}${shape(stats,'current')}${captions}</svg>`;
 const description=order.map((k,i)=>text[i]+' '+stats[k]+(old?' ('+delta(stats[k]-old[k])+')':'')).join(', ');
 const svg=target.querySelector('svg');
 svg.setAttribute('aria-label',description);
 if(reveal && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  svg.classList.add('reveal');
  reveal.observe(svg);
 }
 if(old){
  const button=document.createElement('button');
  const name=previous.variant||previous.p.local;
  button.textContent='┄ '+name+' ×';
  button.title=text[6];
  button.setAttribute('aria-label',text[6]+' '+name);
  button.onclick=clear;
  target.append(button);
 }
}
