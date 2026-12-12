/* STAGE: nền, vẽ cảnh, zoom/pan, cảm ứng */
/* images */
function getEl(s){if(IM[s])return IM[s];if(A[s]){const i=new Image();i.onload=render;i.src=A[s];return IM[s]=i}}
const mc=document.createElement('canvas').getContext('2d'),TF='bold 72px Impact,"Arial Black",sans-serif';
function sz(n){if(n.type=='shp')return[n.w,n.h];if(n.type=='txt'){mc.font=TF;return[mc.measureText(n.txt).width+24,96]}const e=getEl(n.src);return e?[e.naturalWidth||e.videoWidth||1,e.naturalHeight||e.videoHeight||1]:[1,1]}
function scene(c){for(const n of P.nodes){if(!n.vis||n.type=='bone'||n.type=='ik')continue;c.save();c.transform(...W(n));c.globalAlpha=Math.max(0,Math.min(1,n.op));const f=n.f;if('filter'in c&&(f.b!=1||f.c!=1||f.s!=1||f.bl))c.filter=`brightness(${f.b}) contrast(${f.c}) saturate(${f.s}) blur(${f.bl}px)`;
const[w,h]=sz(n);if(n.type=='txt'){c.font=TF;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#000';c.fillStyle=n.col||'#fff';c.strokeText(n.txt,(.5-n.px)*w,(.5-n.py)*h);c.fillText(n.txt,(.5-n.px)*w,(.5-n.py)*h)}
else if(n.type=='shp')shape(c,n,w,h);else{const e=getEl(n.src);if(e&&(e.complete||e.readyState>1)){c.imageSmoothingQuality='high';c.drawImage(e,-n.px*w,-n.py*h,w,h)}}c.restore()}}
const cv=$('#cv'),cx=cv.getContext('2d');let dpr=1;
function render(){if(ex)return;ik();const r=cv.width/dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=getComputedStyle(document.body).backgroundColor;cx.fillRect(0,0,cv.width,cv.height);cx.translate(V.x,V.y);cx.scale(V.z,V.z);
cx.save();cx.shadowColor='#0008';cx.shadowBlur=20;cx.fillStyle=P.bg;cx.fillRect(0,0,P.w,P.h);cx.restore();cx.save();cx.beginPath();cx.rect(0,0,P.w,P.h);cx.clip();
if(grid){cx.strokeStyle='#8884';cx.lineWidth=1/V.z;cx.beginPath();for(let x=0;x<=P.w;x+=80){cx.moveTo(x,0);cx.lineTo(x,P.h)}for(let y=0;y<=P.h;y+=80){cx.moveTo(0,y);cx.lineTo(P.w,y)}cx.stroke()}
scene(cx);cx.restore();cx.strokeStyle='#8886';cx.strokeRect(0,0,P.w,P.h);
if(!P.nodes.length){cx.fillStyle='#888';cx.font='28px system-ui';cx.textAlign='center';cx.fillText('Bấm 📥 để nhập ảnh, GIF hoặc video',P.w/2,P.h/2)}
const z=1/V.z;for(const n of P.nodes){if(!n.vis)continue;cx.save();cx.transform(...W(n));const s=n.id==sel;cx.lineWidth=2*z;
if(n.type=='bone'){const L=n.len;cx.beginPath();cx.moveTo(0,0);cx.lineTo(L*.15,-L*.12);cx.lineTo(L,0);cx.lineTo(L*.15,L*.12);cx.closePath();cx.fillStyle=s?'#ffb020cc':'#25c2a0aa';cx.fill();cx.strokeStyle=s?'#fff':'#0a6';cx.stroke();cx.beginPath();cx.arc(L,0,9*z,0,7);cx.fillStyle='#fff';cx.fill()}
else if(n.type=='ik'){cx.strokeStyle='#ff3d6e';cx.lineWidth=3*z;cx.beginPath();cx.arc(0,0,14*z,0,7);cx.moveTo(-22*z,0);cx.lineTo(22*z,0);cx.moveTo(0,-22*z);cx.lineTo(0,22*z);cx.stroke()}
else if(s){const[w,h]=sz(n);cx.strokeStyle='#ffb020';cx.strokeRect(-n.px*w,-n.py*h,w,h);cx.fillStyle='#ff3d6e';cx.beginPath();cx.arc(0,0,8*z,0,7);cx.fill()}cx.restore()}}
function fit(){const r=cv.getBoundingClientRect();V.z=Math.min(r.width/P.w,r.height/P.h)*.92;V.x=(r.width-P.w*V.z)/2;V.y=(r.height-P.h*V.z)/2;render()}
new ResizeObserver(()=>{const r=cv.getBoundingClientRect();dpr=devicePixelRatio||1;cv.width=r.width*dpr;cv.height=r.height*dpr;fit()}).observe($('#sw'));
/* pointers */
const pts=new Map();let drag=null,pin=null;const w2=(x,y)=>[(x-V.x)/V.z,(y-V.y)/V.z];
function setPivot(n,p){const q=ap(inv(W(n)),p[0],p[1]),[w,h]=sz(n),px=(q[0]+n.px*w)/w,py=(q[1]+n.py*h)/h,dw=(px-n.px)*w,dh=(py-n.py)*h,c=Math.cos(n.rot),s=Math.sin(n.rot);n.x+=c*n.sx*dw-s*n.sy*dh;n.y+=s*n.sx*dw+c*n.sy*dh;n.px=px;n.py=py}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size==2){drag=null;const[a,b]=[...pts.values()];pin={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,m:[(a[0]+b[0])/2,(a[1]+b[1])/2],V:{...V}};return}
const p=w2(e.offsetX,e.offsetY);if(tool=='bone'&&!lock){drag={k:'nb',a:p,b:p};return}if(tool=='draw'&&!lock){drag={k:'dr',pts:[p]};return}
if(tool=='pivot'&&!lock){const n=S();if(n&&n.type!='bone'&&n.type!='ik'){drag={k:'pv',n};touch(n);setPivot(n,p);render();return}}
let[n,k]=lock?[]:hit(p);if(n&&tool=='ik'){if(n.type=='bone')mkIK(n);return}
if(n){if(n.type=='bone'&&k=='r'&&n.ik&&n.ik.on&&byId(n.ik.t)){n=byId(n.ik.t);k='m'}sel=n.id;touch(n);ui();drag={k,n,p0:p,o:ap(W(n),0,0)}}else drag={k:'pan',x:e.offsetX,y:e.offsetY,vx:V.x,vy:V.y};render()};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.offsetX,e.offsetY]);
if(pts.size==2&&pin){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],z=Math.max(.05,Math.min(10,pin.V.z*d/pin.d)),wp=[(pin.m[0]-pin.V.x)/pin.V.z,(pin.m[1]-pin.V.y)/pin.V.z];V.z=z;V.x=m[0]-wp[0]*z;V.y=m[1]-wp[1]*z;render();return}
if(!drag)return;const p=w2(e.offsetX,e.offsetY);
if(drag.k=='pan'){V.x=drag.vx+e.offsetX-drag.x;V.y=drag.vy+e.offsetY-drag.y;if(Math.hypot(e.offsetX-drag.x,e.offsetY-drag.y)>5)drag.mv=1}
else if(drag.k=='nb')drag.b=p;else if(drag.k=='dr')drag.pts.push(p);else if(drag.k=='pv')setPivot(drag.n,p);
else{const n=drag.n,pm=n.par&&byId(n.par)?W(byId(n.par)):I;if(drag.k=='m'){const q=ap(inv(pm),drag.o[0]+p[0]-drag.p0[0],drag.o[1]+p[1]-drag.p0[1]);n.x=q[0];n.y=q[1]}else{const q=ap(inv(pm),p[0],p[1]);n.rot=Math.atan2(q[1]-n.y,q[0]-n.x);n.base=n.rot}drag.mv=1}
render();if(drag.k=='dr'){cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(V.x,V.y);cx.scale(V.z,V.z);cx.strokeStyle=penCol;cx.lineWidth=8;cx.lineCap=cx.lineJoin='round';cx.beginPath();drag.pts.forEach((q,i)=>cx[i?'lineTo':'moveTo'](q[0],q[1]));cx.stroke();cx.restore()}if(drag.k=='nb'){cx.save();cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(V.x,V.y);cx.scale(V.z,V.z);cx.strokeStyle='#ffb020';cx.lineWidth=4/V.z;cx.beginPath();cx.moveTo(...drag.a);cx.lineTo(...drag.b);cx.stroke();cx.restore()}};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;if(!drag)return;const d=drag;if(pts.size==0)drag=null;
if(d.k=='nb')addBone(d.a,d.b);else if(d.k=='dr')addPath(d.pts);else if(d.k=='pan'){if(!d.mv&&sel){sel=0;ui()}render()}else if(d.mv||d.k=='pv'){keyEdit(d.n);commit()}};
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
