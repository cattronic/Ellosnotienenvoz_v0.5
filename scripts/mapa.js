// Mapa interactivo de fauna de Valvanera. Basado en los datos y funciones del proyecto original.
document.addEventListener('DOMContentLoaded', () => {
  const datosEspecies = {
    buho: {
      nombre: "Búho Orejudo",
      cientifico: "Asio clamator",
      estado: "Vulnerable",
      clase: "vulnerable",
      claseEstado: "vulnerable",
      imagen: "img/bbu.jpeg",
      descripcion: "El búho orejudo es una especie emblemática de los bosques andinos. Cumple un rol clave en el control de poblaciones de pequeños mamíferos.",
      habitat: "Bosques andinos y valles interandinos.",
      amenazas: "Deforestación, pérdida del hábitat y caza furtiva.",
      curioso: "Puede girar su cabeza hasta 270 grados.",
      dato: "Sus penachos de plumas no son orejas reales, sino estructuras para comunicarse y camuflarse."
    },

    abeja: {
      nombre: "Abeja sin Aguijón",
      cientifico: "Meliponini",
      estado: "En peligro",
      clase: "peligro",
      claseEstado: "peligro",
      imagen: "img/aveja.jpeg",
      descripcion: "Polinizador nativo fundamental para el mantenimiento de la flora andina.",
      habitat: "Zonas boscosas y de vegetación densa.",
      amenazas: "Uso de pesticidas y deforestación.",
      curioso: "No poseen aguijón funcional.",
      dato: "No pican para defenderse y producen una miel muy apreciada por sus propiedades medicinales."
    },

    lagartija: {
      nombre: "Lagartija Andina",
      cientifico: "Anolis heterodermus",
      estado: "En peligro",
      clase: "peligro",
      claseEstado: "peligro",
      imagen: "img/sraiguana.jpeg",
      descripcion: "Reptil de pequeño tamaño adaptado a las condiciones frías de la alta montaña.",
      habitat: "Matorrales andinos y bordes de bosque.",
      amenazas: "Pérdida de hábitat y especies invasoras.",
      curioso: "Puede cambiar de tono para camuflarse en el musgo.",
      dato: "Puede desprenderse de su cola para distraer a depredadores y luego regenerarla."
    },

    zorro: {
      nombre: "Zorro Cangrejero",
      cientifico: "Cerdocyon thous",
      estado: "Preocupación menor",
      clase: "menor",
      claseEstado: "menor",
      imagen: "img/zorro.jpeg",
      descripcion: "Mamífero de hábitos nocturnos que ayuda a la dispersión de semillas.",
      habitat: "Bosques secundarios y zonas rurales.",
      amenazas: "Atropellamientos y fragmentación del entorno.",
      curioso: "Es un omnívoro muy adaptable.",
      dato: "A pesar de su nombre, en la reserva consume principalmente frutos silvestres e insectos."
    },

    tigrillo: {
      nombre: "Tigrillo Lanudo",
      cientifico: "Leopardus tigrinus",
      estado: "Vulnerable",
      clase: "vulnerable",
      claseEstado: "vulnerable",
      imagen: "img/tigrillo.jpeg",
      descripcion: "Pequeño felino silvestre adaptado a la vida arbórea y cazador nocturno.",
      habitat: "Bosques de niebla andinos.",
      amenazas: "Caza y fragmentación del bosque.",
      curioso: "Posee tobillos flexibles para trepar fácilmente.",
      dato: "Su espeso pelaje le permite resistir fríos extremos a más de 3.000 metros de altitud."
    },

    zariguella: {
      nombre: "Zarigüeya",
      cientifico: "Didelphis pernigra",
      estado: "Preocupación menor",
      clase: "menor",
      claseEstado: "menor",
      imagen: "img/zarihuela.jpeg",
      descripcion: "Marsupial nativo fundamental para el control de insectos y plagas.",
      habitat: "Bosques y áreas periurbanas.",
      amenazas: "Ataques de perros y desinformación.",
      curioso: "Transporta a sus crías en un marsupio.",
      dato: "Lleva a sus crías dentro de un marsupio y posee gran resistencia natural a toxinas."
    },

    comadreja: {
      nombre: "Comadreja",
      cientifico: "Mustela nivalis",
      estado: "Preocupación menor",
      clase: "menor",
      claseEstado: "menor",
      imagen: "img/comaderja.jpeg",
      descripcion: "Pequeño mamífero carnívoro de cuerpo alargado y ágil, clave en el control biológico de roedores.",
      habitat: "Bosques, pastizales, zonas agrícolas y matorrales densos.",
      amenazas: "Pérdida de hábitat, envenenamiento indirecto por raticidas y fragmentación de su entorno.",
      curioso: "Tiene un metabolismo tan acelerado que necesita consumir hasta el 40% de su peso corporal diariamente.",
      dato: "Es el carnívoro más pequeño del mundo y un hábil cazador capaz de perseguir presas dentro de sus propias madrigueras."
    },

    tingua: {
      nombre: "Tingua Azul",
      cientifico: "Porphyrio martinica",
      estado: "Vulnerable",
      clase: "vulnerable",
      claseEstado: "vulnerable",
      imagen: "img/tingua.jpeg",
      descripcion: "Ave acuática reconocida por su plumaje brillante y largas patas.",
      habitat: "Humedales y zonas lacustres.",
      amenazas: "Contaminación hídrica y pérdida de humedales.",
      curioso: "Realiza migraciones locales durante el año.",
      dato: "Realiza migraciones locales durante la temporada de lluvias buscando nuevos humedales."
    },

    curi: {
      nombre: "Curí",
      cientifico: "Cavia porcellus",
      estado: "Preocupación menor",
      clase: "menor",
      claseEstado: "menor",
      imagen: "img/mortadela.jpeg",
      descripcion: "Roedor nativo herbívoro de vital importancia ecosistémica.",
      habitat: "Pastizales altos y humedales.",
      amenazas: "Destrucción del hábitat nativo.",
      curioso: "Se comunican mediante silbidos entre la vegetación.",
      dato: "Es el ancestro silvestre directo de los cobayos o cuyes domésticos."
    }
  };

  const mapa = document.getElementById('mapaInteractivo');
  const modalFicha = document.getElementById('modalFicha');
  const modalFormulario = document.getElementById('modalFormulario');
  const formNuevoPunto = document.getElementById('formNuevoPunto');
  const btnEliminarReporte = document.getElementById('btnEliminarReporte');
  let tempX = 0, tempY = 0, idReporteSeleccionado = null;
  const $ = id => document.getElementById(id);
  const safeRead = () => { try { return JSON.parse(localStorage.getItem('reportesValvanera') || '[]'); } catch { return []; } };
  const safeWrite = data => localStorage.setItem('reportesValvanera', JSON.stringify(data));

  function abrirModal(modal) { if (!modal) return; modal.classList.add('activo'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function cerrarModales() {
    [modalFicha, modalFormulario].forEach(m => { if (m) { m.classList.remove('activo'); m.setAttribute('aria-hidden','true'); } });
    document.body.style.overflow=''; idReporteSeleccionado=null;
    if (btnEliminarReporte) btnEliminarReporte.hidden=true;
    if (formNuevoPunto) formNuevoPunto.reset();
  }
  function mostrarFicha(datos, reporte=false) {
    if (!datos) return;
    $('modalNombre').textContent=datos.nombre || 'Nota de visitante';
    $('modalCientifico').textContent=datos.cientifico || 'Avistamiento o comentario comunitario';
    $('modalDescripcion').textContent=datos.descripcion || datos.comentario || '';
    $('modalEstado').textContent=datos.estado || 'Aporte ciudadano';
    $('modalEstado').className='modal-badge '+(reporte?'reporte':(datos.claseEstado || datos.clase || ''));
    const img=$('modalImagen');
    if(datos.imagen){img.src=datos.imagen;img.alt=datos.nombre || 'Imagen del avistamiento';img.style.display='block';}
    else {img.removeAttribute('src');img.alt='';img.style.display='none';}
    $('modalHabitat').textContent=datos.habitat || '';
    $('modalAmenazas').textContent=datos.amenazas || '';
    $('modalCurioso').textContent=datos.curioso || '';
    document.querySelectorAll('.modal-info-box').forEach(box=>box.style.display=reporte?'none':'block');
    if(btnEliminarReporte) btnEliminarReporte.hidden=!reporte;
    abrirModal(modalFicha);
  }
  document.querySelectorAll('#mapaInteractivo .punto[data-animal]').forEach(btn=>btn.addEventListener('click',e=>{
    e.stopPropagation(); const key=btn.dataset.animal; mostrarFicha(datosEspecies[key]);
  }));
  function crearPuntoEnMapa(reporte) {
    if(!mapa || mapa.querySelector(`.punto.usuario[data-id="${reporte.id}"]`)) return;
    const btn=document.createElement('button'); btn.type='button'; btn.className='punto usuario'; btn.textContent='📍';
    btn.style.left=`${reporte.x}%`; btn.style.top=`${reporte.y}%`; btn.dataset.id=reporte.id;
    btn.setAttribute('aria-label','Abrir nota de visitante');
    btn.addEventListener('click',e=>{e.stopPropagation();idReporteSeleccionado=reporte.id;mostrarFicha({nombre:'Nota de visitante',cientifico:'Avistamiento o comentario comunitario',comentario:reporte.comentario,imagen:reporte.imagen},true);});
    mapa.appendChild(btn);
  }
  function cargarNotasGuardadas(){ if(!mapa)return; mapa.querySelectorAll('.punto.usuario').forEach(el=>el.remove()); safeRead().forEach(crearPuntoEnMapa); }
  if(mapa) mapa.addEventListener('click',e=>{
    if(e.target.closest('.punto')) return;
    const rect=mapa.getBoundingClientRect(); tempX=Number(((e.clientX-rect.left)/rect.width*100).toFixed(2)); tempY=Number(((e.clientY-rect.top)/rect.height*100).toFixed(2));
    if(formNuevoPunto) formNuevoPunto.reset(); abrirModal(modalFormulario); $('inputComentario').focus({preventScroll:true});
  });
  if(formNuevoPunto) formNuevoPunto.addEventListener('submit',e=>{
    e.preventDefault(); const comentario=$('inputComentario').value.trim(); if(!comentario)return;
    const archivo=$('inputImagen').files[0];
    const guardar=imagen=>{const nota={id:Date.now(),x:tempX,y:tempY,comentario,imagen};try{const datos=safeRead();datos.push(nota);safeWrite(datos);crearPuntoEnMapa(nota);cerrarModales();}catch(err){alert('No se pudo guardar la nota. Prueba con una imagen más pequeña.');}};
    if(archivo){if(!archivo.type.startsWith('image/')){alert('Selecciona un archivo de imagen.');return;}if(archivo.size>1_500_000){alert('La imagen pesa más de 1.5 MB. Elige una más pequeña para guardarla en este navegador.');return;}const reader=new FileReader();reader.onload=ev=>guardar(ev.target.result);reader.readAsDataURL(archivo);}else guardar('');
  });
  if(btnEliminarReporte) btnEliminarReporte.addEventListener('click',()=>{if(!idReporteSeleccionado)return;if(!confirm('¿Quieres eliminar esta nota del mapa?'))return;safeWrite(safeRead().filter(r=>String(r.id)!==String(idReporteSeleccionado)));const pin=mapa.querySelector(`.punto.usuario[data-id="${idReporteSeleccionado}"]`);if(pin)pin.remove();cerrarModales();});
  document.querySelectorAll('[data-cerrar]').forEach(btn=>btn.addEventListener('click',cerrarModales));
  [modalFicha,modalFormulario].forEach(modal=>modal?.addEventListener('click',e=>{if(e.target===modal)cerrarModales();}));
  window.addEventListener('keydown',e=>{if(e.key==='Escape')cerrarModales();});
  cargarNotasGuardadas();
});