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
function thuong(n,again,note=''){NK.sao(n);NK.bai(window.MONHOC?.(),BAI||$('ti').textContent);const s=kho.get(KHO,{});s.coins=(s.coins||0)+n;kho.set(KHO,s);vesao();if(n){tone([...WIN,1319]);confetti()}say(n?`${TEN} giỏi quá! Thưởng ${n} sao!`:'Lần này chưa được sao. Mình làm lại thật kỹ nhé!');
  document.body.insertAdjacentHTML('beforeend',`<div id="ov"><i>${sp('star')}</i><h2>${n?`Thưởng ${n} sao!`:'Lần này chưa được sao'}</h2><p>${esc(TEN)} đang có ${s.coins} sao.${note?'<br>'+note:''}</p><div class="row"><button class="big x" id="o1">Học tiếp</button><a class="big v" href="vui-choi.html">Đi chơi, nhận quà</a></div></div>`);
  $('o1').onclick=()=>{$('ov').remove();again()}}
const LOA='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/></svg>',LUI='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
let back=null,tm=[];const later=(f,ms)=>tm.push(setTimeout(f,ms));
function dau(){document.querySelector('main').insertAdjacentHTML('afterbegin',`<div class="bar"><button class="ic" id="bk" aria-label="Quay lại">${LUI}</button><h1 id="ti"></h1><div class="coin" aria-label="Số sao"><i>${sp('star')}</i><span class="cn"></span></div></div>`);$('bk').onclick=()=>{syn?.cancel();tm.forEach(clearTimeout);tm=[];back?back():location.href='index.html'};vesao()}
addEventListener('pageshow',e=>{if(e.persisted)vesao()});
const tieude=(t,b)=>{BAI='';$('ti').textContent=t;back=b;tm.forEach(clearTimeout);tm=[]};
/* make() trả về {ask, say:[lời, ngôn ngữ], o:[đáp án], ok, cols, tip} */
/* chờ giọng đọc nói xong hẳn (hoặc đủ giờ để đọc chữ) rồi mới chạy tiếp */
function docxong(t,fn,l='vi'){const co=t&&say(t,l,l==='en'?.8:.92),b=performance.now(),min=co?1600:Math.max(2600,String(t||'').length*70);const k=()=>{const d=performance.now()-b;d<min||(co&&syn.speaking&&d<25000)?later(k,200):later(fn,co?900:300)};later(k,min)}
/* hết lượt thử: 4 đáp án được sai 3 lần, 3 đáp án được 2 lần, 2 đáp án được 1 lần. Bấm mò hết các ô thì không bao giờ được tính là đúng */
const luotsai=n=>Math.min(3,n-1),saocon=(sao,hong,n)=>hong?Math.max(hong>n/2?0:1,Math.round(sao*(n-hong)/n)):sao;
function quiz(n,make,stars,done,kq){let i=0,wrong=0,hong=0;const V=$('view');
  const one=()=>{let sc=0;const q=make(i),talk=()=>q.say&&say(...q.say);let lock=false;
    V.innerHTML=`<div class="pg"><i style="width:${i/n*100}%"></i></div><div class="ask">${q.ask}</div><p class="say" aria-live="polite">${q.msg||''}</p><div class="ops" style="grid-template-columns:repeat(${q.cols||q.o.length},minmax(0,1fr))">${q.o.map((h,j)=>`<button data-j="${j}">${h}</button>`).join('')}</div>`;
    later(talk,250);V.querySelectorAll('.hear').forEach(b=>b.onclick=talk);
    const tiep=()=>{tm.forEach(clearTimeout);tm=[];syn?.cancel();i++;if(i<n)return one();const st=saocon(stars,hong,n)+(wrong?0:1),g=kq?kq(wrong):'';thuong(st,done,[wrong?hong?`Có ${hong} câu chưa làm được.`:'':'Đúng hết ngay lần đầu, thêm 1 sao!',g].filter(Boolean).join('<br>'))};
    const xong=dung=>{lock=true;tm.forEach(clearTimeout);tm=[];NK.cau(window.MONHOC?.(),dung&&!sc);const o=V.querySelector('.ops'),h=o.offsetHeight,O=o.children[q.ok],r=V.querySelector('.ask .q');if(q.full)V.querySelector('.ask').innerHTML=q.full;else if(r){r.innerHTML=(O.querySelector('i')||O).innerHTML;r.classList.add('ra')}
      const loi=q.vi||q.tip||'',m=dung?pick(['Đúng rồi!','Giỏi quá!','Tuyệt vời!','Chính xác!']):'Câu này chưa được rồi. Mình cùng xem nhé!';dung?tone(WIN,.09):tone([330,262],.2);V.querySelector('.say').textContent=m;
      o.outerHTML=`<div class="giai ${dung?'':'hong'}" style="min-height:${h}px"><div class="dap">${q.o[q.ok]}</div><p>${loi||'Đáp án đúng đây nhé!'}</p><button class="big v">${i<n-1?'Câu tiếp':'Xem kết quả'}</button></div>`;V.querySelector('.giai button').onclick=tiep;
      const noi=`${dung?'Đúng rồi!':'Câu này chưa được rồi.'} ${loi.replace(/<[^>]+>/g,' ').replace(/−/g,' trừ ').replace(/\+/g,' cộng ').replace(/=/g,' bằng ')}`;if(q.after&&q.after[1]==='en')docxong(q.after[0],()=>docxong(q.v||'',tiep),'en');else docxong(noi,tiep)};
    V.querySelector('.ops').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;b.blur();
      if(+b.dataset.j===q.ok)return xong(true);wrong++;sc++;if(sc>=luotsai(q.o.length)){hong++;return xong(false)}
      lock=true;later(()=>{lock=false},700);tone([260,220],.16);V.querySelector('.say').textContent=`${q.no||'Chưa đúng, con nghĩ kỹ rồi chọn lại nhé!'} Còn ${luotsai(q.o.length)-sc} lần thử.`;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');if(q.say&&q.say[1]==='en')later(talk,600)}};
  one()}
const chonsai=(all,ok,n)=>{const s=mix(all.filter(x=>x!==ok)).slice(0,n-1);return mix([ok,...s])};
