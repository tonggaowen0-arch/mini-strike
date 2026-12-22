const SC={uni:[.22,.42,1.05],pants:[.16,.21,.45],vest:[.15,.17,.23],pouch:[.3,.32,.22],helm:[1.15,.17,.12],rim:[.85,.12,.09],band:[1.25,.16,.1],
  skin:[.98,.76,.6],glove:[.1,.1,.1],boot:[.13,.1,.08],gog:[.06,.06,.08],gun:[.16,.16,.18],wood:[.5,.3,.15]};
function drawSoldier(b){
  const C=SC,dead=!b.alive;TM=b.flash>0?2.3:dead?.55:1;
  let root=mul(T(b.x,0,b.z),RY(b.face));if(dead)root=mul(root,RX(-b.fall*1.5));
  const mv=dead?0:(b.mv||0);
  for(const sd of[-1,1]){const ph=b.walk+(sd<0?Math.PI:0),sw=Math.sin(ph)*.55*mv,kn=.06+Math.max(0,-Math.cos(ph))*.8*mv;
    const hip=mul(root,mul(T(sd*.11,.93,0),RX(-sw)));
    part(BC,hip,[0,-.23,0],[.17,.46,.2],C.pants);
    const kj=mul(hip,mul(T(0,-.46,0),RX(kn)));
    part(BC,kj,[0,-.2,0],[.15,.4,.17],C.pants);
    part(BC,kj,[0,-.03,.08],[.13,.11,.05],C.vest);
    part(BC,kj,[0,-.43,.04],[.16,.1,.28],C.boot);}
  const sp=mul(root,mul(T(0,.93,0),RX(.05)));
  part(BC,sp,[0,.04,0],[.36,.18,.22],C.pants);
  part(BC,sp,[0,.2,0],[.33,.2,.2],C.uni);
  part(BC,sp,[0,.42,0],[.46,.3,.26],C.uni);
  part(BC,sp,[0,.37,0],[.4,.36,.3],C.vest);
  part(BC,sp,[0,.11,0],[.37,.05,.24],C.glove);
  for(const x of[-.12,0,.12])part(BC,sp,[x,.27,.16],[.1,.12,.06],C.pouch);
  part(BC,sp,[0,.38,-.2],[.3,.32,.12],C.pouch);
  part(CY,sp,[0,.6,0],[.12,.08,.12],C.skin);
  const hd=mul(sp,T(0,.63,0));
  part(BC,hd,[0,.13,0],[.23,.26,.25],C.skin);
  part(BC,hd,[0,.1,.13],[.045,.06,.05],C.skin);
  part(BC,hd,[0,.15,.12],[.21,.065,.04],C.gog);
  part(SP,hd,[0,.25,-.01],[.31,.24,.33],C.helm);
  part(CY,hd,[0,.18,-.01],[.33,.035,.35],C.rim);
  const g=mul(sp,T(-.06,.4,.26));
  const gm=GM[b.w]||GM.rifle;drawGun(b.w,g);
  for(const[S,H,o]of[[[-.25,.5,0],[-.06,.34,.26],-1],[[.25,.5,0],[-.06+gm.f[0],.4+gm.f[1],.26+gm.f[2]],1]]){
    const E=[(S[0]+H[0])/2+o*.12,(S[1]+H[1])/2-.14,(S[2]+H[2])/2-.04];
    beam(sp,S,E,.13,C.uni);beam(sp,S,lerp(S,E,.4),.14,C.band);beam(sp,E,H,.11,C.uni);
    part(BC,mul(sp,T(H[0],H[1],H[2])),[0,0,0],[.09,.09,.11],C.glove);}
  TM=1;
  if(!dead&&b.mf>0){gl.uniform1f(U.uLit,0);part(BC,g,gm.m,[.2,.2,.2],[3,2.4,.8]);}
}
const H2=Math.PI/2,MET=[.24,.24,.26],DK=[.11,.11,.12],WD=[.52,.31,.15],GR=[.32,.4,.25],SV=[.8,.82,.86],OL=[.38,.42,.25];
const GM={
 rifle:{g:[0,-.06,0],f:[0,-.04,.38],m:[0,.02,.8],p:[[BC,[0,0,.12],[.06,.09,.44],MET],[BC,[0,.05,.12],[.05,.02,.4],DK],[BC,[0,-.02,-.22],[.05,.1,.26],WD,-.12],[BC,[0,0,.42],[.065,.075,.2],WD],[CY,[0,.02,.65],[.03,.28,.03],DK,H2],[BC,[0,-.13,.2],[.045,.17,.08],DK,.3],[BC,[0,-.08,-.01],[.04,.1,.05],WD,-.3],[BC,[0,.065,.72],[.012,.045,.012],DK]]},
 smg:{g:[0,-.06,0],f:[0,-.1,.2],m:[0,.01,.4],p:[[BC,[0,0,.06],[.055,.1,.34],DK],[CY,[0,.01,.3],[.032,.14,.032],MET,H2],[BC,[0,-.15,.12],[.035,.2,.05],DK],[BC,[0,-.08,-.03],[.04,.1,.05],DK,-.25],[BC,[0,0,-.2],[.02,.06,.18],MET],[BC,[0,-.07,.2],[.035,.09,.035],DK]]},
 shotgun:{g:[0,-.06,0],f:[0,-.05,.36],m:[0,.03,.78],p:[[BC,[0,0,.06],[.06,.1,.3],DK],[CY,[0,.03,.45],[.036,.6,.036],DK,H2],[CY,[0,-.02,.42],[.03,.5,.03],MET,H2],[BC,[0,-.02,.36],[.065,.065,.18],WD],[BC,[0,-.03,-.24],[.055,.11,.3],WD,-.15],[BC,[0,-.08,-.02],[.04,.1,.05],WD,-.3]]},
 sniper:{g:[0,-.06,0],f:[0,-.05,.38],m:[0,.02,1],p:[[BC,[0,0,.1],[.07,.1,.5],GR],[BC,[0,-.02,-.3],[.065,.14,.32],GR,-.08],[CY,[0,.02,.72],[.032,.56,.032],DK,H2],[CY,[0,.12,.12],[.055,.36,.055],DK,H2],[BC,[0,.075,.05],[.02,.04,.02],DK],[BC,[0,.075,.2],[.02,.04,.02],DK],[BC,[0,-.09,.12],[.04,.08,.07],DK],[BC,[-.05,.03,0],[.04,.015,.015],SV]]},
 pistol:{g:[0,-.05,0],f:[0,-.07,.01],m:[0,.03,.21],p:[[BC,[0,.03,.08],[.04,.05,.22],DK],[BC,[0,0,.06],[.038,.03,.18],MET],[BC,[0,-.07,-.01],[.036,.12,.055],DK,-.2]]},
 deagle:{g:[0,-.05,0],f:[0,-.07,.01],m:[0,.04,.27],p:[[BC,[0,.035,.1],[.048,.065,.28],SV],[BC,[0,0,.08],[.044,.035,.22],MET],[BC,[0,-.08,-.01],[.042,.13,.06],DK,-.2]]},
 knife:{g:[0,0,0],p:[[BC,[0,0,0],[.03,.035,.12],DK],[BC,[0,0,.065],[.025,.06,.012],MET],[BC,[0,.005,.16],[.008,.04,.18],SV]]},
 nade:{g:[0,0,0],p:[[SP,[0,0,0],[.07,.09,.07],OL],[BC,[0,.05,0],[.03,.025,.03],MET],[BC,[.03,.03,0],[.01,.06,.02],MET]]}};
