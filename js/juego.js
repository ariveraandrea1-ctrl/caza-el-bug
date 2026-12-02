// Lógica del juego: tiempo, aciertos, resultados, menú, logros y ajustes.
const ACH=[
{id:"first",es:["Primer reto completo","Encuentra todos los bugs de un reto."],en:["First full clear","Find every bug in a challenge."]},
{id:"clean",es:["Pulso de cirujano","Completa un reto sin toques fallidos."],en:["Steady hand","Clear a challenge with no wrong taps."]},
{id:"fast",es:["Relámpago","Completa un reto en menos de 30 segundos."],en:["Lightning","Clear a challenge in under 30 seconds."]},
{id:"nohint",es:["Sin ayuda","Completa un reto sin usar pistas."],en:["No help needed","Clear a challenge without hints."]},
{id:"qa",off:1,es:["Ojo de QA","En modo QA, clasifica bien todos los bugs de un reto."],en:["QA eye","In QA mode, classify every bug in a challenge correctly."]},
{id:"streak7",es:["Racha de 7 días","Juega el reto del día 7 días seguidos."],en:["7-day streak","Play the daily challenge 7 days in a row."]}
];

const TX={
es:{todayLbl:"Reto de hoy",play:"Jugar",codeChip:"Código",locked:n=>n===1?"1 reto más de este nivel se desbloquea en los próximos días.":`${n} retos más de este nivel se desbloquean en los próximos días.`,noneYet:"Todavía no hay retos desbloqueados de este nivel.",lv:{muyfacil:"Muy fácil",facil:"Fácil",medio:"Medio",dificil:"Difícil",muydificil:"Muy difícil"},codeSec:"Retos de código",codeNote:"Para quienes programan. No salen como reto del día.",level:"Nivel",daily:"Reto del día",practice:"Reto de práctica",tuto:"Tutorial",time:"Tiempo",bugs:"Bugs",hint:"Pista −15 s",menu:"Menú",go:"Empezar",
with:n=>` con ${n} bugs escondidos. Tienes `,min:" minutos.",
rules:["Toca donde veas un error en la app.","Si aciertas, el bug se marca en verde.","Tocar donde no hay bug te quita 5 segundos.","La pista te muestra un bug a cambio de 15 segundos.","Al final te mostramos los que se te escaparon."],
qa:"Modo QA: al encontrar un bug, elige de qué tipo es y gana puntos extra.",qaQ:"¿Qué tipo de bug es?",
note:"Las apps y marcas de este juego son inventadas.",
allFound:"¡Los cazaste todos!",timeUp:"Se acabó el tiempo",done:"Reto terminado",
line:(f,n,t)=>`${f} de ${n} bugs en ${t}`,misses:m=>` · ${m} toque(s) fallido(s)`,hints:h=>` · ${h} pista(s)`,
qaScore:(c,n)=>`Modo QA: clasificaste bien ${c} de ${n}.`,
st:["Jugados","Completos","Racha","Mejor"],found:"Encontrado",missed:"Se te escapó",
share:"Copiar resultado",again:"Repetir",close:"Ver la pantalla",copied:"Copiado. Pégalo en WhatsApp o donde quieras.",
next:h=>`Nuevo reto del día en ${h}`,playDaily:"Jugar el reto del día",more:"Más retos",
newAch:"Logro desbloqueado: ",retos:"Retos",logros:"Logros",ajustes:"Ajustes",sound:"Sonido",vib:"Vibración",lang:"Idioma",on:"Activado",off:"Apagado",
seeTuto:"Ver el tutorial",today:" (hoy)",notPlayed:"Sin jugar",penalty:"−5 s",hintPen:"−15 s",seeResults:"Ver resultados",closeBtn:"Cerrar"},
en:{todayLbl:"Today's challenge",play:"Play",codeChip:"Code",locked:n=>n===1?"1 more challenge at this level unlocks in the coming days.":`${n} more challenges at this level unlock in the coming days.`,noneYet:"No challenges unlocked at this level yet.",lv:{muyfacil:"Very easy",facil:"Easy",medio:"Medium",dificil:"Hard",muydificil:"Very hard"},codeSec:"Coding challenges",codeNote:"For people who code. They never come up as the daily challenge.",level:"Level",daily:"Daily challenge",practice:"Practice challenge",tuto:"Tutorial",time:"Time",bugs:"Bugs",hint:"Hint −15 s",menu:"Menu",go:"Start",
with:n=>` with ${n} hidden bugs. You have `,min:" minutes.",
rules:["Tap anywhere you see a mistake in the app.","Got it right? The bug turns green.","Tapping where there's no bug costs you 5 seconds.","A hint shows you one bug for 15 seconds.","At the end we show you the ones you missed."],
qa:"QA mode: when you find a bug, pick its type to earn bonus points.",qaQ:"What kind of bug is it?",
note:"All apps and brands in this game are made up.",
allFound:"You caught them all!",timeUp:"Time's up",done:"Challenge over",
line:(f,n,t)=>`${f} of ${n} bugs in ${t}`,misses:m=>` · ${m} wrong tap(s)`,hints:h=>` · ${h} hint(s)`,
qaScore:(c,n)=>`QA mode: you classified ${c} of ${n} correctly.`,
st:["Played","Cleared","Streak","Best"],found:"Found",missed:"Missed",
share:"Copy result",again:"Replay",close:"See the screen",copied:"Copied. Paste it anywhere you like.",
next:h=>`Next daily challenge in ${h}`,playDaily:"Play the daily challenge",more:"More challenges",
newAch:"Achievement unlocked: ",retos:"Challenges",logros:"Achievements",ajustes:"Settings",sound:"Sound",vib:"Vibration",lang:"Language",on:"On",off:"Off",
seeTuto:"Watch the tutorial",today:" (today)",notPlayed:"Not played",penalty:"−5 s",hintPen:"−15 s",seeResults:"See results",closeBtn:"Close"}
};

