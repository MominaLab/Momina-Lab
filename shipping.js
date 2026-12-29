// Cálculo de envío. Lo usan la tienda y el servidor.
(root=>{
const ZONES=[['CABA',0],['Buenos Aires',0],['Córdoba',0],['Entre Ríos',0],['La Pampa',0],['Santa Fe',0],
['Catamarca',1],['Chaco',1],['Corrientes',1],['Formosa',1],['La Rioja',1],['Mendoza',1],['Misiones',1],['Neuquén',1],['Río Negro',1],['San Juan',1],['San Luis',1],['Santiago del Estero',1],['Tucumán',1],
['Chubut',2],['Jujuy',2],['Salta',2],['Santa Cruz',2],['Tierra del Fuego',2]];
const METHODS={coordinar:'Retiro o entrega a coordinar',sucursal:'Correo Argentino a sucursal',domicilio:'Correo Argentino a domicilio'};
// Devuelve el costo en ARS, 0 si se coordina, o null si hay que cotizarlo aparte.
function quote(cfg,items,products,method,province){
 if(method==='coordinar')return 0;
 const z=ZONES.find(x=>x[0]===province);if(!z||!cfg||!cfg.enabled)return null;
 const g=items.reduce((t,i)=>t+((products.find(p=>p.id===i.id)||{}).grams||cfg.defaultGrams)*i.qty,cfg.packagingGrams);
 const row=[...cfg.rates].sort((a,b)=>a.maxGrams-b.maxGrams).find(r=>g<=r.maxGrams);
 return row&&row[method]?row[method][z[1]]+(Number(cfg.margin)||0):null;
}
const api={ZONES,METHODS,quote};
if(typeof module!=='undefined')module.exports=api;else root.SHIP=api;
})(this);
