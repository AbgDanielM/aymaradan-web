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
"Magallanes y de la Antártica Chilena":"Antártica,Cabo de Hornos,Laguna Blanca,Natales,Porvenir,Primavera,Punta Arenas,Río Verde,San Gregorio,Timaukel,Torres del Paine"};// Mensaje de voz: hasta 4 minutos, con contador en vivo. El audio queda en el equipo hasta que se envia
const VMAX=240,VT=['audio/mp4;codecs=mp4a.40.2','audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'],VOK=!!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
let rec=null,vb=null,vseg=0,vurl='',vac=0,vini=0,vt=0,vlock=null,vfin=false; // grabador, audio listo, segundos, tiempo acumulado, inicio del tramo
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),vozOn=()=>VOK&&$('pvo').checked,vtot=()=>vac+(rec?.state==='recording'?(performance.now()-vini)/1000:0);
const largo=a=>{a.onloadedmetadata=()=>{if(a.duration===Infinity){a.ontimeupdate=()=>{a.ontimeupdate=null;a.currentTime=0};a.currentTime=1e7}}}; // algunos audios no traen su duracion
const sinError=c=>{if(!c)return;c.classList.remove('mal');if(c.nextElementSibling?.matches('.fe'))c.nextElementSibling.remove()};
function vPinta(){sinError($('vz').closest('.f'));const e=rec?rec.state:vb?'listo':'nada';
 $('vz').innerHTML=e==='nada'?'<button type="button" class="p" data-v="ini">Empezar a grabar</button><p class="err" id="ve" role="alert"></p><small>Puede hablar hasta 4 minutos, pausar y escucharse antes de enviar.</small>':
 e==='listo'?`<p role="status"><b>Su mensaje está listo: ${mmss(vseg)}</b>${vfin?' Llegó al máximo de 4 minutos. Escúchelo para ver si alcanzó a decir todo.':''}</p><audio controls id="va" src="${vurl}"></audio><button type="button" data-v="otra">Borrar y grabar de nuevo</button>`:
 `<div class="vh"><i class="${e}"></i><b id="vn">0:00</b><span>de 4:00</span></div><div class="vl" id="vl" role="progressbar" aria-label="Tiempo grabado" aria-valuemin="0" aria-valuemax="240"><i></i></div><div class="vm" aria-hidden="true"><span>0</span><span>1 min</span><span>2 min</span><span>3 min</span><span>4 min</span></div><p id="vq"></p><p id="vs" class="vs" role="status"></p><div class="row"><button type="button" data-v="pau">${e==='paused'?'Continuar':'Pausar'}</button><button type="button" class="p" data-v="fin">Terminar</button></div>`;
 if($('va'))largo($('va'));vTic()}
function vTic(){const b=$('vl');if(!b)return;const s=Math.min(VMAX,vtot()),q=VMAX-Math.floor(s),av=q<=30;
 $('vn').textContent=mmss(s);b.firstChild.style.width=s/VMAX*100+'%';b.setAttribute('aria-valuenow',Math.floor(s));b.setAttribute('aria-valuetext',mmss(s)+' de 4:00');b.classList.toggle('fin',av);$('vn').classList.toggle('fin',av&&rec?.state==='recording');
 $('vq').textContent=(rec?.state==='paused'?'En pausa. ':'')+'Le quedan '+mmss(q)+'.';const t=av?'Queda poco tiempo: vaya cerrando su mensaje.':'';if($('vs').textContent!==t)$('vs').textContent=t;
 if(s>=VMAX&&rec&&rec.state!=='inactive'){vfin=true;vStop()}}
function vStop(){if(!rec||rec.state==='inactive')return;vac=vtot();rec.stop()}
function vBorra(){if(rec){rec.onstop=null;rec.stream.getTracks().forEach(t=>t.stop());if(rec.state!=='inactive')rec.stop();rec=null}clearInterval(vt);vlock?.release().catch(()=>{});vlock=null;if(vurl)URL.revokeObjectURL(vurl);vb=null;vurl='';vseg=vac=0;vfin=false;vPinta()}
async function vIni(){let m;try{m=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(x){$('ve').textContent=x.name==='NotAllowedError'?'No hay permiso para usar el micrófono. Permítalo en los ajustes de la app o del navegador, o escriba su caso.':'No se encontró un micrófono disponible. Puede escribir su caso.';return}
 if(!vozOn()||rec){m.getTracks().forEach(t=>t.stop());return}
 const tp=VT.find(t=>MediaRecorder.isTypeSupported(t)),tr=[],r=new MediaRecorder(m,{...(tp?{mimeType:tp}:{}),audioBitsPerSecond:48000});rec=r;vac=0;vfin=false;
 r.ondataavailable=e=>{if(e.data.size)tr.push(e.data)};
 m.getTracks()[0].onended=vStop; // el celular corto el microfono (por ejemplo, entro una llamada): se conserva lo grabado
 r.onstop=()=>{m.getTracks().forEach(t=>t.stop());clearInterval(vt);vlock?.release().catch(()=>{});vlock=null;rec=null;vseg=Math.min(VMAX,Math.max(1,Math.round(vac)));vb=new Blob(tr,{type:(r.mimeType||tp||'audio/webm').split(';')[0]});
  if(vac<2||!vb.size){vBorra();$('ve').textContent='La grabación quedó muy corta. Intente de nuevo.';return}
  vurl=URL.createObjectURL(vb);vPinta();$('va').focus()};
 r.start(1000);vini=performance.now();vPinta();vt=setInterval(vTic,200);navigator.wakeLock?.request('screen').then(l=>{rec?vlock=l:l.release()}).catch(()=>{})}
function uiVoz(){$('form').addEventListener('input',e=>sinError(e.target.closest('.chk,.f')));if(!VOK){$('vop').hidden=true;return}vPinta();
 $('vz').onclick=e=>{const a=e.target.closest('[data-v]')?.dataset.v;if(!a)return;
  if(a==='ini'){e.target.disabled=true;vIni().finally(()=>{const b=document.querySelector('[data-v=ini]');if(b)b.disabled=false})}
  if(a==='fin')vStop();if(a==='otra')vBorra();
  if(a==='pau'){if(rec.state==='recording'){vac=vtot();rec.pause()}else{vini=performance.now();rec.resume()}vPinta();document.querySelector('[data-v=pau]').focus()}}}
const vozArch=()=>new File([vb],'voz.'+({'audio/mp4':'m4a','audio/ogg':'ogg'}[vb.type]||'webm'),{type:vb.type});
async function subirVoz(c,f){for(let i=0;i<3;i++){try{const u=await post(`/storage/v1/object/documentos/${c}/${f.name}`,f.type,f);if(u.ok||/Duplicate|already exists/i.test(await u.text()))return true}catch{}await new Promise(r=>setTimeout(r,1500*(i+1)))}return false}

const TIPO={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
const ext=f=>f.name.split('.').pop().toLowerCase();
$('mat').innerHTML=M.map(([a,b],i)=>`<label><input type="radio" name="mat" id="m${i}" value="${a}"><b>${a}</b><small>${b}</small></label>`).join('');
$('region').innerHTML='<option value="">Elija su región</option>'+Object.keys(REG).map(r=>`<option>${r}</option>`).join('');
const comunas=()=>{const r=$('region').value;$('comuna').disabled=!r;$('comuna').innerHTML=`<option value="">${r?'Elija su comuna':'Primero elija su región'}</option>`+(r?REG[r].split(',').map(c=>`<option>${c}</option>`).join(''):'')};
const vista=()=>{$('urg').hidden=!$('psi').checked;$('vif').hidden=document.querySelector('[name=mat]:checked')?.value!=='Familia';$('cnt').textContent=$('relato').value.length;const z=vozOn();$('vcaja').hidden=!z;$('rcaja').hidden=z;if(!z&&rec)vStop()};
const d=new Date();$('fecha').min=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
comunas();vista();$('region').onchange=comunas;$('form').oninput=vista;
const post=async(ruta,tipo,body,mas)=>{const k=sb&&(await sb.auth.getSession()).data.session?.access_token;return fetch(URL_+ruta,{method:'POST',headers:{apikey:KEY,'Content-Type':tipo,...(k?{Authorization:'Bearer '+k}:{}),...mas},body})};
const foto=f=>/^(jpe?g|png)$/.test(ext(f));
async function achicar(f){if(!foto(f)||f.size<400000)return f;
 try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);
  const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));return o&&o.size<f.size?new File([o],f.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):f}catch{return f}}