const LIMIT=90,PENALTY=5,HINT=15;
const limitOf=r=>r.lvl==="muydificil"?180:(r.id==="tuto"||r.lvl==="dificil"?120:LIMIT);
const LEVELS=["muyfacil","facil","medio","dificil","muydificil"];
const $=id=>document.getElementById(id);
const screen=$("screen");
const load=()=>{try{return JSON.parse(localStorage.getItem("cazaelbug"))||{}}catch(e){return {}}};
const save=s=>{const t=JSON.stringify(s);try{localStorage.setItem("cazaelbug",t)}catch(e){}Plataforma.guardar(t)};
let S=load();
S.lang=S.lang||((navigator.language||"en").startsWith("es")?"es":"en");
if(S.sound===undefined)S.sound=true;if(S.vib===undefined)S.vib=true;
const L=()=>TX[S.lang];
const tr=o=>o==null?"":typeof o==="string"?o:(o[S.lang]||o.es);
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const dayNum=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*60000)/86400000)};
const START=Date.UTC(2026,10,28)/86400000,INITIAL=12;
const SCHED=["banco","mercadito","vuelaya","percha","vanco","stock","money","clima","cinemax","lingo","rapidomi","parche","sabor","glow","fitpro","pendientes","galeria","farmavida","sonar","urbanrutas","patitas","turnos","alcancia","agenda","tinta","pixel","match","empleo","polla","boleta"].map(id=>RETOS.find(r=>r.id===id));
const DAILY=SCHED;
const CODE=RETOS.filter(r=>r.cat==="code");
// Modo de prueba: con ?todos en la dirección (o #todos) se desbloquean todos los retos.
// El enlace va en el resultado compartido, salvo en CrazyGames, que no permite
// enlaces a otras páginas dentro del juego.
const ENLACE=Plataforma.nombre==="crazygames"?"":"https://ariveraandrea1-ctrl.github.io/caza-el-bug/";
const MODO_PRUEBA=new URLSearchParams(location.search).has("todos")||location.hash==="#todos";
const unlockedN=()=>MODO_PRUEBA?SCHED.length:Math.min(SCHED.length,Math.max(1,INITIAL+dayNum()-START));
const isOpen=r=>r.cat==="code"||r.id==="tuto"||SCHED.indexOf(r)<unlockedN();
const todayRet=()=>{const n=unlockedN();return n<SCHED.length?SCHED[n-1]:SCHED[(dayNum()-START)%SCHED.length]};

