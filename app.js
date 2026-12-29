{
const $=i=>document.getElementById(i),T=id=>TYPES.find(t=>t.id===id),S=id=>STRUCT.find(s=>s.id===id),esc=TM.esc;
const SN=k=>k.map(x=>S(x).name).join('、'),SHAPE={r:'丸',q:'四角',t:'三角',l:'縦長'},SH={none:'なし',cel:'1段の影',soft:'なだらか',hatch:'斜線',tone:'網点'},LW=n=>n===0?'なし':n<3?'細い':n<5?'中':'太い';
let timer;const say=m=>{const s=$('say');s.textContent=m;try{s.hidePopover();s.showPopover()}catch{}clearTimeout(timer);timer=setTimeout(()=>{s.textContent='';try{s.hidePopover()}catch{}},2200)};
async function copy(txt,msg){try{await navigator.clipboard.writeText(txt);say(msg)}catch{const a=document.createElement('textarea');a.value=txt;(($('dlg').open&&$('dlg'))||document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();say(ok?msg:'コピーできませんでした。長押しで選んでください')}}

// 実際のゲーム画面（貼った画像は assets、メモは db の shots に1枚1件）
let shots=[],db=null,store=null,shState='wait';const draft={work:'',kind:'',note:''};
const works=t=>t.ref.split('、'),kindName=k=>k==='chara'?'キャラクター':S(k)?S(k).name:'';
const okId=x=>typeof x==='string'&&/^[\w-]{8,64}$/.test(x);
// 自分で決めたUI
let M=TM.derive('toon');const setMy=()=>TM.SKIN.my=TM.toSkin(M);setMy();
const fixM=m=>m&&T(m.from)?{...TM.derive(m.from),...m}:m;const okM=m=>m&&T(m.from)&&['bg','fg','acc'].every(k=>/^#[0-9a-f]{6}$/i.test(m[k]))&&UPARTS.every(p=>p[3].some(o=>o[1]===m[p[2]]));
const dl=a=>`<dl>${a.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const keepMy=()=>{try{localStorage.tmUI=JSON.stringify(M)}catch{}};
// ---- 作業台: 左で画面を選び、中央で見て、右で変える
const pk=document.documentElement.hasAttribute('data-pack');
const RO={char:'人',ghost:'人',foe:'人',win:'文',msg:'文',msgme:'文',log:'文',telop:'文',tag:'文',head:'文',text:'文',logo:'文',big:'文',doc:'文',menu:'操',btn:'操',btn2:'操',icons:'操',hint:'操',fan:'操',card:'操',cardsel:'操',board:'操',ring:'操',grid:'操',tabs:'操',input:'操',route:'操',icons2:'操',taskbar:'操',town:'場',oswin:'場',item:'場'};
const BASIC=STRUCT.map(s=>{const W=s.pt?60:160;return{id:'b-'+s.id,basic:s,game:s.name,scene:'基本の形',phase:s.phase,one:s.aim,z:s.blocks.map(b=>[RO[b[0]]||'情',b[1]/W*100,b[2],b[3]/W*100,b[4],KIND[b[0]]])}});
const ALL=[...SCREENS,...BASIC],G=id=>ALL.find(x=>x.id===id),BN=id=>BONES.find(b=>b[0]===id);
const st={g:'balatro',on:false,c:'paper',u:'paper',v:'paper'},ui={tab:'read',by:'phase',part:'color',fam:''};
const need=c=>Promise.all([TM.ensure(c,'a'),TM.ensure(c,'z')]);
const html=(g,u,c,v,note)=>{const x=G(g),o={ui:u,ch:c,line:T(v).line,note};return TM.uiHTML(x.basic||TM.dress(x,{g:TM.SKIN[u].g,line:o.line,ch:c}),o)};
const uname=u=>u==='my'?`${T(M.from).name}を調整`:T(u).name;
const nowM=()=>st.u==='my'?M:TM.derive(st.u);
let noteOn='',noteT=0,lit=null;

// 変更の履歴
const hist=[],fut=[];let lastTag='',lastAt=0;
const snap=()=>JSON.stringify({c:st.c,u:st.u,v:st.v,on:st.on,m:M});
const restore=s=>{const o=JSON.parse(s);M=o.m;setMy();Object.assign(st,{c:o.c,u:o.u,v:o.v,on:o.on});paintAll()};
function change(d,tag=''){const now=Date.now();if(!(tag&&tag===lastTag&&now-lastAt<1200)){hist.push(snap());if(hist.length>80)hist.shift();fut.length=0}lastTag=tag;lastAt=now;if(d.m){M=d.m;setMy();delete d.m}Object.assign(st,{on:true},d);paintAll()}
$('uUn').onclick=()=>{if(!hist.length)return;fut.push(snap());restore(hist.pop());lastTag=''};
$('uRe').onclick=()=>{if(!fut.length)return;hist.push(snap());restore(fut.pop());lastTag=''};

// 中央
function board(){const x=G(st.g),B=$('bd');TM.loadFont(st.u);
 $('hG').textContent=x.game;$('hS').textContent=x.scene;$('oOff').setAttribute('aria-pressed',!st.on);$('oOn').setAttribute('aria-pressed',st.on);
 $('uUn').disabled=!hist.length;$('uRe').disabled=!fut.length;$('kAdd').disabled=!st.on;
 if(!st.on)B.innerHTML=TM.frame(x,1);else{const k=JSON.stringify([st,noteOn]),put=()=>{if(JSON.stringify([st,noteOn])===k)B.innerHTML=html(st.g,st.u,st.c,st.v,noteOn),hl(lit)};put();need(st.c).then(put).catch(()=>say('見本の絵を読み込めませんでした。もう一度選ぶと読み直します'))}
 $('xN').textContent=st.on?`${st.u==='my'?`${T(M.from).name}を調整したUI`:`${T(st.u).name}のUI`}と、${T(st.c).name}の絵を着せた試し画面です。並び方だけを借りていて、実際のゲームの画面ではありません。`:'色は役割です。番号は右の「読み解く」と対応しています。';hl(lit)}
function hl(n){lit=n;const f=$('bd').firstElementChild;if(!f)return;f.querySelector('.hl')?.remove();document.querySelectorAll('#pn li[data-n]').forEach(e=>e.classList.toggle('lit',n!==null&&e.dataset.n===String(n)));f.classList.toggle('dim',n!==null&&!st.on);
 f.querySelectorAll('.z').forEach(e=>e.classList.toggle('lit',e.dataset.n===String(n)));if(n===null||!st.on)return;const q=G(st.g).z[n];if(!q)return;const i=document.createElement('i');i.className='hl';i.style.cssText=`left:${q[1]}%;top:${q[2]}%;width:${q[3]}%;height:${q[4]}%`;f.append(i)}
function extra(){const x=G(st.g);$('xO').textContent=x.one+'。';$('xW').innerHTML=x.basic?`<b>視線の順</b>${esc(x.basic.eye)}`:`<b>効いている所</b>${esc(x.why)}`;$('xL').hidden=!!x.basic;if(!x.basic)$('xL').href=`https://store.steampowered.com/app/${x.app}/`}

// 左: 画面の一覧
const row=x=>`<button type="button" class="ro" data-g="${x.id}">${TM.frame(x)}<span><b>${esc(x.game)}</b><small>${esc(x.basic?x.one:x.scene)}</small></span></button>`;
const hayS=Object.fromEntries(ALL.map(x=>[x.id,[x.game,x.scene,x.phase,x.one,x.why||'',x.bone?BN(x.bone)[1]:'基本の形',x.st?S(x.st).name:'',...x.z.map(q=>q[5])].join(' ').toLowerCase()]));
function lst(){const q=$('qS').value.trim().toLowerCase();let h='';
 if(q){const a=ALL.filter(x=>q.split(/\s+/).every(w=>hayS[x.id].includes(w)));h=a.length?`<h3>${a.length}件</h3>${a.map(row).join('')}`:'<p class="emp">見つかりません。ゲーム名のほか、「手札」「地図」のような部品の名前でも探せます。</p>'}
 else{const gr=ui.by==='basic'?[...new Set(BASIC.map(x=>x.phase))].map(p=>[p,BASIC.filter(x=>x.phase===p)]):ui.by==='bone'?BONES.map(b=>[b[1],SCREENS.filter(x=>x.bone===b[0])]):[...new Set(SCREENS.map(x=>x.phase))].map(p=>[p,SCREENS.filter(x=>x.phase===p)]);
  h=gr.map(([n,a])=>`<h3>${n}<small>${a.length}</small></h3>${a.map(row).join('')}`).join('')}
 $('ls').innerHTML=h;markL()}
function markL(see){let e=null;$('ls').querySelectorAll('.ro').forEach(b=>{const on=b.dataset.g===st.g;b.setAttribute('aria-pressed',on);if(on)e=b});if(e&&see){const L=$('ls'),a=e.offsetTop-L.offsetTop;if(a<L.scrollTop+40||a+e.offsetHeight>L.scrollTop+L.clientHeight)L.scrollTop=a-L.clientHeight/3}}
function go(id,see=true){if(!G(id))return;st.g=id;lit=null;board();extra();markL(see);panel();save();try{history.replaceState(null,'','#g-'+id)}catch{}}
$('ls').onclick=e=>{const b=e.target.closest('.ro');if(b){go(b.dataset.g,false);sheet(false)}};
$('ls').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key],b=e.target.closest('.ro');if(!d||!b)return;e.preventDefault();const a=[...$('ls').querySelectorAll('.ro')],n=a[a.indexOf(b)+d];if(n){n.focus();go(n.dataset.g)}};
$('qS').oninput=lst;for(const b of $('gB').children)b.onclick=()=>{ui.by=b.dataset.by;$('qS').value='';[...$('gB').children].forEach(x=>x.setAttribute('aria-pressed',x===b));lst();$('ls').scrollTop=0;markL(true)};
const seq=()=>[...$('ls').querySelectorAll('.ro')].map(e=>e.dataset.g),step=d=>{const a=seq(),i=a.indexOf(st.g);go(a.length?a[(i+d+a.length)%a.length]:ALL[0].id)};$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);
const sheet=o=>{document.body.classList.toggle('sheet',o);$('oL').setAttribute('aria-expanded',o);if(o){markL(true);$('cL').focus()}};$('oL').onclick=()=>sheet(true);$('cL').onclick=()=>{sheet(false);$('oL').focus()};addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('sheet'))sheet(false)});

