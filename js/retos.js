// Contenido del juego: las apps falsas, sus bugs y las descripciones.
// Para agregar un reto nuevo, sigue el formato de los que hay en NUEVOS.

const TYPES={seguridad:{es:"Seguridad",en:"Security"},codigo:{es:"Código",en:"Code"},visual:{es:"Visual",en:"Visual"},logica:{es:"Lógica",en:"Logic"},validacion:{es:"Validación",en:"Validation"},texto:{es:"Texto",en:"Copy"}};

const B=(id,t,st)=>`<span data-bug="${id}" style="display:inline-block;padding:2px 4px;${st||""}">${t}</span>`;
const BR=(c,l,n)=>`<div class="brand"><div class="logo" style="background:${c}">${l}</div>${n}</div>`;
const ROW=(a,b,bug,st)=>`<div class="row"${bug?` data-bug="${bug}"`:""} style="${st||""}"><span>${a}</span><span>${b}</span></div>`;
const BTN=(c,t,bug)=>`<div class="btn" style="background:${c}"${bug?` data-bug="${bug}"`:""}>${t}</div>`;
const CARD=(inner,bug,st)=>`<div class="note-card"${bug?` data-bug="${bug}"`:""} style="${st||""}">${inner}</div>`;
const PIC=(svg,bug,bg)=>`<div${bug?` data-bug="${bug}"`:""} style="height:118px;background:${bg||"#ece6dc"};border-radius:14px;display:grid;place-items:center;margin:10px 0;overflow:hidden">${svg}</div>`;
const SM=t=>`<div class="small">${t}</div>`;
const BAR=(pct,c,bug)=>`<div${bug?` data-bug="${bug}"`:""} style="padding:6px 0"><div style="height:10px;background:#e6e6ec;border-radius:10px"><div style="height:10px;width:${pct}%;background:${c};border-radius:10px"></div></div></div>`;
const CHIP=(t,st)=>`<span style="display:inline-block;padding:6px 10px;border-radius:20px;border:1.5px solid #cfd0d8;font-size:13px;font-weight:600;background:#fff;${st||""}">${t}</span>`;
const SV={
dog:`<svg width="96" height="96" viewBox="0 0 100 100"><ellipse cx="22" cy="40" rx="12" ry="24" fill="#8a5a33"/><ellipse cx="78" cy="40" rx="12" ry="24" fill="#8a5a33"/><circle cx="50" cy="52" r="32" fill="#c98a52"/><ellipse cx="50" cy="66" rx="16" ry="12" fill="#f1d3b0"/><circle cx="38" cy="46" r="4" fill="#222"/><circle cx="62" cy="46" r="4" fill="#222"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#222"/><path d="M50 64v6M44 72q6 4 12 0" stroke="#222" stroke-width="2" fill="none"/></svg>`,
cat:`<svg width="96" height="96" viewBox="0 0 100 100"><path d="M20 30 26 6 42 24ZM80 30 74 6 58 24Z" fill="#7d7f86"/><circle cx="50" cy="54" r="32" fill="#9a9ca3"/><ellipse cx="38" cy="50" rx="4" ry="6" fill="#2b8a3e"/><ellipse cx="62" cy="50" rx="4" ry="6" fill="#2b8a3e"/><path d="M46 62h8l-4 4Z" fill="#e64980"/><path d="M30 64H12M30 68l-16 6M70 64h18M70 68l16 6" stroke="#555" stroke-width="1.5"/></svg>`,
ice:`<svg width="80" height="96" viewBox="0 0 80 100"><path d="M22 48h36L40 96Z" fill="#e0a458"/><path d="M28 56l22 22M40 52l14 14M22 58l30 30" stroke="#b97a2f" stroke-width="2"/><circle cx="30" cy="40" r="14" fill="#f7a8c4"/><circle cx="50" cy="40" r="14" fill="#fff3bf"/><circle cx="40" cy="24" r="14" fill="#8ce99a"/></svg>`,
snow:`<svg width="200" height="110" viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice"><rect width="200" height="110" fill="#cfe3f5"/><path d="M0 110 50 40 90 85 130 30 200 110Z" fill="#7b8fa6"/><path d="M38 57 50 40 62 57 56 54 50 60 44 54ZM118 47 130 30 142 47 136 44 130 50 124 44Z" fill="#fff"/><g fill="#fff"><circle cx="20" cy="20" r="3"/><circle cx="70" cy="15" r="2.5"/><circle cx="160" cy="25" r="3"/><circle cx="180" cy="60" r="2"/><circle cx="100" cy="12" r="2"/></g></svg>`,
brownie:`<svg width="120" height="96" viewBox="0 0 120 100"><g transform="rotate(180 60 50)"><ellipse cx="60" cy="78" rx="50" ry="10" fill="#fff" stroke="#ccc"/><path d="M28 74 34 40h52l6 34Z" fill="#5b3a29"/><path d="M34 40h52l-4-8H38Z" fill="#7a4e36"/><circle cx="48" cy="34" r="4" fill="#e03131"/><text x="60" y="96" font-size="11" text-anchor="middle" fill="#555" font-family="sans-serif">Brownie</text></g></svg>`,
painting:`<svg width="300" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#1b2a49"/><circle cx="72" cy="28" r="12" fill="#ffe8a3"/><path d="M0 70 30 50 55 66 80 48 100 60V100H0Z" fill="#2f4b3a"/><path d="M0 84 40 72 70 82 100 74V100H0Z" fill="#1f3528"/></svg>`,
rose:`<svg width="300" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#f1ede6"/><circle cx="50" cy="38" r="18" fill="#c92a2a"/><path d="M50 26q10 8 0 18q-10-8 0-18" fill="#a51111"/><path d="M50 56V92" stroke="#2b8a3e" stroke-width="3"/><path d="M50 72q14-6 20 2q-12 6-20-2" fill="#2b8a3e"/></svg>`,
fr:`<svg width="34" height="24" viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/></svg>`,
rain:`<svg width="64" height="56" viewBox="0 0 64 56"><path d="M16 34a10 10 0 0 1 2-20 14 14 0 0 1 27 4 8 8 0 0 1 3 16Z" fill="#868e96"/><path d="M20 40l-4 10M32 40l-4 10M44 40l-4 10" stroke="#1c7ed6" stroke-width="3" stroke-linecap="round"/></svg>`,
sea:`<svg width="300" height="118" viewBox="0 0 300 118" preserveAspectRatio="xMidYMid slice"><rect width="300" height="118" fill="#74c0fc"/><path d="M0 0H150Q120 60 140 118H0Z" fill="#b2f2bb"/><path d="M20 30h110M40 70h90M60 10v100" stroke="#fff" stroke-width="5"/><path d="M170 30q10-6 20 0t20 0M200 80q10-6 20 0t20 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="60" cy="70" r="6" fill="#e03131"/><g transform="translate(222 46)"><circle cx="0" cy="16" r="7" fill="#222"/><circle cx="26" cy="16" r="7" fill="#222"/><path d="M0 16 8 4h12l6 12" stroke="#f03e3e" stroke-width="5" fill="none"/></g></svg>`,
city:`<svg width="300" height="118" viewBox="0 0 300 118" preserveAspectRatio="xMidYMid slice"><rect width="300" height="118" fill="#e9ecef"/><g fill="#ced4da"><rect x="10" y="10" width="70" height="40"/><rect x="100" y="10" width="80" height="40"/><rect x="200" y="10" width="90" height="40"/><rect x="10" y="68" width="70" height="40"/><rect x="100" y="68" width="80" height="40"/><rect x="200" y="68" width="90" height="40"/></g><path d="M0 59h300M90 0v118M190 0v118" stroke="#fff" stroke-width="10"/><path d="M20 59H190V20" stroke="#1971c2" stroke-width="4" fill="none" stroke-dasharray="6 4"/><g transform="translate(222 76)"><rect width="34" height="18" rx="5" fill="#1971c2"/><circle cx="8" cy="18" r="4" fill="#222"/><circle cx="26" cy="18" r="4" fill="#222"/></g></svg>`,
shield:`<svg style="flex:none" width="44" height="22" viewBox="0 0 20 24" preserveAspectRatio="none"><path d="M2 2h16v10q0 8-8 11Q2 20 2 12Z" fill="#2b8a3e" stroke="#fff" stroke-width="2"/></svg>`,
heart:`<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 21 3 12a5 5 0 0 1 9-6 5 5 0 0 1 9 6Z" fill="#e64980"/></svg>`
};

