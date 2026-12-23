/* Phần dùng chung cho các góc học: giọng đọc, âm thanh, sao thưởng, bộ câu hỏi */
const $=i=>document.getElementById(i),$$=q=>[...document.querySelectorAll(q)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)],mix=a=>[...a].map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const kho={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const TEN='Tuệ An';
const syn=window.speechSynthesis,giong=l=>{const v=syn?.getVoices().filter(v=>v.lang.toLowerCase().startsWith(l))||[];return l==='en'?v.find(x=>/en[-_]us/i.test(x.lang))||v[0]:v[0]};
syn?.getVoices();
function say(t,l='vi',rate=.88){const v=giong(l);if(!syn||!v)return false;try{syn.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=rate;u.pitch=1.1;syn.speak(u);return true}catch{return false}}
let ac;function tone(fs,d=.13){try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();fs.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*d;o.type='triangle';o.frequency.value=q;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d*1.8);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d*1.9)})}catch{}}
const WIN=[523,659,784,1047];
function confetti(n=40){for(let i=0;i<n;i++){const e=document.createElement('div');e.className='cf';e.style.cssText=`left:${rnd(0,98)}%;background:${pick(['#a56cf5','#45a7ff','#ffcf3f','#ff86ab','#fff'])};animation-delay:${Math.random()*.8}s`;document.body.append(e);setTimeout(()=>e.remove(),4200)}}
/* sao dùng chung với Tiệm đồ chơi, nên học ở đâu cũng đổi được lượt gắp */
const KHO='tiem-do-choi',sao=()=>kho.get(KHO,{}).coins||0,vesao=()=>$$('.cn').forEach(e=>e.textContent=sao());
let BAI='';/* tên bài đang học, để ghi vào nhật ký */
function thuong(n,again,note=''){NK.sao(n);NK.bai(window.MONHOC?.(),BAI||$('ti').textContent);const s=kho.get(KHO,{});s.coins=(s.coins||0)+n;kho.set(KHO,s);vesao();tone([...WIN,1319]);confetti();say(`${TEN} giỏi quá! Thưởng ${n} sao!`);
  document.body.insertAdjacentHTML('beforeend',`<div id="ov"><i>${sp('star')}</i><h2>Thưởng ${n} sao!</h2><p>${esc(TEN)} đang có ${s.coins} sao.${note?'<br>'+note:''}</p><div class="row"><button class="big x" id="o1">Học tiếp</button><a class="big v" href="index.html#may-gap">Đi gắp đồ chơi</a></div></div>`);
  $('o1').onclick=()=>{$('ov').remove();again()}}
const LOA='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/></svg>',LUI='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
let back=null,tm=[];const later=(f,ms)=>tm.push(setTimeout(f,ms));
function dau(){document.querySelector('main').insertAdjacentHTML('afterbegin',`<div class="bar"><button class="ic" id="bk" aria-label="Quay lại">${LUI}</button><h1 id="ti"></h1><div class="coin" aria-label="Số sao"><i>${sp('star')}</i><span class="cn"></span></div></div>`);$('bk').onclick=()=>{syn?.cancel();tm.forEach(clearTimeout);tm=[];back?back():location.href='index.html'};vesao()}
addEventListener('pageshow',e=>{if(e.persisted)vesao()});
const tieude=(t,b)=>{BAI='';$('ti').textContent=t;back=b;tm.forEach(clearTimeout);tm=[]};
/* make() trả về {ask, say:[lời, ngôn ngữ], o:[đáp án], ok, cols, tip} */
function quiz(n,make,stars,done){let i=0,wrong=0;const V=$('view');
  const one=()=>{let sc=0;const q=make(i),talk=()=>q.say&&say(...q.say);let lock=false;
    V.innerHTML=`<div class="pg"><i style="width:${i/n*100}%"></i></div><div class="ask">${q.ask}</div><p class="say" aria-live="polite">${q.msg||''}</p><div class="ops" style="grid-template-columns:repeat(${q.cols||q.o.length},minmax(0,1fr))">${q.o.map((h,j)=>`<button data-j="${j}">${h}</button>`).join('')}</div>`;
    later(talk,250);V.querySelectorAll('.hear').forEach(b=>b.onclick=talk);
    V.querySelector('.ops').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;const m=V.querySelector('.say');b.blur();
      if(+b.dataset.j===q.ok){lock=true;NK.cau(window.MONHOC?.(),!sc);tone(WIN,.09);m.textContent=q.tip||pick(['Đúng rồi!','Giỏi quá!','Tuyệt vời!','Chính xác!']);if(q.full)V.querySelector('.ask').innerHTML=q.full;if(q.after)say(...q.after);later(()=>{i++;i<n?one():thuong(stars+(wrong?0:1),done,wrong?'':'Đúng hết ngay lần đầu, thêm 1 sao!')},q.wait||1300)}
      else{wrong++;sc=1;tone([260,220],.16);m.textContent=q.no||'Chưa đúng, con thử lại nhé!';b.classList.remove('no');void b.offsetWidth;b.classList.add('no');if(q.say&&q.say[1]==='en')later(talk,500)}}};
  one()}
const chonsai=(all,ok,n)=>{const s=mix(all.filter(x=>x!==ok)).slice(0,n-1);return mix([ok,...s])};
