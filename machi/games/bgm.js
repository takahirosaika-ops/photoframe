/* じぶんの うたを ゲームの BGMに する。どれみ ピアノの「うたを つくる」（localStorage doremi-piano-v1）を よんで ばんそうを つけて くりかえす
   つかいかた：MyBgm.start({id:'kart',def:'コースの きょく',style:'race|march|calm',when:()=>はやさ(0で とめる)}); MyBgm.button(ボタン) */
window.MyBgm=(()=>{
const K='machi-bgm',SPB=[80,110,150],get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const songs=()=>{const s=get('doremi-piano-v1',{});return(s.my||[]).map((a,i)=>{a=a||[];return a.some(n=>n[0])?{a,bpm:SPB[(s.sp||[])[i]??1]}:null})};
const pick=id=>{const v=get(K,{})[id];return v>=0&&songs()[v]?v:-1};
const put=(ids,v)=>{const o=get(K,{});for(const i of[].concat(ids))o[i]=v;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
const GAMES=['kart','obento','kirakira','umi','farm'];
/* tune＝そのゲームの はじめからの きょく。えらんで いないとき（-1）に ながす。-2＝おんがく なし */
const off=id=>get(K,{})[id]===-2;
/* ばんそう：うたに あう ちょうを さがして、1しょうせつごとに わおんを えらぶ */
const MAJ=[0,2,4,5,7,9,11],CH=[[0,[0,4,7]],[5,[0,4,7]],[7,[0,4,7]],[9,[0,3,7]],[2,[0,3,7]],[4,[0,3,7]]];
function arrange(s){let t=0;const N=[];for(const[p,d]of s.a){if(p)N.push({t,d,p});t+=d}const bars=Math.max(1,Math.ceil(t/4-.001));let key=0,best=-1;
 for(let k=0;k<12;k++){let v=k===0?.6:0;for(const n of N)if(MAJ.includes((n.p-k+120)%12))v+=n.d;const l=N[N.length-1];if((l.p-k+120)%12===0)v+=.5;if(v>best+.001){best=v;key=k}}
 const ch=[];for(let b=0;b<bars;b++){let bv=-1,bc=0;CH.forEach(([r,q],i)=>{let v=[.5,.25,.3,.2,.1,0][i];if((b===0||b===bars-1)&&i===0)v+=.8;if(b===bars-2&&i===2)v+=.5;for(const n of N){const o=Math.min(n.t+n.d,b*4+4)-Math.max(n.t,b*4);if(o>0&&q.includes((n.p-key-r+240)%12))v+=o*(n.t%2<.01?1.3:1)}if(v>bv){bv=v;bc=i}});ch.push([(CH[bc][0]+key)%12,CH[bc][1]])}
 return{N,ch,key,len:bars*4,bpm:s.bpm}}
let ac,out,nz,o,A=null,cur=-2,bt=0,st=0,rd=0,open=false,box;
function au(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();out.threshold.value=-20;const g=ac.createGain();g.gain.value=.8;out.connect(g);g.connect(ac.destination);nz=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state!=='running')ac.resume()}catch(e){}}
const hz=p=>440*Math.pow(2,(p-69)/12);
function ton(p,t,d,v,ty){const w=ac.createOscillator(),g=ac.createGain();w.type=ty;w.frequency.value=hz(p);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(v*.45,t+Math.max(.03,d*.8));g.gain.linearRampToValueAtTime(.0001,t+d);w.connect(g);g.connect(out);w.start(t);w.stop(t+d+.02)}
function hit(t,v,f,d){const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q);q.connect(g);g.connect(out);s.start(t);s.stop(t+d)}
function kick(t){const w=ac.createOscillator(),g=ac.createGain();w.frequency.setValueAtTime(130,t);w.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);w.connect(g);g.connect(out);w.start(t);w.stop(t+.16)}
const F={race:1.25,march:1.05,calm:.85};
/* st＝8ぶおんぷ いくつめか */
function tick(){if(!o)return;const p=pick(o.id),own=p<0&&o.tune&&!off(o.id);let r=p<0&&!own||document.hidden?0:open?1:+o.when()||0;if(!r||!ac||ac.state!=='running'){bt=0;st=0;return}
 if(p!==cur||!A||!bt){cur=p;A=arrange(p<0?o.tune:songs()[p]);bt=ac.currentTime+.08;st=0;rd=0}
 while(bt<ac.currentTime+.3){const u=30/(A.bpm*F[o.style]*r),b=st/2,e=b+.5,c=A.ch[Math.floor(b/4)],calm=o.style==='calm',s=st%8;
  for(const n of A.N)if(n.t>=b-.001&&n.t<e-.001){const t=bt+(n.t-b)*2*u,d=Math.min(n.d*2*u*.92,2.4);ton(n.p,t,d,.2,'triangle');ton(n.p+(rd%2?12:0),t,d*.8,calm?.03:.05,calm?'sine':'square')}
  const bs=36+c[0]+(c[0]>7?-12:0);if(calm){if(s===0)ton(bs+12,bt,u*7,.16,'triangle');ton(48+c[0]+[0,c[1][1],7,12,7,c[1][1],7,c[1][1]][s],bt,u*1.7,.055,'sine')}
  else{if(s%2===0)ton(bs+(s===4?7:0),bt,u*1.5,.26,'triangle');if(o.style==='race'||s%2)for(const q of c[1])ton(48+c[0]+q,bt,u*.7,s%2?.035:.018,'square');if(s%4===0)kick(bt);if(s%4===2)hit(bt,.2,1800,.1);hit(bt,.05,7000,.03)}
  bt+=u;if(++st>=A.len*2){st=0;rd++}}}
