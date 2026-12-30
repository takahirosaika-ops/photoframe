/* ひと ごとの ほぞん。ゲームは いままで どおり localStorage を つかう。いま あそんで いる ひとの ぶんだけを localStorage に おき、
   ほかの ひとの ぶんは IndexedDB に しまう。Dropbox に つないで いれば /ひと/ゲーム.json で たんまつの あいだを そろえる。
   写真アプリ（photoframe.*）と おなじ ばしょに ほぞんされるので、KEYS に ある ものしか さわらない */
window.SAVE=(()=>{
const APP='vq44ov4hafe8yqg',/* Dropbox の App key（こうかい しても よい ばんごう） */REDIR=location.origin+location.pathname;
const KEYS=['ponpoko-oto-v1','obento-koushin-v1','korokoro-v1','haisha-v1','doremi-piano-v1','machi-bgm','tane-bokujo-v1','hime-gakushu-v2','umi-nurie-v1','umi-nurie-v1-snd','kaiju-game-v2','kakurenbo-sub-v1','deka-devil-v1','anaboko-v1','drive-v1','park-v1','suv-v1','kudamono-gp-v1','minna-card-v1','minna-board-v1','minna-quiz-v1','minna-quiz-my','minna-quiz-used'],PRE=['kirakira-house-v1'],isK=k=>KEYS.includes(k)||PRE.some(p=>k.startsWith(p));
const FACE={girl:'../taisen/park/park/f0a.webp',boy:'../taisen/park/park/f1a.webp',inu:'../taisen/kart/img/h0.webp',neko:'../taisen/kart/img/h1.webp',panda:'../taisen/kart/img/h2.webp',usagi:'../taisen/kart/img/h3.webp',kuma:'../taisen/kart/img/h4.webp',pengin:'../taisen/kart/img/h5.webp',kitsune:'../taisen/kart/img/h6.webp',tora:'../taisen/kart/img/h7.webp',koara:'../taisen/kart/img/h8.webp',buta:'../taisen/kart/img/h9.webp'},IDS=Object.keys(FACE);
const ls={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},d(k){try{localStorage.removeItem(k)}catch(e){}}};
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)+s.length};
/* ---------- IndexedDB（ひと → {data, meta}） ---------- */
let db=null;const open=()=>new Promise((ok,ng)=>{const r=indexedDB.open('machi-save',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(db=r.result);r.onerror=()=>ng(r.error)}),tx=(m,f)=>new Promise((ok,ng)=>{const t=db.transaction('p',m),q=f(t.objectStore('p'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>ng(t.error)}),get=k=>tx('readonly',s=>s.get(k)),put=(k,v)=>tx('readwrite',s=>s.put(v,k)),keys=()=>tx('readonly',s=>s.getAllKeys());
const here=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(isK(k))o[k]=localStorage.getItem(k)}}catch(e){}return o};
const lay=o=>{for(const k of Object.keys(here()))if(!(k in o))ls.d(k);let ok=true;for(const k in o)ok=ls.s(k,o[k])&&ok;return ok};
let cur=ls.g('machi-cur'),busy=null,last=0,cloudP=[],state='',err='';const A={ask:null,playing:()=>false,change(){}};
const rec=async p=>Object.assign({data:{},meta:{}},await get(p));
/* いまの ひとの localStorage を しまう。かわった ものには じかんを つける */
async function stow(){if(!cur||!db||ls.g('machi-sw'))return null;const r=await rec(cur),d=here();for(const k in d){const h=hash(d[k]),m=r.meta[k]=r.meta[k]||{};if(m.lh!==h){m.lh=h;m.mt=Date.now()}}r.data=d;await put(cur,r);return r}
/* レースの 1人用と たいせん用の きろくを 1つに（むかしの データが あるとき 1かいだけ） */
function kart(){const o=JSON.parse(ls.g('kudamono-gp-taisen-v1')||'null');if(!o)return;const v=JSON.parse(ls.g('kudamono-gp-v1')||'{}');v.kin=(v.kin||0)+(o.kin||0);v.md=v.md||{};for(const k in o.md||{})if(!v.md[k]||o.md[k]<v.md[k])v.md[k]=o.md[k];if(v.ch==null)v.ch=o.ch;ls.s('kudamono-gp-v1',JSON.stringify(v));ls.d('kudamono-gp-taisen-v1')}
async function choose(p){if(!IDS.includes(p))return;if(p===cur){await stow();return}
 if(cur){await stow();const r=await rec(p);ls.s('machi-sw',p);lay(r.data);ls.s('machi-cur',p);cur=p;ls.d('machi-sw')}
 else{/* はじめて：この たんまつに のこって いた データを ひきつぐ */kart();const r=await rec(p),d=here();cur=p;ls.s('machi-cur',p);if(!Object.keys(d).length)lay(r.data);await stow()}}