function drawGun(k,base){for(const q of(GM[k]||GM.rifle).p)part(q[0],base,q[1],q[2],q[3],q[4]);}
function xf(m,p){return[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];}
const SLV=[.48,.4,.26],GLV=[.12,.11,.1];
function arm(S,H,o){const E=[(S[0]+H[0])/2+o*.06,(S[1]+H[1])/2-.08,(S[2]+H[2])/2+.02];beam(I4,S,E,.09,SLV);beam(I4,E,H,.075,SLV);part(BC,T(H[0],H[1],H[2]),[0,0,0],[.07,.07,.09],GLV);}
function select(k){if(!k||k===P.w||!P.alive||!owned.has(k))return;if(k==="nade"&&P.nades<=0)return;P.prev=P.w;P.w=k;P.reload=0;P.draw=.35;P.scoped=false;P.held=true;tone(700,.04,.05,"square");
  for(const c of wbarEl.children)c.className=c.dataset.w===k?"on":"";}
function toggleScope(){if(W[P.w].scope&&P.reload<=0&&P.alive){P.scoped=!P.scoped;tone(900,.03,.05,"square");}}
function trace(o,d){let best=d[1]<0?-o[1]/d[1]:Infinity;for(const b of boxes){const t=rayBox(o,d,b);if(t<best)best=t;}
  let hb=null,head=false;for(const b of bots){if(!b.alive)continue;
    const th=rayBox(o,d,[b.x-.2,1.5,b.z-.2,b.x+.2,1.98,b.z+.2]),tb=rayBox(o,d,[b.x-.32,0,b.z-.32,b.x+.32,1.5,b.z+.32]);
    const t=Math.min(th,tb);if(t<best){best=t;hb=b;head=th<=tb;}}
  return{t:best,b:hb,head};}
