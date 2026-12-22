const P={x:0,z:0,y:0,vy:0,yaw:0,pitch:0,hp:100,reload:0,cd:0,alive:true,w:"rifle",prev:"pistol",draw:0,held:false,swing:0,scoped:false,fov:1.2,nades:2};
const W={
 rifle:{n:"步枪",dmg:36,hs:4,rate:.1,mag:30,res:90,rl:2.4,sp0:.004,spr:.03,mv:.025,kick:.013,auto:1,spd:5.2,snd:2300,vm:[.16,-.17,-.3]},
 smg:{n:"冲锋枪",dmg:26,hs:3,rate:.075,mag:30,res:120,rl:2.1,sp0:.011,spr:.026,mv:.006,kick:.009,auto:1,spd:5.7,snd:3000,vm:[.15,-.16,-.3]},
 shotgun:{n:"霰弹枪",dmg:22,hs:1.6,pel:8,cone:.065,fall:14,rate:.85,mag:7,res:28,rl:2.6,sp0:0,spr:0,mv:0,kick:.06,auto:0,spd:5.5,snd:1100,vm:[.16,-.17,-.3]},
 sniper:{n:"狙击枪",dmg:115,hs:2.5,rate:1.45,mag:5,res:30,rl:3.2,sp0:.0006,sp1:.09,spr:0,mv:.12,kick:.07,auto:0,spd:4.7,snd:800,scope:1,vm:[.16,-.17,-.28]},
 deagle:{n:"沙鹰",dmg:55,hs:3,rate:.32,mag:7,res:35,rl:2.1,sp0:.006,spr:.09,mv:.03,kick:.06,auto:0,spd:5.7,snd:1600,vm:[.13,-.14,-.36]},
 pistol:{n:"手枪",dmg:34,hs:3.5,rate:.15,mag:12,res:36,rl:1.6,sp0:.006,spr:.045,mv:.012,kick:.022,auto:0,spd:5.9,snd:3400,vm:[.13,-.14,-.38]},
 knife:{n:"刀",melee:1,rate:.5,auto:1,spd:6.2,vm:[.17,-.2,-.34]},
 nade:{n:"手雷",rate:.9,spd:5.8,vm:[.17,-.2,-.34]}};
const ORDER=["rifle","smg","shotgun","sniper","deagle","pistol","knife","nade"];
const BW={rifle:{cd:.45,d:12,re:0},smg:{cd:.32,d:8,re:0},shotgun:{cd:1,d:0,re:0},sniper:{cd:2.2,d:75,re:.5},pistol:{cd:.55,d:10,re:0},deagle:{cd:.8,d:20,re:.1}};
const BWK=["rifle","rifle","smg","shotgun","sniper","deagle","pistol"];
const AM={};let tracers=[],nades=[],shake=0,flashT=0;
let bots=[],parts=[],round=1,wins=0,losses=0,kills=0,roundEnd=0,rt=0,firing=false,spray=0,kick=0,started=false,moving=0,streak=0,lastKill=-9;
const keys={},joy={x:0,y:0};
let MODE="bomb",money=800,owned=new Set(ORDER),gameT=0,shots=0,hits=0,heads=0,deaths=0,bomb=null,planting=0,plantHeld=false,plantId=null,buyT=0,over=false,lossStreak=0,respT=0;
const PRICE={rifle:2700,smg:1250,shotgun:1100,sniper:4750,deagle:700,nade:300};
function siteAt(x,z){const r=FL[Math.floor(z/S)];const f=r&&r[Math.floor(x/S)];return f==="a"||f==="b"?f.toUpperCase():null;}
function freeSpot(near){for(let k=0;k<120;k++){const i=1+Math.floor(Math.random()*(MW-2)),j=1+Math.floor(Math.random()*(MH-2));if(isSolid(cell(i,j)))continue;const x=i*S+S/2,z=j*S+S/2,d=Math.hypot(x-P.x,z-P.z);
  if(near?(d>6&&d<28&&(k>90||los(P.x,P.z,x,z))):(d>14&&(k>90||!los(P.x,P.z,x,z))))return[x,z];}return botSpawns[Math.floor(Math.random()*botSpawns.length)];}