// 右: 4つの面
let ob=null;const lazy=(sel,f)=>{ob?.disconnect();ob=new IntersectionObserver(es=>es.forEach(e=>{e.target._v=e.isIntersecting;if(e.isIntersecting)f(e.target)}));$('pn').querySelectorAll(sel).forEach(e=>ob.observe(e))};
const near=(t,b)=>(t.id===b.id?99:0)+t.mood.filter(m=>b.mood.includes(m)).length*3+(t.fam===b.fam?2:0);
const famSel=(id,first)=>`<label for="${id}">系統<select id="${id}"><option value="">${first}</option>${FAM.map(f=>`<option value="${f.id}"${f.id===ui.fam?' selected':''}>${f.name}</option>`).join('')}</select></label>`;
let built='';
const paintU=e=>{const u=e.dataset.u,k=[st.g,st.c,st.v,u==='my'?JSON.stringify(M):''].join();if(e.dataset.k===k)return;e.dataset.k=k;TM.loadFont(u);const put=()=>{if(e.dataset.k===k)e.firstElementChild.innerHTML=html(st.g,u,st.c,st.v)};put();need(st.c).then(put).catch(()=>{delete e.dataset.k})};
const PAN={
 read(){const x=G(st.g),same=x.basic?SCREENS.filter(q=>q.st===x.basic.id):SCREENS.filter(q=>q.bone===x.bone&&q.id!==x.id);
  $('pn').innerHTML=`<h3>どこに、何があるか</h3><ol class="zl0">${x.z.map((q,i)=>`<li data-n="${i}" tabindex="0"><i class="z z${q[0]}">${i+1}</i>${esc(q[5])}<small>${ZROLE[q[0]][0]}</small></li>`).join('')}</ol>`
  +(x.basic?`<h3>この形の使い所</h3>${dl([['狙い',x.basic.aim],['操作',x.basic.input],['ジャンル',x.basic.genre],['崩れる所',x.basic.ng]])}`
   :(b=>`<h3>作りの種類：${b[1]}</h3><div class="bn">${TM.boneIcon(b[0])}<p>${b[2]}</p></div>${dl([['向く場面',b[3]],['弱い所',b[4]]])}<button type="button" class="lnk" data-g="b-${x.st}">近い基本の形「${S(x.st).name}」を見る</button>`)(BN(x.bone)))
  +(same.length?`<h3>${x.basic?'この形に近い、実在の画面':'同じ作りの画面'}</h3><div class="mg">${same.map(row).join('')}</div>`:'')},
 ui(){const key='ui'+ui.fam+st.c;if(built!==key){built=key;const b=T(st.c),a=TYPES.filter(t=>!ui.fam||t.fam===ui.fam);if(!ui.fam)a.sort((x,y)=>near(y,b)-near(x,b));
   $('pn').innerHTML=`<div class="fl">${famSel('sU','今の絵に近い順')}</div><div class="cg">${[...(ui.fam?[]:[['my','自分で調整したUI','部品で変えた設定']]),...a.map(t=>[t.id,t.name,DETAIL[t.id].frame])].map(([u,n,d])=>`<button type="button" class="cu" data-u="${u}"><span></span><b>${n}</b><small>${esc(d)}</small></button>`).join('')}</div>`;
   $('sU').onchange=e=>{ui.fam=e.target.value;built='';panel()};lazy('.cu',paintU)}
  $('pn').querySelectorAll('.cu').forEach(e=>{e.setAttribute('aria-pressed',st.on&&e.dataset.u===st.u);if(e._v)paintU(e)})},
 part(){const m=nowM(),k=ui.part,g=UPARTS.find(p=>p[2]===k);
  const head=`<div class="ph"><p>いまのUI：<b>${esc(uname(st.u))}</b></p>${st.u==='my'?`<button type="button" class="lnk" id="mR">元の「${T(M.from).name}」に戻す</button>`:''}</div><div class="pl" role="group" aria-label="変える部品">${[['color','色'],...UPARTS.map(p=>[p[2],p[0]])].map(([i,n])=>`<button type="button" data-p="${i}" aria-pressed="${i===k}">${n}</button>`).join('')}</div>`;
  if(k==='color'){if(built==='color'&&$('uBg')){$('pn').querySelector('.ph').outerHTML=head.slice(0,head.indexOf('<div class="pl"'))}else $('pn').innerHTML=head+`<p class="qq">3色で足りる。差し色は、選択中と主なボタンだけに</p><div class="c3"><label for="uBg">枠の地<input type="color" id="uBg"></label><label for="uFg">文字<input type="color" id="uFg"></label><label for="uAc">差し色<input type="color" id="uAc"></label></div><p id="uCr" aria-live="polite"></p><div class="cb"><button class="btn" type="button" id="cArt">絵の色に合わせる</button><button class="btn" type="button" id="cInv">地と文字を入れ替える</button></div>`;built='color';
   for(const[i,q]of[['uBg','bg'],['uFg','fg'],['uAc','acc']]){if(document.activeElement!==$(i)||$(i).value!==m[q])$(i).value=m[q];$(i).oninput=e=>part({[q]:e.target.value},'col'+q)}
   const a=TM.cr(m.fg,m.bg),b=TM.cr(m.acc,m.bg);$('uCr').innerHTML=a<4.5?`<b class="bad">文字が読みにくい組み合わせです</b>（明暗差 ${a.toFixed(1)}。4.5以上が目安）`:`文字は読みやすい明暗差です（${a.toFixed(1)}）${b<1.8?'。<b class="bad">差し色が地に埋もれています</b>':''}`;
   $('cArt').onclick=()=>part(TM.match(st.c));$('cInv').onclick=()=>{const n=nowM();part({bg:n.fg,fg:n.bg})}}
  else{const same=built==='p'+k;if(!same)$('pn').innerHTML=head+`<p class="qq">${g[1]}</p><div id="hv"></div><div class="og">${g[3].map(o=>`<button type="button" class="op" data-v="${o[1]}"><span></span><b>${o[0]}</b><small>${o[2]}</small></button>`).join('')}</div>`;else $('pn').querySelector('.ph').outerHTML=head.slice(0,head.indexOf('<div class="pl"'));built='p'+k;
   $('pn').querySelectorAll('.op').forEach(e=>{const v=e.dataset.v,id=`my_${k}_${v}`;e.setAttribute('aria-pressed',m[k]===v);TM.SKIN[id]=TM.toSkin({...m,[k]:v});TM.loadFont(id);e.firstElementChild.innerHTML=TM.uiHTML({pt:0,blocks:MB[k].map(q=>q.map((n,i)=>i===1||i===3?n*1.6:n))},{ui:id,flat:T(st.c).col[1],mini:1,line:'',note:k==='note'?v:''})});
   const has={gauge:['.gb,.gd,.gs,.gh,.gc,.gn','b-cmd'],btn:['.bt','b-novel'],sel:['.on','b-cmd']}[k];$('hv').innerHTML=has&&!(st.on?$('bd'):Object.assign(document.createElement('div'),{innerHTML:html(st.g,st.u,st.c,st.v)})).querySelector(has[0])?`<p class="emp">この画面には${g[0]}が出てきません。<button type="button" class="lnk" data-g="${has[1]}">出てくる画面で試す</button></p>`:''}
  if($('mR'))$('mR').onclick=()=>change({u:M.from})},
 art(){const key='art'+ui.fam;if(built!==key){built=key;const a=TYPES.filter(t=>!ui.fam||t.fam===ui.fam);
   $('pn').innerHTML=`<div class="fl">${famSel('sA','すべて')}<label for="sV">せりふの口調<select id="sV">${FAM.map(f=>`<optgroup label="${f.name}">${TYPES.filter(t=>t.fam===f.id).map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</optgroup>`).join('')}</select></label></div><label class="ck" for="kA"><input type="checkbox" id="kA"${ui.all?' checked':''}>UIと口調も同じ画風に揃える</label><div class="cg ca">${a.map(t=>`<button type="button" class="cu" data-c="${t.id}"><span class="pic" style="background-color:${t.col[0]}"><img class="b" alt=""><img class="c" alt=""></span><b>${t.name}</b></button>`).join('')}</div>`;
   $('sA').onchange=e=>{ui.fam=e.target.value;built='';panel()};$('sV').onchange=e=>change({v:e.target.value});$('kA').onchange=e=>{ui.all=e.target.checked};
   lazy('.cu',e=>{const c=e.dataset.c,put=()=>{e.querySelector('.b').src=TM.url('b',c);e.querySelector('.c').src=TM.url('c',c)};TM.ensure(c,'a').then(put).catch(()=>{})})}
  $('sV').value=st.v;$('pn').querySelectorAll('.cu').forEach(e=>e.setAttribute('aria-pressed',st.on&&e.dataset.c===st.c))}};
const MB={frame:[['win',12,20,76,60,'会話']],r:[['win',12,20,76,60,'会話']],tex:[['win',12,20,76,60,'会話']],fill:[['win',4,10,92,80,'会話']],orn:[['win',4,10,92,80,'会話']],font:[['win',6,20,88,60,'灯り']],size:[['win',6,20,88,60,'灯り']],sel:[['menu',12,6,76,88,'道具|地図|戻る']],gauge:[['bar',8,30,84,40,'']],btn:[['btn',14,8,72,38,'出発'],['btn2',14,55,72,38,'あとで']],note:[]};
const part=(d,tag)=>change({m:{...nowM(),...d},u:'my'},tag);
function panel(){PAN[ui.tab]()}
function tab(t,foc){ui.tab=t;built='';for(const b of $('tb').children){const on=b.dataset.t===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on){$('pn').setAttribute('aria-labelledby',b.id);if(foc)b.focus()}}panel();$('ins').scrollTop=0;if(innerWidth<=1080&&foc!==undefined){const d=$('ins').getBoundingClientRect().top-(parseFloat(getComputedStyle($('tb')).top)||0);if(d<0)scrollBy(0,d)}save()}
$('tb').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t,false)};
$('tb').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const a=[...$('tb').children],i=a.findIndex(b=>b.dataset.t===ui.tab);tab(a[(i+d+a.length)%a.length].dataset.t,true)};
$('pn').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.g)go(d.g);else if(d.u){if(d.u==='my'&&!T(M.from))return;change({u:d.u})}else if(d.c){change(ui.all?{c:d.c,u:d.c,v:d.c}:{c:d.c})}else if(d.p){ui.part=d.p;built='';panel();$('pn').querySelector(`[data-p="${d.p}"]`).focus()}
 else if(d.v){if(ui.part==='note'){noteOn=d.v;clearTimeout(noteT);noteT=setTimeout(()=>{noteOn='';board()},2600)}part({[ui.part]:d.v})}});
