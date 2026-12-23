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
