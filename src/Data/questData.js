export const questData = {
  trial: [

    // =====================================================
    // CHAPTER 1 - Los inicios
    // =====================================================

    {
      id: 1,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "Eleccion de evidencia",
      title: "Inicio",
      question: "¿Cómo comenzó nuestra historia?",

      options: [
        {
          id: "a",
          text: "Una rank de identity",
          bond: 1,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Tal vez empezó como una casualidad, pero terminó significando mucho más.",
            title: "LA PRIMERA PISTA",
            description:
              "Todo tiene un inicio."
          }
        },

        {
          id: "b",
          text: "Algun evento de discord",
          bond: 2,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=vWWy7V9rCrA",
            title: "EL COMIENZO",
            description:
              "tiradas de persona 5 solo que no encontre el video ._. ."
          }
        },

        {
          id: "c",
          text: "No te acuerdas",
          bond: 1,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto01.jpg",
            title: "PRIMER RECUERDO",
            description:
              "Si no carga algo puede ser por alguna razon, no lo crees?."
          }
        },

        {
          id: "d",
          text: "Charla casual en discord",
          bond: 3,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Es posible que no lo previste pero eso marco un antes y un despues.",
            title: "EVIDENCIA OCULTA",
            description:
              "Una pequeña verdad que estaba escondida desde el principio."
          }
        }
      ]
    },

    {
      id: 2,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "NON-STOP DEBATE",
      title: "FIRST MEMORY",
      question: "¿En que nunca nos poniamos de acuerdo?",

      options: [
        {
          id: "a",
          text: "En que hacer los fines de semana",
          bond: 2,
          secret: false,
          evidence: {
            type: "message",
            source:
              "No siempre fue sencillo escogerlas pero llevarlas acabo resulto gratificante.",
            title: "Actividades de fin de semana",
            description:
              "Una memoria del principio."
          }
        },

        {
          id: "b",
          text: "La primera duda sobre los peruanos",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=qDXMcR9Ck0E&list=RDqDXMcR9Ck0E&start_radio=1",
            title: "RAAAAA",
            description:
              "Un video que representa a muchos pes pero no a ti."
          }
        },

        {
          id: "c",
          text: "Ver cosas preciosas",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto02.jpeg",
            title: "PEQUEÑO DETALLE",
            description:
              "Tener y apreciarlas dia a dia es algo inolvidable."
          }
        },

        {
          id: "d",
          text: "Delirar en el dia a dia",
          bond: 4,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Si solamente nosotros sabemos por qué esto es importante, entonces probablemente sea una buena evidencia.",
            title: "CÓDIGO PRIVADO",
            description:
              "Evidencia clasificada."
          }
        }
      ]
    },

    {
      id: 3,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "NON-STOP DEBATE",
      title: "THE FIRST CLUE",
      question: "¿Qué detalle recuerdas especialmente?",

      options: [
        {
          id: "a",
          text: "Una conversación",
          bond: 1,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Puede que haya sido una conversación cualquiera... pero para ti esa en especial significa algo.",
            title: "LA CONVERSACIÓN",
            description:
              "Una evidencia verbal."
          }
        },

        {
          id: "b",
          text: "Una cancion",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=pCPYb7KPoUc&list=RDpCPYb7KPoUc&start_radio=1",
            title: "THE LOOK",
            description:
              "Un pajarito recuerda lo mucho que te gusta."
          }
        },

        {
          id: "c",
          text: "Un lugar",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto03.jpg",
            title: "EL LUGAR",
            description:
              "Una fotografía relacionada con ese recuerdo."
          }
        },

        {
          id: "d",
          text: "una aplicacion",
          bond: 4,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Hay recuerdos que no tienen una explicación lógica. Simplemente permanecen queramoslo o no.",
            title: "EVIDENCIA INEXPLICABLE",
            description:
              "No toda evidencia necesita una explicación."
          }
        }
      ]
    },

    {
      id: 4,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "NON-STOP DEBATE",
      title: "THE MOMENT",
      question: "¿Qué momento del comienzo recuerdas más?",

      options: [
        {
          id: "a",
          text: "El primer mensaje",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto04.jpeg",
            title: "PRIMER MENSAJE",
            description:
              "¿Lo recuerdas tambien??."
          }
        },

        {
          id: "b",
          text: "esa llamada",
          bond: 2,
          secret: false,
          evidence: {
            type: "message",
            source:
              "A veces una llamada inesperada termina cambiando el rumbo de una historia.",
            title: "LLAMADA",
            description:
              "Una evidencia del comienzo."
          }
        },

        {
          id: "c",
          text: "farmeo",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=pCPYb7KPoUc&list=RDpCPYb7KPoUc&start_radio=1",
            title: "SOUNDTRACK",
            description:
              "Una canción que representa este recuerdo."
          }
        },

        {
          id: "d",
          text: "Todo lo anterior",
          bond: 4,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Tal vez no fue un solo momento. Tal vez fueron muchos pequeños momentos acumulándose.",
            title: "LA VERDADERA EVIDENCIA",
            description:
              "No siempre existe una sola respuesta."
          }
        }
      ]
    },

    {
      id: 5,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "NON-STOP DEBATE",
      title: "UNEXPECTED",
      question: "¿Qué fue lo que nunca esperaste?",

      options: [
        {
          id: "a",
          text: "Que te encariñaras conmigo tanto",
          bond: 2,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Hay personas con las que uno simplemente termina hablando mucho más de lo que esperaba.",
            title: "CONEXIÓN",
            description:
              "Una pista sobre cómo evolucionó todo."
          }
        },

        {
          id: "b",
          text: "la conexion que se formo",
          bond: 4,
          secret: true,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=b7QlX3yR2xs&list=RDb7QlX3yR2xs&start_radio=1",
            title: "IMPORTANT",
            description:
              "Una escena que representa lo inesperado."
          }
        },

        {
          id: "c",
          text: "Que hubiera tantos recuerdos",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto05.png",
            title: "LOS RECUERDOS",
            description:
              "Una pequeña muestra de algo importante que recuerdo."
          }
        },

        {
          id: "d",
          text: "Lo especial de todo esto",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Y probablemente esa sea una de las cosas menos esperadas.",
            title: "HASTA AQUÍ",
            description:
              "Una evidencia importante."
          }
        }
      ]
    },

    {
      id: 6,
      chapter: "LOS INICIOS",
      chapterNumber: 1,
      mode: "NON-STOP DEBATE",
      title: "IMPORTANT",
      question: "¿Cuándo comenzó a ser realmente importante?",

      options: [
        {
          id: "a",
          text: "Desde el principio",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Quizá la importancia de una persona no siempre se nota inmediatamente.",
            title: "DESDE EL PRINCIPIO",
            description:
              "Una reflexión sobre el comienzo."
          }
        },

        {
          id: "b",
          text: "No sabria decirlo pero lo siento",
          bond: 4,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.instagram.com/reel/DXKomuGREtB/?igsh=MW9nbXNlejQ2bXo1Mg==",
            title: "GETTING CLOSER",
            description:
              "Una escena relacionada con conocerse mejor."
          }
        },

        {
          id: "c",
          text: "Cada vez que hablabamos",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "La emoción, risas y demás momentos alegres se evocan cuando uno pasa tiempo con alguien que realmente le importa.",
            description:
              "Una fotografía de un momento compartido."
          }
        },

        {
          id: "d",
          text: "No sé exactamente cuándo",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Y quizá esa sea la respuesta más honesta. No siempre existe un momento exacto.",
            title: "SIN FECHA",
            description:
              "Algunas cosas simplemente ocurren."
          }
        }
      ]
    },


    // =====================================================
    // CHAPTER 2 - LOS RECUERDOS
    // =====================================================

    {
      id: 7,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "MEMORY FILES",
      question: "¿Cuál de nuestros recuerdos guardarías?",

      options: [
        {
          id: "a",
          text: "Uno que nos ilusiono pero decepciono",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=Q5b5unyP8BM&list=RDQ5b5unyP8BM&start_radio=1",
            title: "LA RISA",
            description:
              "Mendigo anime con intro buenisima pero resultado cagado."
          }
        },

        {
          id: "b",
          text: "Uno tranquilo",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto07.jpeg",
            title: "MOMENTO TRANQUILO",
            description:
              "Una fotografía de un recuerdo especial."
          }
        },

        {
          id: "c",
          text: "Uno completamente absurdo",
          bond: 4,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Probablemente este recuerdo no tenga sentido para nadie más. Y justamente por eso es especial.",
            title: "EVIDENCIA ABSURDA",
            description:
              "Archivo clasificado."
          }
        },

        {
          id: "d",
          text: "Todos",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "No creo que sea justo escoger solamente uno.",
            title: "TODOS LOS RECUERDOS",
            description:
              "Evidencia definitiva."
          }
        }
      ]
    },

    {
      id: 8,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "LAUGH",
      question: "¿Qué recuerdo te hace reír?",

      options: [
        {
          id: "a",
          text: "El momento en el que te pusiste el dalas",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "ya no hay escapatoria, toca aceptarlo",
            title: "NO COMMENT",
            description:
              "El expediente se niega a explicar este recuerdo."
          }
        },

        {
          id: "b",
          text: "molestarnos entre si",
          bond: 2,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://youtu.be/fvkkpwr-v5U?si=GB4UyyOEne_fujne",
            title: "COMEDY EVIDENCE",
            description:
              "Una escena que representa ese tipo de humor."
          }
        },

        {
          id: "c",
          text: "Una foto",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto08.jpg",
            title: "FOTOGRAFÍA SOSPECHOSA",
            description:
              "Una fotografía que habla por sí misma."
          }
        },

        {
          id: "d",
          text: "Pasar el rato con kenya",
          bond: 4,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Precisamente por eso probablemente sea uno de los mejores recuerdos.",
            title: "CULPABLE",
            description:
              "El tribunal declara culpable al acusado de reírse."
          }
        }
      ]
    },

    {
      id: 9,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "KEEP",
      question: "¿Qué momento conservarías?",

      options: [
        {
          id: "a",
          text: "nuestra partida de it takes two",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto09.jpg",
            title: "AQUELLA SALIDA",
            description:
              "Un recuerdo que muestra lo que hemos desarrollado en conjunto."
          }
        },

        {
          id: "b",
          text: "Una conversación",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Algunas conversaciones se quedan incluso después de que terminan.",
            title: "CONVERSACIÓN",
            description:
              "Evidencia de memoria."
          }
        },

        {
          id: "c",
          text: "mucho texto",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=UYGeMOvw_dM",
            title: "THE SOUNDTRACK",
            description:
              "Una canción asociada al recuerdo."
          }
        },

        {
          id: "d",
          text: "El momento más sencillo",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "A veces los mejores recuerdos son precisamente los que no parecían importantes en ese momento.",
            title: "THE SIMPLE MOMENT",
            description:
              "Una evidencia especial."
          }
        }
      ]
    },

    {
      id: 10,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "DETAIL",
      question: "¿Qué pequeño detalle nunca olvidarías?",

      options: [
        {
          id: "a",
          text: "Una frase",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Una frase puede parecer pequeña, pero algunas terminan quedándose.",
            title: "THE WORDS",
            description:
              "Una evidencia escrita."
          }
        },

        {
          id: "b",
          text: "Una foto",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto10.jpg",
            title: "THE PHOTO",
            description:
              "tu forma mas autentica"
          }
        },

        {
          id: "c",
          text: "algo que te gusta",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "THE SONG",
            description:
              "Una canción que funciona como evidencia."
          }
        },

        {
          id: "d",
          text: "Algo que solamente tú sabes",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Si llegaste hasta aquí, probablemente sabes exactamente qué detalle es.",
            title: "CLASSIFIED",
            description:
              "Evidencia secreta."
          }
        }
      ]
    },

    {
      id: 11,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "REPEAT",
      question: "¿Qué momento repetirías?",

      options: [
        {
          id: "a",
          text: "Una tarde cualquiera",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto11.jpg",
            title: "UNA TARDE",
            description:
              "Porque lo sencillo también puede ser especial."
          }
        },

        {
          id: "b",
          text: "Un día importante",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "ONE MORE TIME",
            description:
              "Una escena sobre repetir un momento."
          }
        },

        {
          id: "c",
          text: "Una conversación",
          bond: 2,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Quizá no cambiaría nada de aquella conversación.",
            title: "THE TALK",
            description:
              "Evidencia encontrada."
          }
        },

        {
          id: "d",
          text: "Todos los anteriores",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Si pudiera repetirlos, probablemente repetiría todos.",
            title: "REPLAY",
            description:
              "Veredicto provisional."
          }
        }
      ]
    },

    {
      id: 12,
      chapter: "LOS RECUERDOS",
      chapterNumber: 2,
      mode: "NON-STOP DEBATE",
      title: "PHOTO FILE",
      question: "¿Qué fotografía representa mejor nuestra historia?",

      options: [
        {
          id: "a",
          text: "Una foto divertida",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto12.jpg",
            title: "HAPPY FILE",
            description:
              "Una fotografía llena de recuerdos."
          }
        },

        {
          id: "b",
          text: "Una foto espontánea",
          bond: 4,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto12b.jpg",
            title: "SPONTANEOUS",
            description:
              "Una foto que no necesitaba preparación."
          }
        },

        {
          id: "c",
          text: "Una foto que nadie más entendería",
          bond: 5,
          secret: true,
          evidence: {
            type: "image",
            source:
              "/evidence/foto12c.jpg",
            title: "CLASSIFIED PHOTO",
            description:
              "El verdadero significado queda entre nosotros."
          }
        },

        {
          id: "d",
          text: "No existe una sola",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Una sola fotografía nunca podría representar todo lo que hemos vivido.",
            title: "NO SINGLE PHOTO",
            description:
              "Evidencia concluyente."
          }
        }
      ]
    },


    // =====================================================
    // CHAPTER 3 - LA EVIDENCIA
    // =====================================================

 /*   {
      id: 13,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "PROOF",
      question: "¿Qué demuestra que esta historia importa?",

      options: [
        {
          id: "a",
          text: "Los recuerdos",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto13.jpg",
            title: "MEMORY PROOF",
            description:
              "Los recuerdos son una evidencia difícil de ignorar."
          }
        },

        {
          id: "b",
          text: "El tiempo",
          bond: 4,
          secret: false,
          evidence: {
            type: "message",
            source:
              "El tiempo probablemente sea una de las mejores pruebas de que algo realmente importa.",
            title: "TIME",
            description:
              "Una evidencia relacionada con el tiempo."
          }
        },

        {
          id: "c",
          text: "Las conversaciones",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "THE CONVERSATION",
            description:
              "Un video relacionado con la respuesta."
          }
        },

        {
          id: "d",
          text: "El hecho de estar aquí",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Tal vez la evidencia más sencilla sea que esta historia llegó hasta aquí.",
            title: "CASE FILE",
            description:
              "Evidencia definitiva."
          }
        }
      ]
    },

    {
      id: 14,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "SMALL THINGS",
      question: "¿Qué pequeño detalle lo dice todo?",

      options: [
        {
          id: "a",
          text: "Un mensaje",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "A veces basta un mensaje para recordar que alguien piensa en ti.",
            title: "MESSAGE",
            description:
              "Una pequeña evidencia."
          }
        },

        {
          id: "b",
          text: "Una fotografía",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto14.jpg",
            title: "PHOTO",
            description:
              "Una imagen vale más que una explicación."
          }
        },

        {
          id: "c",
          text: "Una canción",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "MUSIC EVIDENCE",
            description:
              "Una canción que dice algo sin necesidad de palabras."
          }
        },

        {
          id: "d",
          text: "Un detalle que solo tú recuerdas",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Ese es probablemente el detalle que realmente importa.",
            title: "SECRET DETAIL",
            description:
              "Evidencia clasificada."
          }
        }
      ]
    },

    {
      id: 15,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "HARD TIMES",
      question: "¿Qué momento difícil también forma parte de la historia?",

      options: [
        {
          id: "a",
          text: "Un momento complicado",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "No todos los recuerdos tienen que ser perfectos para ser importantes.",
            title: "HARD MEMORY",
            description:
              "Una evidencia honesta."
          }
        },

        {
          id: "b",
          text: "Una discusión",
          bond: 2,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "CONFLICT",
            description:
              "Una escena que representa un momento difícil."
          }
        },

        {
          id: "c",
          text: "Una distancia",
          bond: 4,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto15.jpg",
            title: "DISTANCE",
            description:
              "Una fotografía relacionada con un momento complicado."
          }
        },

        {
          id: "d",
          text: "Algo que superamos",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Quizá lo importante no fue que existiera el problema, sino que la historia continuara después.",
            title: "WE MADE IT",
            description:
              "Evidencia especial."
          }
        }
      ]
    },

    {
      id: 16,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "LESSON",
      question: "¿Qué aprendimos?",

      options: [
        {
          id: "a",
          text: "A valorar los momentos",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Los momentos suelen parecer pequeños hasta que se convierten en recuerdos.",
            title: "LESSON ONE",
            description:
              "Una reflexión."
          }
        },

        {
          id: "b",
          text: "A conocernos mejor",
          bond: 4,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "KNOWING YOU",
            description:
              "Una escena sobre conocer realmente a alguien."
          }
        },

        {
          id: "c",
          text: "A disfrutar lo sencillo",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto16.jpg",
            title: "SIMPLE THINGS",
            description:
              "Un recuerdo sencillo."
          }
        },

        {
          id: "d",
          text: "Que algunas personas simplemente importan",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Y quizá esa sea la lección más importante de todas.",
            title: "FINAL LESSON",
            description:
              "Evidencia especial."
          }
        }
      ]
    },

    {
      id: 17,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "CHANGE",
      question: "¿Qué cambió con el tiempo?",

      options: [
        {
          id: "a",
          text: "La confianza",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Con el tiempo, algunas personas dejan de sentirse nuevas y empiezan a sentirse parte de tu vida.",
            title: "TRUST",
            description:
              "Una evidencia emocional."
          }
        },

        {
          id: "b",
          text: "La cantidad de recuerdos",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto17.jpg",
            title: "MORE MEMORIES",
            description:
              "Una fotografía que representa el paso del tiempo."
          }
        },

        {
          id: "c",
          text: "La forma de vernos",
          bond: 4,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "CHANGE",
            description:
              "Una escena sobre cómo cambian las relaciones."
          }
        },

        {
          id: "d",
          text: "Todo",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Las historias cambian. Lo importante es lo que permanece.",
            title: "EVERYTHING CHANGED",
            description:
              "Evidencia definitiva."
          }
        }
      ]
    },

    {
      id: 18,
      chapter: "LA EVIDENCIA",
      chapterNumber: 3,
      mode: "NON-STOP DEBATE",
      title: "UNFORGETTABLE",
      question: "¿Qué evidencia no puede ser ignorada?",

      options: [
        {
          id: "a",
          text: "Las fotos",
          bond: 2,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto18.jpg",
            title: "PHOTO ARCHIVE",
            description:
              "El archivo fotográfico habla por sí mismo."
          }
        },

        {
          id: "b",
          text: "Las conversaciones",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Hay conversaciones que no se olvidan.",
            title: "WORDS",
            description:
              "Evidencia escrita."
          }
        },

        {
          id: "c",
          text: "Los momentos",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "THE MOMENTS",
            description:
              "Una escena que representa los recuerdos."
          }
        },

        {
          id: "d",
          text: "La historia completa",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Ninguna evidencia aislada explica la historia completa.",
            title: "THE WHOLE STORY",
            description:
              "Evidencia final del capítulo."
          }
        }
      ]
    },


    // =====================================================
    // FINAL TRIAL - EL VEREDICTO
    // =====================================================

    {
      id: 19,
      chapter: "EL VEREDICTO",
      chapterNumber: 4,
      mode: "FINAL TRIAL",
      title: "WHAT YOU MEAN",
      question: "¿Qué significa esta persona para ti?",

      options: [
        {
          id: "a",
          text: "Una persona importante",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "A veces decir simplemente 'importante' no alcanza.",
            title: "IMPORTANT",
            description:
              "Primera evidencia del veredicto."
          }
        },

        {
          id: "b",
          text: "Alguien especial",
          bond: 4,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "SPECIAL",
            description:
              "Una escena que representa lo especial."
          }
        },

        {
          id: "c",
          text: "Una parte importante de mi historia",
          bond: 5,
          secret: true,
          evidence: {
            type: "image",
            source:
              "/evidence/foto19.jpg",
            title: "PART OF THE STORY",
            description:
              "Una fotografía para representar la historia."
          }
        },

        {
          id: "d",
          text: "Algo difícil de explicar",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Quizá algunas personas simplemente no caben en una definición.",
            title: "NO DEFINITION",
            description:
              "Evidencia secreta."
          }
        }
      ]
    },

    {
      id: 20,
      chapter: "EL VEREDICTO",
      chapterNumber: 4,
      mode: "FINAL TRIAL",
      title: "THANK YOU",
      question: "¿Qué agradecerías?",

      options: [
        {
          id: "a",
          text: "Los momentos",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto20.jpg",
            title: "THE MOMENTS",
            description:
              "Todos los pequeños momentos."
          }
        },

        {
          id: "b",
          text: "Las conversaciones",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Gracias por cada conversación que terminó convirtiéndose en recuerdo.",
            title: "THANK YOU",
            description:
              "Un mensaje de agradecimiento."
          }
        },

        {
          id: "c",
          text: "Por haber estado ahí",
          bond: 5,
          secret: true,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "BEING THERE",
            description:
              "Una escena que representa acompañar a alguien."
          }
        },

        {
          id: "d",
          text: "Por todo",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "No creo que exista una forma suficientemente grande de decir gracias por todo.",
            title: "FOR EVERYTHING",
            description:
              "Evidencia especial."
          }
        }
      ]
    },

    {
      id: 21,
      chapter: "EL VEREDICTO",
      chapterNumber: 4,
      mode: "FINAL TRIAL",
      title: "KEEP FOREVER",
      question: "¿Qué recuerdo conservarías?",

      options: [
        {
          id: "a",
          text: "El primero",
          bond: 3,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto21.jpg",
            title: "THE FIRST",
            description:
              "El comienzo de todo."
          }
        },

        {
          id: "b",
          text: "El más divertido",
          bond: 3,
          secret: false,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "THE FUNNIEST",
            description:
              "Una escena divertida."
          }
        },

        {
          id: "c",
          text: "El más sencillo",
          bond: 4,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Probablemente escogería el más sencillo. Esos suelen ser los que más permanecen.",
            title: "SIMPLE MEMORY",
            description:
              "Una evidencia personal."
          }
        },

        {
          id: "d",
          text: "Todos",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "No quiero escoger uno. Quiero conservar todos.",
            title: "ALL OF THEM",
            description:
              "Evidencia definitiva."
          }
        }
      ]
    },

    {
      id: 22,
      chapter: "EL VEREDICTO",
      chapterNumber: 4,
      mode: "FINAL TRIAL",
      title: "LAST WORDS",
      question: "¿Qué dirías si esta fuera la última pregunta?",

      options: [
        {
          id: "a",
          text: "Gracias",
          bond: 3,
          secret: false,
          evidence: {
            type: "message",
            source:
              "Gracias. Probablemente esa palabra diga más de lo que parece.",
            title: "THANK YOU",
            description:
              "Una última evidencia."
          }
        },

        {
          id: "b",
          text: "No olvides todo esto",
          bond: 4,
          secret: false,
          evidence: {
            type: "image",
            source:
              "/evidence/foto22.jpg",
            title: "REMEMBER",
            description:
              "Un recuerdo para conservar."
          }
        },

        {
          id: "c",
          text: "Me alegra que estés en mi vida",
          bond: 5,
          secret: true,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "GLAD YOU'RE HERE",
            description:
              "Una escena que representa este mensaje."
          }
        },

        {
          id: "d",
          text: "Todavía no quiero terminar",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Por suerte, todavía queda una pregunta.",
            title: "NOT YET",
            description:
              "El juicio todavía no ha terminado."
          }
        }
      ]
    },

    {
      id: 23,
      chapter: "EL VEREDICTO",
      chapterNumber: 4,
      mode: "FINAL TRIAL",
      title: "THE VERDICT",
      question: "Después de todas las evidencias... ¿cuál es el veredicto?",

      options: [
        {
          id: "a",
          text: "CULPABLE DE SER IMPORTANTE",
          bond: 5,
          secret: true,
          evidence: {
            type: "youtube",
            source:
              "https://www.youtube.com/watch?v=XXXXXXXXXXX",
            title: "FINAL EVIDENCE",
            description:
              "La evidencia final ha sido presentada."
          }
        },

        {
          id: "b",
          text: "CULPABLE DE CREAR RECUERDOS",
          bond: 5,
          secret: true,
          evidence: {
            type: "message",
            source:
              "Después de revisar todo el expediente, el tribunal encuentra suficientes pruebas.",
            title: "VERDICT",
            description:
              "La sentencia está a punto de ser revelada."
          }
        },

        {
          id: "c",
          text: "CULPABLE DE SER UNA PERSONA ESPECIAL",
          bond: 5,
          secret: true,
          evidence: {
            type: "image",
            source:
              "/evidence/foto24.jpg",
            title: "FINAL MEMORY",
            description:
              "Una última fotografía antes del veredicto."
          }
        },

        {
          id: "d",
          text: "CULPABLE DE TODO LO ANTERIOR",
          bond: 10,
          secret: true,
          evidence: {
            type: "message",
            source:
              "VEREDICTO: CULPABLE. La evidencia es abrumadora.",
            title: "TRUE VERDICT",
            description:
              "No hay más argumentos que presentar."
          }
        }
      ]
    }/*/
  ],


  finalMessage: {
    title: "VEREDICTO FINAL",

    text:
      "Después de revisar todas las evidencias, el tribunal ha llegado a una conclusión.",

    video:
      "https://www.youtube.com/watch?v=XXXXXXXXXXX"
  }
};