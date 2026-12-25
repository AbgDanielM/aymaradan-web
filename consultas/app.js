{
const URL_='https://ogilfhowaqaaeessstyl.supabase.co',KEY='sb_publishable_S8lWtTS9DPnl3_Fcw9QG0w_vmX6xUsJ'; // clave publica: los permisos los controla la base de datos
const GOOGLE=true;
const WA='56978858456'; // WhatsApp Business, solo digitos con 56
const $=i=>document.getElementById(i),v=i=>$(i).value.trim(),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const M=[['Laboral','Despidos, sueldos, contratos'],['Civil','Deudas, contratos, herencias'],['Familia','Alimentos, visitas, divorcio'],['Inmobiliario','Compraventas, arriendos, títulos de propiedad'],['Otras materias','Indígena, administrativo u otro tema']];
const REG={
"Arica y Parinacota":"Arica,Camarones,General Lagos,Putre",
"Tarapacá":"Alto Hospicio,Camiña,Colchane,Huara,Iquique,Pica,Pozo Almonte",
"Antofagasta":"Antofagasta,Calama,María Elena,Mejillones,Ollagüe,San Pedro de Atacama,Sierra Gorda,Taltal,Tocopilla",
"Atacama":"Alto del Carmen,Caldera,Chañaral,Copiapó,Diego de Almagro,Freirina,Huasco,Tierra Amarilla,Vallenar",
"Coquimbo":"Andacollo,Canela,Combarbalá,Coquimbo,Illapel,La Higuera,La Serena,Los Vilos,Monte Patria,Ovalle,Paihuano,Punitaqui,Río Hurtado,Salamanca,Vicuña",
"Valparaíso":"Algarrobo,Cabildo,Calera,Calle Larga,Cartagena,Casablanca,Catemu,Concón,El Quisco,El Tabo,Hijuelas,Isla de Pascua,Juan Fernández,La Cruz,La Ligua,Limache,Llaillay,Los Andes,Nogales,Olmué,Panquehue,Papudo,Petorca,Puchuncaví,Putaendo,Quillota,Quilpué,Quintero,Rinconada,San Antonio,San Esteban,San Felipe,Santa María,Santo Domingo,Valparaíso,Villa Alemana,Viña del Mar,Zapallar",
"Metropolitana de Santiago":"Alhué,Buin,Calera de Tango,Cerrillos,Cerro Navia,Colina,Conchalí,Curacaví,El Bosque,El Monte,Estación Central,Huechuraba,Independencia,Isla de Maipo,La Cisterna,La Florida,La Granja,La Pintana,La Reina,Lampa,Las Condes,Lo Barnechea,Lo Espejo,Lo Prado,Macul,Maipú,María Pinto,Melipilla,Ñuñoa,Padre Hurtado,Paine,Pedro Aguirre Cerda,Peñaflor,Peñalolén,Pirque,Providencia,Pudahuel,Puente Alto,Quilicura,Quinta Normal,Recoleta,Renca,San Bernardo,San Joaquín,San José de Maipo,San Miguel,San Pedro,San Ramón,Santiago,Talagante,Tiltil,Vitacura",
"O’Higgins":"Chépica,Chimbarongo,Codegua,Coínco,Coltauco,Doñihue,Graneros,La Estrella,Las Cabras,Litueche,Lolol,Machalí,Malloa,Marchigüe,Mostazal,Nancagua,Navidad,Olivar,Palmilla,Paredones,Peralillo,Peumo,Pichidegua,Pichilemu,Placilla,Pumanque,Quinta de Tilcoco,Rancagua,Rengo,Requínoa,San Fernando,San Vicente,Santa Cruz",
"Maule":"Cauquenes,Chanco,Colbún,Constitución,Curepto,Curicó,Empedrado,Hualañé,Licantén,Linares,Longaví,Maule,Molina,Parral,Pelarco,Pelluhue,Pencahue,Rauco,Retiro,Río Claro,Romeral,Sagrada Familia,San Clemente,San Javier,San Rafael,Talca,Teno,Vichuquén,Villa Alegre,Yerbas Buenas",
"Ñuble":"Bulnes,Chillán,Chillán Viejo,Cobquecura,Coelemu,Coihueco,El Carmen,Ninhue,Ñiquén,Pemuco,Pinto,Portezuelo,Quillón,Quirihue,Ránquil,San Carlos,San Fabián,San Ignacio,San Nicolás,Treguaco,Yungay",
"Biobío":"Alto Biobío,Antuco,Arauco,Cabrero,Cañete,Chiguayante,Concepción,Contulmo,Coronel,Curanilahue,Florida,Hualpén,Hualqui,Laja,Lebu,Los Álamos,Los Ángeles,Lota,Mulchén,Nacimiento,Negrete,Penco,Quilaco,Quilleco,San Pedro de la Paz,San Rosendo,Santa Bárbara,Santa Juana,Talcahuano,Tirúa,Tomé,Tucapel,Yumbel",
"La Araucanía":"Angol,Carahue,Cholchol,Collipulli,Cunco,Curacautín,Curarrehue,Ercilla,Freire,Galvarino,Gorbea,Lautaro,Loncoche,Lonquimay,Los Sauces,Lumaco,Melipeuco,Nueva Imperial,Padre Las Casas,Perquenco,Pitrufquén,Pucón,Purén,Renaico,Saavedra,Temuco,Teodoro Schmidt,Toltén,Traiguén,Victoria,Vilcún,Villarrica",
"Los Ríos":"Corral,Futrono,La Unión,Lago Ranco,Lanco,Los Lagos,Máfil,Mariquina,Paillaco,Panguipulli,Río Bueno,Valdivia",
"Los Lagos":"Ancud,Calbuco,Castro,Chaitén,Chonchi,Cochamó,Curaco de Vélez,Dalcahue,Fresia,Frutillar,Futaleufú,Hualaihué,Llanquihue,Los Muermos,Maullín,Osorno,Palena,Puerto Montt,Puerto Octay,Puerto Varas,Puqueldón,Purranque,Puyehue,Queilén,Quellón,Quemchi,Quinchao,Río Negro,San Juan de la Costa,San Pablo",
"Aysén":"Aysén,Chile Chico,Cisnes,Cochrane,Coyhaique,Guaitecas,Lago Verde,O’Higgins,Río Ibáñez,Tortel",
"Magallanes y de la Antártica Chilena":"Antártica,Cabo de Hornos,Laguna Blanca,Natales,Porvenir,Primavera,Punta Arenas,Río Verde,San Gregorio,Timaukel,Torres del Paine"};
const TIPO={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
const ext=f=>f.name.split('.').pop().toLowerCase();
$('mat').innerHTML=M.map(([a,b],i)=>`<label><input type="radio" name="mat" id="m${i}" value="${a}"><b>${a}</b><small>${b}</small></label>`).join('');
$('region').innerHTML='<option value="">Elija su región</option>'+Object.keys(REG).map(r=>`<option>${r}</option>`).join('');
const comunas=()=>{const r=$('region').value;$('comuna').disabled=!r;$('comuna').innerHTML=`<option value="">${r?'Elija su comuna':'Primero elija su región'}</option>`+(r?REG[r].split(',').map(c=>`<option>${c}</option>`).join(''):'')};
const vista=()=>{$('urg').hidden=!$('psi').checked;$('vif').hidden=document.querySelector('[name=mat]:checked')?.value!=='Familia';$('cnt').textContent=$('relato').value.length};
const d=new Date();$('fecha').min=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
comunas();vista();$('region').onchange=comunas;$('form').oninput=vista;
const post=async(ruta,tipo,body,mas)=>{const k=sb&&(await sb.auth.getSession()).data.session?.access_token;return fetch(URL_+ruta,{method:'POST',headers:{apikey:KEY,'Content-Type':tipo,...(k?{Authorization:'Bearer '+k}:{}),...mas},body})};
const foto=f=>/^(jpe?g|png)$/.test(ext(f));
async function achicar(f){if(!foto(f)||f.size<400000)return f;
 try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);
  const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));return o&&o.size<f.size?new File([o],f.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):f}catch{return f}}
