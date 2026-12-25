{
const WA='56978858456'; // WhatsApp Business, solo digitos con 56
const sb=supabase.createClient('https://ogilfhowaqaaeessstyl.supabase.co','sb_publishable_S8lWtTS9DPnl3_Fcw9QG0w_vmX6xUsJ',{auth:{storage:sessionStorage}});
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const S={nueva:'Nueva',respondida:'Respondida gratis',propuesta:'Propuesta enviada',pagada:'Pagada',rechazada:'No aceptada'};
const cl=s=>s.split('-').reverse().join('/'),dia=s=>new Date(s).toLocaleString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).replace(/-/g,'/'),peso=n=>'$'+Number(n).toLocaleString('es-CL');
const COLS='id,carpeta,creada,materia,contraparte,plazo,nombre,correo,celular,whatsapp,region,comuna,estado,respuesta,servicio,monto,usuario,de_pago,voz';
let cs=[],f='todas',sel=null,refs=[];
const fallo=e=>{$('ge').textContent=e?'No se pudo completar: '+e.message:'';return !!e};
async function cargar(){const {data,error}=await sb.from('consultas').select(COLS).order('creada',{ascending:false});if(fallo(error))return;cs=data;refs=(await sb.rpc('panel_referidos')).data||[];if(!cs.some(c=>c.id===sel))sel=cs[0]?.id??null;ver()}
function lista(){
 $('filt').innerHTML=[['todas','Todas'],...Object.entries(S)].map(([k,v])=>`<button data-f="${k}" aria-pressed="${f===k}">${v} (${k==='todas'?cs.length:cs.filter(c=>c.estado===k).length})</button>`).join('');
 $('list').innerHTML=cs.filter(c=>f==='todas'||c.estado===f).map(c=>`<button class="it" data-id="${c.id}" aria-current="${c.id===sel}"><b>${E(c.nombre)}</b><small>${c.de_pago?'De pago · ':''}${c.voz?'Voz · ':''}${E(c.materia)} · ${E(c.comuna)} · ${dia(c.creada)}</small><small class="st">${S[c.estado]}</small>${c.plazo&&c.estado==='nueva'?`<small class="urg">Plazo: ${cl(c.plazo)}</small>`:''}</button>`).join('')||'<p>No hay consultas aquí.</p>'}
