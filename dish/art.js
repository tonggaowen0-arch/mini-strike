const O='stroke="#5b2c0f" stroke-width="3" stroke-linejoin="round"';
const HL=(x,y,rx,ry,r)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".45" transform="rotate(${r||0} ${x} ${y})"/>`;
const DEFS=`<svg width="0" height="0" style="position:absolute"><defs>
<radialGradient id="gBroc" cx=".4" cy=".35"><stop offset="0" stop-color="#a8e063"/><stop offset=".6" stop-color="#5fa83a"/><stop offset="1" stop-color="#2f6e1a"/></radialGradient>
<linearGradient id="gStem" x1="0" x2="1"><stop offset="0" stop-color="#e4f2b4"/><stop offset="1" stop-color="#8fb24e"/></linearGradient>
<radialGradient id="gCrab" cx=".4" cy=".3"><stop offset="0" stop-color="#ffb07a"/><stop offset=".55" stop-color="#f06a32"/><stop offset="1" stop-color="#b8320f"/></radialGradient>
<radialGradient id="gDrum" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe0a3"/><stop offset=".5" stop-color="#eda04e"/><stop offset="1" stop-color="#b85a1c"/></radialGradient>
<linearGradient id="gBone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#e2d2b4"/></linearGradient>
<radialGradient id="gEgg" cx=".35" cy=".3"><stop offset="0" stop-color="#b57ad6"/><stop offset=".55" stop-color="#6e2d96"/><stop offset="1" stop-color="#3a1257"/></radialGradient>
<radialGradient id="gDump" cx=".4" cy=".3"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#f7d24e"/><stop offset="1" stop-color="#d9a21e"/></radialGradient>
<linearGradient id="gPork" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0ee"/><stop offset=".18" stop-color="#f59a9a"/><stop offset=".3" stop-color="#fff5f2"/><stop offset=".5" stop-color="#ef8c8c"/><stop offset=".64" stop-color="#fff5f2"/><stop offset=".82" stop-color="#e57878"/><stop offset="1" stop-color="#d96666"/></linearGradient>
<linearGradient id="gShrimp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc09a"/><stop offset=".5" stop-color="#ff7d4a"/><stop offset="1" stop-color="#d94a1e"/></linearGradient>
<radialGradient id="gCorn" cx=".4" cy=".35"><stop offset="0" stop-color="#fff08a"/><stop offset=".6" stop-color="#f5c41a"/><stop offset="1" stop-color="#d08a00"/></radialGradient>
<pattern id="pCorn" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="url(#gCorn)"/><rect x=".8" y=".8" width="6.4" height="6.4" rx="2.6" fill="#ffd93a" stroke="#d99a00" stroke-width=".8"/><circle cx="3" cy="3" r="1.2" fill="#fff6b0"/></pattern>
<linearGradient id="gHusk" x1="0" x2="1"><stop offset="0" stop-color="#b8e07a"/><stop offset="1" stop-color="#4d8a24"/></linearGradient>
<radialGradient id="gCap" cx=".4" cy=".3"><stop offset="0" stop-color="#e0a878"/><stop offset=".6" stop-color="#a5602c"/><stop offset="1" stop-color="#6b3612"/></radialGradient>
<linearGradient id="gMStem" x1="0" x2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e0ccaa"/></linearGradient>
<radialGradient id="gFish" cx=".4" cy=".35"><stop offset="0" stop-color="#fffaf4"/><stop offset=".7" stop-color="#f8e2d0"/><stop offset="1" stop-color="#e8bfa0"/></radialGradient>
<radialGradient id="gRib" cx=".4" cy=".3"><stop offset="0" stop-color="#d98a4e"/><stop offset=".55" stop-color="#9c4a1c"/><stop offset="1" stop-color="#5c2208"/></radialGradient>
<radialGradient id="gLeaf" cx=".4" cy=".4"><stop offset="0" stop-color="#8fd66e"/><stop offset=".6" stop-color="#3f9a34"/><stop offset="1" stop-color="#1f5e1c"/></radialGradient>
<linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".45" stop-color="#b9c0c4"/><stop offset=".7" stop-color="#7d868b"/><stop offset="1" stop-color="#4b5256"/></linearGradient>
<radialGradient id="gSoupR" cx=".45" cy=".4"><stop offset="0" stop-color="#ff9a7a"/><stop offset=".7" stop-color="#e0442e"/><stop offset="1" stop-color="#a8261a"/></radialGradient>
<radialGradient id="gSoupW" cx=".45" cy=".4"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e8eef0"/><stop offset="1" stop-color="#b8c4c8"/></radialGradient>
<radialGradient id="gLid" cx=".45" cy=".3"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c4cbcf"/><stop offset="1" stop-color="#6d767b"/></radialGradient>
<linearGradient id="gFire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4a10"/><stop offset=".6" stop-color="#ffa21f"/><stop offset="1" stop-color="#ffe680"/></linearGradient>
</defs></svg>`;
const ART={
broc:`<path d="M42 58 L37 90 Q50 97 63 90 L58 58Z" fill="url(#gStem)" ${O}/>
<g fill="url(#gBroc)" ${O}><circle cx="28" cy="46" r="17"/><circle cx="72" cy="46" r="17"/><circle cx="50" cy="30" r="21"/><circle cx="38" cy="60" r="13"/><circle cx="62" cy="60" r="13"/></g>
<g fill="#2f6e1a" opacity=".45"><circle cx="44" cy="24" r="3"/><circle cx="56" cy="34" r="3"/><circle cx="24" cy="48" r="3"/><circle cx="74" cy="52" r="3"/><circle cx="36" cy="38" r="2.5"/><circle cx="66" cy="40" r="2.5"/></g>${HL(44,20,8,4,-20)}${HL(24,38,5,3,-30)}`,
crab:`<g stroke="#5b2c0f" stroke-width="9" stroke-linecap="round" fill="none"><path d="M26 62 Q12 66 8 78"/><path d="M28 70 Q16 78 16 90"/><path d="M74 62 Q88 66 92 78"/><path d="M72 70 Q84 78 84 90"/></g>
<g stroke="#e8582a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M26 62 Q12 66 8 78"/><path d="M28 70 Q16 78 16 90"/><path d="M74 62 Q88 66 92 78"/><path d="M72 70 Q84 78 84 90"/></g>
<path d="M30 52 L22 34 M70 52 L78 34" stroke="#5b2c0f" stroke-width="8" stroke-linecap="round"/><path d="M30 52 L22 34 M70 52 L78 34" stroke="#e8582a" stroke-width="4" stroke-linecap="round"/>
<g fill="url(#gCrab)" ${O}><path d="M10 26 Q12 10 26 12 L22 22 L30 22 Q32 34 20 36 Q10 36 10 26Z"/><path d="M90 26 Q88 10 74 12 L78 22 L70 22 Q68 34 80 36 Q90 36 90 26Z"/><ellipse cx="50" cy="62" rx="30" ry="21"/></g>
<g ${O} fill="#fff"><circle cx="42" cy="40" r="5"/><circle cx="58" cy="40" r="5"/></g><circle cx="43" cy="40" r="2.4" fill="#222"/><circle cx="59" cy="40" r="2.4" fill="#222"/>
<path d="M38 66 Q50 72 62 66" stroke="#b8320f" stroke-width="2.5" fill="none"/>${HL(40,54,10,5,-15)}${HL(16,20,4,2.5,-30)}`,
drum:`<g fill="url(#gBone)" ${O}><path d="M60 64 L80 84 L74 90 L54 70Z"/><circle cx="82" cy="92" r="6"/><circle cx="88" cy="84" r="6"/></g>
<path d="M14 40 C12 14 50 6 64 30 C74 48 72 62 62 70 C48 82 18 72 14 40Z" fill="url(#gDrum)" ${O}/>
<g stroke="#b85a1c" stroke-width="2" fill="none" opacity=".7"><path d="M24 30 q4 -3 8 0"/><path d="M40 22 q4 -3 8 0"/><path d="M30 50 q4 -3 8 0"/><path d="M50 44 q4 -3 8 0"/><path d="M44 62 q4 -3 8 0"/></g>${HL(30,24,9,5,-30)}`,
egg:`<path d="M34 30 C10 46 14 92 52 90 C80 88 90 66 74 48 C62 36 48 32 34 30Z" fill="url(#gEgg)" ${O}/>
<path d="M22 24 L32 20 L36 10 L42 20 L52 22 L44 30 L44 40 L34 34 L24 38 L28 30Z" fill="#4f8a2b" ${O}/><path d="M36 12 L32 2" stroke="#4f8a2b" stroke-width="5" stroke-linecap="round"/>
<path d="M28 52 Q30 74 48 80" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>`,
dump:`<path d="M8 64 C14 22 86 22 92 64 Q50 76 8 64Z" fill="url(#gDump)" ${O}/>
<g stroke="#c98d12" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M24 40 q4 4 2 10"/><path d="M36 32 q4 5 2 11"/><path d="M50 29 q4 5 2 12"/><path d="M64 32 q4 5 2 11"/><path d="M76 40 q4 4 2 10"/></g>${HL(36,50,12,5,-10)}`,
pork:`<path d="M18 28 L72 28 Q86 50 72 76 L18 76 Q8 52 18 28Z" fill="url(#gPork)" ${O}/>
<ellipse cx="72" cy="52" rx="13" ry="24" fill="#f9c4c0" ${O}/>
<path d="M72 52 m-2 0 a3 5 0 1 1 5 2 a6 10 0 1 1 -10 -4 a9 15 0 1 1 15 6" stroke="#e06e6e" stroke-width="2.8" fill="none"/>${HL(36,34,16,3)}`,
shrimp:`<path d="M30 28 A26 26 0 1 0 74 36" stroke="#5b2c0f" stroke-width="26" fill="none" stroke-linecap="round"/>
<path d="M30 28 A26 26 0 1 0 74 36" stroke="#f7743f" stroke-width="20" fill="none" stroke-linecap="round"/>
<path d="M30 28 A26 26 0 1 0 74 36" stroke="#ffc4a4" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-3 -3)"/>
<g stroke="#c9461c" stroke-width="2.5"><path d="M24 44 L38 48"/><path d="M26 62 L40 58"/><path d="M40 76 L46 64"/><path d="M60 78 L56 66"/><path d="M76 66 L64 60"/></g>
<path d="M74 36 L90 22 L94 40 Z" fill="#ff7d4a" ${O}/><circle cx="31" cy="25" r="3" fill="#222"/><path d="M26 22 Q14 8 4 10" stroke="#d94a1e" stroke-width="2" fill="none"/>${HL(24,52,3,7,10)}`,
corn:`<path d="M30 94 C12 70 18 40 34 30 L46 82Z" fill="url(#gHusk)" ${O}/>
<ellipse cx="50" cy="46" rx="20" ry="40" fill="url(#pCorn)" ${O}/>
<path d="M70 94 C88 70 82 40 66 30 L54 82Z" fill="url(#gHusk)" ${O}/>${HL(42,30,4,14,0)}`,
mush:`<path d="M38 48 L35 86 Q50 94 65 86 L62 48Z" fill="url(#gMStem)" ${O}/>
<path d="M10 52 C10 12 90 12 90 52 Q50 62 10 52Z" fill="url(#gCap)" ${O}/>
<g fill="#fff3e0" opacity=".85"><circle cx="34" cy="30" r="4"/><circle cx="58" cy="24" r="3"/><circle cx="72" cy="38" r="3.5"/></g>${HL(30,26,10,5,-25)}`,
fish:`<path d="M12 36 Q16 18 50 20 Q84 16 88 38 Q94 70 70 80 Q40 88 18 76 Q6 60 12 36Z" fill="url(#gFish)" ${O}/>
<g stroke="#e3a283" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M28 28 Q20 50 30 72"/><path d="M42 26 Q34 50 44 78"/><path d="M58 24 Q50 50 60 78"/><path d="M74 28 Q66 50 76 72"/></g>${HL(36,32,8,4,-10)}`,
rib:`<path d="M24 30 L80 22 Q92 24 90 40 L88 66 Q86 78 74 78 L24 74 Q14 52 24 30Z" fill="url(#gRib)" ${O}/>
<ellipse cx="22" cy="52" rx="10" ry="16" fill="url(#gBone)" ${O}/><ellipse cx="22" cy="52" rx="4" ry="7" fill="#d8b98a"/>
<g stroke="#f0b070" stroke-width="2.5" opacity=".7" fill="none" stroke-linecap="round"><path d="M40 34 L76 30"/><path d="M44 62 L80 60"/></g>${HL(58,36,14,3,-5)}`,
leaf:`<path d="M14 86 C4 44 44 8 88 12 C92 54 60 90 14 86Z" fill="url(#gLeaf)" ${O}/>
<g stroke="#cfeab0" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M16 84 Q50 50 84 16"/><path d="M34 64 L30 44"/><path d="M48 50 L44 30"/><path d="M62 36 L60 22"/><path d="M40 58 L60 62"/><path d="M54 44 L74 46"/></g>${HL(40,34,10,4,-40)}`
};
const GR={};DEFS.replace(/<(radialGradient|linearGradient|pattern) id="(\w+)"[\s\S]*?<\/\1>/g,(m,a,id)=>{GR[id]=m});
let NID=0;
function wrap(vb,body){
 const ids=new Set(),add=str=>str.replace(/url\(#(\w+)\)/g,(m,id)=>{if(!ids.has(id)&&GR[id]){ids.add(id);add(GR[id])}});
 add(body);const n=++NID;let d=[...ids].map(id=>GR[id]).join('');
 const fix=x=>x.replace(/id="(\w+)"/g,'id="$1_'+n+'"').replace(/url\(#(\w+)\)/g,'url(#$1_'+n+')');
 return `<svg viewBox="${vb}"><defs>${fix(d)}</defs>${fix(body)}</svg>`;
}
const svg=t=>wrap('0 0 100 100',ART[t]);
const POT=(soup,lock)=>wrap('0 0 140 110',`
<rect x="18" y="80" width="104" height="26" rx="6" fill="#3d3d3d" stroke="#1e1e1e" stroke-width="3"/><rect x="26" y="86" width="88" height="8" rx="3" fill="#222"/>
<g fill="url(#gFire)"><path d="M40 92 q4 -12 8 0 z"/><path d="M58 92 q5 -15 10 0 z"/><path d="M78 92 q5 -15 10 0 z"/><path d="M96 92 q4 -12 8 0 z"/></g>
<rect x="2" y="40" width="22" height="12" rx="6" fill="url(#gSteel)" stroke="#333" stroke-width="2.5"/><rect x="116" y="40" width="22" height="12" rx="6" fill="url(#gSteel)" stroke="#333" stroke-width="2.5"/>
<path d="M16 44 L22 80 Q70 92 118 80 L124 44Z" fill="url(#gSteel)" stroke="#333" stroke-width="3"/>
<ellipse cx="70" cy="44" rx="56" ry="24" fill="url(#gSteel)" stroke="#333" stroke-width="3"/>
${lock?`<ellipse cx="70" cy="40" rx="52" ry="22" fill="url(#gLid)" stroke="#444" stroke-width="2.5"/><ellipse cx="70" cy="22" rx="12" ry="6" fill="url(#gSteel)" stroke="#444" stroke-width="2.5"/>`
:`<ellipse cx="70" cy="45" rx="48" ry="19" fill="url(#${soup})"/>${soup==='gSoupR'?'<path d="M44 44 q8 -6 14 4 M80 38 q10 2 12 10" stroke="#b01d0e" stroke-width="4" fill="none" stroke-linecap="round"/>':'<g fill="#fff" opacity=".9"><circle cx="50" cy="42" r="4"/><circle cx="86" cy="48" r="3.5"/><circle cx="70" cy="36" r="3"/></g>'}`}
`);
