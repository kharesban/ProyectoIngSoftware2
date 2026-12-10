import {cast,clues,intro,meetings,routes,sharedVisits,rounds,endings} from "./datos";
export function mountCase(root, assets, css){
root.innerHTML="<header class=\"hud\"><span class=\"logo\">REWIND <i>OF</i> US</span><span class=\"small\"></span></header><main class=\"main\"><div class=\"board\"><section class=\"stage\" aria-label=\"Escenario\"></section><section id=\"panel\" class=\"script\" tabindex=\"-1\"></section></div><aside id=\"records\" class=\"files\"></aside></main>";
const style=document.createElement("style");style.textContent=css;root.prepend(style);
const hall="Pasillo de la academia", radio="Cabina de transmisión", shop="Taller de impresión", court="Sala del juicio de clase";
const portraits = Object.fromEntries(cast.map(([name],i)=>[name,assets["p"+i]]));
function direction() {
  const routePlace=s.route==="papel"?shop:radio;
  switch(s.scene){
    case "cover": return [hall,"Alisson","Kenya"];
    case "intro": return [radio,intro[s.intro][0],s.intro===3?"Alisson":"Juan"];
    case "meet": return [hall,"Ro","Juan"];
    case "talk": return [s.meeting==="Ro"?hall:radio,s.meeting,s.meeting==="Ro"?"Kenya":"Alisson"];
    case "route": return [hall,"Alisson","Nicole"];
    case "locations": return [routePlace,s.route==="papel"?"Nicole":"Kim",s.route==="papel"?"Alexis":"Hanako"];
    case "visit": return [({parcel:hall,stop:radio,credits:shop})[s.visit[3]]||routePlace,s.visit[1],"Alisson"];
    case "deduction": return [court,"Alisson","José"];
    case "analyze": return [routePlace,"Alisson",s.route==="papel"?"Nicole":"Kim"];
    case "trial": return [court,rounds[s.round].lines[0][0],"Alisson"];
    case "present": return [court,rounds[s.round].lines[s.statement][0],"Alisson"];
    case "rebuttal": return [court,"Alisson",rounds[s.round].lines[rounds[s.round].answer][0]];
    case "identify": case "identifyProof": return [court,"Ro","Kenya"];
    case "truth": return [court,"Kenya","José"];
    case "rebuild": return [court,"Alisson","José"];
    case "decide": return [radio,"Alisson",s.meeting==="Ro"?"Kenya":"Juan"];
    default: return [s.ending==="archivo"?hall:radio,s.ending==="vivo"?"José":"Kenya","Alisson"];
  }
}
function scenery(){
  const [place,who,other]=direction();
  const area=root.querySelector(".stage");
  const board=root.querySelector(".board");
  board.dataset.mode=s.scene;
  const bg=({[hall]:assets.b0,[radio]:assets.b1,[shop]:assets.b2,[court]:assets.b3})[place];
  area.style.backgroundImage="url("+JSON.stringify(bg)+")";
  area.replaceChildren();area.classList.toggle("duo",who!==other);
  function sprite(name,cls){
    const img=el(area,"img",undefined,"sprite "+cls);img.src=portraits[name];img.alt=cls==="front"?name:"";
  }
  if(other!==who)sprite(other,"back");sprite(who,"front");el(area,"span",place,"place");
  const nameplate=el(area,"div",undefined,"speaker");el(nameplate,"div",who,"name");el(nameplate,"span",cast.find(c=>c[0]===who)[1],"talent");
  if (s.scene === "deduction" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const film = el(area, "img", undefined, "tribunal-original");
    film.src = assets.trial;
    film.alt = "Panorámica original del juicio de clase";
    nameplate.querySelector(".name").textContent = "Class Trial";
    nameplate.querySelector(".talent").textContent = "Apertura del juicio de clase";
  }
  if(s.scene==="trial"||s.scene==="present"){
    const ring=el(area,"div",undefined,"roundstrip");ring.setAttribute("aria-hidden","true");
    for(const [name] of rounds[s.round].lines){const img=el(ring,"img");img.src=portraits[name];img.alt="";if(name===who)img.className="current";}
    const labels=panel.querySelectorAll(".choices button");
    if(s.scene==="trial"){
      const deck=el(area,"div",undefined,"debateDeck");
      const tag=el(deck,"small","Debate sin pausa");
      let index=0;
      const phrase=el(deck,"button");
      function preview(i){
        index=i;
        const [name,line]=rounds[s.round].lines[i];
        area.querySelector(".front").src=portraits[name];area.querySelector(".front").alt=name;
        area.querySelector(".name").textContent=name;area.querySelector(".talent").textContent=cast.find(c=>c[0]===name)[1];
        phrase.textContent="«"+line+"»";phrase.setAttribute("aria-label","Objetar la declaración de "+name);
        Array.from(ring.children).forEach((img,j)=>img.classList.toggle("current",i===j));
      }
      const cycle=el(deck,"button","▶ Recorrer testimonios","cycle");
      function halt(){clearInterval(debateTimer);debateTimer=null;cycle.textContent="▶ Recorrer testimonios";}
      cycle.onclick=()=>{if(debateTimer){halt();return;}cycle.textContent="Ⅱ Pausar testimonios";preview((index+1)%3);debateTimer=setInterval(()=>preview((index+1)%3),4800);};
      phrase.onclick=()=>{s.statement=index;go("present");};
      tag.setAttribute("aria-hidden","true");preview(0);
      labels.forEach((btn,i)=>{btn.addEventListener("focus",()=>{halt();preview(i);});btn.addEventListener("pointerenter",()=>{halt();preview(i);});});
    }
  }
  if(s.scene==="rebuttal")el(area,"div","¡Eso es falso!","rebut");
  if(s.scene==="cover"){const gif=document.createElement("img");gif.className="march";gif.src=assets.walk;gif.alt="";panel.insertBefore(gif,panel.querySelector(".choices"));}
  const phase=place===court?"Juicio de clase":(["end","decide"].includes(s.scene)?"Veredicto":(["cover","intro","talk","meet"].includes(s.scene)?"Vida diaria":"Investigación"));
  root.querySelector(".hud .small").textContent=phase+" / 01";
}

const panel = root.querySelector("#panel");
const records = root.querySelector("#records");
const notice = document.createElement("div"); notice.className="feedback";notice.id="notice";notice.setAttribute("role","status");
let debateTimer=null;
const emptyState = () => ({scene:"cover", intro:0, evidence:[], pair:[], round:0, statement:null, order:[], route:null, meeting:null, visit:null, ending:null});
let s = emptyState();
const add = (id) => { if (!s.evidence.includes(id)) s.evidence.push(id); };
function el(parent, tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  parent.append(n);
  return n;
}
function heading(stage,title,body) {
  el(panel,"div",stage,"eyebrow");el(panel,"h1",title);
  if (body) el(panel,"p",body);
}
function quote(who,line) {const q=el(panel,"blockquote");el(q,"b",who);q.append(document.createTextNode(line));}
function choices() {return el(panel,"div",undefined,"choices");}
function choice(parent,label,action,selected) {
  const b=el(parent,"button",label);
  b.type="button";
  if (selected !== undefined) b.setAttribute("aria-pressed",String(selected));
  b.onclick=action; return b;
}
function go(scene) {s.scene=scene;draw();panel.focus({preventScroll:true});window.scrollTo(0,0);}
function forward(label,scene) {choice(choices(),label,()=>go(scene)).className="primary";}
function info(msg) {notice.textContent=msg;}
function clue(id) {return id==="finding"?["Deducción de Alisson",routes[s.route].deduction]:clues[id];}
function drawer(name,items) {
  const d=el(records,"details");el(d,"summary",name);const cs=el(d,"div",undefined,"cards");
  for (const [title,body,extra] of items){const c=el(cs,"div",undefined,"card");if(extra){const shot=el(c,"img",undefined,"idshot");shot.src=portraits[title];shot.alt="";}el(c,"strong",title);if(extra)el(c,"div",body,"eyebrow");el(c,"p",extra||body);}
}
function draw(){
  clearInterval(debateTimer);debateTimer=null;panel.replaceChildren();records.replaceChildren();info("");
  screens[s.scene]();
  panel.append(notice);scenery();
  if(s.evidence.length)drawer("Expediente · "+s.evidence.length,s.evidence.map(clue));
  drawer("Reparto y talentos",cast);
}
const screens = {
  cover(){
    heading("Caso 01 · Ficción interactiva","La novena voz","Nueve amigos graban una emisión para una sola persona. Alguien retiene la cinta un minuto antes del estreno. Tú eres Alisson. Escucha las declaraciones y presenta las pruebas que las contradicen.");

    forward("▶ PRESS START","intro");
  },
  intro(){
    const [name,line,body]=intro[s.intro];heading("Prólogo · "+(s.intro+1)+"/4","Prueba de sonido",body);quote(name,line);
    choice(choices(),s.intro===3?"Abrir el expediente":"Continuar",()=>{if(s.intro<3){s.intro++;go("intro");}else{add("demo");go("meet");}});
  },
  meet(){
    heading("Convivencia","Antes de levantar el cartel","Quedan unos minutos antes del juicio. Desde el pasillo llega el ruido de una tijera. En la cabina, Juan vuelve a pasar el mismo trozo de cinta.");
    const box=choices();for(const [id,m] of Object.entries(meetings))choice(box,m[0],()=>{s.meeting=id;add(m[2]);go("talk");});
  },
  talk(){const m=meetings[s.meeting];heading("Convivencia",s.meeting==="Ro"?"Una página suelta":"Dos rayas de lápiz",m[1]);forward("Elegir dónde investigar","route");},
  route(){
    heading("Investigación","Escoge tu mesa","Alisson necesita saber qué copia salió por los altavoces. Después podrá consultar los documentos de la entrega.");
    const box=choices();for(const [key,r] of Object.entries(routes))choice(box,r.name+" · "+r.partner,()=>{s.route=key;go("locations");});
  },
  locations(){
    const r=routes[s.route], visits=[...r.visits,...sharedVisits];heading("Investigación · "+r.name,"Levantar el expediente","Elige a quién escuchar. Puedes volver a leer cada prueba en el expediente de abajo.");
    const box=choices();
    for(const [place,name,line,id] of visits){choice(box,(s.evidence.includes(id)?"✓ ":"")+place+" · "+name,()=>{s.visit=[place,name,line,id];add(id);go("visit");});}
    if(visits.every(v=>s.evidence.includes(v[3])))forward("Ir a la mesa de análisis","analyze");
  },
  visit(){
    const [place,name,line,id]=s.visit;heading("Inspección",place);quote(name,line);el(panel,"h2",clue(id)[0]);el(panel,"p",clue(id)[1]);forward("Volver a las mesas","locations");
  },
  analyze(){
    const r=routes[s.route];heading("Análisis · Cruce de pruebas","Dos piezas para una toma",r.prompt);
    const box=choices();
    for(const id of s.evidence){choice(box,clue(id)[0],()=>{
      if(s.pair.includes(id))s.pair=s.pair.filter(v=>v!==id);
      else if(s.pair.length<2)s.pair.push(id);else return info("Ya elegiste dos. Toca una de las marcadas para cambiarla.");
      draw();
    },s.pair.includes(id));}
    choice(box,"Contrastar las dos piezas",()=>{
      if(s.pair.length!==2)return info("Selecciona dos pruebas.");
      if(!r.pair.every(id=>s.pair.includes(id)))return info("Eso aún no distingue las dos tomas. Busca una referencia para compararlas y una huella de lo que se emitió.");
      add("finding");go("deduction");
    }).className="primary";
  },
  deduction(){const r=routes[s.route];heading("Deducción incorporada",r.deduction,r.response);forward("Abrir el juicio","trial");},
  trial(){
    const r=rounds[s.round];heading("Juicio · Debate "+(s.round+1)+"/3",r.title,"Señala la afirmación que puedes refutar. Después presenta la prueba.");
    const box=choices();r.lines.forEach(([who,line],idx)=>choice(box,who+" — «"+line+"»",()=>{s.statement=idx;go("present");}));
  },
  present(){
    const r=rounds[s.round];heading("Bala de verdad · Presentar evidencia",r.title);quote(...r.lines[s.statement]);
    const box=choices();for(const id of s.evidence)choice(box,clue(id)[0],()=>{
      if(s.statement!==r.answer)return info("Esa frase es compatible con las pruebas. Vuelve a las declaraciones y busca la inferencia que alguien dio por cierta.");
      if(id!==r.proof)return info(["Necesitas la deducción que distingue las tomas.","Busca el recuento exacto en el momento de la entrega.","Busca quién estaba autorizado para ordenar la retención."][s.round]);
      go("rebuttal");
    });forward("Volver a las declaraciones","trial");
  },
  rebuttal(){
    const r=rounds[s.round];heading("Objeción aceptada","Que conste en el acta",r.reply);
    choice(choices(),s.round===2?"Identificar la voz 09":"Siguiente testimonio",()=>{if(s.round<2){s.round++;go("trial");}else go("identify");});
  },
  identify(){
    heading("Juicio · Atribución","¿Quién pidió la pausa?","La orden identifica un turno. Señala a la persona y después demuestra cómo lo sabes.");
    const box=choices();for(const [name] of cast)choice(box,name,()=>{if(name!=="Kenya")return info("El comprobante dice «voz 09». Comprueba a quién asignó Ro esa intervención.");go("identifyProof");});
  },
  identifyProof(){
    heading("Juicio · Atribución","Sostén tu conclusión","¿Qué prueba vincula a Kenya con ese turno?");
    const box=choices();for(const id of s.evidence)choice(box,clue(id)[0],()=>{if(id!=="credits")return info("Necesitas un documento que vincule un nombre con un turno concreto.");go("rebuild");});
  },
  rebuild(){
    const events=["Grabar el ensayo","Grabar el estreno","Entregar la cinta completa","Retener la emisión","Emitir la copia de ensayo"];
    heading("Reconstrucción","La cinta, minuto a minuto","Elige los cinco sucesos en el orden en que ocurrieron.");
    if(s.order.length)el(panel,"p",s.order.map((i,n)=>(n+1)+". "+events[i]).join(" · "));
    const box=choices();for(const i of [3,1,4,0,2]){const b=choice(box,events[i],()=>{if(i!==s.order.length)return info(["Empieza con lo que grabaron a las 21:04.","Alisson golpea dos veces a las 21:06.","Mira la hora del recibo de José.","Hay una orden posterior a la entrega.","Por último se enciende la luz de emisión."][s.order.length]);s.order.push(i);if(s.order.length===5)go("truth");else draw();});b.disabled=s.order.includes(i);}
  },
  truth(){
    heading("Veredicto","Nueve voces en depósito","José entregó las nueve voces. Kenya pidió retener el estreno. La máquina puso el ensayo y luego imprimió sus ocho créditos. El original sigue entero.");
    quote("Kenya","Yo pedí la pausa. Al ensayo le faltaba mi frase, pero no sabía que iban a poner ese en su lugar. En la toma buena dejé nueve segundos para que contestara quien nos escucha. Asomé la cabeza y vi apagada la lucecita del otro lado. ¿A quién le estábamos haciendo una pregunta?");
    quote("Alisson","¿Y nos dejaste discutir todo este rato?");quote("Kenya","Volví y ya estaban leyendo el recibo de José como si fuera una sentencia. Me dio pena. José, perdón. Debí decirlo en cuanto entré.");
    forward("Decidir qué recibe la persona invitada","decide");
  },
  decide(){
    heading("Última decisión","Se enciende el retorno","Por primera vez se ilumina el piloto del otro lado del vidrio. Alguien está escuchando. Juan espera la seña de Alisson.");
    if(s.meeting==="Juan")quote("Juan","Tengo las dos marcas a la vista. Si abrimos en vivo, esta vez bajo la música a tiempo.");
    if(s.meeting==="Ro")quote("Ro","Creo que te guardaste algo entre las páginas.");
    const box=choices();const opts=[["archivo","Guardar el original y mandar la postal"],["vivo","Abrir los micrófonos para una función nueva"]];
    if(s.evidence.includes("note"))opts.push(["novena","Devolverle a Kenya su nota y preguntarle"]);
    for(const [id,label] of opts)choice(box,label,()=>{s.ending=id;go("end");});
  },
  end(){
    const [title,body]=endings[s.ending];heading("Fin de la emisión",title,body);
    if(s.ending==="vivo"&&s.meeting==="Juan")quote("Juan","¡Vi la seña! Bajé la música. Hasta se oyó cómo aguantaste la risa, Alisson.");
    const box=choices();choice(box,"Volver a la última decisión",()=>go("decide"));choice(box,"Rebobinar desde el principio",()=>{s=emptyState();go("cover");});
  }
};
draw();

return ()=>{clearInterval(debateTimer);root.replaceChildren();};
}