function bestW(){for(const k of ORDER)if(owned.has(k)&&k!=="nade")return k;return "knife";}
const NAMES=["阿杰","小虎","老王","大熊","阿飞","铁头"];
const topEl=$("top"),hpEl=$("hp"),ammoEl=$("ammo"),msgEl=$("msg"),dmgEl=$("dmg"),flashEl=$("flash"),stickEl=$("stick"),knobEl=$("knob"),hmEl=$("hm"),kpEl=$("kp"),feedEl=$("feed"),dirEl=$("dir");
const wbarEl=$("wbar"),scopeBtn=$("scope"),scopeOv=$("scopeov"),crossEl=$("cross"),isTouch="ontouchstart" in window;
function refreshBar(){wbarEl.innerHTML=ORDER.filter(k=>owned.has(k)&&(k!=="nade"||P.nades>0)).map(k=>`<b data-w="${k}"${k===P.w?' class="on"':""}>${W[k].n}</b>`).join("");}
let msgT;function msg(t,ms){msgEl.textContent=t;clearTimeout(msgT);msgT=setTimeout(()=>msgEl.textContent="",ms);}
let hmT;function hitMark(cls){hmEl.className="on "+cls;clearTimeout(hmT);hmT=setTimeout(()=>hmEl.className=cls,cls==="kill"?240:80);}
function killPop(head){
  const now=performance.now()/1000;streak=now-lastKill<4?streak+1:1;lastKill=now;
  const L=["击杀","击杀","双杀","三杀","四杀","五杀！"][Math.min(5,streak)];
  kpEl.innerHTML=L+(head?"<small>爆头</small>":"");kpEl.classList.remove("go");void kpEl.offsetWidth;kpEl.classList.add("go");
}
function feed(name,head,wn){
  const d=document.createElement("div");d.innerHTML=`<b>你</b> ▸[${wn||""}] <span>${name}</span>${head?" <em>爆头</em>":""}`;
  feedEl.prepend(d);while(feedEl.children.length>4)feedEl.lastChild.remove();
  setTimeout(()=>d.style.opacity=0,3500);setTimeout(()=>d.remove(),4100);
}
let dirT;function hitDir(b){
  const dx=b.x-P.x,dz=b.z-P.z,fw=-dx*Math.sin(P.yaw)-dz*Math.cos(P.yaw),rt2=dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw);
  dirEl.style.transform=`rotate(${Math.atan2(rt2,fw)}rad)`;dirEl.className="on";clearTimeout(dirT);dirT=setTimeout(()=>dirEl.className="",250);
}
function resetRound(){
  P.x=playerSpawn[0];P.z=playerSpawn[1];P.y=0;P.vy=0;P.hp=100;P.reload=0;for(const k in W)if(W[k].mag)AM[k]={mag:W[k].mag,res:W[k].res};if(MODE!=="bomb")P.nades=2;P.scoped=false;P.draw=.3;nades=[];tracers=[];if(!owned.has(P.w)||P.w==="nade")P.w=bestW();P.alive=true;P.pitch=0;P.yaw=0;
  bots=botSpawns.map((s,n)=>({x:s[0],z:s[1],hx:s[0],hz:s[1],hold:s[0]<20||s[0]>43,name:NAMES[n%NAMES.length],w:BWK[Math.floor(Math.random()*BWK.length)],hp:100,alive:true,fall:0,
    a:Math.random()*6.283,face:Math.PI,look:Math.PI,walk:0,t:0,cd:1,seen:0,flash:0,mf:0,vis:false,alert:false,idle:true,str:Math.random()<.5?1:-1}));
  parts=[];streak=0;rt=0;roundEnd=0;bomb=null;planting=0;respT=0;
  if(MODE==="train")for(const b of bots){b.train=1;const p=freeSpot(1);b.x=p[0];b.z=p[1];}
  buyT=MODE==="bomb"?12:0;refreshBar();buildFlow();
  msg(MODE==="bomb"?"回合 "+round+" · 按「购买」买枪":MODE==="dm"?"死斗开始":"训练开始",1500);
}
const R=0.3;
function blocked(x,z){return solidAt(x-R,z-R)||solidAt(x+R,z-R)||solidAt(x-R,z+R)||solidAt(x+R,z+R);}
function move(o,dx,dz){let ok=true;if(!blocked(o.x+dx,o.z))o.x+=dx;else ok=false;if(!blocked(o.x,o.z+dz))o.z+=dz;else ok=false;return ok;}
function los(x0,z0,x1,z1){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/0.3);for(let k=1;k<n;k++){const t=k/n;if(wallAt(x0+(x1-x0)*t,z0+(z1-z0)*t))return false;}return true;}
function rayBox(o,d,b){let t0=0,t1=1e9;for(let k=0;k<3;k++){const inv=1/(d[k]||1e-9);let ta=(b[k]-o[k])*inv,tb=(b[k+3]-o[k])*inv;if(ta>tb){const s=ta;ta=tb;tb=s;}t0=Math.max(t0,ta);t1=Math.min(t1,tb);if(t0>t1)return Infinity;}return t0;}
let flow=new Int16Array(MW*MH),flowT=0;
function buildFlow(){
  flow.fill(-1);const pi=Math.floor((bomb?bomb.x:P.x)/S),pj=Math.floor((bomb?bomb.z:P.z)/S),q=[pi+pj*MW];flow[q[0]]=0;
  for(let h=0;h<q.length;h++){const k=q[h],i=k%MW,j=(k/MW)|0;
    for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj;if(isSolid(cell(ni,nj)))continue;const nk=ni+nj*MW;if(flow[nk]<0){flow[nk]=flow[k]+1;q.push(nk);}}}
}
function flowDir(b){
  const i=Math.floor(b.x/S),j=Math.floor(b.z/S),k=i+j*MW;let best=flow[k],bi=i,bj=j;
  if(best<0)return b.a;if(best===0)return bomb?Math.atan2(bomb.x-b.x,bomb.z-b.z):Math.atan2(P.x-b.x,P.z-b.z);
  for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=MW||nj>=MH)continue;const f=flow[ni+nj*MW];if(f>=0&&f<best){best=f;bi=ni;bj=nj;}}
  return Math.atan2(bi*S+S/2-b.x,bj*S+S/2-b.z);
}
let ac=null,shotBuf=null;
function initAudio(){try{ac=new(window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*0.18);shotBuf=ac.createBuffer(1,n,ac.sampleRate);const d=shotBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);}catch(e){ac=null;}}
function sound(v,fq){if(!ac)return;const s=ac.createBufferSource();s.buffer=shotBuf;const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=fq?(v<1?fq*.4:fq):(v<1?900:2600);const g=ac.createGain();g.gain.value=0.5*v;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();}
function tone(f,d,v,type,f2,delay){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(delay||0);o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+0.02);}
function burst(x,y,z,n,col,spd,sz){for(let k=0;k<n;k++)parts.push({x,y,z,vx:(Math.random()-.5)*spd,vy:Math.random()*spd*.7+.6,vz:(Math.random()-.5)*spd,l:.45+Math.random()*.45,c:col,s:sz*(.6+Math.random()*.8)});if(parts.length>180)parts.splice(0,parts.length-180);}
function updParts(dt){for(const p of parts){p.l-=dt;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<0){p.y=0;p.vy=0;p.vx*=.4;p.vz*=.4;}}parts=parts.filter(p=>p.l>0);}
function startReload(){const w=W[P.w],a=AM[P.w];if(!a||P.reload>0||a.mag===w.mag||a.res<=0||!P.alive)return;P.reload=w.rl;P.scoped=false;}
function jump(){if(P.y===0&&P.alive)P.vy=6;}
function hurt(n,b){if(!P.alive)return;P.hp=Math.max(0,Math.round(P.hp-n));dmgEl.style.opacity=1;setTimeout(()=>dmgEl.style.opacity=0,120);hitDir(b);
  if(P.hp<=0){P.alive=false;firing=false;pdie(b);}}
