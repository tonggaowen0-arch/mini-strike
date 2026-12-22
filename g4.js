function pdie(b){
  if(MODE==="dm"){deaths++;respT=2;msg(b.name+" 击败了你 · 2 秒后复活",1900);return;}
  if(MODE==="bomb"){owned=new Set(["pistol","knife"]);P.nades=0;if(!bomb)endRound(false,b.name+" 击败了你");else msg("你阵亡了，炸弹还在倒计时",2300);}}
function endRound(win,why){if(roundEnd>0)return;
  if(win){wins++;money+=3250;lossStreak=0;}else{losses++;money+=1400+Math.min(4,lossStreak)*500;lossStreak++;}
  money=Math.min(16000,money);round++;roundEnd=3;$("buy").style.display="none";
  if(wins>=8||losses>=8)over=true;msg((win?"回合胜利 · ":"回合失败 · ")+why,2800);}
function endGame(t){over=true;roundEnd=2.5;msg(t,2400);}
function finish(){started=false;firing=false;plantHeld=false;if(document.exitPointerLock)document.exitPointerLock();$("buy").style.display="none";
  const acc=shots?Math.round(hits/shots*100):0,hr=hits?Math.round(heads/hits*100):0;
  $("res").innerHTML=MODE==="bomb"?`比赛${wins>losses?"胜利":"失败"}　${wins} : ${losses}<br><small>击杀 ${kills}</small>`:
    MODE==="dm"?`死斗结束　击杀 ${kills} · 死亡 ${deaths}`:`训练成绩　击杀 ${kills}<br><small>命中率 ${acc}% · 爆头率 ${hr}% · 开枪 ${shots}</small>`;
  $("start").style.display="flex";}
function respawnBot(b,near){const p=freeSpot(near);Object.assign(b,{x:p[0],z:p[1],hx:p[0],hz:p[1],hp:100,alive:true,fall:0,dead:0,seen:0,cd:1,alert:!near,def:0,w:BWK[Math.floor(Math.random()*BWK.length)]});}
function modeTick(dt,alive){
  if(MODE==="bomb"){
    if(alive===0){endRound(true,"敌人全灭");return;}
    if(buyT>0){buyT-=dt;if(buyT<=0)$("buy").style.display="none";}
    if(P.alive&&!bomb&&plantHeld&&siteAt(P.x,P.z)&&moving<0.2&&P.y===0){planting+=dt;if(planting>=3){const st=siteAt(P.x,P.z);bomb={x:P.x,z:P.z,t:40,site:st,bp:0};money+=300;for(const b of bots)b.alert=true;buildFlow();msg("炸弹已安放在 "+st+" 点！",2000);tone(1200,.1,.2,"square");}}
    else planting=0;
    if(bomb&&!bomb.done){bomb.t-=dt;bomb.bp-=dt;if(bomb.bp<=0){bomb.bp=Math.max(.15,bomb.t/40);tone(1500,.06,.12,"square");}
      if(bomb.t<=0){bomb.done=1;burst(bomb.x,.5,bomb.z,60,[1.5,.85,.2],14,.25);burst(bomb.x,.5,bomb.z,40,[.4,.37,.33],9,.3);sound(3,250);shake=1.5;
        for(const b of bots)if(b.alive&&Math.hypot(b.x-bomb.x,b.z-bomb.z)<12){b.alive=false;b.hp=0;}
        endRound(true,"炸弹爆炸");}}
    if(!bomb&&rt>115)endRound(false,"时间到，没下包");
  }else{
    gameT+=dt;const train=MODE==="train";
    for(const b of bots)if(!b.alive&&(b.dead=(b.dead||0)+dt)>(train?.7:3))respawnBot(b,train);
    if(!train&&!P.alive&&(respT-=dt)<=0){const p=freeSpot(0);P.x=p[0];P.z=p[1];P.hp=100;P.alive=true;P.nades=2;P.reload=0;for(const k in W)if(W[k].mag)AM[k]={mag:W[k].mag,res:W[k].res};refreshBar();}
    if(!train&&kills>=30)endGame("30 杀！你赢了");
    else if(gameT>=(train?60:300))endGame("时间到");
  }}
