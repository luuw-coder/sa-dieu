/* LAYERS: bảng lớp, thuộc tính, nút bấm */
/* UI */
const IC={grp:'📁',aud:'🔊',img:'🖼',vid:'🎞',txt:'🔤',bone:'🦴',ik:'⊕'};
const g=(n,k)=>k=='rot'?n.rot*57.2958:k=='sc'?Math.abs(n.sx):k=='ikn'?n.ik.n:k.startsWith('f.')?n.f[k.slice(2)]:n[k];
function st(n,k,v){v=+v;if(k=='rot'){n.rot=v/57.2958;n.base=n.rot}else if(k=='sc'){n.sx=Math.sign(n.sx||1)*v;n.sy=Math.sign(n.sy||1)*v}else if(k=='ikn'){n.ik.n=v;for(let c=n,i=0;c&&i<v;i++,c=c.par?byId(c.par):0)if(c.base==null)c.base=c.rot}else if(k.startsWith('f.'))n.f[k.slice(2)]=v;else n[k]=v}
function ui(){$('#ll').innerHTML=[...P.nodes].reverse().map(n=>`<div class="r${n.id==sel?' s':''}" data-id="${n.id}" style="padding-left:${8+dep(n)*14}px"><span>${IC[n.type]} ${esc(n.name)}${n.par?` <small class="m">→${esc((byId(n.par)||{name:'?'}).name)}</small>`:''}</span><b data-v="${n.id}" style="padding:4px 10px">${n.vis?'👁':'—'}</b></div>`).join('')||'<p class="m">Chưa có lớp nào.</p>';
const n=S(),el=$('#pp');if(!n){el.innerHTML='<p class="m">Chọn một lớp hoặc xương để chỉnh.</p>'}else{
const sl=(k,l,a,b,s)=>`<label>${l}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${g(n,k)}"><i>${(+g(n,k)).toFixed(2)}</i></label>`;
let h=`<div class="g"><button data-a="ren">✏️ ${esc(n.name)}</button><button data-a="dup">⧉</button><button data-a="del">🗑</button><button data-a="up">▲</button><button data-a="dn">▼</button><button data-a="lk">${n.lock?'🔒':'🔓'}</button></div>`;
if(n.type=='bone'){h+=sl('rot','Xoay (FK)',-1080,1080,1)+sl('len','Độ dài',10,900,1);if(n.ik)h+=`<div class="g"><button data-a="ikt" class="${n.ik.on?'on':''}">${n.ik.on?'IK bật · bấm để về FK':'FK · bấm để bật IK'}</button><button data-a="ikx">Xoá IK</button></div>`+sl('ikn','Số xương trong chuỗi IK',1,5,1);else h+='<p class="m">Chọn công cụ ⛓ IK rồi chạm vào đầu xương để tạo IK.</p>'}
else if(n.type=='grp')h+=sl('rot','Xoay nhóm',-1080,1080,1)+sl('sc','Tỉ lệ nhóm',.05,5,.01)+'<p class="m">Chọn lớp khác → mục "Gắn vào" → chọn nhóm này.</p>';else if(n.type=='aud')h+=sl('at','Bắt đầu (frame)',0,P.dur*2,1)+sl('vol','Âm lượng',0,1,.05);else if(n.type=='ik')h+='<p class="m">Đích IK: kéo để điều khiển. Dùng ◆ Key để lưu vị trí.</p>';
else{h+=sl('rot','Xoay',-1080,1080,1)+sl('sc','Tỉ lệ',.05,5,.01)+sl('op','Độ mờ',0,1,.01);if(n.type=='shp')h+=sl('w','Rộng',10,1500,1)+sl('h','Cao',10,1500,1)+sl('lw','Nét viền',0,60,1)+`<label>Màu nền<input type="color" data-c="fill" value="${n.fill=='none'?'#ffffff':n.fill}"></label><label>Màu viền<input type="color" data-c="stroke" value="${n.stroke}"></label><div class="g"><button data-a="nofill">Bật/tắt màu nền</button></div>`;else if(n.type!='txt')h+=sl('f.b','Sáng',0,2,.01)+sl('f.c','Tương phản',0,2,.01)+sl('f.s','Bão hoà',0,3,.01)+sl('f.bl','Làm nhoè',0,20,.5);
h+=`<div class="g"><button data-a="flip">↔ Lật</button>${n.type=='txt'?'<button data-a="txt">Sửa chữ</button><button data-a="col">Màu chữ</button>':''}</div>`}
if(n.type!='ik')h+=`<label>Gắn vào<select data-a="par" style="flex:1"><option value="0">(không)</option>${P.nodes.filter(m=>m.id!=n.id&&m.type!='ik'&&!isDesc(m.id,n)).map(m=>`<option value="${m.id}"${m.id==n.par?' selected':''}>${esc(m.name)}</option>`).join('')}</select></label>`;
el.innerHTML=h}
$('#au').classList.toggle('on',!!auto);acUI();keysUI()}
function keysUI(){drawTL()}
$('#ll').onclick=e=>{const v=e.target.dataset.v;if(v){const n=byId(v);n.vis=n.vis?0:1;commit();return}const r=e.target.closest('.r');if(r){sel=+r.dataset.id;ui();render()}};
$('#pp').oninput=e=>{const t=e.target,k=t.dataset.k,n=S();if(!n)return;if(t.dataset.c){n[t.dataset.c]=t.value;render();return}if(!k)return;touch(n);st(n,k,t.value);t.nextElementSibling.textContent=(+t.value).toFixed(2);render()};
$('#pp').onchange=e=>{const n=S(),d=e.target.dataset;if(!n)return;if(['rot','sc','op'].includes(d.k))keyEdit(n);else PRE0.delete(n.id);if(d.a=='par')attach(n,e.target.value);commit()};
$('#tg').onclick=()=>$('#panel').classList.toggle('open');
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x.dataset.t==tool));if(tool=='bone')toast('Kéo trên canvas để vẽ xương. Bắt đầu gần đầu xương cũ để nối chuỗi.');if(tool=='pivot')toast('Chạm/kéo để đặt tâm xoay của lớp đang chọn.')});
$('[data-t=move]').classList.add('on');
function delNode(n){P.nodes.filter(c=>c.par==n.id).forEach(c=>attach(c,n.par));if(n.ik){P.nodes=P.nodes.filter(t=>t.id!=n.ik.t)}if(n.type=='ik')P.nodes.forEach(b=>{if(b.ik&&b.ik.t==n.id)delete b.ik});P.nodes=P.nodes.filter(x=>x.id!=n.id);sel=0}
function act(a,el){const n=S(),i=n?P.nodes.indexOf(n):-1;
switch(a){case'undo':hist(-1);return;case'redo':hist(1);return;case'addtxt':{const v=prompt('Nội dung chữ','???');if(v){mk({type:'txt',name:'Chữ',txt:v,col:'#ffffff'});sel=P.n-1;commit()}return}case'shape-rect':case'shape-ell':case'shape-tri':case'shape-star':addShape(a.slice(6));return;case'loop':P.nodes.forEach(m=>{if(m.keys.length>1){const k0=m.keys[0];setKey(m,P.dur-1,k0.e,{...k0.v})}});commit();toast('Đã chép key đầu vào frame cuối: chuyển động lặp mượt');return;case'rig-arm':case'rig-leg':quickRig(a.slice(4));return;case'grp':{const s=S(),o=s?ap(W(s),0,0):[P.w/2,P.h/2],g=mk({type:'grp',name:'Nhóm',x:o[0],y:o[1]});if(s&&s.type!='ik'&&s.type!='bone')attach(s,g.id);sel=g.id;commit();return}
case'imp-img':case'imp-vid':case'imp-aud':$('#fi').accept={img:'image/*,.gif',vid:'video/*',aud:'audio/*'}[a.slice(4)];$('#fi').click();return;
case'acsave':{const v=prompt('Tên Action (vd: Walk)','Walk');if(v&&saveAction(v)){commit();toast('Đã lưu Action "'+v+'"')}else if(v)toast('Chưa có key nào để lưu');return}
case'acput':{const q=acts()[+el.dataset.i],lp=+prompt('Lặp mấy lần?',1)||1,sp=+prompt('Tốc độ (1 = gốc, 2 = nhanh gấp đôi)',1)||1;putAction(q,fr,lp,sp);commit();setF(fr);toast('Đã chèn Action từ frame '+fr);return}
case'acdel':acts().splice(+el.dataset.i,1);commit();return;
case'imp':$('#fi').click();return;case'menu':menu();return;
case'f0':setF(0);return;case'fm':setF(fr-1);return;case'fp':setF(fr+1);return;case'play':play();return;case'fit':fit();return;
case'lock':lock=!lock;el.classList.toggle('on',lock);el.firstChild.textContent=lock?'🔒':'🔓';toast(lock?'Chỉ kéo/zoom canvas, không chạm vào lớp':'Đã mở khoá');return;
case'auto':auto=!auto;ui();toast(auto?'Tự key: mọi chỉnh sửa sẽ tạo key tại khung hiện tại':'Đã tắt tự key');return;
case'keyall':P.nodes.forEach(m=>{if(m.vis)setKey(m,fr)});commit();return;
case'key':if(n){setKey(n,fr);commit()}else toast('Chọn một lớp trước');return;
case'keydel':if(n){n.keys=n.keys.filter(k=>k.f!=fr);commit()}return}
if(!n)return;
if(a=='ren'){const v=prompt('Tên mới',n.name);if(v)n.name=v}
else if(a=='dup'){const c=JSON.parse(JSON.stringify(n));c.id=P.n++;c.name+=' 2';c.x+=30;c.y+=30;if(c.ik)delete c.ik;P.nodes.push(c);sel=c.id}
else if(a=='del')delNode(n);
else if(a=='up'&&i<P.nodes.length-1){P.nodes[i]=P.nodes[i+1];P.nodes[i+1]=n}
else if(a=='dn'&&i>0){P.nodes[i]=P.nodes[i-1];P.nodes[i-1]=n}
else if(a=='lk')n.lock=!n.lock;else if(a=='flip')n.sx*=-1;
else if(a=='ikt')n.ik.on=n.ik.on?0:1;else if(a=='ikx'){P.nodes=P.nodes.filter(t=>t.id!=n.ik.t);delete n.ik}
else if(a=='txt'){const v=prompt('Nội dung chữ',n.txt);if(v)n.txt=v}else if(a=='col'){const v=prompt('Màu chữ (vd #ffff00)',n.col||'#ffffff');if(v)n.col=v}
else if(a=='nofill')n.fill=n.fill=='none'?'#ffffff':'none';else return;commit()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&b.tagName=='BUTTON')act(b.dataset.a,b)});
$('#pre').onchange=e=>{const n=S(),k=e.target.value;e.target.value='';if(!k||!n)return toast(n?'':'Chọn một lớp hoặc xương trước');const b={};PR.forEach(p=>b[p]=n[p]);let mx=0;
PRE[k].forEach(([d,q],j,arr)=>{mx=Math.max(mx,d);setKey(n,fr+d,k=='Nảy'||k=='Co giãn'?'bk':'io',{x:b.x+(q.x||0),y:b.y+(q.y||0),rot:b.rot+(q.rot||0),sx:b.sx*(q.sx||1),sy:b.sy*(q.sy||1),op:b.op})});
if(fr+mx>=P.dur)P.dur=fr+mx+1;commit();toast('Đã tạo key "'+k+'" — chỉnh được từng key')};

function acUI(){$('#ac').innerHTML='<b>Hành động (Action)</b><div class="g"><button data-a="acsave">+ Lưu hoạt ảnh hiện tại</button></div>'+acts().map((a,i)=>`<div class="r"><span>🎬 ${esc(a.name)} <small class="m">${a.len}f</small></span><span><button data-a="acput" data-i="${i}">Chèn</button> <button data-a="acdel" data-i="${i}">🗑</button></span></div>`).join('')}
