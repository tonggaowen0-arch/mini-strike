"use strict";
const $=id=>document.getElementById(id);
const cv=$("c");
const gl=cv.getContext("webgl",{antialias:true});
if(!gl){document.body.innerHTML='<p style="color:#fff;padding:20px">这个浏览器不支持 WebGL</p>';throw new Error("no webgl");}
const MW=32,MH=26,S=2,WALL_H=3.4,CRATE_H=1.1;
const G=[];for(let j=0;j<MH;j++)G.push(new Array(MW).fill("#"));
function carve(x0,y0,x1,y1,ch){for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)G[j][i]=ch;}
function put(ch,...pts){for(const[i,j]of pts)G[j][i]=ch;}
carve(1,1,9,7,"b");
carve(12,1,19,5,".");
carve(22,1,30,7,"a");
carve(10,3,11,4,".");carve(20,3,21,4,".");
carve(2,8,4,17,"t");
carve(5,13,13,14,"t");
carve(14,6,17,18,".");
carve(18,10,20,11,".");carve(21,8,23,11,".");
carve(27,8,30,21,".");
carve(8,19,24,24,".");
carve(2,18,4,21,".");carve(2,20,7,21,".");
carve(25,20,30,21,".");
const FL=G.map(r=>r.slice());
put("c",[4,3],[5,3],[7,5],[13,2],[18,4],[26,3],[26,4],[29,6],[15,9],[29,14],[10,21],[21,22],[3,15]);
put("h",[6,2],[25,3],[30,10],[17,12],[12,23]);
put("=",[28,2],[29,2],[2,6],[3,6],[14,12],[24,6],[27,11],[28,11]);
put("P",[16,22]);
put("E",[14,2],[17,3],[5,4],[27,5],[19,1]);
function cell(i,j){if(i<0||j<0||j>=MH||i>=MW)return"#";return G[j][i];}
const isSolid=c=>c==="#"||c==="c"||c==="h"||c==="=";
function solidAt(x,z){return isSolid(cell(Math.floor(x/S),Math.floor(z/S)));}
function wallAt(x,z){const c=cell(Math.floor(x/S),Math.floor(z/S));return c==="#"||c==="h";}
function pushBox(P,C,x0,y0,z0,x1,y1,z1,r,g,b){
  const F=[
    [[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],1.0],
    [[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],0.5],
    [[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1],0.8],
    [[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0],0.65],
    [[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],0.9],
    [[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],0.6]];
  for(const f of F){const s=f[4];for(const k of[0,1,2,0,2,3]){P.push(f[k][0],f[k][1],f[k][2]);C.push(r*s,g*s,b*s);}}
}
const wp=[],wc=[],boxes=[];
let playerSpawn=[33,45];const botSpawns=[];
for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){
  const c=G[j][i],f=FL[j][i],x0=i*S,z0=j*S,v=0.92+((i*7+j*13)%5)*0.03;
  if(c==="#"){
    const hgt=(i===0||j===0||i===MW-1||j===MH-1)?4.2:WALL_H+((i*3+j*5)%3===0?0.5:0);
    const cool=i<11;
    pushBox(wp,wc,x0,0,z0,x0+S,hgt,z0+S,(cool?0.76:0.82)*v,(cool?0.72:0.70)*v,(cool?0.62:0.50)*v);
    boxes.push([x0,0,z0,x0+S,hgt,z0+S]);continue;
  }
  const k=(i+j)%2?1:0.93;
  if(f==="a")pushBox(wp,wc,x0,-0.1,z0,x0+S,0,z0+S,0.86*k,0.63*k,0.43*k);
  else if(f==="b")pushBox(wp,wc,x0,-0.1,z0,x0+S,0,z0+S,0.64*k,0.63*k,0.58*k);
  else if(f==="t"){pushBox(wp,wc,x0,-0.1,z0,x0+S,0,z0+S,0.46*k,0.41*k,0.34*k);
    pushBox(wp,wc,x0,WALL_H,z0,x0+S,WALL_H+0.3,z0+S,0.5,0.44,0.36);boxes.push([x0,WALL_H,z0,x0+S,WALL_H+0.3,z0+S]);}
  else pushBox(wp,wc,x0,-0.1,z0,x0+S,0,z0+S,0.76*k,0.66*k,0.48*k);
  const a=0.2;
  if(c==="c"){pushBox(wp,wc,x0+a,0,z0+a,x0+S-a,CRATE_H,z0+S-a,0.55*v,0.38*v,0.2*v);boxes.push([x0+a,0,z0+a,x0+S-a,CRATE_H,z0+S-a]);}
  if(c==="h"){pushBox(wp,wc,x0+a,0,z0+a,x0+S-a,1.1,z0+S-a,0.55*v,0.38*v,0.2*v);pushBox(wp,wc,x0+a+.1,1.1,z0+a+.1,x0+S-a-.1,2.2,z0+S-a-.1,0.48*v,0.33*v,0.18*v);boxes.push([x0+a,0,z0+a,x0+S-a,2.2,z0+S-a]);}
  if(c==="="){pushBox(wp,wc,x0,0,z0,x0+S,1.1,z0+S,0.74*v,0.64*v,0.47*v);boxes.push([x0,0,z0,x0+S,1.1,z0+S]);}
  if(c==="P")playerSpawn=[x0+S/2,z0+S/2];
  if(c==="E")botSpawns.push([x0+S/2,z0+S/2]);
}
const FONT={A:[" ### ","#   #","#   #","#####","#   #","#   #","#   #"],B:["#### ","#   #","#   #","#### ","#   #","#   #","#### "]};
function paint(L,ci,cj){const p=0.36,cx=ci*S+S/2,cz=cj*S+S/2;FONT[L].forEach((row,r)=>{for(let q=0;q<5;q++)if(row[q]==="#"){const x=cx+(q-2)*p,z=cz+(r-3)*p;pushBox(wp,wc,x-p/2,0,z-p/2,x+p/2,0.006,z+p/2,0.78,0.18,0.1);}});}
paint("A",28,4);paint("B",4,5);
const VS=`attribute vec3 aPos;attribute vec3 aCol;attribute vec3 aNor;uniform mat4 uP,uV,uM;uniform vec3 uTint,uNS;uniform float uLit;varying vec3 vCol;varying float vD;
void main(){vec4 vp=uV*uM*vec4(aPos,1.0);vD=length(vp.xyz);vec3 n=normalize(mat3(uM)*(aNor*uNS)+vec3(0.0,1e-6,0.0));
float d=max(dot(n,normalize(vec3(0.45,0.85,0.3))),0.0);float l=mix(1.0,0.4+0.2*(0.5+0.5*n.y)+0.62*d,uLit);vCol=aCol*uTint*l;gl_Position=uP*vp;}`;
const FS=`precision mediump float;varying vec3 vCol;varying float vD;uniform vec3 uFog;uniform float uFogD;
void main(){float f=clamp(vD/uFogD,0.0,1.0);f=f*f;gl_FragColor=vec4(mix(min(vCol,vec3(1.0)),uFog,f),1.0);}`;
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;}
const prog=gl.createProgram();
gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));
gl.linkProgram(prog);gl.useProgram(prog);
const aPos=gl.getAttribLocation(prog,"aPos"),aCol=gl.getAttribLocation(prog,"aCol");
const U={};for(const n of["uP","uV","uM","uTint","uFog","uFogD","uNS","uLit"])U[n]=gl.getUniformLocation(prog,n);
const aNor=gl.getAttribLocation(prog,"aNor");
gl.enableVertexAttribArray(aPos);gl.enableVertexAttribArray(aCol);gl.enableVertexAttribArray(aNor);
function buf(a){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return b;}
const world={p:buf(wp),c:buf(wc),n:wp.length/3};
const cp0=[],cc0=[];pushBox(cp0,cc0,-0.5,0,-0.5,0.5,1,0.5,1,1,1);
const cube={p:buf(cp0),c:buf(cc0),n:cp0.length/3};
const ZN=buf(new Array(wp.length).fill(0));
function draw(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.c);gl.vertexAttribPointer(aCol,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.nb||ZN);gl.vertexAttribPointer(aNor,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,m.n);}
function mesh(P,N){return{p:buf(P),c:buf(new Array(P.length).fill(1)),nb:buf(N),n:P.length/3};}
function bevel(c){const P=[],N=[],h=.5,e=h-c;
  const add=(vs,n)=>{for(const v of vs){P.push(v[0],v[1]+.5,v[2]);N.push(n[0],n[1],n[2]);}};
  const V=(a,av,b,bv,d,dv)=>{const r=[0,0,0];r[a]=av;r[b]=bv;r[d]=dv;return r;};
  for(let a=0;a<3;a++){const b=(a+1)%3,d=(a+2)%3;
    for(const s of[-1,1]){const n=[0,0,0];n[a]=s;
      const q=[V(a,s*h,b,-e,d,-e),V(a,s*h,b,e,d,-e),V(a,s*h,b,e,d,e),V(a,s*h,b,-e,d,e)];add([q[0],q[1],q[2],q[0],q[2],q[3]],n);
      for(const t of[-1,1]){const m=[0,0,0];m[a]=s*.7071;m[b]=t*.7071;
        const r=[V(a,s*h,b,t*e,d,-e),V(a,s*e,b,t*h,d,-e),V(a,s*e,b,t*h,d,e),V(a,s*h,b,t*e,d,e)];add([r[0],r[1],r[2],r[0],r[2],r[3]],m);}}}
  for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])add([[x*h,y*e,z*e],[x*e,y*h,z*e],[x*e,y*e,z*h]],[x*.5774,y*.5774,z*.5774]);
  return mesh(P,N);}