const pt=e=>{const t=e.target.closest('[data-n]');if(t)hl(+t.dataset.n);else if(e.type==='click')hl(null)};
for(const i of['bd','pn']){$(i).addEventListener('pointerover',e=>{if(e.pointerType==='mouse'){const t=e.target.closest('[data-n]');hl(t?+t.dataset.n:null)}});$(i).addEventListener('pointerleave',()=>hl(null));$(i).addEventListener('click',pt)}
$('pn').addEventListener('focusin',e=>{const t=e.target.closest('li[data-n]');if(t)hl(+t.dataset.n)});$('pn').addEventListener('focusout',()=>{if(ui.tab==='read')hl(null)});
$('oOff').onclick=()=>{if(st.on){st.on=false;paintAll()}};$('oOn').onclick=()=>{if(!st.on){st.on=true;paintAll()}};
$('rnd').onclick=()=>{const r=a=>a[Math.random()*a.length|0],c=r(TYPES),n=TYPES.filter(t=>t.id!==c.id&&near(t,c)>2);change({c:c.id,u:Math.random()<.4?c.id:r(n.length?n:TYPES).id,v:c.id})};

// 残した見た目
let keeps=[];const lk=()=>{try{return JSON.parse(localStorage.tmKeep||'[]')}catch{return[]}},sk=a=>{try{localStorage.tmKeep=JSON.stringify(a)}catch{}};
const okK=k=>k&&G(k.g)&&T(k.c)&&T(k.v)&&(T(k.u)||k.u==='my'&&okM(k.m=fixM(k.m)&&{...fixM(k.m)}));
function tray(){$('kp').hidden=!keeps.length;$('kpL').innerHTML=keeps.map((k,i)=>{const id=k.u==='my'?'my_k'+i:k.u;if(k.u==='my')TM.SKIN[id]=TM.toSkin(k.m);TM.loadFont(id);return `<div class="kc"><button type="button" data-i="${i}"><span>${html(k.g,id,k.c,k.v)}</span><b>${esc(G(k.g).game)}</b><small>${k.u==='my'?`${T(k.m.from).name}を調整`:T(k.u).name}</small></button><button type="button" class="x" data-x="${i}" aria-label="${esc(G(k.g).game)}の見た目を外す">×</button></div>`}).join('');
 if(pk)keeps.forEach((k,i)=>need(k.c).then(()=>{const e=$('kpL').children[i]?.querySelector('span');if(e&&keeps[i]===k)e.innerHTML=html(k.g,k.u==='my'?'my_k'+i:k.u,k.c,k.v)}).catch(()=>{}))}