async function init(){await open();const w=ls.g('machi-sw');if(w){/* いれかえの とちゅうで きえた とき */lay((await rec(w)).data);ls.s('machi-cur',w);cur=w;ls.d('machi-sw')}if(cur&&!IDS.includes(cur))cur=null}
async function people(){const s=new Set(['girl','boy']);if(cur)s.add(cur);for(const k of await keys()){const r=await get(k);if(r&&Object.keys(r.data||{}).length)s.add(k)}for(const p of cloudP)s.add(p);return IDS.filter(p=>s.has(p))}
/* ---------- Dropbox ---------- */
let tk=null;try{tk=JSON.parse(ls.g('machi-dbx')||'null')}catch(e){}const linked=()=>!!(APPK()&&tk&&tk.rt),APPK=()=>window.DBX_KEY||APP,setT=t=>{tk=t;t?ls.s('machi-dbx',JSON.stringify(t)):ls.d('machi-dbx')};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),rnd=n=>b64u(crypto.getRandomValues(new Uint8Array(n)));
async function link(){const v=rnd(48),s=rnd(12);ls.s('machi-pk',JSON.stringify({v,s}));const c=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));location.href='https://www.dropbox.com/oauth2/authorize?'+new URLSearchParams({client_id:APPK(),response_type:'code',code_challenge:c,code_challenge_method:'S256',token_access_type:'offline',redirect_uri:REDIR,state:s})}
const tok=async o=>{const r=await fetch('https://api.dropboxapi.com/oauth2/token',{method:'POST',body:new URLSearchParams({client_id:APPK(),...o})});if(!r.ok){const e=new Error('token '+r.status);e.st=r.status;throw e}return r.json()};
/* ログインから もどって きた とき */
async function back(){const q=new URLSearchParams(location.search);if(!q.has('state'))return false;const pk=JSON.parse(ls.g('machi-pk')||'null');ls.d('machi-pk');history.replaceState(null,'',location.pathname+location.hash);if(!pk||pk.s!==q.get('state')||!q.get('code'))return'ng';try{const j=await tok({code:q.get('code'),grant_type:'authorization_code',code_verifier:pk.v,redirect_uri:REDIR});setT({rt:j.refresh_token,at:j.access_token,ex:Date.now()+(j.expires_in-120)*1000});return'ok'}catch(e){return'ng'}}
async function auth(f){if(f||!tk.at||Date.now()>tk.ex){try{const j=await tok({grant_type:'refresh_token',refresh_token:tk.rt});setT({rt:tk.rt,at:j.access_token,ex:Date.now()+(j.expires_in-120)*1000})}catch(e){if(e.st===400||e.st===401)setT(null);throw e}}return tk.at}
async function api(host,path,arg,body,keep){for(let n=0;;n++){const t=await auth(n===1),h={Authorization:'Bearer '+t},c=host==='content';if(c){h['Dropbox-API-Arg']=JSON.stringify(arg);if(body!=null)h['Content-Type']='application/octet-stream'}else h['Content-Type']='application/json';const r=await fetch(`https://${host}.dropboxapi.com/2/files/${path}`,{method:'POST',headers:h,body:c?body:JSON.stringify(arg),keepalive:!!keep});if(r.status===401&&n<1)continue;if(r.status===429&&n<3){await new Promise(o=>setTimeout(o,1500*(n+1)));continue}if(!r.ok){const e=new Error(path+' '+r.status);e.st=r.status;e.tx=await r.text().catch(()=>'');throw e}return r}}
const fk=k=>k.replace(/[^a-z0-9-]/gi,c=>'_'+c.charCodeAt(0).toString(16)+'_'),kf=f=>f.replace(/_([0-9a-f]+)_/g,(_,h)=>String.fromCharCode(parseInt(h,16)));
async function list(){const o={};let j=await(await api('api','list_folder',{path:'',recursive:true})).json();for(;;){for(const e of j.entries){const m=e['.tag']==='file'&&/^\/([a-z]+)\/(.+)\.json$/.exec(e.path_display||e.path_lower);if(m&&IDS.includes(m[1])&&isK(kf(m[2])))(o[m[1]]=o[m[1]]||{})[kf(m[2])]=e.rev}if(!j.has_more)break;j=await(await api('api','list_folder/continue',{cursor:j.cursor})).json()}cloudP=Object.keys(o);return o}
const down=async(p,k)=>{const r=await api('content','download',{path:`/${p}/${fk(k)}.json`}),j=await r.json();return{ts:+j.ts||0,d:String(j.d)}};
const up=async(p,k,d,ts,rev,keep)=>(await(await api('content','upload',{path:`/${p}/${fk(k)}.json`,mode:rev?{'.tag':'update',update:rev}:{'.tag':'add'},autorename:false,mute:true,strict_conflict:false},JSON.stringify({ts,d}),keep)).json()).rev;
const old=(p,k,d)=>api('content','upload',{path:`/old/${p}/${fk(k)}-${Date.now()}.json`,mode:{'.tag':'add'},autorename:true,mute:true},JSON.stringify({ts:Date.now(),d})).catch(()=>{});
/* そろえる。pushOnly＝ゲームちゅう（とってくると、うごいて いる ゲームに うわがき されるため おくるだけ） */
async function sync(o={}){if(!linked()||!cur||!db)return 0;if(busy)return busy;busy=(async()=>{const p=cur,ch={},og={};let n=0;state='sync';A.change();try{const r=await stow();if(!r)return 0;
 if(o.push){for(const k in r.data){const m=r.meta[k];if(m.h===m.lh)continue;try{const s=r.data[k];m.rev=await up(p,k,s,m.mt,m.rev,o.keep&&s.length<50000);m.h=m.lh}catch(e){if(e.st!==409)throw e}}}
 else{const c=(await list())[p]||{};let pick=null;for(const k in c){const m=r.meta[k]||{},have=k in r.data;og[k]={...m};if(m.rev===c[k]&&have)continue;const g=await down(p,k),gh=hash(g.d);if(have&&gh===m.lh){Object.assign(m,{rev:c[k],h:gh});r.meta[k]=m;continue}
   let use=true;if(have&&m.h!==m.lh){/* りょうほう かわって いる */if(!m.rev){if(pick===null)pick=A.ask?await A.ask():'cloud';use=pick!=='here'}else use=g.ts>(m.mt||0);if(use)await old(p,k,r.data[k]);else await old(p,k,g.d)}
   if(use){ch[k]=g.d;r.meta[k]={rev:c[k],h:gh,lh:gh,mt:g.ts}}else{m.rev=c[k];m.h='';r.meta[k]=m}}
  if(Object.keys(ch).length&&(cur!==p||A.playing()&&!o.live))return 0;
  /* まって いる あいだに かわった ものは、つぎの ときに */const now=here();for(const k in ch){if(k in r.data&&now[k]!==r.data[k]){r.meta[k]=og[k];delete ch[k];continue}if(!ls.s(k,ch[k]))throw new Error('いっぱい');r.data[k]=ch[k];n++}
  for(const k in r.data){const m=r.meta[k];if(!m||m.h===m.lh)continue;try{m.rev=await up(p,k,r.data[k],m.mt,m.rev);m.h=m.lh}catch(e){if(e.st!==409)throw e}}}
 /* いつ そろえたか だけ かきもどす。まって いる あいだに かわった ものは、lh が ちがうので つぎに おくられる */const r2=await rec(p);for(const k in r.meta){const b=r.meta[k];r2.meta[k]=k in ch?b:{...(r2.meta[k]||b),rev:b.rev,h:b.h}}r2.data=cur===p?here():r2.data;await put(p,r2);last=Date.now();state='ok';err='';return n}
 catch(e){state='ng';err=String(e.message||e);return-1}finally{busy=null;A.change()}})();return busy}