let carpeta=null,enviando=false,sb=null,ses=null,previa=false,borrada=false;
const ESTADO={nueva:'En revisión',respondida:'Respondida',propuesta:'Respondida, con propuesta',pagada:'En atención',rechazada:'No fue posible tomarla'};
const waBtn=(c,m='ya recibí mi orientación en la página')=>WA?`<a class="wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Buenas tardes, '+m+'. Mi código es '+c+'.')}">Escribir por WhatsApp</a><small class="pz">Respondo los mensajes en un máximo de 1 día hábil.</small>`:'Escriba a abg.danielmamani@gmail.com.';
// Guias: cada una {id, titulo, materia, resumen, pasos:[[titulo, texto o lista]], ojo, fuentes:[[nombre, enlace]], revisada:'dd/mm/aaaa'}
// Sueldo minimo (18 a 65 años). Se reajusta en enero de 2027: cambiar los tres datos juntos (IMM65: menores de 18 y mayores de 65)
const IMM=553553,IMM65=412938,IMM_F='vigente hasta el 31/12/2026. En enero de 2027 se reajusta, y estos montos también';
const im=p=>'$'+Math.round(IMM*p/100).toString().replace(/\B(?=(\d{3})+$)/g,'.');
const GUIAS=[{id:'cambio-de-nombre',titulo:'Cambiar mi nombre o apellido',materia:'Civil · 1 minuto de lectura',
 resumen:'Se puede, pero solo una vez en la vida.',
 pasos:[
  ['¿Solo quiere invertir sus apellidos?','Si tiene 18 años o más, pida hora en el Registro Civil y vaya con su cédula. No necesita abogado. Solo paga la publicación en el Diario Oficial y sus documentos nuevos. Le responden en unos 45 días hábiles.'],
  ['¿Quiere otro cambio? Vea si tiene un motivo',['Su nombre o apellido es ridículo o le perjudica.','Hace más de 5 años que le conocen por otro nombre.','No es de origen español y quiere traducirlo, o es muy difícil de pronunciar o escribir.','Quiere usar un apellido de sus padres o abuelos.','Tiene un solo apellido, o los dos iguales, en ciertos casos de filiación.']],
  ['Presente la solicitud con un abogado','Se hace en el juzgado civil de su domicilio. Reúna documentos y testigos que respalden su motivo.'],
  ['Espere 30 días','El aviso se publica gratis en el Diario Oficial. En ese plazo alguien puede oponerse. Después decide el juez.'],
  ['Renueve sus documentos','El cambio vale desde que el Registro Civil hace la nueva inscripción.'],
  ['¿Y mis hijos?','El cambio de apellido alcanza a sus hijos menores de edad. Si solo invierte el orden, los de 14 a 17 años deben dar su consentimiento.']],
 ojo:'No se autoriza si está formalizado, tiene una orden de detención pendiente o una condena grave. Si ya cumplió la pena y pasaron más de 10 años de la condena, puede pedirlo ante el juez. Con condena por delitos sexuales no se autoriza nunca.',
 fuentes:[['Ley 17.344','https://www.bcn.cl/leychile/navegar?idNorma=172986'],['Ley 21.334','https://www.bcn.cl/leychile/navegar?idNorma=1159523'],['ChileAtiende','https://www.chileatiende.gob.cl/fichas/101820'],['Ley Fácil, BCN','https://www.bcn.cl/portal/leyfacil']],revisada:'25/12/2026'},
{id:'divorcio',titulo:'Divorciarse',materia:'Familia · 1 minuto de lectura',
 resumen:'Lo que más importa es cuánto tiempo llevan separados y cómo lo prueba.',
 pasos:[
  ['Vea cuál es su caso',['Los dos están de acuerdo: más de 1 año separados.','Solo uno quiere: al menos 3 años separados.','Hubo una falta muy grave del otro, como violencia: no hay que esperar.']],
  ['Deje constancia de la separación','Firmen un acta en el Registro Civil o ante notario. Desde esa fecha se cuenta el plazo. Si el otro no quiere firmar, puede hacerlo usted, pero el plazo corre desde que se le notifica judicialmente.'],
  ['Acuerden lo importante','Pensión de alimentos, con quién viven los hijos, las visitas y los bienes. Si hay desacuerdo sobre los hijos o la pensión, primero deben ir a mediación.'],
  ['Presente la demanda con un abogado','Se hace en el Juzgado de Familia. El tribunal no cobra.'],
  ['Pregunte por la compensación económica','Puede corresponderle si dejó de trabajar, o trabajó menos, por cuidar a los hijos o la casa. Debe pedirse en el mismo juicio.']],
 ojo:'Con el divorcio se pierden la herencia y la pensión entre los cónyuges. Los derechos de los hijos no cambian. Si pide el divorcio sin acuerdo y dejó de pagar alimentos pudiendo hacerlo, pueden rechazarlo.',
 fuentes:[['Ley 19.947','https://www.bcn.cl/leychile/navegar?idNorma=225128'],['Ley Fácil, BCN','https://www.bcn.cl/portal/leyfacil']],revisada:'25/12/2026'},
{id:'pension-de-alimentos',calc:['Calcular la pensión','#pension'],titulo:'Pensión de alimentos',materia:'Familia · 1 minuto de lectura',
 resumen:'Es el dinero que el padre o la madre debe pagar cada mes para mantener a sus hijos.',
 pasos:[
  ['Si quien paga gana el sueldo mínimo','El sueldo mínimo bruto es de '+im(100)+'. Con ese sueldo, esto es lo que corresponde, en general, por hijos menores de edad:',[['Hijos','Por cada uno','Total al mes'],['1 hijo',im(40),im(40)],['2 hijos',im(25),im(50)]]],
  ['¿Por qué con 1 hijo es '+im(40)+'?','Porque la ley fija como mínimo el 40% del sueldo mínimo.'],
  ['¿Por qué con 2 hijos es '+im(50)+'?','Porque es la mitad de '+im(100)+'. La pensión total no debe pasar de la mitad de lo que gana, salvo razones especiales.'],
  ['¿Y si gana más?','Con 1 hijo, el mínimo es '+im(40)+'. Con 2, es '+im(30)+' por cada uno, siempre que el total no pase de la mitad de lo que gana. El juez puede fijar más, según los gastos de los hijos y sus ingresos.'],
  ['¿Y si no tiene trabajo?','Igual debe pagar, pero puede pedirle al juez que rebaje el monto.'],
  ['¿Hasta qué edad?','Hasta los 21 años, o hasta los 28 si estudia una profesión u oficio.'],
  ['Primero, mediación','Es obligatoria antes de demandar. Si llegan a acuerdo, el tribunal debe aprobarlo para poder exigirlo.'],
  ['Si no hay acuerdo, demande','Se hace en el Juzgado de Familia, con un abogado. Lleve el certificado de nacimiento, las boletas de gastos y lo que sepa de sus ingresos. Puede haber una pensión provisoria desde el comienzo.'],
  ['¿Y si no paga?','El juez puede ordenar arresto, prohibirle salir del país o sacar la deuda de sus cuentas bancarias. También puede quedar en el Registro de Deudores.']],
 ojo:'El sueldo mínimo de '+im(100)+' está '+IMM_F+'.',
 fuentes:[['Ley 14.908, artículos 3 y 7','https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8720734'],['Ley 21.830, sueldo mínimo','https://www.bcn.cl/leychile/navegar?idNorma=1225354'],['Ley Fácil, BCN','https://www.bcn.cl/portal/leyfacil']],revisada:'25/12/2026'}];
function pintarGuias(){
 const id=location.hash.startsWith('#guia/')?location.hash.slice(6):null,g=GUIAS.find(x=>x.id===id);
 $('gt').textContent=g?g.titulo:'Guías en palabras simples';
 $('gc').innerHTML=g?`<p><a href="#guias">Ver todas las guías</a></p><p>${E(g.resumen)}</p>${g.calc?`<p><a class="bt" href="${g.calc[1]}">${E(g.calc[0])}</a></p>`:''}<ol class="pasos">${g.pasos.map(([t,x,b])=>`<li><b>${E(t)}</b>${Array.isArray(x)?`<ul>${x.map(y=>`<li>${E(y)}</li>`).join('')}</ul>`:`<p>${E(x)}</p>`}${b?`<table class="tg">${b.map((f,i)=>`<tr>${f.map((c,j)=>i&&j?`<td>${E(c)}</td>`:`<th scope="${i?'row':'col'}">${E(c)}</th>`).join('')}</tr>`).join('')}</table>`:''}</li>`).join('')}</ol>${g.ojo?`<p class="warn"><b>Tenga en cuenta.</b> ${E(g.ojo)}</p>`:''}<p><small>Fuentes: ${g.fuentes.map(([t,u])=>`<a href="${E(u)}" target="_blank" rel="noopener">${E(t)}</a>`).join(', ')}. Revisada el ${E(g.revisada)}. Es información general y no reemplaza la revisión de su caso.</small></p><div class="cta"><p>¿Su situación es distinta o tiene dudas?</p><a class="bt" href="#nueva">Hacer una consulta</a></div>`
 :'<p>Trámites y derechos explicados paso a paso, sin lenguaje difícil.</p>'+(GUIAS.length?GUIAS.map(x=>`<a class="guia" href="#guia/${x.id}"><b>${E(x.titulo)}</b><small>${E(x.materia)}</small></a>`).join(''):`<div class="cta"><h2>Próximamente</h2><p>Mientras tanto, puede preguntar por su caso. Tiene una consulta gratis al mes.</p><a class="bt" href="#nueva">Hacer una consulta</a></div>`)}
// Avisos en el celular, solo para clientes con cuenta
const PUEDE='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
let avE=PUEDE?'off':'no'; // no, off, on, negado
const reg=()=>navigator.serviceWorker.ready;
async function verAvisos(){if(!PUEDE)return;
 if(Notification.permission==='denied'){avE='negado';return}
 const s=ses&&await (await reg()).pushManager.getSubscription();avE='off';
 if(s&&Notification.permission==='granted'){const {error}=await sb.rpc('guardar_push',{e:s.endpoint});if(!error)avE='on'}}
async function activar(){
 if(await Notification.requestPermission()!=='granted'){await verAvisos();return}
 const r=await fetch(URL_+'/functions/v1/avisar',{headers:{apikey:KEY}});if(!r.ok)throw 0;
 const k=(await r.json()).publica,b=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),m=(await reg()).pushManager;
 const v=await m.getSubscription();if(v)await v.unsubscribe();
 const s=await m.subscribe({userVisibleOnly:true,applicationServerKey:b}),{error}=await sb.rpc('guardar_push',{e:s.endpoint});
 if(error){await s.unsubscribe();throw error}avE='on'}
async function apagar(){if(!PUEDE)return;const s=await (await reg()).pushManager.getSubscription();if(s){await sb.rpc('borrar_push',{e:s.endpoint});await s.unsubscribe()}avE='off'}
const cajaAvisos=perfil=>avE==='off'?`<p>Reciba un aviso en este equipo cuando el abogado responda y cuando tenga otra consulta gratis.</p><button type="button" data-av="1">Activar avisos</button><p class="err" role="alert"></p>`:
 avE==='on'?(perfil?'<p>Activados en este equipo. Le llegará un aviso cuando el abogado responda y cuando tenga otra consulta gratis.</p><button type="button" data-av="0">Desactivar avisos</button><p class="err" role="alert"></p>':'<p role="status">Avisos activados: le llegará uno a este equipo cuando el abogado responda.</p>'):
 !perfil?'':avE==='negado'?'<p>Los avisos están bloqueados en este equipo. Para recibirlos, permítalos en los ajustes de notificaciones de la app o del navegador.</p>':'<p>Este navegador no permite avisos. En iPhone, agregue la página a la pantalla de inicio y ábrala desde ahí. La respuesta también le llega por correo.</p>';
document.addEventListener('click',async e=>{const b=e.target.closest('[data-av]');if(!b)return;b.disabled=true;
 try{b.dataset.av==='1'?await activar():await apagar();pintar()}catch{b.disabled=false;b.nextElementSibling.textContent='No se pudo cambiar. Intente de nuevo.'}});
