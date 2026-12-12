/* PROJECT: nhập ảnh/video, lưu, xuất video */
/* import/export */
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
$('#fi').onchange=e=>{for(const f of e.target.files){const id='a'+Date.now()+Math.random().toString(36).slice(2,6),nm=f.name.replace(/\.\w+$/,'').slice(0,18);
if(f.type.startsWith('video')){const v=document.createElement('video');v.src=URL.createObjectURL(f);v.muted=v.loop=v.playsInline=true;IM[id]=v;v.onloadeddata=()=>{const s=Math.min(1,P.w*.6/v.videoWidth);mk({type:'vid',name:nm,src:id,sx:s,sy:s});sel=P.n-1;commit();toast('Video chưa được lưu vào dự án — chỉ dùng trong phiên này')}}
else{const r=new FileReader();r.onload=()=>{A[id]=r.result;const i=getEl(id);i.onload=()=>{const s=Math.min(1,P.w*.6/i.naturalWidth,P.h*.6/i.naturalHeight);mk({name:nm,src:id,sx:s,sy:s});sel=P.n-1;commit();if(/gif/i.test(f.type))toast('GIF được nhập dưới dạng 1 khung hình tĩnh')}};r.readAsDataURL(f)}}e.target.value=''};
$('#fp').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());P=d.P;A=d.A||{};IM={};sel=0;H=[];hi=-1;fit();setF(0);commit();toast('Đã mở dự án')}catch{toast('Tệp dự án không hợp lệ')}e.target.value=''};
function exp(h){if(!window.MediaRecorder)return toast('Trình duyệt không hỗ trợ xuất video');const Wd=Math.round(h*P.w/P.h/2)*2,c=document.createElement('canvas');c.width=Wd;c.height=h;const x=c.getContext('2d');
const mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));if(!mt)return toast('Không có bộ mã hoá video nào khả dụng');
if(playing)play();const rec=new MediaRecorder(c.captureStream(P.fps),{mimeType:mt,videoBitsPerSecond:h>=1080?12e6:h>=720?7e6:3.5e6}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
ex=1;fr=0;P.nodes.forEach(n=>ev(n,0));vsync();rec.onstop=()=>{ex=0;dl(new Blob(ch,{type:mt.split(';')[0]}),'openrig-'+h+'p.'+(mt.includes('mp4')?'mp4':'webm'));vsync();setF(0);toast('Đã xuất '+h+'p')};
toast('Đang xuất '+h+'p… giữ màn hình sáng');rec.start();const t0=performance.now();
(function L(){const f=Math.floor((performance.now()-t0)/1000*P.fps);if(f>=P.dur){rec.stop();return}fr=f;P.nodes.forEach(n=>ev(n,f));ik();x.setTransform(1,0,0,1,0,0);x.fillStyle=P.bg;x.fillRect(0,0,Wd,h);x.scale(Wd/P.w,h/P.h);scene(x);requestAnimationFrame(L)})()}
const ASP=[[1280,720,'16:9'],[720,1280,'9:16'],[1000,1000,'1:1'],[1080,1350,'4:5']];
function menu(){const m=$('#menu');m.classList.add('open');m.firstElementChild.innerHTML=`<button data-m="new">📄 Dự án mới</button><button data-m="save">💾 Lưu .rigproj</button><button data-m="open">📂 Mở .rigproj</button><button data-m="asp">▭ Khổ hình: ${ASP.find(a=>a[0]==P.w&&a[1]==P.h)?.[2]||P.w+'×'+P.h}</button><button data-m="fps">⏱ FPS: ${P.fps}</button><button data-m="dur">⏳ Thời lượng: ${(P.dur/P.fps).toFixed(1)}s</button><button data-m="bg">🎨 Màu nền</button><button data-m="grid">▦ Lưới: ${grid?'bật':'tắt'}</button><button data-m="t">🔤 Thêm chữ meme</button><button data-m="e480">🎬 Xuất 480p</button><button data-m="e720">🎬 Xuất 720p</button><button data-m="e1080">🎬 Xuất 1080p</button><button data-m="x" style="grid-column:1/3">Đóng</button>`}
$('#menu').onclick=e=>{const k=e.target.dataset.m;if(!k&&e.target.id!='menu')return;$('#menu').classList.remove('open');if(!k)return;
if(k=='new'){if(confirm('Xoá dự án hiện tại?')){P={w:1280,h:720,fps:24,dur:96,bg:'#ffffff',nodes:[],n:1};A={};IM={};sel=0;H=[];hi=-1;fit();setF(0);commit()}}
else if(k=='save')dl(new Blob([JSON.stringify({P,A})],{type:'application/json'}),'du-an.rigproj');else if(k=='open')$('#fp').click();
else if(k=='asp'){const i=ASP.findIndex(a=>a[0]==P.w&&a[1]==P.h),a=ASP[(i+1)%ASP.length];P.w=a[0];P.h=a[1];fit();commit()}
else if(k=='fps'){const v=+prompt('FPS (6–60)',P.fps);if(v>=6&&v<=60){P.dur=Math.round(P.dur/P.fps*v);P.fps=v;commit();setF(fr)}}
else if(k=='dur'){const v=+prompt('Thời lượng (giây)',P.dur/P.fps);if(v>0&&v<=300){P.dur=Math.round(v*P.fps);commit();setF(fr)}}
else if(k=='bg'){const v=prompt('Màu nền (vd #ffffff)',P.bg);if(v){P.bg=v;commit()}}
else if(k=='grid'){grid=!grid;render()}
else if(k=='t'){const v=prompt('Nội dung chữ','???');if(v){mk({type:'txt',name:'Chữ',txt:v,col:'#ffffff'});sel=P.n-1;commit()}}
else if(k[0]=='e')exp(+k.slice(1))};
document.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key==' '){e.preventDefault();play()}else if((e.ctrlKey||e.metaKey)&&e.key=='z'){e.preventDefault();hist(e.shiftKey?1:-1)}else if(e.key=='Delete'&&S()){delNode(S());commit()}});
