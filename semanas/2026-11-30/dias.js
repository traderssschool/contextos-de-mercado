const DAYS = [
  {
    iso:"2026-11-30", dow:"Lunes", short:"Lun", num:"30", mon:"nov",
    teaser:"El PP gana con mayoría absoluta junto a Vox", tags:["ES","Petróleo","EE. UU."], key:true,
    title:"España amanece con cambio de Gobierno",
    intro:"La semana arranca con el resultado de las elecciones generales del domingo y con la OPEP+ sin decidir sus cuotas de 2027.",
    events:[
      {region:"ES", title:"Resultado de las elecciones del 29 de noviembre", main:true,
       text:"El PP ganó con 132 escaños y, con los 52 de Vox y los 2 de UPN, suma 186 diputados: diez por encima de la mayoría absoluta. El PSOE quedó en 116 escaños, y Pedro Sánchez anunció el lunes su dimisión como secretario general del partido.",
       why:"El Ibex 35 abrió con una subida del 1,12 %, pero fue moderando el avance y cerró prácticamente plano, con un +0,04 %, en 19.394 puntos.",
       watch:"Qué mirar a partir de ahora: <b>la formación del nuevo Gobierno, la prima de riesgo y la banca</b>."},
      {region:"PETRÓLEO", title:"La OPEP+ aplaza sus cuotas hasta junio", main:true,
       text:"La alianza mantiene sin cambios su oferta de petróleo para los primeros meses de 2027 y deja la decisión sobre las nuevas cuotas para su reunión del 6 de junio. El lunes el Brent subió a unos 92 dólares y el WTI a unos 83, con la tensión añadida de un petrolero que chocó con una mina al sur del estrecho de Ormuz.",
       scen:[["Si la tensión en Ormuz crece","Vuelve la prima de riesgo al crudo y con ella la presión sobre la inflación."],["Si se impone el exceso de oferta","El petróleo podría seguir bajando en 2027."]]},
      {region:"EE. UU.", title:"De dónde venimos: una semana de rebote",
       text:"El S&P 500 subió un 5,6 % la semana pasada, su mayor avance desde abril de 2025, y el Nasdaq un 6,7 %. El PIB del tercer trimestre se revisó al alza hasta el 4,3 % anualizado, y el PCE se situó en el 3,8 % (3,3 % el subyacente)."},
      {region:"ES", title:"La inflación española baja al 4,1 %",
       text:"El dato adelantado del viernes situó la inflación de noviembre en el 4,1 %, desde el 4,9 % de octubre, y por debajo del 4,7 % esperado. La subyacente bajó al 2,6 %."}
    ]
  },
  {
    iso:"2026-12-01", dow:"Martes", short:"Mar", num:"1", mon:"dic",
    teaser:"La inflación europea baja al 3,7 %", tags:["UE","EE. UU.","IA"], key:false,
    title:"Europa respira con la inflación",
    intro:"La inflación de la eurozona baja más de lo esperado y en EE. UU. empieza la batería de datos de empleo.",
    events:[
      {region:"UE", title:"Inflación de noviembre en la eurozona: 3,7 %", main:true,
       text:"Baja tres décimas desde el 4,0 % de octubre y queda por debajo del 3,9 % esperado. La energía sigue siendo lo que más empuja, aunque se modera al 18,1 % desde el 21 %, y la subyacente baja al 2,4 % desde el 2,6 %.",
       scen:[["Para el BCE","Menos presión para seguir subiendo tipos más allá de diciembre."],["Para el euro","Una inflación más baja suele restar algo de apoyo a la moneda."]]},
      {region:"EE. UU.", title:"Ofertas de empleo JOLTS e ISM manufacturero",
       text:"Se espera que las vacantes bajen a 7,46 millones desde 7,52 millones, y que el ISM manufacturero pase de 55,5 a 54,8 puntos, todavía en expansión."},
      {region:"IA", title:"Jensen Huang, ante el Congreso",
       text:"Comparece a puerta cerrada ante tres comités de la Cámara de Representantes, que quieren saber si los chips de Nvidia pudieron verse comprometidos y si la empresa cumplió las restricciones de exportación."},
      {region:"EE. UU.", title:"Marvell y CrowdStrike",
       text:"Resultados de chips para centros de datos y de ciberseguridad tras el cierre."}
    ]
  },
  {
    iso:"2026-12-02", dow:"Miércoles", short:"Mié", num:"2", mon:"dic",
    teaser:"Inditex cierra la temporada de resultados", tags:["ES","EE. UU."], key:false,
    title:"Inditex y el software, a examen",
    intro:"Inditex es la última del Ibex 35 en presentar sus cuentas y en EE. UU. llega el primer dato de empleo privado.",
    events:[
      {region:"ES", title:"Resultados de Inditex (tercer trimestre)", main:true,
       text:"Las previsiones sitúan sus ventas del trimestre en torno a los 10.600 millones de euros. Algunos analistas son prudentes por la elevada valoración, un otoño cálido y una demanda más floja en España.",
       scen:[["Si mantiene el ritmo de ventas","Refuerza su papel de valor defensivo en el Ibex."],["Si se frena","El otoño cálido y la valoración podrían pesar en la acción."]]},
      {region:"EE. UU.", title:"Empleo privado ADP",
       text:"Primer adelanto del mercado laboral antes del informe oficial del viernes."},
      {region:"EE. UU.", title:"Salesforce y Snowflake",
       text:"Muestran cuánto están gastando las empresas en software y datos, en plena discusión sobre la inversión en IA."}
    ]
  },
  {
    iso:"2026-12-03", dow:"Jueves", short:"Jue", num:"3", mon:"dic",
    teaser:"Huang declara en público ante el Senado", tags:["IA","EE. UU."], key:false,
    title:"Nvidia, bajo el foco del Senado",
    intro:"La comparecencia pública de Jensen Huang puede mover a Nvidia y a todo el sector de chips.",
    events:[
      {region:"IA", title:"Comparecencia de Jensen Huang en el Senado (16:00 h)", main:true,
       text:"Declara en público ante el comité bancario del Senado, centrado en si Nvidia cumplió las leyes de exportación de EE. UU. Es la primera vez que responde preguntas en directo desde su salida y su vuelta a la compañía.",
       scen:[["Si despeja las dudas","Puede consolidar el rebote de Nvidia y de los chips."],["Si surgen nuevos problemas","Vuelve la presión sobre Nvidia, con riesgo de nuevas restricciones a sus ventas."]]},
      {region:"EE. UU.", title:"Kroger, Dollar General y Ulta",
       text:"Resultados del consumo estadounidense al inicio de la campaña navideña."}
    ]
  },
  {
    iso:"2026-12-04", dow:"Viernes", short:"Vie", num:"4", mon:"dic",
    teaser:"Informe de empleo: el último dato antes de la Fed", tags:["EE. UU."], key:true,
    title:"El empleo decide el tamaño de la subida",
    intro:"Último gran dato antes de la reunión de la Fed del 8 y 9 de diciembre, con una subida de tipos prácticamente descontada.",
    events:[
      {region:"EE. UU.", title:"Informe de empleo de noviembre (14:30 h)", main:true,
       text:"Se esperan unos 90.000 empleos nuevos, frente a los 165.000 de octubre, con el paro estable en el 4,1 % y los salarios subiendo un 0,3 % mensual.",
       why:"Los futuros dan alrededor de un 99 % de probabilidad a una subida de un cuarto de punto en diciembre. La duda es si podría ser mayor.",
       scen:[["Muy fuerte (más de 200.000 y paro en el 4 % o menos)","Gana opciones una subida de medio punto. Suele presionar a bonos y tecnológicas."],["En línea con lo esperado","Confirma el cuarto de punto sin sorpresas."],["Muy débil","Podría abrir dudas sobre nuevas subidas en 2027."]]},
      {region:"EE. UU.", title:"Confianza del consumidor de Michigan",
       text:"Cómo llegan los hogares a las compras de Navidad, con la inflación todavía alta."}
    ]
  }
];
