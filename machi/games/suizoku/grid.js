/* すいぞくかん：あるける ところの ひょうと みちさがし（map.js と soto.js の あとに よむ） */
(()=>{
/* ---------- あるける ところの ひょう（0.25メートルごと）---------- */
MAP.X0=-184;const C=4,X0=-184,XW=380,ZW=270,NX=XW*C,NZ=ZW*C,{W,H,RM,T,H1,cl}=MAP;
for(const t of T)if(!t.p){const{a,b,d}=t,l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;t.nx=-nx;t.nz=-nz;t.p=[a,b,[b[0]+nx*d,b[1]+nz*d],[a[0]+nx*d,a[1]+nz*d]];t.rect=1}
const grid=l=>{const c=document.createElement('canvas');c.width=NX;c.height=NZ;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,NX,NZ);g.scale(C,C);g.translate(-X0,0);const pl=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};for(const w of W)if(w[0]===l)pl(w[1],'#fff');for(const h of H)if(h[0]===l)pl(h[1],'#000');for(const t of T)if(t.l===l)pl(t.p,'#000');
 const ln=(r,t0,t1,w,f)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';g.beginPath();const n=40;for(let i=0;i<=n;i++){const q=r.at(t0+(t1-t0)*i/n);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()};
 for(const r of RM){if(!r.l){if(!l){ln(r,0,1,r.w+.7,'#000');ln(r,0,1,r.w,'#fff')}continue}if(!l){ln(r,.004,r.k==='sl'?.62:1,r.w+.7,'#000');ln(r,0,.62,r.w,'#fff')}else{ln(r,.38,.996,r.w+.7,'#000');ln(r,.38,1,r.w,'#fff')}}
 const d=g.getImageData(0,0,NX,NZ).data,D=new Float32Array(NX*NZ);for(let i=0;i<D.length;i++)D[i]=d[i*4]>127?1e3:0;
 for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){const i=z*NX+x;if(!D[i])continue;let m=D[i];if(!x||!z)m=.5;else{m=Math.min(m,D[i-1]+1,D[i-NX]+1,D[i-NX-1]+1.414,x<NX-1?D[i-NX+1]+1.414:9e9)}D[i]=m}
 for(let z=NZ-1;z>=0;z--)for(let x=NX-1;x>=0;x--){const i=z*NX+x;if(!D[i])continue;let m=D[i];if(x===NX-1||z===NZ-1)m=.5;else m=Math.min(m,D[i+1]+1,D[i+NX]+1,D[i+NX+1]+1.414,x?D[i+NX-1]+1.414:9e9);D[i]=m}
 for(let i=0;i<D.length;i++)D[i]=D[i]?(D[i]-.5)/C:-.13;return D};
const G=[grid(0),grid(1)];
/* かべまでの きょり */
MAP.dist=(x,z,l)=>{const X=(x-X0)*C-.5,Z=z*C-.5,i=Math.floor(X),j=Math.floor(Z);if(i<0||j<0||i>=NX-1||j>=NZ-1)return-1;const a=X-i,b=Z-j,D=G[l],k=j*NX+i;return(D[k]*(1-a)+D[k+1]*a)*(1-b)+(D[k+NX]*(1-a)+D[k+NX+1]*a)*b};
MAP.ramp=(x,z,l)=>{let b=null,bd=9;for(const r of RM){if(!r.l&&l||x<r.b[0]||z<r.b[1]||x>r.b[2]||z>r.b[3])continue;const[t,d]=r.near(x,z,r.l&&l?.38:0,r.l&&!l?.64:1);if(d<r.w/2+.28&&d<bd&&t>.0005&&t<.9995){bd=d;b=[r,t]}}return b};
MAP.inP=(x,z,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const PR=W.find(w=>w[3]);MAP.hy=(x,z,l)=>{const q=MAP.ramp(x,z,l);if(q)return q[0].h[0]+(q[0].h[1]-q[0].h[0])*q[1];return l?H1:MAP.inP(x,z,PR[1])?2:0};
/* みちさがし（0.5メートルごと、1かいと 2かいを つなぐ） */
const N=2,GX=XW*N,GZ=ZW*N,GN=GX*GZ,ok=new Uint8Array(GN*2);for(let l=0;l<2;l++)for(let z=0;z<GZ;z++)for(let x=0;x<GX;x++)ok[l*GN+z*GX+x]=MAP.dist((x+.5)/N+X0,(z+.5)/N,l)>.43?1:0;
const HG=new Float32Array(GN*2);for(let i=0;i<GN*2;i++)if(ok[i]){const l=i>=GN?1:0,k=i%GN;HG[i]=MAP.hy((k%GX+.5)/N+X0,(Math.floor(k/GX)+.5)/N,l)}
MAP.id=(x,z,l)=>{x=Math.floor((x-X0)*N);z=Math.floor(z*N);return x<0||z<0||x>=GX||z>=GZ?-1:l*GN+z*GX+x};MAP.pos=i=>{const l=i>=GN?1:0,k=i%GN;return[(k%GX+.5)/N+X0,(Math.floor(k/GX)+.5)/N,l]};
MAP.near=(x,z,l,r=12)=>{let b=-1,bd=1e9;for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){const i=MAP.id(x+p/N,z+q/N,l);if(i<0||!ok[i])continue;const d=p*p+q*q;if(d<bd){bd=d;b=i}}return b};
MAP.flood=i0=>{const D=new Int32Array(GN*2).fill(-1),Q=[i0];if(i0<0)return D;D[i0]=0;for(let h=0;h<Q.length;h++){const i=Q[h],k=i%GN,x=k%GX,l=i>=GN?1:0;const go=j=>{if(D[j]<0&&ok[j]&&Math.abs(HG[i]-HG[j])<.75){D[j]=D[i]+1;Q.push(j)}};if(x>0)go(i-1);if(x<GX-1)go(i+1);if(k>=GX)go(i-GX);if(k<GN-GX)go(i+GX);if(HG[i]>2.2&&HG[i]<5)go(l?i-GN:i+GN)}return D};MAP.step=(D,i)=>{let b=i,bd=D[i];const h=HG[i],L=[i+1,i-1,i+GX,i-GX];if(h>2.2&&h<5)L.push(i<GN?i+GN:i-GN);for(const j of L)if(j>=0&&j<GN*2&&D[j]>=0&&D[j]<bd&&Math.abs(HG[j]-h)<.75){bd=D[j];b=j}return b}})();
