/* MAIN: khởi động PocketToon, chuyển chế độ (L=Xây dựng, B=Xương, A=Chuyển động, S=Cảnh, U=Âm thanh, X=Xuất) */
const HINT={A:'Kéo thanh đỏ tới frame bất kỳ, rồi kéo nhân vật hoặc xương: khung chính tự tạo.',S:'Thêm máy quay, rồi bấm "Xem qua máy quay" để kiểm tra.',U:'Nhập tiếng hoặc ghi âm. Chỉnh frame bắt đầu ở bảng Lớp.'};
function mode(m){document.body.dataset.mode=m;if(m=='L'||m=='B')setF(0);
document.querySelectorAll('#tools>*').forEach(b=>b.hidden=!b.dataset.md.includes(m));document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.k==m));
const d=m=='B'?'bone':'move',b=document.querySelector(`#tools [data-t=${d}]:not([hidden])`);if(b)b.click();else tool=d;if(HINT[m])toast(HINT[m]);setTimeout(drawTL,60)}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>mode(t.dataset.k));new ResizeObserver(drawTL).observe(tc);
$('#pc').oninput=e=>penCol=e.target.value;
$('#ez').onchange=()=>{const n=S(),k=n&&n.keys.find(k=>k.f==fr);if(k){k.e=$('#ez').value;commit()}};
$('#pn').onclick=async()=>{const v=await ask('Tên dự án',P.name);if(v&&v.trim()){P.name=v.trim();commit()}};
(async()=>{try{const id=LS('pt_last');if(id)await loadProject(id,1);else freshProject(0)}catch{freshProject(0)}mode('L');fit();setF(0);commit()})();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>0);