const NUEVOS=[
{id:"sabor",lvl:"facil",name:"Sabor Casero",what:"Una app de almuerzos y postres",
desc:"App para pedir el almuerzo del día y postres a domicilio. Muestra el menú con precios y cuánto se demora el pedido.",
html:`<div class="app">${BR("#d9480f","S","Sabor Casero")}<h2>Menú de hoy</h2>
${CARD(`<div class="row" style="padding:0"><div><b>Almuerzo del día</b>${SM("Frijoles, arroz, carne y tajadas")}</div><b>$16.000</b></div>`)}
${CARD(`<div class="row" style="padding:0"><b>Jugo natural</b><b>$4.000</b></div>`)}
${CARD(`<div class="row" style="padding:0"><div><b>Combo almuerzo + jugo</b>${SM("¡Ahorra pidiendo el combo!")}</div><b>$22.000</b></div>`,"combo")}
<div class="lbl" style="margin-top:14px">Postres</div>
${PIC(SV.brownie,"foto","#f8f1e7")}
${CARD(`<b>Cheesecake de maracuyá</b><div class="small">${B("gluten","Sin gluten · base de galleta de trigo","padding:2px 0")}</div>`)}
${ROW("Tu domicilio llega en","<b>-15 min</b>","llega")}
${BTN("#d9480f","Hacer pedido")}</div>`,
bugs:{foto:{t:"visual",es:["La foto del postre está de cabeza","La imagen del brownie aparece volteada."]},
combo:{t:"logica",es:["El combo sale más caro que por separado","Almuerzo de $16.000 y jugo de $4.000 suman $20.000, pero el combo cuesta $22.000."]},
gluten:{t:"texto",es:["Postre 'sin gluten' hecho con galleta","El cheesecake dice 'sin gluten' y su base es de galleta de trigo."]},
llega:{t:"logica",es:["El domicilio llega en -15 minutos","Un tiempo de entrega negativo: el pedido llegaría antes de pedirlo."]}}},

{id:"glow",lvl:"medio",name:"Glow",what:"Una tienda de maquillaje",
desc:"Tienda de maquillaje en línea. Muestra las reseñas, los tonos de cada producto y cuánto cuesta el envío.",
html:`<div class="app">${BR("#ae3ec9","G","Glow")}<h2>Base líquida Satín</h2>
<div data-bug="resena" style="padding:4px"><span style="color:#f59f00;font-size:18px;letter-spacing:2px">★★★★★★</span> <b>6/5</b>${SM("“Me encantó, dura todo el día”")}</div>
<div class="lbl">Tono</div>
<div data-bug="tonos" style="display:flex;gap:12px;padding:4px">${[["#c68e6b","Canela"],["#e0b48f","Arena"],["#8d5a3b","Canela"]].map(([c,n])=>`<div style="text-align:center"><div style="width:42px;height:42px;border-radius:50%;background:${c};margin:auto"></div><div class="small" style="color:#1c1c22">${n}</div></div>`).join("")}</div>
<div class="lbl">También te puede gustar</div>
<div data-bug="labial" style="display:flex;align-items:center;gap:10px;padding:6px;position:relative"><div style="width:42px;height:42px;border-radius:50%;background:#c2255c"></div><div style="position:absolute;left:30px;top:14px;width:120px;height:22px;background:#c2255c;border-radius:12px"></div><b>Labial Rubí · $38.000</b></div>
<div class="sum" style="margin-top:8px">${ROW("Subtotal","$120.000")}${ROW("Envío","$9.900","envio")}<div class="small" style="padding:0 4px">Envío gratis en compras desde $100.000</div>${ROW("<b>Total</b>","<b>$129.900</b>")}</div>
${BTN("#ae3ec9","Pagar")}</div>`,
bugs:{resena:{t:"logica",es:["Reseña de 6 de 5 estrellas","La calificación máxima es 5, pero la reseña muestra 6 estrellas."]},
tonos:{t:"texto",es:["Dos tonos distintos con el mismo nombre","Dos bases de color diferente se llaman 'Canela'."]},
labial:{t:"visual",es:["La muestra de color se sale del círculo","El color del labial desborda su círculo y tapa el nombre."]},
envio:{t:"logica",es:["Cobra envío aunque debería ser gratis","Dice 'envío gratis desde $100.000', pero cobra envío en una compra de $120.000."]}}},

{id:"fitpro",lvl:"medio",name:"FitPro",what:"Una app de entrenamiento",
desc:"App de gimnasio. Muestra tu semana de entrenamiento, el avance de tu meta y la rutina de hoy con sus descansos.",
html:`<div class="app">${BR("#f08c00","F","FitPro")}<h2>Tu semana</h2>
<div style="display:flex;gap:4px;flex-wrap:wrap">${CHIP("Lun","background:#f08c00;color:#fff;border-color:#f08c00")}${CHIP("Mar")}${CHIP("Mié")}<span data-bug="semana" style="display:inline-block">${CHIP("Lun")}</span>${CHIP("Vie")}${CHIP("Sáb")}${CHIP("Dom")}</div>
<div class="lbl" style="margin-top:14px">Meta semanal: 120%</div>
<div data-bug="barra" style="padding:6px 0"><div style="height:12px;background:#e6e6ec;border-radius:10px"><div style="height:12px;width:125%;background:#f08c00;border-radius:10px"></div></div></div>
${CARD(`<b>Hoy: pierna</b>${ROW("Sentadillas","4 × 12")}${ROW("Zancadas","3 × 10")}${ROW("Descanso entre series","30 horas","descanso")}`,null,"margin-top:12px")}
${ROW("Calorías quemadas ayer","<b>-250 kcal</b>","cal")}
${BTN("#f08c00","Empezar rutina")}</div>`,
bugs:{semana:{t:"texto",es:["El lunes aparece dos veces","La semana dice lunes, martes, miércoles, lunes, viernes..."]},
barra:{t:"visual",es:["La barra de progreso se sale de la pantalla","Marca 120% y se desborda por el borde."]},
descanso:{t:"texto",es:["Descanso de 30 horas entre series","Debería ser de segundos, no de horas."]},
cal:{t:"logica",es:["Calorías quemadas negativas","Entrenar no puede quemar -250 kcal."]}}},

{id:"cinemax",lvl:"facil",name:"CineMax",what:"Una app de series y películas",
desc:"App para ver series y películas. Te deja seguir viendo donde ibas y organiza el catálogo por categorías.",
html:`<div class="app">${BR("#c92a2a","C","CineMax")}<h2>Seguir viendo</h2>
<div data-bug="barra" style="background:#1c1c22;color:#fff;border-radius:12px;height:110px;padding:12px;position:relative"><b>La Casa del Lago</b><div style="position:absolute;left:12px;bottom:12px;width:120%;height:6px;background:#e03131;border-radius:4px"></div></div>
<div style="margin-top:8px">${B("dur","La Casa del Lago · Suspenso · 2 h 75 min")}</div>
<div class="lbl" style="margin-top:14px">Para niños</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${CARD(`<b>Pollitos al Rescate</b>${SM("Animada · Todo público")}`)}${CARD(`<b>Noche de Sangre</b>${SM("Terror · +18")}`,"infantil")}</div>
<div class="lbl" style="margin-top:14px">Series nuevas</div>
${CARD(`<b>Los Vecinos</b><div class="small">${B("temp","Temporada 0 · Episodio 1","padding:2px 0")}</div>`)}</div>`,
bugs:{barra:{t:"visual",es:["La barra de 'Seguir viendo' se pasa del final","La línea roja de progreso se sale de la miniatura."]},
dur:{t:"logica",es:["Película de '2 h 75 min'","75 minutos ya son más de una hora: debería decir 3 h 15 min."]},
infantil:{t:"validacion",es:["Película +18 en la categoría infantil","Una película de terror para adultos aparece en 'Para niños'."]},
temp:{t:"texto",es:["Serie con 'Temporada 0'","Las temporadas empiezan en 1."]}}},

{id:"lingo",lvl:"facil",name:"Lingo",what:"Una app para aprender idiomas",
desc:"App para aprender idiomas con lecciones cortas. Lleva tu racha de días seguidos y te dice si tu respuesta es correcta.",
html:`<div class="app">${BR("#2f9e44","L","Lingo")}
<div class="row" style="margin-top:10px"><span data-bug="bandera" style="display:flex;align-items:center;gap:8px;padding:4px">${SV.fr}<b>Curso de inglés</b></span></div>
<div data-bug="racha" style="background:#fff;border:1.5px solid #e1e1e8;border-radius:12px;padding:10px;margin-top:6px"><b>Racha: 0 días</b><div style="color:#2f9e44;font-weight:700">¡Llevas 5 días seguidos!</div></div>
<div class="lbl" style="margin-top:12px">Lección 3 de 10</div>${BAR(100,"#2f9e44","progreso")}
${CARD(`<div class="small">Traduce al español</div><div style="font-size:24px;font-weight:800;margin:6px 0">dog</div><div class="field">gato</div><div data-bug="dog" style="color:#2f9e44;font-weight:800;padding:6px 4px">✓ ¡Correcto! Muy bien</div>`,null,"margin-top:10px")}
${BTN("#2f9e44","Continuar")}</div>`,
bugs:{bandera:{t:"visual",es:["Bandera de Francia en el curso de inglés","El ícono del curso no corresponde al idioma."]},
racha:{t:"texto",es:["Racha de 0 días que dice '¡Llevas 5 días!'","El número y el mensaje se contradicen."]},
progreso:{t:"visual",es:["Barra llena con 3 de 10 lecciones","El progreso dice 3 de 10, pero la barra está completa."]},
dog:{t:"validacion",es:["Marca como correcto que 'dog' es 'gato'","Acepta una traducción equivocada y te felicita."]}}},

{id:"galeria",lvl:"medio",name:"Galería Viva",what:"Una galería de arte en línea",
desc:"Galería para comprar pinturas y cuadros. Cada obra muestra su autor, el año en que se pintó, sus medidas y si está disponible.",
html:`<div class="app">${BR("#364fc7","G","Galería Viva")}
${PIC(SV.painting,"estirada","#1b2a49")}
<h2 style="margin-bottom:6px">Noche en el Valle</h2>
<div data-bug="anio" style="padding:4px">Lucía Restrepo (n. 1950)<div class="small">Óleo sobre lienzo, 1889</div></div>
${ROW("Medidas",B("medidas","50 x -30 cm"))}
${ROW("Precio","$4.500.000")}
<div data-bug="vendida" style="padding:4px"><span style="display:inline-block;background:#fa5252;color:#fff;font-weight:700;border-radius:20px;padding:4px 12px;font-size:13px">Vendida</span>${BTN("#364fc7","Comprar ahora")}</div></div>`,
bugs:{estirada:{t:"visual",es:["La pintura se ve estirada","La imagen está deformada a lo ancho: la luna parece un óvalo."]},
anio:{t:"logica",es:["Obra de 1889 de una artista nacida en 1950","La habría pintado 61 años antes de nacer."]},
medidas:{t:"texto",es:["Medidas de '50 x -30 cm'","Una medida no puede ser negativa."]},
vendida:{t:"validacion",es:["Obra 'Vendida' que se puede comprar","Dice 'Vendida' y el botón Comprar sigue activo."]}}},

{id:"farmavida",lvl:"medio",name:"Farmavida",what:"Una droguería en línea",
desc:"Droguería en línea. Vende productos para la salud, pide la fórmula médica cuando un medicamento la necesita y aplica las promociones.",
html:`<div class="app">${BR("#0c8599","F","Farmavida")}
${PIC(SV.ice,"foto","#e3fafc")}
<b>Jarabe para la tos 120 ml</b> · $18.000
${CARD(`<b>Amoxicilina 500 mg</b>${SM("Requiere fórmula médica")}<div style="color:#2b8a3e;font-weight:700;font-size:13px;margin-top:4px">Agregado al carrito sin fórmula ✓</div>`,"formula","margin-top:12px")}
${CARD(`<b>Vitamina C x 30</b>${SM("Vence: 03/2025")}<div style="color:#2b8a3e;font-weight:700;font-size:13px;margin-top:4px">Agregado al carrito ✓</div>`,"vencido")}
<div class="sum" style="margin-top:8px">${ROW("Protector solar x 2 (promo 2x1)","$90.000","dosxuno")}${SM("Precio unitario: $45.000")}</div>
${BTN("#0c8599","Pagar")}</div>`,
bugs:{foto:{t:"visual",es:["Jarabe para la tos con foto de helado","La foto no corresponde al producto."]},
formula:{t:"seguridad",es:["Medicamento con fórmula sin pedir fórmula","Debería pedir la fórmula médica antes de dejarlo comprar."]},
vencido:{t:"validacion",es:["Vende un producto vencido","Venció en marzo de 2025 y se puede agregar al carrito."]},
dosxuno:{t:"logica",es:["Promoción 2x1 que cobra los dos","Con el 2x1 deberían ser $45.000, no $90.000."]}}},

{id:"rapidomi",lvl:"facil",name:"RapiDomi",what:"Una app de domicilios",
desc:"App de domicilios de comida. Muestra el estado del pedido, dónde va el repartidor en el mapa y deja dar una propina voluntaria.",
html:`<div class="app">${BR("#f03e3e","R","RapiDomi")}<h2>Tu pedido</h2>
<div data-bug="entregado" style="padding:4px"><span style="display:inline-block;background:#2b8a3e;color:#fff;font-weight:700;border-radius:20px;padding:4px 12px;font-size:13px">Entregado ✓</span><div class="small" style="margin-top:4px">Tu repartidor está a 3 km</div></div>
${PIC(SV.sea,"mar","#74c0fc")}
${ROW(B("typo","Hamburgesa doble","padding:2px 0"),"$28.000")}
${ROW("Papas medianas","$7.000")}
<div class="lbl">Propina (voluntaria)</div>
<div data-bug="propina" style="display:flex;gap:6px;padding:4px">${CHIP("$2.000","background:#f03e3e;color:#fff;border-color:#f03e3e")}${CHIP("$3.000")}${CHIP("$5.000")}</div></div>`,
bugs:{entregado:{t:"logica",es:["Dice 'Entregado' con el repartidor a 3 km","El pedido no puede estar entregado si el repartidor sigue lejos."]},
mar:{t:"visual",es:["El repartidor está en medio del mar","En el mapa, la moto aparece sobre el agua."]},
typo:{t:"texto",es:["'Hamburgesa' en el pedido","Error de ortografía: es 'hamburguesa'."]},
propina:{t:"validacion",es:["La propina no deja escoger $0","Es voluntaria, pero la opción mínima es $2.000."]}}},

{id:"urbanrutas",lvl:"medio",name:"Urban Rutas",what:"Una app de transporte",
desc:"App para pedir un carro. Muestra el carro en el mapa, cuánto se demora el conductor, la tarifa y la tarjeta con la que vas a pagar.",
html:`<div class="app">${BR("#1971c2","U","Urban Rutas")}
${PIC(SV.city,"carro","#e9ecef")}
${CARD(`<b>Tu conductor</b>${SM("Carlos · Sedán gris · KDL 482")}<div style="margin-top:4px">${B("llega","Llega hace 5 minutos","padding:2px 0;font-weight:700")}</div>`)}
<div class="sum" style="margin-top:8px">${ROW("Distancia","8 km")}${ROW("Tarifa estimada","<b>$0</b>","tarifa")}${ROW("Pagar con","Tarjeta •••• 4417 · vence 03/24","tarjeta")}</div>
${BTN("#1971c2","Pedir viaje")}</div>`,
bugs:{carro:{t:"visual",es:["El carro aparece encima de un edificio","En el mapa, el ícono del carro está sobre una manzana y no en la calle."]},
llega:{t:"texto",es:["El conductor 'llega hace 5 minutos'","El tiempo de llegada está en pasado."]},
tarifa:{t:"logica",es:["Tarifa estimada de $0","Un viaje de 8 km no puede costar $0."]},
tarjeta:{t:"validacion",es:["Deja pagar con una tarjeta vencida","La tarjeta venció en marzo de 2024 y la acepta."]}}},

{id:"clima",lvl:"facil",name:"ClimaYa",what:"Una app del clima",
desc:"App del clima. Muestra la temperatura de tu ciudad, el estado del cielo, la probabilidad de lluvia y el pronóstico de los próximos días.",
html:`<div class="app">${BR("#1c7ed6","C","ClimaYa")}
<div style="text-align:center;margin-top:12px"><div class="small">Bogotá · lunes</div><div style="font-size:52px;font-weight:800;line-height:1.1">${B("temp","45 °C")}</div></div>
<div data-bug="icono" style="display:flex;align-items:center;justify-content:center;gap:10px;padding:4px">${SV.rain}<b style="font-size:20px">Soleado</b></div>
${ROW("Probabilidad de lluvia","<b>130%</b>","prob")}
<div class="lbl">Próximos días</div>
${ROW("Hoy, lunes","14° / 19°")}${ROW("Mañana, domingo","13° / 18°","manana")}${ROW("Miércoles","12° / 17°")}</div>`,
bugs:{temp:{t:"logica",es:["45 °C en Bogotá","Una temperatura imposible para la ciudad, y además no cuadra con el pronóstico."]},
icono:{t:"visual",es:["'Soleado' con ícono de lluvia","El texto y el dibujo no coinciden."]},
prob:{t:"logica",es:["130% de probabilidad de lluvia","Una probabilidad no puede pasar del 100%."]},
manana:{t:"texto",es:["Mañana es 'domingo' y hoy es lunes","Después del lunes viene el martes."]}}},

{id:"turnos",lvl:"medio",name:"Turnos",what:"Una app de citas médicas",
desc:"App para pedir y cancelar citas médicas. Muestra al médico y solo ofrece horarios de días que todavía no han pasado.",
html:`<div class="app">${BR("#099268","T","Turnos")}<div class="small" style="margin-top:4px">Hoy: sábado 28 de noviembre</div>
<div data-bug="foto" style="position:relative;padding:14px 4px 4px;margin-top:6px"><div style="position:absolute;left:30px;top:8px;width:56px;height:56px;border-radius:50%;background:#96f2d7;border:3px solid #fff"></div><b>Dra. Marcela Gómez</b>${SM("Medicina general")}</div>
<div class="lbl" style="margin-top:14px">Horarios disponibles</div>
<div style="display:flex;flex-wrap:wrap;gap:6px">${B("pasado",CHIP("Mié 25 nov · 9:00 a. m."),"padding:2px")}${CHIP("Mar 1 dic · 2:00 p. m.")}${B("hora",CHIP("Lun 30 nov · 25:00"),"padding:2px")}</div>
${CARD(`<b>Tu próxima cita</b>${SM("Jue 3 dic · 10:00 a. m.")}<div style="margin-top:8px;font-size:14px">¿Quieres cancelar esta cita?</div><div class="btn" data-bug="cancel" style="background:#e03131;margin-top:8px">Confirmar</div>`,null,"margin-top:14px")}</div>`,
bugs:{foto:{t:"visual",es:["La foto del médico tapa su nombre","La imagen queda encima del texto."]},
pasado:{t:"logica",es:["Horario disponible en una fecha pasada","Hoy es 28 de noviembre y ofrece una cita para el 25."]},
hora:{t:"validacion",es:["Cita a las 25:00","El día solo tiene 24 horas."]},
cancel:{t:"texto",es:["El botón para cancelar dice 'Confirmar'","El texto del botón dice lo contrario de lo que hace."]}}},

{id:"alcancia",lvl:"medio",name:"Alcancía",what:"Una app de metas de ahorro",
desc:"App para ahorrar por metas. Muestra cuánto llevas de cada meta, programa aportes automáticos y protege tus retiros.",
html:`<div class="app">${BR("#f59f00","A","Alcancía")}<h2>Mi meta</h2>
${PIC(SV.snow,"foto","#cfe3f5")}
<b style="font-size:18px">Viaje a San Andrés</b>
<div data-bug="barra" style="padding:4px 0"><div class="small" style="color:#1c1c22">Llevas $1.200.000 de $1.000.000</div><div style="height:10px;background:#e6e6ec;border-radius:10px;margin-top:6px"><div style="height:10px;width:60%;background:#f59f00;border-radius:10px"></div></div><div class="small">60%</div></div>
${ROW("Aporte automático","El 31 de cada mes","aporte")}
<div data-bug="retirar" style="padding:4px">${BTN("#e03131","Retirar todo")}<div class="small" style="text-align:center;margin-top:4px">Se retira al instante, sin pedir clave</div></div></div>`,
bugs:{foto:{t:"visual",es:["'Viaje a San Andrés' con foto de nieve","San Andrés es una isla del Caribe; la imagen no corresponde."]},
barra:{t:"logica",es:["La barra marca 60% con la meta superada","Si llevas más de lo que te propusiste, debería estar completa."]},
aporte:{t:"validacion",es:["Aporte automático 'el 31 de cada mes'","Varios meses no tienen día 31."]},
retirar:{t:"seguridad",es:["'Retirar todo' sin confirmación","Un retiro total debería pedir clave o confirmación."]}}},

{id:"pendientes",lvl:"facil",name:"Pendientes",what:"Una lista de tareas de la semana",
desc:"App de tareas de la semana. Marca lo que ya hiciste, cuenta las tareas completadas y separa las próximas de las vencidas.",
html:`<div class="app">${BR("#7048e8","P","Pendientes")}<h2 style="font-size:18px">${B("semana","Semana del lunes 1 al domingo 9","padding:2px 0")}</h2>
${ROW("Progreso","<b>0 de 5 completadas</b>","contador")}
${[["Pagar el arriendo",1,0],["Llamar al banco",1,0],["Comprar el regalo de Sofi",0,1],["Enviar la hoja de vida",0,0]].map(([t,ck,tach])=>`<div class="row" ${tach?'data-bug="tachada"':""} style="justify-content:flex-start;gap:10px"><span style="width:22px;height:22px;border-radius:6px;border:2px solid #7048e8;background:${ck?"#7048e8":"#fff"};color:#fff;display:grid;place-items:center;font-size:14px;flex:none">${ck?"✓":""}</span><span style="${ck||tach?"text-decoration:line-through;color:#8a8a98":""}">${t}</span></div>`).join("")}
<div class="lbl" style="margin-top:12px">Próximas</div>
${CARD(`<b>Cita con el odontólogo</b>${SM("Venció ayer")}`,"vencida")}
${CARD(`<b>Reunión de padres</b>${SM("Jueves")}`)}</div>`,
bugs:{semana:{t:"texto",es:["La semana va del lunes 1 al domingo 9","Una semana de 9 días."]},
contador:{t:"logica",es:["Dice '0 de 5 completadas' con tareas hechas","Hay dos tareas marcadas y el contador sigue en 0."]},
tachada:{t:"visual",es:["Una tarea aparece tachada sin estar hecha","El texto está tachado pero la casilla está vacía."]},
vencida:{t:"logica",es:["Una tarea vencida aparece en 'Próximas'","La fecha ya pasó, pero sale como pendiente a futuro."]}}},

{id:"agenda",lvl:"medio",name:"Agenda",what:"Un calendario",
desc:"App de calendario. Muestra los días del mes con tus eventos y avisa si dos eventos se cruzan.",
html:`<div class="app">${BR("#1098ad","A","Agenda")}<h2>Noviembre 2026</h2>
<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;font-size:12px;text-align:center;position:relative">${["L","M","X","J","V","S","D"].map(d=>`<b style="color:#8a8a98">${d}</b>`).join("")}<span></span><span></span><span></span><span></span><span></span><span></span>${Array.from({length:31},(_,i)=>{const n=i+1;if(n===31)return `<span data-bug="dias" style="padding:5px 0;border-radius:6px;background:#fff">31</span>`;if(n===14)return `<span style="padding:5px 0;border-radius:6px;background:#fff;position:relative">14<span data-bug="evento" style="position:absolute;left:2px;top:22px;white-space:nowrap;background:#1098ad;color:#fff;border-radius:4px;padding:0 4px;font-size:10px;z-index:1">Cumpleaños de mamá</span></span>`;return `<span style="padding:5px 0;border-radius:6px;background:#fff">${n}</span>`}).join("")}</div>
<div class="lbl" style="margin-top:14px">Martes 17</div>
${ROW("Reunión de equipo","3:00 p. m. – 2:00 p. m.","hora")}
<div data-bug="cruce" style="padding:2px 0">${ROW("Dentista","10:00 a. m.")}${ROW("Clase de inglés","10:00 a. m.")}</div>
${BTN("#1098ad","Nuevo evento")}</div>`,
bugs:{dias:{t:"logica",es:["Noviembre con 31 días","Noviembre tiene 30 días."]},
evento:{t:"visual",es:["El evento se sale de su casilla","'Cumpleaños de mamá' tapa los días siguientes."]},
hora:{t:"validacion",es:["Evento de 3:00 p. m. a 2:00 p. m.","Termina antes de empezar."]},
cruce:{t:"validacion",es:["Dos eventos a la misma hora sin aviso","Dentista y clase de inglés a las 10:00 a. m.: debería avisar que se cruzan."]}}},

{id:"sonar",lvl:"facil",name:"Sonar",what:"Una app de música",
desc:"App de música. Muestra la canción que suena, su álbum, cuánto lleva y cuánto dura, y la playlist en la que está.",
html:`<div class="app">${BR("#0ca678","S","Sonar")}
<div style="height:170px;border-radius:16px;background:linear-gradient(135deg,#63e6be,#3b5bdb);margin:12px 0"></div>
<div data-bug="cuna" style="padding:4px"><b style="font-size:19px">Canción de cuna para Luna</b>${SM("Playlist: Para entrenar a tope")}</div>
<div class="small" style="padding:0 4px">${B("album","Álbum: Sueños (2032)","padding:2px 0")}</div>
<div data-bug="tiempo" style="padding:8px 4px"><div style="height:6px;background:#e6e6ec;border-radius:6px"><div style="height:6px;width:100%;background:#0ca678;border-radius:6px"></div></div><div class="row" style="padding:4px 0 0;font-size:13px"><span>4:10</span><span>3:45</span></div></div>
<div style="display:flex;justify-content:center;gap:26px;align-items:center;margin-top:6px"><b style="font-size:22px">⏮</b><div data-bug="play" style="position:relative;width:60px;height:60px;border-radius:50%;background:#0ca678;display:grid;place-items:center"><svg width="26" height="26" viewBox="0 0 24 24" style="position:absolute"><path d="M7 4v16l13-8Z" fill="#fff"/></svg><svg width="26" height="26" viewBox="0 0 24 24" style="position:absolute;opacity:.85"><rect x="5" y="4" width="5" height="16" fill="#1c1c22"/><rect x="14" y="4" width="5" height="16" fill="#1c1c22"/></svg></div><b style="font-size:22px">⏭</b></div></div>`,
bugs:{cuna:{t:"texto",es:["Canción de cuna en 'Para entrenar a tope'","La canción no tiene nada que ver con la playlist."]},
album:{t:"texto",es:["Álbum lanzado en 2032","Una fecha en el futuro."]},
tiempo:{t:"logica",es:["La canción dura 3:45 y va en 4:10","El tiempo reproducido supera la duración."]},
play:{t:"visual",es:["Play y pausa al mismo tiempo","Se ven los dos íconos encimados."]}}},

{id:"tinta",lvl:"medio",name:"Tinta",what:"Un estudio de tatuajes",
desc:"App de un estudio de tatuajes. Muestra el portafolio, diseños de ejemplo y un formulario para reservar cita solo para mayores de 18 años.",
html:`<div class="app">${BR("#212529","T","Tinta Estudio")}<div class="lbl">Portafolio</div>
${PIC(SV.rose,"estirada","#f1ede6")}
${CARD(`<div class="small">Diseño más pedido</div><div style="font:italic 700 22px Georgia,serif;margin-top:4px">${B("typo","Nunca te rrindas","padding:2px 0")}</div>`)}
<div class="lbl" style="margin-top:12px">Reserva tu cita · solo mayores de 18 años</div>
<div class="field" style="display:flex;justify-content:space-between" data-bug="edad"><span>Edad: 15</span><span style="color:#2b8a3e;font-weight:700;font-size:13px">✓ Válido</span></div>
<div class="lbl">Fecha</div><div class="field" data-bug="fecha">30 de febrero de 2027</div>
${BTN("#212529","Reservar cita")}</div>`,
bugs:{estirada:{t:"visual",es:["Foto del portafolio estirada","La imagen de la rosa está deformada a lo ancho."]},
typo:{t:"texto",es:["Diseño que dice 'Nunca te rrindas'","Un tatuaje con error de ortografía, para siempre."]},
edad:{t:"validacion",es:["Pide ser mayor de 18 y acepta 15 años","El formulario deja reservar a un menor de edad."]},
fecha:{t:"validacion",es:["Cita el 30 de febrero","Esa fecha no existe."]}}},

{id:"pixel",lvl:"medio",name:"PixelStore",what:"Una tienda de videojuegos",
desc:"Tienda de videojuegos. Muestra la portada, la clasificación por edad, los descuentos y si el juego es gratis o de pago.",
html:`<div class="app">${BR("#5f3dc4","P","PixelStore")}
<div data-bug="portada" style="height:110px;border-radius:14px;background:linear-gradient(160deg,#212529,#3b2a5b);margin:12px 0;overflow:hidden;white-space:nowrap;padding:34px 14px 0;color:#f3d9fa;font:400 28px 'Archivo Black',sans-serif">SOMBRAS DEL BOSQUE</div>
<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${CHIP("Terror")}${B("clasif",CHIP("Para toda la familia","background:#d3f9d8;border-color:#2b8a3e"),"padding:2px")}</div>
${ROW("Precio",B("descuento",`<s style="color:#8a8a98">$100.000</s> <b>$80.000</b> · -30%`,"padding:2px 0"))}
${BTN("#5f3dc4","Comprar")}
${CARD(`<div class="row" style="padding:0"><div><b>Kart Paisa</b>${SM("Carreras · $50.000")}</div><span data-bug="gratis" style="background:#2b8a3e;color:#fff;font-weight:700;border-radius:10px;padding:8px 10px;font-size:13px">Descargar gratis</span></div>`,null,"margin-top:12px")}</div>`,
bugs:{portada:{t:"visual",es:["La portada del juego está cortada","El título se corta en la imagen."]},
clasif:{t:"texto",es:["Juego de terror 'para toda la familia'","La clasificación no corresponde al juego."]},
descuento:{t:"logica",es:["Descuento del 30% mal calculado","30% sobre $100.000 da $70.000, no $80.000."]},
gratis:{t:"logica",es:["Dice 'gratis' y cuesta $50.000","El botón y el precio se contradicen."]}}},

{id:"match",lvl:"medio",name:"Match",what:"Una app de citas",
desc:"App de citas. Muestra el perfil de la persona, a qué distancia está, si está en línea, y botones para decir sí o no.",
html:`<div class="app">${BR("#e64980","M","Match")}
<div style="height:180px;border-radius:16px;background:linear-gradient(160deg,#fcc2d7,#e64980);margin:12px 0"></div>
<b style="font-size:20px">Valentina, 28</b>
<div class="small">${B("edad","Nació en 2010","padding:2px 0")} · ${B("km","a -3 km de ti","padding:2px 0")}</div>
<div class="small" style="margin-top:2px">${B("estado","En línea · última vez hace 3 años","padding:2px 0")}</div>
<div style="margin-top:8px;font-size:14px">Me gusta el café, los perros y bailar salsa los viernes.</div>
<div data-bug="botones" style="display:flex;justify-content:center;gap:40px;padding:12px 4px"><div style="text-align:center"><div style="width:58px;height:58px;border-radius:50%;background:#fff;border:2px solid #e1e1e8;display:grid;place-items:center">${SV.heart}</div><div class="small">No me gusta</div></div><div style="text-align:center"><div style="width:58px;height:58px;border-radius:50%;background:#fff;border:2px solid #e1e1e8;display:grid;place-items:center">${SV.heart}</div><div class="small">Me gusta</div></div></div></div>`,
bugs:{edad:{t:"logica",es:["Tiene 28 años y nació en 2010","La edad no coincide con el año de nacimiento."]},
km:{t:"logica",es:["Está 'a -3 km de ti'","Una distancia no puede ser negativa."]},
estado:{t:"texto",es:["'En línea' y 'última vez hace 3 años'","Los dos estados se contradicen."]},
botones:{t:"visual",es:["'Me gusta' y 'No me gusta' con el mismo ícono","Los dos botones tienen un corazón."]}}},

{id:"empleo",lvl:"medio",name:"EmpleoYa",what:"Una app de búsqueda de empleo",
desc:"App para buscar trabajo. Cada vacante muestra el cargo, los requisitos, el rango de salario y si todavía recibe hojas de vida.",
html:`<div class="app">${BR("#1864ab","E","EmpleoYa")}
<div data-bug="logo" style="position:relative;padding:16px 4px 4px;margin-top:8px"><div style="position:absolute;left:4px;top:10px;width:64px;height:40px;border-radius:10px;background:#ffd43b;display:grid;place-items:center;font-weight:800">TECNI</div><b style="font-size:19px">Analista QA Junior</b>${SM("Tecnisoft · Medellín · Híbrido")}</div>
<div class="lbl" style="margin-top:12px">Requisitos</div>
<div style="font-size:14px">${B("junior","8 años de experiencia en pruebas","padding:2px 0")}<br>Manejo de Jira y Postman</div>
${ROW("Salario","$3.000.000 – $2.000.000","salario","margin-top:8px")}
<div data-bug="cerrada" style="padding:4px;margin-top:6px"><span style="display:inline-block;background:#868e96;color:#fff;font-weight:700;border-radius:20px;padding:4px 12px;font-size:13px">Vacante cerrada</span>${BTN("#1864ab","Postularme")}</div></div>`,
bugs:{logo:{t:"visual",es:["El logo de la empresa tapa el cargo","La imagen queda encima del título de la vacante."]},
junior:{t:"texto",es:["Vacante junior que pide 8 años de experiencia","Junior y 8 años de experiencia no van juntos."]},
salario:{t:"logica",es:["Salario 'de $3.000.000 a $2.000.000'","El mínimo es mayor que el máximo."]},
cerrada:{t:"validacion",es:["Deja postularse a una vacante cerrada","Dice 'cerrada' y el botón Postularme sigue activo."]}}},

{id:"patitas",lvl:"facil",name:"Patitas",what:"Una tienda de mascotas",
desc:"Tienda para mascotas. Muestra cada producto con su foto, su precio y para qué tamaño de mascota sirve, y cuándo llega el envío.",
html:`<div class="app">${BR("#f76707","P","Patitas")}
${PIC(SV.cat,"foto","#fff4e6")}
<b>Concentrado para perro adulto · bulto de 10 kg</b>
${ROW("Precio","$80.000 · $6.000/kg","kilo")}
${CARD(`<b>Collar ajustable talla S</b><div class="small">${B("collar","Ideal para perros de 40 kg","padding:2px 0")}</div>`,null,"margin-top:8px")}
<div data-bug="envio" style="padding:4px;margin-top:8px">${ROW("Envío","Hoy, domingo","","padding:4px 0")}${SM("Horario de despachos: lunes a sábado")}</div>
${BTN("#f76707","Agregar al carrito")}</div>`,
bugs:{foto:{t:"visual",es:["Concentrado para perro con foto de gato","La foto no corresponde al producto."]},
kilo:{t:"logica",es:["El precio por kilo no cuadra","$80.000 por 10 kg son $8.000 el kilo, no $6.000."]},
collar:{t:"texto",es:["Collar talla S 'para perros de 40 kg'","Un perro de 40 kg no usa talla S."]},
envio:{t:"logica",es:["Envío hoy, un domingo que no despachan","Promete entrega un día en que la tienda no despacha."]}}},

{id:"parche",lvl:"facil",name:"Parche",what:"Una red social",
desc:"Red social para compartir fotos. Cada publicación muestra quién la subió, la descripción, los me gusta y los comentarios en orden.",
html:`<div class="app">${BR("#4263eb","P","Parche")}
<div class="row" style="margin-top:10px"><b>@laura.mde</b><span class="small">hace 1 hora</span></div>
<div style="position:relative;height:180px;border-radius:14px;background:#d0ebff;display:grid;place-items:center">${SV.dog}<span data-bug="nombre" style="position:absolute;left:10px;top:150px;background:rgba(0,0,0,.6);color:#fff;font-weight:700;border-radius:8px;padding:4px 8px">@laura.mde</span></div>
<div style="margin-top:8px">${B("almuerzo","Mi almuerzo de hoy","padding:2px 0")}</div>
<div style="margin-top:4px">${B("likes","♥ -3 me gusta","padding:2px 0;font-weight:700")}</div>
${CARD(`<b>@juanp</b> <span class="small">hace 2 horas</span><div>¡Qué belleza!</div>`,"comentario","margin-top:8px")}</div>`,
bugs:{nombre:{t:"visual",es:["El nombre de usuario se monta sobre la foto","El texto queda encima de la imagen."]},
almuerzo:{t:"texto",es:["Foto de un perro que dice 'mi almuerzo de hoy'","La descripción no tiene nada que ver con la foto."]},
likes:{t:"logica",es:["Publicación con -3 me gusta","Los me gusta no pueden ser negativos."]},
comentario:{t:"logica",es:["Un comentario es más viejo que la publicación","Comentario de 'hace 2 horas' en una foto de 'hace 1 hora'."]}}},

{id:"polla",lvl:"medio",name:"Pronostigol",what:"Una app de pronósticos de fútbol",
desc:"App para jugar pronósticos de fútbol con amigos. Muestra los partidos de la fecha, los resultados y la tabla de posiciones con sus puntos.",
html:`<div class="app">${BR("#2b8a3e","P","Pronostigol")}<h2>Fecha 12</h2>
${CARD(`<div class="row" style="padding:0"><b>Deportivo Montaña</b><span class="small">vs.</span><b>Deportivo Montaña</b></div>${SM("Sábado · 6:00 p. m.")}`,"mismo")}
${CARD(`<div class="row" style="padding:0"><b>Real Cafetal 3</b><b>2 Atlético Río</b></div><div style="color:#868e96;font-weight:700;font-size:13px">Resultado: empate</div>`,"empate")}
<div class="lbl" style="margin-top:12px">Tabla</div>
<div class="row small" style="color:#5d5d6b"><span>Equipo</span><span>G · E · Pts</span></div>
<div class="row" data-bug="escudo"><span style="display:flex;align-items:center;gap:6px;width:112px;overflow:hidden;white-space:nowrap">${SV.shield}Independiente Cordillera</span><span>5 · 1 · 16</span></div>
${ROW("Unión Llanera","3 · 1 · 12","puntos")}
${ROW("Cóndores FC","2 · 3 · 9")}</div>`,
bugs:{mismo:{t:"texto",es:["Partido 'Deportivo Montaña vs. Deportivo Montaña'","Un equipo jugando contra sí mismo."]},
empate:{t:"logica",es:["Un 3-2 marcado como empate","Con 3-2 alguien ganó."]},
escudo:{t:"visual",es:["Escudo estirado y nombre cortado","El escudo está deformado y el nombre se corta."]},
puntos:{t:"logica",es:["Los puntos de Unión Llanera no cuadran","3 victorias y 1 empate son 10 puntos, no 12."]}}},

{id:"boleta",lvl:"medio",name:"BoletaYa",what:"Una app de boletas para eventos",
desc:"App para comprar boletas de conciertos. Muestra la fecha del evento, el mapa del lugar, la silla que elegiste y lo que vas a pagar.",
html:`<div class="app">${BR("#c92a2a","B","BoletaYa")}<div class="small" style="margin-top:4px">Hoy: sábado 28 de noviembre</div>
${CARD(`<b>Noche Paisa en concierto</b><div class="small">Sábado 14 de noviembre · 8:00 p. m.</div><span style="display:inline-block;margin-top:4px;background:#d3f9d8;color:#2b8a3e;font-weight:700;border-radius:20px;padding:2px 10px;font-size:12px">Próximo</span>`,"pasado","margin-top:6px")}
<div data-bug="tarima" style="margin:10px 0;background:#f1f3f5;border-radius:12px;padding:10px;text-align:center"><div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px">${Array.from({length:30},()=>'<span style="height:10px;border-radius:3px;background:#adb5bd"></span>').join("")}</div><div style="margin-top:8px;background:#c92a2a;color:#fff;font-weight:800;border-radius:8px;padding:6px;transform:rotate(180deg)">TARIMA</div></div>
${ROW("Tu silla","Fila F · silla 12","silla")}${SM("La fila F tiene sillas de la 1 a la 10")}
<div class="sum" style="margin-top:8px">${ROW("Boleta","$80.000")}${ROW("Cargo por servicio","$95.000","cargo")}${ROW("<b>Total</b>","<b>$175.000</b>")}</div></div>`,
bugs:{pasado:{t:"logica",es:["Concierto 'próximo' que ya pasó","Fue el 14 de noviembre y hoy es 28; lo siguen vendiendo."]},
tarima:{t:"visual",es:["La tarima está de cabeza","En el mapa del lugar, el letrero del escenario está al revés."]},
silla:{t:"validacion",es:["Silla 12 en una fila de 10","Deja escoger una silla que no existe."]},
cargo:{t:"logica",es:["Cargo por servicio más caro que la boleta","Una boleta de $80.000 con un cargo de $95.000."]}}}
];

const RETOS=[
{id:"tuto",desc:{es:'Notas: app para guardar notas rápidas. Muestra tus notas y un botón para crear una nueva.',en:'Notes: an app for quick notes. It lists your notes and has a button to create a new one.'},name:{es:"Tutorial",en:"Tutorial"},what:{es:"Una app de notas con 2 bugs muy fáciles, para que practiques.",en:"A notes app with 2 very easy bugs, just to practice."},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#7048e8">N</div>Notas</div>
  <h2 data-bug="t1" style="display:inline-block;padding:2px 6px">Mis notsa</h2>
  <div class="note-card"><b>Mercado</b><div class="small">Arroz, huevos, café</div></div>
  <div class="note-card"><b>Llamar a mamá</b><div class="small">Domingo en la tarde</div></div>
  <div class="note-card"><b>Ideas de juegos</b><div class="small">Tienda, terror, bugs</div></div>
  <div class="btn" data-bug="t2" style="background:#7048e8;margin-left:58%;width:70%">+ Nueva nota</div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#7048e8">N</div>Notes</div>
  <h2 data-bug="t1" style="display:inline-block;padding:2px 6px">My ntoes</h2>
  <div class="note-card"><b>Groceries</b><div class="small">Rice, eggs, coffee</div></div>
  <div class="note-card"><b>Call mom</b><div class="small">Sunday afternoon</div></div>
  <div class="note-card"><b>Game ideas</b><div class="small">Shop, horror, bugs</div></div>
  <div class="btn" data-bug="t2" style="background:#7048e8;margin-left:58%;width:70%">+ New note</div>
</div>`},
bugs:{t1:{t:"texto",es:["Título mal escrito","Dice 'notsa' en vez de 'notas'."],en:["Typo in the title","It says 'ntoes' instead of 'notes'."]},
t2:{t:"visual",es:["Botón que se sale de la pantalla","El botón de nueva nota queda cortado por el borde derecho."],en:["Button runs off the screen","The new note button is cut off by the right edge."]}}},