// Calculadora de finiquito. Reglas: Codigo del Trabajo arts. 67, 73, 159, 161, 162, 163, 172; Ley 19.728 art. 13
const DIA=864e5;let UFS=[['2026-11-30',41439.89],['2026-12-31',41678.5]]; // Respaldo: la tabla uf de la base se actualiza sola cada dia
// Art. 172: UF del ultimo dia del mes anterior al pago. Se paga despues del termino, y no antes de hoy
const ufPara=(fin,hoy)=>{const p=new Date(Math.max(+mas(fd(fin),1),+fd(hoy))),k=new Date(Date.UTC(p.getUTCFullYear(),p.getUTCMonth(),0)).toISOString().slice(0,10),L=[...UFS].sort((a,b)=>a[0]<b[0]?-1:1);return L.filter(x=>x[0]<=k).pop()||L[0]};
const ufTraer=()=>fetch(URL_+'/rest/v1/uf?select=dia,valor&order=dia.desc&limit=24',{headers:{apikey:KEY}}).then(r=>r.ok?r.json():[]).then(j=>{if(j.length)UFS=j.map(x=>[x.dia,+x.valor])}).catch(()=>{});
const fd=s=>{const [a,m,d]=s.split('-').map(Number);return new Date(Date.UTC(a,m-1,d))},mas=(f,n)=>new Date(+f+n*DIA);
const diff=(a,b)=>{let m=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();const en=k=>{const t=a.getUTCMonth()+k,u=new Date(Date.UTC(a.getUTCFullYear(),t+1,0)).getUTCDate();return new Date(Date.UTC(a.getUTCFullYear(),t,Math.min(a.getUTCDate(),u)))};if(en(m)>b)m--;return {m,d:Math.round((b-en(m))/DIA),desde:en(m-m%12)}};
function feriados(y){const D=(m,d)=>new Date(Date.UTC(y,m-1,d)),L=[D(1,1),D(5,1),D(5,21),D(7,16),D(8,15),D(9,18),D(9,19),D(11,1),D(12,8),D(12,25)];
 const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,p=D((h+l-7*m+114)/31|0,(h+l-7*m+114)%31+1);L.push(mas(p,-2),mas(p,-1));
 L.push(D(6,{2026:21,2027:21,2028:20,2029:20,2030:21}[y]||21)); // Pueblos indigenas: solsticio
 for(const x of [D(6,29),D(10,12)]){const w=x.getUTCDay();L.push(mas(x,w>=2&&w<=4?1-w:w===5?3:0))}
 const r=D(10,31),w=r.getUTCDay();L.push(mas(r,w===2?-4:w===3?2:0));
 if(D(1,2).getUTCDay()===1)L.push(D(1,2));if([1,5].includes(D(9,17).getUTCDay()))L.push(D(9,17));if(D(9,20).getUTCDay()===5)L.push(D(9,20));return new Set(L.map(Number))}
function corridos(fin,h){let c=0,x=mas(fin,1),y=0,F;h=Math.round(h*1e4)/1e4;while(h>1e-6){if(y!==x.getUTCFullYear())F=feriados(y=x.getUTCFullYear());const w=x.getUTCDay();if(w===0||w===6||F.has(+x))c++;else{const t=Math.min(1,h);c+=t;h-=t}x=mas(x,1)}return Math.round(c*1e4)/1e4}
function finiquito(o){ // o: tipo, causa, ini, fin, sueldo, aviso, pend, extremo, pagado, afc, uf
 const ini=fd(o.ini),fin=fd(o.fin),t=diff(ini,mas(fin,1)),L=[],N=[],base=Math.min(o.sueldo,90*o.uf);let ind=0;
 const usaBase=()=>{if(o.sueldo>base&&!N.some(x=>x.startsWith('Se aplicó')))N.push(`Se aplicó el tope legal de 90 UF para las indemnizaciones, con la UF del ${o.ufd} ($${num(o.uf)}).`)};
 if(!o.pagado){const pri=new Date(Date.UTC(fin.getUTCFullYear(),fin.getUTCMonth(),1)),ult=mas(fin,1).getUTCDate()===1,n=ini>pri?Math.round((fin-ini)/DIA)+1:ult?30:Math.min(30,fin.getUTCDate());L.push([`Días trabajados del último mes (${n})`,o.sueldo/30*n])}
 const r=diff(t.desde,mas(fin,1)),an=o.extremo?20:15,pr=an/12*(r.m+r.d/30),hab=pr+o.pend,cor=corridos(fin,hab);
 L.push([`Vacaciones: ${num(hab)} días hábiles, que equivalen a ${num(cor)} corridos`,o.sueldo/30*cor]);
 if(o.causa==='empresa'){
  if(!o.aviso){usaBase();L.push(['Mes de aviso (no le avisaron con 30 días)',base])}
  if(o.tipo==='indefinido'){if(t.m>=12){let a=Math.floor(t.m/12);if(t.m%12>6||(t.m%12===6&&t.d>0))a++;if(a>11&&ini>=fd('1981-08-14')){a=11;N.push('Se aplicó el tope de 11 años de servicio.')}usaBase();ind=base*a;L.push([`Años de servicio (${a})`,ind])}else N.push('No suma años de servicio porque el contrato duró menos de un año.')}}
 if(o.causa==='obra'){if(t.m>=1){const m=t.m+(t.d>15?1:0);usaBase();ind=base/30*2.5*m;L.push([`Término de la obra: 2,5 días por ${m} ${m===1?'mes':'meses'}`,ind])}else N.push('No hay indemnización por término de la obra porque el contrato duró menos de un mes.')}
 if(ind&&o.afc){const x=Math.min(o.afc,ind);L.push(['Descuento del aporte del empleador al seguro de cesantía',-x]);N.push('El empleador puede descontar lo que aportó a su seguro de cesantía. Revise que el monto coincida con su certificado de la AFC.')}
 return {L:L.map(([a,b])=>[a,Math.round(b)]),N,total:L.reduce((s,[,b])=>s+Math.round(b),0)}}
const pesos=n=>(n<0?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('es-CL'),num=n=>n.toLocaleString('es-CL',{maximumFractionDigits:2});
const TIPOS={indefinido:'Contrato indefinido',fijo:'Contrato a plazo fijo',obra:'Contrato por obra o faena',casa:'Trabajadora o trabajador de casa particular',contrata:'Funcionario a contrata',planta:'Funcionario de planta',honE:'Honorarios en un servicio público o municipalidad',honP:'Honorarios en una empresa o con un particular'};
const CAU={empresa:['Necesidades de la empresa o desahucio',['indefinido']],empresa2:['Desahucio: el empleador puso término sin otra causa',['casa']],renuncia:['Renuncié',['indefinido','fijo','obra','casa']],acuerdo:['Mutuo acuerdo',['indefinido','fijo','obra','casa']],vence:['Se cumplió el plazo',['fijo']],obra:['Terminó la obra o faena',['obra']],falta:['Me despidieron por una falta',['indefinido','fijo','obra','casa']],antes:['Me despidieron antes de que terminara el contrato',['fijo','obra']]};
const PUB={contrata:['No le corresponde finiquito','Las contratas duran como máximo hasta el 31 de diciembre de cada año. Si lleva más de cinco años seguidos a contrata en el mismo servicio, la decisión de no renovarle debe tener razones concretas y acreditadas.','<b>Los plazos para reclamar son cortos:</b> 30 días corridos para el recurso de protección y 10 días hábiles para reclamar ante la Contraloría.'],planta:['No le corresponde finiquito','Su cargo es permanente y solo termina por las causas que fija el estatuto que le rige. En algunos casos, como la supresión del cargo por reestructuración o fusión, puede existir una indemnización.'],honE:['No hay finiquito automático','Se aplica lo que diga su convenio. Pero si en la práctica cumplía horario, recibía órdenes y hacía tareas permanentes, los tribunales pueden reconocer que hubo una relación laboral y ordenar los pagos que corresponden.','<b>El plazo para demandar es corto:</b> por regla general, 60 días hábiles desde que terminó el trabajo.'],honP:['No hay finiquito automático','La boleta de honorarios no lo decide todo. Si cumplía horario, recibía órdenes y dependía de quien le pagaba, puede existir un contrato de trabajo aunque no esté escrito.','<b>El plazo para demandar es corto:</b> por regla general, 60 días hábiles desde que terminó el trabajo.']};
const NOTA={renuncia:'Con la renuncia no se pagan años de servicio, salvo que su contrato o un acuerdo colectivo lo indique.',acuerdo:'En el mutuo acuerdo solo se pagan indemnizaciones si las pactaron.',vence:'Al cumplirse el plazo no se paga indemnización por años de servicio.',falta:'En este despido no se pagan indemnizaciones. Si la falta no es cierta o no es grave, puede demandar dentro de 60 días hábiles y pedir las que correspondan con un recargo.',antes:'Si le despidieron sin una causa válida antes del término del contrato, podría pedir las remuneraciones que faltaban hasta el final. Ese monto no está incluido aquí.'};
function calcVer(){const t=$('kt').value,p=PUB[t];$('kl').hidden=!t||!!p;$('kr').innerHTML='';
 if(p)$('kr').innerHTML=`<div class="cta"><h2>${p[0]}</h2><p>${p[1]}</p>${p[2]?`<p class="warn">${p[2]}</p>`:''}<button type="button" class="p" data-kc="Trabajo o trabajé con este vínculo: ${TIPOS[t]}. ">Consultar por mi caso</button></div>`;
 else if(t){const c=$('kc'),v=c.value;c.innerHTML='<option value="">Elija una opción</option>'+Object.entries(CAU).filter(([,x])=>x[1].includes(t)).map(([k,x])=>`<option value="${k}">${x[0]}</option>`).join('');c.value=v;if(c.selectedIndex<0)c.value='';calcCau()}}
function calcCau(){const c=$('kc').value;$('kav').hidden=!c.startsWith('empresa');$('kaf').hidden=!(c==='empresa'||c==='obra')}
const plata=i=>+$(i).value.replace(/\D/g,'')||0;
function uiCalc(){ufTraer();
 $('kt').innerHTML='<option value="">Elija una opción</option>'+Object.entries(TIPOS).map(([k,x])=>`<option value="${k}">${x}</option>`).join('');
 $('kt').onchange=calcVer;$('kc').onchange=calcCau;for(const i of ['ks','ka'])$(i).oninput=e=>{const n=plata(i);e.target.value=n?n.toLocaleString('es-CL'):''};
 $('kform').onsubmit=e=>{e.preventDefault();const t=$('kt').value,c=$('kc').value,pd=$('kp').value.replace(',','.'),x=[];
  if(!t||PUB[t])return;
  if(!c)x.push('elija cómo terminó el contrato');if(!$('ki').value||!$('kf').value)x.push('indique las dos fechas');else if($('ki').value>$('kf').value)x.push('la fecha de término debe ser posterior a la de inicio');
  if(plata('ks')<1000)x.push('escriba su sueldo mensual');if(pd&&!(+pd>=0&&+pd<=200))x.push('revise los días de vacaciones pendientes');
  $('ke').textContent=x.length?'Falta algo: '+x.join('; ')+'.':'';if(x.length){$('kr').innerHTML='';return}
  if(c==='obra'&&$('ki').value<'2022-01-01'){$('kr').innerHTML='<div class="cta"><h2>Su caso necesita revisión</h2><p>En los contratos por obra anteriores a 2022, los días de indemnización cambian según la fecha. Esta calculadora no los cubre.</p><button type="button" class="p" data-kc="Mi contrato por obra o faena empezó antes de 2022 y quiero saber cuánto me corresponde. ">Consultar por mi caso</button></div>';$('kr').scrollIntoView();return}
  const uf=ufPara($('kf').value,new Date().toLocaleDateString('en-CA',{timeZone:'America/Santiago'}));
  const r=finiquito({tipo:t,causa:c==='empresa2'?'empresa':c,ini:$('ki').value,fin:$('kf').value,sueldo:plata('ks'),aviso:$('kv').checked,pend:+pd||0,extremo:$('kx').checked,pagado:$('kg').checked,afc:$('kaf').hidden?0:plata('ka'),uf:uf[1],ufd:uf[0].split('-').reverse().join('/')});
  if(NOTA[c])r.N.unshift(NOTA[c]);if(t==='casa')r.N.push('Además, puede retirar el fondo que su empleador debió aportar cada mes a su AFP (indemnización a todo evento).');
  const cl=s=>s.split('-').reverse().join('/'),res=`Usé la calculadora de finiquito. ${TIPOS[t]}, del ${cl($('ki').value)} al ${cl($('kf').value)}. Término: ${CAU[c][0]}. Sueldo mensual: ${pesos(plata('ks'))}. Resultado estimado: ${pesos(r.total)}. Mi duda es: `;
  $('kr').innerHTML=`<div class="cta" tabindex="-1" id="kres"><h2>Finiquito estimado</h2><p class="tot">${pesos(r.total)}</p><table class="det"><tbody>${r.L.map(([a,b])=>`<tr><th scope="row">${E(a)}</th><td>${pesos(b)}</td></tr>`).join('')}</tbody></table>${r.N.map(n=>`<p>${E(n)}</p>`).join('')}<p class="warn"><b>Es una estimación en montos brutos.</b> No incluye descuentos de AFP y salud sobre los días trabajados, sueldos atrasados, horas extra, bonos ni deudas. Antes de firmar, puede dejar escrito que se reserva derechos.</p><button type="button" class="p" data-kc="${E(res)}">Consultar por este finiquito</button></div>`;
  $('kres').focus({preventScroll:true});$('kr').scrollIntoView({block:'start'})};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(!b)return;$('m'+(b.dataset.km||0)).checked=$('pes').checked=true;if(!$('relato').value.trim())$('relato').value=b.dataset.kc;vista();location.hash='#nueva'})}