function damageBot(hb,dmg,head,wn){
  if(!hb.alive)return;hits++;if(head)heads++;hb.hp-=dmg;hb.flash=0.1;hb.alert=true;hb.seen=Math.max(hb.seen,0.5);
  if(hb.hp<=0){hb.alive=false;hb.face=hb.look=Math.atan2(P.x-hb.x,P.z-hb.z);kills++;if(MODE==="bomb")money+=300;
    hitMark("kill");killPop(head);feed(hb.name,head,wn);
    tone(150,.14,.4,"triangle",55);tone(1760,.22,.22,"sine",0,.04);if(head)tone(2640,.25,.16,"sine",0,.1);
    if(head)burst(hb.x,1.75,hb.z,10,[1.1,.9,.2],3,.05);
  }else{hitMark(head?"head":"");tone(head?2200:1300,head?.16:.05,head?.22:.14,head?"sine":"square");}}
function muzzleW(){const cp=Math.cos(P.pitch),fx=-Math.sin(P.yaw)*cp,fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*cp;
  return[P.x+fx*.7+Math.cos(P.yaw)*.13,1.48+P.y+fy*.7,P.z+fz*.7-Math.sin(P.yaw)*.13];}
function shoot(){
  const w=W[P.w];
  if(w.melee){knife();return;}
  if(P.w==="nade"){throwNade();return;}
  const a=AM[P.w];if(a.mag<=0){startReload();return;}
  a.mag--;P.cd=w.rate;shots++;
  const o=[P.x,1.6+P.y,P.z],sp=(w.scope&&!P.scoped?w.sp1:w.sp0)+spray*w.spr+(moving>0.2?w.mv+.01:0)+(P.y>0.05?0.05:0);
  const acc=new Map(),n=w.pel||1;
  for(let i=0;i<n;i++){const c=(w.cone||0)+sp,yw=P.yaw+(Math.random()-.5)*c*2,pt=P.pitch+(Math.random()-.5)*c*2;
    const d=[-Math.sin(yw)*Math.cos(pt),Math.sin(pt),-Math.cos(yw)*Math.cos(pt)],r=trace(o,d);
    if(r.t<200){const hx=o[0]+d[0]*r.t,hy=o[1]+d[1]*r.t,hz=o[2]+d[2]*r.t;
      if(r.b)burst(hx,hy,hz,r.head?14:8,r.head?[1.1,.12,.08]:[.8,.06,.05],r.head?4:3,.07);
      else burst(hx-d[0]*.05,hy-d[1]*.05,hz-d[2]*.05,n>1?2:5,[.85,.76,.56],2,.06);
      if(i<2)tracers.push({a:muzzleW(),b:[hx,hy,hz],l:.05});}
    if(r.b){let dmg=w.dmg*(r.head?w.hs:1);if(w.fall)dmg*=Math.max(.15,1-r.t/w.fall);const e=acc.get(r.b)||{d:0,h:false};e.d+=dmg;e.h=e.h||r.head;acc.set(r.b,e);}}
  for(const[b,e]of acc)damageBot(b,e.d,e.h,w.n);
  spray=Math.min(1,spray+(w.auto?0.12:0.35));P.pitch=Math.min(1.4,P.pitch+w.kick*(.7+Math.random()*.5));P.yaw+=(Math.random()-.5)*w.kick*.5;kick=1;flashT=.05;
  sound(1,w.snd);
  if(a.mag<=0&&a.res>0)startReload();
}
function knife(){P.cd=.5;P.swing=1;tone(500,.08,.08,"triangle",200);
  let best=null,bd=2.2;for(const b of bots){if(!b.alive)continue;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz);if(d>bd)continue;
    let df=Math.atan2(-dx,-dz)-P.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));if(Math.abs(df)<.6){best=b;bd=d;}}
  if(best){const back=Math.cos(best.face-Math.atan2(best.x-P.x,best.z-P.z))>0.3;burst(best.x,1.2,best.z,10,[.8,.06,.05],3,.07);damageBot(best,back?120:55,false,back?"背刺":"刀");}}
