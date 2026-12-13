/* EXPORT: xuất video (MediaRecorder, có âm thanh) và ảnh PNG. Vẽ bằng đúng hàm scene() như xem thử */
let expBusy=0;
X.cancel=()=>{expBusy=0};
X.png=()=>{const c=document.createElement('canvas');c.width=P.w;c.height=P.h;scene(c.getContext('2d'),1);c.toBlob(b=>b?dl(b,(P.name||'khung')+'-'+fr+'.png'):toast('Không tạo được ảnh'),'image/png')};
X.exp=b=>exp(+b.dataset.h);
function exp(s){/* s = cạnh ngắn của video: 480 / 720 / 1080 */
if(expBusy)return;if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return toast('Trình duyệt này không hỗ trợ xuất video. Dùng Chrome (Android) hoặc Safari iOS mới, hoặc xuất PNG.');
const por=P.h>P.w,Wd=2*Math.round((por?s:s*P.w/P.h)/2),Ht=2*Math.round((por?s*P.h/P.w:s)/2),c=document.createElement('canvas');c.width=Wd;c.height=Ht;const x=c.getContext('2d');
const mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));if(!mt)return toast('Không có bộ mã hoá video khả dụng. Hãy xuất PNG.');
if(playing)play();const st=c.captureStream(P.fps);
try{const AC=window.AC||(window.AC=new AudioContext()),DS=window.DS||(window.DS=AC.createMediaStreamDestination());AC.resume();P.nodes.forEach(n=>{const e=n.type=='aud'&&getEl(n.src);if(e){const s2=e._ms||(e._ms=AC.createMediaElementSource(e));if(!e._c){s2.connect(DS);s2.connect(AC.destination);e._c=1}}});DS.stream.getAudioTracks().forEach(t=>st.addTrack(t))}catch(err){toast('Xuất không kèm âm thanh (trình duyệt hạn chế)')}
const rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:Math.round(Wd*Ht*P.fps*.1)}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
let wl=null;try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>wl=l).catch(()=>0)}catch{}
expBusy=1;ex=1;fr=0;P.nodes.forEach(n=>ev(n,0));vsync();
rec.onstop=()=>{expBusy=0;ex=0;if(wl)wl.release().catch(()=>0);vsync();setF(0);if(ch.length){const fn=(P.name||'video')+'-'+s+'p.'+(mt.includes('mp4')?'mp4':'webm');dl(new Blob(ch,{type:mt.split(';')[0]}),fn);toast('Đã xuất '+fn+'. Nếu không thấy file, mở mục Tải xuống của trình duyệt.')}else toast('Xuất thất bại: không có dữ liệu')};
rec.start(500);const t0=performance.now();toast('Đang xuất. Giữ màn hình sáng, đừng chuyển app.');
(function L(){const f=Math.floor((performance.now()-t0)/1000*P.fps);if(f>=P.dur||!expBusy){rec.stop();return}fr=f;P.nodes.forEach(n=>ev(n,f));ik();vsync();x.setTransform(1,0,0,1,0,0);x.fillStyle=P.bg;x.fillRect(0,0,Wd,Ht);x.scale(Wd/P.w,Ht/P.h);scene(x,1);$('#lb').textContent='Xuất '+Math.round(f/P.dur*100)+'%';requestAnimationFrame(L)})()}
