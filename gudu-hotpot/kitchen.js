// Pure game rules. No clocks, storage, rendering or network dependencies.
const Kitchen = (() => {
  const foods = ['肥牛卷','玉米','小白菜','虾仁','香菇','藕片','鱼板','章鱼肠','油豆腐','鱼丸串','南瓜','水饺'];
  const configs = Array.from({length:30}, (_, i) => ({
    level:i+1,
    count:9 + Math.ceil(i * 0.85),
    types:Math.min(12, Math.max(9, 8 + Math.ceil(i / 2))),
    ordered:Math.min(3, i),
    capacity:3,
    skewers:i < 8 ? 0 : Math.min(6, 1 + Math.floor((i-8)/4)),
    undo:i < 10 ? 3 : i < 20 ? 2 : 1,
    extra:i < 12 ? 1 : 0,
    mix:1
  }));

  function random(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function shuffle(list, rng) {
    for (let i=list.length-1; i>0; i--) {
      let j=Math.floor(rng()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  const range = n => Array.from({length:n},(_,i)=>i);

  function create(level, seed) {
    const c = configs[level-1], rng = random(seed);
    const orders = range(c.count).map(() => shuffle(range(c.types),rng).slice(0,3));
    if (level===1) orders.splice(0,3,[0,2,4],[3,1,6],[6,4,0]);
    const skewers = shuffle(range(9),rng).slice(0,c.skewers);
    const piles = range(9).map(()=>[]);
    // Mix overlapping windows, so some later ingredients hide today's orders.
    const buffer = orders.flat();
    const distance = level < 4 ? 30 : 14 + level;
    const stream = [];
    while (buffer.length) {
      const j = Math.floor(rng()*Math.min(buffer.length,distance));
      stream.push(buffer.splice(j,1)[0]);
    }
    let plates = [];
    while (stream.length) {
      if (!plates.length) plates = shuffle(range(9),rng);
      const row=[];
      while (row.length<3) {
        const pos=stream.findIndex(f=>!row.includes(f));
        row.push(stream.splice(pos<0 ? 0 : pos,1)[0]);
      }
      piles[plates.pop()].push(row);
    }
    return {level,orders,skewers,piles,active:[0,1,2],filled:[0,0,0],next:3,done:0,
      steps:0,stored:0,tray:[],cap:c.capacity,undo:c.undo,extra:c.extra,mix:c.mix};
  }

  function strict(s,k) {
    return [1,0,2].indexOf(k) < configs[s.level-1].ordered;
  }
  function wanted(s,k,j) {
    return s.active[k] != null && !(s.filled[k] & (1<<j)) &&
      (!strict(s,k) || s.filled[k] === (1<<j)-1);
  }
  function target(s,f) {
    let match = null;
    for(let k=0;k<3;k++){
      const order=s.active[k];
      if(order==null || (match && order>match.order)) continue;
      const j=s.orders[order].indexOf(f);
      if(j>=0 && wanted(s,k,j)) match={k,j,order};
    }
    return match;
  }
  function deliver(s,f,match,events,from) {
    const {k,j}=match;
    s.filled[k] |= 1<<j;
    const complete=s.filled[k]===7;
    events.push({f,k,j,complete,from});
    if(complete){
      s.done++;s.filled[k]=0;
      s.active[k]=s.next<s.orders.length ? s.next++ : null;
    }
  }
  function flush(s,events) {
    for(let i=0;i<s.tray.length;){
      const f=s.tray[i],m=target(s,f);
      if(!m){ i++;continue; }
      s.tray.splice(i,1);
      deliver(s,f,m,events,i);
      i=0;
    }
  }
  function status(s) {
    if(s.done===s.orders.length) return 'win';
    if(s.tray.length>=s.cap) return 'full';
    return 'play';
  }
  function available(s,i,j){
    const row=s.piles[i]?.[0];
    return row?.[j]!=null && (!s.skewers.includes(i) || row.findIndex(v=>v!=null)===j);
  }
  function take(s,id){
    const i=Math.floor(id/3),j=id%3;
    if(status(s)!=='play'|| !Number.isInteger(id) || !available(s,i,j)) return null;
    const row=s.piles[i][0], f=row[j],m=target(s,f),events=[];
    s.steps++;
    row[j]=null;
    if(row.every(v=>v==null))s.piles[i].shift();
    if(m){
      deliver(s,f,m,events,-1);
      flush(s,events);
    }else{
      events.push({f,slot:s.tray.length,from:-1});
      s.tray.push(f);
      s.stored++;
    }
    return events;
  }

  function copy(s){
    return {...s,piles:s.piles.map(p=>p.map(r=>r.slice())),active:s.active.slice(),
      filled:s.filled.slice(),tray:s.tray.slice()};
  }

  // Re-deal only the remaining pieces. Simulate valid deliveries first and
  // distribute that sequence across slots in a legal picking order.
  function mix(s,rng=Math.random){
    if(status(s)!=='play' || s.mix<=0)return false;
    const model=copy(s), availableSlots=s.piles.map(p=>p.flat().map((f,n)=>f==null?-1:n).filter(n=>n>=0));
    const placements=[];
    while (model.done<model.orders.length){
      const candidates=[];
      for(let k=0;k<3;k++) for(let j=0;j<3;j++) {
        if(wanted(model,k,j))candidates.push(model.orders[model.active[k]][j]);
      }
      const f=candidates[Math.floor(rng()*candidates.length)];
      const choices=range(9).filter(i=>availableSlots[i].length);
      if(!choices.length || f==null) return false;
      const i=choices[Math.floor(rng()*choices.length)];
      const slots=availableSlots[i], layer=Math.floor(slots[0]/3);
      const width=s.skewers.includes(i) ? 1 : slots.filter(n=>Math.floor(n/3)===layer).length;
      const pos=slots.splice(Math.floor(rng()*width),1)[0];
      placements.push([i,layer,pos%3,f]);
      deliver(model,f,target(model,f),[],-1);
      flush(model,[]);
    }
    for(const [i,l,j,f] of placements)s.piles[i][l][j]=f;
    s.mix--;
    return true;
  }
  return {foods,configs,random,create,copy,strict,wanted,target,available,status,take,mix};
})();
if (typeof module!=='undefined') module.exports=Kitchen;
