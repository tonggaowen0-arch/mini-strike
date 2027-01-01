(() => {
  'use strict';
  const K = Kitchen, {food,use}=Art;
  const $=id=>document.getElementById(id);
  const modal=$('modal'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const saveKey='gudu.night.2';
  $('art').innerHTML=Art.defs;
  const fresh=level=>K.create(level,seeds[level-1]);
  let s=fresh(1), sound=true, cleared=0, history=[], busy=false;
  let messageTimer, audioContext;
  try{
    const old=JSON.parse(localStorage.getItem(saveKey));
    if(old && seeds[old.s.level-1]===old.seed && old.s.piles.length===9){
      ({s,cleared,sound,history}=old);
    }
  }catch{}
  function save(){
    try{localStorage.setItem(saveKey,JSON.stringify({seed:seeds[s.level-1],s,cleared,sound,history}));}catch{}
  }

  function fit(){
    const {clientWidth: w, clientHeight: h} = document.documentElement;
    const mobile=w/h<.92;
    document.body.classList.toggle('mobile',mobile);
    const scale=mobile?Math.min(w/408,h/720):Math.min(w/1092,h/820);
    const spare=Math.max(0,h-(mobile?720:820)*scale);
    const root=document.documentElement.style;
    root.fontSize=scale+'px';
    root.setProperty('--gap', (mobile?Math.min(46*scale,spare/4.4):0)+'px');
    root.setProperty('--top', (mobile?spare*.065:spare*.33)+'px');
  }
  fit();
  addEventListener('resize',fit);

  function chime(...tones){
    if(!sound)return;
    try{
      const ctx=audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='suspended')ctx.resume();
      tones.forEach((f,i)=>{
        const o=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.085;
        o.type='sine';o.frequency.setValueAtTime(f,t);
        o.frequency.exponentialRampToValueAtTime(f*1.09,t+.085);
        gain.gain.setValueAtTime(.001,t);
        gain.gain.exponentialRampToValueAtTime(.1,t+.012);
        gain.gain.exponentialRampToValueAtTime(.001,t+.2);
        o.connect(gain).connect(ctx.destination);
        o.start(t);o.stop(t+.21);
      });
    }catch{}
  }
  function animate(node,frames,duration,delay=0,remove=false){
    if(reduce.matches||!node.animate){if(remove)node.remove();return;}
    const anim=node.animate(frames,{duration,delay,easing:'ease-in-out',fill:'backwards'});
    if(remove)anim.onfinish=()=>node.remove();
  }
  function fly(event,src,delay){
    const dest=(event.k==null?$('slots').children[event.slot]:$('pot'+event.k)).getBoundingClientRect();
    const w=Math.min(src.width,src.height), x=src.x+(src.width-w)/2,y=src.y+(src.height-w)/2;
    const dx=dest.x+dest.width/2-x-w/2,dy=dest.y+dest.height/2-y-w/2;
    const el=document.createElement('div');
    el.className='fly';el.innerHTML=food(event.f);
    el.style.cssText=`top:${y}px;left:${x}px;width:${w}px;height:${w}px`;
    $('effects').append(el);
    animate(el,[{transform:'scale(1)'},{transform:`translate(${dx*.48}px,${dy/2-w*.7}px) scale(1.15) rotate(16deg)`},
      {transform:`translate(${dx}px,${dy}px) scale(.45) rotate(-7deg)`}],260,delay,true);
  }
  function celebrate(k){
    const pot=$('pot'+k), box=pot.getBoundingClientRect();
    const text=document.createElement('div');text.className='toast';text.textContent='出餐啦！';
    text.style.cssText=`left:${box.x+box.width*.5}px;top:${box.y}px`;
    $('effects').append(text);
    animate(text,[{opacity:0,transform:'translate(-50%,0) scale(.6)'},{opacity:1,transform:'translate(-50%,-35%) scale(1.2)',offset:.34},
      {opacity:1,offset:.7},{opacity:0,transform:'translate(-50%,-140%)'}],760,170,true);
    animate(pot.parentNode.querySelector('.face'),[{transform:'translateY(0)'},{transform:'translateY(-10%) rotate(-7deg)'},{transform:'none'}],400);
  }
  for(let k=0;k<3;k++){
    const bubbles=[13,29,51,67,81].map((x,i)=>`<i class="bubble" style="left:${x}%;top:${19+(i*7)%16}%;animation-delay:-${i*.41}s"></i>`).join('');
    $('guests').insertAdjacentHTML('beforeend',`<div class="guest">
       ${use('animal'+k,'face')}${use('heart','heart')}
       <div class="order" id="order${k}"></div>
       <div id="pot${k}" class="pot">${use('soupPot'+k)}${use('steam','steam')}${use('steam','steam two')}${bubbles}<div class="ingredients"></div></div>
    </div>`);
  }
  for(let i=0;i<9;i++)$('board').insertAdjacentHTML('beforeend',`<div role="group" id="dish${i}"></div>`);
  function tip(message=''){
    clearTimeout(messageTimer);
    const c=K.configs[s.level-1], full=s.tray.length===s.cap-1;
    const normal=s.done===s.orders.length?'全部出餐啦！':
      full?'只剩一格，先夹订单里的菜':
      c.skewers && s.steps<6?'串签盘要从左往右夹':
      c.ordered && s.steps<6?'有金框的订单要从左往右夹':
      c.ordered?'先夹金框里的菜，清盘可翻层':
      !s.tray.length?'看上方订单，点盘里的菜下锅':'暂存的菜遇到订单会自动下锅';
    $('tip').textContent=message||normal;
    if(message)messageTimer=setTimeout(()=>tip(),2000);
  }
  function render(){
    $('level').querySelector('span').textContent='第 '+s.level+' 关';
    $('count').textContent=s.done+'/'+s.orders.length;
    $('bar').style.width=s.done/s.orders.length*100+'%';
    $('sound').innerHTML=use(sound?'sound':'silent');
    $('sound').setAttribute('aria-label',sound?'关闭音效':'开启音效');
    s.active.forEach((n,k)=>{
      let soup='';
      const items=n==null?'吃饱啦！':s.orders[n].map((f,j)=>{
        const done=!!(s.filled[k]&(1<<j)),now=K.wanted(s,k,j);
        const type=done?'completed':!now?'waiting':K.strict(s,k)?'now':'';
        if(done)soup+=`<div style="left:${24+j*17}%" class="cooked">${food(f)}</div>`;
        return `<div role="img" aria-label="${K.foods[f]}，${done?'已下锅':now?'可以下锅':'稍后下锅'}" class="need ${type}">${food(f)}${done?use('ok','check'):''}</div>`;
      }).join('');
      $('order'+k).innerHTML=items+use('paw'+k,'paw')+use('paw'+k,'paw other');
      $('pot'+k).querySelector('.ingredients').innerHTML=soup;
    });
    s.piles.forEach((pile,i)=>{
      const dish=$('dish'+i),row=pile[0]||[],tied=s.skewers.includes(i);
      const key=[tied,pile.length,...row].join('/');
      if(dish.dataset.key===key)return;
      dish.dataset.key=key;
      dish.className='dish'+(!pile.length?' empty':tied?' skewer':'');
      dish.setAttribute('aria-label',`第${i+1}盘，${pile.length}层${tied?'，从左开始夹':''}`);
      dish.innerHTML=row.map((f,j)=>{
        if(f==null)return '<span></span>';
        const blocked=!K.available(s,i,j);
        return `<button class="pick${blocked?' blocked':''}" data-id="${i*3+j}" aria-label="${K.foods[f]}，第${i+1}盘${blocked?'，请先夹左侧':''}" title="${K.foods[f]}" aria-disabled="${blocked}">${food(f)}</button>`;
      }).join('')+(pile.length>1?`<span class="stack">${pile.length}层</span>`:'')+
        (tied&&pile.length?'<span class="skewer-label">串签</span>':'');
    });
    $('peek').hidden=!s.piles.some(p=>p.length>1);
    $('tray').classList.toggle('warn',s.tray.length>=s.cap-1);
    $('tray').setAttribute('aria-label',`暂存盘 ${s.tray.length}/${s.cap}`);
    $('slots').innerHTML=Array.from({length:s.cap},(_,i)=>`<div class="slot" aria-label="${K.foods[s.tray[i]]||'空位'}">${s.tray[i]==null?'':food(s.tray[i])}</div>`).join('');
    for(const [id,count] of [['undo',s.undo],['shuffle',s.mix],['expand',s.extra]]){
      $(id).querySelector('b').textContent=count;
      $(id).disabled=!count||(id==='undo'&&!history.length);
    }
    tip();
  }

  function start(level){
    modal.close();$('effects').replaceChildren();
    s=fresh(level);history=[];render();save();chime(392,523,659);
  }
  $('board').onclick=e=>{
    const btn=e.target.closest('.pick');
    if(!btn||busy||K.status(s)!=='play'||modal.open)return;
    if(btn.classList.contains('blocked')){tip('串签盘先夹最左边的食材');chime(235);return;}
    const prev=K.copy(s);
    const src=btn.getBoundingClientRect();
    const oldTray=[...$('slots').children].map(b=>b.getBoundingClientRect());
    const events=K.take(s,Number(btn.dataset.id));
    if(!events)return;
    busy=true;
    history.push(prev);history=history.slice(-3);
    if(K.status(s)==='win')cleared=Math.max(cleared,s.level);
    render();save();
    events.forEach((event,i)=>{
      const from=event.from<0?src:oldTray.splice(event.from,1)[0];
      if(!reduce.matches)fly(event,from,i*75);
      if(event.complete)celebrate(event.k);
    });
    if(events[0].slot!=null){
      chime(284,218);
      if(s.tray.length<s.cap)tip(K.foods[events[0].f]+'进了暂存盘，还剩'+(s.cap-s.tray.length)+'格');
    }else if(events.some(v=>v.complete))chime(659,784,1047);
    else chime(554+events[0].j*85);
    const end=K.status(s)!=='play';
    setTimeout(()=>{
      busy=false;
      if(end)result();
    },reduce.matches?80:end?520:155);
  };

  function undo(){
    if(busy||!history.length||s.undo<=0)return;
    const {undo,cap,mix,extra}=s;
    s=history.pop();
    Object.assign(s,{undo:undo-1,cap,mix,extra});
    modal.close();render();save();chime(494,370);tip('已撤回，剩余 '+s.undo+' 次');
  }
  function expand(){
    if(busy||!s.extra)return;
    s.extra--;s.cap++;
    modal.close();render();save();chime(523,659);tip('暂存盘多了一格');
  }
  $('undo').onclick=undo;
  $('expand').onclick=expand;
  $('shuffle').onclick=()=>{
    if(busy||!s.mix)return;
    panel('重新洗牌？','<p>剩余的食材会重新摆盘。订单和暂存不变，洗牌前的操作将无法撤回。</p>',[
      ['洗牌（本关仅一次）',()=>{
        if(!K.mix(s))return;
        history=[];modal.close();render();save();chime(440,523,659);
        document.querySelectorAll('.pick').forEach((b,i)=>animate(b,[{transform:'scale(.4) rotate(20deg)'},{transform:'none'}],260,i*5));
      }],['取消',close]
    ]);
  };
  $('sound').onclick=()=>{sound=!sound;render();save();chime(659);};

  function close(){modal.close();}
  function panel(title,html,actions,forced=false,cls=''){
    modal.className=cls;
    modal.dataset.forced=String(forced);
    modal.innerHTML=(forced?'':'<button class="circle" id="close" aria-label="关闭">'+use('close')+'</button>')+
      `<h2 id="heading">${title}</h2>`+html+actions.map(([text],i)=>`<button class="action ${i===0?'main':''}" id="action${i}">${text}</button>`).join('');
    if(!forced)$('close').onclick=close;
    actions.forEach(([,fn],i)=>$('action'+i).onclick=fn);
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
  }
  modal.oncancel=e=>{if(modal.dataset.forced==='true')e.preventDefault();};
  function result(){
    const won=K.status(s)==='win';
    if(won){
      chime(523,659,784,1047);
      panel(s.level===30?'三十关全通！':'出餐完成！',use('logo','mascot')+
        `<p>第 ${s.level} 关 · 完成 ${s.done} 单<br>${s.stored?'暂存了 '+s.stored+' 次':'零暂存，配菜好手！'}</p>`,[
          ...(s.level<30?[['下一关',()=>start(s.level+1)]]:[]),['再玩一次',()=>start(s.level)],['选择关卡',levels]
        ],true);
    }else{
      chime(330,247,196);
      panel('暂存盘满啦',`<p>${K.foods[s.tray.at(-1)]}现在还下不了锅。<br>本关已出餐 ${s.done} / ${s.orders.length} 单</p>`,[
        ...(history.length&&s.undo?[['撤回上一步（剩 '+s.undo+' 次）',undo]]:[]),
        ...(s.extra?[['增加一格',expand]]:[]),['重玩本关',()=>start(s.level)],['选择关卡',levels]
      ],true);
    }
  }
  function levels(){
    if(busy)return;
    const end=K.status(s)!=='play';
    const grid=seeds.map((_,i)=>`<button data-level="${i+1}" class="${i+1===s.level?'on':i<cleared?'cleared':''}" ${i>cleared?'disabled':''}>${i+1}</button>`).join('');
    panel('选择关卡',`<div class="level-grid">${grid}</div><p>已通关 ${cleared} / 30</p>`,[['返回',end?result:close]],end);
    modal.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>{
      const n=Number(b.dataset.level);
      if(!end&&n===s.level)return close();
      if(end||!s.steps)return start(n);
      panel('切换到第 '+n+' 关？','<p>当前盘面会重置，已解锁的关卡保留。</p>',[['切换',()=>start(n)],['返回',levels]]);
    });
  }
  $('level').onclick=levels;
  $('pause').onclick=()=>{
    if(busy)return;
    panel('歇一会儿',use('logo','mascot')+`<p>第 ${s.level} 关 · 已出餐 ${s.done} / ${s.orders.length} 单</p>`,
      [['继续游戏',close],['重玩本关',()=>start(s.level)],['选择关卡',levels]]);
  };
  $('help').onclick=()=>{
    if(busy)return;
    panel('配菜小窍门',`<div class="how">
      <p>看三桌订单，点盘里的菜。凑齐三样就出餐，同一道菜先给最早下单的客人。</p>
      <p>普通订单随意夹。第 2 关起会有金框订单，只有金框里那一样能下锅。</p>
      <p>夹完一盘会露出下层，点「看下层」可预览。第 9 关起，串签盘要从左到右夹。</p>
      <p>暂存的菜有需要时会自动下锅。放满就失败，留意撤回、洗牌和加格的次数。</p></div>`,[['知道了',close]]);
  };
  $('peek').onclick=()=>{
    if(busy)return;
    const grid=s.piles.map((pile,i)=>`<div class="peek-stack ${s.skewers.includes(i)?'tied':''}">${pile.map((r,n)=>`<div class="${!n?'top':''}">${r.map(f=>`<span title="${K.foods[f]||'空位'}">${f==null?'':food(f)}</span>`).join('')}</div>`).join('')}</div>`).join('');
    const next=s.orders[s.next];
    panel('看下层',`<p>黄底是当前层，下方是后续菜盘。${s.skewers.length?'红边为串签盘。':''}</p><div class="peek-grid">${grid}</div>`+
      (next?`<div class="upcoming">下一单 ${next.map(f=>food(f)).join('')}</div>`:''),[['继续配菜',close]],false,'peek');
  };
  render();
  if(K.status(s)!=='play')result();
})();