function updPlayer(dt){
  let mx=joy.x,my=joy.y;
  if(keys.KeyW)my-=1;if(keys.KeyS)my+=1;if(keys.KeyA)mx-=1;if(keys.KeyD)mx+=1;
  const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m;}moving=Math.min(1,m);
  if(P.alive){const s=W[P.w].spd*(P.scoped?.5:1)*dt,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
    move(P,(fx*-my+rx*mx)*s,(fz*-my+rz*mx)*s);}
  P.vy-=18*dt;P.y+=P.vy*dt;if(P.y<0){P.y=0;P.vy=0;}
  P.cd-=dt;spray=Math.max(0,spray-dt*(firing?0.6:2.5));kick=Math.max(0,kick-dt*10);
  P.draw=Math.max(0,P.draw-dt);P.swing=Math.max(0,P.swing-dt*4);shake=Math.max(0,shake-dt*2);flashT-=dt;
  P.fov+=((P.scoped?.3:1.2)-P.fov)*Math.min(1,dt*15);
  if(P.reload>0){P.reload-=dt;if(P.reload<=0){const a=AM[P.w],w=W[P.w];if(a){const n=Math.min(w.mag-a.mag,a.res);a.mag+=n;a.res-=n;}}}
  if(firing&&P.alive&&P.reload<=0&&P.cd<=0&&P.draw<=0&&(W[P.w].auto||!P.held)){shoot();P.held=true;}
  if(!firing)P.held=false;
}
function updBots(dt){
  if((flowT-=dt)<=0){buildFlow();flowT=0.4;}
  let alive=0;
  for(const b of bots){
    b.mf-=dt;
    if(!b.alive){b.fall=Math.min(1,b.fall+dt*3.2);b.vis=false;continue;}
    alive++;b.flash-=dt;b.cd-=dt;
    if(b.train){b.face=b.look=Math.atan2(P.x-b.x,P.z-b.z);b.t+=dt;const sv=Math.sin(b.t*1.3+b.str*2)*1.3;move(b,Math.cos(b.face)*sv*dt,-Math.sin(b.face)*sv*dt);b.walk+=dt*3;b.mv=.5;continue;}
    const dx=P.x-b.x,dz=P.z-b.z,dist=Math.hypot(dx,dz);
    const see=P.alive&&dist<40&&los(b.x,b.z,P.x,P.z);b.vis=see;
    let sp=2.4,ang=null;
    if(see){
      b.alert=true;b.def=0;b.seen+=dt;const face=Math.atan2(dx,dz);b.look=face;
      if(dist>8)ang=face;else{ang=face+b.str*Math.PI/2;sp=1.6;}
      b.t-=dt;if(b.t<0){b.str*=-1;b.t=0.8+Math.random();}
      const react=Math.max(0.35,0.85-round*0.05);
      if(b.seen>react&&b.cd<=0){
        const bw=BW[b.w];b.cd=bw.cd*(1+Math.random()*.6)+(b.w==="sniper"&&b.seen<react+bw.re?9:0);if(b.cd>5){b.cd=react+bw.re-b.seen;}else{
        b.mf=0.06;sound(0.35,W[b.w].snd);
        let hc=b.w==="sniper"?.5:b.w==="shotgun"?(dist<10?.75:.12):Math.min(0.7,Math.max(0.12,0.55-dist*0.012)+round*0.02);
        hc*=(moving>0.2?0.75:1);const hit=Math.random()<hc;
        tracers.push({a:[b.x+Math.sin(b.face)*.9,1.37,b.z+Math.cos(b.face)*.9],b:hit?[P.x,1.3+P.y,P.z]:[P.x+(Math.random()-.5)*2,1+Math.random()*1.2,P.z+(Math.random()-.5)*2],l:.07});
        if(hit)hurt(b.w==="shotgun"?Math.max(6,48*(1-dist/12)):bw.d*(.8+Math.random()*.4),b);}
      }
    }else{
      b.seen=Math.max(0,b.seen-dt*2);
      if(b.hold&&!b.alert&&rt<22){
        const hx=b.hx-b.x,hz=b.hz-b.z;b.t-=dt;
        if(b.t<0){b.t=1.5+Math.random()*2;b.idle=Math.random()<.5;b.a=Math.hypot(hx,hz)>3?Math.atan2(hx,hz):Math.random()*6.283;}
        if(!b.idle){ang=b.a;sp=1.2;}
      }else if(bomb&&!bomb.done&&Math.hypot(bomb.x-b.x,bomb.z-b.z)<1.3){ang=null;b.def=(b.def||0)+dt;if(b.def>=5){bomb.done=1;endRound(false,b.name+" 拆掉了炸弹");}}else ang=flowDir(b);
      if(ang!==null)b.look=ang;
    }
    if(ang!==null){if(!move(b,Math.sin(ang)*sp*dt,Math.cos(ang)*sp*dt)&&!see){b.a=Math.random()*6.283;b.t=0.6;}b.walk+=dt*sp*3;}
    b.mv=(b.mv||0)+((ang!==null?Math.min(1,sp/2.4):0)-(b.mv||0))*Math.min(1,dt*8);
    let d=b.look-b.face;d=Math.atan2(Math.sin(d),Math.cos(d));b.face+=d*Math.min(1,dt*10);
  }
  return alive;
}
