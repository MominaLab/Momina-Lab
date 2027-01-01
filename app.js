(()=>{
const C=window.CATALOG,{settings:S}=C,products=C.products,{ZONES,METHODS,quote}=window.SHIP;
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(n);
const ICON={cart:'<path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M12 10v7m-3-3 3 3 3-3"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M16 13h.01M3 10h18M6 6l10-3v3"/>',send:'<path d="M21 3 3 10l7 3 3 8Z"/><path d="m10 13 11-10"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5V4H4v11h1"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',youtube:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3Z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',whatsapp:'<path d="M4 20l1.4-4A8 8 0 1 1 8.5 18.8Z"/>',tiktok:'<path d="M14 4v11a4 4 0 1 1-4-4M14 4c.5 3 2.5 4.5 5 5"/>',download:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',bag:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',zoom:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8M11 8v6M8 11h6"/>',play:'<path d="M8 5v14l11-7Z"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const AV={disponible:'Disponible',a_pedido:'Se fabrica a pedido',consultar:'Disponibilidad a confirmar',agotado:'Agotado'};
const av=p=>p.stock===0?'agotado':p.availability;
const price=p=>p.variants.length?Math.min(...p.variants.map(v=>v.price)):null;
const priceHTML=(p,v)=>{const n=v?v.price:price(p);if(n==null)return'<span class="price">Precio a confirmar</span>';return`<span class="price">${p.oldPrice>n?`<s class="old">${money(p.oldPrice)}</s>`:''}${money(n)}</span>`};
const featured=()=>products.filter(p=>p.tags.includes('destacado'));
const CATS=[...new Set(products.map(p=>p.category))].sort((a,b)=>(b==='Kits')-(a==='Kits')||a.localeCompare(b,'es'));
// Kits: el precio tachado es la suma de sus productos comprados por separado.
const parts=k=>(k.includes||[]).map(s=>products.find(p=>p.slug===s)).filter(Boolean);
products.filter(p=>p.includes).forEach(k=>{const l=parts(k),sum=l.reduce((t,p)=>t+(p.variants.length?Math.min(...p.variants.map(v=>v.price)):0),0),n=k.variants[0]?.price;k.oldPrice=l.length===k.includes.length&&sum>n?sum:null});
const contactLinks=()=>{const c=S.contact,o=[];
 if(c.whatsapp)o.push(['WhatsApp','https://wa.me/'+c.whatsapp.replace(/\D/g,''),c.whatsapp]);
 if(c.instagram)o.push(['Instagram','https://instagram.com/'+encodeURIComponent(c.instagram.replace('@','')),'@'+c.instagram.replace('@','')]);
 if(c.youtube&&/^https:\/\//.test(c.youtube))o.push(['YouTube',c.youtube,c.youtube.replace(/^https:\/\/(www\.)?youtube\.com\//,'')]);
 if(c.tiktok)o.push(['TikTok','https://tiktok.com/@'+encodeURIComponent(c.tiktok.replace('@','')),'@'+c.tiktok.replace('@','')]);
 if(c.email)o.push(['Email','mailto:'+c.email,c.email]);return o};

function tags(p){const t=av(p)==='agotado'?['agotado']:p.tags.filter(x=>x!=='agotado');return t.length?`<span class="tags">${t.map(x=>`<span class="tag ${esc(x)}">${esc(x[0].toUpperCase()+x.slice(1))}</span>`).join('')}</span>`:''}
function photo(p){if(!p.images.length)return`<span class="ph none">${tags(p)}<img src="media/gato.png" alt=""><span>Foto pendiente</span></span>`;
 return`<span class="ph">${tags(p)}${p.images.slice(0,2).map((s,i)=>`<img src="${esc(s)}" alt="${i?'':esc(p.name)}" loading="lazy">`).join('')}</span>`}
function card(p){const off=av(p)==='agotado',buy=p.variants.length&&!off,needs=p.colors.length>1||p.sizes.length>1||p.variants.length>1||p.category==='Personalizados';
 return`<article class="item"><a class="card" href="#/producto/${p.slug}">${photo(p)}<span class="meta"><h3>${esc(p.name)}</h3>${priceHTML(p)}</span><span class="sub">${esc(p.category)}</span></a>
 <div class="quick">${!p.variants.length?`<a class="btn o" href="#/producto/${p.slug}">Ver detalle</a>`:`<button class="btn o" data-add="${p.id}" ${buy?'':'disabled'}>${off?'Agotado':needs?'Elegir opciones':'Agregar al carrito'}</button>`}</div></article>`}

/* ---------- páginas ---------- */
// Edición especial: se muestra mientras exista un producto con la etiqueta "promo" y no esté agotado.
const promo=()=>products.find(p=>p.tags.includes('promo')&&av(p)!=='agotado');
const kitList=k=>`<ul class="kit-list">${parts(k).map(p=>`<li><a href="#/producto/${p.slug}">${p.images[0]?`<img src="${esc(p.images[0])}" alt="" loading="lazy">`:''}<span>${esc(p.name)}</span></a><b>${money(price(p))}</b></li>`).join('')}</ul>`;
const kitSaving=k=>k.oldPrice?`<p class="kit-save">Por separado <s>${money(k.oldPrice)}</s>. Ahorrás <b>${money(k.oldPrice-price(k))}</b></p>`:'';
function kitsSection(){const kits=products.filter(p=>p.includes&&p.variants.length&&av(p)!=='agotado');if(!kits.length)return'';
 return`<section class="kits" id="kits" aria-labelledby="kt"><div class="row"><h2 id="kt">Kits: la diversión viene en combo</h2><a class="link" href="#/catalogo?cat=Kits">Ver los kits</a></div>
 ${kits.map(k=>`<article class="kit"><a class="kit-ph" href="#/producto/${k.slug}"><img src="${esc(k.images[0])}" alt="${esc(k.name)}" loading="lazy"></a><div><h3>${esc(k.name)}</h3><p>${esc(k.description)}</p>${kitList(k)}
 <p class="kit-price">${money(price(k))}</p>${kitSaving(k)}<div class="acts"><button class="btn" data-add="${k.id}">${icon('bag')}Agregar el kit</button>${k.videos.length?`<a class="link" href="#/producto/${k.slug}">Ver el video</a>`:''}</div></div></article>`).join('')}</section>`}
function promoBanner(){const p=promo();if(!p)return'';
 return`<section class="ny" aria-labelledby="nyt"><div class="ny-t"><p class="ny-tag">Por tiempo limitado</p><h2 id="nyt">${esc(p.name)}</h2><p>Encendelo para recibir el año: el mensaje, las copas y los fuegos artificiales aparecen con la luz.</p>
 <div class="ny-buy">${p.variants.map((v,i)=>`<button data-promo="${i}"><span>${esc(v.name)}</span><b>${money(v.price)}</b><small>Agregar al carrito</small></button>`).join('')}</div>
 <a class="link" href="#/producto/${p.slug}">Ver fotos y detalles</a></div>
 <div class="ny-ph">${p.images.slice(0,2).map((s,i)=>`<img src="${esc(s)}" alt="${esc(p.name)}, vista ${i+1}">`).join('')}</div></section>`}

const HERO=[['helice-voladora','video'],['dragon-cherry-blossom','img'],['pulpo-giratorio','video'],['serpiente-flexy','img'],['cono-espiralado','video'],['fidget-4-en-1','video'],['gato-flexy','img'],['llavero-nombre','img']];
const heroList=()=>HERO.map(([slug,t])=>{const p=products.find(x=>x.slug===slug);if(!p)return null;const video=t==='video'&&p.videos[0];return p.images[0]||video?{p,video,thumb:p.images[0],poster:slug==='helice-voladora'?p.images[p.images.length-1]:p.images[0]}:null}).filter(Boolean);
function heroStage(i){const h=heroList()[i],s=$('#hstage');if(!h)return;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 s.style.setProperty('--bg',`url("${new URL(h.poster,location.href)}")`);
 s.innerHTML=h.video?`<video src="${esc(h.video)}" poster="${esc(h.poster)}" muted loop playsinline preload="metadata" aria-label="Video de ${esc(h.p.name)}"></video>`:`<img src="${esc(h.thumb)}" alt="${esc(h.p.name)}">`;
 $('#hcap').innerHTML=`<a class="link" href="#/producto/${h.p.slug}">${esc(h.p.name)}</a>${priceHTML(h.p)}${h.video?`<button class="rm" data-pause>${still?'Reproducir video':'Pausar video'}</button>`:''}`;
 $$('[data-hero]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hero===i));
 const v=$('video',s);if(v){v.muted=true;if(!still)v.play().catch(()=>{})}}
function home(){
 const f=featured().filter(p=>!p.includes&&p.slug!=='ajedrez-minecraft'&&!p.tags.includes('nuevo')).slice(0,5),
 chess=products.find(p=>p.slug==='ajedrez-minecraft'&&p.videos.length),news=products.filter(p=>p.tags.includes('nuevo')&&!p.tags.includes('promo')),n=news[0];
 const catImg=c=>(products.find(p=>p.category===c&&p.images.length)||{images:['media/gato.png']}).images[0];
 return`${promoBanner()}
<section class="hero"><div class="hero-t"><div><h1>Cosas que no vas a poder dejar de tocar</h1><p>Figuras que se doblan, fidgets que giran, juegos y nombres en relieve. Impresos en 3D, pieza por pieza, en Momina Lab.</p>
<div class="acts"><a class="btn y" href="#/catalogo">Explorar el catálogo</a><a class="link" href="#/personalizados">Pedir algo con tu nombre</a></div></div><div class="strata" aria-hidden="true"></div></div>
<figure class="hero-v"><div id="hstage"></div><figcaption id="hcap"></figcaption></figure></section>
<div class="minis" role="group" aria-label="Elegí qué ver en la portada">${heroList().map((h,i)=>`<button data-hero="${i}" aria-pressed="false"><img src="${esc(h.thumb)}" alt=""><span>${esc(h.p.name)}</span></button>`).join('')}</div>
${kitsSection()}
<section><div class="row"><h2>Para empezar a jugar</h2><a class="link" href="#/catalogo">Ver los ${products.length} productos</a></div><div class="feat">${f.map(card).join('')}</div></section>
<section class="cats"><div><div class="row"><h2>Elegí por tipo</h2></div><ul>${CATS.map(c=>`<li><a href="#/catalogo?cat=${encodeURIComponent(c)}" data-img="${esc(catImg(c))}">${esc(c)}<span>${(k=>k===1?'1 producto':k+' productos')(products.filter(p=>p.category===c).length)}</span></a></li>`).join('')}</ul></div><div class="cats-img"><img id="catImg" src="${esc(catImg(CATS[0]))}" alt=""></div></section>
${n?`<section class="news">${n.images[0]?`<img src="${esc(n.images[0])}" alt="${esc(n.name)}" loading="lazy">`:''}<div><h2>Recién salido: ${esc(n.name)}</h2><p>${esc(n.description)}</p><p>${priceHTML(n)}</p><a class="btn y" href="#/producto/${n.slug}">Ver producto</a></div></section>`:''}
${news.length>1?`<section><div class="row"><h2>Novedades</h2></div><div class="strip">${news.slice(1).map(card).join('')}</div></section>`:''}
${chess?`<section class="wide"><video src="${esc(chess.videos[0])}" poster="${esc(chess.images[1]||chess.images[0])}" controls playsinline preload="none"></video><div><h2>Jaque en bloques</h2><p>${esc(chess.description)} Mirá el video para ver las piezas en la mesa.</p><p>${priceHTML(chess)}</p><a class="btn" href="#/producto/${chess.slug}">Ver el ajedrez</a></div></section>`:''}
${custom()}${howto()}${making()}${contact()}`}

const TINTS={Blanco:'#f4f4f2',Negro:'#1b1b1d',Naranja:'#f5761a',Amarillo:'#ffc62e',Azul:'#1f55c4',Verde:'#2e9e4f',Rojo:'#d4252b',Gris:'#8d9290'};
const swatches=(label,name,on)=>`<fieldset><legend>${label}</legend><div class="swatches">${Object.entries(TINTS).map(([k,v])=>`<label><input type="radio" name="${name}" value="${k}" ${k===on?'checked':''}><i style="background:${v}"></i><span>${k}</span></label>`).join('')}</div></fieldset>`;
// Vista previa: base que sigue el contorno de las letras, como las piezas reales.
function drawPv(){const f=$('#customForm');if(!f)return;const d=Object.fromEntries(new FormData(f)),p=products.find(x=>x.id===d.product),ring=/llavero/i.test(p?.name||''),raw=d.note?.trim()||'Tu nombre';
 const word=ring?raw.toUpperCase().replace(/E/g,'e').replace(/N/g,'n'):raw,svg=$('#pv'),[base,top]=$$('text',svg);
 svg.setAttribute('class',ring?'key':'pin');base.textContent=top.textContent=word;
 base.setAttribute('fill',TINTS[d.base]);base.setAttribute('stroke',TINTS[d.base]);top.setAttribute('fill',TINTS[d.ink]);
 const b=top.getBBox();if(!b.width)return;const cy=b.y+b.height/2,left=ring?b.x-52:b.x-24,g=$('.ring',svg);
 g.style.display=ring?'':'none';$('.tab',g).setAttribute('fill',TINTS[d.base]);
 $('.tab',g).setAttribute('d',`M${b.x} ${cy-19}H${b.x-30}a19 19 0 0 0 0 38H${b.x}Zm-30 11a8 8 0 1 1 0 16a8 8 0 1 1 0-16Z`);
 $$('circle',g).forEach((c,i)=>{c.setAttribute('cx',b.x-52-i*3);c.setAttribute('cy',cy+i*3)});
 const x=ring?left-28:left,w=b.x+b.width+24-x,W=Math.max(w,360);svg.setAttribute('viewBox',`${x-(W-w)/2} ${b.y-20} ${W} ${b.height+40}`)}
function custom(){const items=products.filter(p=>p.category==='Personalizados'&&p.variants.length).sort((a,b)=>/llavero/i.test(b.name)-/llavero/i.test(a.name));
 return`<section class="custom" id="personalizados"><div><img src="media/llaveronombre.webp" alt="Llaveros con nombres en amarillo sobre base gris" loading="lazy"><img src="media/pines.webp" alt="Pines con nombres en amarillo sobre base gris" loading="lazy" style="margin-top:12px"></div>
<div><h2>Con tu nombre</h2><p style="margin-top:14px">Escribilo, elegí formato y colores, y sumalo al carrito. La vista previa es orientativa: la pieza real puede verse un poco distinta.</p>
<div class="preview" aria-hidden="true"><svg id="pv"><g class="ring" fill="none" stroke="#c9ccd1" stroke-width="4"><circle r="17"/><circle r="17"/><path class="tab" stroke="none" fill-rule="evenodd"/></g><text text-anchor="middle" x="300" y="100" stroke-width="26" stroke-linejoin="round"></text><text text-anchor="middle" x="300" y="100"></text></svg></div>
<form class="form" id="customForm"><label>Nombre a imprimir<input name="note" maxlength="20" required></label>
<label>Formato<select name="product">${items.map(p=>`<option value="${p.id}">${esc(p.name)}, ${money(price(p))}</option>`).join('')}</select></label>${swatches('Color de las letras','ink','Amarillo')}${swatches('Color de la base','base','Gris')}<button class="btn">Agregar al carrito</button></form></div></section>
<section class="samples"><div class="row"><h2>También hacemos a pedido</h2></div><div class="shots"><figure><img src="media/muestra_figura.webp" alt="Figura de un personaje impresa en negro" loading="lazy"><figcaption>Figuras de personajes</figcaption></figure><figure><img src="media/muestra_retrato.webp" alt="Retrato en blanco y negro sobre una base" loading="lazy"><figcaption>Retratos a dos colores a partir de una foto</figcaption></figure></div>
<p>Son trabajos de muestra. Para pedir el tuyo, <a class="link" href="#/contacto">escribinos</a> y te pasamos el precio.</p></section>`}
function making(){return`<section class="make" id="fabricacion"><div class="row"><h2>Del rollo de filamento a tus manos</h2></div>
<ol class="steps"><li><h3>Elegís la pieza</h3><p>Del catálogo o con un nombre. Si hay opciones de color, las marcás al pedir.</p></li>
<li><h3>Se imprime</h3><p>La impresora deposita PLA capa sobre capa. Un llavero puede tardar menos de media hora; el ajedrez, 11 horas.</p></li>
<li><h3>Sale de la impresora</h3><p>La pieza se despega de la cama de impresión. Las líneas finas que ves en la superficie son las capas.</p></li>
<li><h3>Sale empaquetada</h3><p>Con su packaging, lista para recibir o regalar. La mandamos por Correo Argentino o coordinamos la entrega.</p></li></ol>
<div class="band"><img src="media/kits.webp" alt="Dos bolsas de regalo con figuras impresas y tarjetas de Navidad" loading="lazy"><img src="media/gato2.webp" alt="Detalle de las capas en el Gato Flexy 2.0" loading="lazy"><img src="media/estrella.webp" alt="Capas en zigzag de la estrella fidget" loading="lazy"></div></section>`}
const channels=()=>contactLinks().map(([k,url,label])=>({k,url,label,i:k.toLowerCase()}));
const channelCards=()=>`<div class="channels">${channels().map(c=>`<a href="${esc(c.url)}" target="_blank" rel="noopener">${icon(c.i)}<span><b>${c.k}</b>${esc(c.label)}</span></a>`).join('')}</div>`;
function contact(){return`<section class="contact" id="contacto"><div><h2>Hablemos de tu pedido</h2><p style="margin-top:14px;max-width:44ch">Escribinos para pedir los datos de pago, mandar tu comprobante o consultar colores, disponibilidad y personalizados.</p>${S.contact.city?`<p style="margin-top:12px">Estamos en ${esc(S.contact.city)}.</p>`:''}</div>${channelCards()}</section>`}
const PAY=S.payment||{};
const sendTo=()=>[S.contact.email&&'a '+S.contact.email,S.contact.instagram&&'por Instagram a @'+S.contact.instagram.replace('@','')].filter(Boolean).join(' o ');
const STEPS=()=>[
 {i:'cart',h:'Armá tu carrito',t:'Elegí productos, colores y cómo recibirlos.'},
 {i:'file',h:'Descargá tu orden',t:'Tocá “Finalizar compra” y guardá el PDF.'},
 {i:'wallet',h:'Pagá',t:PAY.alias?'Transferí el total por Mercado Pago.':'Pedinos los datos de pago.'},
 {i:'send',h:'Mandá todo',t:`Enviá el comprobante y el PDF ${sendTo()}.`}];
const flow=(from=0)=>`<ol class="how${from?' v':''}">${STEPS().slice(from).map((x,k)=>`<li><span class="ic">${icon(x.i)}<b>${from+k+1}</b></span><div><h3>${x.h}</h3><p>${esc(x.t)}</p></div></li>`).join('')}</ol>`;
const copyRow=(label,value)=>value?`<div class="copy"><span><small>${label}</small><b>${esc(value)}</b></span><button type="button" data-copy="${esc(value)}" aria-label="Copiar ${label}">${icon('copy')}Copiar</button></div>`:'';
function payCard(amount){if(!PAY.alias&&!PAY.cvu&&!PAY.link)return'';
 return`<div class="paycard"><h3>Datos para pagar con Mercado Pago</h3>${amount?`<p>Transferí exactamente <b class="amt">${esc(amount)}</b></p>`:''}
 ${copyRow('Alias',PAY.alias)}${copyRow('CVU',PAY.cvu)}${PAY.holder?`<p class="holder">Titular: <b>${esc(PAY.holder)}</b>. Verificá que coincida antes de transferir.</p>`:''}
 ${/^https:\/\//.test(PAY.link)?`<a class="btn y" target="_blank" rel="noopener" href="${esc(PAY.link)}">${icon('wallet')}Abrir link de Mercado Pago</a>`:''}</div>`}
function howto(){return`<section class="make" id="como-comprar"><div class="row"><h2>Cómo comprar</h2></div>${flow()}
<div class="howgrid">${payCard()}<div><h3>Enviá tu comprobante y tu orden</h3><p class="note">Tu pedido queda confirmado cuando recibimos los dos: el comprobante de pago y el PDF.</p>${channelCards()}
${last?`<button class="btn o" data-pdf>${icon('download')}Descargar PDF de mi último pedido</button>`:''}<p class="sub">Si tu envío figura “a cotizar”, esperá nuestra confirmación antes de pagar.</p></div></div></section>`}

let F;
function catalog(q){F={q:q.get('q')||'',cat:q.get('cat')||'',av:'',min:'',max:'',sort:'destacados'};
 return`<section class="cat-h"><h1>Catálogo</h1>
<div class="bar"><div class="chips" role="group" aria-label="Categoría">${['',...CATS].map(c=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${F.cat===c}">${esc(c||'Todo')}</button>`).join('')}</div>
<label>Precio desde<input type="number" min="0" step="500" data-f="min" inputmode="numeric"></label><label>Precio hasta<input type="number" min="0" step="500" data-f="max" inputmode="numeric"></label>
<label>Disponibilidad<select data-f="av"><option value="">Todas</option>${Object.entries(AV).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
<label>Ordenar por<select data-f="sort"><option value="destacados">Destacados</option><option value="novedades">Novedades</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option></select></label>
<button class="rm" data-clear>Limpiar filtros</button></div><p id="count" class="sub" role="status"></p></section><section style="padding-top:0"><div id="results"></div></section>`}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function filtered(){const words=norm(F.q).split(/\s+/).filter(Boolean);
 let r=products.filter(p=>{const t=norm([p.name,p.category,p.description,p.id,...p.colors].join(' ')),n=price(p);
  return words.every(w=>t.includes(w))&&(!F.cat||p.category===F.cat)&&(!F.av||av(p)===F.av)&&(F.min===''||(n!=null&&n>=+F.min))&&(F.max===''||(n!=null&&n<=+F.max))});
 const has=(p,t)=>+p.tags.includes(t),img=p=>+!!p.images.length;
 const by={destacados:(a,b)=>has(b,'destacado')-has(a,'destacado')||img(b)-img(a),novedades:(a,b)=>has(b,'nuevo')-has(a,'nuevo')||b.id.localeCompare(a.id),asc:(a,b)=>(price(a)??1e12)-(price(b)??1e12),desc:(a,b)=>(price(b)??-1)-(price(a)??-1)};
 return r.sort(by[F.sort])}
function results(){const r=filtered();$('#count').textContent=(r.length===1?'1 producto':r.length+' productos')+(F.q?` para “${F.q}”`:'');
 $('#results').innerHTML=r.length?`<div class="grid">${r.map(card).join('')}</div>`:`<div class="empty"><h3>No hay productos con esos filtros</h3><p>Probá con otra palabra o ampliá el rango de precio.</p><button class="btn" data-clear>Ver todo el catálogo</button></div>`}

let sel;
function product(slug){const p=products.find(x=>x.slug===slug);if(!p)return notFound();
 sel={p,v:p.variants[0],color:p.colors[0]||'',size:p.sizes[0]||'',qty:1,m:0};
 const media=[...p.images.map(s=>({t:'img',s})),...p.videos.map(s=>({t:'video',s}))];sel.media=media;
 const rel=[...products.filter(x=>x!==p&&x.category===p.category),...featured().filter(x=>x!==p&&x.category!==p.category)].sort((a,b)=>!!b.images.length-!!a.images.length).slice(0,4);
 const radios=(label,key,list)=>list.length?`<fieldset><legend>${label}</legend><div class="chips">${list.map((x,i)=>`<button type="button" class="chip" data-opt="${key}" data-i="${i}" aria-pressed="${!i}">${esc(x.name||x)}</button>`).join('')}</div></fieldset>`:'';
 const off=av(p)==='agotado';
 return`<nav class="crumbs" aria-label="Ubicación"><a href="#/catalogo">Catálogo</a> / <a href="#/catalogo?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a></nav>
<section class="pdp"><div class="gal"><div class="thumbs">${media.length>1?media.map((m,i)=>`<button data-m="${i}" aria-current="${!i}" aria-label="${m.t==='video'?'Ver video':'Ver foto '+(i+1)}"><img src="${esc(m.t==='img'?m.s:p.images[0]||'media/gato.png')}" alt="">${m.t==='video'?icon('play'):''}</button>`).join(''):''}</div><div class="stage" id="stage"></div></div>
<div class="buy"><div><h1>${esc(p.name)}</h1><p class="sub">Código ${p.id}</p></div><div id="pprice">${priceHTML(p,sel.v)}</div>
<p>${p.description?esc(p.description):'<span class="pending">Descripción pendiente de completar.</span>'}</p>
<p><b>${p.stock>0?`${p.stock} en stock`:AV[av(p)]}</b></p>
${p.includes?`${kitSaving(p)}<div><h2 class="kit-h">Qué trae</h2>${kitList(p)}</div>`:''}${radios('Opción','v',p.variants.length>1?p.variants:[])}${p.category==='Personalizados'?'':radios('Color','color',p.colors)}${radios('Tamaño','size',p.sizes)}
${p.category==='Personalizados'&&p.variants.length?`<a class="btn" href="#/personalizados">Elegir nombre y colores</a>`:p.variants.length?`<div class="buyrow"><div class="qty"><button data-q="-1" aria-label="Restar uno">−</button><output id="qty">1</output><button data-q="1" aria-label="Sumar uno">+</button></div><button class="btn" id="addBtn" ${off?'disabled':''}>${icon('bag')}${off?'Agotado':'Agregar al carrito'}</button></div>`:`<a class="btn" href="#/contacto">Consultar precio</a>`}
<div>${S.showPrintData&&(p.grams||p.time)?`<div class="spec">${p.time?`<div><b>${esc(p.time)}</b>de impresión</div>`:''}${p.grams?`<div><b>${String(p.grams).replace('.',',')} g</b>de filamento</div>`:''}</div>`:''}
<details open><summary>Fabricación</summary><p>${esc(S.fabrication)||'<span class="pending">Pendiente de completar.</span>'}</p></details>
<details><summary>Entrega</summary><p>${S.delivery?esc(S.delivery):'<span class="pending">Las formas y plazos de entrega están pendientes de completar. Consultalos al hacer tu pedido.</span>'}</p></details></div></div></section>
<section><div class="row"><h2>También te puede gustar</h2></div><div class="grid">${rel.map(card).join('')}</div></section>`}
function stage(){const m=sel.media[sel.m],s=$('#stage');
 s.innerHTML=!m?`<span class="ph none"><img src="media/gato.png" alt=""><span>Foto pendiente</span></span>`:m.t==='video'?`<video src="${esc(m.s)}" poster="${esc(sel.p.images[0]||'')}" controls playsinline></video>`:`<img src="${esc(m.s)}" alt="${esc(sel.p.name)}"><button class="ib zoombtn" aria-label="Ampliar foto">${icon('zoom')}</button>`;
 if(m&&m.t==='img'){const i=$('img',s),b=$('.zoombtn',s);i.onclick=b.onclick=()=>openZoom(m.s);
  i.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=s.getBoundingClientRect();i.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;i.style.transform='scale(1.8)'};i.onpointerleave=()=>i.style.transform=''}
 $$('[data-m]').forEach(b=>b.setAttribute('aria-current',+b.dataset.m===sel.m))}
const notFound=()=>`<section class="empty"><h2>No encontramos esa página</h2><a class="btn" href="#/catalogo">Ir al catálogo</a></section>`;

/* ---------- carrito ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('momina-cart'))||[]}catch{}
const find=l=>products.find(p=>p.id===l.id),vr=l=>find(l)?.variants.find(v=>v.name===l.variant);
cart=cart.filter(l=>vr(l));
const save=()=>{try{localStorage.setItem('momina-cart',JSON.stringify(cart))}catch{}badge()};
const badge=()=>{const n=cart.reduce((t,l)=>t+l.qty,0),b=$('#cartBtn');b.innerHTML=icon('bag')+(n?`<span class="badge">${n}</span>`:'');b.setAttribute('aria-label',`Abrir carrito, ${n} productos`)};
function room(p,skip){if(av(p)==='agotado')return 0;const used=cart.reduce((t,l)=>t+(l.id===p.id&&l!==skip?l.qty:0),0);return p.stock==null?99-(skip?0:used):p.stock-used}
function add(line){const p=find(line),same=cart.find(l=>['id','variant','color','size','note'].every(k=>l[k]===line[k]));
 const left=same?Math.min(room(p,same),99)-same.qty:room(p),q=Math.min(line.qty,left);
 if(q<1){toast('No hay más unidades disponibles de '+p.name);return}
 if(same)same.qty+=q;else cart.push({...line,qty:q});save();toast(`Agregado: ${p.name}`)}
const total=()=>cart.reduce((t,l)=>t+vr(l).price*l.qty,0);
let ship={method:'coordinar',province:'',city:'',cp:'',address:'',name:'',contact:'',message:''};
const shipCost=()=>quote(S.shipping,cart,products,ship.method,ship.province);
const costText=c=>ship.method==='coordinar'?'A coordinar':!ship.province?'Elegí tu provincia':c==null?'A cotizar':money(c);
function sums(){const c=shipCost();return`<div class="sum"><span>Productos</span><span>${money(total())}</span></div><div class="sum"><span>Envío</span><span>${costText(c)}</span></div><div class="total"><span>${ship.method!=='coordinar'&&c==null?'Total sin envío':'Total'}</span><span>${money(total()+(ship.method==='coordinar'?0:c||0))}</span></div>${ship.method!=='coordinar'&&ship.province&&c==null?'<p class="sub">Por el peso de este pedido, te confirmamos el costo de envío antes de cobrar.</p>':''}`}
function delivery(){const f=(n,l,x='')=>`<label>${l}<input name="${n}" value="${esc(ship[n])}" ${x}></label>`;
 return`<fieldset><legend>Cómo lo recibís</legend>${Object.entries(METHODS).filter(([k])=>k==='coordinar'||S.shipping.enabled).map(([k,v])=>`<label class="opt"><input type="radio" name="method" value="${k}" ${ship.method===k?'checked':''}>${v}</label>`).join('')}</fieldset>
 ${ship.method==='coordinar'?f('address','Dirección o barrio (opcional)','maxlength="160"'):`<label>Provincia<select name="province" required><option value="">Elegir</option>${[...ZONES].map(z=>z[0]).sort((a,b)=>a.localeCompare(b,'es')).map(p=>`<option ${ship.province===p?'selected':''}>${p}</option>`).join('')}</select></label>${f('city','Localidad','required maxlength="80" autocomplete="address-level2"')}${f('cp','Código postal','required maxlength="10" autocomplete="postal-code"')}${ship.method==='domicilio'?f('address','Calle, número, piso y departamento','required maxlength="160" autocomplete="street-address"'):''}`}`}
const detail=l=>[l.variant!=='Único'&&l.variant,l.color,l.size,l.note&&`Nombre: ${l.note}`].filter(Boolean).join(', ');
let lastFocus,sent;
function drawCart(){const d=$('#cart');
 d.innerHTML=`<header><h2 style="font-size:1.7rem">Tu carrito</h2><button class="ib" data-close aria-label="Cerrar carrito">${icon('x')}</button></header>`+
 (sent?sent:!cart.length?`<div class="empty"><p>Todavía no agregaste nada.</p><a class="btn" href="#/catalogo" data-close>Explorar el catálogo</a></div>`:
 cart.map((l,i)=>{const p=find(l);return`<div class="line"><img src="${esc(p.colorImages?.[l.color]||p.images[0]||'media/gato.png')}" alt=""><div><a class="link" href="#/producto/${p.slug}" data-close>${esc(p.name)}</a><div class="sub">${esc(detail(l))}</div>
 <div class="meta"><div class="qty"><button data-l="${i}" data-d="-1" aria-label="Restar uno">−</button><output>${l.qty}</output><button data-l="${i}" data-d="1" aria-label="Sumar uno">+</button></div><span class="price">${money(vr(l).price*l.qty)}</span></div><button class="rm" data-rm="${i}">Quitar</button></div></div>`}).join('')+
 `<form class="form" id="order">${delivery()}<div id="sums" aria-live="polite">${sums()}</div><p class="sub">Al finalizar descargás tu orden y ves los datos para pagar por Mercado Pago.</p>
 <label>Tu nombre<input name="name" required maxlength="80" autocomplete="name" value="${esc(ship.name)}"></label><label>WhatsApp o email<input name="contact" required maxlength="120" value="${esc(ship.contact)}"></label><label>Comentarios<textarea name="message" rows="2" maxlength="600">${esc(ship.message)}</textarea></label>
 <p class="err" id="oerr" role="alert"></p><button class="btn">Finalizar compra</button></form><div class="help"><p>¿Dudas antes de comprar?</p>${channelCards()}</div>`)}
function openCart(){lastFocus=document.activeElement;drawCart();$('#cart').hidden=$('#scrim').hidden=false;document.body.style.overflow='hidden';$('#cart [data-close]').focus()}
function close(){if(!$('#zoom').hidden){$('#zoom').hidden=true}else{$('#cart').hidden=$('#scrim').hidden=true;sent=null}if($('#cart').hidden)document.body.style.overflow='';lastFocus?.focus?.()}
function openZoom(src){lastFocus=document.activeElement;const z=$('#zoom');z.innerHTML=`<img src="${esc(src)}" alt="${esc(sel.p.name)}. Tocá para acercar"><button class="ib" data-close aria-label="Cerrar">${icon('x')}</button>`;z.hidden=false;document.body.style.overflow='hidden';
 const i=$('img',z);i.onclick=e=>{const r=i.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(i.classList.toggle('big'))z.scrollTo(x*z.scrollWidth-innerWidth/2,y*z.scrollHeight-innerHeight/2)};$('button',z).focus()}
let last=null;try{last=JSON.parse(localStorage.getItem('momina-last'))}catch{}
const host=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
async function downloadPDF(){if(!last)return;const bytes=orderPDF(last),filename=`Pedido-Momina-Lab-${last.id}.pdf`;
 try{if(host){const d=await host;if(!d){toast('Esta vista no permite descargar archivos. Abrila desde un navegador.');return}await d.save({filename,data:bytes})}
  else{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
  toast('PDF del pedido descargado')}
 catch(e){if(e?.code!=='declined')toast('No pudimos descargar el PDF. Probá de nuevo con el botón.')}}
// Arma el documento a partir del pedido (del servidor, o armado en el navegador).
function record(o){const h=o.shipping,pickup=h.method==='coordinar';
 last={id:o.id,date:new Date(o.date).toLocaleString('es-AR',{timeZone:'America/Argentina/Buenos_Aires',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),name:o.name,contact:o.contact,message:o.message,
 delivery:METHODS[h.method],address:pickup?h.address:[h.method==='domicilio'?h.address:'',h.city,h.province,'CP '+h.cp].filter(Boolean).join(', '),
 items:o.items.map(i=>({qty:i.qty,name:i.name,detail:detail(i),unit:money(i.price),total:money(i.price*i.qty)})),
 totals:[['Productos',money(o.subtotal)],['Envío',pickup?'A coordinar':h.cost==null?'A cotizar':money(h.cost)],[h.cost==null?'Total sin envío':'Total',money(o.total),true]],
 steps:[h.cost==null&&!pickup?'Antes de pagar, esperá que te confirmemos el costo de envío.':`Transferí ${money(o.total)} por Mercado Pago.`,`Enviá el comprobante de pago junto con este PDF ${sendTo()}.`],pay:PAY,contacts:channels().map(c=>`${c.k}: ${c.label}`)};
 try{localStorage.setItem('momina-last',JSON.stringify(last))}catch{}}
async function order(form){const data={name:ship.name.trim(),contact:ship.contact.trim(),message:ship.message.trim(),shipping:{method:ship.method,province:ship.province,city:ship.city,cp:ship.cp,address:ship.address}},items=cart.map(l=>({...l}));
 if(!data.name||!data.contact){$('#oerr').textContent='Completá tu nombre y un medio de contacto.';return}
 if(C.server){const b=$('button.btn',form);b.disabled=true;b.textContent='Enviando…';
  try{const r=await fetch('api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,items})}),j=await r.json();if(!r.ok)throw Error(j.error);record(j);cart=[];save();done(true)}
  catch(e){b.disabled=false;b.textContent='Finalizar compra';$('#oerr').textContent=e.message==='Failed to fetch'?'Sin conexión. Revisá internet y volvé a intentar.':e.message}}
 else{const now=new Date(),c=shipCost();
  record({...data,id:'ML-'+new Date(now-3*36e5).toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),date:now,
   items:items.map(l=>({...l,name:find(l).name,price:vr(l).price})),shipping:{...data.shipping,cost:ship.method==='coordinar'?0:c},subtotal:total(),total:total()+(c||0)});done(false)}}
function done(saved){const mail=S.contact.email,wa=S.contact.whatsapp.replace(/\D/g,''),amount=last.totals[2][1],quoting=last.totals[1][1]==='A cotizar',subject=`Comprobante y orden ${last.id} de ${last.name}`,
 body=`Hola Momina Lab, les envío el comprobante de pago y la orden de compra ${last.id} (adjuntos).\nTotal: ${amount}\nNombre: ${last.name}`;
 sent=`<h3>${saved?'Recibimos tu pedido':'Tu orden está lista'} ${esc(last.id)}</h3><p class="total"><span>${esc(last.totals[2][0])}</span><span>${esc(amount)}</span></p>
 <button class="btn" data-pdf>${icon('download')}Descargar PDF de la orden</button>
 ${flow(2)}
 ${quoting?'<p class="note">Antes de pagar, escribinos: te confirmamos el costo de envío.</p>':payCard(amount)}
 <p><b>Adjuntá el comprobante y el PDF</b> en tu mensaje. No se adjuntan solos.</p>
 ${mail?`<a class="btn" target="_blank" rel="noopener" href="mailto:${esc(mail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">${icon('email')}Enviar comprobante por email</a>`:''}
 ${wa?`<a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(body)}">${icon('whatsapp')}Enviar por WhatsApp</a>`:''}
 ${channelCards()}`;
 drawCart();$('#cart').scrollTop=0;downloadPDF()}

/* ---------- navegación y eventos ---------- */
function menu(open,focus=true){const was=$('#nav').classList.contains('open');if(open===was)return;
 $('#nav').classList.toggle('open',open);document.body.classList.toggle('menu',open);$('#menuBtn').setAttribute('aria-expanded',open);
 $$('.topbar,#main,#footer,.brand,#search,#cartBtn,#menuBtn').forEach(x=>x.inert=open);document.body.style.overflow=open?'hidden':'';
 if(focus)(open?$('#navClose'):$('#menuBtn')).focus({preventScroll:true})}
matchMedia('(max-width:1240px)').addEventListener('change',e=>{if(!e.matches)menu(false,false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
let typed=false;
function route(){const h=location.hash||'#/',[path,qs]=h.slice(1).split('?'),parts=path.split('/').filter(Boolean),m=$('#main'),page=parts[0]||'';
 if(!h.startsWith('#/'))return;
 menu(false,false);if(!$('#cart').hidden)close();$('#zoom').hidden=true;
 const anchor=['personalizados','fabricacion','contacto'].includes(page)?page:'';
 m.innerHTML=page==='catalogo'?catalog(new URLSearchParams(qs)):page==='producto'?product(parts[1]):page==='como-comprar'?howto()+contact():!page||anchor?home():notFound();
 if(page==='catalogo')results();if($('#stage'))stage();
 document.title=page==='producto'&&sel?`${sel.p.name} | Momina Lab`:'Momina Lab';
 $$('#nav a').forEach(a=>a.getAttribute('href')==='#/'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if($('#hstage'))heroStage(0);
 if($('#pv')){drawPv();document.fonts.load('60px "Titan One"').then(drawPv,()=>{});document.fonts.load('60px Pacifico').then(drawPv,()=>{})}
 if(anchor)requestAnimationFrame(()=>document.getElementById(anchor).scrollIntoView());else if(!typed)scrollTo({top:0,behavior:'instant'});
 typed=false}
document.addEventListener('click',e=>{const t=e.target.closest('button,a,.scrim,.navscrim');if(!t)return;
 if(t.matches('a[href="'+location.hash+'"]')){e.preventDefault();route();return}
 if(t.hasAttribute('data-navclose')){menu(false);return}
 if(t.id==='scrim'||t.hasAttribute('data-close')){close();return}
 if(t.id==='cartBtn')openCart();
 if(t.id==='menuBtn')menu(true);
 if('hero'in t.dataset){heroStage(+t.dataset.hero);if($('.hero-v').getBoundingClientRect().top<0)$('.hero-v').scrollIntoView({block:'center'})}
 if(t.dataset.promo){const p=promo(),v=p.variants[+t.dataset.promo];add({id:p.id,variant:v.name,color:'',size:'',note:'',qty:1});return}
 if(t.dataset.add){const p=products.find(x=>x.id===t.dataset.add);if(p.category==='Personalizados')location.hash='#/personalizados';else if(p.colors.length>1||p.sizes.length>1||p.variants.length>1)location.hash='#/producto/'+p.slug;else add({id:p.id,variant:p.variants[0].name,color:p.colors[0]||'',size:p.sizes[0]||'',note:'',qty:1})}
 if(t.hasAttribute('data-pause')){const v=$('.hero-v video');v.paused?v.play():v.pause();t.textContent=v.paused?'Reproducir video':'Pausar video';setTimeout(()=>t.textContent=v.paused?'Reproducir video':'Pausar video',100)}
 if('cat'in t.dataset){F.cat=t.dataset.cat;$$('[data-cat]').forEach(c=>c.setAttribute('aria-pressed',c===t));results()}
 if(t.hasAttribute('data-clear')){if(location.hash==='#/catalogo'){$('#q').value='';route()}else{$('#q').value='';location.hash='#/catalogo'}}
 if('m'in t.dataset){sel.m=+t.dataset.m;stage()}
 if(t.dataset.opt){const k=t.dataset.opt,i=+t.dataset.i;if(k==='v'){sel.v=sel.p.variants[i];$('#pprice').innerHTML=priceHTML(sel.p,sel.v)}else sel[k]=sel.p[k==='color'?'colors':'sizes'][i];if(k==='color'){const j=sel.media.findIndex(x=>x.s===sel.p.colorImages?.[sel.color]);if(j>=0){sel.m=j;stage()}}$$(`[data-opt="${k}"]`).forEach(c=>c.setAttribute('aria-pressed',c===t))}
 if(t.dataset.q){sel.qty=Math.max(1,Math.min(sel.p.stock??99,sel.qty+ +t.dataset.q));$('#qty').textContent=sel.qty}
 if(t.id==='addBtn')add({id:sel.p.id,variant:sel.v.name,color:sel.color,size:sel.size,note:'',qty:sel.qty});
 if(t.dataset.d){const l=cart[+t.dataset.l];l.qty=Math.max(1,Math.min(l.qty+ +t.dataset.d,l.qty+(+t.dataset.d>0?room(find(l),l)-l.qty:0)));if(!(l.qty>0))l.qty=1;save();drawCart()}
 if(t.dataset.rm){cart.splice(+t.dataset.rm,1);save();drawCart()}
 if(t.hasAttribute('data-pdf')){downloadPDF();return}
 if(t.dataset.copy){const v=t.dataset.copy,b=t.parentElement.querySelector('b');(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Copiado: '+v),()=>{getSelection().selectAllChildren(b);toast('Seleccionado. Copialo manteniendo apretado o con Ctrl+C.')});return}

});
document.addEventListener('input',e=>{const t=e.target;
 if(t.closest('#order')&&t.name in ship){ship[t.name]=t.value;if(t.name==='method'){const y=$('#cart').scrollTop;drawCart();$('#cart').scrollTop=y;$(`#order [value="${t.value}"]`).focus()}else if(t.name==='province')$('#sums').innerHTML=sums();return}
 if(t.dataset.f){F[t.dataset.f]=t.value;results()}
 if(t.closest('#customForm'))drawPv();
 if(t.id==='q'&&location.hash.startsWith('#/catalogo')){F.q=t.value;results()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='search'){const q=$('#q');if(matchMedia('(max-width:600px)').matches&&!f.classList.contains('open')){f.classList.add('open');q.focus();return}f.classList.remove('open');typed=false;const h='#/catalogo'+(q.value.trim()?'?q='+encodeURIComponent(q.value.trim()):'');location.hash===h?route():location.hash=h}
 if(f.id==='customForm'){const d=Object.fromEntries(new FormData(f));if(!d.note.trim())return toast('Escribí el nombre');const p=products.find(x=>x.id===d.product);add({id:d.product,variant:p.variants[0].name,color:`Letras ${d.ink.toLowerCase()}, base ${d.base.toLowerCase()}`,size:'',note:d.note.trim(),qty:1})}
 if(f.id==='order')order(f)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(!$('#cart').hidden||!$('#zoom').hidden))close();
 if(e.key==='Tab'){const d=!$('#zoom').hidden?$('#zoom'):!$('#cart').hidden?$('#cart'):null;if(!d)return;const f=$$('a[href],button:not([disabled]),input,textarea,select',d);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('mouseover',e=>{const a=e.target.closest('[data-img]');if(a)$('#catImg').src=a.dataset.img});
document.addEventListener('focusin',e=>{if(e.target.dataset?.img)$('#catImg').src=e.target.dataset.img});

if(promo()){const a=$('#announce');a.innerHTML=`<a href="#/producto/${promo().slug}">Nuevo: ${esc(promo().name)}, por tiempo limitado</a>`;a.hidden=false}
 else if(S.announcement.enabled&&S.announcement.text){const a=$('#announce');a.textContent=S.announcement.text;a.hidden=false}
$('#social').innerHTML=channels().map(c=>`<a href="${esc(c.url)}" target="_blank" rel="noopener" aria-label="${c.k}: ${esc(c.label)}">${icon(c.i)}<span>${esc(c.label)}</span></a>`).join('');
$('#menuBtn').innerHTML=icon('menu');$('#navClose').innerHTML=icon('x');$('#navContacts').innerHTML=contactLinks().map(([k,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${icon(k.toLowerCase())}${k}</a>`).join('');$('#searchBtn').innerHTML=icon('search');badge();
$('#footer').innerHTML=`<div class="f"><div><img src="media/logo-blanco.png" alt="Momina Lab"></div><div><h3>Tienda</h3>${CATS.map(c=>`<a href="#/catalogo?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
<div><h3>Momina Lab</h3><a href="#/como-comprar">Cómo comprar</a><a href="#/personalizados">Personalizados</a><a href="#/fabricacion">Cómo fabricamos</a><a href="#/contacto">Contacto</a></div>
<div><h3>Seguinos</h3>${contactLinks().map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a>`).join('')||'<span class="pending" style="color:#c4cbcd">Redes pendientes de completar</span>'}</div></div><div class="base">© ${new Date().getFullYear()} Momina Lab. Precios en pesos argentinos (ARS).</div>`;
addEventListener('hashchange',route);route();
})();
