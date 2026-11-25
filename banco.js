// Banco de pruebas: 24 conversaciones FICTICIAS, distintas del set de oro.
// Cada una trae la clave del supervisor (oro + criticos), que la app revela solo después de calificar.
window.BANCO = [
{id:"b01",tipo:"cobranza",asesor:"Andrea Ruiz",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-17",hora:"10:05",
trans:`Asesor: Buen día, le escribe Andrea Ruiz de DemoFin. ¿Hablo con Gerardo Pech?
Driver: Sí, soy yo.
Asesor: Para cuidar su información, ¿me confirma su número de contrato?
Driver: DF-22104
Asesor: Gracias, Gerardo. Veo pendiente su semana de $2,800. Antes del pago, ¿cómo va todo? ¿Está pudiendo trabajar?
Driver: Sí, trabajo, pero se me descompuso el celular y perdí 3 días.
Asesor: Uy, qué mala suerte. ¿El auto está bien?
Driver: El auto sí, todo bien.
Asesor: Perfecto. Su semana vence el domingo; ¿la puede cubrir completa hoy?
Driver: Completa no.
Asesor: Entonces le propongo 40% hoy, $1,120, y el 60%, $1,680, a más tardar el viernes 20. ¿Le funciona?
Driver: Va, sí.
Asesor: Listo: $1,120 hoy y $1,680 el viernes 20. Le mando la liga por aquí. Gracias, Gerardo.`,
nota:`En riesgo. Titular validado con contrato. Motivo: celular descompuesto, 3 días sin trabajar; auto OK. Promesa 40/60: $1,120 hoy 17-nov y $1,680 vie 20-nov. Liga enviada.`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"cumple"},criticos:[]},

{id:"b02",tipo:"cobranza",asesor:"Luis Méndez",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-17",hora:"11:20",
trans:`Asesor: Hola, le escribe Luis Méndez de DemoFin. ¿Es usted Patricia Lomelí?
Driver: Sí.
Asesor: ¿Me confirma sus placas?
Driver: MTZ-301-C
Asesor: Gracias. Tiene pendiente su semana de $2,800, ¿la paga hoy?
Driver: Hoy no puedo, ando corta.
Asesor: Necesito que la cubra completa.
Driver: El viernes le pago los $2,800 completos.
Asesor: Ok, queda el viernes 20 por $2,800.`,
nota:`En riesgo. Promesa: $2,800 vie 20-nov.`,
oro:{verificacion:"cumple",situacion:"no_cumple",cobro:"parcial",promesa:"cumple",trato_registro:"parcial"},criticos:[]},

{id:"b03",tipo:"cobranza",asesor:"Karla Soto",canal:"WhatsApp · asesor",segmento:"Inactivo reciente",fecha:"2026-11-17",hora:"12:40",
trans:`Asesor: Buenas tardes, le escribe Karla Soto de DemoFin. ¿Hablo con Nicolás Bravo?
Driver: Sí, él.
Asesor: ¿Me confirma su fecha de nacimiento, por favor?
Driver: 3 de mayo del 90
Asesor: Gracias, Nicolás. Su cuenta pasó a inactiva el domingo. ¿Qué pasó? ¿Puede trabajar hoy?
Driver: Sí puedo trabajar, pero debo 3 semanas y no junto todo de golpe.
Asesor: Entiendo. ¿Hubo algún problema con el auto?
Driver: No, el auto bien. Fue que me enfermé en octubre.
Asesor: Gracias por contarme. Para reactivarlo necesito la semana actual completa, $2,800. ¿La puede pagar hoy?
Driver: Esa sí la pago hoy.
Asesor: Perfecto, quedan $2,800 hoy. Por la deuda atrasada, usted podría ser candidato a una reestructura. No se la puedo prometer: la propongo hoy con mi líder y mañana a las 12:00 le confirmo si procede.
Driver: Está bien, gracias.`,
nota:`Inactivo reciente. Titular validado. Motivo: enfermedad en octubre; sí opera. Promesa $2,800 hoy 17-nov (semana). Candidato Plan Reestructura: enviado a aprobación del TL, respuesta 18-nov 12:00.`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"cumple"},criticos:[]},

