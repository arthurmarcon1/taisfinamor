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

/* ---------- 1. Fachada do contato desenha ao entrar na tela ---------- */
run('fachada',()=>seen($$('.facade'),el=>el.classList.add('in'),{threshold:.2}));

/* ---------- 2. Barra de progresso ---------- */
run('progresso',()=>{
 const bar=document.createElement('div');bar.className='prog';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 onScrollFns.push(()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?clamp(scrollY/max):0})`});
});

/* ---------- 3. h2 palavra por palavra ---------- */
run('titulos',()=>{
 $$('section h2').forEach(h=>{
  let i=0;const wrap=node=>{const w=document.createElement('span'),inn=document.createElement('span');
   w.className='w';inn.style.setProperty('--i',i++);w.append(inn);inn.append(node);return w};
  [...h.childNodes].forEach(n=>{
   if(n.nodeType===3){ // texto: separa em palavras, mantendo os espaços
    const frag=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;frag.append(/^\s+$/.test(t)?document.createTextNode(t):wrap(document.createTextNode(t)))});
    h.replaceChild(frag,n);
   }else if(n.nodeType===1&&!n.classList.contains('sr')){const ph=document.createComment('');h.replaceChild(ph,n);h.replaceChild(wrap(n),ph)}
  });
  h.style.setProperty('--u',(i*60+700)+'ms'); // sublinhado depois da última palavra
 });
 seen($$('section h2'),h=>h.classList.add('in'));
});

/* ---------- 4. Linhas que se desenham ---------- */
run('linhas',()=>{
 const els=$$('.svc ul,.svc li,.contact dl,.contact dl>div,.studio .vals');
 els.forEach(el=>{const sib=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(sib,6)*90+'ms')});
 seen(els,el=>el.classList.add('lin'),{rootMargin:'0px 0px -6% 0px',threshold:0});
});

/* ---------- 5. Cards: cortina, empilhamento (mobile) e cursor (desktop) ---------- */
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

 // cursor personalizado com suavização (lerp)
 const cur=document.createElement('div');cur.className='cur';cur.setAttribute('aria-hidden','true');cur.innerHTML='<span>Ver</span>';document.body.append(cur);
 let tx=0,ty=0,x=0,y=0,s=0,ts=0,looping=false;
 const loop=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;s+=(ts-s)*.16;
  cur.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;cur.style.opacity=Math.min(1,s*1.4).toFixed(3);
  if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(ts-s)>.01)requestAnimationFrame(loop);else looping=false};
 const kick=()=>{if(!looping){looping=true;requestAnimationFrame(loop)}};
 const setOn=()=>document.documentElement.classList.toggle('curon',fine.matches&&wide.matches);setOn();
 fine.addEventListener('change',setOn);wide.addEventListener('change',setOn);
 const grid=$('#grid');
 grid.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!document.documentElement.classList.contains('curon'))return;
  tx=e.clientX;ty=e.clientY;const on=!!e.target.closest('.card');if(on&&ts===0&&s<.01){x=tx;y=ty}ts=on?1:0;kick()});
 grid.addEventListener('pointerleave',()=>{ts=0;kick()});
 // ao rolar com o mouse parado, confere se ainda está sobre um card
 onScrollFns.push(()=>{if(!document.documentElement.classList.contains('curon')||!(tx||ty))return;const el=document.elementFromPoint(tx,ty);const on=!!(el&&el.closest('.card'));if(on!==(ts===1)){ts=on?1:0;kick()}});
});

/* ---------- 6. Faixa: acelera com a velocidade do scroll e volta ao normal ---------- */
run('faixa',()=>{
 const a=$('.band-in').getAnimations()[0];if(!a)return;
 let lastY=scrollY,lastT=performance.now(),rate=1,target=1,looping=false;
 const loop=()=>{target+=(1-target)*.04;rate+=(target-rate)*.08;a.playbackRate=rate;
  if(Math.abs(rate-1)>.002||Math.abs(target-1)>.002)requestAnimationFrame(loop);else{a.playbackRate=1;looping=false}};
 onScrollFns.push(()=>{const t=performance.now(),v=Math.abs(scrollY-lastY)/Math.max(16,t-lastT);lastY=scrollY;lastT=t;
  target=Math.max(target,1+Math.min(v*3,4));if(!looping){looping=true;requestAnimationFrame(loop)}});
});

/* ---------- 7. Citação: cada palavra vai de 0.15 a 1 conforme o scroll ---------- */
run('citacao',()=>{
 const q=$('.studio blockquote');
 const words=q.textContent.trim().split(/\s+/);
 q.setAttribute('aria-label',q.textContent.trim());
 q.innerHTML=words.map(w=>`<span class="qw" aria-hidden="true">${w}</span>`).join(' ');
 const ws=$$('.qw',q),last=[];
 onScrollFns.push(()=>{const r=q.getBoundingClientRect(),vh=innerHeight;
  const p=clamp((vh*.88-r.top)/(vh*.5));
  ws.forEach((w,i)=>{const o=(.15+.85*clamp(p*ws.length-i)).toFixed(2);if(last[i]!==o){last[i]=o;w.style.opacity=o}})});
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

/* ---------- 9. Botões magnéticos (desktop) e pulso do WhatsApp (mobile) ---------- */
run('magneticos',()=>{
 $$('.hero .cta .btn, nav .btn, .contact .btn.lime').forEach(b=>{
  b.classList.add('mag');let raf=0;
  b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!fine.matches)return;cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{const r=b.getBoundingClientRect();
    const dx=clamp((e.clientX-r.left-r.width/2)/(r.width/2),-1,1)*6,dy=clamp((e.clientY-r.top-r.height/2)/(r.height/2),-1,1)*6;
    b.style.transform=`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`})});
  b.addEventListener('pointerleave',()=>{cancelAnimationFrame(raf);b.style.transform=''});
 });
});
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

ask();
})();
