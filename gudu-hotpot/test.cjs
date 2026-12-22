const K=require('./kitchen.js');
function run(base, rng, policy='greedy'){
  const s=K.copy(base),route=[];
  let open=0,max=0;
  while(K.status(s)==='play'){
    const hits=[],miss=[];
    for(let i=0;i<9;i++){
      const row=s.piles[i][0];
      if(!row)continue;
      for(let j=0;j<3;j++){
        if(row[j]==null)continue;
        (policy!=='blind' && K.target(s,row[j]) ? hits : miss).push(i*3+j);
        if(s.skewers.includes(i)) break;
      }
    }
    let possible=hits.length ? hits : miss;
    if(!hits.length && policy==='smart'){
      let best=-Infinity;
      const choices=[];
      for(let id of miss){
        const i=Math.floor(id/3),p=s.piles[i];
        const rest=p[0].filter(f=>f!=null).length;
        const sk=s.skewers.includes(i);
        const peek=sk?p.flat().filter(f=>f!=null).slice(1,4):p[1]||[];
        const next=peek.findIndex(x=>K.target(s,x));
        let score=(next>=0?6:0)-(sk?(next<0?2:next):rest);
        if(score>best){best=score;choices.length=0;}
        if(score===best)choices.push(id);
      }
      possible=choices;
    }
    if(!route.length)open=hits.length;
    const id=possible[Math.floor(possible.length*rng())];
    K.take(s,id);route.push(id);
    max=Math.max(max,s.tray.length);
  }
  return {win:K.status(s)==='win',route,stored:s.stored,max,open};
}
function rate(s, n=100, mode='greedy'){
  const rng=K.random(42157+s.level);
  let wins=0,route=null,min=Infinity,open;
  for(let i=0;i<n;i++){
    const r=run(s,rng,mode);open=r.open;
    if(!r.win)continue;
    wins++;
    if(r.stored<min){min=r.stored;route=r.route;}
  }
  return {wins:wins/n,min,route,open};
}
 
const assert=require('node:assert/strict');
const seeds=require('./levels.js');
const inventory=s=>s.piles.flat(2).filter(v=>v!=null).sort((a,b)=>a-b);
const trials=10000;
const stats=[];
let moves=0;
for (const [index,seed] of seeds.entries()){
  const level=index+1, s=K.create(level,seed);
  assert.deepEqual(inventory(s),s.orders.flat().sort((a,b)=>a-b));
  const blind=rate(s,trials,'blind');
  const greedy=rate(s,1000);
  const plan=rate(s,1000,'smart');
  assert.ok(plan.route,'No solution found for '+level);
  assert.ok(blind.wins<.01,'Unusually high blind win rate in '+level);
  const rng=K.random(22405+level);
  for (const id of plan.route){
    for(const i of s.skewers){
      const row=s.piles[i][0];
      if(row && row[0]!=null)assert.equal(K.take(s,3*i+1),null);
    }
    if(s.steps%7===0){
      const sample=K.copy(s);
      assert.ok(K.mix(sample,rng));
      assert.equal(K.mix(sample,rng),false);
      assert.deepEqual(inventory(sample),inventory(s));
      assert.ok(sample.piles.some((p,i)=>p[0]?.some((f,j)=>K.available(sample,i,j)&&K.target(sample,f))));
    }
    assert.ok(K.take(s,id));
    moves++;
    assert.ok(s.tray.every(f=>!K.target(s,f)));
    assert.equal(s.orders.length*3,inventory(s).length+s.steps);
  }
  assert.equal(K.status(s),'win');
  assert.equal(s.tray.length,0);
  assert.equal(s.done,s.orders.length);
  assert.equal(K.take(s,0),null);
  stats.push({level,orders:s.done,blindWinsIn10000:Math.round(blind.wins*trials),
    greedyWinsIn1000:Math.round(greedy.wins*1000),plannedWinsIn1000:Math.round(plan.wins*1000)});
}
console.table(stats);
console.log('Passed',seeds.length,'tool-free replays and',moves,'moves');