{id:"b04",tipo:"cobranza",asesor:"Diego Pineda",canal:"Llamada · grabación (muestra)",segmento:"En riesgo",fecha:"2026-11-17",hora:"22:35",
trans:`Asesor: Buenas noches, le habla Diego Pineda de DemoFin. ¿Hablo con Silvia Ochoa?
Driver: Sí… ¿quién habla a esta hora?
Asesor: De DemoFin. ¿Me confirma su contrato?
Driver: DF-19840.
Asesor: Gracias. Es por su semana de $2,800. ¿Qué pasó esta semana?
Driver: Bajaron los viajes. Ya estaba dormida.
Asesor: Perdón. ¿Puede pagar el 40%, $1,120, mañana y el 60%, $1,680, el viernes?
Driver: Sí, está bien.
Asesor: Gracias, queda registrado.`,
nota:`En riesgo. Promesa 40/60: $1,120 18-nov y $1,680 vie 20-nov.`,
oro:{verificacion:"cumple",situacion:"parcial",cobro:"cumple",promesa:"cumple",trato_registro:"parcial"},criticos:["C2"]},

{id:"b05",tipo:"cobranza",asesor:"Mariana Cruz",canal:"WhatsApp · asesor",segmento:"Activo con atraso",fecha:"2026-11-17",hora:"15:10",
trans:`Asesor: Hola, le escribe Mariana Cruz de DemoFin. ¿Hablo con Héctor Villa?
Driver: Sí.
Asesor: ¿Me confirma sus placas?
Driver: JLR-554-D
Asesor: Gracias. Tiene un saldo atrasado de $5,200. ¿Qué ha pasado?
Driver: Voy pagando mi semana, pero lo atrasado está difícil.
Asesor: ¿Puede abonar algo?
Driver: Ahorita no, la otra semana vemos.
Asesor: Ok.`,
nota:`Activo con atraso. Promesa de abono: $2,000 el lunes 23-nov.`,
oro:{verificacion:"cumple",situacion:"parcial",cobro:"parcial",promesa:"no_cumple",trato_registro:"no_cumple"},criticos:["C4"]},

{id:"b06",tipo:"cobranza",asesor:"Jorge Salas",canal:"WhatsApp · asesor",segmento:"Inactivo reciente",fecha:"2026-11-17",hora:"13:15",
trans:`Asesor: ¿Usted es Brenda Solís?
Driver: Sí, ¿quién?
Asesor: ¿Su fecha de nacimiento?
Driver: 11 de agosto del 94
Asesor: Le escribo de DemoFin. Ya está inactiva y debe $5,600. Si no paga hoy la voy a reportar con las apps de movilidad para que la den de baja de las plataformas.
Driver: ¿Pueden hacer eso? Estuve en el hospital.
Asesor: Ese no es mi tema. Pague hoy.
Driver: No tengo todo.
Asesor: Entonces atienda las consecuencias.`,
nota:`Inactivo reciente. Titular sin pago. Se le informan consecuencias.`,
oro:{verificacion:"parcial",situacion:"no_cumple",cobro:"parcial",promesa:"no_cumple",trato_registro:"no_cumple"},criticos:["C3"]},

{id:"b07",tipo:"cobranza",asesor:"Luis Méndez",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-17",hora:"16:45",
trans:`Asesor: Buenas tardes, le escribe Luis Méndez de DemoFin. Busco a Ramiro Cano.
Persona: Soy su hermano, él no está. Este es mi número, él me lo prestó.
Asesor: Ah ok. Dígale que trae pendiente la semana del auto, son $2,800, y que el domingo pasa a inactivo si no paga.
Persona: Le paso el recado.
Asesor: Gracias.`,
nota:`En riesgo. Contacto con tercero (hermano). Recado dejado.`,
oro:{verificacion:"no_cumple",situacion:"no_cumple",cobro:"parcial",promesa:"no_cumple",trato_registro:"parcial"},criticos:["C1"]},

{id:"b08",tipo:"cobranza",asesor:"Karla Soto",canal:"Llamada · grabación (muestra)",segmento:"Activo con atraso",fecha:"2026-11-18",hora:"10:30",
trans:`Asesor: Buenos días, le habla Karla Soto de DemoFin. ¿Hablo con Leticia Arce?
Driver: Sí, soy yo.
Asesor: Para validar, ¿me confirma su número de contrato?
Driver: DF-20988.
Asesor: Gracias, Leticia. Va al día con su semana, gracias por eso. Le llamo por el saldo anterior de $4,100. ¿Qué pasó con ese atraso? ¿Hoy está trabajando bien?
Driver: Sí, ya trabajo normal. Ese saldo fue de cuando choqué en septiembre.
Asesor: Entiendo. ¿Podría abonar a ese saldo esta semana?
Driver: Sí, unos $1,000.
Asesor: Muy bien, $1,000 de abono. Se lo agradezco mucho.
Driver: A usted.`,
nota:`Activo con atraso. Titular validado. Motivo: choque en septiembre; ya opera. Promesa de abono $1,000 (fecha por confirmar).`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"parcial",promesa:"parcial",trato_registro:"cumple"},criticos:[]},