const setK=a=>{keeps=a.filter(okK);tray()};setK(lk());
$('kAdd').onclick=async()=>{const k={g:st.g,c:st.c,u:st.u,v:st.v,at:new Date().toISOString(),...(st.u==='my'?{m:{...M}}:{})};if(keeps.some(x=>x.g===k.g&&x.c===k.c&&x.u===k.u&&x.v===k.v&&JSON.stringify(x.m)===JSON.stringify(k.m))){say('同じ見た目を、もう残しています');return}
 if(db)try{await db.collection('keeps').add(k);say('残しました')}catch{say('残せませんでした。もう一度試してください')}else{sk([k,...lk()]);setK(lk());say('このブラウザに残しました')}};
$('kpL').onclick=async e=>{const x=e.target.closest('[data-x]'),b=e.target.closest('[data-i]');if(x){const k=keeps[x.dataset.x];if(k._id){try{await db.doc('keeps/'+k._id).delete()}catch{say('外せませんでした。もう一度試してください')}}else{sk(lk().filter(y=>y.at!==k.at));setK(lk())}}else if(b){const k=keeps[b.dataset.i];st.g=k.g;change({c:k.c,u:k.u,v:k.v,...(k.m?{m:{...k.m}}:{})});extra();markL(true)}};
const keepSync=async d=>{let L=lk().filter(okK);while(L.length)try{await d.collection('keeps').add(L[0]);L=L.slice(1);sk(L)}catch{break}d.collection('keeps').orderBy('at','desc').limit(200).onSnapshot(q=>setK(q.docs.map(x=>({...x.data(),_id:x.id}))),()=>say('残した見た目を読み込めませんでした。開き直してください'))};

