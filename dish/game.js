const TYPES=Object.keys(ART);
const $=id=>document.getElementById(id);
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const SPOTS=[[.2,0],[.5,0],[.8,0],[.35,1],[.65,1],[.2,2],[.5,2],[.8,2],[.35,3],[.65,3]];
const OFF={1:[[0,0]],2:[[-.17,0],[.17,.02]],3:[[-.17,-.12],[.17,-.13],[0,.16]],4:[[-.16,-.15],[.17,-.15],[-.16,.16],[.17,.15]]};
const TOOLS=[['unlock','🍽️','解锁空位'],['clear','🧹','清空空位'],['shuffle','🔄','重新随机'],['finish','🥄','完成订单']];
let level=+localStorage.getItem('dm_level')||1,S;

function geo(){
 const t=$('table'),W=t.clientWidth,H=t.clientHeight,used=SPOTS.slice(0,S.c.spots),rows=used[used.length-1][1]+1;
 const ps=Math.min(W*.31,(H-34)/(rows*.82+.18)),top=34,span=H-top-ps;
 return {W,H,ps,pos:used.map(([x,r])=>[x*W-ps/2,top+(rows>1?r/(rows-1)*span:span/2)])};
}
function mkPlate(si,fromDisp){
 const g=geo(),p=S.table[si],el=document.createElement('div');
 el.className='plate';el.style.width=el.style.height=g.ps+'px';p.el=el;$('table').appendChild(el);
 const [x,y]=g.pos[si];
 if(fromDisp){
  el.style.left=(g.W/2-g.ps/2)+'px';el.style.top=(-g.ps)+'px';el.style.transform='scale(.5)';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.left=x+'px';el.style.top=y+'px';el.style.transform='';}));
 }else{el.style.left=x+'px';el.style.top=y+'px';}
 drawPlate(si);
}
function drawPlate(si){
 const p=S.table[si];if(!p)return;
 const el=p.el,ps=parseFloat(el.style.width),o=OFF[p.items.length]||[];
 el.innerHTML='';
 p.items.forEach((t,i)=>{
  const s=document.createElement('span');s.className='it';s.innerHTML=svg(t);
  s.style.width=s.style.height=ps*(p.items.length>2?.4:.46)+'px';s.style.left=(50+o[i][0]*100)+'%';s.style.top=(50+o[i][1]*100)+'%';
  s.onclick=e=>{e.stopPropagation();tap(si,i,s)};el.appendChild(s);
 });
}
function relayout(){
 if(!S)return;const g=geo();
 S.table.forEach((p,i)=>{if(!p)return;p.el.style.width=p.el.style.height=g.ps+'px';p.el.style.left=g.pos[i][0]+'px';p.el.style.top=g.pos[i][1]+'px';drawPlate(i)});
}