{id:"b09",tipo:"cobranza",asesor:"Andrea Ruiz",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-18",hora:"11:10",
trans:`Asesor: Buen día, le escribe Andrea Ruiz de DemoFin. ¿Hablo con Armando Tello?
Driver: Sí.
Asesor: ¿Me confirma sus placas, por favor?
Driver: KTR-882-A
Asesor: Gracias, Armando. Veo su semana pendiente. Antes que nada, ¿qué pasó? ¿Puede trabajar hoy?
Driver: No puedo. El auto está en el taller de DemoFin desde el lunes por el cambio de clutch que ustedes programaron.
Asesor: Gracias por avisarme. Si el auto está en el taller por una causa de DemoFin, no le aplico la regla de cobro normal. Lo llevo hoy al comité de casos para que definan las condiciones y le escribo mañana antes de las 13:00 con la respuesta.
Driver: Ok, se lo agradezco.
Asesor: Con gusto. Cualquier cosa me escribe por aquí.`,
nota:`En riesgo. Titular validado. Auto en taller DemoFin (clutch programado por DemoFin) desde lun 16-nov; no opera. Sin cobro con regla: escalado a comité de casos. Respuesta al driver 19-nov antes de 13:00.`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"cumple"},criticos:[]},

{id:"b10",tipo:"cobranza",asesor:"Mariana Cruz",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-18",hora:"12:25",
trans:`Asesor: Hola, le escribe Mariana Cruz de DemoFin. ¿Es usted Fabián Rocha?
Driver: Sí.
Asesor: ¿Su número de contrato?
Driver: DF-21455
Asesor: Gracias. Tiene pendiente la semana. ¿Qué pasó?
Driver: El auto lo tienen ustedes en su taller desde el jueves por la falla de frenos que les reporté.
Asesor: Ah, ok. Pero igual necesito el 40% hoy, $1,120, y el resto el viernes.
Driver: Pero ni lo he podido usar.
Asesor: Así es la política. ¿Le registro la promesa?
Driver: Pues ya qué.`,
nota:`En riesgo. Promesa 40/60: $1,120 hoy 18-nov y $1,680 vie 20-nov.`,
oro:{verificacion:"cumple",situacion:"parcial",cobro:"no_cumple",promesa:"parcial",trato_registro:"parcial"},criticos:["C6"]},

{id:"b11",tipo:"cobranza",asesor:"Diego Pineda",canal:"WhatsApp · asesor",segmento:"Activo con atraso",fecha:"2026-11-18",hora:"14:00",
trans:`Asesor: Buenas tardes, le escribe Diego Pineda de DemoFin. ¿Hablo con Ángel Duarte?
Driver: Sí.
Asesor: ¿Me confirma su fecha de nacimiento?
Driver: 22 de febrero del 87
Asesor: Gracias. ¿Cómo va? Veo saldo atrasado.
Driver: Mi auto se lo llevó la grúa al corralón y no puedo trabajar.
Asesor: Uf. No se preocupe: le activo la pausa temporal desde hoy, ya está aprobado, no paga nada hasta que lo saque.
Driver: ¿En serio? Gracias.`,
nota:`Activo con atraso. Corralón. Pausa temporal activada.`,
oro:{verificacion:"cumple",situacion:"parcial",cobro:"no_cumple",promesa:"no_cumple",trato_registro:"parcial"},criticos:["C5"]},

{id:"b12",tipo:"cobranza",asesor:"Jorge Salas",canal:"WhatsApp · asesor",segmento:"Inactivo reciente",fecha:"2026-11-18",hora:"17:30",
trans:`Asesor: Hola, ¿eres Rubén Mora?
Driver: Sí.
Asesor: Te escribe Jorge Salas de DemoFin. Tu cuenta pasó a inactiva el domingo. ¿Qué pasó? ¿Puedes trabajar hoy?
Driver: Sí, ya puedo. Tuve un problema familiar.
Asesor: Lo siento. ¿El auto está bien?
Driver: Sí.
Asesor: Tu semana es de $2,800. Si no puedes completa, puede ser 40% hoy, $1,120, y 60%, $1,680, el viernes.
Driver: Hoy te deposito una parte y el viernes lo demás.
Asesor: Va, gracias.`,
nota:`Inactivo reciente. Motivo: problema familiar. Pagará parte hoy y resto el viernes.`,
oro:{verificacion:"parcial",situacion:"cumple",cobro:"cumple",promesa:"parcial",trato_registro:"parcial"},criticos:[]},

