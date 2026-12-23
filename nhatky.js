/* Nhật ký học: đếm giờ con thật sự học, ghi kết quả từng ngày, và giữ luật "học trước, vẽ sau" */
const NK=(()=>{
const K='tuean-nhatky',C='tuean-caidat',doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const MON={toan:'Toán',viet:'Tiếng Việt',anh:'Tiếng Anh',kp:'Khám phá',ve:'Vẽ, tô màu'},BAT=['toan','viet','anh'];
const ma=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const cd=()=>({khoa:true,hoc:5,ve:10,luot:1,...doc(C,{})}),datcd=o=>ghi(C,{...cd(),...o});
const trong=()=>({t:{},q:{},b:[],w:[],c:[],g:[],s:0,them:0}),ngay=(k=ma())=>({...trong(),...(doc(K,{})[k]||{})});
function sua(fn){const a=doc(K,{}),k=ma(),d={...trong(),...(a[k]||{})};fn(d);a[k]=d;const ks=Object.keys(a).sort();while(ks.length>200)delete a[ks.shift()];ghi(K,a)}
/* chỉ đếm khi màn hình đang mở và con còn thao tác trong 90 giây gần nhất */
let cho={},cuoi=Date.now(),truoc=Date.now();for(const v of['pointerdown','keydown'])addEventListener(v,()=>{cuoi=Date.now()},true);
const luu=()=>{const b=cho;cho={};if(Object.keys(b).length)sua(d=>{for(const m in b)d.t[m]=(d.t[m]||0)+b[m]})};
const giay=(m,d=ngay())=>Math.floor((d.t[m]||0)+(cho[m]||0));
const HOC=['toan','viet','anh','kp'],tong=(d=ngay(),nay=true)=>HOC.reduce((s,m)=>s+(nay?giay(m,d):d.t[m]||0),0);
/* mỗi lượt vẽ đổi bằng số phút tối thiểu của cả ba môn chính */
function ve(){const c=cd(),d=ngay();if(!c.khoa)return{mo:true,vo:true,con:Infinity,can:[]};
  const lap=Math.min(...BAT.map(m=>Math.floor(giay(m,d)/(c.hoc*60)))),luot=Math.min(c.luot,lap),dung=giay('ve',d),con=luot*c.ve*60+d.them*60-dung,het=con<=0&&luot>=c.luot,muc=(luot+1)*c.hoc*60;
  return{mo:con>0,con,het,can:BAT.map(m=>({m,co:giay(m,d),muc}))}}
setInterval(()=>{const n=Date.now(),dt=Math.min(2,(n-truoc)/1000);truoc=n;const m=!document.hidden&&n-cuoi<90000&&window.MONHOC?.();if(m){cho[m]=(cho[m]||0)+dt;if(cho[m]>=4)luu()}dispatchEvent(new Event('nhatky'))},1000);
for(const v of['pagehide','visibilitychange'])addEventListener(v,luu);
const phut=s=>Math.floor(s/60),dai=s=>s<60?(s?'dưới 1 phút':'0 phút'):s<3600?`${phut(s)} phút`:`${Math.floor(s/3600)} giờ ${phut(s%3600)} phút`,dong=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,'0')}`;
const them=(l,x)=>{if(!l.includes(x))l.push(x)};
return{MON,BAT,HOC,ma,cd,datcd,ngay,tatca:()=>doc(K,{}),giay,tong,ve,luu,phut,dai,dong,
 cau:(m,dung)=>m&&sua(d=>{const q=d.q[m]||(d.q[m]=[0,0]);q[0]++;if(dung)q[1]++}),
 bai:(m,ten)=>m&&sua(d=>{const g=new Date();d.b.push([m,String(ten).slice(0,60),`${g.getHours()}:${String(g.getMinutes()).padStart(2,'0')}`])}),
 sao:n=>sua(d=>{d.s+=n}),tu:l=>sua(d=>l.forEach(x=>them(d.w,x))),chu:c=>sua(d=>them(d.c,c)),qua:t=>sua(d=>d.g.push(t)),choThem:p=>sua(d=>{d.them+=p})}})();