let pausedAt=0,cur=null,found=new Set(),left=LIMIT,timer=null,running=false,startAt=0,penalties=0,misses=0,hintsUsed=0,qaOn=false,qaRight=0,picking=null,ended=false;

/* sonido y vibración */
let ac=null;
function tone(f,d,when=0,type="sine",o2={}){if(!S.sound||Plataforma.silenciado())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when,v=o2.vol||.12,a=o2.att||.005;o.type=type;o.frequency.setValueAtTime(f,t);if(o2.to)o.frequency.exponentialRampToValueAtTime(o2.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const canVib=(()=>{try{return !!navigator.vibrate&&navigator.vibrate(0)}catch(e){return false}})();
const buzz=p=>{if(S.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}};
/* racha de aciertos dentro del reto: cada acierto seguido suena un poco más agudo */
let combo=0;
const bell=(f,when=0,vol=.1)=>{tone(f,.5,when,"sine",{vol});tone(f*2,.25,when,"sine",{vol:vol*.35});tone(f*3.01,.12,when,"triangle",{vol:vol*.15})};
function noise(d,when=0,vol=.12,fq=1200){if(!S.sound||Plataforma.silenciado())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*d),buf=ac.createBuffer(1,n,ac.sampleRate),x=buf.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+when;src.buffer=buf;f.type="bandpass";f.frequency.value=fq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(f).connect(g).connect(ac.destination);src.start(t)}catch(e){}}
/* acierto: chasquido de bug aplastado y dos notas que suben con la racha; error: fallo de sistema */
const sGood=()=>{const k=Math.pow(2,Math.min(combo,7)/12);combo++;noise(.05,0,.2,3000);tone(880*k,.25,.04,"triangle",{vol:.1});tone(1320*k,.3,.1,"triangle",{vol:.08});buzz(25)};
const sBad=()=>{combo=0;for(let i=0;i<4;i++)tone(i%2?140:95,.06,i*.06,"sawtooth",{vol:.06});noise(.25,0,.05,800);buzz([60,40,60])};
const sEnd=w=>{if(w){[523,659,784,1047].forEach((f,i)=>bell(f,i*.1,.09));[523,659,784].forEach(f=>tone(f,.9,.42,"sine",{vol:.05,att:.02}))}else{[392,370,349].forEach((f,i)=>tone(f,.3,i*.22,"triangle",{vol:.1}));tone(330,.7,.66,"triangle",{vol:.1,to:247})}};

function texts(){
  const l=L();document.documentElement.lang=S.lang;
  $("timeLbl").textContent=l.time;$("bugsLbl").textContent=l.bugs;$("hint").textContent=l.hint;$("menuBtn").textContent=l.menu;$("langBtnEs").classList.toggle("on",S.lang==="es");$("langBtnEn").classList.toggle("on",S.lang==="en");$("langBtn").setAttribute("aria-label",S.lang==="es"?"Idioma: español. Toca para cambiar a inglés":"Language: English. Tap to switch to Spanish");
  $("go").textContent=l.go;$("qaLbl").textContent=l.qa;$("qaQ").textContent=l.qaQ;$("note").textContent=l.note;
  $("rules").innerHTML=l.rules.map(r=>`<li>${r}</li>`).join("");
  $("share").textContent=l.share;$("again").textContent=l.again;$("close").textContent=l.close;
  $("menuTitle").textContent=l.menu;$("resMenu").textContent=l.menu;$("reopen").textContent=l.seeResults;$("menuClose").textContent=l.closeBtn;$("hRetos").textContent=l.retos;$("hLogros").textContent=l.logros;$("hAjustes").textContent=l.ajustes;
  $("lSound").textContent=l.sound;$("lVib").textContent=l.vib;$("lLang").textContent=l.lang;$("tuto").textContent=l.seeTuto;$("startTuto").textContent=l.seeTuto;
  $("sound").textContent=S.sound?l.on:l.off;$("sound").setAttribute("aria-pressed",S.sound);
  $("vib").textContent=S.vib?l.on:l.off;$("vib").setAttribute("aria-pressed",S.vib);
  $("langEs").setAttribute("aria-pressed",S.lang==="es");$("langEn").setAttribute("aria-pressed",S.lang==="en");
  $("qaMode").checked=qaOn;
}
function label(r){return r.id==="tuto"?L().tuto:(r===todayRet()?L().daily:L().practice)}

