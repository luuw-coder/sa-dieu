/* STAGE: nền, vẽ cảnh, zoom/pan, cảm ứng */
/* images */
function getEl(s){if(IM[s])return IM[s];if(A[s]){if(A[s].startsWith('data:audio'))return IM[s]=new Audio(A[s]);const i=new Image();i.onload=render;i.src=A[s];return IM[s]=i}}
const mc=document.createElement('canvas').getContext('2d'),TF='bold 72px Impact,"Arial Black",sans-serif';
function sz(n){if(n.type=='shp')return[n.w,n.h];if(n.type=='txt'){mc.font=TF;return[mc.measureText(n.txt).width+24,96]}const e=getEl(n.src);return e?[e.naturalWidth||e.videoWidth||1,e.naturalHeight||e.videoHeight||1]:[1,1]}
function scene0(c,cm){for(const n of P.nodes){if(!n.vis||n.type=='bone'||n.type=='ik'||n.type=='grp'||n.type=='aud'||n.type=='cam')continue;c.save();if(cm&&n.depth!=null&&n.depth!=1)c.translate((cm.x-P.w/2)*(1-n.depth),(cm.y-P.h/2)*(1-n.depth));c.transform(...W(n));c.globalAlpha=Math.max(0,Math.min(1,n.op));const f=n.f;if('filter'in c&&(f.b!=1||f.c!=1||f.s!=1||f.bl))c.filter=`brightness(${f.b}) contrast(${f.c}) saturate(${f.s}) blur(${f.bl}px)`;
const[w,h]=sz(n);if(n.type=='txt'){c.font=TF;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#000';c.fillStyle=n.col||'#fff';c.strokeText(n.txt,(.5-n.px)*w,(.5-n.py)*h);c.fillText(n.txt,(.5-n.px)*w,(.5-n.py)*h)}
else if(n.type=='shp')shape(c,n,w,h);else{const e=getEl(n.src);if(e&&(e.complete||e.readyState>1)){c.imageSmoothingQuality='high';c.drawImage(e,-n.px*w,-n.py*h,w,h)}}c.restore()}}
const cv=$('#cv'),cx=cv.getContext('2d');let dpr=1;
function render(){if(ex)return;ik();const r=cv.width/dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=getComputedStyle(document.body).backgroundColor;cx.fillRect(0,0,cv.width,cv.height);cx.translate(V.x,V.y);cx.scale(V.z,V.z);
cx.save();cx.shadowColor='#0008';cx.shadowBlur=20;cx.fillStyle=P.bg;cx.fillRect(0,0,P.w,P.h);cx.restore();cx.save();cx.beginPath();cx.rect(0,0,P.w,P.h);cx.clip();
if(grid){cx.strokeStyle='#8884';cx.lineWidth=1/V.z;cx.beginPath();for(let x=0;x<=P.w;x+=80){cx.moveTo(x,0);cx.lineTo(x,P.h)}for(let y=0;y<=P.h;y+=80){cx.moveTo(0,y);cx.lineTo(P.w,y)}cx.stroke()}
scene(cx);cx.restore();cx.strokeStyle='#8886';cx.strokeRect(0,0,P.w,P.h);
if(!P.nodes.length){cx.fillStyle='#888';cx.font='28px system-ui';cx.textAlign='center';cx.fillText('Bấm 📥 để nhập ảnh, GIF hoặc video',P.w/2,P.h/2)}
const z=1/V.z;for(const n of P.nodes){if(!n.vis||camOn())continue;cx.save();cx.transform(...W(n));const s=n.id==sel;cx.lineWidth=2*z;
if(n.type=='bone'){const L=n.len;cx.beginPath();cx.moveTo(0,0);cx.lineTo(L*.15,-L*.12);cx.lineTo(L,0);cx.lineTo(L*.15,L*.12);cx.closePath();cx.fillStyle=s?'#ffb020cc':'#25c2a0aa';cx.fill();cx.strokeStyle=s?'#fff':'#0a6';cx.stroke();cx.beginPath();cx.arc(L,0,9*z,0,7);cx.fillStyle='#fff';cx.fill()}
else if(n.type=='cam'){cx.scale(1/(n.sx*n.sx),1/(n.sy*n.sy));cx.strokeStyle='#4DA3FF';cx.lineWidth=3*z*n.sx;cx.setLineDash([10*z*n.sx,6*z*n.sx]);cx.strokeRect(-P.w/2,-P.h/2,P.w,P.h);cx.setLineDash([]);cx.beginPath();cx.arc(0,0,10*z*n.sx,0,7);cx.stroke()}else if(n.type=='grp'){cx.strokeStyle=s?'#ffb020':'#8aa';cx.setLineDash([6*z,4*z]);cx.strokeRect(-18*z,-18*z,36*z,36*z);cx.setLineDash([])}else if(n.type=='ik'){cx.strokeStyle='#ff3d6e';cx.lineWidth=3*z;cx.beginPath();cx.arc(0,0,14*z,0,7);cx.moveTo(-22*z,0);cx.lineTo(22*z,0);cx.moveTo(0,-22*z);cx.lineTo(0,22*z);cx.stroke()}
else if(s){const[w,h]=sz(n);cx.strokeStyle='#ffb020';cx.strokeRect(-n.px*w,-n.py*h,w,h);cx.fillStyle='#ff3d6e';cx.beginPath();cx.arc(0,0,8*z,0,7);cx.fill()}cx.restore()}}
function fit(){const r=cv.getBoundingClientRect();V.z=Math.min(r.width/P.w,r.height/P.h)*.92;V.x=(r.width-P.w*V.z)/2;V.y=(r.height-P.h*V.z)/2;render()}
new ResizeObserver(()=>{const r=cv.getBoundingClientRect();dpr=devicePixelRatio||1;cv.width=r.width*dpr;cv.height=r.height*dpr;fit()}).observe($('#sw'));
/* pointers */
const pts=new Map();let drag=null,pin=null;const w2=(x,y)=>[(x-V.x)/V.z,(y-V.y)/V.z];
function setPivot(n,p){const q=ap(inv(W(n)),p[0],p[1]),[w,h]=sz(n),px=(q[0]+n.px*w)/w,py=(q[1]+n.py*h)/h,dw=(px-n.px)*w,dh=(py-n.py)*h,c=Math.cos(n.rot),s=Math.sin(n.rot);n.x+=c*n.sx*dw-s*n.sy*dh;n.y+=s*n.sx*dw+c*n.sy*dh;n.px=px;n.py=py}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size==1){gT=performance.now();gMv=0;gN=1}else gN=Math.max(gN,pts.size);if(pts.size==2){drag=null;const[a,b]=[...pts.values()];pin={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,m:[(a[0]+b[0])/2,(a[1]+b[1])/2],V:{...V}};return}
const p=w2(e.offsetX,e.offsetY);if(tool=='bone'&&!lock){drag={k:'nb',a:p,b:p};return}if(tool=='draw'&&!lock){drag={k:'dr',pts:[p]};return}if((tool=='cut'||tool=='cutr')&&!lock){drag={k:tool,pts:[p],a:p};return}
if(tool=='pivot'&&!lock){const n=S();if(n&&n.type!='bone'&&n.type!='ik'){drag={k:'pv',n};touch(n);setPivot(n,p);render();return}}
let[n,k]=lock?[]:hit(p);if(n&&tool=='ik'){if(n.type=='bone')mkIK(n);return}
if(n){if(n.type=='bone'&&k=='r'&&n.ik&&n.ik.on&&byId(n.ik.t)){n=byId(n.ik.t);k='m'}sel=n.id;touch(n);ui();drag={k,n,p0:p,o:ap(W(n),0,0)}}else drag={k:'pan',x:e.offsetX,y:e.offsetY,vx:V.x,vy:V.y};render()};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.offsetX,e.offsetY]);
if(pts.size==2&&pin){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],z=Math.max(.05,Math.min(10,pin.V.z*d/pin.d)),wp=[(pin.m[0]-pin.V.x)/pin.V.z,(pin.m[1]-pin.V.y)/pin.V.z];if(Math.abs(d-pin.d)>12||Math.hypot(m[0]-pin.m[0],m[1]-pin.m[1])>12)gMv=1;V.z=z;V.x=m[0]-wp[0]*z;V.y=m[1]-wp[1]*z;render();return}
if(!drag)return;const p=w2(e.offsetX,e.offsetY);
if(drag.k=='pan'){V.x=drag.vx+e.offsetX-drag.x;V.y=drag.vy+e.offsetY-drag.y;if(Math.hypot(e.offsetX-drag.x,e.offsetY-drag.y)>5)drag.mv=1}
else if(drag.k=='nb')drag.b=p;else if(drag.k=='dr'||drag.k=='cut')drag.pts.push(p);else if(drag.k=='cutr')drag.b=p;else if(drag.k=='pv')setPivot(drag.n,p);
else{const n=drag.n,pm=n.par&&byId(n.par)?W(byId(n.par)):I;if(drag.k=='m'){const q=ap(inv(pm),drag.o[0]+p[0]-drag.p0[0],drag.o[1]+p[1]-drag.p0[1]);n.x=q[0];n.y=q[1]}else{const q=ap(inv(pm),p[0],p[1]);n.rot=Math.atan2(q[1]-n.y,q[0]-n.x);n.base=n.rot}drag.mv=1}
render();if(drag.k=='dr'){cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(V.x,V.y);cx.scale(V.z,V.z);cx.strokeStyle=penCol;cx.lineWidth=8;cx.lineCap=cx.lineJoin='round';cx.beginPath();drag.pts.forEach((q,i)=>cx[i?'lineTo':'moveTo'](q[0],q[1]));cx.stroke();cx.restore()}if(drag.k=='cut'||drag.k=='cutr'){const q=drag.k=='cut'?drag.pts:rectPts(drag.a,drag.b||drag.a);cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(V.x,V.y);cx.scale(V.z,V.z);cx.strokeStyle='#00e5ff';cx.lineWidth=3/V.z;cx.setLineDash([8/V.z,5/V.z]);cx.beginPath();q.forEach((p,i)=>cx[i?'lineTo':'moveTo'](p[0],p[1]));cx.closePath();cx.stroke();cx.restore()}if(drag.k=='nb'){cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(V.x,V.y);cx.scale(V.z,V.z);cx.strokeStyle='#ffb020';cx.lineWidth=4/V.z;cx.beginPath();cx.moveTo(...drag.a);cx.lineTo(...drag.b);cx.stroke();cx.restore()}};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);if(pts.size==0){if(!gMv&&gN>=2&&performance.now()-gT<350){hist(gN==2?-1:1);toast(gN==2?'Hoàn tác':'Làm lại')}gN=0}if(pts.size<2)pin=null;if(!drag)return;const d=drag;if(pts.size==0)drag=null;
if(d.k=='nb')addBone(d.a,d.b);else if(d.k=='dr')addPath(d.pts);else if(d.k=='cut')cutOut(S(),d.pts);else if(d.k=='cutr')cutOut(S(),rectPts(d.a,d.b||d.a));else if(d.k=='pan'){if(!d.mv){const t=performance.now();if(t-lastTap<320)fit();lastTap=t}if(!d.mv&&sel){sel=0;ui()}render()}else if(d.mv||d.k=='pv'){keyEdit(d.n);commit()}};
cv.onwheel=e=>{e.preventDefault();const z=Math.max(.05,Math.min(10,V.z*(e.deltaY<0?1.1:.9))),wp=w2(e.offsetX,e.offsetY);V.z=z;V.x=e.offsetX-wp[0]*z;V.y=e.offsetY-wp[1]*z;render()};
/* === Vector: hình khối và nét vẽ === */
let penCol='#e8484f';
function shape(c,n,w,h){c.translate(-n.px*w,-n.py*h);c.beginPath();const k=n.kind;
if(k=='rect')c.rect(0,0,w,h);else if(k=='ell')c.ellipse(w/2,h/2,w/2,h/2,0,0,7);else if(k=='tri'){c.moveTo(w/2,0);c.lineTo(w,h);c.lineTo(0,h);c.closePath()}
else if(k=='star'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.4:1;c[i?'lineTo':'moveTo'](w/2+Math.cos(a)*r*w/2,h/2+Math.sin(a)*r*h/2)}c.closePath()}
else{const q=n.pts;c.moveTo(q[0][0]*w,q[0][1]*h);for(let i=1;i<q.length-1;i++)c.quadraticCurveTo(q[i][0]*w,q[i][1]*h,(q[i][0]+q[i+1][0])/2*w,(q[i][1]+q[i+1][1])/2*h);const l=q[q.length-1];c.lineTo(l[0]*w,l[1]*h)}
if(n.fill!='none'){c.fillStyle=n.fill;c.fill()}if(n.lw>0){c.strokeStyle=n.stroke;c.lineWidth=n.lw;c.lineJoin=c.lineCap='round';c.stroke()}}
function addShape(k){const n=mk({type:'shp',kind:k,name:{rect:'Chữ nhật',ell:'Elip',tri:'Tam giác',star:'Sao'}[k],w:300,h:300,fill:penCol,stroke:'#000000',lw:6});sel=n.id;commit()}
function addPath(q){if(q.length<2)return;const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(Math.max(...xs)-x0,8),h=Math.max(Math.max(...ys)-y0,8);
const n=mk({type:'shp',kind:'path',name:'Nét vẽ',x:x0+w/2,y:y0+h/2,w,h,pts:q.filter((p,i)=>i%2==0||i==q.length-1).map(p=>[(p[0]-x0)/w,(p[1]-y0)/h]),fill:'none',stroke:penCol,lw:8});sel=n.id;commit()}
/* === Cắt ảnh thành bộ phận (Cut to New Layer) === */
const rectPts=(a,b)=>[[a[0],a[1]],[b[0],a[1]],[b[0],b[1]],[a[0],b[1]]];
function cutOut(n,pts){if(!n||n.type!='img'||!getEl(n.src))return toast('Chọn một lớp ảnh trước, rồi vẽ vùng cần cắt');if(pts.length<3)return;
const e=getEl(n.src),[w,h]=sz(n),m=inv(W(n)),cl=(v,a)=>Math.max(0,Math.min(a,v)),poly=pts.map(p=>{const q=ap(m,p[0],p[1]);return[cl(q[0]+n.px*w,w),cl(q[1]+n.py*h,h)]});
const bx=Math.floor(Math.min(...poly.map(p=>p[0]))),by=Math.floor(Math.min(...poly.map(p=>p[1]))),bw=Math.ceil(Math.max(...poly.map(p=>p[0])))-bx,bh=Math.ceil(Math.max(...poly.map(p=>p[1])))-by;if(bw<2||bh<2)return toast('Vùng cắt quá nhỏ');
const cb=document.createElement('canvas');cb.width=bw;cb.height=bh;const g=cb.getContext('2d');g.beginPath();poly.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0]-bx,q[1]-by));g.closePath();g.clip();g.drawImage(e,-bx,-by);
const co=document.createElement('canvas');co.width=w;co.height=h;const g2=co.getContext('2d');g2.drawImage(e,0,0);g2.globalCompositeOperation='destination-out';g2.beginPath();poly.forEach((q,i)=>g2[i?'lineTo':'moveTo'](q[0],q[1]));g2.closePath();g2.fill();
const id='a'+Date.now()+Math.random().toString(36).slice(2,6);A[id+'p']=cb.toDataURL('image/png');A[id+'o']=co.toDataURL('image/png');if(!n.orig)n.orig=n.src;n.src=id+'o';
const k=mk({name:n.name+' (phần)',src:id+'p',x:n.x,y:n.y,rot:n.rot,sx:n.sx,sy:n.sy,op:n.op,par:n.par,px:(n.px*w-bx)/bw,py:(n.py*h-by)/bh,cut:{bx,by,bw,bh},keys:JSON.parse(JSON.stringify(n.keys))});
if(!k.keys.length){const dw=(.5-k.px)*bw,dh=(.5-k.py)*bh,c=Math.cos(k.rot),s=Math.sin(k.rot);k.x+=c*k.sx*dw-s*k.sy*dh;k.y+=s*k.sx*dw+c*k.sy*dh;k.px=k.py=.5}
sel=k.id;commit();toast('Đã tách thành lớp mới (nền trong suốt). Ảnh gốc vẫn được giữ trong dự án.')}

let lastTap=0,gT=0,gN=0,gMv=0;
const camOn=()=>(playing||camView)&&P.nodes.some(n=>n.type=='cam'&&n.vis);
/* Vẽ cả cảnh. force=1 (xuất/ảnh thu nhỏ) hoặc đang phát/xem qua máy quay thì áp dụng máy quay */
function scene(c,force){const cm=(force||camOn())?P.nodes.find(n=>n.type=='cam'&&n.vis):null;c.save();if(cm){c.translate(P.w/2,P.h/2);c.rotate(-cm.rot);c.scale(cm.sx,cm.sy);c.translate(-cm.x,-cm.y)}scene0(c,cm);c.restore()}