// Pension de alimentos: Ley 14.908 arts. 3 (40% un hijo; 30% por cada uno si son dos o mas) y 7 (tope 50% de las rentas)
function pension(h,ing,imm){const min=Math.round(imm*(h===1?.4:.3*h)),tope=ing==null?null:Math.round(ing/2);return {min,tope,baja:tope!=null&&tope<min,ref:tope!=null&&tope<min?tope:min}}
function uiPens(){$('nh').innerHTML='<option value="">Elija una opción</option>'+Array.from({length:8},(_,i)=>`<option value="${i+1}">${i+1} ${i?'hijos':'hijo'}</option>`).join('');
 const lim=()=>{$('nr').innerHTML='';$('nerr').textContent='';$('nsf').hidden=$('nt').value!=='otro'};
 $('nform').onchange=lim;$('ns').oninput=e=>{const n=plata('ns');e.target.value=n?n.toLocaleString('es-CL'):'';$('nr').innerHTML=''};
 $('nform').onsubmit=e=>{e.preventDefault();const h=+$('nh').value,t=$('nt').value,x=[],may=$('ne').checked,imm=may?IMM65:IMM;
  if(!h)x.push('elija cuántos hijos son');if(!t)x.push('elija cuánto gana quien paga');if(t==='otro'&&plata('ns')<1000)x.push('escriba el ingreso mensual');
  $('nerr').textContent=x.length?'Falta algo: '+x.join('; ')+'.':'';$('nr').innerHTML='';if(x.length)return;
  const ing=t==='min'?imm:t==='otro'?plata('ns'):null,r=pension(h,ing,imm),c=h===1?'por 1 hijo':`por ${h} hijos`,regla=h===1?`40% del sueldo mínimo (${pesos(imm)})`:`30% del sueldo mínimo (${pesos(imm)}) por cada hijo`,N=[];
  if(r.baja)N.push(`La regla general sería ${pesos(r.min)}: ${regla}. Pero la pensión no debe pasar de la mitad de lo que gana quien paga, salvo razones especiales. Por eso baja a ${pesos(r.tope)}.`);
  else{N.push(`Es el mínimo que fija la ley: ${regla}.`);if(r.tope!=null&&r.tope>r.min)N.push(`El juez puede fijar más, según los gastos de los hijos y los ingresos de ambos padres. En general, el máximo sería ${pesos(r.tope)}, la mitad de lo que gana.`)}
  if(t==='nose')N.push('Si gana más del mínimo, la pensión puede ser mayor. En el juicio se le puede exigir que informe sus ingresos. Si gana poco, el tope es la mitad de sus ingresos.');
  if(t==='sin')N.push('No tener trabajo no elimina la obligación: la ley supone que puede pagar. Pero puede demostrar que no tiene medios y pedirle al juez que rebaje el monto.');
  if($('no').checked)N.push('Como también paga por otros hijos, el juez debe cuidar un reparto equitativo entre todos. El monto puede cambiar.');
  const res=`Usé la calculadora de pensión de alimentos ${c}. Quien paga: ${t==='otro'?'gana '+pesos(ing):t==='min'?'gana el sueldo mínimo':t==='sin'?'no tiene trabajo':'no sé cuánto gana'}. Resultado estimado: ${pesos(r.ref)} al mes. Mi duda es: `;
  $('nr').innerHTML=`<div class="cta" tabindex="-1" id="nres"><h2>${r.baja?'Monto estimado':'Mínimo estimado'} ${c}</h2><p class="tot">${pesos(r.ref)}</p><p>al mes${h>1?`, cerca de ${pesos(Math.floor(r.ref/h))} por cada uno`:''}</p>${N.map(n=>`<p>${E(n)}</p>`).join('')}<p class="warn"><b>Es una estimación.</b> El monto final lo fija el juez o el acuerdo de ambos padres. Se usó el sueldo mínimo ${E(IMM_F)}.</p><button type="button" class="p" data-kc="${E(res)}" data-km="2">Consultar por esta pensión</button><p style="margin-top:16px"><a href="#guia/pension-de-alimentos">Leer la guía de pensión de alimentos</a></p></div>`;
  $('nres').focus({preventScroll:true});$('nr').scrollIntoView({block:'start'})}}
// Herencia sin testamento: Codigo Civil arts. 984, 986, 988 a 992 y 995; Ley 20.830 art. 16
function herencia(o){ // o: c (conyuge o conviviente), n hijos vivos, m hijos fallecidos con hijos, p padres, a abuelos, h hermanos, d medios hermanos
 const L=[],t=o.n+o.m,add=(k,q,u)=>{if(q>0&&u>0)L.push([k,q,u])};
 if(t){let cy=o.c?(t===1?.5:Math.max(.25,2/(t+2))):0;const h=(1-cy)/t;add('c',1,cy);add('n',o.n,h);add('m',o.m,h);return L}
 const as=o.p?['p',o.p]:o.a?['a',o.a]:null;
 if(o.c){add('c',1,as?2/3:1);if(as)add(as[0],as[1],1/3/as[1]);return L}
 if(as){add(as[0],as[1],1/as[1]);return L}
 const s=2*o.h+o.d;if(s){add('h',o.h,2/s);add('d',o.d,1/s)}return L}
function uiHere(){const ops=(k,a)=>$(k).innerHTML=(a?'<option value="">Elija una opción</option>':'')+Array.from({length:k==='ha'?5:13},(_,i)=>`<option value="${i}">${i||'Ninguno'}</option>`).join('');
 ops('hn',1);ops('hm');ops('ha');ops('hh');ops('hd');
 const sig=()=>{const c=$('hc').value,n=$('hn').value,sin=n!==''&&+n+ +$('hm').value===0,p=$('hpa').value;$('hrf').hidden=c!=='cony';$('hpf').hidden=!sin;$('haf').hidden=!sin||p!=='0';$('hhf').hidden=!(sin&&p==='0'&&c==='no'&&+$('ha').value===0);
  $('hvs').textContent=c==='cony'&&$('hr').value==='soc'?'Anote solo lo que era de quien falleció: descuente la mitad que ya es del cónyuge y las deudas.':'Reste las deudas que dejó.'};
 $('hform').onchange=()=>{sig();$('hres0').innerHTML='';$('herr').textContent=''};
 $('hv').oninput=e=>{const n=plata('hv');e.target.value=n?n.toLocaleString('es-CL'):'';$('hres0').innerHTML=''};
 $('hform').onsubmit=e=>{e.preventDefault();sig();const x=[],c=$('hc').value,V=k=>+$(k).value||0;
  if(!c)x.push('indique si dejó cónyuge o conviviente civil');if($('hn').value==='')x.push('indique cuántos hijos dejó');if(!$('hpf').hidden&&$('hpa').value==='')x.push('indique si viven sus padres');
  $('herr').textContent=x.length?'Falta algo: '+x.join('; ')+'.':'';$('hres0').innerHTML='';if(x.length)return;
  const o={c:c!=='no',n:V('hn'),m:V('hm'),p:$('hpf').hidden?0:V('hpa'),a:$('haf').hidden?0:V('ha'),h:$('hhf').hidden?0:V('hh'),d:$('hhf').hidden?0:V('hd')},L=herencia(o),v=plata('hv'),t=o.n+o.m,pc=u=>(Math.round(u*1e4)/100).toLocaleString('es-CL',{maximumFractionDigits:2})+'%';
  const NB={c:()=>c==='auc'?'Conviviente civil':'Cónyuge',n:q=>q>1?`Cada hijo (son ${q})`:'Hijo',m:q=>q>1?`Los hijos de cada hijo fallecido (son ${q} grupos)`:'Los hijos del hijo fallecido, en conjunto',p:q=>q>1?'Cada padre (son 2)':'Padre o madre',a:q=>q>1?`Cada abuelo (son ${q})`:'Abuelo o abuela',h:q=>q>1?`Cada hermano (son ${q})`:'Hermano',d:q=>q>1?`Cada medio hermano (son ${q})`:'Medio hermano'},N=[];
  if(!L.length){$('hres0').innerHTML='<div class="cta" tabindex="-1" id="hres"><h2>Heredan otros parientes</h2><p>Sin cónyuge, hijos, padres, abuelos ni hermanos, heredan los parientes más cercanos, como sobrinos, tíos o primos, hasta el sexto grado. Si no hay ninguno, hereda el Fisco.</p><button type="button" class="p" data-km="1" data-kc="Falleció un familiar sin testamento, sin cónyuge, hijos, padres ni hermanos. Mi duda es: ">Consultar por esta herencia</button></div>';$('hres').focus({preventScroll:true});$('hres0').scrollIntoView();return}
  const cn=NB.c().toLowerCase();
  if(o.c&&t===1)N.push(`Con un solo hijo, el ${cn} recibe lo mismo que él.`);if(o.c&&t>1)N.push(t>6?`El ${cn} nunca recibe menos del 25%. El resto se divide en partes iguales entre los hijos.`:`El ${cn} recibe el doble que cada hijo.`);
  if(t>1)N.push('Todos los hijos heredan lo mismo, hayan nacido o no dentro de un matrimonio.');if(o.m)N.push('Los hijos de quien murió antes ocupan su lugar y se reparten su parte entre ellos.');
  if(!t&&(o.p||o.a))N.push(o.c?`Como no hay hijos, al ${cn} le corresponden dos de cada tres partes, y a los ${o.p?'padres':'abuelos'} la parte restante.`:`Como no hay hijos, cónyuge ni conviviente civil, heredan los ${o.p?'padres':'abuelos'}.`);
  if(o.h&&o.d)N.push('Un medio hermano recibe la mitad de lo que recibe un hermano del mismo padre y la misma madre.');if(o.h||o.d)N.push('Si un hermano murió antes y dejó hijos, ellos ocupan su lugar. Ese caso no está en este cálculo.');
  if(c==='cony'&&$('hr').value!=='sep')N.push($('hr').value==='par'?'En la participación en los gananciales puede existir un crédito entre los cónyuges, que se calcula antes de repartir.':`${$('hr').value==='nose'?'Si estaban casados en sociedad conyugal, primero':'Primero'} se separa la mitad de los bienes de la sociedad conyugal, que ya es del cónyuge. Los porcentajes se aplican solo a lo que era de quien falleció.`);
  const res=`Usé la calculadora de herencia. Falleció una persona sin testamento. ${o.c?NB.c()+': sí':'Sin cónyuge ni conviviente civil'}. Hijos vivos: ${o.n}${o.m?`, hijos fallecidos con descendencia: ${o.m}`:''}. Mi duda es: `;
  $('hres0').innerHTML=`<div class="cta" tabindex="-1" id="hres"><h2>Así se reparte la herencia</h2><table class="tg"><tr><th scope="col">Heredero</th><th scope="col">Porcentaje</th>${v?'<th scope="col">Monto</th>':''}</tr>${L.map(([k,q,u])=>`<tr><th scope="row">${NB[k](q)}</th><td>${pc(u)}</td>${v?`<td>${pesos(Math.floor(v*u+1e-6))}</td>`:''}</tr>`).join('')}</table>${N.map(n=>`<p>${n}</p>`).join('')}<p class="warn"><b>Es una estimación para herencias sin testamento.</b> Si hay testamento, donaciones hechas en vida o un heredero que renuncia, el reparto cambia.</p><p>El primer paso es la <b>posesión efectiva</b>. Si no hay testamento, se pide en el Registro Civil.</p><button type="button" class="p" data-kc="${E(res)}" data-km="1">Consultar por esta herencia</button></div>`;
  $('hres').focus({preventScroll:true});$('hres0').scrollIntoView({block:'start'})}}