function cyl(n){const P=[],N=[];const d=i=>{const a=i/n*Math.PI*2;return[Math.cos(a),Math.sin(a)];};
  for(let i=0;i<n;i++){const A=d(i),B=d(i+1),pa=[A[0]*.5,0,A[1]*.5],pb=[B[0]*.5,0,B[1]*.5],pc=[B[0]*.5,1,B[1]*.5],pd=[A[0]*.5,1,A[1]*.5],na=[A[0],0,A[1]],nb=[B[0],0,B[1]];
    for(const[v,m]of[[pa,na],[pb,nb],[pc,nb],[pa,na],[pc,nb],[pd,na],[[0,1,0],[0,1,0]],[pd,[0,1,0]],[pc,[0,1,0]],[[0,0,0],[0,-1,0]],[pa,[0,-1,0]],[pb,[0,-1,0]]]){P.push(...v);N.push(...m);}}
  return mesh(P,N);}
function sph(nu,nv){const P=[],N=[];const pt=(i,j)=>{const th=j/nv*Math.PI,ph=i/nu*Math.PI*2;return[Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph)];};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),e=pt(i,j+1);
    for(const v of[a,b,c,a,c,e]){P.push(v[0]*.5,v[1]*.5+.5,v[2]*.5);N.push(...v);}}
  return mesh(P,N);}