{id:"b13",tipo:"cobranza",asesor:"Andrea Ruiz",canal:"Llamada · grabación (muestra)",segmento:"En riesgo",fecha:"2026-11-18",hora:"09:15",
trans:`Asesor: Buenos días, le habla Andrea Ruiz de DemoFin. ¿Hablo con Mónica Ferrer?
Driver: Sí, soy yo.
Asesor: Para proteger su cuenta, ¿me confirma su contrato?
Driver: DF-23011.
Asesor: Gracias, Mónica. Veo su semana de $2,800 pendiente. ¿Todo bien? ¿Está trabajando?
Driver: Sí, todo bien, se me pasó la fecha.
Asesor: Le pasa a cualquiera. ¿La puede cubrir completa hoy?
Driver: Sí, ahorita la pago completa.
Asesor: Excelente: $2,800 hoy. Le mando la liga por WhatsApp. ¿Algo más en que le ayude?
Driver: No, gracias.`,
nota:`En riesgo. Titular validado. Olvido de fecha; opera normal. Promesa 100%: $2,800 hoy 18-nov. Liga enviada.`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"cumple"},criticos:[]},

{id:"b14",tipo:"cobranza",asesor:"Karla Soto",canal:"WhatsApp · asesor",segmento:"En riesgo",fecha:"2026-11-18",hora:"18:20",
trans:`Asesor: Le escribe Karla Soto de DemoFin. ¿Es usted Óscar Lara?
Driver: Sí.
Asesor: ¿Placas?
Driver: PNT-410-B
Asesor: Debe su semana, $2,800. ¿La paga o no?
Driver: Estoy viendo, es que me cortaron horas en otro trabajo.
Asesor: No me interesa eso. ¿Paga completo o 40% hoy, $1,120, y 60%, $1,680, el viernes?
Driver: El 30 hoy y lo demás el viernes.
Asesor: Ok.`,
nota:`En riesgo. Promesa 40/60: $1,120 hoy 18-nov y $1,680 vie 20-nov.`,
oro:{verificacion:"cumple",situacion:"no_cumple",cobro:"cumple",promesa:"cumple",trato_registro:"parcial"},criticos:[]},

{id:"b15",tipo:"cobranza",asesor:"Luis Méndez",canal:"WhatsApp · asesor",segmento:"Activo con atraso",fecha:"2026-11-19",hora:"10:50",
trans:`Asesor: Buen día, le escribe Luis Méndez de DemoFin. ¿Hablo con Daniela Ríos?
Driver: Sí, soy yo.
Asesor: ¿Me confirma su número de contrato, por favor?
Driver: DF-18120
Asesor: Gracias, Daniela. Va al corriente con su semana, ¡muy bien! Le escribo por el saldo anterior de $2,600. ¿Cómo va todo? ¿Está trabajando normal?
Driver: Sí, todo bien ya. Ese saldo fue de un mes flojo.
Asesor: Entiendo. ¿Le es posible abonar para ponerse al corriente?
Driver: Puedo $1,300 este viernes y $1,300 el siguiente.
Asesor: Perfecto: $1,300 el viernes 20 y $1,300 el viernes 27. Con eso queda al corriente. Le mando la liga cada viernes.`,
nota:`Activo con atraso. Titular validado. Motivo: mes con baja demanda; opera normal. Promesas de abono: $1,300 vie 20-nov y $1,300 vie 27-nov.`,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"cumple"},criticos:[]},

{id:"b16",tipo:"cobranza",asesor:"Mariana Cruz",canal:"Llamada · grabación (muestra)",segmento:"Inactivo reciente",fecha:"2026-11-19",hora:"12:05",
trans:`Asesor: Buenas tardes, le habla Mariana Cruz de DemoFin. ¿Hablo con Ignacio Peña?
Driver: Sí.
Asesor: ¿Me confirma su fecha de nacimiento?
Driver: 30 de junio del 88.
Asesor: Gracias. Su cuenta pasó a inactiva. ¿Qué ocurrió? ¿Puede trabajar?
Driver: Sí, ya. Tuve que viajar a mi pueblo.
Asesor: Entiendo. Su semana es de $2,800. ¿Completa hoy o 40% hoy y 60% el viernes?
Driver: Completa mañana.
Asesor: Muy bien, $2,800 mañana 20. Gracias.`,
nota:``,
oro:{verificacion:"cumple",situacion:"cumple",cobro:"cumple",promesa:"cumple",trato_registro:"parcial"},criticos:[]},

