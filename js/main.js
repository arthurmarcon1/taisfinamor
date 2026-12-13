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
const WA='5555999069167';
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches; // movimento reduzido: desliga as animações

document.querySelectorAll('.wa').forEach(a=>{a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(a.dataset.msg||'Olá, Taís!');a.target='_blank';a.rel='noopener'});

const menu=$('#menu'),nav=$('#nav');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}});

const head=$('#top'),fab=$('#fab'),hero=$('#inicio'),contact=$('#contato');
let lastY=scrollY;
const onScroll=()=>{const y=scrollY;head.classList.toggle('on',y>8);
 // header: esconde ao descer, reaparece ao subir
 if(!RM&&!nav.classList.contains('open')){if(y>lastY+4&&y>160)head.classList.add('hide');else if(y<lastY-4||y<160)head.classList.remove('hide')}
 lastY=y;
 const h=hero.getBoundingClientRect().bottom<0,c=contact.getBoundingClientRect().top<innerHeight*.8;fab.classList.toggle('show',h&&!c)};
addEventListener('scroll',onScroll,{passive:true});onScroll();

const TM='<svg class="tm" viewBox="0 0 46 45" aria-hidden="true"><rect width="17" height="14.5"/><path d="M31 0H46V14.5H30V25L12.3 45L0 35Z"/></svg>';
// Nome no estilo da marca: primeira palavra em negrito ("Casa Las Piedras")
const nm=n=>{const [a,...r]=n.split(' ');return `<b>${a}</b> ${r.join(' ')}`};

$('#grid').innerHTML=P.map(p=>`<button class="card ${p.size}" id="p-${p.id}" data-k="${p.kind}" data-id="${p.id}" aria-label="Abrir fotos de ${p.name}">
 <span class="ph"><img src="img/${p.imgs[0][0]}.jpg" alt="${p.name} — ${p.imgs[0][1]}" loading="lazy"><span class="count">${p.imgs.length} fotos</span>
  <span class="sqr"><span class="nm">${nm(p.name)}</span><span class="go">Ver projeto →</span>${TM}</span></span>
 <span class="meta"><span class="kind">${p.kind}</span><span>${p.place} · ${p.year}</span></span></button>`).join('');

const kinds=['Todos',...new Set(P.map(p=>p.kind))];
$('#filters').innerHTML=kinds.map((k,i)=>`<button aria-pressed="${i===0}" data-f="${k}">${k}</button>`).join('');
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('.card').forEach(c=>c.hidden=!(b.dataset.f==='Todos'||c.dataset.k===b.dataset.f))});

$('#svcs').innerHTML=S.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p><a class="wa" href="https://wa.me/${WA}?text=${encodeURIComponent('Olá, Taís! Vim pelo site e tenho interesse em '+s[0].toLowerCase()+'.')}" target="_blank" rel="noopener">Pedir orçamento</a></li>`).join('');
$('#steps').innerHTML=T.map(t=>`<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join('');

const lb=$('#lb'),track=$('#track');let cur=null,idx=0;
const pos=()=>{$('#lb-n').textContent=(idx+1)+' / '+cur.imgs.length;[...track.children].forEach((f,i)=>f.classList.toggle('on',i===idx))};
const go=i=>{idx=Math.max(0,Math.min(cur.imgs.length-1,i));track.children[idx].scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'});pos()};
const open=id=>{cur=P.find(p=>p.id===id);idx=0;
 $('#lb-t').innerHTML=nm(cur.name);$('#lb-s').textContent=cur.kind+' · '+cur.place;$('#lb-d').textContent=cur.info;
 track.innerHTML=cur.imgs.map(m=>`<figure><img src="img/${m[0]}.jpg" alt="${cur.name} — ${m[1]}"></figure>`).join('');
 lb.showModal();track.scrollLeft=0;pos()};
$('#grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)open(c.dataset.id)});
$('#lb-x').addEventListener('click',()=>{if(RM)return lb.close();lb.classList.add('out');setTimeout(()=>{lb.close();lb.classList.remove('out')},250)});
$('#lb-p').addEventListener('click',()=>go(idx-1));
$('#lb-f').addEventListener('click',()=>go(idx+1));
track.addEventListener('scroll',()=>{if(!cur)return;const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==idx){idx=i;pos()}},{passive:true});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(idx+1);if(e.key==='ArrowLeft')go(idx-1)});
document.querySelector('.award a').addEventListener('click',e=>{e.preventDefault();open('baunilha')});

/* ---------- Animações ao rolar ---------- */
// Reveal em cascata: fade + translateY(24px). Atraso pelo índice entre irmãos.
const groups=['section h2','.work .head p','.card','.svc li','.steps>div','.how .lead','.studio .pics','.studio blockquote','.studio .body>p','.vals>div','.award .wrap>*','.contact .wrap>*'];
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

window.TF_OK=true;
}