// Fotos de perfil: el cliente elige una; se guarda su nombre en los datos de su cuenta
const TRAJE='<path d="M4 100C6 82 24 75 50 74C76 75 94 82 96 100Z" fill="#123456"/><path d="M36 73 50 100 64 73Z" fill="#fff"/><path d="M36 73 27 79 33 84 28 88 47 100H50ZM64 73 73 79 67 84 72 88 53 100H50Z" fill="#1f4d7d"/><path d="M45 77H55L57 82 53.500 86 56 100H44L46.500 86 43 82Z" fill="#d3202c"/><path d="M46.500 86H53.500L54 88.500H46Z" fill="#99121c"/><path d="M36 72 45 77 41 84 33 75ZM64 72 55 77 59 84 67 75Z" fill="#fff"/>';
const foto_=(f,cuello,k,x,y,cabeza)=>`<rect width="100" height="100" fill="${f}"/>${cuello}${TRAJE}<g transform="translate(${x} ${y}) scale(${k})">${cabeza}</g>`;
const AVA={
 zorro:['Zorro',foto_('#cfe0ee','',.8,10,3,'<path d="M20 10 46 34 24 56ZM80 10 54 34 76 56Z" fill="#b4531f"/><path d="M25 20 40 36 28 46ZM75 20 60 36 72 46Z" fill="#4a2413"/><path d="M50 28C72 28 84 44 82 54C80 66 60 86 50 88C40 86 20 66 18 54C16 44 28 28 50 28Z" fill="#d9702f"/><path d="M18 54C28 50 42 58 50 74C58 58 72 50 82 54C80 66 60 86 50 88C40 86 20 66 18 54Z" fill="#fff6ea"/><circle cx="35" cy="50" r="5" fill="#21130c"/><circle cx="65" cy="50" r="5" fill="#21130c"/><ellipse cx="50" cy="83" rx="7" ry="5.500" fill="#21130c"/>')],
 llama:['Llama',foto_('#f1d9b5','<path d="M34 40H66V80H34Z" fill="#fffaf0"/>',.86,7,0,'<path d="M33 34C24 20 28 5 34 4C41 7 42 22 42 32ZM67 34C76 20 72 5 66 4C59 7 58 22 58 32Z" fill="#fffaf0"/><path d="M34 27C30 18 31 12 34 10C37 14 38 21 38 28ZM66 27C70 18 69 12 66 10C63 14 62 21 62 28Z" fill="#dca58c"/><path d="M28 60V46C28 30 38 24 50 24C62 24 72 30 72 46V60C72 76 62 80 50 80C38 80 28 76 28 60Z" fill="#fffaf0"/><path d="M36 30C36 20 43 18 50 18C57 18 64 20 64 30C60 36 40 36 36 30Z" fill="#efe2cb"/><circle cx="37" cy="45" r="4.800" fill="#2a1d16"/><circle cx="63" cy="45" r="4.800" fill="#2a1d16"/><ellipse cx="50" cy="60" rx="16" ry="13" fill="#e6d2b2"/><path d="M45 55H55L50 60ZM50 60V65M43 66Q50 71 57 66" fill="#5b4031" stroke="#5b4031" stroke-width="2.400" stroke-linecap="round"/>')],
 condor:['Cóndor',foto_('#f3c98b','<path d="M37 40H61V80H37Z" fill="#a8615a"/>',.98,-1,-4,'<path d="M33 66C27 30 37 16 51 16C66 16 72 28 68 44C66 54 66 58 66 66C58 72 42 72 33 66Z" fill="#a8615a"/><path d="M27 72C27 62 38 60 50 60C62 60 73 62 73 72C66 79 34 79 27 72Z" fill="#fff"/><path d="M39 21C40 4 62 3 65 18C63 28 45 29 39 21Z" fill="#7c3d3b"/><path d="M61 33C80 30 91 40 88 57C84 51 75 49 62 50Z" fill="#f4ead6"/><circle cx="54" cy="35" r="5.200" fill="#fff"/><circle cx="55" cy="35" r="3.200" fill="#1d2129"/>')],
 flamenco:['Flamenco',foto_('#bfe3e4','<path d="M50 82C50 68 34 62 34 44C34 28 42 20 54 20" fill="none" stroke="#f39bab" stroke-width="15" stroke-linecap="round"/>',1,-3,-3,'<circle cx="59" cy="25" r="15" fill="#f39bab"/><path d="M68 14C84 17 93 30 87 47C83 53 77 51 77 46C78 38 74 35 65 37Z" fill="#fff3e4"/><path d="M89 32C91 39 89 45 87 48C83 53 77 51 77 46C78 43 77 40 76 38Z" fill="#222831"/><circle cx="61" cy="22" r="3.900" fill="#222831"/>')],
 puma:['Puma',foto_('#d7dfc4','',.8,10,3,'<circle cx="24" cy="27" r="13" fill="#b98146"/><circle cx="76" cy="27" r="13" fill="#b98146"/><circle cx="24" cy="28" r="7" fill="#5e3b22"/><circle cx="76" cy="28" r="7" fill="#5e3b22"/><path d="M50 20C76 20 86 38 84 56C82 76 66 88 50 88C34 88 18 76 16 56C14 38 24 20 50 20Z" fill="#cf985a"/><path d="M50 58C64 54 74 62 70 74C66 84 58 88 50 88C42 88 34 84 30 74C26 62 36 54 50 58Z" fill="#fff6ea"/><path d="M25 46Q34 37 44 48Q34 55 25 46ZM75 46Q66 37 56 48Q66 55 75 46Z" fill="#fff"/><circle cx="35.500" cy="46.500" r="4.500" fill="#2a1d16"/><circle cx="64.500" cy="46.500" r="4.500" fill="#2a1d16"/><path d="M42 60H58L50 69Z" fill="#7c3d3b"/><path d="M50 69V74M40 76Q46 80 50 74Q54 80 60 76" fill="none" stroke="#5e3b22" stroke-width="2.800" stroke-linecap="round"/>')]};
const avaDe=()=>{const a=ses?.user.user_metadata?.avatar;return Object.hasOwn(AVA,a||'')?a:null};
// Datos del registro: nombres, apellidos y celular quedan en su cuenta
const meta=()=>ses?.user.user_metadata||{},conDatos=()=>!!(meta().nombres&&meta().apellidos&&meta().celular);
let dat=null; // lo que va escribiendo, para no perderlo si la pantalla se vuelve a dibujar
const datIni=()=>{const m=meta();if(m.nombres)return {n:m.nombres,a:m.apellidos||'',c:m.celular||'+569 '};
 const p=String(m.full_name||m.name||'').trim().split(/\s+/).filter(Boolean),k=p.length>3?2:1;return {n:p.slice(0,k).join(' '),a:p.slice(k).join(' '),c:casos.find(c=>c.celular)?.celular||'+569 '}};