async function ver(){lista();const c=cs.find(x=>x.id===sel),d=$('det');if(!c){d.innerHTML='<p>Todavía no hay consultas.</p>';return}
 if(c.relato===undefined){d.innerHTML='<p>Abriendo…</p>';
  const [a,b]=await Promise.all([sb.from('consultas').select('relato').eq('id',c.id).single(),sb.storage.from('documentos').list(c.carpeta)]);
  if(fallo(a.error||b.error)){d.innerHTML='<p>No se pudo abrir el relato. Presiona Actualizar.</p>';return}
  c.relato=a.data.relato;c.docs=b.data.map(x=>x.name);c.au=null;const av=c.docs.find(n=>/^voz\./.test(n));if(av){const q=await sb.storage.from('documentos').createSignedUrl(c.carpeta+'/'+av,21600);c.au=q.data?.signedUrl||null}if(sel!==c.id)return}
 const prev=!c.usuario&&cs.some(x=>x.id<c.id&&x.correo.toLowerCase()===c.correo.toLowerCase());
 const rf=c.usuario&&refs.find(x=>x.usuario===c.usuario),rt=rf?(rf.correo?`<b>${E(rf.nombre||rf.correo)}</b>${rf.nombre?', '+E(rf.correo):''}`:rf.encontrado?'Alguien que eliminó su cuenta':'Escribió un correo que no tiene cuenta')+`<br>${rf.desde_app?'Se registró desde la app':'Se registró desde la página'}${rf.mismo_celular?'. <span class="urg">Ambos tienen el mismo celular</span>':''}`:'';
 let h=`<h2>${E(c.nombre)}</h2><dl><dt>Código</dt><dd>${c.carpeta.slice(0,8).toUpperCase()}</dd><dt>Materia</dt><dd>${E(c.materia)}</dd><dt>Contraparte</dt><dd><b>${E(c.contraparte)}</b></dd><dt>Plazo</dt><dd>${c.plazo?`<span class="urg">${cl(c.plazo)}</span>`:'No indicó'}</dd><dt>Comuna</dt><dd>${E(c.comuna)}, Región: ${E(c.region)}</dd><dt>Correo</dt><dd>${E(c.correo)}</dd><dt>Celular</dt><dd>${E(c.celular)||'No indicó'}</dd><dt>WhatsApp</dt><dd>${c.whatsapp?'Autorizó el contacto':'No autorizó el contacto'}</dd>${rt?`<dt>Recomendado por</dt><dd>${rt}</dd>`:''}</dl>`;
 if(c.de_pago&&c.estado==='nueva')h+='<p class="warn"><b>Es una consulta pagada.</b> Envía primero el precio. Cuando pague, márcala como pagada y aquí mismo escribes la respuesta.</p>';
 if(prev)h+='<p class="warn">Este correo ya usó su orientación gratis. Puedes pasar directo a una propuesta pagada.</p>';
 if(c.estado==='rechazada')h+='<p>No aceptaste esta consulta. Avísale a la persona por correo.</p>';
 else{h+=`<h3>${c.voz?'De qué se trata':'Relato'}</h3><p class="rel">${E(c.relato)}</p>`;if(c.voz)h+=`<h3>Mensaje de voz (${Math.floor(c.voz/60)}:${String(c.voz%60).padStart(2,'0')})</h3>`+(c.au?`<audio controls preload="metadata" id="au" src="${E(c.au)}"></audio>`:'<p class="warn">El audio no está disponible. Presiona Actualizar; si sigue igual, pídele a la persona que lo cuente por escrito.</p>');if(c.docs.length)h+='<h3>Archivos</h3><div class="row">'+c.docs.filter(n=>!/^voz\./.test(n)).map(n=>`<button data-a="doc" data-n="${E(n)}">${E(n)}</button>`).join('')+'</div><p id="link"></p><button data-a="bd1">Borrar solo los archivos</button><div id="cbd" class="warn" hidden><b>Se borrarán los documentos y el audio, y se conservará el texto. No se puede deshacer.</b><div class="row"><button data-a="bd2">Sí, borrar archivos</button><button data-a="bd0">Cancelar</button></div></div>';
  if(!c.respuesta&&(c.de_pago?c.estado==='pagada':!c.monto))h+=`<h3><label for="resp">${c.de_pago?'Tu respuesta':'Tu orientación gratis'}</label></h3><textarea id="resp" rows="9"></textarea><p class="err" id="e1" role="alert"></p><div class="row"><button class="p" data-a="resp">Enviar respuesta</button><button data-a="base">Usar texto base</button>${c.de_pago?'':'<button data-a="rech">No aceptar</button>'}</div><small>${c.usuario?'Tiene cuenta: leerá la respuesta en la página y le llegará un correo de aviso.':'No tiene cuenta: la respuesta le llegará completa por correo. El saludo con su nombre y tu firma se agregan solos.'} Revísala antes, porque no se puede deshacer.</small>`;
  else if(c.respuesta)h+=`<h3>Respuesta enviada</h3><p class="rel">${E(c.respuesta)}</p><div class="row"><button data-a="copiar">Copiar respuesta</button><a href="mailto:${encodeURIComponent(c.correo)}?subject=${encodeURIComponent('Respuesta a su consulta '+c.carpeta.slice(0,8).toUpperCase())}">Abrir un correo nuevo</a></div>`;
  if(c.monto)h+=`<h3>Propuesta pagada</h3><p>${E(c.servicio)}: <b>${peso(c.monto)}</b></p>`+(c.estado==='propuesta'?'<div class="row"><button class="p" data-a="pago">Marcar como pagada</button></div>':'<p class="st">Pagada. Recuerda emitir la boleta de honorarios.</p>');
  else if(c.respuesta||prev||c.de_pago)h+='<h3>Proponer atención pagada</h3><div class="two"><div class="f"><label for="ser">Servicio</label><input id="ser"></div><div class="f"><label for="mon">Precio en pesos</label><input id="mon" type="number" min="1" step="1" inputmode="numeric"></div></div><p class="err" id="e2" role="alert"></p><button class="p" data-a="prop">Enviar propuesta</button>'+(c.de_pago&&!c.respuesta?' <button data-a="rech">No aceptar</button>':'')}
 h+='<h3>Eliminar</h3><button data-a="el1">Eliminar esta consulta</button><div id="conf" class="warn" hidden><b>Se borrarán la consulta y sus documentos. No se puede deshacer.</b><div class="row"><button data-a="el2">Sí, eliminar</button><button data-a="el0">Cancelar</button></div></div>';
 d.innerHTML=h;const au=$('au');if(au)au.onloadedmetadata=()=>{if(au.duration===Infinity){au.ontimeupdate=()=>{au.ontimeupdate=null;au.currentTime=0};au.currentTime=1e7}}}
