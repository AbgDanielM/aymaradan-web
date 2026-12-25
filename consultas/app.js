{
const URL_='https://ogilfhowaqaaeessstyl.supabase.co',KEY='sb_publishable_S8lWtTS9DPnl3_Fcw9QG0w_vmX6xUsJ'; // clave publica: los permisos los controla la base de datos
const $=i=>document.getElementById(i),v=i=>$(i).value.trim();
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
const post=(ruta,tipo,body,mas)=>fetch(URL_+ruta,{method:'POST',headers:{apikey:KEY,'Content-Type':tipo,...mas},body});
let carpeta=null,enviando=false;
$('form').onsubmit=async e=>{e.preventDefault();if(enviando||$('web').value)return;
 const m=document.querySelector('[name=mat]:checked'),fs=[...$('arch').files];
 const bad=[[!m,'m0','Elija la materia de su consulta.'],[!v('contra'),'contra','Indique quién es la otra parte, o escriba “ninguna”.'],[v('contra').length>200,'contra','El nombre de la otra parte es muy largo.'],[$('psi').checked&&!v('fecha'),'fecha','Indique la fecha del plazo o audiencia.'],[v('relato').length<20,'relato','Cuente un poco más sobre su caso.'],[fs.length>5,'arch','Puede adjuntar hasta 5 archivos.'],[fs.some(f=>!TIPO[ext(f)]),'arch','Solo se aceptan archivos PDF, Word (.docx), JPG o PNG.'],[fs.some(f=>f.size>10485760),'arch','Cada archivo puede pesar hasta 10 MB.'],[!v('nombre')||v('nombre').length>120,'nombre','Escriba su nombre.'],[!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('correo')),'correo','Escriba un correo válido.'],[v('fono').length>30,'fono','Revise su número de celular.'],[$('c3').checked&&!v('fono'),'fono','Escriba su celular para contactarle por WhatsApp.'],[!v('region'),'region','Elija su región.'],[!v('comuna'),'comuna','Elija su comuna.'],[!$('c1').checked,'c1','Debe marcar que entiende el alcance de la orientación.'],[!$('c2').checked,'c2','Debe autorizar el uso de sus datos para recibir la respuesta.']].find(x=>x[0]);
 $('err').textContent=bad?bad[2]:'';if(bad){$(bad[1]).focus();return}
 enviando=true;$('env').disabled=true;$('env').textContent='Enviando…';carpeta??=crypto.randomUUID();
 try{
  const r=await post('/rest/v1/consultas','application/json',JSON.stringify({carpeta,materia:m.value,contraparte:v('contra'),plazo:$('psi').checked?v('fecha'):null,relato:v('relato'),nombre:v('nombre'),correo:v('correo'),celular:v('fono')||null,whatsapp:$('c3').checked,region:v('region'),comuna:v('comuna'),acepta:true}),{Prefer:'return=minimal'});
  if(!r.ok&&r.status!==409){const t=await r.text();throw new Error(t.includes('limite de consultas')?'limite':'falla')}
  const mal=[];
  for(const [i,f] of fs.entries()){$('env').textContent=`Subiendo archivo ${i+1} de ${fs.length}…`;
   const n=`${i+1}-`+f.name.normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\w.-]+/g,'_').slice(-80);
   try{const u=await post(`/storage/v1/object/documentos/${carpeta}/${n}`,TIPO[ext(f)],f);if(!u.ok)mal.push(f.name)}catch{mal.push(f.name)}}
  const cod=carpeta.slice(0,8).toUpperCase(),ok=$('ok'),correo=v('correo');
  ok.innerHTML='<h2>Su consulta fue recibida</h2><p>Código: <b id="cod"></b></p><p>Le responderé a <b id="cor"></b> en un máximo de 2 días hábiles. Revise también la carpeta de spam.</p><p class="warn" id="mal" hidden></p><p>Si su plazo vence antes, busque ayuda presencial de inmediato.</p>';
  $('cod').textContent=cod;$('cor').textContent=correo;
  if(mal.length){$('mal').hidden=false;$('mal').textContent='No se pudieron subir estos archivos: '+mal.join(', ')+'. Envíelos a abg.danielmamani@gmail.com e indique su código.'}
  $('form').reset();comunas();vista();carpeta=null;$('form').hidden=true;ok.hidden=false;ok.focus();ok.scrollIntoView();
 }catch(x){$('err').textContent=x.message==='limite'?'Se alcanzó el máximo de consultas por ahora. Intente mañana o escriba a abg.danielmamani@gmail.com.':'No se pudo enviar. Su texto sigue aquí: intente de nuevo o escriba a abg.danielmamani@gmail.com.'}
 enviando=false;$('env').disabled=false;$('env').textContent='Enviar consulta gratis'};
}
