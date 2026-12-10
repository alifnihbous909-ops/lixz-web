const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ============ ISI DATA KAMU DI SINI ============ */
const CFG={
 video:'https://files.catbox.moe/1jdddn.mp4',                       /* link publik video (.mp4 langsung, atau link YouTube) */
 wa:'6281312933644',
 name:'Alif',
 intro:'Saya developer yang fokus membuat website modern, responsif, dan efisien.',
 stats:[[1,'Project Selesai',''],[1,'Tahun Pengalaman','+']],
 lokasi:'Bandung, Jawa Barat',
 services:[['assets/service-web.png','Web Development','Website cepat, responsif, dan rapi.',['HTML','CSS','JS']],['assets/service-ui.png','UI/UX Design','Tampilan modern yang nyaman dipakai.',['Figma','Glass UI']],['assets/service-landing.png','Landing Page','Halaman promosi yang menarik pengunjung.',['Promo','Brand']]],
 projects:[['🧩','Project 1','Deskripsi singkat project.']],
 skills:[['html','HTML'],['css','CSS'],['js','JavaScript'],['java','Java']]
};
/* ================================================ */
const WA='https://wa.me/'+CFG.wa,LOGO="assets/logo.jpg";
$$('[data-logo]').forEach(i=>i.src=LOGO);$('#fav').href=LOGO;
$('#hh').innerHTML='Halo semua, saya <span class="gt">'+CFG.name+'</span>';
$('#hp').textContent=CFG.intro;$('#abL').textContent=CFG.lokasi;$('#abW').textContent='+'+CFG.wa;
const IC={html:'<img src="assets/html.png" alt="HTML">',css:'<img src="assets/css.png" alt="CSS">',js:'<img src="assets/js.png" alt="JavaScript">',java:'<img src="assets/java.png" alt="Java">'};
$('#hire').href=WA;$('#cw').href=WA;
$('#st').innerHTML=CFG.stats.map((x,i)=>`<div class="glass stat rv" style="--d:${.1*i+.2}s"><b data-n="${x[0]}" data-s="${x[2]||''}">0${x[2]||''}</b><span>${x[1]}</span></div>`).join('');
$('#sv').innerHTML=CFG.services.map((x,i)=>`<div class="glass sv rv" style="--d:${.12*i}s"><div class="ic"><img src="${x[0]}" alt="${x[1]}"></div><b>${x[1]}</b><p style="font-size:13px;margin-top:4px">${x[2]}</p><div class="tags">${x[3].map(t=>'<em>'+t+'</em>').join('')}</div></div>`).join('');
$('#pj').innerHTML=CFG.projects.map((x,i)=>`<div class="glass pj rv" style="--d:${.12*i}s"><div class="th">${x[0]}</div><b>${x[1]}</b><span>${x[2]}</span></div>`).join('');
$('#sk').innerHTML=CFG.skills.map((x,i)=>`<div class="glass rv" style="--d:${.07*i}s"><span class="si">${IC[x[0]]}</span>${x[1]}</div>`).join('');

/* video paling atas: autoplay, loop, tanpa kontrol, tidak bisa diklik */
(function(){const v=$('#vid'),u=CFG.video.trim();
 if(!u){v.innerHTML='<div class="ph"><b>🎬 Video belum diisi</b>Tempel link publik video di <code>CFG.video</code></div>';return}
 const y=u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
 if(y){v.innerHTML=`<iframe src="https://www.youtube.com/embed/${y[1]}?autoplay=1&mute=1&loop=1&playlist=${y[1]}&controls=0&modestbranding=1&playsinline=1&rel=0" allow="autoplay;encrypted-media" tabindex="-1"></iframe>`;return}
 v.innerHTML=`<video src="${u.replace(/"/g,'&quot;')}" autoplay loop muted playsinline preload="auto" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1"></video>`;
 const d=v.querySelector('video');d.muted=true;d.defaultMuted=true;d.volume=0;
 const go=()=>{const p=d.play();if(p&&p.catch)p.catch(()=>{})};
 go();d.addEventListener('canplay',go);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});
 /* cadangan: kalau browser menahan autoplay, mulai di sentuhan pertama di mana saja */
 ['pointerdown','touchstart','scroll'].forEach(t=>addEventListener(t,function f(){if(d.paused)go();removeEventListener(t,f)},{passive:true,once:true}));
})();

/* video tentang saya: autoplay, loop, mute, tidak bisa diklik; berhenti saat di luar layar */
(function(){const d=$('#abVid');if(!d)return;d.muted=true;d.defaultMuted=true;d.volume=0;
 const go=()=>{const p=d.play();if(p&&p.catch)p.catch(()=>{})};
 go();d.addEventListener('canplay',go);
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?go():d.pause()),{threshold:.1}).observe(d);
 ['pointerdown','touchstart'].forEach(t=>addEventListener(t,function f(){if(d.paused&&d.getBoundingClientRect().bottom>0)go();removeEventListener(t,f)},{passive:true,once:true}));
})();

