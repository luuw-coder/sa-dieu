/* LAYERS: bảng lớp, thuộc tính, nút bấm */
/* UI */
const IC={cam:'🎥',grp:'📁',aud:'🔊',img:'🖼',vid:'🎞',txt:'🔤',bone:'🦴',ik:'⊕'};
const g=(n,k)=>k=='depth'?(n.depth==null?1:n.depth):k=='rot'?n.rot*57.2958:k=='sc'?Math.abs(n.sx):k=='ikn'?n.ik.n:k.startsWith('f.')?n.f[k.slice(2)]:n[k];
function st(n,k,v){v=+v;if(k=='rot'){n.rot=v/57.2958;n.base=n.rot}else if(k=='sc'){n.sx=Math.sign(n.sx||1)*v;n.sy=Math.sign(n.sy||1)*v}else if(k=='ikn'){n.ik.n=v;for(let c=n,i=0;c&&i<v;i++,c=c.par?byId(c.par):0)if(c.base==null)c.base=c.rot}else if(k.startsWith('f.'))n.f[k.slice(2)]=v;else n[k]=v}
function ui(){$('#ll').innerHTML=[...P.nodes].reverse().map(n=>`<div class="r${n.id==sel?' s':''}" data-id="${n.id}" style="padding-left:${8+dep(n)*14}px"><span>${IC[n.type]} ${esc(n.name)}${n.par?` <small class="m">→${esc((byId(n.par)||{name:'?'}).name)}</small>`:''}</span><b data-v="${n.id}" style="padding:4px 10px">${n.vis?'👁':'—'}</b></div>`).join('')||'<p class="m">Chưa có lớp nào.</p>';
const n=S(),el=$('#pp');if(!n){el.innerHTML='<p class="m">Chọn một lớp hoặc xương để chỉnh.</p>'}else{
const sl=(k,l,a,b,s)=>`<label>${l}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${g(n,k)}"><i>${(+g(n,k)).toFixed(2)}</i></label>`;
let h=`<div class="g"><button data-a="ren">✏️ ${esc(n.name)}</button><button data-a="dup">⧉</button><button data-a="del">🗑</button><button data-a="up">▲</button><button data-a="dn">▼</button><button data-a="lk">${n.lock?'🔒':'🔓'}</button></div>`;
if(n.type=='bone'){h+=sl('rot','Xoay (FK)',-1080,1080,1)+sl('len','Độ dài',10,900,1);if(n.ik)h+=`<div class="g"><button data-a="ikt" class="${n.ik.on?'on':''}">${n.ik.on?'IK bật · bấm để về FK':'FK · bấm để bật IK'}</button><button data-a="ikx">Xoá IK</button></div>`+sl('ikn','Số xương trong chuỗi IK',1,5,1);else h+='<p class="m">Chọn công cụ ⛓ IK rồi chạm vào đầu xương để tạo IK.</p>'}
else if(n.type=='cam')h+=sl('rot','Xoay máy quay',-180,180,1)+sl('sc','Thu phóng (zoom)',.2,5,.01)+'<p class="m">Tab Chuyển động: kéo kim phát, chỉnh máy quay để tạo chuyển động. Preset Hài, Rung = rung máy.</p>';else if(n.type=='grp')h+=sl('rot','Xoay nhóm',-1080,1080,1)+sl('sc','Tỉ lệ nhóm',.05,5,.01)+'<p class="m">Chọn lớp khác → mục "Gắn vào" → chọn nhóm này.</p>';else if(n.type=='aud')h+=sl('at','Bắt đầu (frame)',0,P.dur*2,1)+sl('vol','Âm lượng',0,1,.05);else if(n.type=='ik')h+='<p class="m">Đích IK: kéo để điều khiển. Dùng ◆ Key để lưu vị trí.</p>';
else{h+=sl('rot','Xoay',-1080,1080,1)+sl('sc','Tỉ lệ',.05,5,.01)+sl('op','Độ mờ',0,1,.01)+sl('depth','Độ sâu thị sai (1 = bình thường)',0,2,.05);if(n.type=='shp')h+=sl('w','Rộng',10,1500,1)+sl('h','Cao',10,1500,1)+sl('lw','Nét viền',0,60,1)+`<label>Màu nền<input type="color" data-c="fill" value="${n.fill=='none'?'#ffffff':n.fill}"></label><label>Màu viền<input type="color" data-c="stroke" value="${n.stroke}"></label><div class="g"><button data-a="nofill">Bật/tắt màu nền</button></div>`;else if(n.type!='txt')h+=sl('f.b','Sáng',0,2,.01)+sl('f.c','Tương phản',0,2,.01)+sl('f.s','Bão hoà',0,3,.01)+sl('f.bl','Làm nhoè',0,20,.5);
h+=`<div class="g"><button data-a="flip">↔ Lật</button>${n.type=='txt'?'<button data-a="txt">Sửa chữ</button><button data-a="col">Màu chữ</button>':''}</div>`}
if(n.type!='ik')h+=`<label>Gắn vào<select data-a="par" style="flex:1"><option value="0">(không)</option>${P.nodes.filter(m=>m.id!=n.id&&m.type!='ik'&&!isDesc(m.id,n)).map(m=>`<option value="${m.id}"${m.id==n.par?' selected':''}>${esc(m.name)}</option>`).join('')}</select></label>`;
el.innerHTML=h}
$('#au').classList.toggle('on',!!auto);acUI();$('#pn').textContent=P.name||'';keysUI()}
function keysUI(){drawTL()}
$('#ll').onclick=e=>{const v=e.target.dataset.v;if(v){const n=byId(v);n.vis=n.vis?0:1;commit();return}const r=e.target.closest('.r');if(r){sel=+r.dataset.id;ui();render()}};
$('#pp').oninput=e=>{const t=e.target,k=t.dataset.k,n=S();if(!n)return;if(t.dataset.c){n[t.dataset.c]=t.value;render();return}if(!k)return;touch(n);st(n,k,t.value);t.nextElementSibling.textContent=(+t.value).toFixed(2);render()};
$('#pp').onchange=e=>{const n=S(),d=e.target.dataset;if(!n)return;if(['rot','sc','op'].includes(d.k))keyEdit(n);else PRE0.delete(n.id);if(d.a=='par')attach(n,e.target.value);commit()};
$('#tg').onclick=()=>$('#panel').classList.toggle('open');
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t==tool));if(tool=='bone')toast('Kéo trên canvas để vẽ xương. Bắt đầu gần đầu xương cũ để nối chuỗi.');if(tool=='pivot')toast('Chạm/kéo để đặt tâm xoay của lớp đang chọn.')});
$('[data-t=move]').classList.add('on');
function delNode(n){P.nodes.filter(c=>c.par==n.id).forEach(c=>attach(c,n.par));if(n.ik){P.nodes=P.nodes.filter(t=>t.id!=n.ik.t)}if(n.type=='ik')P.nodes.forEach(b=>{if(b.ik&&b.ik.t==n.id)delete b.ik});P.nodes=P.nodes.filter(x=>x.id!=n.id);sel=0}
async function act(a,el){const n=S(),i=n?P.nodes.indexOf(n):-1;
switch(a){case'undo':hist(-1);return;case'redo':hist(1);return;case'addtxt':{const v=await ask('Nội dung chữ','???');if(v){mk({type:'txt',name:'Chữ',txt:v,col:'#ffffff'});sel=P.n-1;commit()}return}case'shape-rect':case'shape-ell':case'shape-tri':case'shape-star':addShape(a.slice(6));return;case'loop':P.nodes.forEach(m=>{if(m.keys.length>1){const k0=m.keys[0];setKey(m,P.dur-1,k0.e,{...k0.v})}});commit();toast('Đã chép key đầu vào frame cuối: chuyển động lặp mượt');return;case'rig-arm':case'rig-leg':quickRig(a.slice(4));return;case'grp':{const s=S(),o=s?ap(W(s),0,0):[P.w/2,P.h/2],g=mk({type:'grp',name:'Nhóm',x:o[0],y:o[1]});if(s&&s.type!='ik'&&s.type!='bone')attach(s,g.id);sel=g.id;commit();return}
case'imp-img':case'imp-vid':case'imp-aud':$('#fi').removeAttribute('capture');$('#fi').accept={img:'image/*,.gif',vid:'video/*',aud:'audio/*'}[a.slice(4)];$('#fi').click();return;
case'acsave':{const v=await ask('Tên Action (vd: Walk)','Walk');if(v&&saveAction(v)){commit();toast('Đã lưu Action "'+v+'"')}else if(v)toast('Chưa có key nào để lưu');return}
case'acput':{const q=acts()[+el.dataset.i],lp=+await ask('Lặp mấy lần?',1)||1,sp=+await ask('Tốc độ (1 = gốc, 2 = nhanh gấp đôi)',1)||1;putAction(q,fr,lp,sp);commit();setF(fr);toast('Đã chèn Action từ frame '+fr);return}
case'acdel':acts().splice(+el.dataset.i,1);commit();return;
case'imp':$('#fi').click();return;case'menu':menu();return;
case'f0':setF(0);return;case'fm':setF(fr-1);return;case'fp':setF(fr+1);return;case'play':play();return;case'fit':fit();return;
case'lock':lock=!lock;el.classList.toggle('on',lock);el.firstChild.textContent=lock?'🔒':'🔓';toast(lock?'Chỉ kéo/zoom canvas, không chạm vào lớp':'Đã mở khoá');return;
case'auto':auto=!auto;ui();toast(auto?'Tự key: mọi chỉnh sửa sẽ tạo key tại khung hiện tại':'Đã tắt tự key');return;
case'keyall':P.nodes.forEach(m=>{if(m.vis)setKey(m,fr)});commit();return;
case'key':if(n){setKey(n,fr);commit()}else toast('Chọn một lớp trước');return;
case'keydel':if(n){n.keys=n.keys.filter(k=>k.f!=fr);commit()}return}
if(!n)return;
if(a=='ren'){const v=await ask('Tên mới',n.name);if(v)n.name=v}
else if(a=='dup'){const c=JSON.parse(JSON.stringify(n));c.id=P.n++;c.name+=' 2';c.x+=30;c.y+=30;if(c.ik)delete c.ik;P.nodes.push(c);sel=c.id}
else if(a=='del')delNode(n);
else if(a=='up'&&i<P.nodes.length-1){P.nodes[i]=P.nodes[i+1];P.nodes[i+1]=n}
else if(a=='dn'&&i>0){P.nodes[i]=P.nodes[i-1];P.nodes[i-1]=n}
else if(a=='lk')n.lock=!n.lock;else if(a=='flip')n.sx*=-1;
else if(a=='ikt')n.ik.on=n.ik.on?0:1;else if(a=='ikx'){P.nodes=P.nodes.filter(t=>t.id!=n.ik.t);delete n.ik}
else if(a=='txt'){const v=await ask('Nội dung chữ',n.txt);if(v)n.txt=v}else if(a=='col'){const v=await ask('Màu chữ (vd #ffff00)',n.col||'#ffffff');if(v)n.col=v}
else if(a=='nofill')n.fill=n.fill=='none'?'#ffffff':'none';else return;commit()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&b.tagName=='BUTTON')act(b.dataset.a,b)});
$('#pre').onchange=e=>{const n=S(),k=e.target.value;e.target.value='';if(!k||!n)return toast(n?'':'Chọn một lớp hoặc xương trước');const b={};PR.forEach(p=>b[p]=n[p]);let mx=0;
PRE[k].forEach(([d,q],j,arr)=>{mx=Math.max(mx,d);setKey(n,fr+d,k=='Nảy'||k=='Co giãn'?'bk':'io',{x:b.x+(q.x||0),y:b.y+(q.y||0),rot:b.rot+(q.rot||0),sx:b.sx*(q.sx||1),sy:b.sy*(q.sy||1),op:b.op})});
if(fr+mx>=P.dur)P.dur=fr+mx+1;commit();toast('Đã tạo key "'+k+'" — chỉnh được từng key')};

