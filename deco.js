// UIの中のデザイン: 中の模様(FILL)と飾り(ORN)。どちらも background の層として重ねる
{
const U=(s,w,h,vb)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='${vb||`0 0 ${w} ${h}`}' preserveAspectRatio='none'>${s}</svg>`)}")`;
const tile=(n,s=44)=>`var(--t-${n}) 0 0/${s}u ${s}u`;
// c=線の色 a=地の色
const FILL={
 none:()=>[],
 grad:()=>['linear-gradient(#ffffff38,#ffffff00 45%,#00000038)'],
 gloss:()=>['linear-gradient(#ffffffa8,#ffffff30 46%,#ffffff00 47%,#00000014)'],
 paper:()=>[tile('paper'),'radial-gradient(ellipse at 50% 45%,#ffffff2e,#ffffff00 60%,#5a3a1426)'],
 parch:()=>[tile('stone',60),'radial-gradient(ellipse at 50% 50%,#ffffff33 20%,#7a4a1a00 60%,#5a2f0c70)'],
 wood:()=>[tile('wood',52),'linear-gradient(#ffffff26,#0000 30%,#00000033)'],
 stone:()=>[tile('stone'),'linear-gradient(160deg,#ffffff24,#0000 40%,#00000055)'],
 metal:()=>[tile('metal',50),'linear-gradient(#ffffff55,#ffffff00 22%,#00000030 60%,#ffffff22 80%,#00000040)'],
 cloth:()=>[tile('cloth',30),'radial-gradient(ellipse,#ffffff1f,#0000 65%,#00000026)'],
 leather:()=>[tile('leather',36),'radial-gradient(ellipse,#ffffff24,#0000 60%,#00000059)'],
 felt:()=>[tile('felt',34),'radial-gradient(ellipse,#ffffff1f,#0000 60%,#00000040)'],
 canvas:()=>[tile('canvas',30),'linear-gradient(120deg,#ffffff1a,#0000 50%,#00000033)'],
 water:()=>[tile('water',90),'radial-gradient(ellipse at 20% 20%,#ffffff55,#0000 50%)'],
 dots:c=>[`radial-gradient(circle,${c}20 28%,#0000 32%) 0 0/3.200u 3.200u`],
 tone:c=>[`linear-gradient(105deg,${'#0000'} 55%,var(--solid,#fff) 0) ,radial-gradient(circle,${c}55 30%,#0000 34%) 0 0/2.400u 2.400u`.split(' ,')[1]],
 stripe:c=>[`repeating-linear-gradient(125deg,${c}16 0 3u,#0000 3u 6u)`,'linear-gradient(#ffffff22,#0000 50%,#0000001f)'],
 grid:c=>[`linear-gradient(${c}2b .2u,#0000 .2u) 0 0/4u 4u`,`linear-gradient(90deg,${c}2b .2u,#0000 .2u) 0 0/4u 4u`],
 rule:c=>[`linear-gradient(#0000 calc(100% - .25u),${c}45 0) 0 1u/100% 7u`],
 scan:c=>[`repeating-linear-gradient(${c}1c 0 .6u,#0000 .6u 1.5u)`,'radial-gradient(ellipse,#ffffff14,#0000 60%,#00000055)'],
 check:c=>[`conic-gradient(${c}1f 25%,#0000 0 50%,${c}1f 0 75%,#0000 0) 0 0/6u 6u`],
 dither:c=>[`conic-gradient(${c}40 25%,#0000 0 50%,${c}40 0 75%,#0000 0) 0 100%/1.200u 1.200u`].map(x=>x),
 wave:c=>[`${U(`<g fill='none' stroke='${c}' stroke-opacity='.2' stroke-width='1.300'><circle cx='20' cy='20' r='19'/><circle cx='20' cy='20' r='13'/><circle cx='20' cy='20' r='7'/><circle cx='0' cy='30' r='19' /><circle cx='40' cy='30' r='19'/></g>`,40,20)} 0 0/10u 5u`],
 damask:c=>[`${U(`<g fill='${c}' fill-opacity='.17'><path d='M20 3c5 6 5 10 0 15c-5-5-5-9 0-15zM20 37c5-6 5-10 0-15c-5 5-5 9 0 15zM3 20c6-5 10-5 15 0c-5 5-9 5-15 0zM37 20c-6-5-10-5-15 0c5 5 9 5 15 0z'/><circle cx='0' cy='0' r='4'/><circle cx='40' cy='0' r='4'/><circle cx='0' cy='40' r='4'/><circle cx='40' cy='40' r='4'/></g>`,40,40)} 0 0/11u 11u`,'linear-gradient(#ffffff30,#0000 40%,#00000040)'],
 star:c=>[`${U(`<g fill='${c}'><circle cx='6' cy='9' r='.8' opacity='.7'/><circle cx='24' cy='5' r='.5' opacity='.6'/><circle cx='34' cy='22' r='1' opacity='.6'/><circle cx='13' cy='29' r='.6' opacity='.8'/><circle cx='28' cy='36' r='.7' opacity='.5'/></g>`,40,40)} 0 0/22u 22u`,'linear-gradient(#ffffff14,#0000 60%,#ffffff1c)'],
 facet:c=>[`${U(`<g stroke='#0b0818' stroke-width='1.600'><path d='M0 0H30L16 22L0 14z' fill='#fff' fill-opacity='.2'/><path d='M30 0H60L46 18L16 22z' fill='${c}' fill-opacity='.24'/><path d='M60 0V30L46 18z' fill='#fff' fill-opacity='.1'/><path d='M0 14L16 22L10 60H0z' fill='${c}' fill-opacity='.13'/><path d='M16 22L46 18L40 60H10z' fill='#fff' fill-opacity='.06'/><path d='M46 18L60 30V60H40z' fill='#000' fill-opacity='.22'/></g>`,60,60)} 0 0/100% 100%`],
 circuit:c=>[`${U(`<g fill='none' stroke='${c}' stroke-opacity='.2' stroke-width='1'><path d='M0 10H14L20 16H40M0 30H8L16 38V40M26 0V6L34 14V40'/><circle cx='20' cy='16' r='1.800'/><circle cx='8' cy='30' r='1.800'/></g>`,40,40)} 0 0/18u 18u`,`repeating-linear-gradient(${c}12 0 .5u,#0000 .5u 1.400u)`]};
// 四隅の飾り。左上を描いて回す
const four=(d,s,vb=24)=>[[0,'0 0'],[90,'100% 0'],[180,'100% 100%'],[270,'0 100%']].map(([r,p])=>`${U(`<g transform='rotate(${r} ${vb/2} ${vb/2})'>${d}</g>`,vb,vb)} ${p}/${s}u ${s}u no-repeat`);
const one=(d,vb,pos,w,h)=>`${U(d,...vb)} ${pos}/${w}u ${h}u no-repeat`,P=(d,c,w=1.4,x='')=>`<path d='${d}' fill='none' stroke='${c}' stroke-width='${w}' stroke-linecap='round' ${x}/>`;
const star=(x,y,r,c,o=1)=>`<path d='M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}' fill='${c}' opacity='${o}'/>`;
const FL=c=>P('M3 23C3 9 9 3 23 3',c,1.300)+P('M3 23c5 1 8-2 7-6s-6-3-4 0M23 3c1 5-2 8-6 7s-3-6 0-4',c,1.200)+`<circle cx='4.500' cy='4.500' r='1.700' fill='${c}'/>`;
const GEM=(c,a)=>one(`<path d='M2 7H15M33 7H46' stroke='${c}' stroke-width='1.200'/><path d='M24 1L31 7L24 13L17 7Z' fill='${a}' stroke='${c}' stroke-width='1.200'/><path d='M24 1L27 7L24 13' fill='#fff' fill-opacity='.45'/>`,[48,14],'50% .3u',18,5.2);
const ORN={
 none:()=>[],
 corner:c=>four(P('M3 15V3H15M6.500 21V6.500H21',c,1.3),6),
 flourish:c=>four(FL(c),8),
 thorn:c=>four(P('M2 23C4 11 11 4 23 2M5 14L1 11M11 7L8 2M17 4L19 9M4 19L9 20',c,1.4),9),
 bracket:c=>four(P('M2 10V2H10',c,2.4),4.500),
 rivet:c=>four(`<circle cx='7' cy='7' r='3.800' fill='${c}' stroke='#0008' stroke-width='1'/><circle cx='5.800' cy='5.800' r='1.300' fill='#fff' fill-opacity='.8'/><path d='M4.800 9.200l4.400-4.400' stroke='#0009' stroke-width='.8'/>`,6),
 pix:c=>four(`<path d='M0 0H9V3H6V6H3V9H0Z' fill='${c}'/><path d='M12 12h3v3h-3z' fill='${c}' opacity='.45'/>`,5.5),
 tape:(c,a)=>[one(`<path d='M3 5L45 2L46 12L2 14Z' fill='${a}' fill-opacity='.7'/><path d='M3 5l-1 2l2 2l-2 2v3M45 2l-1 3l2 2l-1 3l1 2' stroke='#0003' fill='none'/>`,[48,16],'50% -1u',22,6)],
 stitch:c=>[`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><rect x='3%' y='6%' width='94%' height='88%' rx='6' fill='none' stroke='${c}' stroke-width='1.500' stroke-dasharray='6 4'/></svg>`)}") 0 0/100% 100% no-repeat`],
 slash:(c,a)=>[`linear-gradient(115deg,#0000 calc(100% - 13u),${a} calc(100% - 12.8u) calc(100% - 9u),#0000 calc(100% - 8.800u) calc(100% - 7u),${c}88 calc(100% - 6.800u) calc(100% - 5u),#0000 calc(100% - 4.800u))`],
 leaf:c=>[one(`<g fill='${c}' fill-opacity='.8'><path d='M3 21C4 11 10 5 22 3' fill='none' stroke='${c}' stroke-width='1.200'/><path d='M7 13C2 11 2 7 4 4C9 6 9 10 7 13ZM12 8C9 4 11 1 15 0C17 4 15 7 12 8ZM10 13c4-3 8-2 10 1c-4 3-8 2-10-1z'/></g>`,[24,24],'.8u .8u',7.5,7.5),one(`<g transform='rotate(180 12 12)' fill='${c}' fill-opacity='.8'><path d='M3 21C4 11 10 5 22 3' fill='none' stroke='${c}' stroke-width='1.200'/><path d='M7 13C2 11 2 7 4 4C9 6 9 10 7 13ZM12 8C9 4 11 1 15 0C17 4 15 7 12 8Z'/></g>`,[24,24],'calc(100% - .8u) calc(100% - .8u)',7.5,7.5)],
 sparkle:(c,a)=>[one(star(14,9,8,a)+star(24,20,4,c,.8)+star(5,20,3,c,.6),[30,26],'calc(100% - 1u) 1u',9,8),one(star(9,16,6,c,.7)+star(20,8,4,a),[26,24],'1u calc(100% - 1u)',7,6.5)],
 gem:(c,a)=>[GEM(c,a),...four(FL(c),8)],
 title:(c,a)=>[`linear-gradient(90deg,${c},${a}) 0 0/100% 2.600u no-repeat`],
 stamp:()=>[one(`<g fill='none' stroke='#c8321f' stroke-width='2' opacity='.6' transform='rotate(-14 15 15)'><circle cx='15' cy='15' r='12'/><path d='M8 11H22M8 19H22M15 7V23'/></g>`,[30,30],'calc(100% - 1.500u) calc(100% - 1u)',9,9)],
 bubble:c=>[one(`<g fill='none' stroke='${c}' stroke-width='1' opacity='.7'><circle cx='24' cy='22' r='6'/><circle cx='12' cy='26' r='3'/><circle cx='17' cy='11' r='4'/><circle cx='27' cy='7' r='2'/><path d='M20 20q1-3 4-3' stroke-width='1.500'/></g>`,[32,32],'calc(100% - 1u) calc(100% - 1u)',9,9)],
 lattice:c=>four(P('M2 2H22M2 2V22M2 8H16M8 2V16M2 14H10M14 2V10M2 2L14 14',c,1.2),8),
 bulb:(c,a)=>['0','100%'].map(y=>`${U(`<circle cx='6' cy='4' r='2.400' fill='${a}'/><circle cx='5.300' cy='3.300' r='.8' fill='#fff'/>`,12,8)} 50% ${y}/5u 3.300u repeat-x`),
 tick:c=>[`${U(P('M1 0V5M5 0V2.500M9 0V2.500M13 0V2.500M17 0V2.500',c,.8),20,6)} 0 0/12u 3u repeat-x`,...four(P('M2 10V2H10',c,2.2),4.500)],
 ink:c=>[one(`<path d='M2 8C30 3 70 12 118 5C90 11 40 13 2 8Z' fill='${c}' fill-opacity='.85'/>`,[120,14],'50% 100%',90,3.500)]};
