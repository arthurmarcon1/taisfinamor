/* =========================================================
   Animações extras. Cada efeito fica num bloco independente:
   se um falhar, os outros continuam e nada fica escondido.
   ========================================================= */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(RM)return; // movimento reduzido: tudo aparece direto, sem animação
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const fine=matchMedia('(hover: hover) and (pointer: fine)');
const run=(nome,fn)=>{try{fn()}catch(e){console.warn('motion: '+nome,e)}};
document.documentElement.classList.add('mo');

// Um único laço de scroll com requestAnimationFrame para todos os efeitos
const onScrollFns=[];let queued=false;
const frame=()=>{queued=false;for(const f of onScrollFns)f()};
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(frame)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask,{passive:true});

// Observador "entrou na tela" reutilizável
const seen=(els,cb,opts={rootMargin:'0px 0px -10% 0px',threshold:.15})=>{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cb(e.target);io.unobserve(e.target)}}),opts);
 els.forEach(el=>io.observe(el))};

/* ---------- 1. Flores: desenham ao entrar na tela ---------- */
run('flores',()=>seen($$('.flora'),el=>el.classList.add('in'),{threshold:.2}));

/* ---------- 2. Barra de progresso ---------- */
run('progresso',()=>{
 const bar=document.createElement('div');bar.className='prog';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 onScrollFns.push(()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?clamp(scrollY/max):0})`});
});

/* ---------- 4. Linhas que se desenham ---------- */
run('linhas',()=>{
 const els=$$('.svc ul,.svc li,.contact dl,.contact dl>div,.studio .vals');
 els.forEach(el=>{const sib=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(sib,6)*90+'ms')});
 seen(els,el=>el.classList.add('lin'),{rootMargin:'0px 0px -6% 0px',threshold:0});
});

/* ---------- 5. Cards: cortina e empilhamento (mobile) ---------- */
run('cards',()=>{
 const cards=$$('.card'),wide=matchMedia('(min-width: 761px)');
 cards.forEach((c,i)=>{c.style.setProperty('--d',(wide.matches?(i%2)*140:0)+'ms');c.style.setProperty('--k',i)});
 seen(cards,c=>{c.classList.add('cin');setTimeout(()=>c.style.setProperty('--d','0ms'),1800)},{rootMargin:'0px 0px -8% 0px',threshold:.1});

 // empilhar no mobile: quanto mais o próximo card cobre este, mais ele encolhe
 const mobile=matchMedia('(max-width: 760px)');
 onScrollFns.push(()=>{
  const vis=cards.filter(c=>!c.hidden);
  if(!mobile.matches){vis.forEach(c=>c.style.transform='');return}
  const r=vis.map(c=>c.getBoundingClientRect());
  vis.forEach((c,i)=>{
   if(i===vis.length-1){c.style.transform='';return}
   const k=clamp(1-(r[i+1].top-r[i].top)/r[i].height);
   c.style.transform=k>0?`scale(${(1-.06*k).toFixed(4)})`:'';
  });
 });

});

/* ---------- Pausas: a foto anda a 85% da velocidade do scroll ---------- */
run('pausas',()=>{
 const ps=$$('.pause').map(s=>({s,img:$('.pause-img',s)}));
 ps.forEach(o=>o.img.style.willChange='transform');
 onScrollFns.push(()=>{const vh=innerHeight;
  ps.forEach(({s,img})=>{const r=s.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
   img.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)*-.15).toFixed(1)}px,0)`})});
});

/* ---------- 8. Como funciona ---------- */
run('etapas',()=>{
 const box=$('#steps'),steps=$$('#steps>div'),col=matchMedia('(max-width: 520px)'),last=[];
 onScrollFns.push(()=>{const vh=innerHeight;let f;
  if(col.matches){f=steps.map(s=>{const r=s.getBoundingClientRect();return clamp((vh*.65-r.top)/r.height)})}
  else{const p=clamp((vh*.85-box.getBoundingClientRect().top)/(vh*.5));f=steps.map((s,i)=>clamp(p*steps.length-i))}
  steps.forEach((s,i)=>{const v=f[i].toFixed(3);if(last[i]===v)return;last[i]=v;s.style.setProperty('--f',v);s.classList.toggle('lit',f[i]>.02)});
 });
});

/* ---------- 9. Pulso do WhatsApp (mobile) ---------- */
run('fab',()=>{
 const fab=$('#fab');let done=false;
 const pulse=()=>{if(done||!fab.classList.contains('show'))return;done=true;fab.classList.add('pulse');fab.addEventListener('animationend',()=>fab.classList.remove('pulse'),{once:true})};
 setTimeout(()=>{pulse();if(!done){const mo=new MutationObserver(()=>{pulse();if(done)mo.disconnect()});mo.observe(fab,{attributes:true,attributeFilter:['class']})}},8000);
});

/* ---------- 11. Fade das imagens ao carregar (só as que ainda não chegaram: sem "piscar") ---------- */
run('imagens',()=>{
 const prep=img=>{if(img.classList.contains('lb-ghost')||(img.complete&&img.naturalWidth))return;img.classList.add('ld-wait');
  const done=()=>img.classList.add('ld');img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true})};
 $$('img').forEach(prep);
 // galeria e miniaturas são criadas depois
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)$$('img',n).forEach(prep)}))).observe($('#lb'),{childList:true,subtree:true});
});

/* ---------- 12. Rolagem suave (Lenis), só no computador ----------
   Carregada do CDN com versão fixa, apenas em tela larga com mouse.
   No celular e com movimento reduzido fica a rolagem nativa. */
run('lenis',()=>{
 if(!fine.matches||innerWidth<861)return;
 const s=document.createElement('script');
 s.src='https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js';s.async=true;
 s.onload=()=>run('lenis-init',()=>{
  if(typeof Lenis!=='function')return;
  const lenis=new Lenis({autoRaf:true,lerp:.1});
  window.TF_LENIS=lenis;
  // links internos (#projetos etc.): rola com o Lenis descontando o header de 76px
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
   const id=a.getAttribute('href');const el=id.length>1&&document.getElementById(id.slice(1));if(!el)return;
   e.preventDefault();lenis.scrollTo(id==='#inicio'?0:Math.max(0,el.getBoundingClientRect().top+scrollY-76));
   history.pushState(null,'',id)});
  // galeria aberta: a página para; a galeria rola sozinha
  const lb=$('#lb');
  if(lb){lb.setAttribute('data-lenis-prevent','');
   new MutationObserver(()=>lb.open?lenis.stop():lenis.start()).observe(lb,{attributes:true,attributeFilter:['open']})}
 });
 document.head.append(s);
});

ask();
})();
