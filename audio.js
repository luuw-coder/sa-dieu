/* AUDIO: ghi âm bằng micro thành lớp âm thanh (nhập file ở nút "Nhập tiếng") */
let mrec=null,mch=[];
X.rec=async b=>{if(mrec){mrec.stop();return}
if(!navigator.mediaDevices||!window.MediaRecorder)return toast('Máy này không hỗ trợ ghi âm trong trình duyệt');
try{const s=await navigator.mediaDevices.getUserMedia({audio:true});mch=[];mrec=new MediaRecorder(s);mrec.ondataavailable=e=>mch.push(e.data);
mrec.onstop=()=>{s.getTracks().forEach(t=>t.stop());const blob=new Blob(mch,{type:mrec.mimeType||'audio/webm'}),id='a'+Date.now(),r=new FileReader();mrec=null;b.classList.remove('on');b.lastChild.textContent='Ghi âm';r.onload=()=>{A[id]=r.result;getEl(id);mk({type:'aud',name:'Ghi âm',src:id,at:fr,vol:1});sel=P.n-1;commit();toast('Đã thêm đoạn ghi âm tại frame '+fr)};r.readAsDataURL(blob)};
mrec.start();b.classList.add('on');b.lastChild.textContent='Dừng';toast('Đang ghi âm. Bấm lại để dừng.')}
catch(e){toast(e&&e.name=='NotAllowedError'?'Bạn đã từ chối quyền micro. Hãy cho phép micro trong cài đặt trình duyệt.':'Không mở được micro')}};