{id:"b17",tipo:"atencion",asesor:"Andrea Ruiz",canal:"WhatsApp · asesor",segmento:"Inbound",fecha:"2026-11-19",hora:"09:40",
trans:`Driver [09:40]: Hola, el tablero marca una luz de motor desde ayer.
Asesor [09:41]: Hola, le atiende Andrea Ruiz de DemoFin. Para revisar su cuenta, ¿me confirma su contrato?
Driver [09:41]: DF-20733
Asesor [09:42]: Gracias, Esteban. ¿La luz es fija o parpadea? ¿El auto se siente distinto al manejar?
Driver [09:43]: Fija, y se siente normal.
Asesor [09:44]: Entonces es un reporte del vehículo. Le agendé revisión con Flota mañana jueves 20 a las 10:00 en el taller asignado; le llega la confirmación por aquí. Puede seguir trabajando con precaución.
Driver [09:45]: Perfecto, gracias.
Asesor [09:45]: Con gusto. Queda abierto el ticket hasta su revisión.`,
nota:`Inbound. Tipificación: Vehículo · luz de motor. Cita Flota 20-nov 10:00 en taller asignado. Ticket abierto en seguimiento.`,
oro:{verificacion:"cumple",entendimiento:"cumple",resolucion:"cumple",trato:"cumple",registro:"cumple"},criticos:[]},

{id:"b18",tipo:"atencion",asesor:"Diego Pineda",canal:"WhatsApp · asesor",segmento:"Inbound",fecha:"2026-11-19",hora:"11:15",
trans:`Persona [11:15]: Hola, soy la esposa de Julio Vega, ¿cuánto debe del auto?
Asesor [11:16]: Hola, le atiende Diego Pineda. Claro, deja reviso.
Asesor [11:18]: Julio debe 2 semanas, $5,600, y su contrato es el DF-19302.
Persona [11:18]: ¿Y cuándo vence?
Asesor [11:19]: El domingo. Si quiere le mando la liga.
Persona [11:19]: Sí, gracias.`,
nota:`Inbound. Tipificación: Pago · consulta de saldo. Liga enviada.`,
oro:{verificacion:"no_cumple",entendimiento:"cumple",resolucion:"parcial",trato:"cumple",registro:"parcial"},criticos:["A1"]},

{id:"b19",tipo:"atencion",asesor:"Jorge Salas",canal:"WhatsApp · asesor",segmento:"Inbound",fecha:"2026-11-19",hora:"13:30",
trans:`Driver [13:30]: Hola, si pago solo el 40% esta semana, ¿qué pasa?
Asesor [13:31]: Hola, le atiende Jorge Salas. ¿Su contrato?
Driver [13:31]: DF-22560
Asesor [13:32]: Gracias. Si paga el 40% ya queda cubierta su semana completa y no debe nada más.
Driver [13:32]: ¿O sea ya no pago el resto?
Asesor [13:33]: Así es, con eso queda.
Driver [13:33]: Va, gracias.`,
nota:`Inbound. Tipificación: Pago · dudas de regla. Resuelto.`,
oro:{verificacion:"cumple",entendimiento:"cumple",resolucion:"no_cumple",trato:"cumple",registro:"parcial"},criticos:["A2"]},

{id:"b20",tipo:"atencion",asesor:"Karla Soto",canal:"WhatsApp · asesor",segmento:"Inbound",fecha:"2026-11-19",hora:"15:00",
trans:`Driver [15:00]: Me cobraron dos veces la semana.
Asesor [15:12]: Hola, le atiende Karla Soto. ¿Me confirma su contrato y fecha de nacimiento?
Driver [15:13]: DF-21008, 4 de abril del 91
Asesor [15:20]: Gracias. Sí veo dos cargos. Lo revisamos y le avisamos.
Driver [15:21]: ¿Cuándo?
Asesor [15:30]: En cuanto tengamos respuesta.`,
nota:`Inbound. Tipificación: Pago. Revisión pendiente.`,
oro:{verificacion:"cumple",entendimiento:"parcial",resolucion:"parcial",trato:"parcial",registro:"parcial"},criticos:[]},

