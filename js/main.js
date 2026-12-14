{
const P=[
 {id:'varanda',name:'Casa da Varanda',place:'Santa Maria, RS',kind:'Residencial',year:'2026',size:'big',
  info:'Cerca de 370 m², com área social que se abre para o jardim e transforma a varanda numa extensão da casa. Madeira, pedra, vidro e vegetação. Em parceria com o Estúdio Vértice.',
  imgs:[['hero','Acesso iluminado ao entardecer'],['fachada2','Fachada ao entardecer'],['fachada1','Fachada com volumes em madeira e pedra'],['varanda_estar','Estar integrado ao jardim'],['varanda_escada','Escada e cozinha']]},
 {id:'baunilha',name:'Apê Baunilha',place:'Santiago, RS',kind:'Interiores',year:'Anuário ARQ 2027',size:'mid',
  info:'Criado para um novo momento de vida dos moradores: paleta clara e neutra, madeira, pedra e plantas, e cozinha parcialmente integrada às áreas sociais.',
  imgs:[['baunilha_estar','Sala de estar'],['baunilha_cozinha','Cozinha integrada'],['baunilha_detalhe','Detalhe em pedra']]},
 {id:'livi',name:'Livi Home',place:'Santiago, RS',kind:'Comercial',year:'2026',size:'mid wide',
  info:'Loja pensada para traduzir delicadeza, conforto e sofisticação: fachada com vitrine generosa, iluminação suave e madeira como base para os produtos.',
  imgs:[['livi_fachada','Fachada e vitrine'],['livi_interior','Área de exposição']]},
 {id:'ernesto',name:'Ernesto Pizzeria',place:'Santiago, RS',kind:'Comercial',year:'2026',size:'big',
  info:'Projeto de arquitetura comercial com marcenaria, pedra e iluminação quente criando uma atmosfera acolhedora para receber.',
  imgs:[['ernesto_interior','Salão'],['ernesto_fachada','Fachada à noite']]}
];
const S=[
 ['Projeto arquitetônico','Casas e edificações residenciais, do estudo de implantação ao projeto executivo.','Residencial'],
 ['Arquitetura comercial','Lojas, restaurantes e consultórios que comunicam a essência da marca e acolhem o cliente.','Comercial'],
 ['Design de interiores','Ambientes completos: layout, marcenaria, iluminação, revestimentos e mobiliário.','Interiores'],
 ['Acompanhamento de obra','Visitas técnicas e alinhamento com fornecedores para que o projeto saia do papel como foi pensado.','Obra']
];
const T=[
 ['Conversa inicial','Entendemos sua rotina, seus desejos e o momento de vida para o espaço.'],
 ['Estudo preliminar','Primeiras soluções de layout, volumetria e atmosfera para validar a direção.'],
 ['Projeto completo','Detalhamento técnico, imagens, especificações de materiais e marcenaria.'],
 ['Acompanhamento','Suporte durante a obra e na escolha final de cada detalhe.']
];
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches; // movimento reduzido: desliga as animações

// Os links de WhatsApp já vêm prontos no HTML (wa.me/5555999069167?text=...), funcionam mesmo sem JS.

const menu=$('#menu'),nav=$('#nav');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);if(typeof onScroll==='function')onScroll()});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}});

const head=$('#top'),fab=$('#fab'),hero=$('#inicio'),contact=$('#contato');
let lastY=scrollY;
const onScroll=()=>{const y=scrollY;head.classList.toggle('on',y>8);
 // header: esconde ao descer, reaparece ao subir
 if(!RM&&!nav.classList.contains('open')){if(y>lastY+4&&y>160)head.classList.add('hide');else if(y<lastY-4||y<160)head.classList.remove('hide')}
 lastY=y;
 // header transparente enquanto a hero está atrás dele
 head.classList.toggle('over',hero.getBoundingClientRect().bottom>72&&!nav.classList.contains('open'));
 const h=hero.getBoundingClientRect().bottom<0,c=contact.getBoundingClientRect().top<innerHeight*.8;fab.classList.toggle('show',h&&!c)};
addEventListener('scroll',onScroll,{passive:true});onScroll();

const TM='<svg class="tm" viewBox="0 0 46 45" aria-hidden="true"><rect width="17" height="14.5"/><path d="M31 0H46V14.5H30V25L12.3 45L0 35Z"/></svg>';
// Nome no estilo da marca: primeira palavra em negrito ("Casa Las Piedras")
const nm=n=>{const [a,...r]=n.split(' ');return `<b>${a}</b> ${r.join(' ')}`};