const D=`dot8 dither pix|dot16 grad pix|lcd4 dither pix|onebit dither bracket|hibit star pix|hd2d leather flourish|vector grid bracket|ps1 stone rivet|water water none|sumi paper ink|ukiyoe wave corner|rubber paper flourish|doodle rule sparkle|gothic parch thorn|oil canvas corner|comic dots none|manga dots none|anime stripe sparkle|paper paper tape|clay grad none|yarn cloth stitch|wood wood rivet|voxel stone pix|mini gloss none|stained facet gem|flat none none|geo none none|typo none none|iso none none|neon grid bracket|pop stripe sparkle|cutout dots slash|candy gloss sparkle|hyper gloss none|kawaii dots leaf|blue grid tick|toon gloss none|lowpoly none none|real none none|darkf stone flourish|tact stripe bracket|royal damask gem|cyber circuit bracket|space grid tick|post stone rivet|steam metal rivet|horror stone none|vhs scan none|noir paper corner|cozy wood leaf|vapor stripe title|school rule tape|west parch flourish|sea wave bubble|dream dots sparkle|showa paper lattice|term scan none|desk none title|phone none none|docs paper stamp|tv stripe bulb|sports stripe slash|card felt flourish|dash none none`;
const DECO=Object.fromEntries(D.split('|').map(x=>{const[i,f,o]=x.split(' ');return[i,[f,o]]}));
const T0='linear-gradient(#0000,#0000)';
// 見た目 k と型の色から、模様と飾りの層を作る
function deco(id,k,c,solid){const[f,o]=k.my?[k.my.fill,k.my.orn]:DECO[id]||['none','none'],hx=s=>(String(s).match(/#[0-9a-f]{6}/i)||[])[0],cr=(a,b)=>{const x=TM.lum(a),y=TM.lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const pool=[hx(k.bd),k.my?k.my.acc:hx(k.sf),c&&c[3],hx(k.sb),c&&c[2],k.fg].filter(Boolean),line=k.my?k.my.acc:pool.find(x=>cr(x,solid)>1.9)||k.fg,acc=k.my?k.my.acc:[c&&c[3],c&&c[2],hx(k.sf)].filter(Boolean).find(x=>cr(x,solid)>1.6)||line;
 const plain=k.bg==='transparent',tx=plain?[]:FILL[f](k.fg,solid),or=plain?[]:ORN[o](line,acc);
 return{tx:tx.join()||T0,orn:or.join()||T0,orb:['tape','title','stamp','bulb','ink','bubble','thorn'].includes(o)?T0:o==='gem'?four(FL(line),6.500).join():or.join()||T0,orz:o==='gem'?four(FL(line),4.500).join():['corner','flourish','bracket','rivet','pix','lattice'].includes(o)&&or.length?or.slice(0,4).join().replace(/\/[\d.]+u [\d.]+u/g,'/4u 4u'):T0,flat:f==='none'&&o==='none',line,bar:[c&&c[2],acc,k.fg].filter(Boolean).find(x=>cr(x,solid)>2)||k.fg}}
Object.assign(window.TM,{deco,DECO,FILLS:FILL,ORNS:ORN});
}