let sb=null,ses=null,previa=false,borrada=false;
const ESTADO={nueva:'En revisión',respondida:'Respondida',propuesta:'Respondida, con propuesta',pagada:'En atención',rechazada:'No fue posible tomarla'};
const waBtn=c=>WA?`<a class="wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Buenas tardes, ya recibí mi orientación en la página. Mi código es '+c+'.')}">Escribir por WhatsApp</a>`:'Escriba a abg.danielmamani@gmail.com.';
function verForm(){$('form').hidden=previa||!$('ok').hidden}
async function cuenta(){const q=$('cuenta');q.hidden=false;
 if(!ses){previa=false;verForm();q.innerHTML=(borrada?'<p class="warn" role="status"><b>Su cuenta fue eliminada.</b></p>':'')+'<p><b>¿Quiere ver la respuesta en esta página?</b> Entre con Google antes de escribir. También puede consultar sin cuenta.</p><button type="button" id="goo">Continuar con Google</button>';
  $('goo').onclick=()=>{try{sessionStorage.setItem('borrador',JSON.stringify(Object.fromEntries(CAMPOS.map(i=>[i,$(i).value]))))}catch{}sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/consultas/'}})};return}
 const {data,error}=await sb.from('consultas').select('carpeta,creada,materia,relato,estado,respuesta,servicio,monto,nombre,celular,region,comuna').eq('usuario',ses.user.id).order('creada',{ascending:false});
 const l=data||[],u=l[0];previa=l.some(c=>c.estado!=='rechazada');
 q.innerHTML=`<p>Sesión de <b>${E(ses.user.email)}</b></p>`+(error?'<p class="err">No se pudieron cargar sus consultas. Recargue la página.</p>':'')+(l.length?'<h2>Mis consultas</h2>':'')+l.map(c=>{const k=c.carpeta.slice(0,8).toUpperCase();return `<div class="caso"><b>${E(c.materia)}, ${new Date(c.creada).toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'}).replace(/-/g,'/')}</b> <small>Código ${k}</small><p class="st">${ESTADO[c.estado]}</p><details><summary>Lo que usted escribió</summary><p class="rel">${E(c.relato)}</p></details>`+(c.respuesta?`<h3>Respuesta del abogado</h3><p class="rel">${E(c.respuesta)}</p>`:c.estado==='nueva'?'<p>Recibirá la respuesta en un máximo de 2 días hábiles.</p>':'')+(c.monto?`<p><b>Propuesta:</b> ${E(c.servicio)}, $${Number(c.monto).toLocaleString('es-CL')}</p>`:'')+(c.respuesta?`<p class="warn">Su orientación gratis terminó. Si necesita que lo ayude con su caso, escríbame.<br><br>${waBtn(k)}</p>`:'')+'</div>'}).join('')+'<div class="row"><button type="button" id="salir">Cerrar sesión</button><button type="button" id="elc">Eliminar mi cuenta</button></div><div class="warn" id="elp" hidden><b>¿Eliminar su cuenta?</b><p>Se borrarán su cuenta, sus consultas, las respuestas y sus documentos. Solo se conservan los casos pagados, como respaldo del trabajo profesional. No se puede deshacer.</p><p class="err" id="ele" role="alert"></p><div class="row"><button type="button" id="els">Sí, eliminar</button><button type="button" id="eln">Cancelar</button></div></div>';
 $('salir').onclick=()=>sb.auth.signOut();
 $('elc').onclick=()=>{$('elp').hidden=false;$('elp').scrollIntoView({block:'center'})};$('eln').onclick=()=>{$('elp').hidden=true};
 $('els').onclick=async()=>{const b=$('els');b.disabled=true;b.textContent='Eliminando…';$('ele').textContent='';
  try{if(error)throw error;
   for(const c of l.filter(c=>c.estado!=='pagada')){const d=await sb.storage.from('documentos').list(c.carpeta);if(d.error)throw d.error;if(d.data.length){const q=await sb.storage.from('documentos').remove(d.data.map(x=>c.carpeta+'/'+x.name));if(q.error)throw q.error}}
   const z=await sb.rpc('eliminar_mi_cuenta');if(z.error)throw z.error;
   borrada=true;$('form').reset();comunas();vista();$('ok').hidden=true;await sb.auth.signOut({scope:'local'});ses=null;await cuenta();$('cuenta').scrollIntoView({block:'center'});
  }catch{$('ele').textContent='No se pudo eliminar. Intente de nuevo o escriba a abg.danielmamani@gmail.com.';b.disabled=false;b.textContent='Sí, eliminar'}};
 if(!$('correo').value)$('correo').value=ses.user.email;
 if(!$('nombre').value)$('nombre').value=u?.nombre||ses.user.user_metadata?.full_name||'';
 if(u&&!$('region').value){$('fono').value=u.celular||'';$('region').value=u.region;comunas();$('comuna').value=u.comuna}
 verForm()}
const CAMPOS=['contra','relato','nombre','correo','fono'];
if(GOOGLE){const t=document.createElement('script');t.src='panel/supabase.js?v=4ec3b7e8';t.onload=()=>{sb=supabase.createClient(URL_,KEY,{auth:{storageKey:'consultas-cliente',flowType:'pkce'}});
 try{const b=JSON.parse(sessionStorage.getItem('borrador'));sessionStorage.removeItem('borrador');if(b)CAMPOS.forEach(i=>{if(b[i])$(i).value=b[i]});vista()}catch{}
 let ult;const pon=s=>{const id=s?.user?.id??null;ses=s;if(id===ult)return;ult=id;setTimeout(cuenta)};
 sb.auth.onAuthStateChange((_,s)=>pon(s));sb.auth.getSession().then(({data})=>pon(data.session))};document.head.append(t)}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/consultas/sw.js',{scope:'/consultas/'}).catch(()=>{});
let carpeta=null,enviando=false;
$('form').onsubmit=async e=>{e.preventDefault();if(enviando||$('web').value)return;
 const m=document.querySelector('[name=mat]:checked'),fs=[...$('arch').files];
 document.querySelectorAll('.fe').forEach(x=>x.remove());document.querySelectorAll('.mal').forEach(x=>x.classList.remove('mal'));
 const bad=[[!m,'m0','Elija la materia de su consulta.'],[v('contra').length>200,'contra','El nombre de la otra parte es muy largo.'],[$('psi').checked&&!v('fecha'),'fecha','Indique la fecha del plazo o audiencia.'],[v('relato').length<20,'relato','Cuente un poco más sobre su caso, con al menos una frase completa.'],[fs.length>3,'arch','Puede adjuntar hasta 3 archivos.'],[fs.some(f=>!TIPO[ext(f)]),'arch','Solo se aceptan archivos PDF, Word (.docx), JPG o PNG.'],[fs.some(f=>f.size>(foto(f)?31457280:5242880)),'arch','Cada archivo puede pesar hasta 5 MB.'],[!v('nombre')||v('nombre').length>120,'nombre','Escriba su nombre.'],[!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('correo')),'correo','Escriba un correo válido.'],[v('fono').length>30,'fono','Revise su número de celular.'],[$('c3').checked&&!v('fono'),'fono','Escriba su celular para contactarle por WhatsApp.'],[!v('region'),'region','Elija su región.'],[!v('comuna'),'comuna','Elija su comuna.'],[!$('c1').checked,'c1','Debe marcar que entiende el alcance de la orientación.'],[!$('c2').checked,'c2','Debe autorizar el uso de sus datos para recibir la respuesta.']].filter(x=>x[0]);
 $('err').textContent=bad.length?`La consulta todavía no se envía: ${bad.length===1?'falta 1 dato':'faltan '+bad.length+' datos'}, marcado${bad.length===1?'':'s'} en rojo.`:'';
 if(bad.length){const cajas=bad.map(([,i,t])=>{const c=i==='m0'?$('mat'):$(i).closest('.chk,.f'),p=document.createElement('p');p.className='err fe';p.textContent=t;c.classList.add('mal');i==='m0'?c.before(p):c.after(p);return i==='m0'?p:c});$(bad[0][1]).focus({preventScroll:true});cajas[0].scrollIntoView({block:'center'});return}
 enviando=true;$('env').disabled=true;$('env').textContent='Enviando…';carpeta??=crypto.randomUUID();
 try{
  const r=await post('/rest/v1/consultas','application/json',JSON.stringify({carpeta,materia:m.value,contraparte:v('contra')||'No indicó',plazo:$('psi').checked?v('fecha'):null,relato:v('relato'),nombre:v('nombre'),correo:v('correo'),celular:v('fono')||null,whatsapp:$('c3').checked,region:v('region'),comuna:v('comuna'),acepta:true}),{Prefer:'return=minimal'});
  if(!r.ok&&r.status!==409){const t=await r.text();throw new Error(t.includes('limite de consultas')?'limite':t.includes('ya uso su orientacion')?'previa':'falla')}
  const mal=[];
  for(const [i,g] of fs.entries()){$('env').textContent=`Subiendo archivo ${i+1} de ${fs.length}…`;
   const f=await achicar(g);if(f.size>5242880){mal.push(g.name);continue}
   const n=`${i+1}-`+f.name.normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\w.-]+/g,'_').slice(-80);
   try{const u=await post(`/storage/v1/object/documentos/${carpeta}/${n}`,TIPO[ext(f)],f);if(!u.ok)mal.push(g.name)}catch{mal.push(g.name)}}
  const cod=carpeta.slice(0,8).toUpperCase(),ok=$('ok'),correo=v('correo');
  ok.innerHTML='<h2>Su consulta fue recibida</h2><p>Código: <b id="cod"></b></p><p>Le responderé a <b id="cor"></b> en un máximo de 2 días hábiles. Revise también la carpeta de spam.</p><p class="warn" id="mal" hidden></p><p>Si su plazo vence antes, busque ayuda presencial de inmediato.</p>';
  $('cod').textContent=cod;$('cor').textContent=correo;
  if(mal.length){$('mal').hidden=false;$('mal').textContent='No se pudieron subir estos archivos: '+mal.join(', ')+'. Envíelos a abg.danielmamani@gmail.com e indique su código.'}
  $('form').reset();comunas();vista();carpeta=null;$('form').hidden=true;ok.hidden=false;ok.focus();if(ses)await cuenta();ok.scrollIntoView();
 }catch(x){$('err').textContent=x.message==='previa'?'Ya usó su orientación gratis. Revise sus consultas al comienzo de la página.':x.message==='limite'?'Se alcanzó el máximo de consultas por ahora. Intente mañana o escriba a abg.danielmamani@gmail.com.':'No se pudo enviar. Su texto sigue aquí: intente de nuevo o escriba a abg.danielmamani@gmail.com.'}
 enviando=false;$('env').disabled=false;$('env').textContent='Enviar consulta gratis'};
}