function paintAll(){keepMy();board();panel();save();if(cmpOn)cmpPaint()}
const save=()=>{try{localStorage.tmWork=JSON.stringify({st,ui})}catch{}};

// 見比べる: 骨組み / いまのUI
let cmpOn=false;const cg=[...document.querySelectorAll('#cG .sc')],cseen=new Set;
const cp1=a=>{const id=a.getAttribute('href').slice(3),k=cmpOn?JSON.stringify([st.c,st.u,st.v,st.u==='my'?M:0]):'';if((a.dataset.k||'')===k)return;a.dataset.k=k;const put=()=>{if(a.dataset.k!==k)return;const s=document.createElement('span');s.innerHTML=k?html(id,st.u,st.c,st.v):TM.frame(G(id));a.firstElementChild.replaceWith(s.firstElementChild)};put();if(k)need(st.c).then(put).catch(()=>{})};
const cmpPaint=()=>cseen.forEach(cp1);{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cseen.add(e.target);cp1(e.target)}else cseen.delete(e.target)}),{rootMargin:'300px'});cg.forEach(a=>o.observe(a))}
$('cV').onclick=e=>{const b=e.target.closest('button');if(!b)return;cmpOn=b.dataset.v==='1';[...$('cV').children].forEach(x=>x.setAttribute('aria-pressed',x===b));$('cR').classList.toggle('off',cmpOn);TM.loadFont(st.u);cmpPaint()};
new ResizeObserver(()=>document.documentElement.style.setProperty('--stk',$('stk').offsetHeight+'px')).observe($('stk'));

// 64の型
const F=['fFam','fMood','fGenre','fHow','fQ'];
const hay=Object.fromEntries(TYPES.map(t=>[t.id,JSON.stringify([t,DETAIL[t.id]]).toLowerCase()]));
function filt(){const[f,m,g,h,q]=F.map(i=>$(i).value.trim().toLowerCase());let n=0;
 document.querySelectorAll('.ty').forEach(a=>{const t=T(a.dataset.id),ok=(!f||t.fam===f)&&(!m||t.mood.some(x=>x===m))&&(!g||t.genre.some(x=>x.toLowerCase()===g))&&(!h||t.how.toLowerCase()===h)&&(!q||q.split(/\s+/).every(w=>hay[t.id].includes(w)));a.hidden=!ok;a.style.display=ok?'':'none';n+=ok});
 document.querySelectorAll('.fam').forEach(s=>s.hidden=![...s.querySelectorAll('.ty')].some(a=>!a.hidden));
 $('cnt').textContent=n?`${n}の型`:'当てはまる型がありません。条件を1つ外してください';$('fClr').hidden=!F.some(i=>$(i).value)}
F.forEach(i=>$(i).addEventListener('input',filt));$('fClr').onclick=()=>{F.forEach(i=>$(i).value='');filt()};
const nearF=new Set,wallLoad=()=>$('wall').classList.contains('bysh')||nearF.forEach(f=>TM.ensure(TYPES.find(t=>t.fam===f).id,$('wall').classList.contains('byui')?'z':'a').catch(()=>{}));
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting&&nearF.add(e.target.dataset.f));wallLoad()},{rootMargin:'500px'});document.querySelectorAll('.fam').forEach(f=>io.observe(f));
const view=m=>{for(const[k,c]of[['C',''],['U','byui'],['S','bysh']]){if(c)$('wall').classList.toggle(c,m===k);$('v'+k).setAttribute('aria-pressed',m===k)}$('shInfo').hidden=m!=='S';wallLoad()};for(const k of'CUS')$('v'+k).onclick=()=>view(k);

