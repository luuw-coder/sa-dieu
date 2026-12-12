/* MAIN: khởi động + chế độ làm việc */
(async()=>{try{const d=await get('p');if(d&&d.P){P=d.P;A=d.A||{};if(P.nodes.some(n=>n.type=='vid'))P.nodes=P.nodes.filter(n=>n.type!='vid'&&!n.keys.length||n.type!='vid');toast('Đã khôi phục dự án gần nhất')}}catch{}
P.nodes.forEach(n=>{if(n.type=='vid')n.vis=0});commit();setF(0)})();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>0);
function mode(m){document.body.dataset.mode=m;if(m!='A')setF(0);else toast('Kéo thanh đỏ tới frame bất kỳ, rồi kéo nhân vật hoặc xương: key tự tạo');document.querySelectorAll('#tools>*').forEach(b=>b.hidden=!b.dataset.md.includes(m));document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.k==m));
const d={L:'move',B:'bone',A:'move'}[m],b=document.querySelector(`#tools [data-t=${d}]:not([hidden])`);if(b)b.click();setTimeout(drawTL,60)}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>mode(t.dataset.k));new ResizeObserver(drawTL).observe(tc);mode('L');
$('#pc').oninput=e=>penCol=e.target.value;$('#ez').onchange=()=>{const n=S(),k=n&&n.keys.find(k=>k.f==fr);if(k){k.e=$('#ez').value;commit()}};
