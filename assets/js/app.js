(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,WA='201289529751',MAIL='yousry.essam.ayoub@gmail.com',KH='https://khamsat.com/user/yousryessam',W3K='';
let lang=localStorage.getItem('lang')==='ar'?'ar':'en';
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const img=(f)=>'assets/img/'+f.toLowerCase();
function render(){
 const L=I18N[lang],E=I18N.en;
 root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
 $('#langBtn').textContent=lang==='ar'?'EN':'عربي';
 document.title=lang==='ar'?'يسري أيوب | مهندس برمجيات Full-Stack .NET':'Yousry Essam Ayoub | Full-Stack .NET Software Engineer';
 $$('[data-i18n]').forEach(n=>{n.textContent=get(L,n.dataset.i18n)||''});
 $('#skills').innerHTML=L.skills.map(([h,t])=>`<div class="sk"><h4>${h}</h4><div class="tags">${t.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
 $('#timeline').innerHTML=L.jobs.map(j=>`<article class="job reveal"><div class="logo-tile"><img src="${img(j.logo)}" alt="${j.co}" loading="lazy"></div><div class="card"><h3>${j.title} <span class="co">· ${j.co}</span></h3><div class="meta">${j.date} · ${j.loc}</div><ul>${j.d.map(x=>`<li>${x}</li>`).join('')}</ul></div></article>`).join('');
 $('#projGrid').innerHTML=E.projects.map((p,i)=>{const q=L.projects[i];return `<article class="card proj reveal"><div class="cover${p.fill?" fill":""}${p.dk?" dk":""}"><img src="${img(p.img)}" alt="${q.t}" loading="lazy"></div><div class="pbody"><span class="pill">${q.badge}</span><h3>${q.t}</h3><p>${q.d}</p><div class="tags" dir="ltr">${p.tags.split(' · ').map(x=>`<span>${x}</span>`).join('')}</div><div class="plinks"><a href="https://github.com/YousryEssam/${p.gh}" target="_blank" rel="noopener">${L.proj.code}</a>${p.demo?`<a href="${p.demo}" target="_blank" rel="noopener">${L.proj.demo}</a>`:''}</div></div></article>`}).join('');
 $('#flCards').innerHTML=`<a class="fcard" href="${KH}" target="_blank" rel="noopener"><div class="ic">خ</div><div><h3>Khamsat · خمسات</h3><span>${L.fl.khs}</span></div><span class="go">→</span></a><a class="fcard" href="https://wa.me/${WA}" target="_blank" rel="noopener"><div class="ic" style="background:var(--wa)">☎</div><div><h3>WhatsApp</h3><span dir="ltr">+20 1289 529 751</span></div><span class="go">→</span></a>`;
 $('#awardGrid').innerHTML=E.awards.map((a,i)=>{const q=L.awards[i];return `<article class="card award reveal"><div class="ph">${a.img?`<img src="${img(a.img)}" alt="${q.t}" loading="lazy">`:a.e}</div><div class="ab"><h3>${q.t}</h3><div class="rk" dir="ltr">${q.r}</div><p>${q.d}</p><span class="yr">${q.y}</span><a href="${a.cert}" target="_blank" rel="noopener">${L.aw.cert} →</a></div></article>`}).join('');
 $('#eduList').innerHTML=L.edus.map(e=>`<div class="edu"><div class="logo-tile"><img src="${img(E.edus[L.edus.indexOf(e)].logo)}" alt=""></div><div><b>${e.b}</b><span>${e.s}</span><span>${e.y}</span></div></div>`).join('');
 $('#volList').innerHTML=L.vols.map(v=>`<div class="vol"><div><b>${v.b}</b><span>${v.s}</span><span>${v.y}</span></div></div>`).join('');
 observe();
}
function observe(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.style.transitionDelay=''},950);if(e.target.querySelector('[data-count]'))count(e.target)}}),{threshold:.12});
 const g=new Map();
 $$('.reveal:not(.in)').forEach(n=>{const p=n.parentElement,i=g.get(p)||0;g.set(p,i+1);n.style.transitionDelay=(i*80)+'ms';io.observe(n)});
}
let counted=false;
function count(r){ if(counted)return;counted=true;$$('[data-count]',r).forEach(n=>{const to=+n.dataset.count,d=+n.dataset.dec||0,s=n.dataset.suffix||'',t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1400),v=to*(1-Math.pow(1-p,3));n.textContent=v.toFixed(d)+(p===1?s:'');if(p<1)requestAnimationFrame(f)})(t0)})}
$('#langBtn').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('lang',lang);render();$$('.stats [data-count]').forEach(n=>n.textContent=n.dataset.count+(n.dataset.suffix||''))};
$('#themeBtn').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;localStorage.setItem('theme',t)};
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const secs=$$('main section[id]');
addEventListener('scroll',()=>{let c='';secs.forEach(s=>{if(s.getBoundingClientRect().top<140)c=s.id});$$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+c))},{passive:true});
const form=$('#form'),st=$('#status');
function vals(){const f=new FormData(form);return{name:(f.get('name')||'').trim(),email:(f.get('email')||'').trim(),subject:(f.get('subject')||'').trim(),message:(f.get('message')||'').trim(),honey:f.get('_honey')}}
function valid(v){let ok=true;['name','email','subject','message'].forEach(k=>{const bad=!v[k]||(k==='email'&&!/^\S+@\S+\.\S+$/.test(v[k]));form.elements[k].classList.toggle('err',bad);if(bad)ok=false});if(!ok){st.className='status bad';st.textContent=I18N[lang].ct.req}return ok}
form.addEventListener('submit',async e=>{e.preventDefault();const v=vals();if(v.honey||!valid(v))return;const L=I18N[lang].ct,b=$('#sendMail');b.disabled=true;st.className='status';st.textContent=L.sending;
 try{const c=new AbortController(),to=setTimeout(()=>c.abort(),15000);const data={name:v.name,email:v.email,subject:v.subject,message:v.message};let r;if(W3K){r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3K,from_name:'Portfolio',subject:'Portfolio: '+v.subject,...data})})}else{r=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,_subject:'Portfolio: '+v.subject,_replyto:v.email,_template:'table',_captcha:'false'})})}clearTimeout(to);const j=await r.json().catch(()=>({}));
 if(r.ok&&(j.success===true||j.success==='true')){st.className='status ok';st.textContent=L.ok;form.reset()}else throw new Error(j.message||'fail')}
 catch(err){st.className='status bad';st.textContent=L.fail}finally{b.disabled=false}});
$('#sendWa').onclick=()=>{const v=vals();if(!valid(v))return;const t=`Hi Yousry, I'm ${v.name} (${v.email}).\n${v.subject}\n\n${v.message}`;st.className='status ok';st.textContent=I18N[lang].ct.wa_opened;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank','noopener')};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const prog=$('#progress'),navEl=$('#nav'),toTop=$('#toTop');
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.transform=`scaleX(${p})`;navEl.classList.toggle('sc',h.scrollTop>24);toTop.classList.toggle('show',h.scrollTop>640)},{passive:true});
toTop.onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});
if(!RM&&matchMedia('(pointer:fine)').matches){
 const glow=$('#glow');let gx=innerWidth/2,gy=200,tx=gx,ty=gy;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
 (function gl(){gx+=(tx-gx)*.08;gy+=(ty-gy)*.08;glow.style.transform=`translate(${gx-160}px,${gy-160}px)`;requestAnimationFrame(gl)})();
 const tilt=$('#tilt');
 if(tilt){tilt.addEventListener('pointermove',e=>{const r=tilt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`});
 tilt.addEventListener('pointerleave',()=>{tilt.style.transform=''})}
}
render();
const h=$('.hero .reveal');observe();setTimeout(()=>{$$('.hero .reveal').forEach(n=>n.classList.add('in'));count(document.querySelector('.stats'))},150);
})();

/* Live Codeforces rating (fails silent) */
(async function(){
  const el=document.getElementById('cfLive');if(!el)return;
  try{
    const r=await fetch('https://codeforces.com/api/user.info?handles=Yousry_Essam');
    const d=await r.json();
    if(d.status==='OK'&&d.result&&d.result[0]){
      const u=d.result[0];
      if(u.rating){
        const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
        el.innerHTML='<b>Codeforces</b> &middot; rating <b>'+u.rating+'</b> ('+cap(u.rank)+') &middot; max <b>'+u.maxRating+'</b>';
        el.hidden=false;
      }
    }
  }catch(e){}
})();