function start(){
 document.querySelectorAll('.plate').forEach(e=>e.remove());
 const L=level,c={types:Math.min(4+L,12),trip:Math.min(2+Math.floor(L/4),3),pots:L<3?2:L<6?3:4,spots:L<2?8:10};
 const ts=shuf(TYPES.slice()).slice(0,c.types),items=[],tri={};
 ts.forEach(t=>{tri[t]=c.trip;for(let i=0;i<3*c.trip;i++)items.push(t)});shuf(items);
 const plates=[];let i=0;
 while(i<items.length){const rem=items.length-i;let n=Math.min(2+rnd(3),rem);if(rem-n===1)n=n<4?n+1:n-1;plates.push({items:items.slice(i,i+n)});i+=n;}
 S={c,tri,total:items.length,served:0,queue:plates,table:new Array(c.spots).fill(null),slots:new Array(7).fill(null),open:5,pending:0,
  pots:[0,1,2,3].map(k=>({locked:k>=c.pots,type:null,got:0,busy:false})),tools:{unlock:2,clear:1,shuffle:1,finish:1},over:false};
 for(let k=0;k<c.spots&&S.queue.length;k++){S.table[k]=S.queue.shift();mkPlate(k,false);}
 S.pots.forEach((p,k)=>{if(!p.locked)newOrder(k)});
 hide();render();relayout();
}
function vis(t){let n=0;S.table.forEach(p=>p&&p.items.forEach(x=>{if(x===t)n++}));return n}
function newOrder(k){
 const pot=S.pots[k];pot.type=null;pot.got=0;
 const other=S.pots.filter((p,j)=>j!==k&&p.type).map(p=>p.type);
 let cand=Object.keys(S.tri).filter(t=>S.tri[t]>0);
 if(!cand.length)return;
 const pref=cand.filter(t=>!other.includes(t));if(pref.length)cand=pref;
 let t;
 if(Math.random()<Math.max(.3,.9-level*.06)){const sc=cand.map(x=>[vis(x)+S.slots.filter(y=>y===x).length*2+Math.random(),x]);sc.sort((a,b)=>b[0]-a[0]);t=sc[0][1];}
 else t=cand[rnd(cand.length)];
 S.tri[t]--;pot.type=t;
 S.slots.forEach((x,j)=>{if(x===t&&pot.got<3){flyEl(t,slotEl(j),potEl(k));S.slots[j]=null;pot.got++;}});
 if(pot.got>=3)potDone(k);
}
function potDone(k){
 const p=S.pots[k],s0=S;p.busy=true;
 setTimeout(()=>{
  if(S!==s0)return;
  S.served+=3;p.busy=false;navigator.vibrate&&navigator.vibrate(30);
  newOrder(k);render();
  const e=potEl(k);if(e)e.classList.add('done');
  check();
 },500);
}
function tap(si,ii,el){
 if(S.over)return;const p=S.table[si];if(!p)return;const t=p.items[ii];
 const k=S.pots.findIndex(q=>!q.locked&&!q.busy&&q.type===t&&q.got<3);
 if(k>=0){flyEl(t,el,potEl(k));p.items.splice(ii,1);S.pots[k].got++;if(S.pots[k].got>=3)potDone(k);}
 else{
  const j=S.slots.findIndex((v,x)=>x<S.open&&v===null);
  if(j<0){shake(p.el);return;}
  flyEl(t,el,slotEl(j));p.items.splice(ii,1);S.slots[j]=t;
 }
 plateChanged(si);setTimeout(render,260);check();
}
function plateChanged(si){
 const p=S.table[si];if(!p)return;
 if(p.items.length){drawPlate(si);return;}
 const el=p.el;el.style.transform='scale(0)';setTimeout(()=>el.remove(),300);S.table[si]=null;
 if(S.queue.length){
  const s0=S;S.pending++;
  setTimeout(()=>{if(S!==s0)return;S.pending--;if(!S.table[si]&&S.queue.length){S.table[si]=S.queue.shift();mkPlate(si,true);}render();check();},320);
 }
}
function check(){
 if(S.over)return;
 if(S.served>=S.total){
  S.over=true;level++;localStorage.setItem('dm_level',level);
  setTimeout(()=>show('过关啦！',`第${level-1}关完成`,[['下一关',start]]),400);return;
 }
 if(S.pending||S.pots.some(p=>p.busy))return;
 if(!S.slots.slice(0,S.open).every(x=>x))return;
 const need=S.pots.filter(p=>!p.locked&&p.type&&p.got<3).map(p=>p.type);
 if(S.table.some(p=>p&&p.items.some(t=>need.includes(t))))return;
 const T=S.tools,can=(T.unlock&&S.open<7)||T.clear||T.finish||T.shuffle;
 S.over=true;
 show('空位满了','没有能下锅的食材了',can?[['用道具',()=>{S.over=false;hide()}],['重来',start]]:[['重来',start]]);
}