// キャラクターの部位
const P={h:2.5,s:'t',e:'bean',l:'stub',lw:4,sh:'cel'},base={hat:'cone',main:'#d8463c',acc:'#2f6bd0',line:'#111111',dark:'#3a1410',skin:'#ffe0c2',glowLamp:0};
const draw=o=>TM.charSVG({...base,...P,...o});
const crop=(svg,vb)=>svg.replace('0 0 400 500',vb);
function me(first){$('me').innerHTML=draw({});
 document.querySelectorAll('#chara .ops button').forEach(b=>{const k=b.dataset.k,v=k==='h'||k==='lw'?+b.dataset.v:b.dataset.v;b.setAttribute('aria-pressed',P[k]===v);
  if(first)b.onclick=()=>{P[k]=v;me()};const m=b.querySelector('.mini');
  if(first||k!=='e')m.innerHTML=k==='e'?crop(draw({h:1.9,s:'r',e:v,hat:v==='visor'?'helmet':'cone',lw:3,sh:'none'}),'100 180 180 130'):k==='sh'||k==='lw'?crop(draw({h:2,l:'stub',[k]:v}),'95 300 190 150'):draw({[k]:v})});
 const n=(k)=>CPARTS.find(c=>c[2]===k)[3].find(o=>o[1]===P[k])[0];$('meT').textContent=CPARTS.map(c=>`${c[0]}：${n(c[2])}`).join('、')}
me(true);
{const k='#111111',sil=o=>TM.charSVG({hat:'cone',main:k,acc:k,line:k,dark:k,skin:k,white:k,sh:'none',lw:0,fold:0,glowLamp:0,e:'none',l:'stub',s:'t',h:2.5,...o}),
 A=[[sil({acc:'#d3202a'}),165],[sil({h:4.6,s:'l',hat:'fedora',l:'real',lantern:0}),182],[sil({foe:k,eyeW:'#ffd500'}),110],[sil({foe:k,s:'l',eyeW:'#d3202a'}),225],[sil({h:2.8,s:'q',hat:'cap',lantern:0}),165],[['r','t','q'].map(s=>sil({s,h:3,hat:'none',lantern:0,l:'none'}).replace('<svg','<svg style="width:33%;margin:0 -4px"')).join(''),100]];
 document.querySelectorAll('.sil').forEach((e,i)=>{e.innerHTML=A[i][0];e.querySelectorAll('svg').forEach(s=>s.style.height=A[i][1]+'px')})}

// 詳細
const sopt=(ids,sel)=>ids.map(i=>`<option value="${i}"${i===sel?' selected':''}>${S(i).name}</option>`).join('');
function openType(id){const t=T(id),d=DETAIL[id];TM.loadFont(id);let s=d.st[0];const rest=STRUCT.map(x=>x.id).filter(x=>!d.st.includes(x));
 $('dlg').innerHTML=`<div class="dh"><h2 id="dT">${t.name}</h2><button type="button" id="dX" aria-label="閉じる">×</button></div>
 <div class="two2"><div class="cast" style="background:${t.col[0]}"><img class="b" data-k="b" src="${TM.url('b',id)}" alt=""><img class="c" data-k="c" src="${TM.url('c',id)}" alt="${t.name}の旅人"><img class="f" data-k="f" src="${TM.url('f',id)}" alt="${t.name}の敵"></div>
 <div class="uiw"><div id="dU" style="width:100%;display:grid;place-items:center"></div><label for="dS">画面構造を変える<select id="dS"><optgroup label="この型に合う">${sopt(d.st,s)}</optgroup><optgroup label="ほか">${sopt(rest)}</optgroup></select></label></div></div>
 <div class="pal">${t.col.map((c,i)=>`<button type="button" data-c="${c}" style="background:${c};color:${TM.lum(c)>.3?'#111':'#fff'}">${CROLE[i]}<br>${c}</button>`).join('')}</div>
 <div class="fx"><div><h3>キャラクター</h3>${dl([['頭身',`${d.h}頭身`],['体の外形',`${SHAPE[d.s]}。${d.body}`],['輪郭と陰影',`輪郭線は${LW(d.lw)}、陰影は${SH[d.sh]}`],['顔',d.face],['しぐさ',d.act],['敵・脇役',d.cast]])}</div>
 <div><h3>UI構造</h3>${dl([['配置の癖',t.ui],['枠',d.frame],['選択中',d.sel],['残量と数値',d.gauge],['文字',t.font],['合う画面',SN(d.st)]])}</div>
 <div><h3>絵・動き・音</h3>${dl([['見分け方',t.sign],['形と線',t.shape],['動き',t.motion],['音',t.sound]])}</div>
 <div><h3>言葉と使いどころ</h3>${dl([['文体',t.voice],['見本',t.line],['気分',t.mood.join('、')],['ジャンル',t.genre.join('、')],['作り方',HOW[t.how]],['崩れる所',t.ng],['作品の例',t.ref]])}</div></div><section id="real"></section>
 <div class="df"><button class="btn pri" id="dM" type="button">この画風で画面を見る</button></div>`;
 const ui=()=>$('dU').innerHTML=TM.uiHTML(S(s),{ui:id,ch:id,line:t.line});ui();if(document.documentElement.hasAttribute('data-pack'))Promise.all([TM.ensure(id,'a'),TM.ensure(id,'z')]).then(()=>{if($('dT')?.textContent!==t.name)return;$('dlg').querySelectorAll('.cast img').forEach(e=>e.src=TM.url(e.dataset.k,id));ui()}).catch(()=>{});$('dS').onchange=e=>{s=e.target.value;ui()};
 $('dM').onclick=()=>{close();vw('look');change({c:id,u:id,v:id})};ctx={type:id};real();
 $('dlg').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>copy(b.dataset.c,`${b.dataset.c} をコピーしました`));show()}