const fono=x=>{let t=x.replace(/[^\d+]/g,'');if(/^9\d{8}$/.test(t))t='+56'+t;if(/^569\d{8}$/.test(t))t='+'+t;t=t.replace(/^\+569(?:\+?56)?9(\d{8})$/,'+569$1');return /^\+56/.test(t)?(/^\+569\d{8}$/.test(t)?t.replace(/^\+569(\d{4})(\d{4})$/,'+569 $1 $2'):null):/^\+\d{8,15}$/.test(t)?t:null};
const PLAY='https://play.google.com/store/apps/details?id=cl.aymaradan.abogadodebolsillo';
try{if(document.referrer.startsWith('android-app://cl.aymaradan.abogadodebolsillo')||matchMedia('(display-mode: standalone)').matches)sessionStorage.setItem('en-app','1')}catch{}
const enApp=()=>{try{return sessionStorage.getItem('en-app')==='1'}catch{return false}};
const fDatos=(id,b)=>{const d=dat||datIni();return `<form class="fd" id="${id}" novalidate><div class="two"><div class="f"><label for="${id}n">Nombre</label><input id="${id}n" name="n" autocomplete="given-name" maxlength="60" value="${E(d.n)}"></div><div class="f"><label for="${id}a">Apellido</label><input id="${id}a" name="a" autocomplete="family-name" maxlength="60" value="${E(d.a)}"></div></div><div class="f"><label for="${id}c">Celular</label><input id="${id}c" name="c" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${E(d.c)}"><small>Complete los 8 números que siguen al +569.</small></div>${id==='fd1'?`<div class="f"><label for="fd1r">¿Alguien le recomendó la app? (opcional)</label><input id="fd1r" name="r" type="email" inputmode="email" autocomplete="off" maxlength="200" placeholder="Correo de esa persona" value="${E(d.r||'')}"><small>Escriba el correo con que esa persona usa la app.</small></div>`:''}<p class="err" role="alert"></p><button class="p">${b}</button></form>`};
document.addEventListener('input',e=>{const f=e.target.closest('.fd');if(f)dat={n:f.elements.n.value,a:f.elements.a.value,c:f.elements.c.value,r:f.elements.r?.value}});
document.addEventListener('submit',async e=>{const f=e.target.closest('.fd');if(!f)return;e.preventDefault();
 const L=f.elements,rf=L.r?.value.trim()||'',n=L.n.value.trim().replace(/\s+/g,' '),a=L.a.value.trim().replace(/\s+/g,' '),c=fono(L.c.value),er=f.querySelector('.err'),b=f.querySelector('button'),mal=!n?['n','Escriba su nombre.']:!a?['a','Escriba su apellido.']:!c?['c','Revise su celular: después de +569 van 8 números.']:rf&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(rf)?['r','Revise el correo de quien le recomendó la app, o deje ese espacio vacío.']:rf.toLowerCase()===ses.user.email.toLowerCase()?['r','Ese es su propio correo. Escriba el de quien le recomendó la app, o deje ese espacio vacío.']:null;
 er.textContent=mal?mal[1]:'';if(mal)return L[mal[0]].focus();
 const t=b.textContent,primera=f.id==='fd1';b.disabled=true;b.textContent='Guardando…';let fr=null;if(rf)fr=(await sb.rpc('registrar_referido',{c:rf,app:enApp()})).error;
 const {data,error}=fr?{error:fr}:await sb.auth.updateUser({data:{nombres:n,apellidos:a,celular:c}});b.disabled=false;b.textContent=t;
 if(error){er.textContent='No se pudo guardar. Intente de nuevo.';return}
 ses={...ses,user:data.user};dat=null;$('nombre').value=n+' '+a;$('fono').value=c;pintar();
 if(primera){const h=$('ht');h.tabIndex=-1;h.focus()}else{const p=document.querySelector('#fd2 .err');p.insertAdjacentHTML('beforebegin','<p role="status"><b>Datos guardados.</b></p>')}});
const nom=()=>{const m=ses.user.user_metadata||{};if(m.nombres)return (m.nombres+' '+(m.apellidos||'')).trim();return String(m.full_name||m.name||ses.user.email.split('@')[0]).trim()};
const cara=(t=36)=>{const a=avaDe();return `<span class="ava" style="--t:${t}px" aria-hidden="true">${a?`<svg viewBox="0 0 100 100">${AVA[a][1]}</svg>`:E(nom()[0].toUpperCase())}</span>`};
const fecha=c=>new Date(c.creada).toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'}).replace(/-/g,'/');
const COL={azul:['Azul clásico','#0a2b4c'],electrico:['Azul eléctrico','#1236e0'],rosado:['Rosado','#c2185b'],morado:['Morado','#5b21a6'],vino:['Vino','#5e1228'],rojo:['Rojo elegante','#a3121f'],cesped:['Verde césped','#1f7a1f']};
const colAct=()=>Object.hasOwn(COL,document.documentElement.dataset.color||'')?document.documentElement.dataset.color:'azul';
function pintaColor(k){if(!Object.hasOwn(COL,k||''))k='azul';document.documentElement.dataset.color=k;document.querySelector('meta[name=theme-color]').content=COL[k][1];try{localStorage.setItem('color',k)}catch{}}
const colores=()=>`<div class="cols" role="radiogroup" aria-label="Color de la app">`+Object.entries(COL).map(([k,[t,c]])=>`<button type="button" role="radio" aria-checked="${colAct()===k}" data-col="${k}"><i style="background:${c}"></i>${t}</button>`).join('')+'</div>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(!b)return;pintaColor(b.dataset.col);for(const x of b.parentElement.children)x.setAttribute('aria-checked',x===b);if(ses)sb.auth.updateUser({data:{color:b.dataset.col}}).then(({data,error})=>{if(!error)ses={...ses,user:data.user}})});
let casos=[],fallo=false,listo=false,verFotos=false;
let pend=null,prox=0,pagar=false,reloj=0; // consulta en revision, fecha de la proxima gratis, formulario de pago abierto
const GRATIS='Tiene una consulta gratis al mes, con respuesta por escrito. Si necesita más ayuda, sabrá el precio antes de decidir.';
const pideDatos=()=>!!ses&&listo&&!conDatos()&&(!previa||enApp());
// En la app instalada el registro es obligatorio: sin el no se ve nada mas
const VV=['consulta','mis','perfil','guias','calc','reco','pens','here'];let enMuro=false,sinRed=false;
function puerta(){const m=enApp()&&(!listo||!ses||!conDatos()&&!fallo);$('mb').hidden=m;$('v-muro').hidden=!m||!!ses&&listo;
 if(m){enMuro=true;if($('fcl')&&listo&&!ses)return; // no borrar lo que se esta escribiendo
 for(const n of VV)$('v-'+n).hidden=!(ses&&listo&&n==='consulta');
  $('mur').innerHTML=!listo?`<p role="status">${sinRed?'No se pudo abrir. Revise su conexión y vuelva a entrar.':'Abriendo…'}</p>`:`${borrada?'<p class="warn" role="status"><b>Su cuenta fue eliminada.</b></p>':''}<h1>Le damos la bienvenida a Abogado de Bolsillo</h1><p>Para usar la app, regístrese con su cuenta de Google y complete sus datos. Es solo una vez.</p><button type="button" class="p" data-goo>Continuar con Google</button><p><small>Al continuar, acepta que sus datos se usen según la <a href="privacidad/">política de privacidad</a>.</small></p><button type="button" id="vcl" class="lk">Entrar con correo y clave</button>`}
 else if(enMuro){enMuro=false;ruta()}}
document.addEventListener('click',e=>{if(e.target.id!=='vcl')return;e.target.outerHTML='<form id="fcl" novalidate><p><small>Solo para cuentas entregadas por el abogado.</small></p><div class="f"><label for="clu">Correo</label><input id="clu" type="email" autocomplete="username"></div><div class="f"><label for="clp">Clave</label><input id="clp" type="password" autocomplete="current-password"></div><p class="err" role="alert" id="cle"></p><button>Entrar</button></form>';$('clu').focus()});
document.addEventListener('submit',async e=>{if(e.target.id!=='fcl')return;e.preventDefault();const b=e.target.querySelector('button'),er=$('cle');er.textContent='';if(!$('clu').value.trim()||!$('clp').value){er.textContent='Escriba el correo y la clave.';return}
 b.disabled=true;const {error}=await sb.auth.signInWithPassword({email:$('clu').value.trim(),password:$('clp').value});b.disabled=false;if(error){$('clp').value='';er.textContent='No se pudo entrar. Revise el correo y la clave.'}});
function misDatos(){const c=!!ses&&conDatos();document.querySelectorAll('.dcta').forEach(x=>x.hidden=c);$('ldr').textContent=c?'¿Dónde vive?':'¿Dónde le respondo?';$('misd').hidden=!c;if(!c)return;
 $('nombre').value=nom();$('correo').value=ses.user.email;$('fono').value=meta().celular;
 $('misd').innerHTML=`Consulta como <b>${E(nom())}</b>, ${E(ses.user.email)}, ${E(meta().celular)}. <a href="#mi-perfil">Cambiar mis datos</a>`}
function verForm(){misDatos();const p=pagar&&previa;$('form').hidden=previa&&!p||!$('ok').hidden||pideDatos();
 const [h,t]=pideDatos()?['Complete su registro','Es solo una vez. Con esto podré identificarle y responderle.']:p?['Cuénteme su otro problema legal','Esta consulta es pagada. Antes de responderle le enviaré el precio, y usted decide si acepta.']:pend?['Su consulta está en revisión','Le responderé en un máximo de 2 días hábiles.']:previa?['Su consulta ya fue respondida','Puede leer la respuesta cuando quiera en Mis consultas.']:['Cuénteme su problema legal',GRATIS];
 $('ht').textContent=h;$('hp').textContent=t;if(!enviando)$('env').textContent=txtEnv()}
const txtEnv=()=>pagar&&previa?'Enviar consulta pagada':'Enviar consulta gratis';
function tic(){const e=$('cr');if(!e)return;const s=Math.max(0,Math.ceil((prox-Date.now())/1000));if(!s){clearInterval(reloj);prox=0;cuenta();return}
 [s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60].forEach((n,i)=>{e.children[i].firstChild.textContent=i?String(n).padStart(2,'0'):n})}