function setup(r){
  $("langBtn").disabled=false;
  cur=r;found=new Set();left=limitOf(r);running=false;ended=false;penalties=0;misses=0;hintsUsed=0;qaRight=0;picking=null;clearInterval(timer);
  screen.innerHTML=tr(r.html);
  $("sub").textContent=r.id==="tuto"?L().tuto:label(r)+" · "+tr(r.name);
  $("startTitle").textContent=tr(r.name);
  const n=Object.keys(r.bugs).length;
  $("startDesc").textContent=tr(r.desc)+(S.lang==="en"&&typeof r.html==="string"?" (This challenge is only in Spanish for now.)":"");
  $("startText").textContent=r.id==="tuto"?tr(r.what):tr(r.what)+L().with(n)+fmt(left)+L().min+" "+L().level+": "+L().lv[r.lvl]+".";
  $("startTuto").style.display=r.id==="tuto"?"none":"inline-block";
  $("start").style.display="flex";$("qaPick").classList.remove("open");
  $("sheet").classList.remove("open");$("reopen").style.display="none";
  Object.values(r.bugs).forEach(b=>delete b.guess);
  draw();
  if(typeof ajustarPantalla==="function")ajustarPantalla();
}
function draw(){
  const n=Object.keys(cur.bugs).length;
  $("dots").innerHTML=Array.from({length:n},(_,k)=>`<i class="${k<found.size?"on":""}"></i>`).join("");
  $("time").textContent=fmt(left);
  $("timeChip").classList.toggle("low",running&&left<=15);
  $("hint").disabled=!running||!!picking||found.size===n;
}
let base=LIMIT;
function loop(){left=base-(Date.now()-startAt)/1000-penalties;draw();if(left<=0)finish()}
function start(){
  $("langBtn").disabled=true;
  qaOn=false;
  $("start").style.display="none";running=true;startAt=Date.now();
  base=left;pausedAt=0;combo=0;tone(1,.01);Plataforma.inicio();
  timer=setInterval(loop,200);
}
function flash(cls,x,y,text){
  const z=parseFloat(document.querySelector(".phone").style.zoom)||1;x/=z;y/=z;
  const el=document.createElement("div");el.className=cls;el.style.left=x+"px";el.style.top=y+"px";
  if(text)el.textContent=text;screen.appendChild(el);setTimeout(()=>el.remove(),900);
}
function allFound(){return found.size===Object.keys(cur.bugs).length}
screen.addEventListener("click",e=>{
  if(!running||picking)return;
  const b=screen.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
  const hit=e.target.closest("[data-bug]");
  if(hit){
    const id=hit.dataset.bug;if(found.has(id))return;
    found.add(id);hit.classList.remove("hint");hit.classList.add("found");flash("mark",x,y);sGood();draw();
    if(qaOn){askType(id);return}
    if(allFound())finish();
  }else{
    penalties+=PENALTY;misses++;flash("penalty",x,y,L().penalty);sBad();
    screen.classList.remove("shake");void screen.offsetWidth;screen.classList.add("shake");
  }
});
function askType(id){
  picking=id;draw();
  $("qaOpts").innerHTML=Object.keys(TYPES).map(k=>`<button data-t="${k}">${TYPES[k][S.lang]}</button>`).join("");
  $("qaPick").classList.add("open");
}
$("qaOpts").addEventListener("click",e=>{
  const b=e.target.closest("[data-t]");if(!b||!picking)return;
  if(b.dataset.t===cur.bugs[picking].t){qaRight++;tone(990,.12)}else{tone(220,.15,0,"triangle")}
  cur.bugs[picking].guess=b.dataset.t;
  picking=null;$("qaPick").classList.remove("open");draw();
  if(allFound())finish();
});
$("hint").addEventListener("click",()=>{
  if(!running||picking)return;
  const rest=Object.keys(cur.bugs).filter(id=>!found.has(id));if(!rest.length)return;
  const id=rest[Math.floor(Math.random()*rest.length)];
  const el=screen.querySelector(`[data-bug="${id}"]`);
  el.classList.remove("hint");void el.offsetWidth;el.classList.add("hint");
  penalties+=HINT;hintsUsed++;
  const b=screen.getBoundingClientRect(),r=el.getBoundingClientRect();
  flash("penalty",r.left-b.left+r.width/2,r.top-b.top,L().hintPen);
  setTimeout(()=>el.classList.remove("hint"),3000);draw();
});