/* ---------- ひっこし（まえの まちの データ） ---------- */
const pipe=async(b,S)=>new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer();
async function unpack(s){s=s.trim().replace(/^.*#hk=/s,'').replace(/\s+/g,'');const z=s[0],b=Uint8Array.from(atob(s.slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),t=new TextDecoder().decode(z==='z'?await pipe(b,new DecompressionStream('deflate-raw')):b),j=JSON.parse(t),o={};for(const k in j)if(isK(k)&&typeof j[k]==='string')o[k]=j[k];if(!Object.keys(o).length)throw 0;return o}
/* いま えらんで いる ひとに いれる。まえの ものは「old」に のこす */
async function take(o){const r=await stow();for(const k in o){if(k in r.data&&r.data[k]!==o[k])await put('old-'+cur+'-'+k+'-'+Date.now(),{data:{},bk:r.data[k]}).catch(()=>{});ls.s(k,o[k])}await stow()}
return Object.defineProperties(A,Object.getOwnPropertyDescriptors({init,choose,people,sync,link,back,unpack,take,stow,linked,FACE,IDS,here,isK,ready:()=>!!APPK(),unlink(){setT(null);A.change()},get cur(){return cur},get st(){return{state,err,last,busy:!!busy}},get age(){return Date.now()-last},_:{rec,list,hash,fk,kf}}))})();