function openBuy(){const el=$("buy");if(MODE!=="bomb"||buyT<=0||!P.alive||roundEnd>0)return;
  if(el.style.display==="flex"){el.style.display="none";return;}
  el.innerHTML=`<div style="width:100%;text-align:center">$${money}</div>`+Object.keys(PRICE).map(k=>`<b data-buy="${k}" class="${money<PRICE[k]||owned.has(k)&&k!=="nade"?"no":""}">${W[k].n} $${PRICE[k]}</b>`).join("")+`<b data-buy="x">关闭</b>`;
  el.style.display="flex";}
function buy(k){if(k==="x"){$("buy").style.display="none";return;}if(buyT<=0)return;
  if(k==="nade"){if(P.nades>=2||money<300)return;money-=300;P.nades++;owned.add("nade");}
  else{if(owned.has(k))return select(k);if(money<PRICE[k]){msg("钱不够",900);return;}money-=PRICE[k];owned.add(k);AM[k]={mag:W[k].mag,res:W[k].res};}
  tone(900,.05,.08,"square");refreshBar();if(k!=="nade")select(k);$("buy").style.display="none";openBuy();}
function hud(alive){
  const mm=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0");};
  const defg=bots.some(b=>b.alive&&b.def>0&&bomb&&!bomb.done);
  topEl.textContent=MODE==="bomb"?`回合 ${round} · ${wins} : ${losses} · $${money} · 敌人 ${alive} · `+(bomb?`💣 ${bomb.site} 点 ${Math.max(0,Math.ceil(bomb.t))}s`+(defg?" · 有人在拆包！":""):mm(115-rt))+(planting>0?` · 下包 ${Math.round(planting/3*100)}%`:""):
    MODE==="dm"?`死斗 · 击杀 ${kills}/30 · 死亡 ${deaths} · ${mm(300-gameT)}`:`训练场 · 击杀 ${kills} · 命中率 ${shots?Math.round(hits/shots*100):0}% · 爆头 ${heads} · ${mm(60-gameT)}`;
  $("plant").style.display=MODE==="bomb"&&isTouch&&P.alive&&!bomb&&siteAt(P.x,P.z)?"flex":"none";
  $("buyb").style.display=MODE==="bomb"&&isTouch&&buyT>0&&P.alive?"flex":"none";
  hpEl.textContent="❤ "+P.hp;
  const wq=W[P.w],aq=AM[P.w];ammoEl.textContent=wq.n+"  "+(P.reload>0?"换弹中…":aq?aq.mag+" / "+aq.res:P.w==="nade"?"× "+P.nades:"");
  scopeBtn.style.display=wq.scope&&isTouch?"flex":"none";scopeBtn.textContent=P.scoped?"关镜":"开镜";scopeOv.style.display=P.scoped?"block":"none";crossEl.style.display=P.scoped?"none":"";
  drawMini();
}
function resize(){const d=Math.min(window.devicePixelRatio||1,1.5);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);}
addEventListener("resize",resize);resize();
const SENS=0.0055;
let moveId=null,lookId=null,fireId=null,mo=[0,0],ll=[0,0];
function look(dx,dy){const k=SENS*(P.scoped?.3:1);P.yaw-=dx*k;P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-dy*k));}
function start(m){
  if(started||!m)return;MODE=m;started=true;round=1;wins=losses=kills=shots=hits=heads=deaths=0;money=800;gameT=0;over=false;lossStreak=0;
  owned=new Set(m==="bomb"?["pistol","knife"]:ORDER);P.nades=m==="bomb"?0:2;P.w=m==="bomb"?"pistol":"rifle";P.prev="knife";$("start").style.display="none";initAudio();
  const de=document.documentElement;
  if(de.requestFullscreen&&matchMedia("(pointer:coarse)").matches)de.requestFullscreen().catch(()=>{});
  resetRound();
}
function btnOf(t){const id=t.target&&t.target.id;return id==="fire"||id==="jump"||id==="reload"||id==="scope"||id==="plant"||id==="buyb"?id:null;}
addEventListener("touchstart",e=>{
  e.preventDefault();if(!started){const m=e.target.dataset&&e.target.dataset.m;if(m)start(m);return;}
  for(const t of e.changedTouches){
    const wk=t.target&&t.target.dataset&&t.target.dataset.w;if(wk){select(wk);continue;}
    const bk=t.target&&t.target.dataset&&t.target.dataset.buy;if(bk){buy(bk);continue;}
    const b=btnOf(t);if(b==="scope"){toggleScope();continue;}
    if(b==="plant"){plantHeld=true;plantId=t.identifier;continue;}if(b==="buyb"){openBuy();continue;}
    if(b==="fire"){firing=true;fireId=t.identifier;if(lookId===null){lookId=t.identifier;ll=[t.clientX,t.clientY];}}
    else if(b==="jump")jump();
    else if(b==="reload")startReload();
    else if(t.clientX<innerWidth*0.45&&moveId===null){moveId=t.identifier;mo=[t.clientX,t.clientY];stickEl.style.left=t.clientX+"px";stickEl.style.top=t.clientY+"px";stickEl.style.display="block";knobEl.style.transform="";}
    else if(lookId===null){lookId=t.identifier;ll=[t.clientX,t.clientY];}
  }
},{passive:false});
addEventListener("touchmove",e=>{
  e.preventDefault();
  for(const t of e.changedTouches){
    if(t.identifier===moveId){let dx=t.clientX-mo[0],dy=t.clientY-mo[1];const l=Math.hypot(dx,dy),M=50;if(l>M){dx*=M/l;dy*=M/l;}joy.x=dx/M;joy.y=dy/M;knobEl.style.transform=`translate(${dx}px,${dy}px)`;}
    if(t.identifier===lookId){look(t.clientX-ll[0],t.clientY-ll[1]);ll=[t.clientX,t.clientY];}
  }
},{passive:false});
function tend(e){for(const t of e.changedTouches){
  if(t.identifier===moveId){moveId=null;joy.x=0;joy.y=0;stickEl.style.display="none";}
  if(t.identifier===lookId)lookId=null;
  if(t.identifier===fireId){firing=false;fireId=null;}
  if(t.identifier===plantId){plantHeld=false;plantId=null;}
}}
addEventListener("touchend",tend);addEventListener("touchcancel",tend);
if(!("ontouchstart" in window))for(const id of["fire","jump","reload"])$(id).style.display="none";
$("start").addEventListener("click",e=>{const m=e.target.dataset&&e.target.dataset.m;if(m)start(m);});
$("buy").addEventListener("mousedown",e=>{const k=e.target.dataset&&e.target.dataset.buy;if(k)buy(k);e.stopPropagation();});
cv.addEventListener("mousedown",e=>{if(!started)return;if(document.pointerLockElement!==cv){if(cv.requestPointerLock)cv.requestPointerLock();return;}if(e.button===0)firing=true;if(e.button===2)toggleScope();});
addEventListener("contextmenu",e=>e.preventDefault());
wbarEl.addEventListener("mousedown",e=>{const k=e.target.dataset&&e.target.dataset.w;if(k){select(k);e.stopPropagation();}});
addEventListener("mouseup",e=>{if(e.button===0)firing=false;});
addEventListener("mousemove",e=>{if(document.pointerLockElement===cv)look(e.movementX*0.45,e.movementY*0.45);});
addEventListener("keydown",e=>{keys[e.code]=true;if(e.code==="Space")jump();if(e.code==="KeyR")startReload();const i="12345678".indexOf(e.key);if(i>=0)select(ORDER[i]);if(e.code==="KeyQ")select(P.prev);if(e.code==="KeyE")plantHeld=true;if(e.code==="KeyB")openBuy();});
addEventListener("keyup",e=>{keys[e.code]=false;if(e.code==="KeyE")plantHeld=false;});
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,Math.max(0,(now-last)/1000));last=now;
  if(started){
    updPlayer(dt);const alive=updBots(dt);updParts(dt);updNades(dt);for(const t of tracers)t.l-=dt;tracers=tracers.filter(t=>t.l>0);
    if(roundEnd>0){roundEnd-=dt;if(roundEnd<=0){if(over)finish();else resetRound();}}
    else{rt+=dt;modeTick(dt,alive);}
    hud(alive);
  }
  render();requestAnimationFrame(frame);
}
resetRound();requestAnimationFrame(frame);
