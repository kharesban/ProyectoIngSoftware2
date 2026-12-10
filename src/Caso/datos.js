const cast = [
  ["Alisson", "Foley definitiva", "Le toca inventar los ruidos de la película. Puede hacer que dos cucharitas suenen como un tren. Esta noche también lleva el juicio."],
  ["Ro", "Encuadernadora definitiva", "Arma un librito con los créditos. Deja el lomo flojo por si alguien quiere agregar una página."],
  ["Kim", "Tasadora de vinilos definitiva", "Compró el disco de la sintonía por la portada. Reconocería esa edición por el salto de la aguja, aunque le taparan la etiqueta."],
  ["Nicole", "Cartógrafa definitiva", "Empezó dibujando el camino al baño. Ya tiene un plano del estudio con cada mesa y cada ventanilla."],
  ["José", "Campeón definitivo de rompecabezas", "Entregó las cintas en la cabina. Quiere que alguien le explique por qué un recibo de entrega lo convierte en editor."],
  ["Hanako", "Diseñador definitivo de vestuario", "Le puso hombreras hasta al maniquí de la radio. Las cuentas de su chaqueta hacen ruido cada vez que levanta los brazos."],
  ["Kenya", "Subtituladora definitiva", "Decide cómo se escribe una carcajada. Hoy quiere que se escuche también lo que dijo cuando dejó de reír."],
  ["Alexis", "Rotulista definitivo", "Pinta las letras de las cajas. Dice que si vuelven a pedirle una etiqueta que diga «final FINAL», cobra doble."],
  ["Juan", "Proyeccionista definitivo", "Se ofreció a pasar la película. Ensayó hasta el apagado de las luces y se olvidó de mirar qué rollo entraba en el proyector."]
];

const clues = {
  demo: ["Tarjeta de emisión", "Juan lee el reverso en voz alta. «Si se retiene el estreno, el aparato reproduce el ensayo. Al terminar imprime los créditos de la copia emitida». El ensayo se grabó a las 21:04."],
  cue: ["Hoja de Alisson", "Ensayo de las 21:04: un timbre. Estreno grabado a las 21:06: dos timbres. Alisson hizo los dos con su propia cuchara."],
  air: ["Escucha del estreno", "Kim tararea lo que se oyó a las 21:09. Un timbre, tres cuentas contra el micrófono y la risa de Kenya. Hanako recuerda las cuentas de su chaqueta durante el ensayo. Se la quitó antes de la toma definitiva."],
  paper: ["Borde del ensayo", "Alexis marcó la funda del ensayo con una media luna. Cada hoja de créditos hereda la marca de la funda que entró en emisión. La funda del estreno lleva un sol."],
  slip: ["Créditos de las 21:09", "Nicole calca el borde del papel que cayó del proyector. Media luna, ocho nombres. Entre ellos falta Kenya. La tinta todavía le mancha el pulgar."],
  parcel: ["Resguardo de José", "Entrega del estreno a las 21:07. El contador de la cabina verificó nueve intervenciones habladas. La firma de José aparece bajo «transportó»."],
  stop: ["Orden de retención", "A las 21:08 la persona titular de la voz 09 pidió retener el estreno. La cabina reconoció su voz y emitió este comprobante. La cinta queda entera en depósito. En el margen figura «Retorno del oyente: apagado». El campo «motivo» está en blanco."],
  credits: ["Créditos manuscritos", "En el librito de Ro se lee «09 · Kenya · cierre hablado». En el ensayo su risa se cuela por el micrófono de Alisson, pero Kenya aún no había grabado su intervención."],
  note: ["Permiso de Kenya", "«Si llegamos hasta el final y todavía queda un sitio, me preguntas en persona. Esta tarjetica es para que te acuerdes». Alisson guarda la nota doblada."],
  pace: ["Marca de entrada", "Juan deja dos rayitas en el margen del libreto. «La segunda es donde bajo la música. Siempre le tapaba la primera palabra». En el estreno se puede respetar esa entrada."]
};

const intro = [
  ["Alisson", "¿Esto cuenta como instrumento musical?", "Una cucharita suspendida de un hilo. Alisson la golpea dos veces. Juan levanta el pulgar desde la pecera. Son las 21:06. La toma del estreno queda grabada."],
  ["Kenya", "Como me pongan «[se ríe]» en los créditos, les cobro por cada ja.", "En el estudio Nido, nueve amigos han grabado un programa para una sola persona. Cada voz tiene turno. La primera página del libreto lleva el nombre REWIND OF US y una dedicatoria sin firmar."],
  ["Alisson", "Un momento. ¿Y el segundo timbre?", "A las 21:09 suena uno. Después se oye la risa de Kenya. Su frase de cierre jamás llega. De la máquina cae una tira con ocho nombres. La silla de Kenya está vacía."],
  ["José", "Sí, yo llevé la cinta. También traje nueve vasos. Si falta un jugo, ¿voy a juicio dos veces?", "El panel propone una conclusión: «Voz 09 ausente. Última entrega: José». Alisson voltea el cartel de AL AIRE. En el estudio se hace el primer silencio de la noche."]
];

const meetings = {
  Ro: ["Sentarte con Ro y Kenya", "Ro está cosiendo el lomo del libreto en el pasillo. Kenya sostiene el hilo con los dientes. «Me vine porque desde acá por lo menos me oigo pensar», dice. Cuando Ro corta el hilo, Kenya te pasa una nota y vuelve a la sala contigo.", "note"],
  Juan: ["Rebobinar con Juan", "Juan pasa el dedo por dos rayas en el libreto. «En el ensayo le pisé la entrada. ¿Tú me avisas si vuelvo a hacerlo?». Alisson prueba una seña tan exagerada que él se ríe detrás del vidrio. Kenya regresa del pasillo con Ro.", "pace"]
};