function throwNade(){if(P.nades<=0)return;P.nades--;P.cd=.9;P.swing=1;const cp=Math.cos(P.pitch);
  nades.push({x:P.x,y:1.5+P.y,z:P.z,vx:-Math.sin(P.yaw)*cp*13,vy:Math.sin(P.pitch)*13+3,vz:-Math.cos(P.yaw)*cp*13,t:1.6});tone(300,.1,.08,"triangle",600);
  if(P.nades<=0)setTimeout(()=>{if(P.w==="nade"){refreshBar();select(P.prev==="nade"||!owned.has(P.prev)?bestW():P.prev);}},450);}
function cellH(x,z){const c=cell(Math.floor(x/S),Math.floor(z/S));return c==="#"?99:c==="h"?2.2:(c==="c"||c==="=")?1.1:0;}
function updNades(dt){for(const n of nades){n.t-=dt;n.vy-=14*dt;
    const nx=n.x+n.vx*dt;if(cellH(nx,n.z)>n.y)n.vx*=-.45;else n.x=nx;
    const nz=n.z+n.vz*dt;if(cellH(n.x,nz)>n.y)n.vz*=-.45;else n.z=nz;
    n.y+=n.vy*dt;const fl=Math.min(cellH(n.x,n.z),3);if(n.y<fl+.08){n.y=fl+.08;n.vy=Math.abs(n.vy)>1.5?-n.vy*.35:0;n.vx*=.7;n.vz*=.7;}
    if(n.t<=0)boom(n);}
  nades=nades.filter(n=>n.t>0);}
function boom(n){burst(n.x,n.y,n.z,30,[1.5,.85,.2],8,.14);burst(n.x,n.y,n.z,20,[.4,.37,.33],5,.2);sound(2.2,350);tone(60,.5,.5,"sine",30);shake=1;
  for(const b of bots){if(!b.alive)continue;const d=Math.hypot(b.x-n.x,b.z-n.z);if(d<6.5&&los(n.x,n.z,b.x,b.z))damageBot(b,110*(1-d/6.5),false,"手雷");}
  const d=Math.hypot(P.x-n.x,P.z-n.z);if(d<6.5&&los(n.x,n.z,P.x,P.z))hurt(60*(1-d/6.5),{x:n.x,z:n.z,name:"你自己的手雷"});}
