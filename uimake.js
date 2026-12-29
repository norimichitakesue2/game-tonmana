// 自分で決めるUIのトンマナ。設定(M)を、ui.js が描ける見た目(SKIN)と、AIに渡すCSSの目安に変える
{
const FONT={dot:['DotGothic16','400'],gothic:['Zen Kaku Gothic New','700'],util:['BIZ UDGothic','400'],round:['Zen Maru Gothic','700'],heavy:['M PLUS Rounded 1c','900'],mincho:['Shippori Mincho','600'],old:['Zen Antique','400'],brush:['Yuji Syuku','400'],hand:['Klee One','600'],marker:['Yusei Magic','400'],poster:['Dela Gothic One','400'],tech:['Stick','400']};
const RAD={0:'0',s:'1.6u',m:'4u',l:'9u',odd:'5u 1u 6u 1.4u / 1.4u 5u 1u 6u',cut:'0'};
const SIZE={s:.88,m:1,l:1.12},INK='#111111',PAPER='#ffffff';
const cr=(a,b)=>{const x=TM.lum(a),y=TM.lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const best=(bg,list)=>list.reduce((a,b)=>cr(b,bg)>cr(a,bg)?b:a);
const hexOf=(s,d)=>(String(s).match(/#[0-9a-f]{6}/i)||[d])[0];
// 設定から見た目を作る
function toSkin(M){const f=FONT[M.font],on=best(M.acc,[INK,PAPER,M.fg,M.bg]),dk=TM.mix(M.bg,'#000000',.45),sh=[];
 if(M.tex==='drop')sh.push('0 1.2u 2.2u #00000066');if(M.tex==='step')sh.push(`0 1.4u 0 ${M.frame==='bold'||M.frame==='line'||M.frame==='double'?M.fg:dk}`);if(M.tex==='glow')sh.push(`0 0 2.6u ${M.acc}`,`inset 0 0 1.4u ${M.acc}66`);if(M.tex==='inner')sh.push(`inset 0 0 0 .7u ${M.bg}`,`inset 0 0 0 1.1u ${M.acc}`);
 const clip=M.frame==='torn'?'polygon(0 6%,14% 0,38% 5%,63% 0,86% 6%,100% 1%,98% 46%,100% 95%,80% 100%,55% 94%,30% 100%,8% 94%,1% 98%,2% 52%)':M.r==='cut'?'polygon(3.4u 0,100% 0,100% calc(100% - 3.4u),calc(100% - 3.4u) 100%,0 100%,0 3.4u)':'';
 return{font:f[0],w:f[1],bg:M.frame==='none'?'transparent':M.frame==='glass'?M.bg+'b3':M.bg,fg:M.fg,bd:{line:`.35u solid ${M.fg}`,bold:`1.1u solid ${M.fg}`,double:`1.1u double ${M.fg}`}[M.frame]||'0',r:RAD[M.r],
  x:(sh.length&&M.frame!=='none'?';box-shadow:'+sh.join():'')+(clip?`;clip-path:${clip}`:''),sb:['inv','big'].includes(M.sel)?M.acc:'transparent',sf:['inv','big'].includes(M.sel)?on:M.acc,mode:M.sel,g:M.gauge,
  my:{solid:M.bg,on,acc:M.acc,size:SIZE[M.size],btn:M.btn,fill:M.fill,orn:M.orn}}}
// 64の型から、いちばん近い設定を読み取る
function derive(id){const K=TM.SKIN[id],t=TYPES.find(x=>x.id===id),bg=hexOf(K.bg,t.col[0]),fg=K.fg,op=/^#[0-9a-f]{6}$/i.test(K.sb)?K.sb:K.sf;let acc=op;if(acc===fg||cr(acc,bg)<1.8)acc=best(bg,[t.col[3],t.col[2],K.sf]);if(acc===fg)acc=[t.col[3],t.col[2],t.col[0]].find(c=>c!==fg&&cr(c,bg)>1.8)||acc;
 const bw=parseFloat(K.bd)||0,x=K.x,r=K.r,n=parseFloat(r)||0;
 const[df,dor]=TM.DECO[id]||['none','none'],FM={parch:'paper',canvas:'cloth',felt:'cloth',water:'paper',dither:'check',facet:'grad',circuit:'scan',rule:'grid',star:'grad'},OM={thorn:'flourish',title:'none',stamp:'none',bubble:'none',lattice:'corner',bulb:'none',tick:'bracket',ink:'none'};
 return{from:id,bg,fg,acc,fill:FM[df]||df,orn:OM[dor]||dor,
  frame:K.bg==='transparent'?(bw?'line':'none'):/double/.test(K.bd)?'double':bw?(bw>.55?'bold':'line'):/#[0-9a-f]{8}/i.test(K.bg)?'glass':'plate',
  r:/clip-path/.test(x)?'cut':/[\s/]/.test(r)?'odd':n===0?'0':n<=2?'s':n<=4.6?'m':'l',
  tex:/^inset 0 0 0/.test(x)?'inner':/^0 0 2u #/.test(x)?'glow':/(^|,)[\d.]*u? ?[\d.]+u 0 #|^0 [\d.]+u 0 #/.test(x)?'step':/u [\d.]+u #|u #0000/.test(x)?'drop':'none',
  font:Object.keys(FONT).find(k=>FONT[k][0]===K.font)||{'Kiwi Maru':'round','Hachi Maru Pop':'marker','RocknRoll One':'heavy','Mochiy Pop One':'heavy','Potta One':'poster','Reggae One':'poster','Noto Serif JP':'mincho','New Tegomin':'old','Kaisei Decol':'mincho'}[K.font]||'gothic',
  size:'m',sel:K.mode,gauge:K.g==='ring'?'circ':K.g,btn:'same',note:'toast'}}
// 絵の型の5色から、読める組み合わせを選ぶ
function match(id){const c=TYPES.find(t=>t.id===id).col,bg=c[0],fg=best(bg,cr(best(bg,c),bg)>=4.5?c:[...c,INK,PAPER]);const acc=best(bg,[c[3],c[2]].filter(x=>x!==fg&&x!==bg).concat(c[3]===fg||c[3]===bg?[]:[c[3]]).concat(c[1]));return{bg,fg,acc}}
// AIに渡すCSSの目安。u(画面幅の1/160)を cqw に直す
const cq=s=>s.replace(/(-?\d*\.?\d+)u(?![a-z])/g,(_,n)=>+(n*.625).toFixed(2)+'cqw');
function css(id){const k=TM.SKIN[id],ex=k.x.startsWith(';')?k.x.slice(1):k.x?'box-shadow:'+k.x:'';
 return cq([`background:${k.bg}`,`color:${k.fg}`,`border:${k.bd}`,`border-radius:${k.r}`,...ex.split(';').filter(Boolean),`font-family:"${k.font}"`,`font-weight:${k.w}`].join('; '))}
Object.assign(window.TM,{FONT,cr,toSkin,derive,match,css});
}
