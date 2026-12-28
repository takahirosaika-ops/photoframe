/* 4にんまでの つうしん。へやを つくった たんまつが まんなかに なり、みんなに「いまの ようす」を まるごと おくる。
   だから とちゅうで きれても、つなぎなおせば すぐ おいつく（おくりなおしの きろくは いらない）
   へや：Net.host() on.code(すうじ) ask(sid,info)→true/false back(sid) down(sid) bye(sid) msg(sid,もの)／Net.to(sid,もの)
   はいる：Net.join(すうじ,info) on.open() down() up() msg(もの)／Net.send(もの)／どちらも on.fail(わけ) */
window.Net=(()=>{
const PRE='kudamachi-minna-v1-',L=location.hostname==='localhost',OPT=()=>L?{host:'localhost',port:9000,path:'/',config:{iceServers:[]}}:{};
let me=null;try{me=sessionStorage.getItem('minna-sid')}catch(e){}if(!me){me=Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('minna-sid',me)}catch(e){}}
let P=null,C=null,role='',code='',info=null,tm=0,tries=0,busy=false,ever=false,lost=0,rx=0;const G=new Map(),N={on:{},live:false},ev=(k,...v)=>N.on[k]&&N.on[k](...v),now=()=>performance.now();
const put=(c,o)=>{try{if(c&&c.open)c.send(o)}catch(e){}},cut=c=>{try{c&&c.close()}catch(e){}};
/* へやを つくった ほう */
function guest(c){const sid=c.metadata&&c.metadata.sid;if(!sid){cut(c);return}
 const go=()=>{let g=G.get(sid);if(g){const o=g.c;g.c=c;g.rx=now();g.dn=0;if(o&&o!==c)cut(o);ev('back',sid)}else{if(ev('ask',sid,c.metadata.info)!==true){put(c,{x:'full'});setTimeout(()=>cut(c),900);return}G.set(sid,{c,rx:now(),dn:0});ev('in',sid)}};
 if(c.open)go();else c.on('open',go);
 c.on('data',d=>{const g=G.get(sid);if(!g||g.c!==c||!d||typeof d!=='object')return;g.rx=now();if('b'in d){G.delete(sid);ev('bye',sid);setTimeout(()=>cut(c),200)}else if('m'in d)ev('msg',sid,d.m)});
 const dn=()=>{const g=G.get(sid);if(g&&g.c===c&&!g.dn){g.dn=now();ev('down',sid)}};c.on('close',dn);c.on('error',dn)}
function mk(){code=String(1000+Math.floor(Math.random()*9000));P=new Peer(PRE+code,OPT());P.on('open',()=>{if(!ever){ever=true;ev('code',code)}});P.on('error',err);P.on('connection',guest)}
/* はいる ほう */
function dial(){if(busy||!P||P.destroyed)return;if(P.disconnected){try{P.reconnect()}catch(e){}return}busy=true;const c=P.connect(PRE+code,{reliable:true,serialization:'json',metadata:{sid:me,info}});
 c.on('open',()=>{const o=C;C=c;if(o&&o!==c)cut(o);rx=now();busy=false;if(!ever){ever=true;ev('open')}else if(lost)ev('up');lost=0});
 c.on('data',d=>{if(c!==C||!d||typeof d!=='object')return;rx=now();if('b'in d||'x'in d){const k=d.x||'bye';N.close();ev('fail',k)}else if('m'in d)ev('msg',d.m)});c.on('close',()=>{if(c===C)drop()});c.on('error',()=>{busy=false;if(c===C)drop()});setTimeout(()=>busy=false,8000)}
function drop(){const c=C;C=null;cut(c);if(ever&&!lost){lost=now();ev('down')}}
function tick(){if(P&&P.disconnected&&!P.destroyed)try{P.reconnect()}catch(e){}
 if(role==='host'){for(const[s,g]of G){put(g.c,{p:1});if(!g.dn&&now()-g.rx>9000){g.dn=now();cut(g.c);ev('down',s)}}return}
 if(C&&C.open){put(C,{p:1});if(now()-rx>9000)drop()}else if(ever){if(now()-lost>120000){N.close();ev('fail','lost');return}dial()}}
function err(e){busy=false;const k=e&&e.type||'webrtc';if(ever)return;if(k==='unavailable-id'&&role==='host'&&tries++<5){P.destroy();mk();return}N.close();ev('fail',k)}
N.ok=()=>!!(window.Peer&&window.RTCPeerConnection);
N.host=()=>{N.close();role='host';tries=0;mk();tm=setInterval(tick,2000)};
N.join=(n,i)=>{N.close();role='join';code=n;info=i;P=new Peer(OPT());P.on('open',()=>{if(!ever)dial()});P.on('error',err);tm=setInterval(tick,2000);const p=P;setTimeout(()=>{if(p===P&&!ever){N.close();ev('fail','webrtc')}},25000)};
N.send=m=>put(C,{m});N.to=(s,m)=>{const g=G.get(s);g&&put(g.c,{m})};N.kick=s=>{const g=G.get(s);G.delete(s);if(g){put(g.c,{b:1});setTimeout(()=>cut(g.c),300)}};
N.close=()=>{clearInterval(tm);const p=P,L=[C,...[...G.values()].map(g=>g.c)].filter(c=>c&&c.open);N.live=L.length>0;L.forEach(c=>put(c,{b:1}));P=C=null;G.clear();const z=()=>{try{p&&p.destroy()}catch(e){}};L.length?setTimeout(z,250):z();ever=busy=false;lost=0;role=''};
N.role=()=>role;N._cut=()=>{if(role==='host')for(const g of G.values())cut(g.c);else drop()};return N})();
