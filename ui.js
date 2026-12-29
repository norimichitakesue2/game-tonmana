// UIの着せ替え。型ごとの見た目(SKIN) × 画面構造(STRUCT) を組み合わせて1画面を描く。
{
// id|書体|太さ|枠の地|枠の字|縁|角|影など|選択の地|選択の字|選択の示し方|残量の形   u = 画面幅の1/160
const S=`
dot8|DotGothic16|400|#000000|#fcfcfc|.9u solid #fcfcfc|0||transparent|#f8b800|mark|dot
dot16|DotGothic16|400|linear-gradient(#3a55b0,#141c4c)|#f8f8f0|.9u solid #f8f8f0|1.6u|inset 0 0 0 .5u #8a94c8|transparent|#f8d060|mark|bar
lcd4|DotGothic16|400|#9bbc0f|#0f380f|1u solid #0f380f|0|inset 0 0 0 .7u #9bbc0f,inset 0 0 0 1.1u #306230|transparent|#0f380f|mark|bar
onebit|DotGothic16|400|#1a1a16|#f2efe0|.5u solid #f2efe0|0||#f2efe0|#1a1a16|inv|num
hibit|Zen Maru Gothic|700|#12153acc|#f4f1ff|0|2u||transparent|#ffd166|shift|dot
hd2d|Shippori Mincho|600|linear-gradient(90deg,#120c08e6 70%,#120c0880)|#fff6e0|.25u solid #ffd890|0||linear-gradient(90deg,#ffd89066,transparent)|#fff6e0|inv|bar
vector|Stick|400|transparent|#b8ffd8|.4u solid #33ff88|0|0 0 2u #33ff8866|#33ff88|#000000|inv|dot
ps1|DotGothic16|400|#5a5e58|#e8e4d0|1u ridge #8a8c80|0||#3a4248|#c8b060|mark|text
water|Klee One|600|#fbf7eecc|#46505a|0|50% 46% 52% 48% / 30% 34% 28% 32%|0 0 3u 2u #fbf7eecc|transparent|#b84f42|under|heart
sumi|Yuji Syuku|400|#f4f1e8d9|#1c1b1a|0|0|0 1u 0 -0.6u #1c1b1a|transparent|#c8321f|mark|dot
ukiyoe|Zen Antique|400|#f0dfb8|#22252b|.6u solid #22252b|0|1u 1u 0 #2f5d7c|#c2452d|#fff4dc|inv|heart
rubber|Potta One|400|#efe6d0|#1f1c18|.8u double #1f1c18|2u|0 .8u 0 #1f1c18|#1f1c18|#efe6d0|inv|heart
doodle|Yusei Magic|400|#fdfcf5|#2b3350|.6u solid #2b4fa8|3u 1u 4u 1.4u / 1.4u 4u 1u 3u||transparent|#c8321f|under|heart
gothic|New Tegomin|400|#cfc6b4|#2a2527|.5u solid #2a2527|.6u 3u .8u 2u|inset 0 0 0 .9u #cfc6b4,inset 0 0 0 1.2u #2a2527|#2a2527|#e4dac6|shift|heart
oil|Shippori Mincho|600|#12181ce0|#f2e8d4|0|0|-0.6u 0 0 #c96a3a|transparent|#f0b070|shift|num
comic|Reggae One|400|#ffffff|#111111|1u solid #111111|0|1.2u 1.2u 0 #111111|#e8302c|#ffffff|big|bar
manga|Noto Serif JP|900|#ffffff|#111111|.8u solid #111111|0||#111111|#ffffff|inv|text
anime|Zen Kaku Gothic New|700|#ffffffd9|#2a2f55|0|0|inset 1.2u 0 0 #e85a7a|#e85a7a|#ffffff|shift|bar
paper|Mochiy Pop One|400|#fffaf0|#3b3a4a|0|1u|0 1.2u 1.6u #3b2a2059,inset 0 0 0 .4u #fff|#c94630|#ffffff|big|heart
clay|M PLUS Rounded 1c|800|#f8e6d6|#4a3a34|0|4u|inset 0 -1.4u 1.6u #00000024,inset 0 1u 1u #ffffffb0,0 1u 1.4u #00000038|#b84a34|#ffffff|big|dot
yarn|Kiwi Maru|500|#f7eedd|#54423c|.6u dashed #b8505f|3u|0 0 0 1u #f7eedd,0 1u 2u 1u #00000030|#a7c3b5|#3a2c28|inv|dot
wood|Kaisei Decol|700|#f3e3c0|#3a2618|1.2u solid #7a4a26|1u|0 1.2u 0 #4a2a12|#8a2f22|#fff2d8|big|dot
voxel|DotGothic16|400|#c6c6c6|#26303c|.9u solid|0|;border-color:#ffffff #555555 #555555 #ffffff|#7a7a7a|#ffffff|inv|heart
mini|Zen Maru Gothic|900|#fffdf4|#2f3b36|0|4u|0 .8u 0 #2f3b3626|#f4c94c|#2f3b36|big|heart
stained|Kaisei Decol|700|#241a44|#f7efd8|1u solid #0b0818|5u 5u 0 0|inset 0 0 0 .5u #f2b632|#c8364a|#fff4d8|glow|dot
flat|Zen Kaku Gothic New|500|transparent|#3d2c4e|0|0||transparent|#3d2c4e|shift|bar
geo|Zen Kaku Gothic New|500|#f4f4f0|#111111|.3u solid #111111|0||#111111|#f4f4f0|inv|dot
typo|Dela Gothic One|400|#ffffff|#000000|0|0||#000000|#ffffff|inv|text
iso|Zen Kaku Gothic New|500|#f7e6d4cc|#3a3558|0|0||transparent|#b03a4a|under|dot
neon|Stick|400|#07060fcc|#f0f7ff|.4u solid #00e5ff|0|0 0 2u #00e5ff88|#ff2bd6|#07060f|glow|bar
pop|RocknRoll One|400|#14101f|#ffffff|0|1u|1.2u 1.2u 0 #19e3b1|#ff3d8b|#14101f|shift|bar
cutout|Dela Gothic One|400|#000000|#ffffff|0|0|0 0 0 .8u #ffffff|#ffffff|#c40018|shift|bar
candy|M PLUS Rounded 1c|900|linear-gradient(#ffffff,#ffe3f3)|#7a2a8a|1u solid #ff8ad0|5u|0 1.2u 0 #b84a9a|linear-gradient(#ffe27a,#ffb400)|#6a2a00|big|dot
hyper|M PLUS Rounded 1c|900|#ffffff|#17323a|0|4u||#ff6b4a|#2a0d05|big|num
kawaii|Hachi Maru Pop|400|#ffffff|#6b4f4a|.7u solid #6b4f4a|6u||#f9cfd0|#6b4f4a|big|heart
blue|Zen Kaku Gothic New|500|#1c4a8ce6|#ffffff|.3u solid #ffffff|0||transparent|#ffd34d|under|num
toon|RocknRoll One|400|#ffffff|#1d2a4a|1u solid #1d2a4a|3.4u|0 1.2u 0 #1d2a4a|#ffd84a|#1d2a4a|big|heart
lowpoly|Zen Kaku Gothic New|500|transparent|#34323f|0|0||transparent|#8a2c22|shift|dot
real|Zen Kaku Gothic New|500|#0c1114a6|#eef0ea|0|0||transparent|#ffd9a0|glow|text
darkf|Zen Antique|400|linear-gradient(#0c0b0ef0,#17161af0)|#d9cfbd|.25u solid #8a6a3c|0||linear-gradient(90deg,transparent,#d08a3c55,transparent)|#ffdca8|glow|bar
tact|BIZ UDGothic|400|#141814b8|#e6e8dc|.25u solid #e6e8dc99|0||#e07a28|#141814|inv|seg
royal|Shippori Mincho|700|linear-gradient(#27348a,#141c52)|#fff8e0|.9u double #f2c335|1.4u||transparent|#ffe27a|mark|heart
cyber|Stick|400|#0d1026e0|#e9f0ff|.4u solid #23e6e0|0|;clip-path:polygon(0 0,94% 0,100% 18%,100% 100%,6% 100%,0 82%)|#ff2e88|#0d1026|shift|seg
space|Zen Kaku Gothic New|500|#0b1622e6|#dfe9f5|.3u solid #6f8aa8|2u||#ff7a1a|#05080f|inv|ring
post|Stick|400|#5a4a34|#f0e2c0|.7u solid #a0482c|.5u|inset 0 0 0 .3u #00000055|#e0b040|#2e2a22|inv|seg
steam|Kaisei Decol|700|linear-gradient(#5a3a22,#3b2414)|#f0dfc0|1u solid #c98a3c|1.6u|inset 0 0 0 .4u #2a180c|#4fa39a|#14201e|glow|ring
horror|Shippori Mincho|600|#0c0f0ecc|#d5d3c4|0|0||transparent|#fffbe0|glow|text
vhs|DotGothic16|400|#101418b0|#e6efe9|0|0||#e6efe9|#101418|inv|num
noir|Zen Antique|400|#eceae4|#141416|0|0|1u 1u 0 #000000|#b3202a|#ffffff|inv|num
cozy|Kiwi Maru|500|#f3dcae|#4e3a2c|1.2u solid #9a6a3e|1.8u|0 1u 0 #5f3e22|#5f8a3e|#fffbe8|big|heart
vapor|DotGothic16|400|#c9b8e8|#2b1055|.7u solid|0|;border-color:#ffffff #4a2a7a #4a2a7a #ffffff;box-shadow:1.4u 1.4u 0 #ff71ce|#2b1055|#fffb96|inv|bar
school|Klee One|600|#fffffff0|#2b3f58|.3u solid #8fb8d8|1u|0 .8u 1.6u #2b3f5826|linear-gradient(transparent 55%,#ffd9a0 55%)|#2b3f58|shift|text
west|Zen Antique|400|#f3dfb0|#3c241a|.6u double #3c241a|0|0 .8u 1.4u #00000055|#3c241a|#f6dca0|inv|dot
sea|Zen Maru Gothic|500|#08304acc|#e6fbff|.4u solid #7df0d0|6u||#7df0d0|#06263a|glow|ring
dream|Zen Maru Gothic|700|#ffffff|#3a2f7a|.7u solid #3a2f7a|0 8u 0 8u||#ffe45c|#3a2f7a|shift|text
showa|Reggae One|400|#f3e2b8|#33241c|1u solid #7a4a2a|0||#b82a1e|#fff2d0|inv|dot
term|DotGothic16|400|#0a0f0a|#7dff9a|.3u solid #7dff9a|0||#7dff9a|#0a0f0a|inv|seg
desk|BIZ UDGothic|400|#c0c0c0|#000000|.7u solid|0|;border-color:#ffffff #404040 #404040 #ffffff|#000080|#ffffff|inv|seg
phone|Zen Kaku Gothic New|500|#ffffff|#1c2430|0|3.6u|0 .4u 1.2u #1c24301f|#dfe9ff|#1c2430|inv|num
docs|BIZ UDGothic|400|#e8e0c8|#2a2a24|.3u solid #2a2a24|0|.8u .8u 0 #00000040|#7a2f2a|#fff6e0|inv|num
tv|Dela Gothic One|400|#ffffff|#1c1c3c|1u solid #1c1c3c|0|0 0 0 .8u #ffcf33|#ffcf33|#1c1c3c|big|num
sports|M PLUS Rounded 1c|900|#0b2a5c|#ffffff|0|0|;border-bottom:1u solid #ffd400|#ffd400|#0b1a33|shift|num
card|Kaisei Decol|700|#0d3b29|#f7f3e6|.6u solid #d8b45a|2.4u|0 1u 1.6u #00000055|#d8342c|#ffffff|big|num
dash|BIZ UDGothic|400|#ffffff|#1e2a32|.25u solid #c4ccd2|.6u||#dcebf5|#1e2a32|inv|bar
wire|Zen Kaku Gothic New|500|var(--ww)|var(--wi)|.35u solid var(--wi)|0||var(--wi)|var(--ww)|inv|bar`;
const U=s=>s.replace(/(-?\d*\.?\d+)u(?![a-z])/g,'calc($1*var(--u))');
const SKIN=Object.fromEntries(S.trim().split('\n').map(l=>{const[id,font,w,bg,fg,bd,r,x,sb,sf,mode,g]=l.split('|');return[id,{font,w,bg,fg,bd,r,x,sb,sf,mode,g}]}));
function skinCSS(id){const k=SKIN[id],T=(window.TYPES||[]).find(t=>t.id===id),c=T?T.col:null;
 const solid=k.my?k.my.solid:(k.bg.match(/#[0-9a-f]{6}/)||[c?c[0]:'var(--ww)'])[0],dk=c&&[...c].sort((a,b)=>TM.lum(a)-TM.lum(b))[0],lt=c&&[...c].sort((a,b)=>TM.lum(b)-TM.lum(a))[0];
 const extra=c?`--halo:${solid};--solid:${solid};--ln:${k.fg};--c1:${c[1]};--c2:${c[2]};--c3:${c[3]};--fgbg:${TM.lum(c[0])>.25?dk:lt};`:k.my?`--halo:${k.my.solid};--solid:${k.my.solid};--ln:${k.fg};--c1:${TM.mix(k.my.solid,k.my.acc,.45)};--c2:${k.my.acc};--c3:${TM.mix(k.my.acc,'#ffffff',.45)};--fgbg:${k.fg};--acc:${k.my.acc};--on:${k.my.on};--fs:${k.my.size};`:'';const ex=k.x.startsWith(';')?k.x:k.x?';box-shadow:'+k.x:'';
 const dc=id==='wire'?null:TM.deco(id,k,c,solid),BIG=':is(.tx,.mn,.lg,.tp,.st,.cd,.dc,.sc)';
 const vars=dc?`--tx:${dc.tx};--orn:${dc.orn};--orb:${dc.orb};--orz:${dc.orz};--oc:${dc.line};--bar:${dc.bar};`:'--tx:linear-gradient(#0000,#0000);--orn:linear-gradient(#0000,#0000);--orb:linear-gradient(#0000,#0000);--orz:linear-gradient(#0000,#0000);--bar:currentColor;';
 return `--x:0" data-m="${k.mode}" data-k="${id}"${dc&&!dc.flat?' data-d="1"':''}${k.my?` data-b="${k.my.btn}"`:''}><style>.scr[data-k="${id}"]{${extra}${U(vars+`--wbg:${k.bg};--wfg:${k.fg};--sb:${k.sb};--sf:${k.sf}`)};font-family:'${k.font}','Zen Kaku Gothic New','Hiragino Sans','Noto Sans JP',sans-serif;font-weight:${k.w}}[data-k="${id}"] .w{${U(`background:var(--tx),${k.bg};color:${k.fg};border:${k.bd};border-radius:${k.r}${ex}`)}${k.bg==='transparent'?`;text-shadow:${Array(4).fill('0 0 .28em '+solid).join()}`:''}}[data-k="${id}"] ${BIG}{background:var(--orn),var(--tx),${k.bg}}[data-k="${id}"] .bt{background:var(--orb),var(--tx),${k.bg}}[data-k="${id}"] .zl:not(.zb){background:var(--orz),var(--tx),${k.bg}}</style>`}
const I={lamp:'<path d="M12 2v4M7 6h10M8 6l-2 13h12L16 6M5 20h14"/><circle cx="12" cy="13" r="2.4" fill="currentColor"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M9.5 9.5h5M9.5 14.5h5"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',bread:'<path d="M4 12a5 5 0 0 1 4-7h8a5 5 0 0 1 4 7v7H4zM9 9l2 2M13 9l2 2"/>',sword:'<path d="M20 3l-9 11M20 3l-2 5-7 7-2-2zM6 13l5 5M8 16l-5 5"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',heart:'<path d="M12 20S3 14 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.500C21 14 12 20 12 20z" fill="currentColor"/>',key:'<circle cx="8" cy="8" r="4.500"/><path d="M11 11l9 9M16 16l3-3"/>',skull:'<path d="M5 11a7 7 0 0 1 14 0v4h-3v4H8v-4H5zM9 11v2M15 11v2"/>',fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 3 1-2 1-5 1-8z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${I[n]}</svg>`;
const gauge=(k,v=.65)=>({
 dot:`<i class="gd">${[1,2,3,4,5,6].map(i=>`<b${i>v*6?' class="o"':''}></b>`).join('')}</i>`,
 heart:`<i class="gh">${[1,2,3,4,5].map(i=>`<span${i>v*5+.5?' class="o"':''}>${ic('heart')}</span>`).join('')}</i>`,
 seg:`<i class="gs">${[...Array(10)].map((_,i)=>`<b${i>=v*10?' class="o"':''}></b>`).join('')}</i>`,
 bar:`<i class="gb"><b style="width:${v*100}%"></b></i>`,
 ring:`<i class="gb rd"><b style="width:${v*100}%"></b></i>`,
 circ:`<i class="gc" style="--v:${v*100}%"></i>`,num:`<i class="gn">${Math.round(v*100)}<small>/100</small></i>`,text:`<i class="gn">${v>.6?'まだ歩ける':v>.3?'息が切れる':'もう限界'}</i>`}[k]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const menu=s=>s.split('|').map((x,i)=>`<li${i?'':' class="on"'}>${x}</li>`).join('');
const R={html:s=>s,note:s=>`<div class="nt n-${s}">${{toast:'<span class="w">硬貨 ×1</span>',modal:'<div class="w"><p>この灯りを捨てる？</p><p>元には戻せません</p></div>',edge:'',pop:'<b>+12</b>'}[s]}</div>`,
 logo:(s,o)=>`<div class="logo">灯台もと暮らし</div>`,menu:(s)=>`<ul class="w mn">${menu(s)}</ul>`,
 bar:(s,o)=>`<div class="br">${s?`<span>${s}</span>`:''}${gauge(o.g,s?.65:.35)}</div>`,num:s=>`<div class="nm">${s}</div>`,
 map:()=>`<div class="w mp"><svg viewBox="0 0 50 50"><path d="M4 34L18 22L30 30L46 12" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="currentColor"/></svg></div>`,
 icons:()=>`<div class="icr">${['lamp','map','coin'].map((x,i)=>`<span class="w${i?'':' on'}">${ic(x)}</span>`).join('')}</div>`,
 hint:s=>`<div class="ht"><span class="w">${s}</span></div>`,
 dial:()=>`<div class="w dl"><svg viewBox="0 0 60 60"><path d="M10 44A24 24 0 1 1 50 44" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="2 5"/><path d="M30 34L44 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="34" r="4" fill="currentColor"/></svg></div>`,
 panel:()=>`<div class="w"></div>`,
 ring:()=>`<div class="rg">${['lamp','sword','map','key','bread','shield'].map((x,i)=>`<span class="w${i?'':' on'}" style="left:${50+38*Math.sin(i*Math.PI/3)}%;top:${50-38*Math.cos(i*Math.PI/3)}%">${ic(x)}</span>`).join('')}</div>`,
 win:(s,o)=>`<div class="w tx${(s||o.line).length>24?' lo':''}"><p>${esc(s||o.line)}</p></div>`,tag:s=>`<div class="w tg">${s}</div>`,
 btn:s=>`<div class="w bt on">${s}</div>`,btn2:s=>`<div class="w bt">${s}</div>`,
 head:s=>`<div class="hd">${s}</div>`,
 card:(s)=>card(s,0),cardsel:(s)=>card(s,1),
 msg:(s,o)=>`<div class="w ms">${esc(s||o.line)}</div>`,msgme:s=>`<div class="w ms on">${s}</div>`,input:()=>`<div class="w ip">_</div>`,
 log:(s,o)=>`<div class="w lg"><p>> 北へ</p><p>灯台の前にいる。扉は半分あいている。</p><p>> 足もとを見る</p><p>${esc(o.line)}</p><p>出口：南、上</p></div>`,
 score:s=>`<div class="w sc">${s}</div>`,telop:(s,o)=>`<div class="w tp">${esc(o.line)}</div>`,
 status:(s,o)=>`<div class="w st">${[['旅人',.8],['灯台守',.45],['ねこ',.95]].map(([n,v])=>`<div><span>${n}</span>${gauge(o.g==='text'?'bar':o.g,v)}</div>`).join('')}</div>`,
 order:()=>`<div class="od">${['旅人','影','ねこ','影','旅人'].map((x,i)=>`<span class="w${i?'':' on'}">${x}</span>`).join('')}</div>`,
 fan:()=>`<div class="fn">${[['灯り','lamp'],['守り','shield'],['ひと突き','sword'],['炎','fire'],['鍵','key']].map(([n,i],k)=>`<div class="${k===2?'on':''}" style="transform:rotate(${(k-2)*6}deg) translateY(${Math.abs(k-2)*6-(k===2?14:0)}%)">${card(n,k===2,i)}</div>`).join('')}</div>`,
 board:()=>`<div class="w bd">${[...Array(36)].map((_,i)=>{const k=(i*7+(i/6|0)*3+i%5)%5;return `<b class="k${k}${i===14||i===15?' on':''}">${ic(['lamp','coin','heart','key','fire'][k])}</b>`}).join('')}</div>`,
 route:()=>`<div class="rt"><svg viewBox="0 0 108 84"><path d="M54 78L24 56M54 78L82 58M24 56L20 32M24 56L52 36M82 58L52 36M82 58L88 32M20 32L54 10M52 36L54 10M88 32L54 10" stroke="currentColor" stroke-width="1.200" stroke-dasharray="3 2.500" fill="none"/></svg>${[[54,78,'lamp',1],[24,56,'sword'],[82,58,'bread'],[20,32,'coin'],[52,36,'skull'],[88,32,'fire'],[54,10,'skull']].map(([x,y,i,on])=>`<span class="w${on?' on':''}" style="left:${x/1.08}%;top:${y/.84}%">${ic(i)}</span>`).join('')}</div>`,
 tabs:s=>`<div class="tb">${s.split('|').map((x,i)=>`<span class="w${i?'':' on'}">${x}</span>`).join('')}</div>`,
 item:()=>`<div class="it">${ic('lamp')}</div>`,text:(s,o)=>`<p class="tt">古い灯り。油は半分。<br>暗い所で足もとを照らす。</p>`,
 grid:()=>`<div class="gr">${[...Array(15)].map((_,i)=>`<span class="w${i===1?' on':''}">${[ 'lamp','coin','map','bread','key','sword'][i]?ic(['lamp','coin','map','bread','key','sword'][i]):''}</span>`).join('')}</div>`,
 res:()=>`<div class="w rs">${[['coin',128],['bread',34],['lamp',7]].map(([i,n])=>`<span>${ic(i)}${n}</span>`).join('')}</div>`,
 town:()=>`<svg class="tw" viewBox="0 0 120 58">${[[14,20],[34,34],[60,16],[84,30],[50,46],[104,14]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M0 -10L11 -4V5L0 11L-11 5V-4Z" fill="var(--wbg0)" stroke="var(--wfg0)" stroke-width=".8"/><path d="M0 -10L11 -4L0 2L-11 -4Z" fill="var(--sf0)" stroke="var(--wfg0)" stroke-width=".8"/>${i===3?'<path d="M-14 -8v-6h6M14 -8v-6h-6M-14 8v6h6M14 8v6h-6" fill="none" stroke="var(--wfg0)" stroke-width="1.4"/>':''}</g>`).join('')}</svg>`,
 doc:(s,o,i)=>`<div class="w dc" style="transform:rotate(${i%2?2:-2}deg)"><b>${i%2?'きまり':'届け出'}</b>${i%2?'<p>一、灯りを持つ者は通す</p><p>一、影は通さない</p>':'<p>名前　旅人</p><p>持ち物　灯り、硬貨</p>'}<hr><hr><hr></div>`,
 oswin:(s,o,i)=>`<div class="w ow"><h6>${s}<span>×</span></h6>${i?`<p>${esc(o.line)}</p>`:!o.ch?'<p>（写真）</p>':`<img src="${url('b',o.ch,o.base)}" alt=""><img class="cc" src="${url('c',o.ch,o.base)}" alt="">`}</div>`,
 icons2:()=>`<div class="i2">${['map','key','coin'].map((x,i)=>`<span>${ic(x)}<small>${['地図','鍵','ごみ箱'][i]}</small></span>`).join('')}</div>`,taskbar:()=>`<div class="w tk"><span>はじめ</span><span>23:41</span></div>`,
 radar:()=>`<div class="w ra"><svg viewBox="0 0 60 60"><g fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"><path d="M30 6L53 23L44 50H16L7 23Z"/><path d="M30 18L41.500 26.500L37 40H23L18.500 26.500Z"/><path d="M30 30V6M30 30L53 23M30 30L44 50M30 30L16 50M30 30L7 23"/></g><path d="M30 9L46 25L37 41L19 46L16 26Z" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="1.600"/></svg></div>`,
 grades:()=>`<div class="w gd2">${[['足','A'],['灯り','S'],['力','C'],['知恵','B'],['運','D']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`,
 big:()=>`<div class="bg">たどり着いた</div>`,rows:()=>`<div class="w rw">${[['歩いた道','3.2 km'],['拾った物','7'],['見のがした灯り','2']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`
};
function card(n,on,i){return `<div class="w cd${on?' on':''}"><span>${ic(i||{灯り:'lamp',地図:'map',金貨:'coin'}[n]||'lamp')}</span><b>${n}</b>${i?'':`<small>${{灯り:'影が近寄らない',地図:'次の道が見える',金貨:'店で1度だけ得'}[n]}</small>`}</div>`}
// o: {ui:見た目の型, ch:キャラの型(null=骨組み), line:せりふ, base:画像の場所}
function uiHTML(st,o){const k=SKIN[o.ui],W=st.pt?60:160;let n=0;o={g:k.g,base:'img/',...o};
 const bl=st.blocks.map(([t,x,y,w,h,s])=>{const pos=`left:${x/W*100}%;top:${y}%;width:${w/W*100}%;height:${h}%`;
  if((t==='char'||t==='ghost'||t==='foe')&&!o.mini)return o.ch?`<img class="ch ${t}" style="${pos}" src="${url(t==='foe'?'f':'c',o.ch,o.base)}" alt="">`:`<div class="ph" style="${pos}"><span>${t==='foe'?'敵':'人物'}</span></div>`;
  const i=t==='doc'||t==='oswin'?n++:0;return `<div class="bk" style="${pos}">${R[t](s||'',o,i)}</div>`}).join('');
 return `<div class="ui${st.pt?' pt':st.wide?' wd':''}${o.ch||o.flat?'':' wf'}${o.mini?' mn2':''}"><div class="scr" style="${o.ch?`background-image:url(${url('b',o.ch,o.base)});`:o.flat?`background:${o.flat};`:''}${skinCSS(o.ui)}${bl}${o.note?`<div class="bk" style="inset:0">${R.note(o.note)}</div>`:''}</div></div>`}
// 画像の場所。data-pack があれば束(pack/*.json)から、なければ img/ から読む
const img={},pack=()=>document.documentElement.hasAttribute('data-pack'),none='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',jobs={};
function url(k,id,base='img/'){return pack()?img[k+'-'+id]||none:`${base}${k}-${id}.webp`}
function ensure(id,part){if(!pack())return Promise.resolve();const n=TYPES.find(t=>t.id===id).fam+'-'+part;
 return jobs[n]||(jobs[n]=fetch(`pack/${n}.json`).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(o=>{for(const k in o)if(/^[a-z]-[a-z0-9]+$/.test(k)&&o[k].startsWith('data:image/webp'))img[k]=o[k];document.querySelectorAll('img[data-n]').forEach(e=>{if(img[e.dataset.n])e.src=img[e.dataset.n],e.removeAttribute('data-n')})}).catch(e=>{delete jobs[n];throw e}))}
const loaded=new Set;
function loadFont(id){const f=SKIN[id].font;if(loaded.has(f))return;loaded.add(f);const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${f.replace(/ /g,'+')}${SKIN[id].w==='400'?'':':wght@'+SKIN[id].w}&display=swap`;document.head.append(l)}
Object.assign(window.TM,{url,ensure,uiHTML,SKIN,loadFont,ic,gauge,esc});
}