const cajaReloj=()=>{const f=new Date(prox),d=f.toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'}).replace(/-/g,'/'),h=f.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false});
 return `<h2>Su próxima consulta gratis</h2><div class="cr" id="cr" role="timer" aria-label="Disponible el ${d} a las ${h}">${['días','horas','min','seg'].map(x=>`<div><b>0</b><small>${x}</small></div>`).join('')}</div><p>Disponible el ${d} a las ${h}. Es para un problema legal distinto.</p>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(!b)return;pagar=b.dataset.pg==='1';$('ok').hidden=true;pintar();scrollTo(0,0);$('ht').tabIndex=-1;$('ht').focus({preventScroll:true})});
const VISTAS={'':'consulta','#mis-consultas':'mis','#mi-perfil':'perfil','#guias':'guias','#calculadora':'calc','#recomendar':'reco','#pension':'pens','#herencia':'here'};
function ruta(){const x=location.hash.startsWith('#guia/')?'guias':VISTAS[location.hash]||'consulta';if(x==='guias')pintarGuias();
 for(const n of VV)$('v-'+n).hidden=n!==x;
 if($('menu').open)$('menu').close();
 document.querySelectorAll('#menu a[href^="#"]').forEach(a=>a.getAttribute('href')===(x==='consulta'?'#nueva':x==='guias'?'#guias':location.hash)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));puerta()}
window.addEventListener('hashchange',()=>{ruta();scrollTo(0,0);const h=document.querySelector('main>:not([hidden]) h1');h.tabIndex=-1;h.focus({preventScroll:true})});
$('mb').onclick=()=>$('menu').showModal();
$('mc').onclick=()=>$('menu').close();
$('menu').onclick=e=>{if(e.target===$('menu')||e.target.closest('a'))$('menu').close()};
function entrar(){try{sessionStorage.setItem('borrador',JSON.stringify(Object.fromEntries(CAMPOS.map(i=>[i,$(i).value]))))}catch{}sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/consultas/'}})}
const pedir=t=>`<div class="cta"><p>${t}</p><button type="button" class="p" data-goo>Continuar con Google</button></div>`;
const elegir=id=>`<div class="fotos" role="radiogroup" aria-label="Foto de perfil" id="${id}">`+Object.entries(AVA).map(([k,[t,s]])=>`<button type="button" role="radio" aria-checked="${avaDe()===k}" data-ava="${k}"><svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg><span>${t}</span></button>`).join('')+'</div><p class="err" role="alert"></p>';
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-goo]'))return entrar();
 const b=e.target.closest('[data-ava]');if(!b)return;
 const caja=b.parentElement,er=caja.nextElementSibling,todos=[...caja.children];er.textContent='';todos.forEach(x=>x.disabled=true);
 const {data,error}=await sb.auth.updateUser({data:{avatar:b.dataset.ava}});
 todos.forEach(x=>x.disabled=false);
 if(error){er.textContent='No se pudo guardar la foto. Intente de nuevo.';return}
 const suger=caja.id==='f1';ses={...ses,user:data.user};verFotos=false;pintar();
 if(suger){$('cuenta').hidden=false;$('cuenta').innerHTML='<p role="status">Listo. Puede cambiar su foto cuando quiera en el menú, en <a href="#mi-perfil">Mi perfil</a>.</p>'}
 else $('cf').focus()});
const msj=()=>`Te recomiendo Abogado de Bolsillo. Cuentas tu problema legal y un abogado te responde por escrito.\n\nInstala la app aquí: ${PLAY}\n\nAl registrarte, la app te preguntará si alguien te la recomendó. Escribe mi correo: ${ses.user.email}`;
document.addEventListener('click',async e=>{const b=e.target.closest('#rcb,#rcc');if(!b)return;const t=msj();
 if(b.id==='rcb'){if(navigator.share){try{await navigator.share({text:t});return}catch(x){if(x.name==='AbortError')return}}window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');return}
 try{await navigator.clipboard.writeText(t);$('rcs').textContent='Mensaje copiado.'}catch{$('rcs').textContent='No se pudo copiar. Mantenga presionado el mensaje de abajo para copiarlo.'}});
function pintar(){clearInterval(reloj); // barra, menu, perfil y sugerencias, segun la sesion
 const n=casos.length;
 $('quien').innerHTML=ses?`<a href="#mi-perfil" aria-label="Mi perfil: ${E(nom())}"><span class="nm">${E(nom().split(/\s+/)[0])}</span>${cara()}</a>`:listo?'<button type="button" data-goo>Entrar</button>':'';
 $('mq').innerHTML=ses?`${cara(56)}<div><b>${E(nom())}</b><small>${E(ses.user.email)}</small></div>`:'<div><b>Abogado de Bolsillo</b><small>No ha iniciado sesión</small></div>';
 $('ml').innerHTML='<a href="#nueva">Nueva consulta</a><a href="#mis-consultas">Mis consultas'+(n?`<span class="nro">${n}</span>`:'')+'</a><a href="#calculadora">Calculadora de finiquito</a><a href="#pension">Calculadora de pensión de alimentos</a><a href="#herencia">Calculadora de herencia</a><a href="#guias">Guías legales</a><a href="#mi-perfil">Mi perfil</a><a href="#recomendar">Recomendar a un amigo</a><a href="privacidad/">Política de privacidad</a>'+(ses?'<button type="button" id="salir">Cerrar sesión</button>':'<button type="button" data-goo>Continuar con Google</button>');
 if(ses)$('salir').onclick=async()=>{$('menu').close();try{await Promise.race([apagar(),new Promise(r=>setTimeout(r,2000))])}catch{}sb.auth.signOut()};
 const q=$('cuenta');q.hidden=!listo;
 if(!ses)q.innerHTML=(borrada?'<p class="warn" role="status"><b>Su cuenta fue eliminada.</b></p>':'')+'<p><b>¿Quiere guardar sus consultas y ver aquí la respuesta?</b> Entre con Google antes de escribir: con su cuenta tiene una consulta gratis al mes. También puede consultar sin cuenta.</p><button type="button" data-goo>Continuar con Google</button>';
 else if(pideDatos()){q.hidden=false;if(!$('fd1'))q.innerHTML=fDatos('fd1','Guardar y continuar')}
 else if(previa&&pagar)q.innerHTML='<p>¿Prefiere esperar su próxima consulta gratis?</p><button type="button" data-pg="0">Volver</button>';
 else if(previa){const u=casos.find(c=>c.respuesta);
  q.innerHTML=(pend?'<p>Puede seguirla en <a href="#mis-consultas">Mis consultas</a>. Ahí verá también la respuesta.</p>'+cajaAvisos():'<p><a class="bt" href="#mis-consultas">Ver la respuesta</a></p>')+(prox?cajaReloj():'')
  +(pend?'':'<h2>¿Tiene otro problema legal?</h2><p>Puede consultarlo ahora como consulta pagada. Le enviaré el precio antes de responder.</p><button type="button" data-pg="1">Hacer una consulta pagada</button>'+(u?`<h2>¿Quiere que siga con su caso?</h2><p>Puede contactarme por WhatsApp.</p>${waBtn(u.carpeta.slice(0,8).toUpperCase())}`:''))}
 else{let no=0;try{no=localStorage.getItem('sin-foto')}catch{}
  if(avaDe()||no)q.hidden=true;
  else{q.innerHTML=`<h2>Le damos la bienvenida, ${E(nom().split(/\s+/)[0])}</h2><p>Elija una foto para su perfil.</p>${elegir('f1')}<button type="button" id="nof">Ahora no</button>`;$('nof').onclick=()=>{try{localStorage.setItem('sin-foto','1')}catch{}q.hidden=true}}}
 $('lista').innerHTML=!listo?'<p>Cargando…</p>':!ses?pedir('Entre con su cuenta para ver las consultas que ha hecho y sus respuestas.'):fallo?'<p class="err">No se pudieron cargar sus consultas. Recargue la página.</p>':!n?'<div class="cta"><p>Todavía no ha hecho consultas con esta cuenta. Tiene una gratis al mes.</p><a class="bt" href="#nueva">Hacer una consulta</a></div>':(casos.some(c=>c.estado==='nueva')&&avE!=='no'&&avE!=='negado'?`<div class="cta">${cajaAvisos()}</div>`:'')+casos.map((c,i)=>{const k=c.carpeta.slice(0,8).toUpperCase();return `<details class="caso"${i?'':' open'}><summary><span><b>${E(c.materia)}</b><small>${c.de_pago?'De pago · ':''}${fecha(c)} · Código ${k}</small></span><span class="st">${c.estado==='propuesta'&&!c.respuesta?'Con propuesta de precio':ESTADO[c.estado]}</span></summary><h3>${c.voz?'Su consulta':'Lo que usted escribió'}</h3><p class="rel">${E(c.relato)}</p>${c.voz?`<p>Envió un mensaje de voz de ${mmss(c.voz)}.</p>`:''}`+(c.respuesta?`<h3>Respuesta del abogado</h3><p class="rel">${E(c.respuesta)}</p>`:c.estado==='nueva'?`<p class="warn">Recibirá ${c.de_pago?'el precio':'la respuesta'} en un máximo de 2 días hábiles.</p>`:'')+(c.monto?`<h3>Propuesta</h3><p>${E(c.servicio)}: <b>$${Number(c.monto).toLocaleString('es-CL')}</b></p>`+(c.estado==='propuesta'&&!c.respuesta?`<p>Si acepta, escríbame por WhatsApp para coordinar el pago.</p>${waBtn(k,'recibí la propuesta para mi consulta')}`:''):'')+(c.respuesta&&!c.de_pago?`<p class="warn">Con esto respondo su consulta gratuita. Si desea que continúe con su caso, puede contactarme por WhatsApp.<br><br>${waBtn(k)}</p>`:'')+'</details>'}).join('');
 $('rec').innerHTML=!listo?'<p>Cargando…</p>':!ses?pedir('Entre con su cuenta para recomendar la app con su correo.'):`<div class="cta"><ol class="pasos"><li><b>Comparta la app con su amigo</b><p>Use el botón de abajo. El mensaje ya va escrito.</p></li><li><b>Su amigo instala la app</b><p>El mensaje lleva el enlace a Google Play.</p></li><li><b>Su amigo escribe el correo de usted</b><p>Al registrarse, la app le pregunta: “¿Alguien le recomendó la app?”. Ahí debe poner <b class="mio">${E(ses.user.email)}</b></p></li></ol><div class="row"><button type="button" class="p" id="rcb">Compartir la app</button> <button type="button" id="rcc">Copiar el mensaje</button></div><p id="rcs" role="status"></p></div><h2>Mensaje que recibirá su amigo</h2><p class="rel">${E(msj())}</p>`;
 $('perf').innerHTML=!listo?'<p>Cargando…</p>':!ses?pedir('Entre con su cuenta para ver su perfil.'):`<div class="cta"><div class="yo">${cara(84)}<div><b>${E(nom())}</b><small>${E(ses.user.email)}</small></div></div>${avaDe()&&!verFotos?'<button type="button" id="cf">Cambiar foto de perfil</button>':`<h2>Elija su foto</h2>${elegir('f2')}${avaDe()?'<button type="button" id="cf">Cancelar</button>':''}`}</div><div class="cta"><h2>Mis datos</h2>${fDatos('fd2','Guardar datos')}</div><div class="cta"><h2>Color de la app</h2>${colores()}</div><div class="cta"><h2>Avisos</h2>${cajaAvisos(1)}</div><div class="cta"><h2>Eliminar mi cuenta</h2><p>Se borran su cuenta, sus consultas, las respuestas y sus documentos. Solo se conservan los casos pagados, como respaldo del trabajo profesional.</p><button type="button" id="elc">Eliminar mi cuenta</button><div class="warn" id="elp" hidden><b>¿Eliminar su cuenta?</b><p>No se puede deshacer.</p><p class="err" id="ele" role="alert"></p><div class="row"><button type="button" id="els">Sí, eliminar</button><button type="button" id="eln">Cancelar</button></div></div></div>`;
 if(ses&&listo){
  if($('cf'))$('cf').onclick=()=>{verFotos=!verFotos;pintar();(verFotos?document.querySelector('#f2 [aria-checked=true]'):$('cf')).focus()};
  $('elc').onclick=()=>{$('elc').hidden=true;$('elp').hidden=false;$('eln').focus()};$('eln').onclick=()=>{$('elp').hidden=true;$('elc').hidden=false;$('elc').focus()};
  $('els').onclick=async()=>{const b=$('els');b.disabled=true;b.textContent='Eliminando…';$('ele').textContent='';
   try{if(fallo)throw 0;
    for(const c of casos.filter(c=>c.estado!=='pagada')){const d=await sb.storage.from('documentos').list(c.carpeta);if(d.error)throw d.error;if(d.data.length){const q=await sb.storage.from('documentos').remove(d.data.map(x=>c.carpeta+'/'+x.name));if(q.error)throw q.error}}
    const z=await sb.rpc('eliminar_mi_cuenta');if(z.error)throw z.error;
    try{const s=PUEDE&&await (await reg()).pushManager.getSubscription();if(s)await s.unsubscribe()}catch{}borrada=true;$('form').reset();comunas();vista();$('ok').hidden=true;try{localStorage.removeItem('sin-foto')}catch{}await sb.auth.signOut({scope:'local'});ses=null;await cuenta();location.hash='#nueva';
   }catch{$('ele').textContent='No se pudo eliminar. Intente de nuevo o escriba a abg.danielmamani@gmail.com.';b.disabled=false;b.textContent='Sí, eliminar'}}}
 if($('cr')){tic();if($('cr'))reloj=setInterval(tic,1000)}
 verForm();puerta()}
// Para que el aviso del celular sepa si es una respuesta o una nueva consulta gratis
const recordar=()=>{if('caches' in window)caches.open('fecha-gratis').then(c=>prox?c.put('/consultas/fecha-gratis',new Response(String(prox))):c.delete('/consultas/fecha-gratis')).catch(()=>{})};
async function cuenta(){
 const cg=ses?.user.user_metadata?.color;if(cg)pintaColor(cg);
 if(!ses){casos=[];dat=null;fallo=previa=pagar=false;pend=null;prox=0;recordar();listo=true;return pintar()}
 const {data,error}=await sb.from('consultas').select('voz,de_pago,gratis_desde,carpeta,creada,materia,relato,estado,respuesta,servicio,monto,nombre,celular,region,comuna').eq('usuario',ses.user.id).order('creada',{ascending:false});
 if(!ses)return;
 casos=data||[];fallo=!!error;listo=true;const u=casos[0];pend=casos.find(c=>c.estado==='nueva')||null;prox=Math.max(0,...casos.filter(c=>c.estado!=='rechazada'&&c.gratis_desde).map(c=>+new Date(c.gratis_desde)).filter(t=>t>Date.now()));previa=!!(pend||prox);if(!previa||pend)pagar=false;recordar();
 if(!$('correo').value)$('correo').value=ses.user.email;
 if(!$('nombre').value)$('nombre').value=conDatos()?nom():u?.nombre||meta().full_name||'';
 if(!$('fono').value)$('fono').value=meta().celular||'';
 if(u&&!$('region').value){if(!$('fono').value)$('fono').value=u.celular||'';$('region').value=u.region;comunas();$('comuna').value=u.comuna}
 pintar();verAvisos().then(pintar).catch(()=>{})}
const CAMPOS=['contra','relato','nombre','correo','fono'];
if(GOOGLE){const t=document.createElement('script');t.src='panel/supabase.js?v=4ec3b7e8';t.onload=()=>{sb=supabase.createClient(URL_,KEY,{auth:{storageKey:'consultas-cliente',flowType:'pkce'}});
 try{const b=JSON.parse(sessionStorage.getItem('borrador'));sessionStorage.removeItem('borrador');if(b)CAMPOS.forEach(i=>{if(b[i])$(i).value=b[i]});vista()}catch{}
 let ult;const pon=s=>{const id=s?.user?.id??null;ses=s;if(id===ult)return;ult=id;setTimeout(cuenta)};
 sb.auth.onAuthStateChange((_,s)=>pon(s));sb.auth.getSession().then(({data})=>pon(data.session))};t.onerror=()=>{sinRed=true;puerta()};document.head.append(t)}
pintaColor(colAct());uiCalc();uiPens();uiHere();uiVoz();ruta();pintar();
if('serviceWorker' in navigator)navigator.serviceWorker.register('/consultas/sw.js',{scope:'/consultas/'}).catch(()=>{});
$('form').onsubmit=async e=>{e.preventDefault();if(enviando||$('web').value)return;
 const m=document.querySelector('[name=mat]:checked'),fs=[...$('arch').files];
 document.querySelectorAll('.fe').forEach(x=>x.remove());document.querySelectorAll('.mal').forEach(x=>x.classList.remove('mal'));
 const bad=[[!m,'m0','Elija la materia de su consulta.'],[v('contra').length>200,'contra','El nombre de la otra parte es muy largo.'],[$('psi').checked&&!v('fecha'),'fecha','Indique la fecha del plazo o audiencia.'],[vozOn()&&v('tema').length<5,'tema','Escriba en una frase de qué se trata.'],[vozOn()&&!vb,'vz',rec?'Presione “Terminar” en la grabación antes de enviar.':'Grabe su mensaje de voz, o elija “Escribir”.'],[!vozOn()&&v('relato').length<20,'relato','Cuente un poco más sobre su caso, con al menos una frase completa.'],[fs.length>3,'arch','Puede adjuntar hasta 3 archivos.'],[fs.some(f=>!TIPO[ext(f)]),'arch','Solo se aceptan archivos PDF, Word (.docx), JPG o PNG.'],[fs.some(f=>f.size>(foto(f)?31457280:5242880)),'arch','Cada archivo puede pesar hasta 5 MB.'],[!v('nombre')||v('nombre').length>120,'nombre','Escriba su nombre.'],[!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('correo')),'correo','Escriba un correo válido.'],[v('fono').length>30,'fono','Revise su número de celular.'],[$('c3').checked&&!v('fono'),'fono','Escriba su celular para contactarle por WhatsApp.'],[!v('region'),'region','Elija su región.'],[!v('comuna'),'comuna','Elija su comuna.'],[!$('c1').checked,'c1','Debe marcar que entiende el alcance de la orientación.'],[!$('c2').checked,'c2','Debe autorizar el uso de sus datos para recibir la respuesta.']].filter(x=>x[0]);
 $('err').textContent=bad.length?`La consulta todavía no se envía: ${bad.length===1?'falta 1 dato':'faltan '+bad.length+' datos'}, marcado${bad.length===1?'':'s'} en rojo.`:'';
 if(bad.length){const cajas=bad.map(([,i,t])=>{const c=i==='m0'?$('mat'):$(i).closest('.chk,.f'),p=document.createElement('p');p.className='err fe';p.textContent=t;c.classList.add('mal');i==='m0'?c.before(p):c.after(p);return i==='m0'?p:c});$(bad[0][1]).focus({preventScroll:true});cajas[0].scrollIntoView({block:'center'});return}
 const pg=pagar&&previa,vz=vozOn()&&vozArch();enviando=true;$('env').disabled=true;$('env').textContent='Enviando…';carpeta??=crypto.randomUUID();
 try{
  const r=await post('/rest/v1/consultas','application/json',JSON.stringify({carpeta,materia:m.value,contraparte:v('contra')||'No indicó',plazo:$('psi').checked?v('fecha'):null,relato:vz?v('tema'):v('relato'),...(vz?{voz:vseg}:{}),nombre:v('nombre'),correo:v('correo'),celular:v('fono')||null,whatsapp:$('c3').checked,region:v('region'),comuna:v('comuna'),acepta:true,...(pg?{de_pago:true}:{})}),{Prefer:'return=minimal'});
  if(!r.ok&&r.status!==409){const t=await r.text();throw new Error(t.includes('limite de consultas')?'limite':t.includes('ya uso su orientacion')?'previa':t.includes('consulta pendiente')?'pendiente':'falla')}
  const mal=[];let faltaVoz=false;const cv=carpeta;if(vz){$('env').textContent='Subiendo su mensaje de voz…';faltaVoz=!await subirVoz(cv,vz)}
  for(const [i,g] of fs.entries()){$('env').textContent=`Subiendo archivo ${i+1} de ${fs.length}…`;
   const f=await achicar(g);if(f.size>5242880){mal.push(g.name);continue}
   const n=`${i+1}-`+f.name.normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\w.-]+/g,'_').slice(-80);
   try{const u=await post(`/storage/v1/object/documentos/${carpeta}/${n}`,TIPO[ext(f)],f);if(!u.ok)mal.push(g.name)}catch{mal.push(g.name)}}
  const cod=carpeta.slice(0,8).toUpperCase(),ok=$('ok'),correo=v('correo');
  ok.innerHTML='<h2>Su consulta fue recibida</h2><p>Código: <b id="cod"></b></p><p>'+(pg?'Le enviaré el precio':'Le responderé')+' a <b id="cor"></b> en un máximo de 2 días hábiles. Revise también la carpeta de spam.</p><div class="warn" id="fv" hidden><b>Falta enviar su mensaje de voz.</b><p>No se pudo subir. Revise su conexión y no cierre esta página.</p><button type="button" id="fvb">Reintentar</button></div><p class="warn" id="mal" hidden></p><p>Si su plazo vence antes, busque ayuda presencial de inmediato.</p>';
  $('cod').textContent=cod;$('cor').textContent=correo;
  if(faltaVoz){$('fv').hidden=false;$('fvb').onclick=async e=>{const b=e.target;b.disabled=true;b.textContent='Enviando…';if(await subirVoz(cv,vz))$('fv').innerHTML='<b role="status">Su mensaje de voz ya se envió.</b>';else{b.disabled=false;b.textContent='Reintentar'}}}
  if(mal.length){$('mal').hidden=false;$('mal').textContent='No se pudieron subir estos archivos: '+mal.join(', ')+'. Envíelos a abg.danielmamani@gmail.com e indique su código.'}
  $('form').reset();if(VOK)vBorra();comunas();vista();carpeta=null;$('form').hidden=true;ok.hidden=false;ok.focus();if(ses)await cuenta();ok.scrollIntoView();
 }catch(x){$('err').textContent=x.message==='previa'?'Todavía no tiene disponible otra consulta gratis. Revise Mis consultas en el menú.':x.message==='pendiente'?'Tiene una consulta en revisión. Podrá enviar otra cuando reciba la respuesta.':x.message==='limite'?'Se alcanzó el máximo de consultas por ahora. Intente mañana o escriba a abg.danielmamani@gmail.com.':'No se pudo enviar. Su texto sigue aquí: intente de nuevo o escriba a abg.danielmamani@gmail.com.'}
 enviando=false;$('env').disabled=false;$('env').textContent=txtEnv()};
}
