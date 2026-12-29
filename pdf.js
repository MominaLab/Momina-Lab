// PDF del pedido, sin librerías. Devuelve los bytes del archivo (Helvetica, A4).
(root=>{
const W=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const clean=s=>String(s??'').replace(/[\u00a0\u202f]/g,' ').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/[^\n\x20-\x7e\xa1-\xff]/g,'');
const width=(s,size)=>[...s].reduce((t,c)=>t+(W[c.normalize('NFD').charCodeAt(0)-32]||556),0)*size/1000;
function wrap(text,size,max){const out=[];for(const par of clean(text).split('\n')){let line='';for(let word of par.split(' ')){
 while(width(word,size)>max){let n=word.length-1;while(n>1&&width(word.slice(0,n),size)>max)n--;if(line){out.push(line);line=''}out.push(word.slice(0,n));word=word.slice(n)}
 const t=line?line+' '+word:word;if(width(t,size)>max){out.push(line);line=word}else line=t}out.push(line)}return out}
function orderPDF(o){
 const pages=[],links=[];let ops,y;const L=48,R=547;
 const page=()=>{ops=[];pages.push(ops);links.push([]);y=794};
 const esc=s=>s.replace(/[\\()]/g,'\\$&');
 const put=(s,x,size=10,bold=false,right=false)=>{s=clean(s);const w=width(s,size)*(bold?1.05:1);ops.push(`BT /F${bold?2:1} ${size} Tf ${(right?x-w:x).toFixed(1)} ${y.toFixed(1)} Td (${esc(s)}) Tj ET`)};
 const down=h=>{y-=h;if(y<60){page()}};
 const rule=()=>{ops.push(`0.6 w ${L} ${y} m ${R} ${y} l S`)};
 const para=(s,size=10,bold=false,x=L)=>{for(const l of wrap(s,size,R-x)){put(l,x,size,bold);down(size*1.45)}};
 page();
 put('MOMINA LAB',L,22,true);put('Pedido '+o.id,R,12,true,true);down(18);put('Impresión 3D',L,10);put(o.date,R,10,false,true);down(16);rule();down(24);
 para('Datos del cliente',12,true);down(2);
 para('Nombre: '+o.name);para('Contacto: '+o.contact);para('Entrega: '+o.delivery);
 if(o.address)para('Dirección: '+o.address);down(14);
 put('Cant.',L,10,true);put('Producto',L+40,10,true);put('Precio',460,10,true,true);put('Subtotal',R,10,true,true);down(7);rule();down(17);
 for(const i of o.items){const lines=wrap(i.name+(i.detail?' ('+i.detail+')':''),10,330);
  if(y-lines.length*14<60)page();put(String(i.qty),L,10);put(i.unit,460,10,false,true);put(i.total,R,10,false,true);for(const l of lines){put(l,L+40,10);down(14)}down(4)}
 rule();down(18);
 for(const [k,v,b] of o.totals){put(k,330,b?13:10,b);put(v,R,b?13:10,b,true);down(b?20:15)}
 if(o.message){down(10);para('Comentarios: '+o.message)}
 down(16);if(y<300)page();
 const P=o.pay||{};if(P.alias||P.cvu){para('Datos para pagar (Mercado Pago)',12,true);down(2);
  if(P.alias)para('Alias: '+P.alias,12,true);if(P.cvu)para('CVU: '+P.cvu);if(P.holder)para('Titular: '+P.holder);
  if(/^https:\/\//.test(P.link)){put('Link de pago: '+P.link,L,10);links[links.length-1].push([L,y-3,L+width('Link de pago: '+P.link,10),y+10,P.link]);down(15)}down(12)}
 para('Cómo completar tu compra',12,true);down(2);
 o.steps.forEach((s,i)=>para(`${i+1}. ${s}`));down(8);
 for(const c of o.contacts)para(c,10,true);
 down(14);para('Este documento es el detalle de tu pedido. No es una factura ni un comprobante de pago.',8);
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 const kids=[];
 for(const [pi,p] of pages.entries()){const c=p.join('\n'),n=objs.length+1;const an=links[pi].map(([a,b,d,e,u])=>`<< /Type /Annot /Subtype /Link /Rect [${a} ${b.toFixed(1)} ${d.toFixed(1)} ${e.toFixed(1)}] /Border [0 0 0] /A << /S /URI /URI (${clean(u).replace(/[\\()]/g,'\\$&')}) >> >>`).join(' ');kids.push(n+' 0 R');objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${n+1} 0 R${an?` /Annots [${an}]`:''} >>`,`<< /Length ${c.length} >>\nstream\n${c}\nendstream`)}
 objs[1]=`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
 let out='%PDF-1.4\n';const at=[];objs.forEach((b,i)=>{at.push(out.length);out+=`${i+1} 0 obj\n${b}\nendobj\n`});
 const x=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n${at.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
 return Uint8Array.from(out,c=>c.charCodeAt(0)&255);
}
if(typeof module!=='undefined')module.exports={orderPDF};else root.orderPDF=orderPDF;
})(this);
