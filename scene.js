/* SCENE: máy quay (kéo khung xanh, key vị trí/zoom/xoay ở tab Động), thị sai theo độ sâu lớp */
let camView=0;
X.cam=()=>{if(P.nodes.some(n=>n.type=='cam'))return toast('Dự án đã có máy quay');const c=mk({type:'cam',name:'Máy quay'});sel=c.id;commit();toast('Kéo khung xanh để dời máy quay. Bấm "Xem qua máy quay" để xem kết quả.')};
X.camv=b=>{camView=!camView;b.classList.toggle('on',!!camView);render()};
X.settings=()=>settings();