function useTool(k){
 if(S.over)return;let ok=false;
 if(S.tools[k]>0){
  if(k==='unlock'&&S.open<7){S.open++;ok=true}
  if(k==='clear'&&S.slots.some(x=>x)){clearSlots();ok=true}
  if(k==='shuffle'){reshuffle();ok=true}
  if(k==='finish')ok=finishOne();
 }
 if(ok){S.tools[k]--;render();check()}else shake(document.querySelector(`.tool[data-k="${k}"]`));
}
function clearSlots(){
 const back=S.slots.filter(x=>x);S.slots.fill(null);
 back.forEach(t=>{
  const p=S.table.find(p=>p&&p.items.length<4);
  if(p)p.items.push(t);
  else{let q=S.queue[0];if(!q||q.items.length>=4){q={items:[]};S.queue.unshift(q)}q.items.push(t);}
 });
 S.table.forEach((p,i)=>p&&drawPlate(i));
}
function reshuffle(){
 const ps=S.table.filter(p=>p).concat(S.queue),all=[];
 ps.forEach(p=>all.push(...p.items));shuf(all);
 let i=0;ps.forEach(p=>{const n=p.items.length;p.items=all.slice(i,i+n);i+=n});
 S.table.forEach((p,i)=>p&&drawPlate(i));
}
function finishOne(){
 const k=S.pots.findIndex(p=>!p.locked&&!p.busy&&p.type&&p.got<3);if(k<0)return false;
 const pot=S.pots[k],t=pot.type;
 for(let j=0;j<7&&pot.got<3;j++)if(S.slots[j]===t){S.slots[j]=null;pot.got++}
 S.table.forEach(p=>{if(!p)return;let x;while(pot.got<3&&(x=p.items.indexOf(t))>=0){p.items.splice(x,1);pot.got++}});
 S.queue.forEach(q=>{let x;while(pot.got<3&&(x=q.items.indexOf(t))>=0){q.items.splice(x,1);pot.got++}});
 S.queue=S.queue.filter(q=>q.items.length);
 S.table.forEach((p,i)=>p&&plateChanged(i));
 potDone(k);return true;
}

function render(){
 $('lv').textContent=`第${level}关`;
 const pct=Math.min(100,Math.floor((S.served+S.pots.reduce((a,p)=>a+p.got,0))/S.total*100));
 $('pf').style.width=pct+'%';$('pt').textContent=pct+'%';
 $('pots').innerHTML=S.pots.map((p,k)=>p.locked
  ?`<div class="pot lock">${POT('',1)}<div class="lk">🔒 第${k===2?3:6}关</div></div>`
  :`<div class="pot">${p.type?`<div class="ord"><i>${svg(p.type)}</i><b>×3</b></div>`:''}${POT(k%2?'gSoupW':'gSoupR')}<div class="pin">${p.type?svg(p.type).repeat(p.got):''}</div></div>`).join('');
 $('slots').innerHTML=S.slots.map((x,j)=>j<S.open?`<div class="slot">${x?svg(x):''}</div>`:`<div class="slot lock">🔒</div>`).join('');
 $('disp').textContent=`出餐口 · 还有 ${S.queue.length} 盘`;
 $('tools').innerHTML=TOOLS.map(([k,ic,nm])=>`<div class="tool${S.tools[k]?'':' off'}" data-k="${k}"><div class="ic">${ic}</div>${nm}<i>${S.tools[k]}</i></div>`).join('');
}
const potEl=k=>document.querySelectorAll('.pot')[k];
const slotEl=j=>document.querySelectorAll('.slot')[j];
function flyEl(t,a,b){
 if(!a||!b)return;
 const r1=a.getBoundingClientRect(),r2=b.getBoundingClientRect(),s=document.createElement('span');
 s.className='fly';s.innerHTML=svg(t);s.style.width=s.style.height=Math.min(r1.width,70)+'px';s.style.left=r1.left+r1.width/2+'px';s.style.top=r1.top+r1.height/2+'px';
 document.body.appendChild(s);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.left=r2.left+r2.width/2+'px';s.style.top=r2.top+r2.height/2+'px';s.style.width=s.style.height='28px'}));
 setTimeout(()=>s.remove(),340);
}
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
function show(t,p,btns){
 $('ot').textContent=t;$('op').textContent=p;const ob=$('ob');ob.innerHTML='';
 btns.forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.onclick=f;ob.appendChild(b)});
 $('ov').style.display='flex';
}
function hide(){$('ov').style.display='none'}

$('tools').onclick=e=>{const t=e.target.closest('.tool');if(t)useTool(t.dataset.k)};
$('slots').onclick=e=>{if(e.target.closest('.slot.lock'))useTool('unlock')};
$('gear').onclick=()=>{const was=S.over;S.over=true;show('暂停',`第${level}关`,[['继续',()=>{S.over=was;hide()}],['重来本关',start],['回第1关',()=>{level=1;localStorage.setItem('dm_level',1);start()}]])};
window.addEventListener('resize',relayout);
start();
