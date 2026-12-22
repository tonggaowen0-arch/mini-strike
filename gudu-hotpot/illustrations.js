// Artwork is shared between the orders, soup, dishes and the moving pieces.
const Art = (() => {
  const ink='#522523', tan='#ffcb75', milk='#fff8e4';
  const p=(d,f='none',s='none',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(d,s=ink,w=3)=>p(d,'none',s,w);
  const e=(x,y,a,b,f,s='none',w=3)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const g=(t,body)=>`<g transform="${t}">${body}</g>`;
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const gradient=(id,...colors)=>`<linearGradient id="${id}" x2="0" y2="100%">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
  const url=id=>'url(#'+id+')';
  const use=(id,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#art-${id}"/></svg>`;
  const food=(id,cls='')=>use('item'+id,'food '+cls);
  const sym=(id,w,h,b)=>`<symbol id="art-${id}" viewBox="0 0 ${w} ${h}" overflow="visible"><g stroke-linecap="round" stroke-linejoin="round">${b}</g></symbol>`;
  const green='#72bf47', rose='#ff887a';
  let defs=gradient('fur','ffcc6e','ff9642')+gradient('snow','fffef5','fff0df')+
    gradient('redPot','ff7d46','ee3925','ac1d26')+gradient('goldPot','ffe779','ffad26','d9601a')+
    gradient('bluePot','6edcc6','20ad9f','18727d')+gradient('redGlow','dc2d20','ff6033','ffae45','ff522b','c61c26')+
    gradient('rim','fff8ce','ffc16a','e5722f')+gradient('soup0','ac1e12','f44712','ff9128')+
    gradient('soup1','ed8c2e','ffd35d','fff8b0')+gradient('soup2','a8311e','eb3819','ffa530');
  [meatArt[0],vegArt[0],vegArt[1],meatArt[1],vegArt[2],vegArt[3],meatArt[2],
    meatArt[3],vegArt[4],meatArt[4],vegArt[5],meatArt[5]].forEach((b,i)=>defs+=sym('item'+i,100,100,b));

  function animal(k) {
    const fur=k===0?url('fur'):url('snow');
    const pair=cb=>[false,true].map(r=>g(r?'translate(160 0) scale(-1 1)':'',cb(r))).join('');
    const head='M16 85C16 50 39 23 80 23S144 50 144 85Q144 116 80 116T16 85Z';
    const ear=[
      p('M22 61L25 16Q26 6 35 10L68 31',fur,ink,4)+p('M32 44L33 20L53 32Z','#ff8772'),
      e(33,36,23,22,'#453035',ink,4)+e(32,34,13,13,'#644446'),
      g('rotate(-14 53 22)',e(53,19,15,32,milk,ink,4)+e(53,17,7,23,'#ffaca3'))
    ][k];
    let body=pair(()=>ear)+p(head,fur,ink,4);
    if(!k){
      body+=p('M18 79Q26 66 44 64Q61 64 80 47Q95 63 116 64Q133 66 142 79Q148 115 80 115T18 79',milk);
      body+=p('M16 76Q16 52 29 42L31 17L60 32Q78 25 100 32L129 17L131 42Q144 55 144 76Q135 65 116 62Q96 60 80 46Q60 63 42 64Q24 65 16 76',url('fur'));
      body+=pair(()=>line('M25 48L25 17Q26 6 35 10L58 25M16 78Q16 58 25 45',ink,4)+p('M32 42L33 20L49 30Z','#ff8370')+
        p('M22 62L37 67L20 70M61 28L69 25L71 40Q65 39 61 28','#db6430')+line('M28 82L9 78M28 88L10 92',ink,3));
      body+=p('M75 26L85 26Q80 57 75 26','#db6430');
    }
    if(k===1) body+=pair(()=>g('rotate(32 50 67)',e(50,67,18,22,'#42313a')))+
      p('M81 26Q94 1 113 10Q106 29 81 26Z',green,ink,3)+line('M84 24L101 16','#437a37',2.3)+
      p('M83 25Q71 4 56 13Q60 27 83 25','#a4db4c',ink,3);
    if(k===2){
      body+=g('translate(119 43)',rep(5,n=>g('rotate('+n*72+')',e(0,-9,6,9,'#ff7f95','#9e4044',2)))+e(0,0,6,6,'#ffdd66',ink,2));
    }
    body+=pair(()=>e(39,84,10,5,rose)+e(53,68,6.4,8.7,'#311a20')+e(51,65,2.5,3,'white')+
      line('M36 84l2 -3m3 4l2 -3','#ffd4be',1.6));
    body+=k===1?e(80,77,7,4,ink)+line('M71 83Q80 94 89 83',ink,3.4):
      p('M71 83Q80 103 89 83Z','#ff726c',ink,2.5)+line('M66 80Q74 88 80 79Q86 88 94 80',ink,3)+e(80,77,4.6,3.4,k?rose:ink);
    return body;
  }
  function pot(k) {
    const spicy=k!==1,color=url(['redPot','goldPot','bluePot'][k]);
    let b=e(120,94,100,9,'#81310c55')+p('M50 76H190L177 98H63Z','#4b2f33',ink,4)+
      p('M77 86H163L159 93H81Z','#ff9023')+line('M99 89H141','#ffeb72',3);
    b+=line('M38 44H14Q0 44 13 60Q17 66 41 66M202 44H226Q240 44 227 60Q223 66 199 66',ink,13)+
      line('M38 44H14Q0 44 13 60Q17 66 41 66M202 44H226Q240 44 227 60Q223 66 199 66','#ed9b3a',5.5);
    b+=p('M19 35Q25 90 120 90T221 35Z',color,ink,4)+line('M42 57Q53 70 75 73','#fff2bb',4.5)+
      line('M183 71L189 68','#ffebb7',4)+e(120,34,103,32,url('rim'),ink,4)+e(120,32,94,25,url('soup'+k),'#9a3818',2.6);
    b+=line('M45 22Q59 15 95 12M100 11H107M177 15L185 17','#fffbc2',3.8);
    b+=rep(22,i=>{
      const x=120+Math.cos(i*2.38)*(i%3===0?53:81),y=32+Math.sin(i*2.38)*(i%3===0?12:18);
      if(i%5===0)return g('translate('+x+' '+y+') rotate('+i*19+')',p('M-5 -3H5V3H-5Z','#81c941','#387137',1.4)+line('M-2 -1H2','#d7fa77',1.8));
      if(i%5===1)return g('translate('+x+' '+y+') rotate('+(i*53%55-33)+')',
        spicy?p('M-10 -3Q-3 1 6 -3Q14 0 6 4Q-3 8 -10 -3Z','#da2020','#a02a15',1.5)+line('M-1 1L3 0','#ffbf64',2):e(0,0,9,5,'#be7840','#874625',1.5)+line('M-4 -1L4 2M-2 2L2 -2',milk,1.5));
      return e(x,y,2+i%4,1.6+i%3,spicy?'#ffbc38':'#ffb941',spicy?'#ffdf7a':'#fffcce',1.3)+e(x-1,y-1,1,.8,milk);
    });
    b+=p('M110 69Q120 72 120 79Q120 72 130 69Q120 66 120 60Q120 66 110 69','#fff5ac','#983b21',2);
    return b;
  }
  for(let i=0;i<3;i++) {
    defs+=sym('animal'+i,160,119,animal(i))+sym('soupPot'+i,240,105,pot(i))+
      sym('paw'+i,44,30,e(22,16,19,12,i===1?'#4c3434':milk,ink,3)+line('M16 22V27M26 22V27',ink,2));
  }
  defs+=sym('steam',22,50,line('M15 48C-12 21 30 21 8 4','#fff9dc',5));
  defs+=sym('lamp',100,182,line('M50 0V38M50 128V157',ink,5)+p('M26 34H74V137H26Z','#af512a',ink,4)+
    p('M40 157Q50 141 60 157L63 178H37Z','#f3452c',ink,3)+e(50,147,7,8,'#ffbc31',ink,3)+
    e(50,85,46,47,url('redGlow'),ink,3)+e(50,85,34,46,'none','#d93725',2)+e(50,85,19,46,'none','#d93725',2)+
    line('M26 48Q50 55 74 48M26 122Q50 115 74 122','#ffe077',3)+line('M23 58L19 65','#fff3ad',3)+
    p('M50 64Q58 81 70 84Q58 88 50 105Q42 88 30 84Q42 81 50 64','#fff5ae'));
  defs+=sym('logo',84,72,line('M26 20Q17 14 24 7M43 17Q34 9 41 2M59 20Q51 12 58 7',milk,5)+
    line('M6 39H77',ink,12)+p('M9 34Q13 68 42 68T75 34Z',url('redPot'),ink,4)+
    e(42,32,34,11,'#ffc456',ink,4)+e(42,34,27,6,'#ff9035')+
    e(30,50,3,4,ink)+e(54,50,3,4,ink)+line('M37 53Q42 60 47 53',ink,3)+line('M22 52H24M60 52H62','#ffa783',4));
  const icons={
    sound:p('M6 18H14L25 8V40L14 30H6Z',ink)+line('M32 16Q40 24 32 32M38 10Q52 24 38 38',ink,4),
    silent:p('M6 18H14L25 8V40L14 30H6Z',ink)+line('M33 19L43 29M43 19L33 29',ink,4),
    help:line('M14 16C14 3 36 3 34 16C33 23 24 22 24 29',ink,5.5)+e(24,38,3.5,3.5,ink),
    pause:line('M16 11V37M32 11V37',ink,8),close:line('M12 12L36 36M36 12L12 36',ink,5),
    back:p('M5 22L23 6V16Q43 16 43 40Q36 27 23 29V39Z','#fff9d6',ink,3.2),
    mix:line('M10 19A15 15 0 0 1 37 17M38 29A15 15 0 0 1 11 31',ink,6)+
      p('M39 7L42 22L27 20ZM9 41L6 26L21 28Z',milk,ink,3),
    add:p('M17 5H31V17H43V31H31V43H17V31H5V17H17Z',milk,ink,3.2),
    ok:line('M8 25L20 36L41 12','#fff',6),
    star:p('M24 3L31 16L46 18L35 29L38 44L24 37L10 44L13 29L2 18L17 16Z','#ffbe25',ink,3.2)+line('M19 20L23 15','#fff7bc',3),
    eye:p('M3 24Q24 -5 45 24Q24 53 3 24Z',milk,ink,3)+e(24,24,9,9,ink)+e(21,20,3,3,'white'),
    order:p('M9 9H39V44H9Z',milk,ink,3.5)+p('M16 5H32V14H16Z',tan,ink,3)+line('M16 28L22 34L33 21','#56ac4c',4),
    heart:p('M24 43C-15 20 10 -7 24 12C38 -7 63 20 24 43Z','#ff6e74',ink,3)+line('M12 15L15 13','#ffe1ca',3)
  };
  for(const [id,mark] of Object.entries(icons))defs+=sym(id,48,48,mark);
  return {use,food,defs};
})();
