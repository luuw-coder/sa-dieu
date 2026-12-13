/* TIMELINE: key, nội suy, IK, phát */
/* anim */
function setKey(n,f,e,v){n.keys=n.keys.filter(k=>k.f!=f);const o={};PR.forEach(p=>o[p]=n[p]);n.keys.push({f,e:e||$('#ez').value,v:v||o});n.keys.sort((a,b)=>a.f-b.f)}
function ev(n,f){const k=n.keys;if(!k.length)return;let a=k[0],b=null;for(const q of k){if(q.f<=f)a=q;else{b=q;break}}if(b===a)b=null;const t=b?EASE[a.e||'li']((f-a.f)/(b.f-a.f)):0;PR.forEach(p=>n[p]=b?a.v[p]+(b.v[p]-a.v[p])*t:a.v[p])}
function ik(){P.nodes.forEach(b=>{if(!b.ik||!b.ik.on)return;const T=byId(b.ik.t);if(!T)return;const tw=ap(W(T),0,0),ch=[];let c=b;for(let i=0;i<b.ik.n&&c;i++){ch.push(c);c=c.par?byId(c.par):null}
ch.forEach(j=>{if(j.base!=null)j.rot=j.base});for(let it=0;it<20;it++)for(const j of ch){const o=ap(W(j),0,0),e=ap(W(b),b.len,0);let d=Math.atan2(tw[1]-o[1],tw[0]-o[0])-Math.atan2(e[1]-o[1],e[0]-o[0]);d=((d+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;j.rot+=d}})}
function vsync(){P.nodes.forEach(n=>{const e=getEl(n.src);if(n.type=='aud'&&e){e.volume=n.vol==null?1:n.vol;if(playing||ex){const t=(fr-(n.at||0))/P.fps;if(t>=0&&e.paused&&(!e.duration||t<e.duration)){e.currentTime=t;e.play().catch(()=>0)}}else e.pause()}if(n.type=='vid'&&e){if(playing||ex)e.play().catch(()=>0);else{e.pause();if(e.duration)e.currentTime=(fr/P.fps)%e.duration}}})}
function setF(f){fr=Math.max(0,Math.min(P.dur-1,f));P.nodes.forEach(n=>ev(n,fr));$('#lb').textContent=fr+' / '+(P.dur-1)+' · '+(fr/P.fps).toFixed(1)+'s';vsync();keysUI();render()}
function loop(t){if(!playing)return;const f=Math.floor((t-T0)/1000*P.fps)%P.dur;if(f!=fr){if(f<fr)P.nodes.forEach(n=>{const e=n.type=='aud'&&getEl(n.src);if(e)e.pause()});fr=f;P.nodes.forEach(n=>ev(n,fr));$('#lb').textContent=fr+' / '+(P.dur-1);drawTL();render();vsync()}requestAnimationFrame(loop)}
function play(){playing=!playing;$('#pl').textContent=playing?'⏸':'▶';if(playing){T0=performance.now()-fr/P.fps*1000;requestAnimationFrame(loop)}vsync()}
/* Kênh timeline kiểu Moho */
const tc=$('#tc'),tx=tc.getContext('2d'),TL={L:96,RH:30,T:24};let ts=0,td=null;
const fwid=()=>(tc.getBoundingClientRect().width-TL.L-14)/Math.max(1,P.dur-1);
function drawTL(){const r=tc.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;const cw=Math.round(r.width*d),ch=Math.round(r.height*d);if(tc.width!=cw||tc.height!=ch){tc.width=cw;tc.height=ch}
const w=r.width,h=r.height,fw=fwid(),{L,RH,T}=TL;tx.setTransform(d,0,0,d,0,0);tx.clearRect(0,0,w,h);tx.fillStyle='#7a2a30';tx.fillRect(L,0,w-L,T);tx.fillStyle='#fff';tx.font='10px system-ui';tx.textBaseline='middle';tx.textAlign='left';
let st=1;while(st*fw<30)st*=2;for(let f=0;f<P.dur;f+=st){const x=L+f*fw;tx.fillRect(x,T-6,1,6);tx.fillText(f,x+3,T/2-2)}
tx.save();tx.beginPath();tx.rect(0,T,w,h-T);tx.clip();
P.nodes.forEach((n,i)=>{const y=T+i*RH-ts;if(y>h||y<T-RH)return;tx.fillStyle=n.id==sel?'#5a2226':i%2?'#262626':'#2d2d2d';tx.fillRect(0,y,w,RH);tx.fillStyle='#ddd';tx.fillText(IC[n.type]+' '+n.name.slice(0,9),6,y+RH/2);
tx.strokeStyle='#555';tx.beginPath();tx.moveTo(L,y+RH/2);tx.lineTo(w-8,y+RH/2);tx.stroke();
n.keys.forEach(k=>{tx.beginPath();tx.arc(L+k.f*fw,y+RH/2,7,0,7);tx.fillStyle=k.f==fr?'#e8484f':'#ddd';tx.fill();tx.strokeStyle='#111';tx.stroke()})});tx.restore();
const px=L+fr*fw;tx.fillStyle='#e8484f';tx.fillRect(px,0,2,h);tx.beginPath();tx.moveTo(px-7,0);tx.lineTo(px+9,0);tx.lineTo(px+1,10);tx.fill()}
/* === Hoạt hình kiểu Moho: sửa ở frame nào thì key tự tạo ở frame đó === */
const PRE0=new Map(),touch=n=>{if(n&&!PRE0.has(n.id)){const o={};PR.forEach(p=>o[p]=n[p]);PRE0.set(n.id,o)}};
function keyEdit(n){if(!n)return;const pre=PRE0.get(n.id);PRE0.delete(n.id);if(!auto)return;if(!n.keys.length&&fr>0&&pre)setKey(n,0,'io',pre);if(n.keys.length||fr>0)setKey(n,fr)}
const tcf=x=>{if(playing)play();setF(Math.max(0,Math.round((x-TL.L)/fwid())))};
tc.onpointerdown=e=>{tc.setPointerCapture(e.pointerId);const r=tc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,n=y>=TL.T?P.nodes[Math.floor((y-TL.T+ts)/TL.RH)]:null;td={x,y,s:ts,k:'f'};
if(n){if(n.id!=sel){sel=n.id;ui();render()}const k=n.keys.find(k=>Math.abs(TL.L+k.f*fwid()-x)<15);if(k){td={k:'k',n,key:k,mv:0};setF(k.f);return}if(x<TL.L){td.k='s';return}}tcf(x)};
tc.onpointermove=e=>{if(!td)return;const r=tc.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
if(td.k=='f')tcf(x);else if(td.k=='k'){const f=Math.max(0,Math.min(P.dur-1,Math.round((x-TL.L)/fwid())));if(f!=td.key.f&&!td.n.keys.some(k=>k.f==f)){td.key.f=f;td.n.keys.sort((a,b)=>a.f-b.f);td.mv=1;setF(f)}}
else{ts=Math.max(0,Math.min(Math.max(0,P.nodes.length*TL.RH-(r.height-TL.T)),td.s-(y-td.y)));drawTL()}};
tc.onpointerup=tc.onpointercancel=()=>{if(td&&td.mv)commit();td=null};
/* === Action: lưu và dùng lại chuyển động (khớp theo tên xương/lớp) === */
const acts=()=>P.actions||(P.actions=[]);
function saveAction(name){const t={};let len=0;P.nodes.forEach(n=>{if(n.keys.length){t[n.name]=JSON.parse(JSON.stringify(n.keys));len=Math.max(len,n.keys[n.keys.length-1].f)}});if(!len)return false;acts().push({name,len,t});return true}
function putAction(a,at,loops,speed){let c=0;for(let l=0;l<loops;l++)for(const nm in a.t){const n=P.nodes.find(m=>m.name==nm);if(!n)continue;for(const k of a.t[nm]){setKey(n,Math.round(at+(l*a.len+k.f)/speed),k.e,{...k.v});c++}}P.dur=Math.max(P.dur,Math.round(at+loops*a.len/speed)+1);return c}