function finish(){
  $("langBtn").disabled=false;
  if(!running)return;running=false;ended=true;clearInterval(timer);Plataforma.fin();picking=null;$("qaPick").classList.remove("open");
  left=Math.max(0,left);draw();
  const r=cur,ids=Object.keys(r.bugs),limit=limitOf(r),used=Math.min(limit,(Date.now()-startAt)/1000),all=allFound(),l=L();
  ids.forEach(id=>{if(!found.has(id))screen.querySelector(`[data-bug="${id}"]`).classList.add("missed")});
  sEnd(all);
  const before=Object.assign({},S.ach||{});S.ach=S.ach||{};
  if(r.id!=="tuto"){
    S.played=(S.played||0)+1;
    if(all){S.wins=(S.wins||0)+1;if(!S.best||used<S.best)S.best=Math.round(used)}
    S.rec=S.rec||{};const prev=S.rec[r.id];
    if(!prev||found.size>prev.f||(found.size===prev.f&&used<prev.t))S.rec[r.id]={f:found.size,n:ids.length,t:Math.round(used)};
    if(r===todayRet()){const d=dayNum();if(S.last!==d){S.streak=(S.last===d-1?(S.streak||0):0)+1;S.last=d}}
    if(all)S.ach.first=1;
    if(all&&misses===0)S.ach.clean=1;
    if(all&&used<30)S.ach.fast=1;
    if(all&&hintsUsed===0)S.ach.nohint=1;
    if(all&&qaOn&&qaRight===ids.length)S.ach.qa=1;
    if((S.streak||0)>=7)S.ach.streak7=1;
  }else S.seenTuto=1;
  save(S);
  const fresh=ACH.filter(a=>!a.off&&S.ach[a.id]&&!before[a.id]);
  $("newAch").innerHTML=fresh.map(a=>`<div class="new">${l.newAch}${a[S.lang][0]}</div>`).join("");
  $("resTitle").textContent=all?l.allFound:(left<=0?l.timeUp:l.done);
  $("resLine").textContent=l.line(found.size,ids.length,fmt(used))+(misses?l.misses(misses):"")+(hintsUsed?l.hints(hintsUsed):"")+(qaOn?" · "+l.qaScore(qaRight,ids.length):"");
  $("stats").innerHTML=[[S.played||0],[S.wins||0],[S.streak||0],[S.best?fmt(S.best):"—"]].map((v,k)=>`<div class="stat"><b>${v[0]}</b><span>${l.st[k]}</span></div>`).join("");
  $("stats").style.display=r.id==="tuto"?"none":"grid";
  $("bugList").innerHTML=ids.map(id=>{const bg=r.bugs[id],ok=found.has(id);
    const qa=qaOn&&ok&&bg.guess?(bg.guess===bg.t?" ✓":(S.lang==="es"?" · elegiste ":" · you chose ")+TYPES[bg.guess][S.lang]):"";
    return `<li class="${ok?"":"no"}"><b>${ok?l.found:l.missed}: ${(bg[S.lang]||bg.es)[0]}<span class="tag">${TYPES[bg.t][S.lang]}${qa}</span></b><span>${(bg[S.lang]||bg.es)[1]}</span></li>`}).join("");
  const nx=[];
  if(r!==todayRet())nx.push(`<button class="main" data-go="daily">${l.playDaily}</button>`);
  $("next").innerHTML=nx.join("");
  $("copied").textContent="";
  const daily=r===todayRet(),num=dayNum()-START+1;
  $("sheet").dataset.share="Caza el Bug"+(daily?" #"+num:"")+" · "+tr(r.name)+(qaOn?" · QA "+qaRight+"/"+ids.length:"")+"\n"+ids.map(id=>found.has(id)?"🟩":"⬛").join("")+" "+found.size+"/"+ids.length+" · "+fmt(used)+(daily&&S.streak>1?" · 🔥 "+S.streak:"")+(ENLACE?"\n"+ENLACE:"");
  tick();
  setTimeout(()=>$("sheet").classList.add("open"),all?700:250);
}
function tick(){
  const d=new Date(),m=new Date(d);m.setHours(24,0,0,0);
  const mins=Math.ceil((m-d)/60000),h=Math.floor(mins/60),mm=mins%60;
  $("count").textContent=L().next(S.lang==="es"?`${h} h ${mm} min`:`${h}h ${mm}m`);
}
setInterval(()=>{if($("sheet").classList.contains("open"))tick()},30000);