$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('.card').forEach(c=>c.hidden=!(b.dataset.f==='Todos'||c.dataset.k===b.dataset.f))});

const lb=$('#lb'),track=$('#track'),thumbs=$('#lb-th');let cur=null,idx=0,shown=-1,origin=null,busy=false;
const EASE='cubic-bezier(.2,.7,.2,1)';
const picHTML=(f,alt,extra='')=>`<picture><source srcset="img/${f}.webp" type="image/webp"><img src="img/${f}.jpg" alt="${alt}"${extra}></picture>`;
// contador animado: o número novo entra subindo (ou descendo, ao voltar)
const pos=()=>{
 const n=$('#lb-n'),dir=idx>shown?1:-1;
 n.innerHTML=`<span class="pn-w"><span class="pn">${idx+1}</span></span> / ${cur.imgs.length}`;
 if(!RM&&shown>=0&&shown!==idx)n.querySelector('.pn').animate([{transform:`translateY(${dir*100}%)`,opacity:0},{transform:'none',opacity:1}],{duration:450,easing:EASE});
 shown=idx;
 [...track.children].forEach((f,i)=>f.classList.toggle('on',i===idx));
 [...thumbs.children].forEach((t,i)=>{t.setAttribute('aria-current',i===idx);if(i===idx)t.scrollIntoView({block:'nearest',inline:'nearest'})});
};
const go=i=>{idx=Math.max(0,Math.min(cur.imgs.length-1,i));track.children[idx].scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'});pos()};

// FLIP: retângulo onde a foto realmente aparece (object-fit: contain)
const shownRect=(box,nw,nh)=>{const r=box.getBoundingClientRect(),s=Math.min(r.width/nw,r.height/nh),w=nw*s,h=nh*s;return{x:r.left+(r.width-w)/2,y:r.top+(r.height-h)/2,w,h}};
const visible=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.width>0};
// estado "dentro do card": cobre o card (object-fit: cover) recortado por clip-path
const cardFrame=(card,t)=>{const c=card.getBoundingClientRect(),s=Math.max(c.width/t.w,c.height/t.h),ix=(t.w-c.width/s)/2,iy=(t.h-c.height/s)/2;
 return{transform:`translate(${(c.left-t.x-ix*s).toFixed(1)}px,${(c.top-t.y-iy*s).toFixed(1)}px) scale(${s.toFixed(4)})`,clipPath:`inset(${iy.toFixed(1)}px ${ix.toFixed(1)}px ${iy.toFixed(1)}px ${ix.toFixed(1)}px round ${(8/s).toFixed(1)}px)`}};
const fullFrame={transform:'none',clipPath:'inset(0px 0px 0px 0px round 0px)'};
const ghost=(src,t)=>{const g=new Image();g.src=src;g.alt='';g.className='lb-ghost';
 Object.assign(g.style,{left:t.x+'px',top:t.y+'px',width:t.w+'px',height:t.h+'px'});lb.append(g);return g};

const open=(id,card)=>{if(busy)return;cur=P.find(p=>p.id===id);idx=0;shown=-1;origin=card||null;
 $('#lb-t').innerHTML=nm(cur.name);$('#lb-s').textContent=cur.kind+' · '+cur.place;$('#lb-d').textContent=cur.info;
 track.innerHTML=cur.imgs.map(m=>`<figure>${picHTML(m[0],cur.name+' — '+m[1],' decoding="async"')}</figure>`).join('');
 thumbs.innerHTML=cur.imgs.map((m,i)=>`<button type="button" aria-label="Foto ${i+1}: ${m[1]}">${picHTML(m[0],'',' loading="lazy"')}</button>`).join('');
 lb.showModal();track.scrollLeft=0;pos();
 const src=card&&card.querySelector('.ph img');
 if(RM||!src||!visible(src)||!src.naturalWidth)return;
 const t=shownRect(track.children[0],src.naturalWidth,src.naturalHeight),g=ghost(src.currentSrc||src.src,t);
 track.style.visibility='hidden';busy=true;
 g.animate([cardFrame(card,t),fullFrame],{duration:750,easing:EASE}).finished.then(()=>{track.style.visibility='';g.remove();busy=false});
};
const close=()=>{if(busy||!lb.open)return;
 if(RM){lb.close();return}
 const card=origin,fig=track.children[idx],img=fig&&fig.querySelector('img');
 lb.classList.add('out');
 if(card&&!card.hidden&&visible(card)&&img&&img.naturalWidth){
  busy=true;const t=shownRect(fig,img.naturalWidth,img.naturalHeight),g=ghost(img.currentSrc||img.src,t);track.style.visibility='hidden';
  g.animate([fullFrame,cardFrame(card,t)],{duration:650,easing:EASE,fill:'forwards'}).finished.then(()=>{lb.close();lb.classList.remove('out');track.style.visibility='';g.remove();busy=false});
 }else setTimeout(()=>{lb.close();lb.classList.remove('out')},320);
};
$('#grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)open(c.dataset.id,c)});
$('#lb-x').addEventListener('click',close);
lb.addEventListener('cancel',e=>{e.preventDefault();close()}); // Esc também anima
$('#lb-p').addEventListener('click',()=>go(idx-1));
$('#lb-f').addEventListener('click',()=>go(idx+1));
thumbs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...thumbs.children].indexOf(b))});
track.addEventListener('scroll',()=>{if(!cur)return;const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==idx){idx=i;pos()}},{passive:true});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(idx+1);if(e.key==='ArrowLeft')go(idx-1)});
document.querySelector('.award a').addEventListener('click',e=>{e.preventDefault();open('baunilha')});