function acUI(){$('#ac').innerHTML='<b>Hành động (Action)</b><div class="g"><button data-a="acsave">+ Lưu hoạt ảnh hiện tại</button></div>'+acts().map((a,i)=>`<div class="r"><span>🎬 ${esc(a.name)} <small class="m">${a.len}f</small></span><span><button data-a="acput" data-i="${i}">Chèn</button> <button data-a="acdel" data-i="${i}">🗑</button></span></div>`).join('')}

/* NHẬP MEDIA từ điện thoại: ảnh (tự thu nhỏ > 2048px), chụp camera, video, âm thanh, file dự án .json */
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
const rd=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
const ldImg=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
X['imp-cam']=()=>{const f=$('#fi');f.accept='image/*';f.setAttribute('capture','environment');f.click()};
$('#fi').onchange=async e=>{const fs=[...e.target.files];e.target.value='';$('#fi').removeAttribute('capture');
for(const f of fs){const id='a'+Date.now()+Math.random().toString(36).slice(2,6),nm=f.name.replace(/\.\w+$/,'').slice(0,18);
try{if(f.type.startsWith('video')){const v=document.createElement('video');v.src=URL.createObjectURL(f);v.muted=v.loop=v.playsInline=true;IM[id]=v;await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=no});const s=Math.min(1,P.w*.6/v.videoWidth);mk({type:'vid',name:nm,src:id,sx:s,sy:s});sel=P.n-1;commit();toast('Video chỉ dùng trong phiên này, chưa được lưu vào dự án')}
else if(f.type.startsWith('audio')){A[id]=await rd(f);getEl(id);mk({type:'aud',name:nm,src:id,at:fr,vol:1});sel=P.n-1;commit();toast('Âm thanh bắt đầu tại frame '+fr+' (chỉnh trong bảng Lớp)')}
else{let u=await rd(f),i=await ldImg(u);const m=Math.max(i.naturalWidth,i.naturalHeight);if(m>2048){const k=2048/m,c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);u=c.toDataURL(f.type=='image/jpeg'?'image/jpeg':'image/png',.92);i=await ldImg(u);toast('Ảnh quá lớn, đã thu nhỏ còn 2048px')}
A[id]=u;IM[id]=i;const s=Math.min(1,P.w*.6/(i.naturalWidth||512),P.h*.6/(i.naturalHeight||512));mk({name:nm,src:id,sx:s,sy:s});sel=P.n-1;commit();if(/gif/i.test(f.type))toast('GIF được nhập dưới dạng 1 khung hình tĩnh')}}
catch(err){toast('Không đọc được "'+nm+'". Ảnh HEIC của iPhone: chọn "Tương thích nhất" trong Cài đặt Máy ảnh hoặc chụp lại dạng JPEG.')}}};
$('#fp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());if(!d.P||!d.P.nodes)throw 0;await saveNow();P=d.P;A=d.A||{};P.id='p_'+Date.now().toString(36);P.actions=P.actions||[];P.name=P.name||f.name.replace(/\.\w+$/,'');IM={};sel=0;fr=0;H=[];hi=-1;fit();setF(0);commit();toast('Đã nhập dự án')}catch{toast('Tệp dự án không hợp lệ')}};
