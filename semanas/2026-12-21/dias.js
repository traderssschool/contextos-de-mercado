const DAYS = [
  {
    iso:"2026-12-21", dow:"Lunes", short:"Lun", num:"21", mon:"dic",
    teaser:"Repaso de la semana y cambios en el Nasdaq-100", tags:["EE. UU.","UE","JP","IA"], key:false,
    title:"Arrancamos la semana corta de Navidad",
    intro:"Venimos de una semana en la que la bolsa estadounidense tocó la corrección y se recuperó en tres sesiones. Hoy entran en vigor los cambios del Nasdaq-100 y la subida del Banco de Japón.",
    events:[
      {region:"EE. UU.", title:"De dónde venimos: de la corrección al rebote", main:true,
       text:"El martes, un IPC de productores más caliente de lo esperado (la subyacente subió un 0,4 % mensual y un 4,9 % anual) llevó al S&P 500 a 6.893 puntos, un 11,84 % por debajo de su récord de octubre. Después llegaron tres sesiones seguidas al alza, las mejores desde abril de 2025. El índice cerró la semana con una subida del 3,3 %, en 7.301 puntos, y el Nasdaq ganó un 5,5 %.",
       why:"Las ventas minoristas de noviembre salieron planas, pero el grupo de control, el que usa el PIB, subió un 0,7 % frente al 0,4 % esperado. El VIX bajó a 17,39 y el bono a 10 años sigue cerca del 5 %."},
      {region:"GLOBAL", title:"Bancos centrales: dos subidas y una sorpresa", main:true,
       text:"El BCE subió los tipos un cuarto de punto y la facilidad de depósito queda en el 2,75 % desde el 23 de diciembre. El Banco de Japón subió hasta el 1,5 %, su nivel más alto en 31 años, por 7 votos a 2. La sorpresa fue el Banco de Inglaterra: el mercado esperaba una subida, pero mantuvo los tipos en el 4 % por 5 votos a 4."},
      {region:"IA", title:"Resultados de la semana pasada",
       text:"Oracle subió casi un 10 % el lunes tras anunciar nuevos contratos por 42.000 millones de dólares con Alphabet y Meta. Micron cayó un 6,22 % pese a sus resultados récord, porque su previsión de ingresos, de unos 68.000 millones, quedó por debajo de los más de 70.000 que esperaba el mercado. Nike cayó tras no alcanzar las previsiones, con China como punto débil."},
      {region:"EE. UU.", title:"Cambios en el Nasdaq-100 (antes de la apertura)",
       text:"Entran Anthropic, General Motors, Hilton, Kimberly-Clark y Medline, y salen CoreWeave, Alnylam, DexCom, Microchip y Old Dominion. Los fondos que replican el índice tienen que ajustar sus carteras, así que suele haber más volumen en estos valores."},
      {region:"PETRÓLEO", title:"Petróleo y dólar al alza",
       text:"El Brent subió más del 6 % la semana pasada, su mayor subida semanal en casi dos meses, por los ataques de los hutíes a infraestructuras energéticas saudíes. El dólar está cerca de máximos de 21 meses, tras ocho semanas seguidas de ganancias, y el oro cerró el viernes en 3.668 dólares, con una caída del 1,78 %.",
       why:"Un petróleo más caro suele alimentar la inflación y complica que los bancos centrales dejen de subir tipos."},
      {region:"CN", title:"Tipos de referencia de China (02:00 h)",
       text:"El banco central chino fija sus tipos de préstamo, que han estado en el 3 % a un año y el 3,5 % a cinco años durante casi todo 2026."}
    ]
  },
  {
    iso:"2026-12-22", dow:"Martes", short:"Mar", num:"22", mon:"dic",
    teaser:"Confianza del consumidor y PIB británico", tags:["EE. UU.","UK"], key:false,
    title:"Cómo llega el consumidor a Navidad",
    intro:"Un día tranquilo de datos, con la confianza del consumidor estadounidense como referencia principal.",
    events:[
      {region:"EE. UU.", title:"Confianza del consumidor de The Conference Board (16:00 h)", main:true,
       text:"Se espera que baje a 101,6 puntos, desde 103,3. Mide cómo ven los hogares su situación y la economía en los próximos meses.",
       scen:[["Si sale por encima","Suele apoyar a los valores de consumo y la idea de que la economía aguanta los tipos altos."],["Si cae más de lo esperado","Suele pesar sobre el consumo discrecional y reducir las apuestas por más subidas de la Fed."]]},
      {region:"UK", title:"PIB del tercer trimestre, dato final (08:00 h)",
       text:"Llega junto a las cuentas públicas británicas, justo después de que el Banco de Inglaterra decidiera no subir tipos por un solo voto."},
      {region:"EE. UU.", title:"Resultados de Paychex y KB Home",
       text:"Paychex presenta antes de la apertura y KB Home tras el cierre. Para KB Home se espera un beneficio por acción de 1,21 dólares, frente a 1,55 hace un año, en plena prueba para la vivienda con tipos altos."}
    ]
  },
  {
    iso:"2026-12-23", dow:"Miércoles", short:"Mié", num:"23", mon:"dic",
    teaser:"PCE, PIB y pedidos de bienes duraderos", tags:["EE. UU.","CA"], key:true,
    title:"El día que decide la semana",
    intro:"En una semana corta, casi todos los datos importantes llegan a la vez, a las 14:30 h. Es la última gran cita macro del año.",
    events:[
      {region:"EE. UU.", title:"Inflación PCE de noviembre (14:30 h)", main:true,
       text:"Es la medida de inflación que más mira la Fed. Se espera que el índice general quede sin cambios en el mes (0,0 %), sobre todo por la bajada de la energía, y que la subyacente suba un 0,2 %, frente al 0,3 % de octubre. En tasa anual, la subyacente rondaría el 3,2 %. Salen a la vez la renta y el gasto personal, con una subida esperada del 0,3 % en ambos.",
       scen:[["Si la subyacente sale por encima del 0,2 %","Suele reforzar las apuestas por otra subida de la Fed en enero, subir la rentabilidad de los bonos y apoyar al dólar."],["Si sale en el 0,2 % o por debajo","Suele dar aire a la bolsa, sobre todo a la tecnología, y bajar la rentabilidad de los bonos."]],
       watch:"Tras el IPC de productores caliente de la semana pasada, el mercado mirará si esas presiones de costes ya se notan en los precios al consumo."},
      {region:"EE. UU.", title:"PIB del tercer trimestre, dato final (14:30 h)", main:true,
       text:"Se espera que confirme un crecimiento anualizado del 4,3 %, muy por encima del 2,2 % del segundo trimestre.",
       scen:[["Si se revisa al alza","Suele confirmar que la economía aguanta y apoya la idea de tipos altos durante más tiempo."],["Si se revisa a la baja","Suele alimentar las dudas sobre el impacto de las subidas de tipos."]]},
      {region:"EE. UU.", title:"Bienes duraderos, peticiones de desempleo y venta de viviendas",
       text:"Se espera que los pedidos de bienes duraderos caigan un 0,5 %, tras subir un 0,2 % en octubre. Las peticiones semanales de desempleo se adelantan un día por la Navidad. A las 16:00 h llegan las ventas de viviendas nuevas, con una caída esperada de casi el 6 % tras el salto del 14,2 % de octubre."},
      {region:"CA", title:"PIB mensual de Canadá (14:30 h)",
       text:"Se espera una subida del 0,2 %, tras caer un 0,3 % el mes anterior."},
      {region:"UE", title:"Entra en vigor la subida del BCE",
       text:"Desde hoy, la facilidad de depósito pasa al 2,75 %. Afecta a lo que cobran los bancos por su dinero en el BCE y, poco a poco, al Euríbor."}
    ]
  },
  {
    iso:"2026-12-24", dow:"Jueves", short:"Jue", num:"24", mon:"dic",
    teaser:"Nochebuena: media sesión en las bolsas", tags:["ES","EE. UU.","JP"], key:false,
    title:"Nochebuena con poco volumen",
    intro:"Las bolsas que abren lo hacen con horario reducido. Con menos operadores, los movimientos pueden ser más bruscos de lo normal.",
    events:[
      {region:"ES", title:"La bolsa española cierra a las 14:00 h", main:true,
       text:"BME abre media sesión en Nochebuena. Alemania no cotiza: es festivo bancario."},
      {region:"EE. UU.", title:"Wall Street cierra a las 19:00 h",
       text:"La bolsa estadounidense cierra antes, a las 13:00 h de Nueva York. Con poca liquidez, los diferenciales entre compra y venta suelen ampliarse y un movimiento pequeño puede parecer más grande."},
      {region:"JP", title:"Habla Ueda, gobernador del Banco de Japón (02:05 h)",
       text:"Es su primera intervención tras subir los tipos al 1,5 %. El viernes ya dijo que los movimientos de la divisa pueden afectar a la inflación subyacente.",
       scen:[["Si apunta a más subidas en 2027","Suele fortalecer al yen y presionar a la bolsa japonesa."],["Si pide calma","Suele debilitar al yen y apoyar a los exportadores japoneses."]]}
    ]
  },
  {
    iso:"2026-12-25", dow:"Viernes", short:"Vie", num:"25", mon:"dic",
    teaser:"Navidad: mercados cerrados", tags:["JP"], key:false,
    title:"Navidad: cierra casi todo",
    intro:"No cotizan Wall Street, la bolsa española ni las principales bolsas europeas. La próxima sesión completa será el lunes 28.",
    events:[
      {region:"GLOBAL", title:"Festivo en EE. UU., España y casi toda Europa", main:true,
       text:"Sin datos macro relevantes en Occidente. Japón sí cotiza, así que el único movimiento del día llegará de Asia."},
      {region:"JP", title:"IPC de Tokio de diciembre (00:30 h)", main:true,
       text:"Se espera que la inflación subyacente de Tokio suba al 3,2 %, desde el 2,9 %. Se publica antes que el dato nacional, así que se usa para anticipar cómo va la inflación en todo Japón.",
       scen:[["Si sale por encima","Suele reforzar las apuestas por otra subida del Banco de Japón y apoyar al yen."],["Si sale por debajo","Suele reducir esas apuestas y debilitar al yen."]]}
    ]
  }
];