let menuLv=null,menuTab="retos";
function status(o){const rec=(S.rec||{})[o.id];return rec?[rec.f===rec.n?"ok":"part",rec.f+"/"+rec.n+" · "+fmt(rec.t)]:["",L().notPlayed]}
function renderMenu(){
  const l=L(),t=todayRet();
  ["retos","logros","ajustes"].forEach(k=>{$("p"+k[0].toUpperCase()+k.slice(1)).style.display=menuTab===k?"block":"none"});
  $("hRetos").setAttribute("aria-pressed",menuTab==="retos");$("hLogros").setAttribute("aria-pressed",menuTab==="logros");$("hAjustes").setAttribute("aria-pressed",menuTab==="ajustes");
  const st=status(t);
  $("todayCard").innerHTML=`<div class="today"><small>${l.todayLbl} · ${l.lv[t.lvl]}</small><b>${tr(t.name)}</b><div class="meta">${tr(t.what)} · ${st[1]}</div><button data-go="daily">${l.play}</button></div>`;
  if(!menuLv)menuLv=t.lvl;
  const opts=[...LEVELS.filter(lv=>lv!=="muydificil"||SCHED.some(o=>o.lvl===lv)),"code"];
  $("lvChips").innerHTML=opts.map(lv=>`<button data-lv="${lv}" aria-pressed="${menuLv===lv}">${lv==="code"?l.codeChip:l.lv[lv]}</button>`).join("");
  const pool=menuLv==="code"?CODE:SCHED.filter(o=>o.lvl===menuLv);
  const open=pool.filter(isOpen),lockedN=pool.length-open.length;
  $("archive").innerHTML=open.map(o=>{const s2=status(o);return `<button class="tile ${s2[0]?"t-"+s2[0]:""}" data-go="${o.id}">${tr(o.name)}${o===t?" ★":""}<span>${s2[1]}</span></button>`}).join("");
  $("lockLine").textContent=(menuLv==="code"?l.codeNote+" ":"")+(lockedN?l.locked(lockedN):(open.length?"":l.noneYet));
  $("achList").innerHTML=ACH.filter(a=>!a.off).map(a=>`<li class="${(S.ach||{})[a.id]?"":"locked"}"><b>${a[S.lang][0]}</b><span>${a[S.lang][1]}</span></li>`).join("");
}
function openMenu(){
  menuLv=null;texts();renderMenu();$("menu").classList.add("open");
  if(running&&!pausedAt){pausedAt=Date.now();clearInterval(timer);Plataforma.fin()}
}
$("lvChips").addEventListener("click",e=>{const b=e.target.closest("[data-lv]");if(b){menuLv=b.dataset.lv;renderMenu()}});
document.querySelector(".tabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b){menuTab=b.dataset.tab;renderMenu()}});
function closeMenu(){
  $("menu").classList.remove("open");
  if(running&&pausedAt){startAt+=Date.now()-pausedAt;pausedAt=0;timer=setInterval(loop,200);Plataforma.inicio()}
}
function goTo(id){
  if(running){clearInterval(timer);running=false;if(!pausedAt)Plataforma.fin()}
  pausedAt=0;$("menu").classList.remove("open");
  const r=id==="daily"?todayRet():RETOS.find(x=>x.id===id);if(!isOpen(r))return;setup(r);
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)goTo(b.dataset.go)});
$("go").addEventListener("click",start);
$("again").addEventListener("click",()=>setup(cur));
$("close").addEventListener("click",()=>{$("sheet").classList.remove("open");$("reopen").style.display="inline-block"});
$("reopen").addEventListener("click",()=>{$("sheet").classList.add("open");$("reopen").style.display="none"});
$("menuBtn").addEventListener("click",openMenu);
$("menuClose").addEventListener("click",closeMenu);
$("resMenu").addEventListener("click",openMenu);
$("tuto").addEventListener("click",()=>goTo("tuto"));
$("startTuto").addEventListener("click",()=>goTo("tuto"));
$("sound").addEventListener("click",()=>{S.sound=!S.sound;save(S);texts()});
$("vib").addEventListener("click",()=>{S.vib=!S.vib;save(S);texts()});
const setLang=g=>{if(S.lang===g)return;S.lang=g;save(S);texts();if(!running)setup(cur);texts();renderMenu()};
$("langEs").addEventListener("click",()=>setLang("es"));
$("langEn").addEventListener("click",()=>setLang("en"));
$("langBtn").addEventListener("click",()=>setLang(S.lang==="es"?"en":"es"));
$("share").addEventListener("click",async()=>{
  const t=$("sheet").dataset.share;
  // Dentro de un marco (itch.io) el navegador suele bloquear navigator.clipboard,
  // así que si falla se copia con un textarea oculto, que sí está permitido.
  const aMano=()=>{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");
    a.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(a);a.select();
    let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok};
  try{await navigator.clipboard.writeText(t);$("copied").textContent=L().copied}
  catch(e){$("copied").textContent=aMano()?L().copied:t}
});
if(!canVib)$("vibRow").style.display="none";
texts();
setup(S.seenTuto?todayRet():RETOS[0]);
Plataforma.cargado();
// En CrazyGames, el progreso guardado en su módulo de datos manda sobre el del
// navegador. Si allá no hay nada todavía, se sube lo que haya en este navegador.
Plataforma.cargar(t=>{
  if(!t){save(S);return}
  if(running||t===JSON.stringify(S))return;
  try{const n=JSON.parse(t);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,n);
    try{localStorage.setItem("cazaelbug",t)}catch(e){}
    texts();setup(S.seenTuto?todayRet():RETOS[0])}catch(e){}
});

// En iPhone el audio se suspende cuando el juego pasa a segundo plano.
// Se reactiva con el siguiente toque o clic del jugador.
const reactivarAudio=()=>{if(ac&&ac.state==="suspended"){try{ac.resume()}catch(e){}}};
document.addEventListener("touchend",reactivarAudio,{passive:true});
document.addEventListener("click",reactivarAudio);

// Ajuste a pantallas horizontales: en marcos 16:9 el teléfono se encoge
// para que quepa completo sin tener que hacer scroll dentro del juego.
function ajustarPantalla(){
  const telefono=document.querySelector(".phone");
  const ancha=innerWidth>=640&&innerWidth>innerHeight*1.15;
  document.body.classList.toggle("wide",ancha);
  telefono.style.zoom=1;
  if(ancha){
    const disponible=innerHeight-14-32;
    telefono.style.zoom=Math.min(1,disponible/telefono.offsetHeight);
  }
}
addEventListener("resize",ajustarPantalla);
ajustarPantalla();