let ctx=null,file=null;
const src=x=>'/_blob/'+x.asset;
const card=x=>`<div class="shot" data-id="${esc(x.id)}"><a href="${src(x)}" target="_blank" rel="noopener"><img src="${src(x)}" alt="${esc(x.work||'貼った画面')}" loading="lazy"></a><b>${esc(x.work||'作品名なし')}</b><small>${esc([T(x.type).name,kindName(x.kind)].filter(Boolean).join('、'))}</small><textarea aria-label="見どころのメモ" maxlength="600" placeholder="どこがこの型らしいか">${esc(x.note||'')}</textarea>${db?'<button type="button" class="del">この画面を消す</button>':''}</div>`;
const list=()=>shots.filter(x=>ctx.type?x.type===ctx.type:x.kind===ctx.kind);
function real(){ // 欄の骨組み。開いた時に1回だけ
 const t=ctx.type&&T(ctx.type);file=null;
 const w=(t?works(t):[...new Set(TYPES.filter(x=>DETAIL[x.id].st[0]===ctx.kind).flatMap(works))].slice(0,8));
 $('real').innerHTML=`<h3>実際のゲーム画面</h3>${w.map(n=>{const q=encodeURIComponent(n);const f=SCREENS.find(x=>x.game.startsWith(n)||n.startsWith(x.game));return `<div class="wk"><b>${esc(n)}</b>${f?`<a href="#g-${f.id}">骨組みを見る</a>`:''}<a href="https://www.google.com/search?udm=2&q=${q}%20%E3%82%B2%E3%83%BC%E3%83%A0%E7%94%BB%E9%9D%A2" target="_blank" rel="noopener">画面を探す</a><a href="https://www.youtube.com/results?search_query=${q}%20%E3%83%97%E3%83%AC%E3%82%A4%E5%8B%95%E7%94%BB" target="_blank" rel="noopener">動画を探す</a></div>`}).join('')}
 <div class="shots" id="rL"></div><div id="rA"></div>`;
 rows();form()}
function rows(){const L=$('rL');if(!L)return;const now=list(),have=new Map([...L.children].map(e=>[e.dataset.id,e]));
 now.forEach(x=>{const e=have.get(x.id);if(e){const a=e.querySelector('textarea');if(document.activeElement!==a&&a.value!==(x.note||''))a.value=x.note||'';have.delete(x.id);return}
  L.insertAdjacentHTML('beforeend',card(x));const n=L.lastElementChild,a=n.querySelector('textarea'),d=n.querySelector('.del');a.readOnly=!db;
  a.onchange=async()=>{try{await db.doc('shots/'+x.id).update({note:a.value.trim()});say('メモを保存しました')}catch{say('メモを保存できませんでした。もう一度試してください')}};
  if(d)d.onclick=async()=>{if(!d.dataset.go){d.dataset.go=1;d.textContent='もう一度押すと消えます';setTimeout(()=>{delete d.dataset.go;d.textContent='この画面を消す'},4000);return}
   try{await db.doc('shots/'+x.id).delete();if(store&&!shots.some(y=>y.id!==x.id&&y.asset===x.asset))store.delete(x.asset).catch(()=>{});say('画面を消しました')}catch{say('消せませんでした。もう一度試してください')}}});
 have.forEach(e=>e.remove())}