const BC=bevel(.14),CY=cyl(10),SP=sph(12,8);
function mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;}
const T=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]);
const Sc=(x,y,z)=>new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]);
function RY(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]);}
function RX(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]);}
let TM=1;
function dm(m,M,s,c){gl.uniformMatrix4fv(U.uM,false,M);gl.uniform3f(U.uNS,1/(s[0]*s[0]),1/(s[1]*s[1]),1/(s[2]*s[2]));gl.uniform3f(U.uTint,c[0]*TM,c[1]*TM,c[2]*TM);draw(m);}
function part(m,base,p,s,c,r){let L=T(p[0],p[1],p[2]);if(r)L=mul(L,RX(r));L=mul(mul(L,T(0,-s[1]/2,0)),Sc(s[0],s[1],s[2]));dm(m,mul(base,L),s,c);}
function beam(base,a,b,w,c){let y=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const L=Math.hypot(y[0],y[1],y[2])||1e-4;y=y.map(v=>v/L);
  const up=Math.abs(y[1])>.9?[1,0,0]:[0,1,0];let x=[up[1]*y[2]-up[2]*y[1],up[2]*y[0]-up[0]*y[2],up[0]*y[1]-up[1]*y[0]];const lx=Math.hypot(x[0],x[1],x[2]);x=x.map(v=>v/lx);
  const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
  dm(BC,mul(base,new Float32Array([x[0]*w,x[1]*w,x[2]*w,0,y[0]*L,y[1]*L,y[2]*L,0,z[0]*w,z[1]*w,z[2]*w,0,a[0],a[1],a[2],1])),[w,L,w],c);}
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const I4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function persp(fy,as,n,f){const t=1/Math.tan(fy/2),nf=1/(n-f);return new Float32Array([t/as,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,0,2*f*n*nf,0]);}
function lookAt(e,c){
  let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2],l=Math.hypot(zx,zy,zz);zx/=l;zy/=l;zz/=l;
  let xx=zz,xy=0,xz=-zx;l=Math.hypot(xx,xz);xx/=l;xz/=l;
  const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
  return new Float32Array([xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,-(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1]);
}
function tm(x,y,z,sx,sy,sz){return new Float32Array([sx,0,0,0,0,sy,0,0,0,0,sz,0,x,y,z,1]);}
function mdl(x,y,z,yaw,tilt,ox,oy,oz,sx,sy,sz){
  const c=Math.cos(yaw),s=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
  const a0=[c,0,-s],a1=[s*st,ct,c*st],a2=[s*ct,-st,c*ct];
  return new Float32Array([a0[0]*sx,a0[1]*sx,a0[2]*sx,0,a1[0]*sy,a1[1]*sy,a1[2]*sy,0,a2[0]*sz,a2[1]*sz,a2[2]*sz,0,
    x+a0[0]*ox+a1[0]*oy+a2[0]*oz,y+a0[1]*ox+a1[1]*oy+a2[1]*oz,z+a0[2]*ox+a1[2]*oy+a2[2]*oz,1]);
}
