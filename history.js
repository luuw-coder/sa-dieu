/* HISTORY: hoàn tác / làm lại bằng ảnh chụp dữ liệu dự án, tối đa 100 bước */
function commit(){const j=JSON.stringify(P);if(j!==H[hi]){H=H.slice(0,hi+1);H.push(j);if(H.length>101)H.shift();hi=H.length-1}save();ui();render()}
function hist(d){const i=hi+d;if(i<0||i>=H.length)return;hi=i;P=JSON.parse(H[hi]);if(!byId(sel))sel=0;save();setF(fr);ui()}
