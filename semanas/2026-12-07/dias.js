const DAYS = [
  {
    iso:"2026-12-07", dow:"Lunes", short:"Lun", num:"7", mon:"dic",
    teaser:"Nvidia y Tesla arrastran a la tecnología", tags:["EE. UU.","IA","ES"], key:false,
    title:"La tecnología vuelve a temblar",
    intro:"La semana arranca con nuevas ventas en las grandes tecnológicas, después de un viernes muy duro para la IA y un dato de empleo inesperadamente negativo.",
    events:[
      {region:"EE. UU.", title:"De dónde venimos: el empleo cae y la IA se tambalea", main:true,
       text:"El empleo de noviembre cayó en 6.000 puestos, cuando se esperaba una subida de unos 90.000, aunque el paro bajó al 4,0 %. El viernes, Broadcom cayó un 7,82 % tras una información de que los ingresos de OpenAI van por debajo de su propio objetivo, y Nvidia un 7,81 %. El S&P 500 terminó la semana plano.",
       why:"Tras el cierre del viernes, Nvidia pidió más tiempo para presentar su informe trimestral y reconoció debilidades en sus controles internos, aunque asegura que no han provocado errores en sus cuentas."},
      {region:"IA", title:"Jensen Huang, ante el Congreso", main:true,
       text:"En el Senado admitió que se están introduciendo de contrabando ordenadores con chips de Nvidia, después de haberlo negado. Además, según los legisladores, el jefe jurídico de la compañía, Tim Teter, le contradijo en puntos centrales de la investigación sobre la llegada de chips avanzados a China."},
      {region:"EE. UU.", title:"Lunes de caídas en Wall Street",
       text:"El Nasdaq bajó un 1,49 % y el S&P 500 un 1,02 %. Nvidia cayó un 5,7 % y Tesla en torno a un 10 %, tras conocerse el fin de las negociaciones de fusión con SpaceX."},
      {region:"ES", title:"El Ibex resiste",
       text:"El Ibex 35 subió un 0,16 % el lunes, ajeno a las caídas de las tecnológicas estadounidenses."}
    ]
  },
  {
    iso:"2026-12-08", dow:"Martes", short:"Mar", num:"8", mon:"dic",
    teaser:"Rebote en Wall Street a la espera de la Fed", tags:["EE. UU."], key:false,
    title:"Respiro antes de la Fed",
    intro:"La Reserva Federal empieza su última reunión del año y Wall Street recupera parte de lo perdido.",
    events:[
      {region:"EE. UU.", title:"Wall Street rebota", main:true,
       text:"El Dow Jones subió un 0,63 %, hasta 50.738 puntos; el Nasdaq un 0,84 % y el S&P 500 un 0,48 %, hasta 7.257. Nvidia, en cambio, volvió a bajar un 0,77 %, todavía presionada por la polémica en torno a su consejero delegado."},
      {region:"EE. UU.", title:"Empieza la reunión de la Fed",
       text:"Dos días de reunión que terminan el miércoles con la decisión de tipos y las nuevas previsiones."},
      {region:"EE. UU.", title:"Bonos y petróleo",
       text:"El bono estadounidense a 10 años cerró la semana pasada en torno al 5,01 %, y el Brent, en 91,63 dólares."}
    ]
  },
  {
    iso:"2026-12-09", dow:"Miércoles", short:"Mié", num:"9", mon:"dic",
    teaser:"La Fed decide y Broadcom presenta resultados", tags:["EE. UU.","CA","IA"], key:true,
    title:"La última decisión de la Fed del año",
    intro:"El gran día de la semana: decisión de la Fed por la tarde y resultados de Broadcom por la noche.",
    events:[
      {region:"EE. UU.", title:"Decisión de la Fed (20:00 h) y rueda de prensa de Kevin Warsh (20:30 h)", main:true,
       text:"El mercado da por hecha una subida de un cuarto de punto, hasta el 4-4,25 %. La Fed publicará además sus nuevas previsiones económicas y el gráfico de puntos, que muestra dónde ven los tipos sus miembros en 2027.",
       why:"El dilema: la inflación sigue alta, pero el último dato de empleo fue negativo. Por eso importará más lo que diga Warsh sobre 2027 que la propia subida.",
       scen:[["Si anticipa más subidas en 2027","Suele presionar a bonos y tecnológicas y apoyar al dólar."],["Si apunta a una pausa","Puede dar aire a la bolsa, sobre todo tras las caídas de la IA."]]},
      {region:"IA", title:"Resultados de Broadcom (tras el cierre)", main:true,
       text:"Prevé ingresos de unos 34.800 millones de dólares, 21.700 millones de ellos por chips de IA. Tras la caída del viernes, sus cifras y previsiones serán la prueba más clara de si el gasto en IA se está frenando. También presenta Adobe.",
       scen:[["Si confirma la demanda de IA","Puede calmar las dudas tras la noticia sobre OpenAI."],["Si rebaja expectativas","Las dudas sobre la inversión en IA se extenderían al sector."]]},
      {region:"CA", title:"Banco de Canadá (15:45 h)",
       text:"Se espera otra subida de un cuarto de punto."},
      {region:"IA", title:"Nvidia, fecha límite para su informe trimestral",
       text:"Hoy vence el plazo extra que pidió para presentar sus cuentas."}
    ]
  },
  {
    iso:"2026-12-10", dow:"Jueves", short:"Jue", num:"10", mon:"dic",
    teaser:"IPC de noviembre, justo después de la Fed", tags:["EE. UU."], key:true,
    title:"La inflación que la Fed no pudo ver",
    intro:"El IPC de noviembre llega la mañana siguiente a la decisión de la Fed, así que puede confirmar o poner en duda lo que haya hecho.",
    events:[
      {region:"EE. UU.", title:"IPC de noviembre (14:30 h)", main:true,
       text:"Se espera que la inflación general se mantenga en el 3,7 % anual, con precios planos en el mes gracias a la bajada de la gasolina. La subyacente, sin alimentos ni energía, subiría al 2,9 % desde el 2,6 %.",
       scen:[["Subyacente en el 3 % o más","Daría la razón a la Fed y alimentaría nuevas subidas. Suele presionar a bonos y bolsa."],["En línea o por debajo","Refuerza la idea de que la inflación de fondo está controlada."]]},
      {region:"EE. UU.", title:"Resultados de Costco (tras el cierre)",
       text:"Termómetro del consumo estadounidense en plena campaña navideña."}
    ]
  },
  {
    iso:"2026-12-11", dow:"Viernes", short:"Vie", num:"11", mon:"dic",
    teaser:"Riesgo de cierre del Gobierno de EE. UU.", tags:["EE. UU.","UK","UE"], key:false,
    title:"Fecha límite en Washington",
    intro:"La semana termina con la amenaza de un cierre del Gobierno estadounidense y la vista puesta en el BCE.",
    events:[
      {region:"EE. UU.", title:"Vence la financiación del Gobierno", main:true,
       text:"Si el Congreso no aprueba una ley antes del final del día, podría haber un cierre parcial del Gobierno. Eso retrasaría datos como el IPC de productores, previsto para el 15 de diciembre, y dejaría el IPC del jueves como la última lectura fiable de inflación del año."},
      {region:"UK", title:"PIB de octubre en Reino Unido (8:00 h)",
       text:"Cómo creció la economía británica en octubre."},
      {region:"UE", title:"Lo que viene: el BCE",
       text:"El mercado da por hecha una subida de tipos del BCE la próxima semana, tras las declaraciones de los gobernadores Joachim Nagel y Emmanuel Moulin."}
    ]
  }
];