{id:"banco",desc:{es:'App de un banco para entrar a tu cuenta. Pide usuario y contraseña de forma segura.',en:'A bank app to sign in to your account. It asks for your username and password securely.'},lvl:"muyfacil",name:{es:"Banco Ceiba",en:"Ceiba Bank"},what:{es:"Una pantalla de inicio de sesión",en:"A sign-in screen"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#0f7a5c">C</div>Banco Ceiba</div>
  <h2>Iniciar sesión</h2>
  <div class="lbl">Usuario</div><div class="field">andrea.rivera</div>
  <div class="lbl">Contraseña</div><div class="field" data-bug="pw">Medellin2026</div>
  <div class="row" style="justify-content:flex-start"><span style="width:20px;height:20px;border:2px solid #0f7a5c;border-radius:5px;display:inline-block"></span> Recordarme</div>
  <div class="btn" style="background:#0f7a5c;width:92px;margin-inline:auto;white-space:nowrap;overflow:hidden" data-bug="btn">Iniciar sesión</div>
  <div style="text-align:center;margin-top:10px"><span class="link" data-bug="typo">¿Olvidaste tu contaseña?</span></div>
  <div style="text-align:center"><span class="link">Crear cuenta nueva</span></div>
  <p class="small" style="text-align:center;margin-top:60px">Línea de atención 24 horas</p>
  <p class="small" style="text-align:center;margin:0"><span data-bug="year" style="padding:4px">© 2062 Banco Ceiba S.A.</span></p>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#0f7a5c">C</div>Ceiba Bank</div>
  <h2>Sign in</h2>
  <div class="lbl">Username</div><div class="field">andrea.rivera</div>
  <div class="lbl">Password</div><div class="field" data-bug="pw">Medellin2026</div>
  <div class="row" style="justify-content:flex-start"><span style="width:20px;height:20px;border:2px solid #0f7a5c;border-radius:5px;display:inline-block"></span> Remember me</div>
  <div class="btn" style="background:#0f7a5c;width:92px;margin-inline:auto;white-space:nowrap;overflow:hidden" data-bug="btn">Sign in now</div>
  <div style="text-align:center;margin-top:10px"><span class="link" data-bug="typo">Forgot your pasword?</span></div>
  <div style="text-align:center"><span class="link">Create a new account</span></div>
  <p class="small" style="text-align:center;margin-top:60px">24-hour customer line</p>
  <p class="small" style="text-align:center;margin:0"><span data-bug="year" style="padding:4px">© 2062 Ceiba Bank Inc.</span></p>
</div>`},
bugs:{pw:{t:"seguridad",es:["La contraseña se ve en texto plano","Debería ocultarse con puntos para que nadie la lea por encima del hombro."],en:["Password shown in plain text","It should be hidden with dots so nobody can read it over your shoulder."]},
btn:{t:"visual",es:["El texto del botón está cortado","El botón es más angosto que su texto."],en:["Button text is cut off","The button is narrower than its label."]},
typo:{t:"texto",es:["Error de ortografía en el enlace","Dice 'contaseña' en vez de 'contraseña'."],en:["Typo in the link","It says 'pasword' instead of 'password'."]},
year:{t:"logica",es:["Año del copyright imposible","Dice 2062: probablemente un error al escribir 2026."],en:["Impossible copyright year","It says 2062, probably a typo for 2026."]}}},

{id:"mercadito",desc:{es:'App de mercado a domicilio. El carrito suma tus productos, aplica descuentos y te dice cuándo llega el pedido.',en:'A grocery delivery app. The cart adds up your items, applies discounts and tells you when your order arrives.'},lvl:"facil",name:{es:"Mercadito",en:"Minimart"},what:{es:"Un carrito de compras",en:"A shopping cart"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#e8590c">M</div>Mercadito</div>
  <h2>Tu carrito</h2>
  <div class="item"><div class="thumb" style="background:#f4d58d"></div><div><b>Arepas de maíz</b><div class="small">2 × $3.000</div></div><b data-bug="sub" style="padding:6px">$5.000</b></div>
  <div class="item"><div class="thumb" style="background:#7b4a2e"></div><div><b>Café molido 250 g</b><div class="small">Cantidad: <span data-bug="qty" style="padding:4px 6px">-1</span></div></div><b>$12.000</b></div>
  <div class="item"><div class="thumb" style="background:#e9c46a"></div><div><b>Pan tajado</b><div class="small">1 × $6.500</div></div><b>$6.500</b></div>
  <div class="sum" style="margin-top:12px">
    <div class="row"><span>Subtotal</span><span>$24.500</span></div>
    <div class="row"><span>Descuento 10%</span><span style="color:#1f9d55">−$2.450</span></div>
    <div class="row"><span>Envío</span><span>Gratis</span></div>
    <div class="row" data-bug="total" style="font-weight:800;font-size:17px"><span>Total</span><span>$24.500</span></div>
  </div>
  <div class="row small" data-bug="date">Entrega estimada: 31 de noviembre</div>
  <div class="btn" style="background:#e8590c">Pagar</div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#e8590c">M</div>Minimart</div>
  <h2>Your cart</h2>
  <div class="item"><div class="thumb" style="background:#f4d58d"></div><div><b>Corn arepas</b><div class="small">2 × $3.00</div></div><b data-bug="sub" style="padding:6px">$5.00</b></div>
  <div class="item"><div class="thumb" style="background:#7b4a2e"></div><div><b>Ground coffee 250 g</b><div class="small">Quantity: <span data-bug="qty" style="padding:4px 6px">-1</span></div></div><b>$12.00</b></div>
  <div class="item"><div class="thumb" style="background:#e9c46a"></div><div><b>Sliced bread</b><div class="small">1 × $6.50</div></div><b>$6.50</b></div>
  <div class="sum" style="margin-top:12px">
    <div class="row"><span>Subtotal</span><span>$24.50</span></div>
    <div class="row"><span>10% discount</span><span style="color:#1f9d55">−$2.45</span></div>
    <div class="row"><span>Shipping</span><span>Free</span></div>
    <div class="row" data-bug="total" style="font-weight:800;font-size:17px"><span>Total</span><span>$24.50</span></div>
  </div>
  <div class="row small" data-bug="date">Estimated delivery: November 31</div>
  <div class="btn" style="background:#e8590c">Pay</div>
</div>`},
bugs:{sub:{t:"logica",es:["Subtotal mal calculado","2 arepas × $3.000 son $6.000, no $5.000."],en:["Wrong line total","2 arepas × $3.00 is $6.00, not $5.00."]},
qty:{t:"validacion",es:["Cantidad negativa","El carrito permite -1 unidades de un producto."],en:["Negative quantity","The cart allows -1 units of a product."]},
total:{t:"logica",es:["El descuento no se aplica","Con el 10% el total debería ser $22.050, pero sigue en $24.500."],en:["Discount not applied","With 10% off the total should be $22.05, but it stays at $24.50."]},
date:{t:"texto",es:["Fecha que no existe","Noviembre tiene 30 días: no hay 31 de noviembre."],en:["A date that doesn't exist","November has 30 days, there is no November 31."]}}},