const routes = {
  sonido: {
    name: "Cabina de sonido", partner: "Kim y Hanako", prompt: "¿Qué versión escuchó el grupo a las 21:09? Cruza la marca prevista de cada toma con el sonido que realmente salió al aire.",
    visits: [
      ["Mesa de efectos", "Alisson", "La primera vez le pegué una sola vez para probar. En la buena hice «tin, tin». Mira, hasta dibujé las dos cucharitas.", "cue"],
      ["Pecera de sonido", "Hanako", "Esas tres piedritas son mi chaqueta. Kim me la hizo quitar porque sonaba como un aguacero carísimo. A ver, Kim, cántale todo, hasta mi parte de aguacero.", "air"]
    ], pair: ["air","cue"], deduction: "Salió el ensayo. Lo delata el timbre único.",
    response: "Kim golpea la mesa una vez. Hanako levanta las mangas ya sin cuentas. Alisson puede distinguir las tomas con los ojos cerrados."
  },
  papel: {
    name: "Taller de papel", partner: "Nicole y Alexis", prompt: "¿Qué funda entró en emisión a las 21:09? Cruza el código del taller con la marca que dejó la máquina.",
    visits: [
      ["Mesa de rotulación", "Alexis", "La luna es la del ensayo. El sol es la buena. Hasta una tostadora entendería mis dibujos y resulta que me tocó explicárselos a un tribunal.", "paper"],
      ["Ranura de créditos", "Nicole", "¿Ves esta curvita? No es una mancha. Encaja con la marca de una funda. Casi me llevo el proyector entero para dibujarlo, pero Ro me prestó papel de calcar.", "slip"]
    ], pair: ["paper","slip"], deduction: "Salió el ensayo. Lo delata la media luna.",
    response: "Nicole superpone el calco. Las dos curvas se cierran en una luna exacta. Alexis ya tenía preparado un discurso de diez minutos en defensa de su letra."
  }
};

const sharedVisits = [
  ["Mostrador de entregas", "José", "No te pido que me creas porque sí. Lee qué contaron cuando entregué el estreno. Y léeme el título de la columna en que firmé.", "parcel"],
  ["Bandeja de incidencias", "Juan", "Guardé el comprobante que salió un minuto después de la entrega. Me dio pena decir que no lo había leído. Estaba pendiente de la luz roja.", "stop"],
  ["Mesa de créditos", "Ro", "Hice una página para cada intervención. Falta la última en el papel impreso, pero en el que cosí está. Pasa el dedo por el nueve.", "credits"]
];

const rounds = [
  {title:"¿Qué salió al aire?", lines:[["Juan","Yo encendí la luz a las 21:09."],["Alexis","Si la luz decía ESTRENO, oímos el estreno."],["Ro","Lo que se imprimió tenía ocho nombres."]], answer:1, proof:"finding", reply:"Juan apaga y enciende la luz. El rollo sigue quieto. «Claro. El cartel lo manejo yo. La cinta la elige la máquina»."},
  {title:"La firma en el recibo", lines:[["Nicole","Hay un minuto entre la entrega y la retención."],["José","La firma de transporte es mía."],["Juan","Entonces a la cinta que entregó José ya le faltaba una voz."]], answer:2, proof:"parcel", reply:"José dobla el recibo por la línea del contador. Quedan a la vista las nueve intervenciones. Alisson borra su nombre del renglón de sospechosos."},
  {title:"La novena silla", lines:[["Alexis","Cualquiera pudo pedir que retuvieran el estreno."],["Ro","El turno nueve figura en mi libreto."],["Kenya","Ya volví. También tengo derecho a escuchar cómo termina esto."]], answer:0, proof:"stop", reply:"El comprobante certifica que la persona titular pidió la pausa con su propia voz. Para identificarla aún hace falta saber de quién era ese turno."}
];

const endings = {
  archivo:["Copia de resguardo","Alisson decide cerrar el expediente y guardar el estreno en su caja. José pega en la tapa su recibo de nueve voces. Esta vez todos leen primero la columna correcta. Kenya se lleva el libreto para pensar cómo quiere terminarlo. La persona destinataria recibe una postal con nueve firmas y una fecha de segunda función en blanco."],
  vivo:["Fuera de libreto","Alisson da vuelta al cartel y abre los micrófonos del estudio. José hace de locutor, se equivoca con su propio nombre y esta vez se ríe primero. Kenya acerca su silla. «Tengo una mejor idea para la última frase». Ro cose al librito una hoja de esa noche. La persona que escucha recibe una función en vivo, con el ruido de las nueve sillas al levantarse."],
  novena:["La novena voz","Alisson saca la tarjetica. «Todavía queda un sitio. ¿Quieres decirlo tú?». Kenya pide que pongan la toma entera y se sienta junto a ella. Suena el segundo timbre. En la grabación, Kenya se ríe, recupera el aire y termina: «Dejamos estos segundos por si tú también querías decir algo». Alisson aparta la mano del botón. Nueve segundos después llega un sonido desde el otro lado: dos golpecitos de cuchara."]
};

export {cast,clues,intro,meetings,routes,sharedVisits,rounds,endings};