/* musik latar: selalu mulai dalam keadaan berhenti, harus diklik dulu untuk memutar */
(function(){const a=$('#bgm'),mp=$('#mp'),pb=$('#mpPlay'),lb=$('#mpLoop');if(!a||!mp)return;
 a.loop=true;
 const ui=()=>{mp.classList.toggle('playing',!a.paused);pb.setAttribute('aria-label',a.paused?'Putar musik':'Hentikan musik')};
 const stop=()=>{a.pause();try{a.currentTime=0}catch(e){}ui()};
 pb.addEventListener('click',()=>{if(a.paused){const p=a.play();if(p&&p.catch)p.catch(ui)}else stop()});
 lb.addEventListener('click',()=>{a.loop=!a.loop;lb.classList.toggle('on',a.loop)});
 ['play','pause','ended'].forEach(t=>a.addEventListener(t,ui));
 /* keluar dari web (pindah aplikasi/tab/tutup) -> berhenti, masuk lagi harus klik lagi */
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 addEventListener('pagehide',stop);
 addEventListener('pageshow',e=>{if(e.persisted)stop()});
 ui();
})();

/* animasi saat scroll: muncul, hitung angka, progress bar, orb parallax */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('vis');io.unobserve(e.target);
 const n=e.target.querySelector('[data-n]');if(n){const to=+n.dataset.n,t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1200,1);n.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(n.dataset.s||'');if(p<1)requestAnimationFrame(f)})(t0)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
const P=['home','about','service','skill','kontak'],nav=$('#tab'),ind=$('#ind'),app=$('#app'),secs=P.map(id=>$('#'+id));
let T=[],drag=false,cur=-1,raf=0,lock=0,pp=0;
const geo=()=>{const w=nav.clientWidth-12;return{w,seg:w/P.length}};
function calc(){const max=app.scrollHeight-app.clientHeight;T=secs.map(x=>Math.min(Math.max(x.offsetTop-18,0),max));for(let i=1;i<T.length;i++)if(T[i]<=T[i-1])T[i]=T[i-1]+1}
function pos(y){if(y<=T[0])return 0;for(let i=0;i<T.length-1;i++)if(y<T[i+1])return i+(y-T[i])/(T[i+1]-T[i]);return T.length-1}
function paint(p){const{seg}=geo();pp=p;ind.style.width=seg+'px';ind.style.transform=`translateX(${p*seg}px)`;
 const i=Math.round(p);if(i!==cur){cur=i;$$('nav button').forEach((b,j)=>b.classList.toggle('on',j===i))}}
const sync=()=>paint(pos(app.scrollTop));
/* scroll halaman -> kaca di tab bar ikut geser ke kanan/kiri */
app.addEventListener('scroll',()=>{if(drag||raf||performance.now()<lock)return;raf=requestAnimationFrame(()=>{raf=0;sync()})},{passive:true});
/* geser kaca di tab bar -> halaman ikut scroll */
function move(e){const r=nav.getBoundingClientRect(),{w,seg}=geo();
 const x=Math.min(Math.max(e.clientX-r.left-6-seg/2,0),w-seg),p=x/seg;paint(p);
 const i=Math.floor(p),f=p-i,a=T[i],b=T[Math.min(i+1,T.length-1)];app.scrollTop=a+(b-a)*f}
nav.addEventListener('pointerdown',e=>{drag=true;nav.classList.add('drag');nav.setPointerCapture(e.pointerId);move(e)});
nav.addEventListener('pointermove',e=>{if(drag)move(e)});
const end=()=>{if(!drag)return;drag=false;nav.classList.remove('drag');go(Math.round(pp))};
nav.addEventListener('pointerup',end);nav.addEventListener('pointercancel',end);
function go(i){lock=performance.now()+1000;paint(i);app.scrollTo({top:T[i],behavior:'smooth'});setTimeout(sync,1050)}
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)go(P.indexOf(b.dataset.p))});
const refresh=()=>{calc();sync()};
addEventListener('resize',refresh);addEventListener('load',()=>{refresh();setTimeout(refresh,800)});

/* cahaya bulat saat klik/sentuh */
document.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.fx');if(!el)return;
  const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('i');
  s.className='rp';
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  el.appendChild(s);setTimeout(()=>s.remove(),800);
});

calc();paint(0);
if(location.hash){const i=P.indexOf(location.hash.slice(1));if(i>0)requestAnimationFrame(()=>{calc();app.scrollTop=T[i];sync()})}