{id:"vuelaya",desc:{es:'App para reservar vuelos. Revisa las fechas, los pasajeros y tus datos antes de cobrarte.',en:'A flight booking app. It checks your dates, passengers and details before charging you.'},lvl:"medio",name:{es:"VuelaYa",en:"FlyNow"},what:{es:"Una reserva de vuelo",en:"A flight booking"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#3555d6">V</div>VuelaYa</div>
  <h2>Confirma tu reserva</h2>
  <div class="row" style="background:#fff;border-radius:12px;border:1.5px solid #cfd0d8;padding:12px"><div><div class="small">Origen</div><b>Medellín (MDE)</b></div><b style="color:#3555d6">→</b><div style="text-align:right"><div class="small">Destino</div><b>Cartagena (CTG)</b></div></div>
  <div class="lbl">Fechas</div>
  <div class="field" data-bug="dates"><div class="row" style="padding:0"><span>Ida: 12 dic 2026</span><span>Regreso: 8 dic 2026</span></div></div>
  <div class="lbl">Pasajeros</div>
  <div class="field">Adultos: <span data-bug="pax" style="padding:4px 6px">2.5</span> · Niños: 0</div>
  <div class="lbl">Correo para el tiquete</div>
  <div class="field">andrea@</div>
  <div data-bug="mail" style="display:inline-block" class="ok">✓ Correo válido</div>
  <div class="sum" style="margin-top:10px">
    <div class="row"><span>Tarifa por persona</span><span>$389.000</span></div>
    <div class="row" data-bug="nan" style="font-weight:800;font-size:17px"><span>Total</span><span>$NaN</span></div>
  </div>
  <div class="btn" style="background:#3555d6">Confirmar reserva</div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#3555d6">F</div>FlyNow</div>
  <h2>Confirm your booking</h2>
  <div class="row" style="background:#fff;border-radius:12px;border:1.5px solid #cfd0d8;padding:12px"><div><div class="small">From</div><b>Medellín (MDE)</b></div><b style="color:#3555d6">→</b><div style="text-align:right"><div class="small">To</div><b>Cartagena (CTG)</b></div></div>
  <div class="lbl">Dates</div>
  <div class="field" data-bug="dates"><div class="row" style="padding:0"><span>Depart: Dec 12, 2026</span><span>Return: Dec 8, 2026</span></div></div>
  <div class="lbl">Passengers</div>
  <div class="field">Adults: <span data-bug="pax" style="padding:4px 6px">2.5</span> · Children: 0</div>
  <div class="lbl">Email for your ticket</div>
  <div class="field">andrea@</div>
  <div data-bug="mail" style="display:inline-block" class="ok">✓ Valid email</div>
  <div class="sum" style="margin-top:10px">
    <div class="row"><span>Fare per person</span><span>$389.00</span></div>
    <div class="row" data-bug="nan" style="font-weight:800;font-size:17px"><span>Total</span><span>$NaN</span></div>
  </div>
  <div class="btn" style="background:#3555d6">Confirm booking</div>
</div>`},
bugs:{dates:{t:"validacion",es:["El regreso es antes de la ida","Vuelve el 8 de diciembre pero sale el 12, y el formulario no muestra error."],en:["Return is before departure","It returns on Dec 8 but departs on Dec 12, and the form shows no error."]},
pax:{t:"validacion",es:["Número de pasajeros con decimal","No se pueden reservar 2.5 adultos."],en:["Decimal number of passengers","You can't book 2.5 adults."]},
mail:{t:"validacion",es:["Valida un correo incompleto","'andrea@' no es un correo válido, pero sale el chulito verde."],en:["Accepts an incomplete email","'andrea@' is not a valid email, but it gets the green check."]},
nan:{t:"logica",es:["El total muestra $NaN","Un error de cálculo en el código se ve directamente en la pantalla."],en:["Total shows $NaN","A calculation error in the code shows up right on the screen."]}}},
{id:"percha",desc:{es:'Tienda de ropa en línea. Eliges la talla entre las disponibles y el resumen muestra lo que vas a pagar.',en:"An online clothing store. You pick a size from the ones in stock and the summary shows what you'll pay."},lvl:"medio",name:{es:"Percha",en:"Percha"},what:{es:"Una tienda de ropa",en:"A clothing store"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#c2255c">P</div>Percha</div>
  <div style="height:150px;background:#ece6dc;border-radius:14px;display:grid;place-items:center;margin:12px 0"><svg width="110" height="110" viewBox="0 0 100 100"><path d="M35 12 50 20 65 12 88 26 80 44 70 40 70 90 30 90 30 40 20 44 12 26Z" fill="#f8f4ec" stroke="#8d7b64" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 20V90" stroke="#8d7b64" stroke-width="1.5"/><circle cx="50" cy="35" r="2" fill="#8d7b64"/><circle cx="50" cy="50" r="2" fill="#8d7b64"/><circle cx="50" cy="65" r="2" fill="#8d7b64"/></svg></div>
  <div class="row" style="padding:0 4px"><b style="font-size:19px">Camisa de lino</b><b style="font-size:19px;padding:4px" data-bug="price">$89.9O0</b></div>
  <div class="lbl">Talla</div>
  <div style="display:flex;gap:8px">
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">S</div></div>
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">M</div></div>
    <div style="text-align:center;padding:2px" data-bug="size"><div class="field" style="width:48px;text-align:center;padding:10px 0;background:#1c1c22;color:#fff;border-color:#1c1c22">L</div><div style="font-size:11px;color:#e03131;font-weight:700">Agotado</div></div>
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">XL</div></div>
  </div>
  <div class="lbl">Descripción</div>
  <div class="field" data-bug="desc" style="height:62px;font-size:13px;line-height:1.5">Camisa fresca de lino 100%, ideal para clima cálido. Corte recto, botones de coco y bolsillo al pecho. Lavar a mano con agua fría.</div>
  <div style="margin-top:46px" class="sum">
    <div class="row"><span>1 × Camisa de lino, talla L</span><span>$89.900</span></div>
    <div class="row" data-bug="total" style="font-weight:800;font-size:17px"><span>Total a pagar</span><span>$98.900</span></div>
  </div>
  <div class="btn" style="background:#c2255c">Agregar al carrito</div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#c2255c">P</div>Percha</div>
  <div style="height:150px;background:#ece6dc;border-radius:14px;display:grid;place-items:center;margin:12px 0"><svg width="110" height="110" viewBox="0 0 100 100"><path d="M35 12 50 20 65 12 88 26 80 44 70 40 70 90 30 90 30 40 20 44 12 26Z" fill="#f8f4ec" stroke="#8d7b64" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 20V90" stroke="#8d7b64" stroke-width="1.5"/><circle cx="50" cy="35" r="2" fill="#8d7b64"/><circle cx="50" cy="50" r="2" fill="#8d7b64"/><circle cx="50" cy="65" r="2" fill="#8d7b64"/></svg></div>
  <div class="row" style="padding:0 4px"><b style="font-size:19px">Linen shirt</b><b style="font-size:19px;padding:4px" data-bug="price">$89.9O</b></div>
  <div class="lbl">Size</div>
  <div style="display:flex;gap:8px">
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">S</div></div>
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">M</div></div>
    <div style="text-align:center;padding:2px" data-bug="size"><div class="field" style="width:48px;text-align:center;padding:10px 0;background:#1c1c22;color:#fff;border-color:#1c1c22">L</div><div style="font-size:11px;color:#e03131;font-weight:700">Sold out</div></div>
    <div style="text-align:center"><div class="field" style="width:48px;text-align:center;padding:10px 0">XL</div></div>
  </div>
  <div class="lbl">Description</div>
  <div class="field" data-bug="desc" style="height:62px;font-size:13px;line-height:1.5">A cool 100% linen shirt, perfect for warm weather. Straight cut, coconut buttons and a chest pocket. Hand wash in cold water only.</div>
  <div style="margin-top:46px" class="sum">
    <div class="row"><span>1 × Linen shirt, size L</span><span>$89.90</span></div>
    <div class="row" data-bug="total" style="font-weight:800;font-size:17px"><span>Total to pay</span><span>$98.90</span></div>
  </div>
  <div class="btn" style="background:#c2255c">Add to cart</div>
</div>`},
bugs:{price:{t:"texto",es:["Una letra en el precio","El precio dice $89.9O0: tiene una O en lugar de un cero."],en:["A letter in the price","The price reads $89.9O: there's a letter O instead of a zero."]},
size:{t:"validacion",es:["Talla agotada pero seleccionada","La talla L dice 'Agotado', pero se deja seleccionar y hasta pasa al resumen."],en:["Sold-out size can be selected","Size L says 'Sold out', but it can be selected and even shows in the summary."]},
desc:{t:"visual",es:["El texto se sale del recuadro","La descripción no cabe y se desborda por debajo del borde."],en:["Text spills out of the box","The description doesn't fit and runs past the bottom border."]},
total:{t:"logica",es:["El total no coincide","Solo hay una camisa de $89.900, pero el total a pagar es $98.900."],en:["Total doesn't match","There's one $89.90 shirt, but the total to pay is $98.90."]}}},

