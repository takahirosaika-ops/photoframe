/* わくわく ゆうえんち：ふたりで あそぶ ところ。ほんたいは park/play.js（ゲームの まちと おなじ もの）。つうしんは ../net.js
   ふたりの いちは Net.fast（1びょうに 12かい）、のる・おりる・スタンプは Net.send。のりものは、それぞれの たんまつで おなじように うごかす */
window.DUO=(()=>{
const $=i=>document.getElementById(i),HT='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#ff5b8a" stroke="#3a2447" stroke-width="1.6"/></svg>',OK=typeof Net!=='undefined'&&Net.ok();
/* ふたりの すわる ところ [へやを つくった こ, はいった こ]（よこ・うえ・うしろ。まんなかからの ずれ） */
const S=(x,y=0,z=0)=>[[-x,y,z],[x,y,z]],OFF={'くるくる てんぼうタワー':S(.5),'くるくる カップ':S(.5),'くもねこ ロープ タワー':[[0,0,0],[.64,0,0]],'せんすいかん':S(.45),'にもつ ひこうき':S(.27),'なみのり サーファー':S(.3),'ひこうじょう':S(.3),'くるりん スピナー':S(.3),'ぴょんぴょん タワー':[[0,0,0],[1.68,0,0]],'ゆらゆら かいぞくせん':[[0,0,0],[-1.2,0,0]],'きいろの すべりだい':[[0,0,-.4],[0,0,.5]],'ふねの すべりだい':[[0,0,-.4],[0,0,.5]],'しょうぼうの ポール':S(.36,0,-.1)};
let A,on=false,role='',st='',typed='',C2=null,sh2,tag,kart2,Q=null,tx=0,ty=0,sE=null,inv=-1,wait=null,pend=null,ms0=null,mine=[],his=[],hist=[],n=0,tog=0,oi=0,bub=0,nite=0,ov,pill,call,picked=false,dn=false,togD=0;
const D={side:0,quiet:false,pair:false,t:0},say=o=>{if(on)Net.send(o)},rideP=()=>Q&&Q.r>=0?A.SP[Q.r]:null,idx=e=>A.SP.indexOf(e),near=(a,b,d)=>Math.hypot(a.x-b.x,a.z-b.z)<d;
/* ---------- がめん ---------- */
function dom(){const s=document.createElement('style');s.textContent=`#dp{z-index:20}#kc,#code{font-size:56px;letter-spacing:.14em;margin-right:-.14em;line-height:1.05}#pad{display:grid;grid-template-columns:repeat(5,64px);gap:8px}#pad .btn{padding:0;font-size:24px}#pill{position:absolute;left:10px;top:64px;background:#fffaf2;border-radius:16px;box-shadow:inset 0 0 0 3px var(--ink);padding:5px 12px;text-align:left;font-size:15px;line-height:1.3;display:flex;gap:8px;align-items:center}#hud #ms{top:134px}#pill span{white-space:nowrap}#pill.on{background:var(--sun)}#pill b{white-space:nowrap;display:inline-flex;align-items:center;gap:3px}#call{right:22px;bottom:calc(30px + var(--b,104px)*1.5);width:calc(var(--b,104px)*.68);height:calc(var(--b,104px)*.68);font-size:15px;background:#d9c2ffd9}#me2{display:flex;gap:18px;align-items:end;justify-content:center}#me2 img{height:min(130px,26vh);display:block}@media(max-height:420px){#pill{top:52px;font-size:13px;padding:3px 10px}#hud #ms{top:104px}#kc,#code{font-size:42px}#pad .btn{min-height:42px}#dp .card{gap:7px;padding:10px 16px}}`;document.head.append(s);
 const r=$('menu').querySelector('.col>.r');r.innerHTML=(OK?'<button class="btn go big" data-m="host">へやを つくる</button><button class="btn on big" data-m="join">へやに はいる</button>':'')+'<button class="btn big" data-m="solo">ひとりで</button>';const h=$('home');h.textContent=OK?'ふたりで あそぼう':'この たんまつでは つなげないみたい';h.style.cssText='color:#fff;font-size:19px;text-shadow:0 0 4px #3a2447,0 0 4px #3a2447';
 ov=document.createElement('div');ov.className='ov';ov.id='dp';ov.hidden=true;$('ui').append(ov);ov.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;A.au();A.sfx('tap');tap(b.dataset.d)};
 pill=document.createElement('button');pill.id='pill';pill.hidden=true;$('hud').append(pill);pill.onclick=()=>{if(ms0==null||A.ride)return;A.au();A.sfx('tap');const e=A.SP[ms0];A.setGoal(A.goal===e?null:e);hud()};
 call=document.createElement('button');call.id='call';call.className='pd';call.textContent='おーい';call.hidden=true;$('hud').append(call);call.onclick=()=>{if(oi>0||!on)return;A.au();oi=2;voice();say({k:'oi'});if(!A.ride)A.joy=1;A.note('ともだちを よんだよ',1.6)}}
const voice=()=>{A.tn2(440,660,0,.22,.16);A.tn2(660,600,.2,.4,.16)},card=h=>{ov.hidden=false;ov.innerHTML=`<div class="card">${h}</div>`},shut=()=>{ov.hidden=true;ov.innerHTML=''},QT='<button class="btn" data-d="x">やめる</button>';
const place=()=>'<div class="r"><button class="btn on big" data-d="st">ちゅうしゃじょうから</button><button class="btn go big" data-d="go">いりぐちから</button></div>',two=()=>`<div id="me2"><img src="park/f${A.sv.ch}b.webp" alt=""><img src="park/f${sE.c}b.webp" alt=""></div>`;
function keys(t){st='key';card(`<div id="kt">${t||'あいての がめんの すうじを いれてね'}</div><div id="kc" class="f">----</div><div id="pad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="btn" data-d="${n}">${n}</button>`).join('')}</div>${QT}`);typed=''}
function tap(d){if(/^\d$/.test(d)){if(st!=='key'||typed.length>3)return;typed+=d;$('kc').textContent=(typed+'----').slice(0,4);if(typed.length===4){$('kt').textContent='つないで いるよ。まってね';Net.join(typed)}return}
 if(d==='x'){off();shut();return}if(d==='ok'){shut();return}
 if(d==='st'||d==='go'){if(role==='host'&&on){say({k:'go!',p:d,t:A.sv.time});next(0)}shut();st='';A.start(d)}}
function lobby(){st='lob';if(!sE)return;card(two()+(role==='host'?'<div>つながったよ！　どこから いく？</div>'+place():'<div>つながったよ！　ともだちが ばしょを えらんで いるよ</div>')+QT)}
/* ---------- つながる・きれる ---------- */
function off(){const w=role;role='';on=false;D.pair=false;D.quiet=false;D.side=0;if(w)Net.close();drop();sE=null;ms0=null;n=0;wait=null;inv=-1;pend=null;if(pill)pill.hidden=call.hidden=true;if(nite){nite=0;A.sv.time=0;A.sky()}}
function drop(){if(Q)away();if(C2){C2.g.parent&&C2.g.parent.remove(C2.g);C2=null}if(sh2)sh2.visible=tag.visible=bubS.visible=kart2.visible=false;Q=null}
if(OK)Net.on={code(c){$('code')&&($('code').textContent=c)},open(){on=true;D.side=role==='host'?-1:1;D.quiet=role!=='host';Net.send({k:'hi',c:A.sv.ch,p:picked});A.sfx('ok')},down(){dn=true;A.note('つなぎなおして いるよ…',60)},up(){dn=false;A.note('また つながったよ',2)},
 fail(k){const was=on,q=A.mode;off();if(was){A.btn();A.ms();if(q){A.note('ともだちは おうちに かえったよ。ひとりでも あそべるよ',5)}else{st='';card('<div>ともだちが やめたよ</div><button class="btn go" data-d="ok">もどる</button>')}}else if(k==='peer-unavailable'){role='join';keys('その すうじの へやは ないみたい。もういちど いれてね')}else card('<div>うまく つながらなかったよ。<br>Wi-Fiを たしかめて、もういちど やってみてね</div><button class="btn go" data-d="ok">もどる</button>')},
 msg(m){({hi(){let c=m.c;if(role==='join'&&c===A.sv.ch&&!picked){/* おなじ こに なったら、はいった ほうを かえる */A.sv.ch=1-c;A.setCh();Net.send({k:'hi',c:A.sv.ch,p:true})}sE={c};mkQ();if(!A.mode)lobby();else mkC()},
  'go!'(){A.sv.time=m.t;A.sky();shut();st='';A.start(m.p)},
  inv(){inv=m.i;if(m.i<0){A.btn();A.ms();return}if(wait&&idx(wait)===m.i){go(m.i);return}if(A.ride){return}A.sfx('ok');A.btn();A.ms()},
  go(){go(m.i)},
  bd(){if(!Q)return;Q.r=m.i;inv=-1;tog=0;const e=A.SP[m.i],o=e.o;if(!(A.ride&&A.ride.o===o)){D.t=0;o.e=0;o.go&&o.go();if(wait===e){/* さきに のった */wait=null}}if(o.kart){Q.x=Q.tx=-404;Q.z=Q.tz=-297}fix();if(!A.ride&&!near(A.P,e,40))A.note(`ともだちが 「${e.n}」に のったよ`,2.6);A.btn();A.ms()},
  lv(){if(!Q)return;away();Q.x=Q.tx=m.x;Q.z=Q.tz=m.z;Q.a=m.a;if(m.w)Q.joy=1.9;A.btn()},
  ht(){const e=rideP();if(e&&e.o.hit)e.o.hit(e.o)},
  sc(){const e=rideP();if(!e||!A.ride||A.ride!==e)return;const o=e.o;if(o.tg){const t=o.tg[m.i];if(t&&!t.dn){t.hit=1;t.dn=1;o.sc++;A.sfx('hit')}}else if(o.f)o.f[m.i]=Math.max(0,o.f[m.i]-.34)},
  ac(){his.push([m.i,A.now]);if(Q&&!Q.joy)Q.joy=1.2;chk()},
  nx(){n=m.n;const w=m.w;setM(m.i);if(w)party()},
  el(){/* ともだちが エレベーターに のった。ちかくに いれば いっしょに のる */const up=!!m.u;if(!Q||A.ride||A.busy||HOTEL.cut||up!==(A.lvl===0)||((v)=>Math.hypot(A.P.x-v[0],A.P.z-v[1])>7)(up?HOTEL.EV:HOTEL.EV6))return;const e=A.SP.find(s=>s.n===(up?'エレベーター':'6かいの ろうか'));A.P.z=(up?HOTEL.EV:HOTEL.EV6)[1]-m.s;HOTEL.lift(e,true)},
  oi(){voice();bub=3;A.note(far()>70?'ともだちが よんで いるよ。ちずで あいに いけるよ':'ともだちが よんで いるよ',3)}})[m.k]?.()}};
function mkQ(){Q=Q||{x:A.P.x,z:A.P.z,a:0,v:0,w:0,r:-1,tx:0,tz:0,ta:0,tv:0,age:9,joy:0,eat:0,seen:false}}
function mkC(){if(C2||!sE)return;C2=A.chara(sE.c);C2.g.rotation.order='YXZ';C2.g.visible=false;A.scene.add(C2.g)}
const far=()=>Q?Math.hypot(Q.x-A.P.x,Q.z-A.P.z):0;
/* ---------- いっしょに のる ---------- */
const home=o=>{if(!o.seat)return;o.b0=o.b0||o.seat.position.clone();o.seat.position.copy(o.b0);if(o.s2)o.b2=o.b2||o.s2.position.clone()};
/* ふたりの すわる ばしょを きめる */
function fix(){if(!C2)return;const e=rideP(),r=A.ride;D.pair=!!(e&&r===e);
 if(r&&!r.o.kart&&(!e||r!==e)){const o=r.o;home(o);o.sm=null;o.two=0;if(A.me.g.parent!==o.seat){o.seat.add(A.me.g)}A.me.g.position.set(0,-.55,0)}
 if(!e||e.o.kart){if(C2.g.parent!==A.scene){A.scene.add(C2.g);C2.g.scale.setScalar(1)}C2.g.rotation.set(0,0,0);return}
 const o=e.o;home(o);C2.g.rotation.set(0,0,0);C2.g.scale.setScalar(.92);
 if(!D.pair){o.sm=null;o.two=0;o.seat.add(C2.g);C2.g.position.set(0,-.55,0);return}
 const host=D.side<0,F=OFF[e.n]||S(.33),mi=F[host?0:1],hi=F[host?1:0];
 if(o.s2){o.two=1;const a=host?o.seat:o.s2,b=host?o.s2:o.seat;o.sm=a;a.add(A.me.g);A.me.g.position.set(0,-.55,0);b.add(C2.g);C2.g.position.set(0,-.55,0)}
 else{o.sm=null;o.seat.translateX(mi[0]);o.seat.translateY(mi[1]);o.seat.translateZ(mi[2]);o.seat.add(A.me.g,C2.g);A.me.g.position.set(0,-.55,0);C2.g.position.set(hi[0]-mi[0],-.55+hi[1]-mi[1],hi[2]-mi[2])}A.snap()}
/* ともだちが おりた */
function away(){const e=rideP();if(!e)return;Q.r=-1;D.pair=false;const o=e.o;if(!(A.ride&&A.ride===e)){o.e=0;home(o);o.two=0;o.sm=null}kart2.visible=false;fix()}
function go(i){inv=-1;wait=null;pend=[A.SP[i],0];$('pn').hidden=true}
function unwait(q){if(!wait)return;wait=null;if(!q)say({k:'inv',i:-1});A.btn();A.ms()}
D.want=e=>{if(!on||!Q||dn)return false;const o=e.o;if(rideP()===e){if(o.T&&D.t/o.T>.55){A.note('もうすぐ おりてくるよ。まっててね');A.sfx('tap');return true}return false}
 if(inv===idx(e)){say({k:'go',i:inv});go(inv);return true}
 if(Q.r<0&&(far()<16||near(Q,e,16))){if(wait)return false;wait=e;say({k:'inv',i:idx(e)});A.sfx('ok');A.btn();A.ms();return true}return false};
D.act=()=>{if(!on||A.ride)return false;if(pend)return true;if(wait){if(A.near===wait){const e=wait;unwait();A.board(e)}else unwait();return true}
 if(inv>=0){say({k:'go',i:inv});go(inv);return true}return false};
D.btn=a=>{if(!on||A.ride)return;if(wait){a.hidden=false;a.innerHTML='ひとりで<br>のる'}else if(inv>=0){a.hidden=false;a.innerHTML='いっしょに<br>'+(A.SP[inv].o.lb||'のる')}};
D.ms=e=>{if(!on||A.ride)return false;if(wait){e.hidden=false;e.textContent=`「${wait.n}」　ともだちを まって いるよ`;return true}if(inv>=0){e.hidden=false;e.textContent=`ともだちが 「${A.SP[inv].n}」に さそって いるよ`;return true}return false};
D.join=o=>{const e=rideP();return on&&e&&e.o===o&&!o.kart?{t:D.t}:null};
D.on=o=>{const e=rideP();return !!(e&&e.o===o)};
D.board=e=>{if(!on)return;wait=null;tog=0;say({k:'bd',i:idx(e)});fix()};
D.left=(e,w)=>{if(!on)return;D.t=A.rT;say({k:'lv',x:A.P.x,z:A.P.z,a:A.P.a,w:w?1:0});if(e.o.seat){home(e.o);e.o.sm=null;e.o.two=0}D.pair=false;setTimeout(fix,0)};
D.hit=()=>{if(on)say({k:'ht'})};D.shot=i=>{if(on&&D.pair)say({k:'sc',i})};
/* ---------- ふたりの おねがい ---------- */
D.lift=u=>{if(on)say({k:'el',u:u?1:0,s:A.P.z<(u?HOTEL.EV:HOTEL.EV6)[1]?1:-1})};
D.did=e=>{if(!on)return;const i=idx(e);mine.push([i,A.now]);if(e.k!=='r')say({k:'ac',i});if(ms0===i&&e.k!=='r'&&!his.some(h=>h[0]===i&&A.now-h[1]<60))setTimeout(()=>on&&ms0===i&&A.note('ともだちも きたら できあがり！',3),900);chk()};
const T0={r:e=>`「${e.n}」に<br>いっしょに のろう`,f:e=>`「${e.n}」を<br>いっしょに たべよう`,m:e=>e.o&&e.o.shop?`「${e.n}」を<br>いっしょに のぞこう`:`「${e.n}」を<br>いっしょに みよう`};
function chk(){if(role!=='host'||ms0==null)return;const f=L=>L.some(h=>h[0]===ms0&&A.now-h[1]<60);if(A.SP[ms0].k!=='r'&&f(mine)&&f(his)){next(1)}}
function next(w){/* つくった こが きめる */if(w)n++;const c={x:A.P.x>5&&!w?-60:A.P.x>5?-60:A.P.x,z:A.P.x>5?-200:A.P.z},L=A.SP.map((e,i)=>[e,i]).filter(([e,i])=>e.x<5&&!e.ht&&!hist.includes(i)&&Math.hypot(e.x-c.x,e.z-c.z)>25),R=Math.random(),k=n%5===0||R<.6?'r':R<.8?'f':'m';let q=L.filter(a=>a[0].k===k&&Math.hypot(a[0].x-c.x,a[0].z-c.z)<150);if(!q.length)q=L.filter(a=>a[0].k===k);if(!q.length)q=L;const i=q[Math.floor(Math.random()*q.length)][1];hist.push(i);if(hist.length>14)hist.shift();mine=[];his=[];say({k:'nx',i,n,w});setM(i);if(w)party()}
function setM(i){const old=ms0;ms0=i;tog=0;if(!A.goal||old!=null&&idx(A.goal)===old)setTimeout(()=>{if(ms0===i&&A.mode&&!A.goal)A.setGoal(A.SP[i])},old==null?50:3500);if(old!=null&&A.goal&&idx(A.goal)===old)A.setGoal(null);hud()}
function hud(){if(!pill)return;pill.hidden=!on||ms0==null||!A.mode;if(pill.hidden)return;const e=A.SP[ms0];pill.className=A.goal===e?'on':'';pill.innerHTML=`<b>${HT}${n}</b><span>${T0[e.k](e)}</span>`}
function party(){A.sfx('win');heart=2.6;if(!A.ride)A.joy=2.2;if(Q)Q.joy=2.2;const big=n%5===0;A.note(big?`なかよし ${n}こ！　はなびが あがるよ`:`できた！　なかよし ${n}こ`,big?5:3.4);if(big&&!A.sv.time){nite=70;A.sv.time=1;A.sky()}else if(big)nite=0}
/* ---------- えがく もの ---------- */
let bubS,heart=0,HS=[];
function label(t,bg,w=300){const c=document.createElement('canvas');c.width=w;c.height=88;const g=c.getContext('2d'),R=(x,y,W,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+W,y,x+W,y+h,r);g.arcTo(x+W,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+W,y,r);g.fill()};g.fillStyle='#3a2447';R(2,2,w-4,84,34);g.fillStyle=bg;R(9,9,w-18,70,28);g.fillStyle='#3a2447';g.font='800 44px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.fillText(t,w/2,60);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false,depthTest:false}));s.renderOrder=9;s.k=w/88;s.visible=false;A.scene.add(s);return s}
D.init=a=>{A=a;A.now=0;dom();sh2=A.shade.clone();sh2.visible=false;A.scene.add(sh2);kart2=A.mkK();kart2.visible=false;tag=label('ともだち','#d9c2ff',230);bubS=label('おーい！','#ffd23f',250);const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ff5b8a';g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(32,56);g.bezierCurveTo(-8,28,8,2,32,18);g.bezierCurveTo(56,2,72,28,32,56);g.stroke();g.fill();const m=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,fog:false,depthWrite:false});for(let i=0;i<14;i++){const s=new THREE.Sprite(m);s.visible=false;A.scene.add(s);HS.push(s)}
 $('menu').addEventListener('click',e=>{if(e.target.closest('[data-c]'))picked=true})};
D.menu=k=>{if(k==='host'){role='host';st='code';card(`<div>ともだちの がめんで「へやに はいる」を おして、<br>この すうじを いれてね</div><div id="code" class="f">…</div>${QT}`);Net.host();return true}if(k==='join'){role='join';keys();return true}if(k==='solo'){role='';card('<div>どこから いく？</div>'+place()+QT);return true}return false};
D.started=()=>{if(!on)return;mkQ();mkC();Q.x=Q.tx=A.P.x;Q.z=Q.tz=A.P.z;call.hidden=false;hud()};
D.quit=()=>{if(role)off()};
const wv={x:0,y:0,z:0};
D.tick=dt=>{A.now+=dt;if(heart>0||HS[0].visible){heart-=dt;HS.forEach((s,i)=>{const t=(2.6-heart)-i*.07;s.visible=heart>0&&t>0&&!A.ride;if(!s.visible)return;const b=i%2&&Q&&C2&&C2.g.visible&&far()<30?Q:A.P;s.position.set(b.x+Math.sin(i*2.4+t)*.9,A.HY(b.x,b.z)+1.2+t*1.5,b.z+Math.cos(i*2.4+t)*.9);s.scale.setScalar(.34*Math.max(0,1-t/2.6)+.12)})}
 if(!on||!Q||!A.mode)return;if(oi>0)oi-=dt;if(nite>0){nite-=dt;if(nite<=0){nite=0;A.sv.time=0;A.sky()}}
 /* おくる */ty-=dt;if(ty<=0){ty=.08;const P=A.P;Net.fast({x:+P.x.toFixed(2),z:+P.z.toFixed(2),a:+P.a.toFixed(3),v:+P.v.toFixed(2),e:A.eat>0?1:0,l:A.lvl,y:HOTEL.cut?+P.y.toFixed(2):-1,j:A.joy>0?1:0,r:HOTEL.ring})}
 /* さそわれて いた ものに のる */if(pend&&!A.busy&&!A.ride&&$('pn').hidden){const e=pend[0];pend=null;A.board(e)}
 if(wait&&(!near(A.P,wait,7)||A.ride))unwait();
 const e=rideP();if(e){D.t+=dt;if(D.pair)D.t=A.rT}
 /* いっしょに 4びょう のったら「おねがい」できた */if(D.pair||e&&e.o.kart&&A.ride===e){tog+=dt;if(role==='host'&&tog>4&&ms0===Q.r)next(1)}
 if(!C2)return;const sc=A.scene;let vis;Q.age+=dt;if(Q.joy>0)Q.joy=Math.max(0,Q.joy-dt);
 if(e&&!e.o.kart){vis=!(e.o.dark&&!D.pair);C2.g.visible=vis;sh2.visible=false;kart2.visible=false;C2.g.getWorldPosition(V);A.draw(C2,true,0,0,false,0);Q.x=e.x;Q.z=e.z}
 else{const k=!!e,ag=Math.min(.25,Q.age),X=Q.tx+Math.sin(Q.ta)*Q.tv*ag,Z=Q.tz-Math.cos(Q.ta)*Q.tv*ag,d=Math.hypot(X-Q.x,Z-Q.z),f=d>9?1:Math.min(1,dt*11);Q.x+=(X-Q.x)*f;Q.z+=(Z-Q.z)*f;let da=Q.ta-Q.a;while(da>Math.PI)da-=A.TAU;while(da<-Math.PI)da+=A.TAU;Q.a+=da*Math.min(1,dt*12);Q.v+=(Q.tv-Q.v)*Math.min(1,dt*10);Q.w+=Q.v*dt*2.1;const yt=Q.hy>=0?Q.hy:Q.l?HOTEL.F6:HOTEL.lv?0:A.HY(Q.x,Q.z);Q.yy=Q.yy==null||Math.abs(Q.yy-yt)>3?yt:Q.yy+(yt-Q.yy)*Math.min(1,dt*16);const y=Q.yy,pool=A.WD.inP(Q.x,Q.z,A.OUTER.POOL);C2.g.position.set(Q.x,y+(k?.5:pool?-.16:.02),Q.z);C2.g.rotation.y=-Q.a;vis=!A.dark&&Q.seen;C2.g.visible=vis;if(Q.rg&&!C2.rg){C2.rg=HOTEL.mkRing();C2.rg.position.y=.52;C2.g.add(C2.rg)}if(C2.rg){C2.rg.visible=!!Q.rg;if(Q.rg)C2.rg.children.forEach(m=>m.material.color.set(HOTEL.RC[Q.rg-1][m.i%2]))}sh2.visible=vis;sh2.position.set(Q.x,y+.13,Q.z);kart2.visible=vis&&k;if(k){kart2.position.set(Q.x,.12,Q.z);kart2.rotation.y=-Q.a}A.draw(C2,k,Q.v,Q.w,Q.eat>0,k?0:Q.hy>=0&&Q.j?1:Q.joy);C2.g.getWorldPosition(V)}
 /* なまえの ふだ・よびごえ：とおくても みえる */const dc=V.distanceTo(A.cam.position),on1=vis&&dc>3.5&&!(D.pair&&A.view===1);if(bub>0)bub-=dt;const h=Math.max(.36,dc*.034);tag.visible=on1&&!(bub>0);bubS.visible=vis&&bub>0;for(const s of[tag,bubS]){s.scale.set(h*s.k,h,1);s.position.set(V.x,V.y+1.75+h*.7,V.z)}
 call.hidden=!!A.ride&&D.pair;tx-=dt;if(tx<0){tx=.5;hud()}};
const V=new THREE.Vector3();if(OK)Net.on.fast=f=>{if(!Q)return;Q.tx=f.x;Q.tz=f.z;Q.ta=f.a;Q.tv=f.v;Q.eat=f.e;Q.l=f.l||0;Q.hy=f.y>=0?f.y:-1;Q.j=f.j;Q.rg=f.r||0;Q.age=0;if(!Q.seen){Q.seen=true;Q.x=f.x;Q.z=f.z;Q.a=f.a}};
/* ---------- ちず ---------- */
const dot=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#8a4fe0';g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.4,0,7);g.fill()};
D.mini=(g,p,z,c,s)=>{if(!on||!Q)return;let a=(Q.x-p[0])*z,b=(Q.z-p[1])*z;[a,b]=[a*c-b*s,a*s+b*c];const d=Math.hypot(a,b);if(d>102){a*=102/d;b*=102/d}dot(g,120+a,120+b,12)};
D.map=(p,g,f)=>{if(!on||!Q)return;const[x,y]=f(Q.x,Q.z);dot(g,x,y,17);g.font='800 30px "M PLUS Rounded 1c",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#fff';g.strokeText('ともだち',x,y-26);g.fillStyle='#5a2fa0';g.fillText('ともだち',x,y-26);const b=document.createElement('button');b.className='btn on';b.id='toF';b.textContent='ともだちの ところへ いく';b.onclick=e=>{e.stopPropagation();A.au();A.sfx('ok');p.hidden=true;const fd=$('fd');fd.style.opacity=1;setTimeout(()=>{HOTEL.stop();A.setL(Q.hy>=0?0:Q.l);let q=[Q.x,Q.z];if(Q.hy>=0)q=HOTEL.EV;for(let r=1.2;r<14;r+=.8){let ok=0;for(let i=0;i<12&&!ok;i++){const X=Q.x+Math.sin(i*.5236)*r,Z=Q.z+Math.cos(i*.5236)*r;if(A.reach(X,Z)&&A.WD.free(X,Z,.4)){q=[X,Z];ok=1}}if(ok)break}A.warp(q[0],q[1]);A.btn();A.P.a=Math.atan2(Q.x-q[0],-(Q.z-q[1]));fd.style.opacity=0},360)};p.querySelector('.r').append(b)};
D.test={get Q(){return Q},get on(){return on},get ms(){return ms0},get n(){return n},get wait(){return wait},get inv(){return inv},get C2(){return C2},setM(i){ms0=i;mine=[];his=[];say({k:'nx',i,n,w:0});hud()},get tag(){return tag},fix};return D})();
