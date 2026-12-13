/* STORE: lưu nhiều dự án vào IndexedDB (tự lưu sau 1.5 giây), danh sách + ảnh thu nhỏ */
const LS=k=>{try{return localStorage.getItem(k)}catch{return null}};
const db=new Promise((ok,no)=>{const q=indexedDB.open('pockettoon',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const put=async(k,v)=>{const d=await db;return new Promise((ok,no)=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})};
const del=async k=>{const d=await db;return new Promise(ok=>{const t=d.transaction('k','readwrite');t.objectStore('k').delete(k);t.oncomplete=ok;t.onerror=ok})};
const get=async k=>{const d=await db;return new Promise(r=>{const q=d.transaction('k').objectStore('k').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(undefined)})};
function thumb(){try{const w=96,h=Math.round(w*P.h/P.w),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=P.bg;x.fillRect(0,0,w,h);x.scale(w/P.w,w/P.w);scene(x,1);return c.toDataURL('image/jpeg',.7)}catch{return''}}
let svT;const save=()=>{clearTimeout(svT);svT=setTimeout(saveNow,1500)};
async function saveNow(){try{P.updatedAt=Date.now();await put('proj:'+P.id,{P,A});const l=(await get('list'))||[],e={id:P.id,name:P.name,t:P.updatedAt,th:thumb()},i=l.findIndex(x=>x.id==P.id);if(i<0)l.unshift(e);else l[i]=e;await put('list',l);try{localStorage.setItem('pt_last',P.id)}catch{}}catch(err){toast(err&&err.name=='QuotaExceededError'?'Bộ nhớ máy đầy, không lưu được. Hãy xuất file .json để sao lưu.':'Không lưu được (chế độ riêng tư?). Hãy xuất file .json để sao lưu.')}}
/* dự án mới (không lưu dự án cũ) */
function freshProject(i){const p=PRESETS[i||0];P={version:2,id:'p_'+Date.now().toString(36),name:'Dự án '+new Date().toLocaleDateString('vi-VN'),w:p[0],h:p[1],fps:24,dur:96,bg:'#ffffff',nodes:[],n:1,actions:[]};A={};IM={};sel=0;fr=0;H=[];hi=-1}
async function newProject(i){await saveNow();freshProject(i);fit();setF(0);commit();await saveNow()}
async function loadProject(id,noSave){try{if(!noSave)await saveNow();const d=await get('proj:'+id);if(!d||!d.P)return toast('Không tìm thấy dự án');P=d.P;P.id=id;P.actions=P.actions||[];A=d.A||{};IM={};sel=0;fr=0;H=[];hi=-1;P.nodes.forEach(n=>{if(n.type=='vid')n.vis=0});fit();setF(0);commit()}catch(e){toast('Không mở được dự án')}}
async function delProject(id){const cur=id==P.id;await del('proj:'+id);await put('list',((await get('list'))||[]).filter(x=>x.id!=id));if(cur){freshProject(0);fit();setF(0);commit();await saveNow()}}
