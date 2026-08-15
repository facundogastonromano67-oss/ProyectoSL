export const attributes={Intelecto:['Foco profundo','Pensamiento crítico','Memoria','Aprendizaje','Planificación'],Carisma:['Comunicación','Escucha activa','Presencia','Negociación','Liderazgo'],Rendimiento:['Disciplina','Consistencia','Gestión del tiempo','Resiliencia','Ejecución'],Físico:['Fuerza','Resistencia','Movilidad','Composición corporal','Recuperación']};
export const questions=Array.from({length:30},(_,i)=>({id:i+1,text:[...Object.values(attributes).flat(), 'Duermo con horarios regulares','Mantengo energía estable','Cumplo lo que planifico','Gestiono bien el estrés','Reviso mi progreso','Entreno con intención','Como de forma estructurada','Pido feedback','Termino lo que empiezo','Adapto mi plan'][i%30],attr:Object.keys(attributes)[i%4]}));
export const exercises=[
 {id:'squat',name:'Sentadilla goblet',target:'Piernas · fuerza',tech:'Pecho alto, rodillas acompañan la punta de los pies y profundidad controlada.',sets:3,reps:10,rest:75,img:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80'},
 {id:'row',name:'Remo con mancuerna',target:'Espalda · postura',tech:'Columna neutra, codo hacia la cadera y pausa arriba.',sets:3,reps:12,rest:60,img:'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=900&q=80'},
 {id:'press',name:'Press inclinado',target:'Pecho · empuje',tech:'Escápulas estables, antebrazos verticales y bajada lenta.',sets:3,reps:8,rest:90,img:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80'}];
export const meals=[
 {id:'breakfast',slot:'Desayuno',name:'Yogur proteico con avena y frutos rojos',kcal:480,p:35,c:58,f:12,img:'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=900&q=80',ingredients:'250 g yogur griego, 50 g avena, 100 g frutos rojos, 15 g nueces',steps:'Mezclá yogur y avena. Sumá fruta y terminá con nueces.'},
 {id:'lunch',slot:'Almuerzo',name:'Bowl de pollo, arroz y vegetales',kcal:690,p:52,c:78,f:18,img:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',ingredients:'180 g pollo, 100 g arroz en crudo, brócoli, zanahoria, oliva',steps:'Cociná el arroz. Dorá el pollo. Salteá vegetales y armá el bowl.'},
 {id:'snack',slot:'Merienda',name:'Tostadas con huevo y palta',kcal:410,p:22,c:38,f:20,img:'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',ingredients:'2 tostadas integrales, 2 huevos, 1/2 palta, tomate',steps:'Tostá el pan, cociná los huevos y montá con palta y tomate.'},
 {id:'dinner',slot:'Cena',name:'Salmón con batata y verdes',kcal:620,p:44,c:54,f:25,img:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',ingredients:'180 g salmón, 250 g batata, hojas verdes, limón',steps:'Horneá la batata 30 min. Cociná el salmón 10–12 min y serví con verdes.'}];
const academyLesson=(title,description,points,example,action,caution,minutes=6)=>{
 const body=`${description} Para usar este concepto de verdad conviene separar la idea general de su aplicación. No alcanza con memorizar una definición: necesitás reconocer qué variable estás observando, por qué importa y qué decisión concreta puede cambiar. En este tema, el objetivo no es buscar una regla perfecta sino construir un criterio que puedas repetir, registrar y corregir con el tiempo.

El primer principio es este: ${points[0]} El segundo completa el panorama: ${points[1]} Finalmente, ${points[2]} Estas tres ideas funcionan juntas. Si aislás una sola, podés terminar tomando decisiones apresuradas. En cambio, cuando mirás el conjunto podés distinguir una dificultad normal de una señal que realmente pide modificar el plan. Registrar lo ocurrido también evita depender de la memoria o de la sensación del momento.

Llevado a una situación cotidiana: ${example} El valor del ejemplo no está en copiarlo literalmente, sino en entender la lógica que contiene. Observá el contexto, elegí una medida sencilla y compará el resultado con una referencia anterior. Si algo mejora, mantenelo el tiempo suficiente para confirmarlo. Si empeora, cambiá una sola variable y volvé a observar antes de sacar conclusiones.

Tu práctica para hoy es concreta: ${action} Hacelo de una forma que deje evidencia, aunque sea una nota breve, un registro de números o una decisión escrita. Esa evidencia convierte una buena intención en aprendizaje. Al revisar, preguntate qué esperabas, qué ocurrió y cuál sería el ajuste mínimo razonable para la próxima vez.

Una precaución importante: ${caution} Progresar no significa ignorar señales de riesgo ni forzar una respuesta para cumplir con el plan. El mejor sistema es el que puede sostenerse, adaptarse y ayudarte a decidir con más claridad. Usá esta clase como una guía práctica y, cuando el tema exceda tu experiencia o involucre una condición de salud, buscá acompañamiento profesional.`;
 return{title,description,points,example,action,caution,minutes,body};
};

export const academy=[
 {id:'training',title:'Entrenamiento desde cero',skill:'Fuerza',library:'training',quiz:{prompt:'¿Qué decisión permite progresar con mayor seguridad?',options:[['Cambiar ejercicios y cargas todas las semanas',false],['Registrar técnica, repeticiones y esfuerzo y ajustar una variable',true],['Llegar al fallo en cada serie',false]]},lessons:[
  academyLesson('Cómo leer una rutina','Entendé el mapa completo antes de empezar: objetivo, orden, series, rango de repeticiones, esfuerzo y descanso.', ['Los ejercicios compuestos suelen ir primero porque exigen más coordinación.','Una serie de aproximación prepara; una serie efectiva cuenta para el estímulo.','El descanso recomendado es un punto de partida: retomá cuando puedas repetir con buena técnica.'], 'Si el press está ocupado, podés adelantar un remo sin perder el objetivo de la sesión.', 'Antes de entrenar, abrí el día completo y elegí una alternativa por cada ejercicio principal.', 'Dolor articular agudo, mareo o pérdida clara de control son señales para detener la serie.'),
  academyLesson('Hipertrofia práctica','Ganar músculo requiere suficientes series de calidad, progresión y recuperación; acumular fatiga no es el objetivo.', ['Trabajá la mayoría de las series con 1 a 3 repeticiones en reserva.','Distribuí el volumen semanal para mantener la calidad.','Usá rangos: al completar el máximo con margen, aumentá un poco la carga.'], 'Press inclinado 3×8–10: 10/10/10 con buena técnica habilita una pequeña subida de peso.', 'Elegí un ejercicio y aplicá doble progresión durante cuatro semanas.', 'El fallo puede usarse con criterio, pero no hace falta convertirlo en regla.'),
  academyLesson('Heavy Duty sin mitos','Es un enfoque de volumen bajo y esfuerzo alto que exige selección cuidadosa, registro y recuperación.', ['Pocas series no significa improvisar: las aproximaciones y la técnica importan.','La serie efectiva debe ser exigente y reproducible.','Más intensidad requiere controlar la frecuencia y la fatiga.'], 'Después de dos aproximaciones, una serie de press de 6–9 repeticiones puede ser la serie principal registrada.', 'Probalo sólo en uno o dos movimientos estables y compará rendimiento durante tres semanas.', 'No uses técnicas intensivas en movimientos que todavía no dominás ni entrenes con dolor.'),
  academyLesson('Fuerza: práctica y carga','La fuerza mejora cuando practicás el patrón con cargas altas sin destruir la calidad de cada repetición.', ['Los movimientos principales suelen usar menos repeticiones y descansos amplios.','Dejá margen técnico: una repetición lenta no siempre debe convertirse en una fallida.','Los accesorios desarrollan músculos y posiciones que sostienen el levantamiento.'], 'Sentadilla 3×5 con tres minutos de descanso y velocidad estable es mejor que forzar una cuarta serie desordenada.', 'Filmá una serie lateral, registrá RPE y anotá una corrección técnica concreta.', 'No pruebes máximos con frecuencia; un profesional debe evaluar dolor o antecedentes clínicos.'),
  academyLesson('Series, repeticiones y descanso','Las repeticiones pueden caer en series exigentes. La meta es sostener el estímulo, no falsificar números.', ['Una secuencia 7/6/5 puede ser normal con carga constante.','Si la caída es abrupta, extendé el descanso o reducí la carga.','Accesorios toleran descansos más cortos; compuestos pesados suelen necesitar más.'], 'Si hiciste 8 y luego 5 con 90 s, probá 120–150 s antes de bajar el peso.', 'Usá el cronómetro de cada serie y compará la recuperación real con la recomendada.', 'Repeticiones forzadas con técnica rota aumentan riesgo sin garantizar mejor resultado.'),
  academyLesson('RIR, RPE y progresión','RIR estima cuántas repeticiones limpias quedaban; RPE expresa el esfuerzo de la serie.', ['RIR 3 equivale aproximadamente a RPE 7; RIR 1, a RPE 9.','La estimación mejora comparándola con registros y videos.','Progresá carga, repeticiones o control, pero no todo a la vez.'], 'Con 20 kg hacés 10 repeticiones a RIR 2 durante dos sesiones: subí a 21–22 kg y volvé al rango bajo.', 'Anotá peso, repeticiones y RPE en cada serie efectiva de un ejercicio.', 'Sueño, estrés y deporte cambian el rendimiento; una sesión peor no invalida el plan.')
 ]},
 {id:'nutrition',title:'Nutrición aplicable',skill:'Composición corporal',library:'nutrition',quiz:{prompt:'¿Cómo se valida si las calorías iniciales son adecuadas?',options:[['Por un único pesaje',false],['Con tendencia de varias semanas, hambre, energía y rendimiento',true],['Eliminando carbohidratos automáticamente',false]]},lessons:[
  academyLesson('Balance energético','Las calorías estimadas son una hipótesis inicial. La tendencia del peso y tu rendimiento permiten calibrarla.', ['Promediá varios pesajes en condiciones similares.','Compará semanas, no días aislados afectados por agua o sodio.','Mantené el plan el tiempo suficiente antes de corregirlo.'], 'Si el promedio no cambia durante 2–3 semanas en déficit, una reducción pequeña puede ser razonable.', 'Registrá peso, hambre y energía tres veces por semana y mirá el promedio.', 'Necesidades médicas, embarazo o antecedentes de trastornos alimentarios requieren orientación profesional.'),
  academyLesson('Déficit sostenible','Perder grasa no exige pasar hambre todo el día: el recorte debe preservar entrenamiento, proteína y adherencia.', ['Priorizá alimentos saciantes y un déficit moderado.','Una pérdida más lenta suele proteger mejor el rendimiento y la masa magra.','Ajustá por tendencia, no como castigo por una comida.'], 'Reducir una bebida calórica y medir el aceite puede crear margen sin achicar toda la comida.', 'Elegí dos cambios fáciles que puedas repetir durante catorce días.', 'Fatiga persistente, mareos o una relación angustiante con la comida justifican frenar y consultar.'),
  academyLesson('Volumen para ganar músculo','El superávit aporta energía, pero el entrenamiento progresivo es la señal que dirige la adaptación.', ['Buscá una subida gradual de peso.','Personas avanzadas suelen necesitar excedentes más conservadores.','Proteína, sueño y calidad del entrenamiento siguen siendo decisivos.'], 'Sumar una colación de yogur, avena y fruta es más controlable que duplicar todas las porciones.', 'Controlá peso medio, cintura y marcas del gimnasio cada dos semanas.', 'Subir calorías muy rápido aumenta principalmente la ganancia de grasa.'),
  academyLesson('Proteína y distribución','La cantidad diaria total es lo principal; repartirla facilita alcanzar el objetivo y sostener saciedad.', ['Como referencia general, muchas personas que entrenan se benefician cerca de 1,6 g/kg/día.','Incluí una fuente de proteína en 3 a 5 comidas según tu rutina.','No hace falta depender de suplementos si la comida cubre el objetivo.'], 'Una persona de 75 kg puede empezar cerca de 120 g diarios y ajustar según contexto.', 'Revisá el plan del día y detectá qué comida queda muy baja en proteína.', 'En enfermedad renal u otra condición clínica, la cantidad debe individualizarla un profesional.'),
  academyLesson('Porciones, etiquetas y peso','La precisión mejora cuando distinguís producto, porción, unidad y estado crudo o cocido.', ['La etiqueta informa valores por porción o por 100 g.','Arroz y carne cambian de peso al cocinarse, no crean ni pierden macronutrientes mágicamente.','Aceites, salsas y bebidas también cuentan.'], '100 g de arroz crudo no equivale a 100 g de arroz cocido; guardá siempre el criterio usado.', 'Pesá una receta habitual una vez y guardala como comida personalizada.', 'No hace falta pesar para siempre: usá precisión donde realmente cambie decisiones.'),
  academyLesson('Meal prep flexible','Una plantilla simple permite variar sabores sin perder estructura nutricional.', ['Base: proteína + carbohidrato + vegetales + grasa medida.','Prepará componentes por separado para combinarlos distinto.','Congelá porciones y rotulá fecha y cantidad.'], 'Pollo, arroz y vegetales pueden convertirse en bowl, salteado o wrap cambiando condimentos.', 'Elegí dos proteínas y dos acompañamientos para preparar cuatro combinaciones.', 'Respetá cadena de frío y tiempos seguros de conservación de cada alimento.')
 ]},
 {id:'discipline',title:'Disciplina sin fricción',skill:'Disciplina',library:'life',quiz:{prompt:'¿Qué cambio sostiene mejor un hábito en una semana difícil?',options:[['Aumentar todas las metas',false],['Definir una versión mínima y reducir fricción',true],['Esperar a recuperar motivación',false]]},lessons:[
  academyLesson('Diseñá el entorno','La conducta se vuelve más probable cuando la señal es visible y el primer paso está preparado.', ['Acercá lo útil y alejás la distracción.','Definí hora, lugar y disparador.','Prepará materiales la noche anterior.'], 'Dejar ropa y botella listas reduce decisiones antes de entrenar.', 'Elegí un hábito y eliminá hoy una fricción concreta.', 'El entorno ayuda, pero no reemplaza descanso ni objetivos realistas.',5),
  academyLesson('Regla del mínimo viable','La versión mínima protege continuidad sin fingir que todos los días tienen la misma energía.', ['Debe ser tan pequeña que puedas hacerla en un mal día.','Cuenta como continuidad, no como rendimiento completo.','Después podés continuar, pero no es obligatorio.'], 'Cinco minutos de movilidad mantienen el vínculo con el entrenamiento en un día caótico.', 'Escribí la versión completa y la mínima de un hábito.', 'No uses el mínimo para ignorar una lesión o agotamiento sostenido.',5),
  academyLesson('Planificar con intención','Una prioridad concreta compite mejor contra urgencias y distracciones.', ['Elegí tres resultados posibles, no diez deseos.','Reservá bloques con margen entre tareas.','Definí qué vas a dejar de hacer.'], '“Informe enviado antes de las 16” es más accionable que “ser productivo”.', 'Definí la primera acción visible de tu prioridad principal.', 'Un plan sobrecargado produce deuda y culpa, no disciplina.',6),
  academyLesson('Revisión semanal','Revisar convierte resultados en información y evita cambiar todo por una mala jornada.', ['Medí adherencia y dificultad.','Identificá la fricción dominante.','Cambiá una variable y volvé a observar.'], 'Si cumpliste 3/7 caminatas por falta de horario, fijá un disparador después del almuerzo.', 'Cada domingo, registrá qué funcionó, qué bloqueó y cuál será el único ajuste.', 'No confundas una semana atípica con una tendencia estable.',6)
 ]},
 {id:'communication',title:'Comunicación intencional',skill:'Comunicación',library:'life',quiz:{prompt:'¿Cuál es el pedido más claro?',options:[['Necesito que te comprometas más',false],['¿Podés enviarme el informe revisado mañana antes de las 12?',true],['Ya sabés lo que deberías hacer',false]]},lessons:[
  academyLesson('Escuchar antes de responder','Escuchar bien exige comprobar qué entendiste antes de defender tu posición.', ['Separá hechos de interpretaciones.','Reflejá emoción y necesidad sin adivinar.','Preguntá si tu resumen es correcto.'], '“Entiendo que el cambio te complica el horario, ¿es eso lo principal?” abre más diálogo.', 'En una conversación de hoy, resumí antes de responder.', 'Validar una emoción no significa aceptar cualquier conducta.',5),
  academyLesson('Mensajes claros','Un mensaje útil incluye contexto breve, conducta observable y plazo concreto.', ['Evitá “siempre” y “nunca”.','Pedí una acción que pueda verificarse.','Confirmá responsable y momento.'], '“¿Podés confirmar la reserva hoy antes de las 18?” evita ambigüedad.', 'Reescribí un pedido pendiente en una sola oración concreta.', 'La claridad no justifica un tono agresivo.',5),
  academyLesson('Conversaciones difíciles','Hablar del impacto sin atacar la identidad reduce defensividad y facilita acuerdos.', ['Describí la situación específica.','Explicá el impacto real.','Escuchá la otra versión y acordá el próximo paso.'], '“Cuando cambiamos el horario sin aviso, llego tarde; acordemos avisar con un día.”', 'Prepará hecho, impacto y pedido antes de una conversación pendiente.', 'Si existe violencia o riesgo, priorizá seguridad y ayuda especializada.',6),
  academyLesson('Feedback que mejora','El feedback funciona cuando llega cerca del hecho y señala una conducta modificable.', ['Reconocé primero qué debe mantenerse.','Dá un ejemplo concreto.','Terminá con una práctica o acuerdo observable.'], '“La introducción fue clara; en el cierre, resumí las dos decisiones para que queden accionables.”', 'Pedí feedback sobre una conducta específica, no sobre tu valor personal.', 'No descargues frustración bajo la etiqueta de honestidad.',6)
 ]}
];
export const academyImageLibraries={
 training:{src:'./assets/images/academy-training-v1.png',columns:3,rows:2},
 nutrition:{src:'./assets/images/academy-nutrition-v1.png',columns:3,rows:2},
 life:{src:'./assets/images/academy-life-v1.png',columns:3,rows:2},
};
export const academyConcepts=academy.flatMap((course,courseIndex)=>course.lessons.map((lesson,lessonIndex)=>({
  id:`${course.id}-${lessonIndex}`,courseId:course.id,courseTitle:course.title,...lesson,library:course.library,imageIndex:lessonIndex,
})));
export const combatSkills=[
 {id:1,emoji:'⚔️',name:'Corte frontal',type:'Ataque',affinity:'force',affinityLabel:'Fuerza',power:12,uses:2,attribute:'Físico',requiredLevel:1,pro:'Supera a Instinto',contra:'Pierde ante Guardia',unlocked:true},
 {id:2,emoji:'🛡️',name:'Guardia de hierro',type:'Defensa',affinity:'guard',affinityLabel:'Guardia',power:10,uses:2,attribute:'Rendimiento',requiredLevel:1,pro:'Supera a Fuerza',contra:'Pierde ante Estrategia',unlocked:true},
 {id:3,emoji:'♟️',name:'Lectura táctica',type:'Táctica',affinity:'strategy',affinityLabel:'Estrategia',power:11,uses:2,attribute:'Intelecto',requiredLevel:1,pro:'Supera a Guardia',contra:'Pierde ante Instinto',unlocked:true},
 {id:4,emoji:'⚡',name:'Paso relámpago',type:'Control',affinity:'instinct',affinityLabel:'Instinto',power:11,uses:2,attribute:'Carisma',requiredLevel:1,pro:'Supera a Estrategia',contra:'Pierde ante Fuerza',unlocked:true},
 {id:5,emoji:'💥',name:'Ruptura sísmica',type:'Ataque',affinity:'force',affinityLabel:'Fuerza',power:17,uses:1,attribute:'Físico',requiredLevel:25,pro:'Daño alto contra Instinto',contra:'Un solo uso · débil ante Guardia',unlocked:true},
 {id:6,emoji:'🏰',name:'Bastión constante',type:'Defensa',affinity:'guard',affinityLabel:'Guardia',power:14,uses:2,attribute:'Rendimiento',requiredLevel:25,pro:'Reduce 15% la respuesta rival',contra:'Daño moderado · débil ante Estrategia',passive:'fortress',unlocked:true},
 {id:7,emoji:'🧭',name:'Anticipación',type:'Táctica',affinity:'strategy',affinityLabel:'Estrategia',power:15,uses:2,attribute:'Intelecto',requiredLevel:25,pro:'Amplifica la ventaja táctica',contra:'Débil ante Instinto',passive:'advantage',unlocked:true},
 {id:8,emoji:'🦅',name:'Instinto cazador',type:'Control',affinity:'instinct',affinityLabel:'Instinto',power:15,uses:2,attribute:'Carisma',requiredLevel:25,pro:'Evita parte del contraataque',contra:'Débil ante Fuerza',passive:'evasion',unlocked:true},
 {id:9,emoji:'🧠',name:'El Estratega',type:'Especial',affinity:'strategy',affinityLabel:'Estrategia',power:16,uses:1,attribute:'Intelecto',requiredLevel:70,pro:'+10% de daño durante 3 ataques',contra:'Un solo uso · débil ante Instinto',passive:'strategist',unlocked:true},
 {id:10,emoji:'👑',name:'Presencia dominante',type:'Especial',affinity:'instinct',affinityLabel:'Instinto',power:16,uses:1,attribute:'Carisma',requiredLevel:70,pro:'Reduce 20% el poder rival por 3 turnos',contra:'Un solo uso · débil ante Fuerza',passive:'presence',unlocked:true},
 {id:11,emoji:'🔥',name:'El Ejecutor',type:'Especial',affinity:'force',affinityLabel:'Fuerza',power:19,uses:1,attribute:'Rendimiento',requiredLevel:70,pro:'+20% de daño si tenés ventaja',contra:'Un solo uso · débil ante Guardia',passive:'execution',unlocked:true},
 {id:12,emoji:'🦾',name:'Cuerpo impenetrable',type:'Especial',affinity:'guard',affinityLabel:'Guardia',power:17,uses:1,attribute:'Físico',requiredLevel:70,pro:'Reduce 25% del siguiente daño',contra:'Un solo uso · débil ante Estrategia',passive:'ironbody',unlocked:true},
];
export const minigames=['Memoria de runas','Reflejo relámpago','Cálculo veloz','Foco sostenido','Tiro preciso','Decisión táctica','Secuencia sombra','Reacción dual','Patrón oculto','Pulso estable'];
export const avatarPresets = [
  {id:'shadow',emoji:'🥷',name:'Cazador sombra',colors:['#101d30','#376fb3']},
  {id:'monarch',emoji:'👑',name:'Monarca',colors:['#241b35','#8d62dc']},
  {id:'warrior',emoji:'⚔️',name:'Guerrero',colors:['#2a1719','#c14f55']},
  {id:'mage',emoji:'🔮',name:'Mago táctico',colors:['#17152d','#655ad3']},
  {id:'archer',emoji:'🏹',name:'Explorador',colors:['#132820','#3e9a70']},
  {id:'guardian',emoji:'🛡️',name:'Guardián',colors:['#172431','#397eae']},
  {id:'rogue',emoji:'🗡️',name:'Acechador',colors:['#22252a','#727b86']},
  {id:'strategist',emoji:'♟️',name:'Estratega',colors:['#272113','#b78c3d']},
];

const iq = (id, skill, category, prompt, options) => ({
  id, skill, category, prompt,
  options: options.map(([label, correct = false]) => ({ label, value: correct ? 1 : 0 })),
});

export const intellectRoutes = {
  logic: { label: 'Lógica y patrones', skill: 'Pensamiento crítico', emoji: '🧩' },
  memory: { label: 'Memoria', skill: 'Memoria', emoji: '🧠' },
  focus: { label: 'Atención y foco', skill: 'Foco profundo', emoji: '🎯' },
  planning: { label: 'Planificación y decisiones', skill: 'Planificación', emoji: '🗺️' },
  learning: { label: 'Aprendizaje y adaptación', skill: 'Aprendizaje', emoji: '💡' },
};

export const intellectMemoryStimulus = [
  ['LUNA', '4'], ['RÍO', '7'], ['SOL', '2'], ['NUBE', '9'], ['BOSQUE', '5'], ['FARO','8'], ['ROCA','3'], ['VIENTO','6'],
];

export const intellectCoreQuestions = [
  iq('focus-count', 'Foco profundo', 'Atención', 'En 7·2·7·7·2·1·7·2·2·7, ¿cuántas veces aparece un 7 seguido inmediatamente por un 2?', [['2'], ['3', true], ['4']]),
  iq('focus-match', 'Foco profundo', 'Atención', '¿Cuál cadena coincide exactamente con Q7M2-K9R4-T6?', [['Q7M2-K9R4-TG'], ['Q7M2-K9R4-T6', true], ['Q7N2-K9R4-T6']]),
  iq('critical-sequence', 'Pensamiento crítico', 'Pensamiento crítico', 'Completá la regla: 3 · 8 · 18 · 38 · ?', [['68'], ['76'], ['78', true]]),
  iq('critical-logic', 'Pensamiento crítico', 'Pensamiento crítico', 'Ningún informe aprobado tiene errores críticos. Este informe tiene un error crítico. ¿Qué se deduce necesariamente?', [['No fue aprobado', true], ['Fue revisado'], ['Tiene más de un error']]),
  iq('memory-river', 'Memoria', 'Memoria de trabajo', '¿Qué número acompañaba a FARO?', [['6'], ['8', true], ['3']]),
  iq('memory-sun', 'Memoria', 'Memoria de trabajo', '¿Qué palabra acompañaba al número 3?', [['ROCA', true], ['NUBE'], ['VIENTO']]),
  iq('learning-rule', 'Aprendizaje', 'Aprendizaje', 'Regla nueva: primero duplicá el valor y después restá 3. Si la base es 7, ¿cuál es el resultado?', [['10'], ['11', true], ['17']]),
  iq('learning-feedback', 'Aprendizaje', 'Aprendizaje', 'Dos métodos mejoran un resultado, pero fueron probados con dificultades distintas. ¿Qué comparación permite aprender mejor?', [['Elegir el mayor número final'], ['Repetir ambos bajo condiciones equivalentes y medir el cambio', true], ['Usar el método más nuevo']]),
  iq('planning-order', 'Planificación', 'Planificación', 'B depende de A; D depende de B y C. Si A y C pueden hacerse en paralelo, ¿qué secuencia termina antes?', [['A → B → C → D'], ['A y C → B → D', true], ['D → B → A y C']]),
  iq('planning-time', 'Planificación', 'Planificación', 'Tenés 45 minutos. A dura 20, B 15 y C 10; B debe hacerse antes que C. ¿Qué plan completa las tres?', [['A → C → B'], ['B → A → C', true], ['C → B → A']]),
];

export const intellectAdaptiveQuestions = {
  logic: [
    iq('logic-extra-condition', 'Pensamiento crítico', 'Ruta elegida', 'Si entreno, registro datos. Hoy no registré datos. ¿Qué conclusión es válida?', [['No entrené', true], ['Entrené igual'], ['No se puede saber si registré']]),
    iq('logic-extra-ratio', 'Pensamiento crítico', 'Ruta elegida', 'Una receta usa 2 medidas por cada 5 porciones. ¿Cuántas medidas necesita para 15 porciones?', [['5'], ['6', true], ['7']]),
  ],
  memory: [
    iq('memory-extra-moon', 'Memoria', 'Ruta elegida', '¿Qué número acompañaba a LUNA?', [['2'], ['4', true], ['5']]),
    iq('memory-extra-nine', 'Memoria', 'Ruta elegida', '¿Qué palabra acompañaba al número 9?', [['NUBE', true], ['RÍO'], ['BOSQUE']]),
  ],
  focus: [
    iq('focus-extra-target', 'Foco profundo', 'Ruta elegida', 'En 4 · 9 · 4 · 7 · 1 · 4 · 2, ¿en qué posición aparece el tercer 4?', [['Quinta'], ['Sexta', true], ['Séptima']]),
    iq('focus-extra-difference', 'Foco profundo', 'Ruta elegida', 'Encontrá la cadena diferente.', [['B8R5T2'], ['B8R5T2'], ['B8R6T2', true]]),
  ],
  planning: [
    iq('planning-extra-blocker', 'Planificación', 'Ruta elegida', 'Una tarea importante depende de una respuesta externa. ¿Cuál es el mejor primer paso?', [['Esperar sin hacer nada'], ['Pedir la respuesta y avanzar una parte independiente', true], ['Cancelar el objetivo']]),
    iq('planning-extra-priority', 'Planificación', 'Ruta elegida', 'Tenés una tarea urgente de 10 min y una importante de 40 min. Disponés de 50 min. ¿Qué plan protege ambas?', [['Hacer sólo la importante'], ['Resolver la urgente y bloquear 40 min para la importante', true], ['Alternar cada dos minutos']]),
  ],
  learning: [
    iq('learning-extra-transfer', 'Aprendizaje', 'Ruta elegida', 'Aprendiste que dividir un problema reduce errores. ¿Qué demuestra transferencia?', [['Usarlo sólo en el ejercicio original'], ['Aplicarlo a un proyecto nuevo y comparar el resultado', true], ['Memorizar la frase sin usarla']]),
    iq('learning-extra-recall', 'Aprendizaje', 'Ruta elegida', '¿Qué práctica suele comprobar mejor si entendiste una idea?', [['Releerla muchas veces'], ['Explicarla sin mirar y detectar vacíos', true], ['Subrayar todo el texto']]),
  ],
};

const scenario=(id,attribute,prompt,options)=>({id,attribute,prompt,options:options.map(([label,value])=>({label,value}))});
export const characterEvidenceQuestions=[
  scenario('charisma_conflict','Carisma','Un compañero rechaza tu propuesta delante del grupo. ¿Qué hacés primero?',[["Defiendo mi posición hasta que acepte",0],["Le pido que explique su objeción y reformulo el punto en común",3],["Evito responder y cambio de tema",1],["Le doy la razón aunque no la comparta",1]]),
  scenario('charisma_clarity','Carisma','Tenés que explicar una idea compleja a alguien sin experiencia. ¿Cómo comprobás que se entendió?',[["Uso todos los términos técnicos",0],["La explico con un ejemplo y le pido que la reconstruya con sus palabras",3],["La repito más fuerte",0],["Pregunto solamente si entendió",1]]),
  scenario('charisma_listening','Carisma','En una conversación importante notás que estás preparando tu respuesta mientras la otra persona habla.',[["Interrumpo para no perder mi idea",0],["Anoto una palabra clave y vuelvo a escuchar antes de responder",3],["Asiento aunque no siga el hilo",1],["Cambio a un tema que manejo mejor",0]]),
  scenario('charisma_leadership','Carisma','Un equipo está trabado y hay opiniones enfrentadas.',[["Decido solo para ahorrar tiempo",1],["Sintetizo criterios, asigno un próximo paso verificable y fijo una revisión",3],["Espero que alguien tome el control",0],["Busco que todos estén de acuerdo antes de avanzar",2]]),
  scenario('performance_recovery','Rendimiento','Incumpliste dos días seguidos una tarea importante. ¿Qué hacés?',[["Abandono el plan porque ya falló",0],["Compenso haciendo el triple mañana",1],["Identifico el obstáculo, reduzco el próximo paso y retomo hoy",3],["Espero al lunes para reiniciar",0]]),
  scenario('performance_priority','Rendimiento','Aparecen tres urgencias mientras trabajás en tu prioridad principal.',[["Cambio entre las cuatro tareas",0],["Evalúo impacto y plazo, resuelvo o delego lo crítico y protejo un bloque para la prioridad",3],["Respondo primero lo más reciente",1],["Ignoro todo lo nuevo",1]]),
  scenario('performance_focus','Rendimiento','Durante un bloque de trabajo revisaste el teléfono cinco veces.',[["Confío en tener más voluntad la próxima vez",1],["Alejo el teléfono, bloqueo avisos y reinicio un bloque más corto medible",3],["Sigo trabajando con el teléfono a la vista",0],["Doy el día por perdido",0]]),
  scenario('performance_measure','Rendimiento','Una estrategia se siente productiva, pero no mejora el resultado durante dos semanas.',[["La mantengo porque exige esfuerzo",1],["Defino una métrica, cambio una variable y comparo el siguiente ciclo",3],["Cambio todo el sistema al mismo tiempo",0],["Dejo de medir para evitar presión",0]]),
];

export const sportCatalog = [
  {id:'football',name:'Fútbol',emoji:'⚽',lowerLoad:'high',impact:'high'},
  {id:'basketball',name:'Básquet',emoji:'🏀',lowerLoad:'high',impact:'high'},
  {id:'padel',name:'Pádel',emoji:'🎾',lowerLoad:'moderate',impact:'moderate'},
  {id:'tennis',name:'Tenis',emoji:'🎾',lowerLoad:'moderate',impact:'moderate'},
  {id:'running',name:'Running',emoji:'🏃',lowerLoad:'high',impact:'high'},
  {id:'cycling',name:'Ciclismo',emoji:'🚴',lowerLoad:'moderate',impact:'low'},
  {id:'swimming',name:'Natación',emoji:'🏊',lowerLoad:'low',impact:'low'},
  {id:'combat',name:'Deporte de combate',emoji:'🥊',lowerLoad:'high',impact:'high'},
  {id:'other',name:'Otro deporte',emoji:'🏅',lowerLoad:'moderate',impact:'moderate'},
];