{id:"vanco",desc:{es:'App para enviar plata a otra cuenta. Revisa que tengas saldo y pide una clave para confirmar.',en:'An app to send money to another account. It checks your balance and asks for a code to confirm.'},lvl:"medio",name:{es:"Vanco Andino",en:"Andes Bamk"},what:{es:"Una transferencia bancaria",en:"A bank transfer"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#1864ab">V</div><span data-bug="brand" style="padding:2px 4px">Vanco Andino</span></div>
  <h2>Transferir</h2>
  <div data-bug="saldo" style="background:#1864ab;color:#fff;border-radius:14px;padding:14px"><div style="font-size:13px;opacity:.85">Saldo disponible</div><div style="font-size:26px;font-weight:800">$0</div></div>
  <div class="lbl">Cuenta destino</div>
  <div class="field" data-bug="cuenta">Ahorros 0045-87AB-1193</div>
  <div class="lbl">Valor a transferir</div>
  <div class="field">$500.000</div>
  <div class="sum" style="margin-top:8px">
    <div class="row" data-bug="fee"><span>Costo de la transferencia</span><span>$-3.500</span></div>
    <div class="row" data-bug="clave"><span>Clave dinámica</span><span style="color:#8a8a98">No requerida</span></div>
  </div>
  <div class="btn" style="background:#1864ab">Transferir $500.000</div>
  <p class="small" style="text-align:center;margin-top:12px">La transferencia llegará en minutos</p>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#1864ab">A</div><span data-bug="brand" style="padding:2px 4px">Andes Bamk</span></div>
  <h2>Transfer</h2>
  <div data-bug="saldo" style="background:#1864ab;color:#fff;border-radius:14px;padding:14px"><div style="font-size:13px;opacity:.85">Available balance</div><div style="font-size:26px;font-weight:800">$0</div></div>
  <div class="lbl">Destination account</div>
  <div class="field" data-bug="cuenta">Savings 0045-87AB-1193</div>
  <div class="lbl">Amount</div>
  <div class="field">$500.00</div>
  <div class="sum" style="margin-top:8px">
    <div class="row" data-bug="fee"><span>Transfer fee</span><span>$-3.50</span></div>
    <div class="row" data-bug="clave"><span>One-time code</span><span style="color:#8a8a98">Not required</span></div>
  </div>
  <div class="btn" style="background:#1864ab">Transfer $500.00</div>
  <p class="small" style="text-align:center;margin-top:12px">Your transfer will arrive in minutes</p>
</div>`},
bugs:{brand:{t:"texto",es:["El nombre del banco está mal escrito","Dice 'Vanco' con V en vez de 'Banco'."],en:["The bank's name is misspelled","It says 'Bamk' instead of 'Bank'."]},
saldo:{t:"validacion",es:["Deja transferir sin saldo","El saldo es $0 y aun así el botón permite enviar $500.000."],en:["Lets you transfer with no money","The balance is $0, yet the button lets you send $500.00."]},
cuenta:{t:"validacion",es:["Número de cuenta con letras","Una cuenta bancaria solo lleva números, y esta tiene 'AB'."],en:["Account number with letters","A bank account number only has digits, and this one has 'AB'."]},
fee:{t:"logica",es:["Costo negativo","Un costo de $-3.500 significaría que el banco te paga por transferir."],en:["Negative fee","A fee of $-3.50 would mean the bank pays you to transfer."]},
clave:{t:"seguridad",es:["Transfiere sin pedir clave","Una transferencia de $500.000 sin clave dinámica es un riesgo de seguridad."],en:["No code required","Sending $500.00 without a one-time code is a security risk."]}}},

{id:"stock",desc:{es:'App de inventario para una tienda. Cuenta las unidades, filtra productos y calcula cuánto vale lo que hay en bodega.',en:'An inventory app for a shop. It counts units, filters products and works out what the stock is worth.'},lvl:"dificil",name:{es:"StockControl",en:"StockControl"},what:{es:"Un inventario de productos",en:"A product inventory"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#0b7285">S</div>StockControl</div>
  <h2>Inventario</h2>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <div class="field" data-bug="stock"><div class="small">Unidades en stock</div><b style="font-size:20px">15</b></div>
    <div class="field" data-bug="value"><div class="small">Valor del inventario</div><b style="font-size:20px">$215.000</b></div>
  </div>
  <div style="display:flex;gap:6px;margin:14px 0 4px;font-size:13px;font-weight:600">
    <span style="padding:6px 10px;border-radius:20px;border:1.5px solid #cfd0d8">Todos</span>
    <span style="padding:6px 10px;border-radius:20px;background:#0b7285;color:#fff">Disponibles</span>
    <span style="padding:6px 10px;border-radius:20px;border:1.5px solid #cfd0d8">Agotados</span>
  </div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Camisetas</b><div class="small">$20.000 c/u</div></div><b>5</b><span class="ok">Disponible</span></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Gorras</b><div class="small">$15.000 c/u</div></div><b>4</b><span class="ok">Disponible</span></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Cinturones</b><div class="small">$25.000 c/u</div></div><b>3</b><span class="ok">Disponible</span></div>
  <div class="item" data-bug="zero" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Medias</b><div class="small">$8.000 c/u</div></div><b>0</b><span class="ok">Disponible</span></div>
  <div class="item" data-bug="filter" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Bolsos</b><div class="small">$40.000 c/u</div></div><b>0</b><span style="color:#e03131;font-size:13px;font-weight:600;padding:4px">Agotado</span></div>
  <p class="small" style="margin-top:10px">Actualizado hoy, 9:42 a. m.</p>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#0b7285">S</div>StockControl</div>
  <h2>Inventory</h2>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <div class="field" data-bug="stock"><div class="small">Units in stock</div><b style="font-size:20px">15</b></div>
    <div class="field" data-bug="value"><div class="small">Inventory value</div><b style="font-size:20px">$215.00</b></div>
  </div>
  <div style="display:flex;gap:6px;margin:14px 0 4px;font-size:13px;font-weight:600">
    <span style="padding:6px 10px;border-radius:20px;border:1.5px solid #cfd0d8">All</span>
    <span style="padding:6px 10px;border-radius:20px;background:#0b7285;color:#fff">In stock</span>
    <span style="padding:6px 10px;border-radius:20px;border:1.5px solid #cfd0d8">Sold out</span>
  </div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>T-shirts</b><div class="small">$20.00 each</div></div><b>5</b><span class="ok">In stock</span></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Caps</b><div class="small">$15.00 each</div></div><b>4</b><span class="ok">In stock</span></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Belts</b><div class="small">$25.00 each</div></div><b>3</b><span class="ok">In stock</span></div>
  <div class="item" data-bug="zero" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Socks</b><div class="small">$8.00 each</div></div><b>0</b><span class="ok">In stock</span></div>
  <div class="item" data-bug="filter" style="grid-template-columns:minmax(0,1fr) auto auto"><div><b>Bags</b><div class="small">$40.00 each</div></div><b>0</b><span style="color:#e03131;font-size:13px;font-weight:600;padding:4px">Sold out</span></div>
  <p class="small" style="margin-top:10px">Updated today, 9:42 a.m.</p>
</div>`},
bugs:{stock:{t:"logica",es:["El total de unidades no cuadra","Dice 15 unidades, pero 5 + 4 + 3 + 0 + 0 suman 12."],en:["Unit total doesn't add up","It says 15 units, but 5 + 4 + 3 + 0 + 0 adds up to 12."]},
zero:{t:"logica",es:["Producto agotado como disponible","Las medias tienen 0 unidades y aun así dicen 'Disponible'."],en:["Sold-out item marked in stock","Socks have 0 units but still say 'In stock'."]},
filter:{t:"logica",es:["El filtro muestra lo que no es","El filtro está en 'Disponibles', pero aparecen los bolsos agotados."],en:["The filter shows the wrong items","The filter is set to 'In stock', yet the sold-out bags show up."]},
value:{t:"logica",es:["Valor del inventario mal calculado","5 × $20.000 + 4 × $15.000 + 3 × $25.000 = $235.000, no $215.000."],en:["Inventory value miscalculated","5 × $20 + 4 × $15 + 3 × $25 = $235.00, not $215.00."]}}},