function form(){const A=$('rA');if(!A)return;
 if(shState!=='ok'){A.innerHTML=`<p>${shState==='wait'?'貼り付け欄を準備しています。':'画面の貼り付けは、Claudeで開いた自分の図鑑でだけ使えます。'}</p>`;return}
 const t=ctx.type&&T(ctx.type),opts=(a,v)=>a.map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${n}</option>`).join('');
 A.innerHTML=`<div class="add"><div class="pre" id="rP"><span>ここに画面を貼る<br><small>スクリーンショットをコピーして貼り付け、ファイルを落とす、または押して選ぶ</small></span><input type="file" id="rF" accept="image/png,image/jpeg,image/webp,image/gif" aria-label="画面の画像を選ぶ"></div>
 <form id="rG"><label for="rW">作品名<input type="text" id="rW" list="rD" maxlength="80" value="${esc(draft.work)}"></label><datalist id="rD">${(t?works(t):[...new Set(TYPES.flatMap(works))]).map(n=>`<option value="${esc(n)}">`).join('')}</datalist>
 ${t?`<label for="rK">何の画面か<select id="rK">${opts([['','決めない'],['chara','キャラクター'],...STRUCT.map(x=>[x.id,x.name])],draft.kind)}</select></label>`:`<label for="rK">どの型か<select id="rK">${opts(TYPES.map(x=>[x.id,x.name]),(TYPES.find(x=>DETAIL[x.id].st.includes(ctx.kind))||TYPES[0]).id)}</select></label>`}
 <label for="rN">見どころのメモ<textarea id="rN" maxlength="600" placeholder="例：手札を選ぶと周りが暗くなり、数字だけが跳ねる">${esc(draft.note)}</textarea></label><button class="btn pri" id="rS" disabled>この画面を追加</button></form></div>`;
 $('rW').oninput=e=>draft.work=e.target.value;$('rN').oninput=e=>draft.note=e.target.value;if(t)$('rK').onchange=e=>draft.kind=e.target.value;
 $('rF').onchange=e=>take(e.target.files[0]);const P0=$('rP');P0.ondragover=e=>{e.preventDefault();P0.classList.add('over')};P0.ondragleave=()=>P0.classList.remove('over');P0.ondrop=e=>{e.preventDefault();P0.classList.remove('over');take(e.dataTransfer.files[0])};
 $('rG').onsubmit=async e=>{e.preventDefault();if(!file)return;const b=$('rS'),here=ctx,k=$('rK').value,row={type:here.type||k,kind:here.type?k:here.kind,work:draft.work.trim(),note:draft.note.trim(),at:new Date().toISOString()};b.disabled=true;b.textContent='保存しています';
  try{const up=await store.upload(await shrink(file));row.asset=up.id;await db.collection('shots').add(row);draft.work=draft.note=draft.kind='';file=null;if(ctx===here)form();say('画面を追加しました')}
  catch(x){say(x?.code==='too_large'?'画像が大きすぎます。32MBまでです':x?.code==='unsupported_type'?'PNG、JPEG、WebP、GIFの画像を選んでください':x?.code==='quota_or_state'||x?.code==='quota_exceeded'?'保存できる容量がいっぱいです。使わない画面を消してください':'保存できませんでした。もう一度試してください');b.disabled=false;b.textContent='この画面を追加'}}}
function take(f){if(!f||!/^image\/(png|jpeg|webp|gif)$/.test(f.type)){say('PNG、JPEG、WebP、GIFの画像を選んでください');return}if(!$('rP'))return;file=f;const r=new FileReader;r.onload=()=>{if(file!==f||!$('rP'))return;$('rP').querySelector('span').innerHTML='<img alt="追加する画面">';$('rP').querySelector('img').src=r.result;$('rS').disabled=false};r.readAsDataURL(f)}
async function shrink(f){if(f.type==='image/gif')return f;try{const b=await createImageBitmap(f),k=Math.min(1,1600/Math.max(b.width,b.height));if(k===1&&f.size<9e5)return f;const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/webp',.9));return o&&/webp|png/.test(o.type)&&o.size<f.size?o:f}catch{return f}}
addEventListener('paste',e=>{if(!$('dlg').open||!$('rP'))return;const f=[...e.clipboardData?.files||[]].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();take(f);$('rP').scrollIntoView({block:'center'})}});
function wallShots(){document.querySelectorAll('.ty').forEach(a=>{const t=T(a.dataset.id),x=shots.filter(y=>y.type===t.id),e=a.querySelector('.sh1');e.innerHTML=x.length?`<img src="${src(x[x.length-1])}" alt="${esc(x[x.length-1].work||t.name+'の画面')}" loading="lazy">${x.length>1?`<i>${x.length}枚</i>`:''}`:`<em>画面を探す・貼る</em>${esc(t.ref)}`});
 $('shInfo').textContent=shState==='ok'?`貼った画面は${shots.length}枚です。型を選ぶと、作品の画面を探すリンクと貼り付け欄が開きます。`:'型を選ぶと、作品の画面を探すリンクが開きます。'}
wallShots();
(async()=>{const no=()=>{if(shState==='ok')return;shState='no';wallShots();form()};if(!window.claude?.use)return no();
 const late=setTimeout(no,12000);
 try{const[d,a]=await Promise.all([claude.use('db'),claude.use('assets')]);clearTimeout(late);if(!d)return no();
  if(a){db=d;store=a;shState='ok'}else shState='no';
  d.collection('shots').orderBy('at').limit(1000).onSnapshot(q=>{shots=q.docs.map(x=>({id:x.id,...x.data()})).filter(x=>okId(x.asset)&&T(x.type)).map(x=>({...x,work:String(x.work||''),note:String(x.note||''),kind:String(x.kind||'')}));wallShots();if($('dlg').open&&ctx)rows()},()=>say('貼った画面を読み込めませんでした。開き直してください'));
  if(a)keepSync(d);wallShots();form()}catch{clearTimeout(late);no()}})();
const dlg=$('dlg'),show=()=>{$('dX').onclick=close;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;if(ctx?.type&&$('wall').classList.contains('bysh'))dlg.scrollTop=$('real').offsetTop-70};
let y=0;function close(){dlg.close()}
dlg.addEventListener('close',()=>{if(/^#(type|ui)-/.test(location.hash)){const k=scrollY;history.replaceState(null,'',location.pathname+location.search);scrollTo(0,k)}});
dlg.onclick=e=>{if(e.target===dlg)close()};
// 面の切り替え
const VW={look:'vLook',cmp:'vCmp',book:'vBook'};
function vw(n,top=true){for(const k in VW)$(VW[k]).hidden=k!==n;document.querySelectorAll('.bar nav a').forEach(a=>a.getAttribute('href')==='#'+n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(top)scrollTo(0,0);if(n==='cmp')cmpPaint()}
const route=()=>{const h=location.hash.slice(1),t=h.match(/^type-(\w+)$/),g=h.match(/^g-([\w-]+)$/)||h.match(/^ui-(\w+)$/);
 if(t&&T(t[1])){vw('book',false);openType(t[1]);return}if(dlg.open)dlg.close();
 if(g){vw('look');go(h[0]==='u'?'b-'+g[1]:g[1]);return}vw(VW[h]?h:h==='chara'?'book':'look',h!=='chara');if(h==='chara')$('chara').scrollIntoView()};
addEventListener('hashchange',route);
document.querySelectorAll('.ty').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();const h=a.getAttribute('href');if(location.hash===h)route();else location.hash=h}));

let saved=null,savedM=null;try{saved=JSON.parse(localStorage.tmWork||'null');savedM=JSON.parse(localStorage.tmUI||'null')}catch{}
const start=d=>{const w=d&&d.w||saved,m=fixM(d&&d.m||savedM);if(okM(m)){M=m;setMy()}
 if(w&&w.st&&G(w.st.g)&&T(w.st.c)&&T(w.st.v)&&(T(w.st.u)||w.st.u==='my'))Object.assign(st,{g:w.st.g,on:!!w.st.on,c:w.st.c,u:w.st.u,v:w.st.v});
 if(w&&w.ui){if(PAN[w.ui.tab])ui.tab=w.ui.tab;if(['phase','bone','basic'].includes(w.ui.by))ui.by=w.ui.by;if(w.ui.part==='color'||UPARTS.some(p=>p[2]===w.ui.part))ui.part=w.ui.part}
 if(d&&d.dr)Object.assign(draft,d.dr);if(d&&d.p){Object.assign(P,d.p);me()}if(d&&d.f){F.forEach((i,n)=>$(i).value=d.f[n]||'');filt()}
 for(const b of $('gB').children)b.setAttribute('aria-pressed',b.dataset.by===ui.by);lst();board();extra();tab(ui.tab);markL(true);route()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({w:{st,ui},m:M,p:P,dr:draft,f:F.map(i=>$(i).value)}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
