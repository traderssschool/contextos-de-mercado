const DAYS = [
  {
    iso:"2026-12-14", dow:"Lunes", short:"Lun", num:"14", mon:"dic",
    teaser:"Japón se anima y Oracle abre la semana", tags:["EE. UU.","JP","IA"], key:false,
    title:"Rebote con freno tras una semana dura",
    intro:"Los mercados intentan recuperarse de las ventas de la semana pasada, con el cierre del Gobierno de EE. UU. evitado y Japón dando señales de fuerza.",
    events:[
      {region:"EE. UU.", title:"De dónde venimos: la Fed sube y la bolsa cae", main:true,
       text:"La Fed subió los tipos un cuarto de punto, hasta el 4-4,25 %, por unanimidad (12 votos a 0). El IPC de noviembre salió en línea con lo esperado: 3,7 % anual y 2,9 % la subyacente. Aun así, el jueves fue la peor sesión desde principios de noviembre (S&P 500 −2,91 %) y el índice cerró la semana con una caída del 3,16 %, cerca de un 10 % por debajo de su récord de octubre.",
       why:"El petróleo WTI bajó un 7,78 % en la semana, hasta 77,41 dólares, y el bono a 10 años se relajó al 4,90 %. Broadcom fue la excepción: superó previsiones y elevó su estimación de ingresos por chips de IA para 2027 de 115.000 a 125.000 millones de dólares."},
      {region:"JP", title:"Tankan: el mejor ánimo de la industria japonesa desde 1991", main:true,
       text:"El índice de las grandes manufactureras subió a 27 puntos, su nivel más alto desde 1991. El Nikkei subió un 1,9 % y la encuesta refuerza las apuestas por una subida de tipos del Banco de Japón el viernes."},
      {region:"EE. UU.", title:"Evitado el cierre del Gobierno",
       text:"Washington llegó a un acuerdo de última hora que garantiza la financiación hasta marzo. Los datos oficiales de esta semana saldrán con normalidad."},
      {region:"IA", title:"Resultados de Oracle (tras el cierre)",
       text:"El mercado mirará el crecimiento de su negocio en la nube y cómo piensa financiar sus centros de datos, en plena discusión sobre la deuda ligada a la IA."}
    ]
  },
  {
    iso:"2026-12-15", dow:"Martes", short:"Mar", num:"15", mon:"dic",
    teaser:"Precios de producción en EE. UU. y datos de China", tags:["EE. UU.","CN"], key:false,
    title:"Inflación de las empresas y pulso de China",
    intro:"Día de datos antes del gran jueves de bancos centrales.",
    events:[
      {region:"EE. UU.", title:"IPC de productores de noviembre", main:true,
       text:"Mide los precios que pagan las empresas. Tras la subida de la Fed, sirve para comprobar si las presiones de costes se están moderando."},
      {region:"CN", title:"Actividad de China en noviembre", main:true,
       text:"Producción industrial, ventas minoristas e inversión: la foto mensual de una economía que sigue produciendo con fuerza pero consumiendo poco."}
    ]
  },
  {
    iso:"2026-12-16", dow:"Miércoles", short:"Mié", num:"16", mon:"dic",
    teaser:"Ventas minoristas, PMI y la inflación británica", tags:["EE. UU.","UK","UE"], key:false,
    title:"El consumo, a examen",
    intro:"Un día cargado de datos que llegan justo antes de las decisiones del BCE y el Banco de Inglaterra.",
    events:[
      {region:"EE. UU.", title:"Ventas minoristas de noviembre", main:true,
       text:"Se esperan planas, tras subir un 0,2 % en octubre, y con una ligera caída del 0,1 % sin contar coches. Noviembre incluye el Black Friday, cuando las ventas subieron un 5,8 % interanual según Mastercard.",
       scen:[["Si sorprenden al alza","Refuerza la idea de más subidas de la Fed en 2027."],["Si decepcionan","Se suma a las señales de enfriamiento del empleo."]]},
      {region:"UK", title:"Inflación de noviembre en Reino Unido",
       text:"Último dato antes de la decisión del Banco de Inglaterra del jueves."},
      {region:"UE", title:"PMI adelantados y Consejo Europeo",
       text:"Primera foto de la actividad de diciembre en Europa y EE. UU., y reunión de un día de los líderes europeos."}
    ]
  },
  {
    iso:"2026-12-17", dow:"Jueves", short:"Jue", num:"17", mon:"dic",
    teaser:"BCE y Banco de Inglaterra deciden; Micron y Nike", tags:["UE","UK","IA"], key:true,
    title:"Europa sigue a la Fed",
    intro:"El BCE y el Banco de Inglaterra cierran el año con su última decisión. Por la noche, Micron pone a prueba la demanda de memoria para IA.",
    events:[
      {region:"UE", title:"Decisión del BCE (14:15 h)", main:true,
       text:"Se espera que suba la facilidad de depósito un cuarto de punto, hasta el 2,75 %. Lo hace con la inflación de la eurozona ya bajando, al 3,7 % en noviembre, así que el mensaje de Lagarde sobre 2027 pesará tanto como la subida.",
       scen:[["Si deja la puerta abierta a más subidas","Suele apoyar al euro y a la banca."],["Si apunta a una pausa","Suele aliviar a los bonos europeos y al resto de la bolsa."]]},
      {region:"UK", title:"Decisión del Banco de Inglaterra (13:00 h)", main:true,
       text:"El mercado da alrededor de un 79 % de probabilidad a una subida hasta el 4,25 %, desde el 4 %. Es la decisión más ajustada de las tres: algunos analistas creen que esperará a enero."},
      {region:"IA", title:"Micron, Nike y Accenture (tras el cierre)",
       text:"Micron cierra la temporada de resultados con una actualización clave sobre la demanda de memoria de alto rendimiento para IA. El mercado mirará sus márgenes y sus pedidos pendientes."}
    ]
  },
  {
    iso:"2026-12-18", dow:"Viernes", short:"Vie", num:"18", mon:"dic",
    teaser:"El Banco de Japón cierra la ronda de subidas", tags:["JP","EE. UU."], key:true,
    title:"Japón pone el broche",
    intro:"El Banco de Japón decide en la madrugada del viernes y en EE. UU. vencen a la vez opciones y futuros.",
    events:[
      {region:"JP", title:"Decisión del Banco de Japón (madrugada del viernes)", main:true,
       text:"Se espera una subida de un cuarto de punto, apoyada por el fuerte Tankan del lunes. La duda es el ritmo de subidas a partir de ahora.",
       scen:[["Si anticipa más subidas","El yen suele fortalecerse, con riesgo de salida de capital de otros mercados financiados en yenes."],["Si se muestra prudente","El yen podría seguir débil."]]},
      {region:"EE. UU.", title:"Vencimiento trimestral de derivados",
       text:"Coinciden los vencimientos de opciones y futuros. Suele traer más volumen y movimientos bruscos en la sesión."}
    ]
  }
];
