// 旅人を描く。p: {h頭身, s外形, e目, l手足, lw線, sh陰影, hat, main, acc, line, skin, dark, mode}
{
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const v=hex(h).map(c=>(c/=255)<=.03928?c/12.92:((c+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
let uid=0;
const ell=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
function charSVG(p,raw){
  const cx=190,gy=478,H=440,B=H/(1+.62/p.h),hu=B/p.h,top=gy-B,chin=top+hu,L=gy-chin;
  const line=p.line,main=p.main,acc=p.acc,skin=p.skin,lw=p.lw,id='c'+(++uid),lineMode=p.mode==='line';
  let defs='',out='',n=0;
  const hatchC=p.sh==='tone'?mix(line,'#ffffff',0):line;
  if(p.sh==='hatch')defs+=`<pattern id="${id}h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 2H8" stroke="${hatchC}" stroke-width="2.4"/></pattern>`;
  if(p.sh==='tone')defs+=`<pattern id="${id}h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="2.3" fill="${hatchC}"/></pattern>`;
  if(p.sh==='soft')defs+=`<linearGradient id="${id}g" x1=".1" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".48"/></linearGradient>`;
  const st=lw?`stroke="${line}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"`:'';
  const part=(d,f,dx=hu*.13,noShade)=>{
    if(lineMode){out+=`<path d="${d}" fill="${p.under||'none'}" stroke="${f===acc?acc:main}" stroke-width="${lw||3}" stroke-linejoin="round"/>`;return}
    const k=id+'p'+(++n);
    if(p.sh==='none'||noShade){out+=`<path d="${d}" fill="${f}" ${st}${p.partFx?` filter="url(#${p.partFx})"`:''}/>`;return}
    if(p.sh==='soft'){out+=`<path d="${d}" fill="${f}" ${st}/><path d="${d}" fill="url(#${id}g)"/>`;return}
    defs+=`<clipPath id="${k}"><path d="${d}"/></clipPath>`;
    const s=p.sh==='cel'?`<path d="${d}" fill="${mix(f,p.dark,.42)}"/>`:`<path d="${d}" fill="${f}"/><path d="${d}" fill="url(#${id}h)"/>`;
    out+=`<g clip-path="url(#${k})">${s}<path d="${d}" fill="${f}" transform="translate(${-dx} ${-dx*.35})"/></g>${lw?`<path d="${d}" fill="none" ${st}/>`:''}`;
  };
  const stroke=(d,w,c)=>{ // 管の手足
    if(lineMode){out+=`<path d="${d}" fill="none" stroke="${main}" stroke-width="${lw||3}" stroke-linecap="round"/>`;return}
    if(lw)out+=`<path d="${d}" fill="none" stroke="${line}" stroke-width="${w+lw*2}" stroke-linecap="round" stroke-linejoin="round"/>`;
    out+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
  if(p.foe){const k=p.foe,ey=292;
    for(const x of[-1,1])part(ell(200+x*58,468,34,14),mix(k,p.dark,.4),4,1);
    for(const x of[-1,1])part(`M${200+x*56} 210Q${200+x*78} 130 ${200+x*128} 112Q${200+x*132} 176 ${200+x*98} 238Z`,mix(k,p.dark,.25),10);
    part(p.s==='q'?'M84 220Q84 176 128 176H272Q316 176 316 220V430Q316 466 280 466H120Q84 466 84 430Z':p.s==='l'?'M200 150C296 150 300 300 292 466Q262 440 238 466Q200 438 162 466Q138 440 108 466C100 300 104 150 200 150Z':'M200 160C300 160 340 290 336 400C334 452 290 466 200 466S66 452 64 400C60 290 100 160 200 160Z',k,34);
    if(lineMode)out+=`<circle cx="200" cy="${ey}" r="42" fill="none" stroke="${acc}" stroke-width="${lw||3}"/><circle cx="208" cy="${ey+4}" r="12" fill="${acc}"/>`;
    else{part(ell(200,ey,46,p.e==='slit'||p.e==='line'?26:46),p.eyeW||'#fff6e0',0,1);out+=`<circle cx="208" cy="${ey+4}" r="20" fill="${p.dark}"/><circle cx="201" cy="${ey-4}" r="6" fill="#fff"/>`;
      out+=`<path d="M150 384Q200 ${p.s==='r'?420:396} 250 384" fill="none" stroke="${p.dark}" stroke-width="7" stroke-linecap="round"/><path d="M176 392l8 18l10-14zM212 396l10 14l8-18z" fill="${p.eyeW||'#fff6e0'}"/>`}
    const bd=`<defs>${defs}</defs>${out}`;return raw?bd:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">${bd}</svg>`}
  const ws=Math.min(hu*(.24+.088*p.h),hu*.86)*({q:1.18,l:.84,t:.92}[p.s]||1);
  const lf={none:0,stub:.17,tube:.34,real:.4}[p.l];
  const by=gy-L*lf-(p.l==='none'?2:0), wb={t:Math.max(ws*1.75,L*.36),r:ws*1.45,q:ws*1.2,l:ws*1.18}[p.s];
  const sy=chin+hu*.02, legC=mix(main,p.dark,.55), aw=Math.max(9,Math.min(hu*.2,26));
  // 髪（後ろ）
  const hrx=hu*.5*({r:1.1,q:1.02,t:1,l:.86}[p.s]),hry=hu*.5,hy=top+hry,hair=p.hair||mix(line,main,.25);
  if(p.hat==='none'&&(p.e!=='none'||p.hair)||p.hat==='cap'||p.hat==='bow')part(ell(cx,hy-hu*.02,hrx*1.12,hry*1.1),hair,hu*.1);
  if(p.hat==='hood')part(`M${cx-hrx*1.3} ${chin+hu*.18}C${cx-hrx*1.45} ${top-hu*.05} ${cx-hrx*.4} ${top-hu*.28} ${cx} ${top-hu*.3}C${cx+hrx*.6} ${top-hu*.22} ${cx+hrx*1.4} ${top+hu*.1} ${cx+hrx*1.3} ${chin+hu*.18}Z`,mix(main,p.dark,.3));
  // 脚
  const lx=wb*(p.h>5?.42:.46);
  if(p.l==='stub')for(const k of[-1,1])part(ell(cx+k*lx,gy-L*.05,Math.max(16,hu*.17),Math.max(11,L*.09)),legC,5);
  if(p.l==='tube')for(const k of[-1,1]){stroke(`M${cx+k*lx*.8} ${by-10}Q${cx+k*lx*1.25} ${(by+gy)/2} ${cx+k*lx} ${gy-14}`,aw*.62,legC);part(ell(cx+k*(lx+hu*.06),gy-11,hu*.2,hu*.115),p.shoe||acc,5)}
  if(p.l==='real')for(const k of[-1,1]){const w=Math.max(9,hu*.17);part(`M${cx+k*lx-w} ${by-14}L${cx+k*lx+w} ${by-14}L${cx+k*lx*1.05+w*.72} ${gy-14}L${cx+k*lx*1.05+w*.72+(k>0?w*.9:w*.1)} ${gy}L${cx+k*lx*1.05-w*.72-(k<0?w*.9:w*.1)} ${gy}L${cx+k*lx*1.05-w*.72} ${gy-14}Z`,legC,w*.5)}
  // 奥の腕
  const hx=cx+ws+Math.max(L*.2,hu*.26),hyy=chin+L*(p.h>4?.36:.42);
  if(p.l!=='none'){const lxh=cx-ws-Math.max(L*.1,hu*.16),lyh=chin+L*(p.h>4?.52:.5);stroke(`M${cx-ws*.8} ${sy+aw*.9}Q${cx-ws*1.5} ${chin+L*.26} ${lxh} ${lyh}`,aw,p.sleeve||mix(main,p.dark,.22));part(ell(lxh,lyh,aw*.68,aw*.68),p.glove||skin,3)}
  // 外套
  const bulge={r:.34,q:0,t:.02,l:.05}[p.s],r=Math.min(ws*.45,28);
  const cloak=p.s==='q'?`M${cx-ws+r} ${sy}H${cx+ws-r}Q${cx+ws} ${sy} ${cx+ws*1.02} ${sy+r}L${cx+wb} ${by}H${cx-wb}L${cx-ws*1.02} ${sy+r}Q${cx-ws} ${sy} ${cx-ws+r} ${sy}Z`
    :`M${cx-ws*.55} ${sy}H${cx+ws*.55}C${cx+ws*(1.1+bulge)} ${sy+L*.08} ${cx+wb*(1+bulge)} ${by-L*.3} ${cx+wb} ${by}Q${cx+wb*.5} ${by+L*.055} ${cx} ${by+L*.02}Q${cx-wb*.5} ${by-L*.02} ${cx-wb} ${by}C${cx-wb*(1+bulge)} ${by-L*.3} ${cx-ws*(1.1+bulge)} ${sy+L*.08} ${cx-ws*.55} ${sy}Z`;
  part(cloak,main,ws*.42);
  if(!lineMode&&p.fold!==0)out+=`<path d="M${cx+ws*.12} ${sy+L*.16}Q${cx+wb*.1} ${(sy+by)/2} ${cx+wb*.22} ${by-4}" fill="none" stroke="${lw?line:mix(main,p.dark,.4)}" stroke-width="${lw?Math.max(1.5,lw*.6):3}" stroke-linecap="round"/>`;
  if(p.facets)for(const[a,b]of[[-.5,.2],[.45,.35],[-.1,.62]])part(`M${cx+wb*a} ${sy+(by-sy)*b}l${ws*.32} ${L*.11}l${-ws*.32} ${L*.13}l${-ws*.32} ${-L*.13}Z`,a>0?p.col1:acc,0,1);
  if(p.num&&!lineMode)out+=`<text x="${cx}" y="${sy+(by-sy)*.62}" text-anchor="middle" font-family="Arial Narrow,Arial" font-weight="900" font-size="${ws*1.15}" fill="${acc}">${p.num}</text>`;
  // 手前の腕と灯り
  if(p.l!=='none'){stroke(`M${cx+ws*.8} ${sy+aw*.9}Q${cx+ws*1.35} ${chin+L*.34} ${hx} ${hyy}`,aw,p.sleeve||main);}
  const k=Math.max(20,Math.min(hu*.24,34)),ly=hyy+k*.7;
  if(p.lantern!==0){
    if(!lineMode&&p.glowLamp!==0){defs+=`<radialGradient id="${id}l"><stop offset="0" stop-color="${acc}" stop-opacity=".55"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>`;out+=`<circle cx="${hx}" cy="${ly+k*.6}" r="${k*2.6}" fill="url(#${id}l)"/>`}
    const lc=lineMode?main:lw?line:p.dark;
    out+=`<path d="M${hx} ${hyy-2}V${ly}" stroke="${lc}" stroke-width="${Math.max(2.5,lw*.7)}"/>`;
    part(`M${hx-k*.55} ${ly}h${k*1.1}l${k*.18} ${k*1.3}h${-k*1.46}Z`,acc,0,1);
    out+=`<path d="M${hx-k*.75} ${ly}h${k*1.5}M${hx-k*.85} ${ly+k*1.34}h${k*1.7}" stroke="${lc}" stroke-width="${Math.max(4,lw)}" stroke-linecap="round"/>`}
  if(p.l!=='none')part(ell(hx,hyy,aw*.72,aw*.72),p.glove||skin,3);else if(p.lantern!==0)stroke(`M${cx+ws*.7} ${sy+(by-sy)*.3}L${hx} ${hyy}`,Math.max(4,aw*.3),p.lw?line:mix(main,p.dark,.3));
  // 頭
  const head=p.s==='q'?`M${cx-hrx} ${top+hry*.5}Q${cx-hrx} ${top} ${cx-hrx*.5} ${top}H${cx+hrx*.5}Q${cx+hrx} ${top} ${cx+hrx} ${top+hry*.5}V${chin-hry*.55}Q${cx+hrx} ${chin} ${cx+hrx*.45} ${chin}H${cx-hrx*.45}Q${cx-hrx} ${chin} ${cx-hrx} ${chin-hry*.55}Z`
    :p.s==='l'||p.h>4.5?`M${cx-hrx*.92} ${hy-hry*.2}C${cx-hrx*.92} ${top-hu*.02} ${cx+hrx*.92} ${top-hu*.02} ${cx+hrx*.92} ${hy-hry*.2}C${cx+hrx*.92} ${hy+hry*.55} ${cx+hrx*.4} ${chin} ${cx} ${chin}C${cx-hrx*.4} ${chin} ${cx-hrx*.92} ${hy+hry*.55} ${cx-hrx*.92} ${hy-hry*.2}Z`:ell(cx,hy,hrx,hry);
  part(head,p.faceC||skin,hu*.1);
  // 首巻き
  part(`M${cx-ws*.72} ${chin-hu*.03}Q${cx} ${chin+hu*.16} ${cx+ws*.72} ${chin-hu*.03}L${cx+ws*.78} ${chin+hu*.13}Q${cx} ${chin+hu*.36} ${cx-ws*.78} ${chin+hu*.13}Z`,acc,0,1);
  part(`M${cx-ws*.6} ${chin+hu*.08}C${cx-ws*1.3} ${chin+hu*.05} ${cx-ws*1.5} ${chin+hu*.4} ${cx-ws*2.05-hu*.1} ${chin+hu*.24}L${cx-ws*1.85-hu*.1} ${chin+hu*.52}C${cx-ws*1.3} ${chin+hu*.6} ${cx-ws*1.1} ${chin+hu*.3} ${cx-ws*.5} ${chin+hu*.24}Z`,acc,0,1);
  // 顔
  const ey=top+hu*.6,ex=hu*.19,es=hu*.06,ec=p.eyeC||(lineMode?main:line),W=p.white||'#ffffff';let f='';
  for(const s of[-1,1]){const x=cx+s*ex;f+=({
    dot:`<circle cx="${x}" cy="${ey}" r="${es*.85}" fill="${ec}"/>`,
    bean:`<ellipse cx="${x}" cy="${ey}" rx="${es*.8}" ry="${es*1.7}" fill="${ec}"/><circle cx="${x-es*.2}" cy="${ey-es*.7}" r="${es*.35}" fill="${W}"/>`,
    round:`<ellipse cx="${x}" cy="${ey}" rx="${es*1.8}" ry="${es*2.1}" fill="${W}" stroke="${ec}" stroke-width="${Math.max(2,es*.35)}"/><circle cx="${x+es*.4}" cy="${ey+es*.2}" r="${es*.95}" fill="${ec}"/>`,
    big:`<path d="M${x-es*1.7} ${ey-es*1.3}Q${x} ${ey-es*2.9} ${x+es*1.7} ${ey-es*1.3}" fill="none" stroke="${ec}" stroke-width="${es*.7}"/><ellipse cx="${x}" cy="${ey}" rx="${es*1.25}" ry="${es*1.95}" fill="${p.iris||main}"/><ellipse cx="${x}" cy="${ey-es*.4}" rx="${es*.8}" ry="${es*1.1}" fill="${ec}"/><circle cx="${x-es*.45}" cy="${ey-es*.8}" r="${es*.5}" fill="${W}"/><circle cx="${x+es*.5}" cy="${ey+es*.8}" r="${es*.25}" fill="${W}"/>`,
    pie:`<ellipse cx="${x}" cy="${ey-es}" rx="${es*1.5}" ry="${es*2.8}" fill="${W}" stroke="${ec}" stroke-width="${es*.35}"/><path d="M${x} ${ey-es*.4}L${x+es*1.1} ${ey-es*1.5}A${es*1.1} ${es*1.8} 0 1 1 ${x+es*1.1} ${ey+es*.4}Z" fill="${ec}"/>`,
    slit:`<path d="M${x-es*1.5} ${ey+s*es*.35}L${x+es*1.5} ${ey-s*es*.35}" stroke="${ec}" stroke-width="${es*.8}" stroke-linecap="round"/><path d="M${x-es*1.7} ${ey-es*1.6+s*es*.5}L${x+es*1.7} ${ey-es*1.6-s*es*.5}" stroke="${ec}" stroke-width="${es*.6}"/>`,
    glow:`<ellipse cx="${x}" cy="${ey}" rx="${es*1.3}" ry="${es*.8}" fill="${p.glowC||acc}"/>`,
    hollow:`<circle cx="${x}" cy="${ey}" r="${es*2}" fill="${ec}"/><circle cx="${x}" cy="${ey+es*.3}" r="${es*.45}" fill="${W}"/>`,
    line:`<path d="M${x-es*1.3} ${ey}Q${x} ${ey+es*1.1} ${x+es*1.3} ${ey}" fill="none" stroke="${ec}" stroke-width="${es*.6}" stroke-linecap="round"/>`,
    none:'',visor:''}[p.e])}
  if(p.e==='visor')f=`<path d="${ell(cx,hy+hu*.03,hrx*.78,hry*.62)}" fill="${mix(p.dark,main,.12)}"/><path d="M${cx-hrx*.5} ${hy-hry*.12}Q${cx-hrx*.3} ${hy-hry*.42} ${cx+hrx*.1} ${hy-hry*.42}" fill="none" stroke="${acc}" stroke-width="${es*.9}" stroke-linecap="round"/>`;
  if(p.e==='glow'&&!lineMode)f=`<path d="${ell(cx,hy+hu*.08,hrx*.86,hry*.8)}" fill="${p.dark}"/>`+f;
  if(!['none','visor','glow'].includes(p.e)){const my=top+hu*.8;f+=p.e==='pie'||p.mouth==='open'?`<path d="M${cx-hu*.14} ${my-hu*.03}Q${cx} ${my+hu*.2} ${cx+hu*.14} ${my-hu*.03}Z" fill="${ec}"/>`:p.e==='hollow'?`<path d="M${cx-hu*.12} ${my}h${hu*.24}M${cx-hu*.06} ${my-4}v8M${cx} ${my-4}v8M${cx+hu*.06} ${my-4}v8" stroke="${ec}" stroke-width="2.5"/>`:`<path d="M${cx-hu*.055} ${my}Q${cx} ${my+hu*(p.e==='slit'?.01:.05)} ${cx+hu*.055} ${my}" fill="none" stroke="${ec}" stroke-width="${Math.max(2,es*.4)}" stroke-linecap="round"/>`}
  if(p.cheek)for(const s of[-1,1])f+=`<ellipse cx="${cx+s*hu*.31}" cy="${top+hu*.73}" rx="${hu*.075}" ry="${hu*.045}" fill="${p.cheek}"/>`;
  out+=f;
  // かぶり物
  const bx=hrx*1.42,by2=top+hu*.3,hc=mix(main,p.dark,.12);
  const hats={
   cone(){part(`M${cx-hrx*.92} ${by2}C${cx-hrx*.75} ${top-hu*.05} ${cx-hu*.12} ${top-hu*.3} ${cx-hu*.46} ${top-hu*.56}C${cx+hu*.12} ${top-hu*.62} ${cx+hrx*.72} ${top-hu*.22} ${cx+hrx*.92} ${by2}Z`,hc);part(ell(cx,by2,bx,hu*.12),hc,hu*.1);part(`M${cx-hrx*.9} ${by2-hu*.05}Q${cx} ${by2+hu*.06} ${cx+hrx*.9} ${by2-hu*.05}L${cx+hrx*.82} ${by2-hu*.17}Q${cx} ${by2-hu*.06} ${cx-hrx*.82} ${by2-hu*.17}Z`,acc,0,1)},
   fedora(){part(`M${cx-hrx*.86} ${by2}C${cx-hrx*.86} ${top-hu*.2} ${cx-hrx*.5} ${top-hu*.34} ${cx} ${top-hu*.2}C${cx+hrx*.5} ${top-hu*.34} ${cx+hrx*.86} ${top-hu*.2} ${cx+hrx*.86} ${by2}Z`,hc);part(`M${cx-hrx*.87} ${by2}V${by2-hu*.14}Q${cx} ${by2-hu*.03} ${cx+hrx*.87} ${by2-hu*.14}V${by2}Z`,acc,0,1);part(`M${cx-bx*1.25} ${by2-hu*.04}Q${cx} ${by2+hu*.2} ${cx+bx*1.25} ${by2-hu*.04}Q${cx} ${by2+hu*.02} ${cx-bx*1.25} ${by2-hu*.04}Z`,hc,0)},
   top(){part(`M${cx-hrx*.72} ${by2}L${cx-hrx*.8} ${top-hu*.5}H${cx+hrx*.8}L${cx+hrx*.72} ${by2}Z`,hc);part(`M${cx-hrx*.73} ${by2}l${-hrx*.02} ${-hu*.14}H${cx+hrx*.75}L${cx+hrx*.73} ${by2}Z`,acc,0,1);part(ell(cx,by2,bx*.95,hu*.085),hc,0)},
   kasa(){part(`M${cx-bx*1.35} ${by2+hu*.14}Q${cx-hrx*.4} ${top-hu*.05} ${cx} ${top-hu*.3}Q${cx+hrx*.4} ${top-hu*.05} ${cx+bx*1.35} ${by2+hu*.14}Q${cx} ${by2+hu*.32} ${cx-bx*1.35} ${by2+hu*.14}Z`,p.kasa||hc)},
   straw(){part(`M${cx-hrx*.8} ${by2}C${cx-hrx*.8} ${top-hu*.3} ${cx+hrx*.8} ${top-hu*.3} ${cx+hrx*.8} ${by2}Z`,p.kasa||acc);part(`M${cx-hrx*.8} ${by2}v${-hu*.1}h${hrx*1.6}v${hu*.1}Z`,main,0,1);part(ell(cx,by2,bx*1.12,hu*.13),p.kasa||acc)},
   cap(){part(`M${cx-hrx*1.02} ${by2}C${cx-hrx*1.02} ${top-hu*.2} ${cx+hrx*1.02} ${top-hu*.2} ${cx+hrx*1.02} ${by2}Z`,hc);part(`M${cx-hrx*.2} ${by2}H${cx+hrx*1.55}Q${cx+hrx*1.2} ${by2+hu*.13} ${cx-hrx*.2} ${by2+hu*.07}Z`,acc,0,1)},
   helmet(){out+=`<path d="${ell(cx,hy,hrx*1.35,hry*1.3)}" fill="${lineMode?'none':'#ffffff'}" fill-opacity=".16" stroke="${lineMode?main:lw?line:mix(main,p.dark,.3)}" stroke-width="${Math.max(4,lw*2)}"/><path d="M${cx-hrx*.95} ${hy-hry*.45}Q${cx-hrx*.6} ${hy-hry*1.05} ${cx} ${hy-hry*1.08}" stroke="#fff" stroke-width="${hu*.05}" stroke-linecap="round" fill="none" opacity=".8"/>`},
   leaf(){part(`M${cx} ${top+4}C${cx-hu*.05} ${top-hu*.3} ${cx-hu*.35} ${top-hu*.36} ${cx-hu*.42} ${top-hu*.3}C${cx-hu*.36} ${top-hu*.08} ${cx-hu*.14} ${top-hu*.04} ${cx} ${top+4}Z`,acc,0,1);part(`M${cx} ${top+4}C${cx+hu*.03} ${top-hu*.22} ${cx+hu*.24} ${top-hu*.3} ${cx+hu*.36} ${top-hu*.24}C${cx+hu*.28} ${top-hu*.04} ${cx+hu*.12} ${top-hu*.02} ${cx} ${top+4}Z`,acc,0,1)},
   hood(){}, bow(){hats.none()},
   none(){if(p.e==='none'&&!p.hair)return;const a=hu*.36;part(`M${cx-hrx*1.1} ${hy+hu*.06}C${cx-hrx*1.25} ${top-hu*.16} ${cx+hrx*1.25} ${top-hu*.18} ${cx+hrx*1.1} ${hy+hu*.08}L${cx+hrx*.72} ${top+a*.75}L${cx+hrx*.42} ${top+a*1.25}L${cx+hrx*.1} ${top+a*.72}L${cx-hrx*.22} ${top+a*1.3}L${cx-hrx*.5} ${top+a*.78}L${cx-hrx*.82} ${top+a*1.35}Z`,hair,hu*.08)}};
  (hats[p.hat]||hats.cone)();
  const body=`<defs>${defs}</defs>${out}`;
  return raw?body:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" role="img">${body}</svg>`;
}
const HAT={noir:'fedora',west:'fedora',card:'fedora',space:'helmet',sea:'helmet',steam:'top',rubber:'top',school:'none',anime:'none',manga:'none',cutout:'none',dash:'none',phone:'none',tv:'none',horror:'none',vhs:'none',hyper:'none',oil:'fedora',sports:'cap',tact:'cap',docs:'cap',comic:'cap',post:'hood',cyber:'hood',darkf:'hood',real:'hood',vapor:'top',sumi:'kasa',ukiyoe:'kasa',showa:'straw',kawaii:'leaf'};
// 型のデータから描画の設定を作る
function charParams(t,d,over={}){
  const c=t.col,s=[...c].sort((a,b)=>lum(a)-lum(b)),dark=lum(s[0])<.06?s[0]:mix(s[0],'#000000',.65);
  const p={h:d.h,s:d.s,e:d.e,l:d.l,lw:d.lw,sh:d.sh,hat:HAT[t.id]||'cone',main:c[2],acc:c[3],line:dark,dark,skin:'#f2cba8'};
  const X={
   dot8:{line:'#000000',skin:'#fcb890',eyeC:'#000000',fold:0,glowLamp:0},dot16:{skin:'#f8c8a0'},lcd4:{main:'#306230',acc:'#8bac0f',skin:'#9bbc0f',line:'#0f380f',dark:'#0f380f',glowLamp:0,eyeC:'#0f380f'},
   onebit:{main:'#f2efe0',acc:'#f2efe0',skin:'#f2efe0',line:'#1a1a16',glowC:'#f2efe0',glowLamp:0},hd2d:{skin:'#e8b890'},
   vector:{mode:'line',main:'#33ff88',acc:'#ff4466',lantern:1},neon:{mode:'line',main:'#00e5ff',acc:'#ff2bd6',l:'none'},
   sumi:{main:'#3a3836',acc:'#c8321f',skin:'#f4f1e8',kasa:'#1c1b1a',glowLamp:0},ukiyoe:{main:'#2f5d7c',acc:'#c2452d',skin:'#f0dfb8',kasa:'#e0a030',glowLamp:0},
   rubber:{main:'#3a352e',acc:'#b8402c',skin:'#efe6d0',glove:'#f7f0de',faceC:'#efe6d0',glowLamp:0,fold:0,line:'#1f1c18',lw:5},doodle:{main:'#8fb4ea',acc:'#f28a7c',skin:'#fdfcf5',line:'#2b4fa8',glowLamp:0},
   gothic:{main:'#5b5358',skin:'#ded4c0',line:'#2a2527',glowLamp:0},oil:{main:'#8a4a30',skin:'#d9a27c'},comic:{main:'#e8302c',acc:'#3aa0e8',skin:'#f6c08c',glowLamp:0},
   manga:{main:'#ffffff',acc:'#111111',skin:'#ffffff',hair:'#111111',iris:'#777777',glowLamp:0},anime:{hair:'#f29bb0',iris:'#3f7fd8',main:'#ffffff',acc:'#e85a7a',line:'#5a4a6a',dark:'#4a5a9a',skin:'#fde3cf',sleeve:'#ffffff'},
   paper:{partFx:'ps',cheek:'#f0a08c'},yarn:{},stained:{facets:1,col1:'#2f6bb0',line:'#0b0818',eyeC:'#0b0818',skin:'#f7d9a8',fold:0,h:3.4},
   flat:{skin:'#f6d3b8',faceC:'#f6d3b8'},geo:{lantern:0},iso:{skin:'#f7e6d4',main:'#5b6fb5',lantern:1},pop:{hair:'#19e3b1',mouth:'open',main:'#ff3d8b',acc:'#19e3b1',shoe:'#6a35ff',glowLamp:0},
   cutout:{main:'#111111',acc:'#ffffff',hair:'#111111',skin:'#ffffff',sleeve:'#111111',lantern:1,line:'#000000',glowLamp:0,fold:0},candy:{hat:'cone',mouth:'open',cheek:'#ff9ab0',main:'#ff4f8d'},hyper:{skin:'#ff6b4a',faceC:'#ff6b4a',lantern:0},
   kawaii:{skin:'#fff8ee',main:'#f7b3a4',acc:'#a8cf8e',cheek:'#f7a9a0',line:'#6b4f4a'},blue:{mode:'line',main:'#ffffff',acc:'#ffd34d'},
   darkf:{main:'#7a6c5e',acc:'#d08a3c',skin:'#2a2622'},royal:{main:'#c8342e'},cyber:{main:'#3a2b6a',acc:'#23e6e0',glowC:'#ff2e88',line:'#07081a'},space:{main:'#e8edf2',acc:'#ff7a1a',line:'#16243a',glove:'#c9d3de',sleeve:'#dbe3ea'},
   post:{main:'#a0633f',acc:'#e0b040',skin:'#c99a70'},steam:{main:'#8a5a30',acc:'#4fa39a'},horror:{main:'#5c5f58',acc:'#7d2a26',skin:'#b9b39c',hair:'#151816',lantern:0},vhs:{main:'#46565a',acc:'#5a6a6c',skin:'#7a8a88',hair:'#20282a',lantern:0},
   noir:{main:'#1a1a1c',acc:'#b3202a',skin:'#4a4a4c',line:'#0e0e10'},cozy:{cheek:'#ef9a7a',main:'#5f8f5a',acc:'#f0803c'},vapor:{main:'#f6d9f2',acc:'#01cdfe',skin:'#fbeaf8',dark:'#6a2f9a'},
   school:{main:'#2b3f68',hair:'#3a2c2c',acc:'#ff9a4a',iris:'#3f8fd0',skin:'#fbdcc4',lantern:0,line:'#2b3f58'},west:{main:'#6a3a26',acc:'#c8452e',skin:'#d99a6a',glowLamp:0},
   sea:{main:'#ff8a5c',dark:'#062436'},dream:{main:'#3a2f7a',skin:'#ffe9c8',acc:'#ffe45c'},showa:{main:'#2c4a6e',acc:'#d8392b',kasa:'#e8c878',skin:'#e8ae80'},
   term:{},desk:{main:'#000080',acc:'#ffff66',skin:'#ffcc99',line:'#000000'},phone:{hair:'#4a3a3a',main:'#7fa8e8',cheek:'#f0a898',lantern:0},docs:{main:'#5a6250',acc:'#7a2f2a',skin:'#dcb898',lantern:0},
   tv:{main:'#2a52c8',acc:'#ffcf33',hair:'#1c1c3c',mouth:'open',glove:'#f6cda8',lantern:0},sports:{main:'#0b2a5c',acc:'#ffd400',num:'7',lantern:0,skin:'#d9a27c'},card:{main:'#20222a',acc:'#d8342c',skin:'#e8c4a0',line:'#0a0c10'},
   dash:{hair:'#3a3f46',main:'#1f5f8b',lantern:0},water:{cheek:'#f0a898',line:'#6a6f7a',main:'#dd8576',glowLamp:0},hibit:{main:'#ff5277',skin:'#ffd9c0'}}[t.id]||{};
  const q={...p,...X,...over};
  if(over.foe===true){const f={lcd4:'#306230',onebit:'#f2efe0',vector:'#ff4466',neon:'#ff2bd6',sumi:'#1c1b1a',rubber:'#5a5146',doodle:'#ffffff',manga:'#111111',cutout:'#111111',blue:'#ffffff',hyper:'#ffffff',vhs:'#3a4a4c',horror:'#20262a',term:'#ff8a4d',typo:'#000000',flat:'#5a3a5c',geo:'#e6332a',noir:'#1c1c1f',kawaii:'#b9d8ee',darkf:'#4a3f3a',dot8:'#00a800',stained:'#2f6bb0'}[t.id];
    q.foe=f||mix(c[1],dark,lum(c[1])>.5?.45:.12);if(t.id==='lcd4')q.eyeW='#9bbc0f';if(t.id==='onebit')q.eyeW='#1a1a16';if(q.mode==='line')q.main=q.foe,q.acc=c[3]===q.foe?c[2]:c[3]}
  return q;
}
window.TM={charSVG,charParams,mix,lum,HAT};
}