/* えらぶ がめん */
const NOTE='<svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true"><path d="M10 19V6l11-3v13" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/><ellipse cx="7" cy="19.5" rx="3.8" ry="3" fill="currentColor"/><ellipse cx="18" cy="16.5" rx="3.8" ry="3" fill="currentColor"/></svg>';
function show(){au();if(!box){const c=document.createElement('style');c.textContent='.mbg{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(30,25,45,.5);padding:10px;font:800 17px/1.3 "M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif;color:#2a2a2e}.mbg[hidden]{display:none}.mbg>div{background:#fdfcf7;border-radius:22px;padding:14px 20px;width:min(520px,100%);max-height:100%;overflow:auto;display:grid;gap:9px;box-shadow:inset 0 0 0 4px #2a2a2e}.mbg h2{margin:0;font-size:21px;text-align:center}.mbg p{margin:0;font-size:15px;text-align:center}.mbg .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mbg button{font:inherit;color:#2a2a2e;border:0;min-height:50px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 3px #2a2a2e;padding:4px 10px;cursor:pointer}.mbg button.on{background:#d8344a;color:#fff}.mbg button:disabled{color:#77777f;background:#ecebe5;box-shadow:inset 0 0 0 2px #b9b9bf}.mbg small{display:block;font-size:13px}';document.head.append(c);box=document.createElement('div');box.className='mbg';for(const e of['pointerdown','touchmove','keydown'])box.addEventListener(e,v=>v.stopPropagation());document.body.append(box);
  box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b&&b.dataset.x){box.hidden=true;open=false;return}if(b){put(o.id,+b.dataset.i);cur=-2;draw();tick()}}}
 open=true;box.hidden=false;draw()}
function draw(){const s=songs(),p=pick(o.id),none=!s.some(Boolean);box.innerHTML=`<div role="dialog" aria-label="BGMを えらぶ"><h2>BGMを えらぼう</h2><div class="g"><button data-i="-1" class="${p<0&&!off(o.id)?'on':''}">${o.def}</button>${o.tune?`<button data-i="-2" class="${off(o.id)?'on':''}">おんがく なし</button>`:''}${s.map((v,i)=>v?`<button data-i="${i}" class="${p===i?'on':''}">じぶんの うた ${i+1}</button>`:'').join('')}</div>${none?'<p>「どれみ ピアノ」の「うたを つくる」で つくると、ここで えらべるよ</p>':''}<button data-x="1">とじる</button></div>`}
addEventListener('pointerdown',()=>{if(o&&(o.tune||pick(o.id)>=0))au()},true);addEventListener('keydown',()=>{if(o&&(o.tune||pick(o.id)>=0))au()},true);
return{start(c){o=c;setInterval(tick,70)},button(b){b.innerHTML=NOTE+(b.dataset.t?b.dataset.t:'');b.setAttribute('aria-label','BGMを えらぶ');b.onclick=show},on:()=>!!o&&pick(o.id)>=0,setAll:v=>put(GAMES,v),songs,arrange,st:()=>({cur,st,rd,bt,A})}})();