async function guardar(c,x){const {data,error}=await sb.from('consultas').update(x).eq('id',c.id).select('id');if(fallo(error||(!data.length&&{message:'no se guardó el cambio'})))return;Object.assign(c,x);await ver()}
$('filt').onclick=e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;lista()}};
$('list').onclick=e=>{const b=e.target.closest('[data-id]');if(b){sel=+b.dataset.id;ver();if(innerWidth<=760)$('det').scrollIntoView()}};
$('det').onclick=async e=>{const t=e.target,a=t.dataset.a,c=cs.find(x=>x.id===sel);if(!a||!c)return;
 if(a==='bd1'||a==='bd0'){$('cbd').hidden=a==='bd0';return}
 if(a==='el1'||a==='el0'){$('conf').hidden=a==='el0';return}
 if(a==='base'){const r=$('resp');if(!r.value.trim())r.value='Junto con saludar, y de acuerdo con los antecedentes que usted indica, le comento lo siguiente:\n\n\n\nEsta orientación es general y se basa solo en lo que usted relató. No constituye patrocinio ni representación.';r.focus();return}
 if(a==='copiar'){try{await navigator.clipboard.writeText(c.respuesta+(WA&&!c.de_pago?'\n\nCon esto respondo su consulta gratuita. Si desea que continúe con su caso, puede contactarme por WhatsApp: https://wa.me/'+WA:''));t.textContent='Copiada'}catch{t.textContent='Selecciona el texto y cópialo'}return}
 let x;
 if(a==='resp'){const v=$('resp').value.trim();if(!v){$('e1').textContent='Escribe la respuesta antes de enviarla.';return}x=c.de_pago?{respuesta:v}:{respuesta:v,estado:'respondida'}}
 if(a==='prop'){const s=$('ser').value.trim(),m=+$('mon').value;if(!s||!Number.isInteger(m)||m<1){$('e2').textContent='Indica el servicio y el precio.';return}x={servicio:s,monto:m,estado:'propuesta'}}
 if(a==='rech')x={estado:'rechazada'};if(a==='pago')x={estado:'pagada'};
 t.disabled=true;
 if(x)await guardar(c,x);
 if(a==='doc'){const {data,error}=await sb.storage.from('documentos').createSignedUrl(c.carpeta+'/'+t.dataset.n,300,{download:true});if(!fallo(error)){const l=document.createElement('a');l.href=data.signedUrl;l.textContent='Descargar '+t.dataset.n;$('link').replaceChildren(l)}}
 if(a==='bd2'){const {error}=await sb.storage.from('documentos').remove(c.docs.map(n=>c.carpeta+'/'+n));if(!fallo(error)){c.docs=[];c.au=null;await ver()}}
 if(a==='el2'){const {data:q,error:e0}=await sb.storage.from('documentos').list(c.carpeta);let er=e0;if(!er&&q.length)er=(await sb.storage.from('documentos').remove(q.map(n=>c.carpeta+'/'+n.name))).error;if(!er)er=(await sb.from('consultas').delete().eq('id',c.id)).error;if(!fallo(er)){sel=null;await cargar()}}
 t.disabled=false};
$('act').onclick=cargar;$('sal').onclick=()=>sb.auth.signOut();
$('login').onsubmit=async e=>{e.preventDefault();$('le').textContent='';const {error}=await sb.auth.signInWithPassword({email:$('u').value.trim(),password:$('p').value});$('p').value='';if(error)$('le').textContent='No se pudo entrar. Revisa el correo y la contraseña.'};
let dentro=null;const estado=s=>{if(dentro===!!s)return;dentro=!!s;$('login').hidden=dentro;$('app').hidden=!dentro;if(dentro)setTimeout(cargar);else{cs=[];sel=null;$('list').innerHTML=$('det').innerHTML=''}};
sb.auth.onAuthStateChange((_,s)=>estado(s));sb.auth.getSession().then(({data})=>estado(data.session));
}