function render(){
  const w=cv.width,h=cv.height,now=performance.now()/1000;gl.viewport(0,0,w,h);
  gl.clearColor(.62,.78,.92,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  const sk=shake*.12,e=[P.x+(Math.random()-.5)*sk,1.6+P.y+(Math.random()-.5)*sk,P.z+(Math.random()-.5)*sk],cp=Math.cos(P.pitch);
  gl.uniform1f(U.uLit,0);gl.uniformMatrix4fv(U.uP,false,persp(P.fov,w/h,0.05,200));
  gl.uniformMatrix4fv(U.uV,false,lookAt(e,[e[0]-Math.sin(P.yaw)*cp,e[1]+Math.sin(P.pitch),e[2]-Math.cos(P.yaw)*cp]));
  gl.uniform3f(U.uFog,.62,.78,.92);gl.uniform1f(U.uFogD,80);
  gl.uniformMatrix4fv(U.uM,false,I4);gl.uniform3f(U.uTint,1,1,1);draw(world);
  gl.uniform1f(U.uFogD,220);
  for(const b of bots){
    const dead=!b.alive;
    gl.uniform1f(U.uLit,1);drawSoldier(b);gl.uniform1f(U.uLit,0);
    if(!dead&&b.vis){gl.uniform3f(U.uTint,1.6,.15,.12);gl.uniformMatrix4fv(U.uM,false,mdl(b.x,2.32+Math.sin(now*6)*.06,b.z,now*3,.785,0,0,0,.2,.2,.2));draw(cube);}
  }
  if(bomb&&!bomb.done){gl.uniform1f(U.uLit,1);part(BC,I4,[bomb.x,0,bomb.z],[.38,.16,.26],[.25,.22,.18]);part(BC,I4,[bomb.x+.08,.16,bomb.z],[.12,.03,.08],[.1,.1,.1]);gl.uniform1f(U.uLit,0);if(bomb.bp>bomb.t/40-.08)part(BC,I4,[bomb.x-.1,.16,bomb.z],[.05,.05,.05],[3,.3,.2]);}
  for(const p of parts){gl.uniform3f(U.uTint,p.c[0],p.c[1],p.c[2]);gl.uniformMatrix4fv(U.uM,false,tm(p.x,p.y,p.z,p.s,p.s,p.s));draw(cube);}
  for(const t of tracers)beam(I4,t.a,t.b,.014,[3,2.6,1.4]);
  gl.uniform1f(U.uLit,1);for(const n of nades)part(SP,I4,[n.x,n.y,n.z],[.12,.15,.12],OL);gl.uniform1f(U.uLit,0);
  if(!P.alive||P.scoped)return;
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(U.uV,false,I4);gl.uniform1f(U.uFogD,1e4);gl.uniformMatrix4fv(U.uP,false,persp(1.1,w/h,0.01,10));
  const w0=W[P.w],v=w0.vm,by=moving*Math.sin(now*11)*0.012,rl=P.reload>0?Math.sin(Math.min(1,P.reload/w0.rl)*Math.PI):0;
  let base=mul(T(v[0],v[1]+by-rl*.08-P.draw*.4,v[2]+kick*.05),mul(RY(Math.PI-.04),RX(-rl*.5-P.draw*1.5)));
  if(P.w==="knife"||P.w==="nade")base=mul(base,mul(RY(P.swing*1.2),RX(-P.swing*.9)));
  const G=GM[P.w];gl.uniform1f(U.uLit,1);
  if(!(P.w==="nade"&&P.nades<=0))drawGun(P.w,base);
  arm([.3,-.55,.15],xf(base,G.g),1);if(G.f)arm([-.24,-.58,.05],xf(base,G.f),-1);
  gl.uniform1f(U.uLit,0);if(flashT>0&&G.m)part(BC,base,G.m,[.12,.12,.12],[3,2.4,.8]);
}
const mini=$("mini").getContext("2d"),base=document.createElement("canvas");base.width=96;base.height=78;
(function(){const c=base.getContext("2d");for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const g=G[j][i],f=FL[j][i];
  c.fillStyle=g==="#"?"#2b2620":isSolid(g)?"#7a5a35":f==="a"?"#c98f5c":f==="b"?"#9a978c":f==="t"?"#6b5f4f":"#bfa77a";c.fillRect(i*3,j*3,3,3);}
  c.font="bold 11px sans-serif";c.fillStyle="#e2382a";c.fillText("A",80,15);c.fillText("B",11,17);})();
function drawMini(){
  mini.drawImage(base,0,0);mini.fillStyle="#ff3b30";
  for(const b of bots)if(b.alive&&b.vis){mini.beginPath();mini.arc(b.x/S*3,b.z/S*3,2.2,0,6.3);mini.fill();}
  if(bomb&&!bomb.done){mini.fillStyle="#ffd60a";mini.fillRect(bomb.x/S*3-2,bomb.z/S*3-2,4,4);}
  const x=P.x/S*3,y=P.z/S*3,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
  mini.fillStyle="#fff";mini.beginPath();mini.moveTo(x+fx*5,y+fz*5);mini.lineTo(x-fx*3+fz*3,y-fz*3-fx*3);mini.lineTo(x-fx*3-fz*3,y-fz*3+fx*3);mini.fill();
}