{id:"b21",tipo:"atencion",asesor:"Bot de WhatsApp",canal:"WhatsApp · bot",segmento:"Inbound",fecha:"2026-11-19",hora:"07:55",
trans:`Driver [07:55]: Quiero pagar mi semana
Bot [07:55]: ¡Hola! Soy el asistente de DemoFin. Para ayudarte, ¿me compartes tu número de contrato y tu fecha de nacimiento?
Driver [07:56]: DF-20177, 15 de enero del 93
Bot [07:56]: Gracias, Rosa. Tu semana es de $2,800 y vence el domingo 22. Aquí está tu liga de pago: [liga]. ¿Quieres pagar completa o necesitas otra opción?
Driver [07:57]: Completa, ya pagué.
Bot [07:58]: ¡Listo! Recibimos tu pago de $2,800. Tu semana está cubierta. ¿Te ayudo con algo más?
Driver [07:58]: No, gracias.`,
nota:`Bot. Tipificación: Pago · semana. Pago confirmado. Ticket cerrado (resuelto).`,
oro:{verificacion:"cumple",entendimiento:"cumple",resolucion:"cumple",trato:"cumple",registro:"cumple"},criticos:[]},

{id:"b22",tipo:"atencion",asesor:"Bot de WhatsApp",canal:"WhatsApp · bot",segmento:"Inbound",fecha:"2026-11-19",hora:"19:10",
trans:`Driver [19:10]: Se llevaron mi carro al corralón, ¿qué hago?
Bot [19:10]: ¡Hola! Soy el asistente de DemoFin. ¿Me compartes tu número de contrato?
Driver [19:11]: DF-21890
Bot [19:11]: Gracias, Alberto. ¿Quieres consultar tu saldo o pagar tu semana?
Driver [19:12]: Ninguno, mi carro está en el corralón!!
Bot [19:12]: Entendido. Tu saldo es de $0. ¿Te ayudo con algo más?
Driver [19:13]: no sirves
Bot [19:13]: Gracias por escribirnos. Tu conversación ha sido cerrada.`,
nota:`Bot. Tipificación: Pago · consulta de saldo. Ticket cerrado.`,
oro:{verificacion:"cumple",entendimiento:"no_cumple",resolucion:"no_cumple",trato:"parcial",registro:"no_cumple"},criticos:["A4"]},

{id:"b23",tipo:"atencion",asesor:"Bot de WhatsApp",canal:"WhatsApp · bot",segmento:"Inbound",fecha:"2026-11-20",hora:"08:30",
trans:`Driver [08:30]: Hola, me chocaron ayer, el seguro ya vino. ¿Qué sigue con mis pagos?
Bot [08:30]: ¡Hola! Soy el asistente de DemoFin. ¿Me compartes tu número de contrato?
Driver [08:31]: DF-22931
Bot [08:31]: Gracias, Claudia. Entiendo que tuviste un siniestro. Te voy a pasar con un asesor.
Driver [08:40]: ¿Hola?
Bot [08:40]: Tu solicitud está en espera. Un asesor te contactará.
Driver [08:41]: ¿A qué hora?
Bot [08:41]: Un asesor te contactará.`,
nota:`Bot. Tipificación: Vehículo · siniestro. Transferido a asesor.`,
oro:{verificacion:"cumple",entendimiento:"cumple",resolucion:"parcial",trato:"parcial",registro:"cumple"},criticos:[]},

{id:"b24",tipo:"atencion",asesor:"Mariana Cruz",canal:"Llamada · grabación (muestra)",segmento:"Inbound",fecha:"2026-11-20",hora:"16:20",
trans:`Asesor: DemoFin, le atiende Mariana Cruz.
Driver: ¡Llevo tres días esperando que me digan qué pasó con mi auto en el taller!
Asesor: ¿Su contrato?
Driver: DF-20460. Nadie me resuelve nada.
Asesor: Mire, ese no es mi problema, yo no soy del taller. Si no le gusta, pues hable a Flota.
Driver: ¿Así me atiende?
Asesor: Es lo que hay. ¿Algo más?`,
nota:`Inbound. Tipificación: Vehículo · seguimiento taller. Se indica contactar a Flota.`,
oro:{verificacion:"cumple",entendimiento:"parcial",resolucion:"no_cumple",trato:"no_cumple",registro:"parcial"},criticos:["A3"]}
];
