/* 2だいの つうしん。どの たいせんゲームでも つかう。
   Net.host() / Net.join(すうじ4つ) → Net.send(もの)
   Net.on = {code(すうじ), open(), msg(もの), down(), up(), fail(わけ)}
   きれたら じぶんで つなぎなおし、とどいていない ものを おくりなおす（n＝ばんごう、a＝うけとった、h＝どこまで もっているか） */
window.Net=(()=>{
const PRE='kudamachi-taisen-v1-',L=location.hostname==='localhost',OPT=()=>L?{host:'localhost',port:9000,path:'/',config:{iceServers:[]}}:{};
let P=null,C=null,role='',code='',sid='',out=[],sn=0,rn=0,rx=0,ever=false,lost=0,tm=0,tries=0,busy=false;const N={on:{}},ev=(k,v)=>N.on[k]&&N.on[k](v),now=()=>performance.now();
const raw=o=>{try{if(C&&C.open)C.send(o)}catch(e){}};
function attach(c){c.on('open',()=>{if(C&&C!==c)try{C.close()}catch(e){}C=c;rx=now();busy=false;raw({h:rn});if(!ever){ever=true;ev('open')}else if(lost){ev('up')}lost=0});
 c.on('data',d=>{if(c!==C||!d||typeof d!=='object')return;rx=now();if('b'in d){N.close();ev('fail','bye')}else if('f'in d)ev('fast',d.f);else if('h'in d){out=out.filter(q=>q.n>d.h);out.forEach(raw)}else if('a'in d)out=out.filter(q=>q.n>d.a);else if('n'in d){if(d.n===rn+1){rn++;raw({a:rn});ev('msg',d.d)}else if(d.n<=rn)raw({a:rn})}});
 c.on('close',()=>{if(c===C)drop()});c.on('error',()=>{busy=false;if(c===C)drop()})}
function drop(){const c=C;C=null;try{c&&c.close()}catch(e){}if(ever&&!lost){lost=now();ev('down')}}
function dial(){if(busy||!P||P.destroyed)return;if(P.disconnected){try{P.reconnect()}catch(e){}return}busy=true;attach(P.connect(PRE+code,{reliable:true,serialization:'json',metadata:{sid}}));setTimeout(()=>busy=false,8000)}
function tick(){if(C&&C.open){raw({p:1});if(now()-rx>9000)drop()}else if(ever){if(now()-lost>120000){N.close();ev('fail','lost');return}if(role==='join')dial();else if(P&&P.disconnected&&!P.destroyed)try{P.reconnect()}catch(e){}}}
function err(e){busy=false;const k=e&&e.type||'webrtc';if(ever)return;if(k==='unavailable-id'&&role==='host'&&tries++<5){P.destroy();mk();return}N.close();ev('fail',k)}
function mk(){code=String(1000+Math.floor(Math.random()*9000));P=new Peer(PRE+code,OPT());P.on('open',()=>{if(!ever)ev('code',code)});P.on('error',err);P.on('connection',c=>{const s=c.metadata&&c.metadata.sid;if(!s||sid&&s!==sid){c.on('open',()=>c.close());return}sid=s;attach(c)})}
N.ok=()=>!!(window.Peer&&window.RTCPeerConnection);
N.host=()=>{N.close();role='host';tries=0;mk();tm=setInterval(tick,2000)};
N.join=n=>{N.close();role='join';code=n;sid=Math.random().toString(36).slice(2);P=new Peer(OPT());P.on('open',()=>{if(!ever)dial()});P.on('error',err);tm=setInterval(tick,2000);const p=P;setTimeout(()=>{if(p===P&&!ever){N.close();ev('fail','webrtc')}},25000)};
N.send=d=>{const q={n:++sn,d};out.push(q);raw(q)};
// とどかなくても いい もの（いちなど）。まえのが たまっていたら おくらない
N.fast=f=>{try{if(C&&C.open&&(C.dataChannel?C.dataChannel.bufferedAmount:0)<4000)C.send({f})}catch(e){}};
// b＝「やめるよ」。あいてに とどく まで すこし まってから きる
N.close=()=>{clearInterval(tm);const p=P,c=C&&C.open&&ever;N.live=c;if(c)raw({b:1});P=C=null;const z=()=>{try{p&&p.destroy()}catch(e){}};c?setTimeout(z,250):z();out=[];sn=rn=0;sid='';ever=busy=false;lost=0};
N.role=()=>role;N._cut=()=>{const c=C;c&&c.close();drop()};return N})();
