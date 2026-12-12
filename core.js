/* CORE: toạ độ dự án P.w×P.h là hệ toạ độ chung cho mọi module */

const $=s=>document.querySelector(s),I=[1,0,0,1,0,0],PR=['x','y','rot','sx','sy','op'];
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const inv=m=>{const d=m[0]*m[3]-m[1]*m[2]||1e-9;return[m[3]/d,-m[1]/d,-m[2]/d,m[0]/d,(m[2]*m[5]-m[3]*m[4])/d,(m[1]*m[4]-m[0]*m[5])/d]};
const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
const loc=n=>{const c=Math.cos(n.rot),s=Math.sin(n.rot);return[c*n.sx,s*n.sx,-s*n.sy,c*n.sy,n.x,n.y]};
const EASE={li:t=>t,ei:t=>t*t,eo:t=>t*(2-t),io:t=>t<.5?2*t*t:-1+(4-2*t)*t,st:()=>0,bk:t=>1+2.70158*(t-1)**3+1.70158*(t-1)**2};
const PRE={'Rung':[[0,{}],[2,{x:14,rot:.05}],[4,{x:-14,rot:-.05}],[6,{x:12}],[8,{x:-12}],[10,{}]],'Nảy':[[0,{}],[6,{y:-100,sx:.9,sy:1.18}],[12,{}],[15,{sy:.75,sx:1.25}],[19,{}]],'Xoay':[[0,{}],[18,{rot:6.283}]],'Zoom đột ngột':[[0,{}],[3,{sx:1.7,sy:1.7}],[10,{}]],'Lắc lư':[[0,{}],[4,{rot:.25}],[8,{rot:-.25}],[12,{rot:.2}],[16,{rot:-.2}],[20,{}]],'Co giãn':[[0,{}],[5,{sx:.7,sy:1.4}],[10,{sx:1.35,sy:.7}],[15,{}]]};
Object.keys(PRE).forEach(k=>$('#pre').add(new Option('⚡ '+k,k)));
let P={w:1280,h:720,fps:24,dur:96,bg:'#ffffff',nodes:[],n:1},A={},IM={},sel=0,fr=0,tool='move',V={x:0,y:0,z:1},playing=0,lock=0,auto=0,grid=1,T0=0,H=[],hi=-1,ex=0;
const byId=id=>P.nodes.find(n=>n.id==id),S=()=>byId(sel),esc=s=>String(s).replace(/[<>&"]/g,'');
const mk=o=>{const n={id:P.n++,name:'Lớp',type:'img',x:P.w/2,y:P.h/2,rot:0,sx:1,sy:1,op:1,px:.5,py:.5,par:0,vis:1,lock:0,keys:[],f:{b:1,c:1,s:1,bl:0}};Object.assign(n,o);P.nodes.push(n);return n};
const W=n=>mul(n.par&&byId(n.par)?W(byId(n.par)):I,loc(n));
const toast=t=>{const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',2600)};
/* storage */
const db=new Promise(r=>{const q=indexedDB.open('orp',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result)});
const put=async(k,v)=>{(await db).transaction('k','readwrite').objectStore('k').put(v,k)};
const get=async k=>{const d=await db;return new Promise(r=>{const q=d.transaction('k').objectStore('k').get(k);q.onsuccess=()=>r(q.result)})};
let svT;const save=()=>{clearTimeout(svT);svT=setTimeout(()=>put('p',{P,A}),700)};
function commit(){const j=JSON.stringify(P);if(j!==H[hi]){H=H.slice(0,hi+1);H.push(j);if(H.length>60)H.shift();hi=H.length-1}save();ui();render()}
function hist(d){const i=hi+d;if(i<0||i>=H.length)return;hi=i;P=JSON.parse(H[hi]);if(!byId(sel))sel=0;save();setF(fr);ui()}