{id:"money",desc:{es:'App de finanzas personales. Suma los ingresos y gastos del mes y calcula tu saldo a partir de los movimientos.',en:"A personal finance app. It adds up the month's income and expenses and works out your balance from the transactions."},lvl:"dificil",name:{es:"MoneyView",en:"MoneyView"},what:{es:"Un resumen de finanzas personales",en:"A personal finance dashboard"},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#5f3dc4">$</div>MoneyView</div>
  <h2>Resumen de noviembre</h2>
  <div data-bug="saldo" style="background:#5f3dc4;color:#fff;border-radius:14px;padding:14px"><div style="font-size:13px;opacity:.85">Saldo del mes</div><div style="font-size:26px;font-weight:800;color:#ffc9c9">−$1.250.000</div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
    <div class="field" data-bug="ing"><div class="small">Ingresos</div><b style="color:#1f9d55">$6.400.000</b></div>
    <div class="field" data-bug="gas"><div class="small">Gastos</div><b style="color:#e03131">$1.950.000</b></div>
  </div>
  <div class="lbl" style="margin-top:16px">Movimientos recientes</div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Salario</b><div class="small">28 nov</div></div><b style="color:#1f9d55">+$3.200.000</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Arriendo</b><div class="small">25 nov</div></div><b>−$1.200.000</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Mercado</b><div class="small" data-bug="fecha" style="width:fit-content;padding:2px 4px">30 feb</div></div><b>−$450.000</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Servicios</b><div class="small">20 nov</div></div><b>−$250.000</b></div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#5f3dc4">$</div>MoneyView</div>
  <h2>November summary</h2>
  <div data-bug="saldo" style="background:#5f3dc4;color:#fff;border-radius:14px;padding:14px"><div style="font-size:13px;opacity:.85">Monthly balance</div><div style="font-size:26px;font-weight:800;color:#ffc9c9">−$1,250.00</div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
    <div class="field" data-bug="ing"><div class="small">Income</div><b style="color:#1f9d55">$6,400.00</b></div>
    <div class="field" data-bug="gas"><div class="small">Expenses</div><b style="color:#e03131">$1,950.00</b></div>
  </div>
  <div class="lbl" style="margin-top:16px">Recent transactions</div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Salary</b><div class="small">Nov 28</div></div><b style="color:#1f9d55">+$3,200.00</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Rent</b><div class="small">Nov 25</div></div><b>−$1,200.00</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Groceries</b><div class="small" data-bug="fecha" style="width:fit-content;padding:2px 4px">Feb 30</div></div><b>−$450.00</b></div>
  <div class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>Utilities</b><div class="small">Nov 20</div></div><b>−$250.00</b></div>
</div>`},
bugs:{gas:{t:"logica",es:["Los gastos no coinciden con los movimientos","Arriendo, mercado y servicios suman $1.900.000, no $1.950.000."],en:["Expenses don't match the transactions","Rent, groceries and utilities add up to $1,900.00, not $1,950.00."]},
saldo:{t:"logica",es:["Saldo negativo con plata disponible","Entraron $3.200.000 y salieron $1.900.000: el saldo debería ser +$1.300.000."],en:["Negative balance despite having money","$3,200.00 came in and $1,900.00 went out: the balance should be +$1,300.00."]},
ing:{t:"logica",es:["Ingresos duplicados","Solo hay un salario de $3.200.000, pero los ingresos dicen el doble."],en:["Income counted twice","There's only one $3,200.00 salary, but income shows double that."]},
fecha:{t:"texto",es:["Fecha imposible","El 30 de febrero no existe, y además el resumen es de noviembre."],en:["Impossible date","February 30 doesn't exist, and this is a November summary anyway."]}}}
,
{id:"codelab",cat:"code",lvl:"muydificil",name:{es:"CodeLab",en:"CodeLab"},what:{es:"Un ejercicio de Python",en:"A Python exercise"},
desc:{es:"Plataforma para practicar programación. El ejercicio pide una función en Python que salude a los mayores de edad de una lista, y las pruebas dicen si el código funciona.",en:"A coding practice platform. The exercise asks for a Python function that greets the adults in a list, and the tests tell you whether the code works."},
html:{es:`<div class="app">
  <div class="brand"><div class="logo" style="background:#2b8a3e">&lt;/&gt;</div>CodeLab</div>
  <h2 style="font-size:18px">Ejercicio 12: saludar a los mayores de edad</h2>
  <div class="code">
    <div><i>1</i>def saludar_mayores(personas):</div>
    <div data-bug="range"><div><i>2</i>    <span class="cm"># recorre los 10 elementos</span></div><div><i>3</i>    for i in range(1, 10):</div></div>
    <div><i>4</i>        nombre = personas[i]["nombre"]</div>
    <div><i>5</i>        edad = personas[i]["edad"]</div>
    <div data-bug="eq"><i>6</i>        if edad = 18:</div>
    <div data-bug="typo"><i>7</i>            print("Hola, " + nomre)</div>
    <div data-bug="ret"><i>8</i>        return "listo"</div>
  </div>
  <div class="tests" data-bug="tests"><b>✓ 5/5 pruebas pasaron</b><div style="font-size:12px;opacity:.8">Tiempo de ejecución: 0.02 s</div></div>
  <div class="btn" style="background:#2b8a3e">Enviar solución</div>
</div>`,en:`<div class="app">
  <div class="brand"><div class="logo" style="background:#2b8a3e">&lt;/&gt;</div>CodeLab</div>
  <h2 style="font-size:18px">Exercise 12: greet the adults</h2>
  <div class="code">
    <div><i>1</i>def greet_adults(people):</div>
    <div data-bug="range"><div><i>2</i>    <span class="cm"># loops over all 10 items</span></div><div><i>3</i>    for i in range(1, 10):</div></div>
    <div><i>4</i>        name = people[i]["name"]</div>
    <div><i>5</i>        age = people[i]["age"]</div>
    <div data-bug="eq"><i>6</i>        if age = 18:</div>
    <div data-bug="typo"><i>7</i>            print("Hello, " + nmae)</div>
    <div data-bug="ret"><i>8</i>        return "done"</div>
  </div>
  <div class="tests" data-bug="tests"><b>✓ 5/5 tests passed</b><div style="font-size:12px;opacity:.8">Run time: 0.02 s</div></div>
  <div class="btn" style="background:#2b8a3e">Submit solution</div>
</div>`},
bugs:{range:{t:"codigo",es:["El ciclo no recorre toda la lista","range(1, 10) empieza en 1 y termina en 9: se salta el primer elemento y no llega al décimo, aunque el comentario diga lo contrario."],en:["The loop skips items","range(1, 10) starts at 1 and stops at 9: it skips the first item and never reaches the tenth, despite what the comment says."]},
eq:{t:"codigo",es:["Usa = en vez de == para comparar","En Python = asigna y == compara, así que esta línea da error de sintaxis. Además, 'mayores de edad' debería ser edad >= 18."],en:["Uses = instead of == to compare","In Python = assigns and == compares, so this line is a syntax error. Also, 'adults' should be age >= 18."]},
typo:{t:"codigo",es:["Variable mal escrita","La variable se llama nombre, pero aquí dice nomre: Python no la encuentra y falla."],en:["Misspelled variable","The variable is called name, but here it says nmae: Python can't find it and crashes."]},
ret:{t:"logica",es:["El return está dentro del ciclo","Por la sangría, la función termina en la primera vuelta y no revisa al resto de personas."],en:["The return is inside the loop","Because of the indentation, the function ends on the first pass and never checks the other people."]},
tests:{t:"logica",es:["Las pruebas dicen que todo pasó","Con un error de sintaxis el código ni siquiera corre, así que es imposible que pasen 5 de 5 pruebas."],en:["The tests say everything passed","With a syntax error the code doesn't even run, so 5 out of 5 tests can't have passed."]}}}

];

RETOS.push(...NUEVOS);