/* ---------- Animações ao rolar ---------- */
// Reveal em cascata: fade + translateY(24px). Atraso pelo índice entre irmãos.
const groups=['.pause-txt','section h2','.work .head p','.studio blockquote','.svc li','.steps>div','.how .lead','.studio .pics','.studio .body>p','.vals>div','.award .wrap>*','.contact .wrap>*'];
const io='IntersectionObserver' in window&&!RM&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.12});
if(io){
 document.querySelectorAll(groups.join(',')).forEach(el=>{
  if(el.closest('.hero')||el.parentElement.closest('.rv'))return; // evita reveal dentro de reveal
  const sib=[...el.parentElement.children].filter(x=>x.matches(groups.join(',')));
  el.style.setProperty('--d',Math.min(sib.indexOf(el),5)*.09+'s');
  el.classList.add('rv');io.observe(el)});
}

// Anuário: o 8 conta de 0 a 8 quando entra na tela
const n8=$('#count8');
if(!RM&&'IntersectionObserver' in window){
 n8.textContent='0';
 const o8=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o8.disconnect();
  const t0=performance.now(),D=1400;
  const tick=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);n8.textContent=Math.round(e*8);if(k<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick)},{threshold:.6});
 o8.observe(n8);
}

// Parallax sutil nas fotos do Escritório (só desktop)
const pics=$('.studio .pics'),mq=matchMedia('(min-width: 861px) and (hover: hover)');
let ticking=false;
const par=()=>{ticking=false;const r=pics.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const k=(r.top+r.height/2-innerHeight/2)/innerHeight; // -1..1 aprox.
 pics.style.setProperty('--py',(k*-36).toFixed(1)+'px');pics.style.setProperty('--py2',(k*24).toFixed(1)+'px')};
const setPx=()=>{const on=mq.matches&&!RM;document.documentElement.classList.toggle('px',on);if(on)par()};
if(!RM){addEventListener('scroll',()=>{if(mq.matches&&!ticking){ticking=true;requestAnimationFrame(par)}},{passive:true});mq.addEventListener('change',setPx);setPx()}

// Carregamento antecipado: fotos lazy começam a baixar 800px antes de entrar na tela
if('IntersectionObserver' in window){
 const pre=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.loading='eager';pre.unobserve(e.target)}}),{rootMargin:'800px 0px'});
 document.querySelectorAll('img[loading="lazy"]').forEach(i=>pre.observe(i));
}

// Hero: "De dia · Ao entardecer" com crossfade. A foto de dia só baixa depois que a página carrega.
{
 const sw=$('.hero-sw'),layers=[...document.querySelectorAll('.hb')];
 const loadDay=()=>{const d=layers.find(l=>l.dataset.k==='dia');d.querySelectorAll('[data-srcset]').forEach(s=>{s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});
  const i=d.querySelector('img[data-src]');if(i){i.src=i.dataset.src;i.removeAttribute('data-src')}};
 if(document.readyState==='complete')setTimeout(loadDay,800);else addEventListener('load',()=>setTimeout(loadDay,800),{once:true});
 sw.hidden=false;
 sw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-pressed')==='true')return;loadDay();
  sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  layers.forEach(l=>l.classList.toggle('on',l.dataset.k===b.dataset.k))});
}

window.TF_OK=true;
}
