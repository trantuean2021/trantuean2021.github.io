/* Xếp thẻ vừa màn hình, nhiều quá thì lật trang chứ không cuộn; và chạy như ứng dụng, mở được cả khi mất mạng */
const MT=(d)=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`,CO={menu:[150,150,310,330,78,15],nho:[150,172,280,310,46,15],shelf:[104,126,168,186,52,14]};
function xep(el){const n=el.children.length;if(!n||!el.isConnected)return;let nav=el.nextElementSibling;if(!nav?.classList.contains('trang')){nav=document.createElement('div');nav.className='trang';el.after(nav);nav.onclick=e=>{const b=e.target.closest('button');if(!b)return;el._p+=+b.dataset.d;xep(el)}}
  const [mw,mh,xw,xh,chu,f0]=CO[el.id==='shelf'?'shelf':el.classList.contains('nho')?'nho':'menu'],g=innerWidth>740?16:11;nav.hidden=true;const W=el.clientWidth;let H=el.clientHeight,b=null;if(W<50||H<50)return;
  for(let c=1;c<=n;c++){const r=Math.ceil(n/c),w=Math.min(xw,(W-g*(c-1))/c),h=Math.min(xh,(H-g*(r-1))/r);if(w>=mw&&h>=mh){const s=Math.min(w,h*.95)-(c*r-n)*.5;if(!b||s>b.s)b={s,c,r,w,h}}}
  let per=n;if(!b){nav.hidden=false;H=el.clientHeight;const k=innerWidth>740&&el.id!=='shelf'?1.16:1,c=Math.max(1,Math.floor((W+g)/(mw*k+g))),r=Math.max(1,Math.floor((H+g)/(mh*k+g)));b={c,r,w:Math.min(xw,(W-g*(c-1))/c),h:Math.min(xh,(H-g*(r-1))/r)};per=c*r}
  const pg=Math.ceil(n/per);el._p=Math.max(0,Math.min(pg-1,el._p||0));[...el.children].forEach((x,i)=>x.hidden=Math.floor(i/per)!==el._p);
  const f=Math.max(f0,Math.min(23,b.w*.085)),i=Math.max(40,Math.min(b.w-26,b.h-chu*(f/f0)*.92-20));
  el.classList.add('xep');Object.assign(el.style,{gridTemplateColumns:`repeat(${b.c},${Math.floor(b.w)}px)`,gridAutoRows:Math.floor(b.h)+'px',gap:g+'px'});el.style.setProperty('--i',Math.floor(i)+'px');el.style.setProperty('--f',f.toFixed(1)+'px');
  if(pg>1)nav.innerHTML=`<button data-d="-1" aria-label="Trang trước" ${el._p?'':'disabled'}>${MT('M15 5l-7 7 7 7')}</button><span>${el._p+1}/${pg}</span><button data-d="1" aria-label="Trang sau" ${el._p<pg-1?'':'disabled'}>${MT('M9 5l7 7-7 7')}</button>`}
const xepHet=()=>document.querySelectorAll('.menu,#shelf').forEach(xep);
new MutationObserver(m=>{for(const x of m)for(const e of x.addedNodes)if(e.nodeType===1){const k=e.matches('.menu')?e:e.querySelector?.('.menu');if(k)xep(k)}}).observe(document.body,{childList:true,subtree:true});
let _t;for(const v of['resize','orientationchange'])addEventListener(v,()=>{clearTimeout(_t);_t=setTimeout(xepHet,120)});document.fonts?.ready.then(xepHet);
for(const v of['gesturestart','dblclick'])document.addEventListener(v,e=>e.preventDefault());
const laApp=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true;
if('serviceWorker'in navigator&&location.protocol==='https:'||location.hostname==='127.0.0.1')navigator.serviceWorker?.register('sw.js').catch(()=>{});
/* Hô to "Chính xác!" mỗi khi con làm đúng: chữ lớn giữa màn hình, tiếng vỗ tay, giọng đọc hô riêng một câu */
const HOTO='Chính xác!';let _ho,_am;
function votay(){try{if(document.getElementById('dock')&&JSON.parse(localStorage.getItem('tiem-do-choi')||'{}').sound===false)return;let am;try{am=ac??=new(window.AudioContext||window.webkitAudioContext)()}catch{am=_am??=new(window.AudioContext||window.webkitAudioContext)()}am.resume();const R=am.sampleRate,n=Math.floor(R*1.3),b=am.createBuffer(1,n,R),d=b.getChannelData(0);for(let k=0;k<70;k++){const s=Math.floor(Math.random()*(n-R*.03)),v=(.35+Math.random()*.65)*Math.min(1,(n-s)/(R*.5));for(let i=0;i<R*.03;i++)d[s+i]+=(Math.random()*2-1)*v*Math.exp(-i/(R*.006))}const s=am.createBufferSource(),f=am.createBiquadFilter(),g=am.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=.7;g.gain.value=.22;s.connect(f).connect(g).connect(am.destination);s.start()}catch{}}
function hoto(phu='',chu=HOTO){clearTimeout(_ho);document.getElementById('ho')?.remove();const e=document.createElement('div');e.id='ho';e.setAttribute('aria-hidden','true');e.innerHTML='<i class="tiaho"></i><div><b></b><p></p></div>';e.querySelector('b').textContent=chu;e.querySelector('p').textContent=phu||['Tuệ An giỏi quá!','Tuệ An siêu quá!','Tuyệt vời!','Hoan hô Tuệ An!'][Math.floor(Math.random()*4)];document.body.append(e);votay();confetti(16);_ho=setTimeout(()=>e.remove(),1700)}
/* câu nào mở đầu bằng "Chính xác!" thì hô riêng, cao giọng và to hết cỡ, rồi mới đọc phần sau */
function phat(t,v,rate,pitch){const d=(x,r,p)=>{const u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.rate=r;u.pitch=p;u.volume=1;speechSynthesis.speak(u)};if(t.startsWith(HOTO)){d(HOTO,1,1.45);t=t.slice(HOTO.length).trim()}if(t)d(t,rate,pitch)}
/* Sổ "đã gặp": nhớ 3000 câu gần nhất, để câu hỏi và bài đọc không lặp lại */
const DACU=(()=>{const K='tuean-dagap',ma=s=>{let h=5381;s=String(s);for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};let L;try{L=JSON.parse(localStorage.getItem(K))||[]}catch{L=[]}
return{vt:s=>L.lastIndexOf(ma(s)),co:(s,n=3000)=>{const i=L.lastIndexOf(ma(s));return i>=0&&i>=L.length-n},them:(...a)=>{L.push(...a.map(ma));if(L.length>3000)L=L.slice(-3000);try{localStorage.setItem(K,JSON.stringify(L))}catch{}},
/* thử sinh nhiều câu, lấy câu chưa gặp; nếu gặp hết rồi thì lấy câu lâu nhất chưa gặp lại */
moi(sinh,khoa,n=15){let q,b=1/0;for(let i=0;i<n&&b>=0;i++){const x=sinh(),v=this.vt(khoa(x));if(v<b){b=v;q=x}}this.them(khoa(q));return q}}})();
