const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
// 1. Tema senja/malam
const root=document.documentElement;
try{root.dataset.theme=localStorage.getItem('tema')||'light'}catch(e){}
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('tema',t)}catch(e){}};
// 2. Efek mengetik
const words=['Teknologi Informasi','Web Designer','Pencinta Estetika'];let w=0,c=0,del=false;
(function type(){const el=$('#typing'),word=words[w];el.textContent=word.slice(0,c);
 if(!del&&c++===word.length){del=true;return setTimeout(type,1400)}
 if(del&&--c<0){del=false;c=0;w=(w+1)%words.length}
 setTimeout(type,del?40:90)})();
// 3. Progress bar scroll + tombol ke atas + menu aktif
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight);
 $('#progress').style.width=p*100+'%';$('#top').classList.toggle('show',h.scrollTop>500)});
$('#top').onclick=()=>scrollTo({top:0});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
// 4. Animasi muncul, skill bar, counter
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');
 if(t.classList.contains('skill'))$('i',t).style.width=t.dataset.v+'%';
 if(t.dataset.to){const to=+t.dataset.to;let n=0;const iv=setInterval(()=>{t.textContent=++n;if(n>=to)clearInterval(iv)},90)}
 io.unobserve(t)}),{threshold:.3});
$$('.sec h2,.timeline li,article,.card,.skill,.counters b').forEach(el=>{el.classList.add('rv');io.observe(el)});
// 5. Tab pengalaman & prestasi
$$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('on',x===b));$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t))});
// 6. Filter portfolio
$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x===b));
 $$('.card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f))});
// 7. Validasi form kontak
$('#send').onclick=()=>{const n=$('#nama').value.trim(),e=$('#email').value.trim(),m=$('#pesan').value.trim(),note=$('#note');
 if(!n||!m){note.textContent='Isi nama dan pesan dulu ya.';note.style.color='#d9534f';return}
 if(!/^\S+@\S+\.\S+$/.test(e)){note.textContent='Format email belum benar.';note.style.color='#d9534f';return}
 note.textContent='Terima kasih, '+n+'! Pesan Anda sudah terkirim.';note.style.color='#3a9a6a';
 $('#nama').value=$('#email').value=$('#pesan').value=''};
// 8. Cahaya senja mengikuti kursor
addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
