/* BONES: cha-con, xương, IK */
/* hierarchy */
const isDesc=(id,n)=>{let c=byId(id);while(c){if(c.id==n.id)return 1;c=c.par?byId(c.par):0}return 0};
function attach(n,pid){if(pid&&isDesc(pid,n))return toast('Không thể gắn vào con của chính nó');const wm=W(n);if(n.keys.length&&n.par!=pid){n.keys=[];toast('Đã xoá key của lớp này vì đổi cha')}n.par=+pid||0;const pm=n.par?W(byId(n.par)):I,L=mul(inv(pm),wm);n.x=L[4];n.y=L[5];n.rot=Math.atan2(L[1],L[0]);n.sx=Math.hypot(L[0],L[1])||1;n.sy=(L[0]*L[3]-L[1]*L[2])/n.sx}
const dep=n=>{let d=0,c=n;while(c.par&&(c=byId(c.par)))d++;return d};
const dseg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
function hit(p){const r=24/V.z,ns=[...P.nodes].reverse();
for(const n of ns)if((n.type=='ik'||n.type=='grp'||n.type=='cam')&&n.vis&&Math.hypot(...ap(W(n),0,0).map((v,i)=>v-p[i]))<r)return[n,'m'];
for(const n of ns)if(n.type=='bone'&&n.vis){const m=W(n),a=ap(m,0,0),b=ap(m,n.len,0);if(Math.hypot(p[0]-b[0],p[1]-b[1])<r)return[n,'r'];if(dseg(p,a,b)<r*.7)return[n,'m']}
for(const n of ns)if(!n.lock&&n.vis&&n.type!='bone'&&n.type!='ik'&&n.type!='grp'&&n.type!='aud'&&n.type!='cam'){const q=ap(inv(W(n)),p[0],p[1]),[w,h]=sz(n),x=q[0]+n.px*w,y=q[1]+n.py*h;if(x>=0&&y>=0&&x<=w&&y<=h)return[n,'m']}return[]}
function addBone(a,b){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<12)return;const s=S();let par=0;if(s&&s.type=='bone'){const t=ap(W(s),s.len,0);if(Math.hypot(a[0]-t[0],a[1]-t[1])<36/V.z){par=s.id;a=t}}
const n=mk({type:'bone',name:'Xương '+P.n,x:a[0],y:a[1],rot:Math.atan2(b[1]-a[1],b[0]-a[0]),len:L});if(par)attach(n,par);sel=n.id;commit()}
function mkIK(b){if(b.ik)return toast('Xương này đã có IK');let n=0,c=b;while(c&&n<2){n++;c=c.par?byId(c.par):0}const t=ap(W(b),b.len,0),T=mk({type:'ik',name:'Đích IK',x:t[0],y:t[1]});b.ik={t:T.id,n,on:1};for(let c=b,i=0;c&&i<n;i++,c=c.par?byId(c.par):0)c.base=c.rot;sel=T.id;toast('Kéo ⊕ đỏ để điều khiển cả chuỗi. Chỉnh số xương IK ở bảng ☰');commit()}
function quickRig(kind){const D={arm:['Cánh tay','Cẳng tay','Bàn tay'],leg:['Đùi','Cẳng chân','Bàn chân']}[kind];let par=0,last;D.forEach((nm,i)=>{const b=mk({type:'bone',name:nm,x:P.w/2,y:P.h/2-150+i*100,rot:Math.PI/2,len:100});if(par)attach(b,par);par=b.id;last=b});
mkIK(last);last.ik.n=3;for(let c=last,i=0;c&&i<3;i++,c=c.par?byId(c.par):0)c.base=c.rot;commit();toast('Đã tạo chuỗi xương + IK. Kéo ⊕ đỏ để điều khiển; gắn ảnh vào xương bằng mục "Gắn vào".')}
