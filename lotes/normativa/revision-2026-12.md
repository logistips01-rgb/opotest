# Revisión normativa · diciembre de 2026

Consulta hecha el **1-dic-2026** en la API de legislación consolidada del BOE (todas las versiones de cada bloque), en el texto del diario de cada real decreto-ley y en los sumarios del BOE del 18-11 al 01-12-2026.
Referencia: la **última redacción publicada** (las bases exigen la normativa «vigente en el momento de celebración de los ejercicios», en 2027).

Entregable: `lotes/normativa/revision-2026-12.json` (**17 entradas, todas del tema 17**). `node tools/aplicar-cambios.js lotes/normativa/revision-2026-12.json --tipo ley --titulo prueba --simular` localiza las 17 sin errores; aplicado sobre una copia del repositorio, `tools/validar.js` da «Todo correcto». No se ha tocado `data/` ni se ha hecho commit.

## Resumen

| | Preguntas |
|---|---|
| Revisadas (citan el artículo o tratan su contenido) | 37 que citan los arts. 48-49 TREBEP + 9 por contenido + 14 de LCSP (tema 9, 11 y 21) |
| Siguen bien | 20 de las 37, y todas las de contenido y LCSP |
| Cambia la respuesta | 5 (17.382, 17.383, 17.344, 17.386, 17.388) |
| Cambia el enunciado (respuesta igual) | 9 (17.345, 17.389, 17.390, 17.391, 17.359, 17.347, 17.395, 17.360, 17.361) |
| Cambia solo la explicación | 3 (17.341, 17.387, 17.394) |
| Retirar | 0 |
| Tema 21 | ninguna afectada |

**Las 17 entradas dependen del RDL 42/2026, pendiente de convalidación.** Cada explicación lo dice («en vigor desde el 26 de noviembre de 2026 y pendiente de convalidación por el Congreso a 1 de diciembre de 2026»), igual que se hizo en octubre con el RDL 29/2026. Los cambios de la LCSP no afectan a ninguna pregunta ni esquema.

## Estado de convalidación de cada real decreto-ley

| RDL | BOE | En vigor | Estado a 1-dic-2026 |
|---|---|---|---|
| **42/2026**, de 24 de noviembre (BOE-A-2026-24700) | núm. 293, 25-11-2026 | 26-11-2026 (disp. final 5.ª: «el día siguiente al de su publicación») | **Pendiente.** Metadatos del diario: `estatus_derogacion` N, `<posteriores/>` vacío. La API consolidada (`/id/BOE-A-2026-24700/analisis` y `/metadatos`) responde 404: la norma aún no tiene ficha consolidada propia. Sumarios del 25-11 al 01-12 (el 29, domingo, la API no devuelve sumario): ninguna resolución sobre el RDL 42/2026. Plazo del art. 86.2 CE («treinta días siguientes a su promulgación»): hasta el **24-dic-2026**. |
| **39/2026**, de 17 de noviembre (BOE-A-2026-24121) | núm. 287, 18-11-2026 | 19-11-2026 (disp. final 7.ª) | **Convalidado.** Resolución de 26-11-2026 del Congreso (Diputación Permanente), BOE-A-2026-25022, BOE núm. 296 de 28-11-2026; figura en las referencias posteriores del RDL («SE PUBLICA Acuerdo de convalidación»). |
| **40/2026**, de 20 de noviembre (BOE-A-2026-24437) | núm. 290, 21-11-2026 | 21-11-2026 (disp. final 3.ª: «el mismo día de su publicación») | **Convalidado.** Resolución de 26-11-2026, BOE-A-2026-25023, BOE núm. 296 de 28-11-2026; consta también en `/analisis` de la API consolidada. |

**Si el RDL 42/2026 no se convalida antes del 24-dic-2026 (o se deroga), hay que deshacer las 17 entradas y los cambios del esquema del tema 17.** Conviene programar una comprobación hacia el 26-dic-2026 (sumarios y `referencias posteriores` de BOE-A-2026-24700).

---

## TREBEP (RDLeg 5/2015, BOE-A-2015-11719)

Norma: **RDL 42/2026, art. 2** («Uno. Se da una nueva redacción al artículo 48»; «Dos» reescribe el art. 49). Disposición transitoria única: la semana adicional del permiso por nacimiento o adopción (dos en monoparentalidad) «será de aplicación a los hechos causantes producidos a partir de la entrada en vigor de esta norma» y su disfrute «podrá solicitarse a partir del 1 de marzo de 2027». Disposición adicional única: las referencias al «permiso por fallecimiento» se entienden hechas al «permiso por duelo en caso de fallecimiento» (el texto del art. 48 sigue diciendo «Por fallecimiento»).

### Art. 48 (permisos de los funcionarios)

Antes: versión de la Ley 6/2024 (en vigor 03-03-2025). Ahora: versión BOE-A-2026-24700, `fecha_vigencia` 20261126.

- **Letra a), párrafo tercero (suprimido) → nueva letra a bis): fallecimiento.**
  - Antes: «Cuando se trate de fallecimiento del cónyuge, pareja de hecho o familiar dentro del primer grado de consanguinidad o afinidad, tres días hábiles cuando el suceso se produzca en la misma localidad, y cinco días hábiles, cuando sea en distinta localidad. En el caso de fallecimiento de familiar dentro del segundo grado de consanguinidad o afinidad, el permiso será de dos días hábiles cuando se produzca en la misma localidad y de cuatro días hábiles cuando sea en distinta localidad.»
  - Ahora:
    > «a bis) Por fallecimiento del cónyuge, pareja de hecho o familiar dentro del primer grado de consanguinidad, diez días hábiles. En el caso de fallecimiento de familiar de primer grado de afinidad o de segundo grado de consanguinidad o afinidad, el permiso será de tres días hábiles cuando se produzca en la misma localidad y de cinco días hábiles cuando sea en distinta localidad.
    > El ejercicio del permiso por fallecimiento podrá iniciarse a voluntad del personal funcionario en cualquier momento dentro de las cuatro semanas posteriores a la fecha del fallecimiento.
    > El disfrute de este permiso se podrá realizar también de forma discontinua, siempre que las necesidades del servicio lo permitan, iniciándolo dentro del mismo periodo de referencia de cuatro semanas, a contar desde la fecha del fallecimiento.»
  - En cifras: cónyuge, pareja y 1.º de consanguinidad, de 3/5 a **10 días hábiles** sin distinguir localidad; 1.º de afinidad, igual (3/5); 2.º grado, de 2/4 a **3/5**. Nuevo: inicio dentro de **4 semanas** y disfrute discontinuo.
  - Los dos primeros párrafos de la letra a) (accidente o enfermedad graves: 5 y 4 días hábiles) no cambian.
- **Letra f), párrafo tercero (lactancia acumulada).** Antes: «únicamente a partir de la finalización del permiso por nacimiento, adopción, guarda, acogimiento o del progenitor diferente de la madre biológica respectivo». Ahora:
  > «Esta modalidad se podrá disfrutar únicamente una vez finalizados los periodos previstos en los ordinales 1.º y 2.º de las letras a) y b) del apartado 1 del artículo 49, incluidas, en su caso, sus ampliaciones.»
- **Letra h), párrafo segundo.** Antes: «cuidado directo de un familiar, hasta el segundo grado…». Ahora:
  > «Tendrá el mismo derecho el funcionario que precise encargarse del cuidado directo del cónyuge o pareja de hecho, o de un familiar hasta el segundo grado de consanguinidad o afinidad, incluido el familiar consanguíneo de la pareja de hecho, que por razones de edad, accidente o enfermedad no pueda valerse por sí mismo y que no desempeñe actividad retribuida, así como por requerir cuidados paliativos.»
- **Letra i).** Solo añade una coma: «por razones de enfermedad muy grave, y por el plazo máximo de un mes».
- **Nueva letra n):**
  > «n) El día en el que se practique o autoadministre la prestación de ayuda para morir en los términos establecidos en la Ley Orgánica 3/2021, de 24 de marzo, de regulación de la eutanasia, siempre que la persona funcionaria haya sido designada por esta para acompañarla en dicho momento.»
- Letras b), c), d), e), g), j), k), l) y m): sin cambios.

### Art. 49 (permisos de conciliación, violencia de género o sexual y terrorismo)

Antes: versión de la Ley 4/2026 (en vigor 23-10-2026). Ahora: versión BOE-A-2026-24700, `fecha_vigencia` 20261126. **El artículo se reestructura**: un apartado 1 con las letras a) a f) y un apartado 2 con ocho reglas comunes al permiso por nacimiento y al de adopción. La rúbrica dice ahora «víctimas del terrorismo» (antes «de terrorismo»).

| Antes | Ahora | Cambio de fondo |
|---|---|---|
| a) Nacimiento, madre biológica: 19 semanas (32 monoparental) | **1.a)** Nacimiento, «la madre biológica y el progenitor diferente de la madre biológica tendrán derecho cada uno a un permiso de una duración de veinte semanas»; monoparentalidad «treinta y cuatro semanas» | **19 → 20** y **32 → 34**. Cuidado del menor (ordinal 3.º): «tres semanas, seis en el caso de monoparentalidad» (antes dos y cuatro). 6 semanas obligatorias y 11 (22) hasta los 12 meses, igual. «Este permiso, constituye un derecho individual de cada progenitor». |
| b) Adopción, guarda o acogimiento: 19 (32) | **1.b)** 20 semanas por adoptante, guardador o acogedor; 34 en monoparentalidad | 19 → 20; 32 → 34; cuidado del menor 3 (6). Nuevo párrafo sobre fallecimiento del menor. «desplazamiento previo **de los adoptantes, guardadores o acogedores**» (antes «de los progenitores»); los dos meses con solo retribuciones básicas, igual. |
| c) Progenitor diferente de la madre biológica: 19 (32) | integrado en **1.a)** | La letra c) desaparece como permiso propio. Se suprime la regla de la «semana dieciséis» y la lactancia acumulada. |
| g) Permiso parental | **1.c)** | Mismo texto (8 semanas, no retribuido, hasta 8 años; aplazamiento). |
| d) Violencia de género o sexual | **1.d)** | Sin cambios. |
| e) Hijo con cáncer o enfermedad grave | **1.e)** | Ver abajo. |
| f) Víctimas del terrorismo | **1.f)** | Sin cambios. |
| reglas repetidas en a), b) y c) | **2.** reglas 1.ª a 8.ª | Discapacidad: «tendrá una duración adicional de dos semanas, una para cada una de las personas progenitoras, adoptantes, acogedores o guardadores» (antes: «se ampliará para ambos progenitores en dos semanas más»); con una única persona progenitora, «podrá disfrutar de las ampliaciones completas». Parto o adopción múltiple, igual ampliación por cada hijo distinto del primero. 2.ª: 6 semanas obligatorias. 3.ª: preaviso de 15 días por semanas completas. 4.ª: aplazamiento de las semanas de cuidado del menor. 5.ª: cursos de formación tras el descanso obligatorio. 6.ª: «En caso de fallecimiento de uno de los progenitores, adoptantes, acogedores o guardadores, el otro […] podrá hacer uso de la totalidad o, en su caso, de la parte que reste de permiso». 7.ª: servicio efectivo. 8.ª: reincorporación. |

**Letra e) (ahora 1.e)), cambios:**
- Párrafo primero: «siempre que ambas personas progenitoras […] trabajen, **o cuando exista una única persona progenitora en el supuesto de monoparentalidad**»; «durante la hospitalización **o** tratamiento continuado» (antes «y»); se suprimen «(tumores malignos, melanomas o carcinomas)» y «que implique un ingreso hospitalario de larga duración y». El límite de 23 años y el de 26 con discapacidad del 65 %, igual.
- Párrafo quinto: «gran discapacidad o **tenga reconocido el grado III de dependencia**» (antes «gran discapacidad o gran dependencia»).
- Párrafo sexto: «hasta el máximo de 100% **entre las dos personas titulares del permiso**» (antes «entre los dos progenitores»).
- Párrafos nuevos: «Cuando en una misma unidad familiar exista más de una persona a cargo que cumpla los requisitos […] podrá reconocerse el permiso a ambas personas progenitoras […] siempre que […] el permiso se refiera al cuidado de personas distintas», y el de nulidad, separación, divorcio, extinción de la pareja de hecho o violencia de género (se reconoce a quien conviva con la persona enferma; a falta de acuerdo, a quien tenga la custodia).

### Preguntas que cambian (17)

| Pregunta | Artículo | Acción | Antes → ahora (respuesta) |
|---|---|---|---|
| 17.382 · fallecimiento del cónyuge, pareja o primer grado | 48 a bis) | **respuesta** + enunciado | «Tres días hábiles en la misma localidad y cinco en distinta localidad» → «Diez días hábiles, cualquiera que sea la localidad del suceso». El enunciado ya no puede incluir la afinidad (que sigue en 3/5) y pasa a citar la letra a bis). El 3/5 queda como distractor (es ahora la regla del 1.º de afinidad y del 2.º grado). |
| 17.383 · lactancia acumulada en jornadas completas | 48 f) | **respuesta** | «Solo a partir de la finalización del permiso por nacimiento, adopción o acogimiento» → «Una vez finalizados el descanso obligatorio y el acumulado o interrumpido, incluidas sus ampliaciones». Distractores nuevos para igualar longitud: solo durante el descanso obligatorio; en cualquier momento antes de los doce meses; solo tras agotar también las semanas de cuidado del menor. |
| 17.344 · monoparentalidad | 49.1.a) | **respuesta** | «Treinta y dos semanas» → «Treinta y cuatro semanas» (distractores: veinte, treinta y dos, treinta y ocho). |
| 17.386 · progenitor diferente de la madre biológica | 49.1.a) (antes 49.c)) | **respuesta** | «Diecinueve semanas» → «Veinte semanas» (diecinueve pasa a distractor). |
| 17.388 · discapacidad del hijo | 49.2, regla 1.ª | **respuesta** | «Para ambos progenitores, en dos semanas más» → «Dos semanas en total, una para cada una de las personas progenitoras». El enunciado precisa «cuando hay dos personas progenitoras» (con una sola, las disfruta completas). |
| 17.345 · seis semanas obligatorias | 49.1.a) 1.º | enunciado + explicación | Respuesta igual. «para la madre biológica» → «de cada progenitor»; la explicación daba 2 (4) semanas al tercer tramo. |
| 17.389 · preaviso de 15 días | 49.2, regla 3.ª | enunciado + explicación | Respuesta igual; la explicación decía que la regla se repite en la letra c). |
| 17.390 · fallecimiento de la madre | 49.2, regla 6.ª | enunciado + explicación | Respuesta igual; cita literal anterior y «derecho individual de la madre biológica». |
| 17.391 · cursos de formación | 49.2, regla 5.ª | enunciado + explicación | Respuesta igual; la explicación la atribuía a las letras a), b) y c). |
| 17.359 · adopción internacional, 2 meses | 49.1.b) | enunciado + explicación | Respuesta igual. «de los progenitores» → «de los adoptantes, guardadores o acogedores». **De forma**: el revisor puede descartarla si la considera innecesaria. |
| 17.347 · permiso parental, 8 semanas | 49.1.c) (antes g)) | enunciado + explicación | Respuesta igual; ya no existe la letra g). |
| 17.395 · aplazamiento del permiso parental | 49.1.c) (antes g)) | enunciado + explicación | Respuesta igual; ya no existe la letra g). |
| 17.360 · prórroga más allá de la edad | 49.1.e), párr. 5.º | enunciado + explicación | Respuesta igual. El enunciado decía «redacción vigente desde el 23 de octubre» y «gran dependencia» → «tenga reconocido el grado III de dependencia». |
| 17.361 · reparto hasta el 100 % | 49.1.e), párr. 6.º | enunciado + explicación | Respuesta igual. Ídem; la cita «entre los dos progenitores» → «entre las dos personas titulares del permiso». |
| 17.341 · enfermedad muy grave, 50 % un mes | 48 i) | explicación | Respuesta igual. Cita literal con la coma nueva y remisión al 49.1.e). **Menor.** |
| 17.387 · prematuros, 13 semanas | 49.1.a), párr. 3.º | explicación | Respuesta igual; la explicación remitía al 49.c). |
| 17.394 · límite de 23 años | 49.1.e), párr. 1.º | explicación | Respuesta igual; la explicación presentaba como vigente «gran dependencia». |

En todas se conserva el índice de la opción correcta, también donde cambian las opciones (17.382, 17.383, 17.344, 17.386 y 17.388: índices 0, 1, 3, 0 y 2). Ningún enunciado nuevo coincide con otro del banco; no hay opciones repetidas; ninguna explicación nombra opciones por su letra. Todas las citas entre «» de las explicaciones nuevas son literales del texto consolidado vigente; las que reproducen la redacción anterior se presentan como tal («Hasta el 25 de noviembre de 2026…», «Antes decía…»). En las preguntas cuyas opciones no se tocan (17.347, 17.361, 17.395) la correcta ya era la más larga; no se ha cambiado.

### Preguntas que citan los arts. 48-49 y siguen bien (20)

- **Art. 48:** 17.45 y 17.60 (accidente o enfermedad graves: 5 y 4 días; sus distractores «diez días» o «2/4 según localidad» siguen siendo falsos para este permiso, y «esa distinción sólo opera en el permiso por fallecimiento» sigue siendo cierto), 17.46, 17.47 (b), 17.48 (d), 17.49 y 17.50 (f, párrafos 1.º y 2.º, sin cambios), 17.51 (k), 17.52 (l), 17.53 (j), 17.59 (b y l), 17.61 (k y art. 50), 17.342 (g), 17.343 (h, párrafo primero, sin cambios), 17.384 (i, párrafo segundo), 17.385 (m).
- **Art. 49:** 17.54 (rúbrica; parafrasea «víctimas de terrorismo», correcto), 17.346 y 17.392 (d, sin cambios), 17.393 (e, párrafo primero: la reducción «de al menos la mitad» con retribuciones íntegras sigue igual; el «párrafo cuarto» que cita sigue siendo el mismo).
- Aviso de forma: 17.346, 17.392 y 17.393 citan «art. 49.d)» y «art. 49.e)»; ahora son 49.1.d) y 49.1.e). La letra y el texto no cambian, así que no se tocan.

### Revisadas por contenido, sin cambios

17.381 (art. 7 TREBEP: personal laboral y permisos de nacimiento, adopción, progenitor diferente, lactancia y parental; el art. 7 no se ha modificado y conserva esa enumeración), 17.357 (art. 47.2), 17.326 (art. 15), 17.238 (art. 82.1), 18.8, 18.221 y 18.305 (art. 89.4, excedencia por cuidado de hijos), 19.65 (art. 94 LBRL) y 2.212 (Directiva 2019/1158 en el II Plan de Igualdad). No hay ninguna pregunta sobre la letra 48 h) párrafo segundo, la nueva 48 n), la regla de la «semana dieciséis» suprimida ni los párrafos nuevos del 49.1.e).

## LCSP (Ley 9/2017, BOE-A-2017-12902)

Bloques consultados: `a2-13` (art. 201), `a2-23` (art. 211), `a2-24` (art. 212), `da-59` y `da-60` (en esta norma los identificadores de bloque no son `a201`, etc.; se han sacado del índice).

### Art. 201: obligaciones en materia medioambiental, social o laboral
- Norma: RDL 39/2026, disposición final 2.ª, uno. En vigor el 19-11-2026. **Convalidado** (BOE 28-11-2026).
- Antes: tres párrafos (obligaciones del anexo V, comprobación durante la licitación, penalidades del art. 192).
- Ahora, se añaden al final:
  > «En particular, los órganos de contratación garantizarán que, durante la ejecución de los contratos y concesiones públicos, los contratistas y subcontratistas cumplan las obligaciones relacionadas con el principio de igualdad de retribución entre mujeres y hombres por un mismo trabajo o un trabajo de igual valor, incluidas las obligaciones de transparencia retributiva que les resulten aplicables.
  > A tal efecto, los pliegos de cláusulas administrativas particulares establecerán previsiones destinadas a garantizar el cumplimiento de dichas obligaciones y preverán penalidades proporcionadas a la naturaleza y gravedad de los incumplimientos, de conformidad con lo dispuesto en esta ley.
  > Cuando los incumplimientos revistan especial gravedad o sean reiterados, podrá procederse a la resolución del contrato en los términos previstos en el artículo 211.1.»

### Art. 211.1: causas de resolución, nueva letra j)
- Norma: RDL 39/2026, disposición final 2.ª, dos. En vigor el 19-11-2026. Convalidado.
- Antes: letras a) a i).
- Ahora, se añade:
  > «j) El incumplimiento grave de las obligaciones relacionadas con el principio de igualdad de retribución entre mujeres y hombres por un mismo trabajo o un trabajo de igual valor, durante la ejecución del contrato, cuando concurra alguna de las siguientes circunstancias:
  > a) Que se haya acreditado, mediante resolución administrativa o judicial firme, la existencia de discriminación retributiva por razón de sexo que afecte a las personas trabajadoras que participen en la ejecución del contrato.
  > b) Que se haya producido un incumplimiento reiterado de las obligaciones de transparencia retributiva exigibles al contratista, previamente constatado y requerido de subsanación por el órgano de contratación, sin que se haya procedido a su cumplimiento en el plazo establecido.
  > La resolución del contrato exigirá, en todo caso, la previa audiencia del contratista y la valoración de la gravedad del incumplimiento, su persistencia, el número de personas trabajadoras afectadas y las medidas adoptadas para corregirlo.»
- El apartado 2 no cambia.

### Art. 212.1: procedimiento de resolución, párrafo nuevo
- Norma: RDL 39/2026, disposición final 2.ª, tres. En vigor el 19-11-2026. Convalidado.
- Se añade tras el párrafo primero:
  > «En los supuestos previstos en la letra j) del artículo 211.1, el procedimiento de resolución del contrato podrá iniciarse de oficio por el órgano de contratación o a instancia de la representación legal de las personas trabajadoras de la empresa contratista. En todo caso, deberá darse audiencia a dicha representación con carácter previo a la adopción de la resolución correspondiente.»

### Disposiciones adicionales 59.ª y 60.ª (nuevas)
- Norma: RDL 40/2026, art. 25.1 y 25.2. En vigor el 21-11-2026. **Convalidado** (BOE 28-11-2026).
- DA 59.ª, «Medios Propios del Sistema Español de Ciencia, Tecnología e Innovación»: los agentes financiadores y ejecutores del sector público estatal del sistema serán medios propios personificados de la AGE «siempre que cumplan los requisitos regulados en el artículo 32»; los OPIs y equivalentes autonómicos, exentos de garantías, clasificación y solvencia en contratos de servicios de investigación y asistencia técnica.
- DA 60.ª, «Contratos de coedición en el ámbito del Sistema Español de Ciencia, Tecnología e Innovación»: «tendrán la consideración de negocios jurídicos excluidos del ámbito de aplicación de esta ley».
- Nota: en el índice consolidado no hay DA 58.ª (hay dos «quincuagésima séptima», una con «[sic]»).

### Preguntas revisadas (LCSP): ninguna cambia
- Ninguna pregunta cita los arts. 201, 211 o 212 LCSP ni las DA 59.ª-60.ª, ni trata la resolución del contrato, la igualdad retributiva o la coedición. Coincidencias de «211/212/201» en el tema 13 son del TRLRHL.
- Revisadas por contenido: 9.33 (DA 2.ª y 3.ª como régimen local), 9.88 (art. 63.6, encargos a medios propios), 9.142 (art. 109.2, penalidades sobre la garantía), 9.160 (art. 130.1, subrogación y convenio colectivo), 9.169 (art. 8, I+D), 9.197 (art. 31.1), 9.198 (art. 32.6.c), 11.297 (art. 294.c, rescate); tema 21: 21.13, 21.32, 21.33, 21.34, 21.85 y 21.94 (otras disposiciones de la LCSP). Siguen bien.
- Los arts. 201-212 y las DA 59.ª-60.ª quedan fuera del epígrafe del tema 9 («delimitación de los tipos contractuales. Competencias […]. Normas específicas […] en las Entidades Locales») y del esquema `t09.js` (arts. 12-18 y DA 2.ª-3.ª). No se propone añadir nada.
- Al margen: el RDL 40/2026 modifica también la Ley 53/1984 de incompatibilidades (arts. 4, 16.3 y 19.b). No está en el temario ni hay preguntas sobre esos artículos (la 19.291 solo cita la ley por remisión del art. 145 TRRL).

## Tema 21 (exámenes oficiales)

Ninguna pregunta del tema 21 trata los arts. 48-49 TREBEP ni los arts. 201, 211, 212 o las DA 59.ª-60.ª LCSP. No se propone ningún cambio.

## Esquemas

- **`data/esquemas/aux-admin-zaragoza/t17.js`: hay que cambiarlo** (texto exacto abajo). Aplicado sobre una copia del repositorio, `node tools/validar-esquemas.js` da «Todo correcto» (20 esquemas, 0 errores, 0 avisos). Mientras el RDL 42/2026 no se convalide, el esquema lo dice en la cabecera y en la lista del art. 49.
- `t09.js`, `t11.js`, `t18.js`, `t19.js`: sin cambios (no tratan estos preceptos; buscado «fallecim», «semanas», «lactancia», «progenitor», «resolución», «penalidad», «medios propios», etc.).

Cambios propuestos en `t17.js` (líneas del archivo actual: 3-4, 17, 48, 168-169, 172, 178-181, 185-191, 193-194 y 242):

```diff
@@ -1,7 +1,8 @@
 /* Esquema · Auxiliar Administrativo · Tema 17
    Fuente única: TREBEP (RDLeg 5/2015), texto consolidado BOE-A-2015-11719, arts. 8-54.
-   Redacción en vigor desde el 23-oct-2026: última actualización publicada el 03/10/2026 (Ley 4/2026,
-   DF 11.ª: dos párrafos nuevos en el art. 49.e). La anterior, RDL 9/2025, en vigor el 31-jul-2025.
+   Redacción en vigor desde el 26-nov-2026: última actualización publicada el 25/11/2026 (RDL 42/2026,
+   art. 2: arts. 48 y 49; pendiente de convalidación a 1-dic-2026). La anterior, Ley 4/2026 (DF 11.ª,
+   art. 49.e), en vigor el 23-oct-2026.
    Formato: ver data/esquemas/FORMATO.md */
 registerEsquema('aux-admin-zaragoza', 17, {
   titulo: 'Empleados públicos (I): clases, derechos y deberes',
@@ -14,7 +15,7 @@
     {t: 'Las funciones que implican <b>potestades públicas</b> o la salvaguardia de los intereses generales corresponden <b>exclusivamente a los funcionarios</b>.', a: 'art. 9.2'},
     {t: 'Interinos: cuatro supuestos. Vacante, <b>máximo 3 años</b>; exceso o acumulación de tareas, <b>9 meses dentro de 18</b>.', a: 'art. 10.1'},
     {t: 'Retribuciones <b>básicas</b>: solo sueldo y trienios. <b>Complementarias</b>: puesto, carrera, desempeño y servicios extraordinarios. <b>Dos pagas extraordinarias</b> al año.', a: 'arts. 22-24'},
-    {t: 'Vacaciones: <b>22 días hábiles</b> (el sábado no es hábil). Asuntos particulares: <b>6 días</b>. Nacimiento: <b>19 semanas</b>.', a: 'arts. 48-50'}
+    {t: 'Vacaciones: <b>22 días hábiles</b> (el sábado no es hábil). Asuntos particulares: <b>6 días</b>. Nacimiento: <b>20 semanas</b> por progenitor.', a: 'arts. 48-50'}
   ],
 
   mapa: [
@@ -45,7 +46,7 @@
     {v: '22 días hábiles', d: 'Vacaciones anuales retribuidas', a: 'art. 50.1'},
     {v: '6 días', d: 'Permiso por asuntos particulares, al año', a: 'art. 48.k'},
     {v: '15 días', d: 'Permiso por matrimonio o pareja de hecho', a: 'art. 48.l'},
-    {v: '19 semanas', d: 'Permiso por nacimiento de la madre biológica (32 en monoparentalidad)', a: 'art. 49.a'}
+    {v: '20 semanas', d: 'Permiso por nacimiento de cada progenitor (34 en monoparentalidad)', a: 'art. 49.1.a'}
   ],
 
   secciones: [
@@ -165,33 +166,36 @@
       {tipo: 'tabla', cab: ['Motivo', 'Duración'], filas: [
         ['Accidente o enfermedad graves, hospitalización o intervención con reposo domiciliario: cónyuge, pareja de hecho, primer grado o conviviente que necesite cuidado', '<b>5 días hábiles</b>'],
         ['Lo mismo, familiar de <b>segundo grado</b>', '<b>4 días hábiles</b>'],
-        ['Fallecimiento de cónyuge, pareja de hecho o primer grado', '<b>3 días hábiles</b> en la misma localidad; <b>5</b> en otra'],
-        ['Fallecimiento de familiar de segundo grado', '<b>2 días hábiles</b> en la misma localidad; <b>4</b> en otra'],
+        ['Fallecimiento de cónyuge, pareja de hecho o familiar de primer grado de consanguinidad', '<b>10 días hábiles</b>'],
+        ['Fallecimiento de familiar de primer grado de afinidad o de segundo grado', '<b>3 días hábiles</b> en la misma localidad; <b>5</b> en otra'],
         ['Traslado de domicilio sin cambio de residencia', '1 día'],
         ['Exámenes finales y pruebas definitivas de aptitud', 'Los días de su celebración'],
-        ['Lactancia de hijo menor de 12 meses', '1 hora de ausencia (divisible en dos fracciones) o reducción de jornada equivalente. Se puede acumular en jornadas completas.'],
+        ['Lactancia de hijo menor de 12 meses', '1 hora de ausencia (divisible en dos fracciones) o reducción de jornada equivalente. Se puede acumular en jornadas completas, una vez acabados el descanso obligatorio y el acumulado o interrumpido del permiso por nacimiento o adopción.'],
         ['Hijo prematuro u hospitalizado tras el parto', 'Hasta 2 horas diarias retribuidas, más reducción de hasta 2 horas con descuento'],
         ['Familiar de primer grado con enfermedad muy grave', 'Reducción de hasta el <b>50 %</b>, <b>retribuida</b>, máximo <b>1 mes</b>'],
         ['Asuntos particulares', '<b>6 días</b> al año'],
         ['Matrimonio o pareja de hecho', '<b>15 días</b>']
       ]},
       {tipo: 'lista', items: [
+        {t: 'Fallecimiento: se puede empezar en cualquier momento de las <b>4 semanas</b> siguientes y, si el servicio lo permite, disfrutar de forma discontinua.', a: '48.a bis'},
         {t: 'Guarda legal de menor de <b>12 años</b>, mayor que requiera especial dedicación o persona con discapacidad sin actividad retribuida: reducción de jornada <b>con</b> disminución de retribuciones.', a: '48.h'},
-        {t: 'También por tiempo indispensable: deber inexcusable, exámenes prenatales y preparación al parto, actos preparatorios de la donación de órganos.', a: '48.e, j y m'}
+        {t: 'Mismo derecho para cuidar al cónyuge o pareja de hecho, o a un familiar hasta el segundo grado (incluido el consanguíneo de la pareja de hecho), que no pueda valerse por sí mismo y no tenga actividad retribuida, así como por requerir <b>cuidados paliativos</b>.', a: '48.h'},
+        {t: 'También por tiempo indispensable: deber inexcusable, exámenes prenatales y preparación al parto, actos preparatorios de la donación de órganos.', a: '48.e, j y m'},
+        {t: 'El día en que se practique o autoadministre la <b>prestación de ayuda para morir</b>, si la persona funcionaria ha sido designada para acompañarla.', a: '48.n'}
       ]}
     ]},
 
     {titulo: 'Conciliación, jornada y vacaciones', a: 'arts. 47, 47 bis, 49 y 50', bloques: [
-      {tipo: 'tabla', cab: ['Permiso (art. 49)', 'Regla'], filas: [
-        ['a) Nacimiento, madre biológica', '<b>19 semanas</b> (32 si monoparental). <b>6 semanas</b> obligatorias e ininterrumpidas tras el parto. Prematuro u hospitalizado: + hasta 13 semanas.'],
-        ['b) Adopción, guarda o acogimiento', '19 semanas por adoptante (32 si monoparental). Internacional: además hasta <b>2 meses</b> solo con básicas; puede empezar hasta 4 semanas antes.'],
-        ['c) Progenitor distinto de la madre biológica', '<b>19 semanas</b> (32 si monoparental).'],
+      {tipo: 'tabla', cab: ['Permiso (art. 49.1)', 'Regla'], filas: [
+        ['a) Nacimiento: madre biológica y otro progenitor', '<b>20 semanas</b> cada uno (34 si monoparental): <b>6</b> obligatorias e ininterrumpidas tras el parto; 11 (22) hasta los 12 meses; <b>3</b> (6) de cuidado del menor hasta los 8 años. Prematuro u hospitalizado: + hasta 13 semanas.'],
+        ['b) Adopción, guarda o acogimiento', '20 semanas por adoptante (34 si monoparental). Internacional: además hasta <b>2 meses</b> solo con básicas; puede empezar hasta 4 semanas antes.'],
+        ['c) Permiso parental', '<b>No retribuido</b>, hasta <b>8 semanas</b>, hasta que el menor cumpla 8 años. Preaviso de 15 días.'],
         ['d) Violencia de género o sexual', 'Faltas justificadas. Reducción o reordenación de jornada; retribución íntegra si reduce <b>un tercio o menos</b>.'],
-        ['e) Hijo con cáncer o enfermedad grave', 'Si trabajan ambos progenitores: reducción de <b>al menos la mitad</b> con retribución íntegra, hasta los <b>23 años</b> (26 con discapacidad de al menos el 65 % acreditada antes de los 23).<br>Desde el 23-oct-2026 (Ley 4/2026): con <b>gran discapacidad o gran dependencia</b>, excepcionalmente, puede prorrogarse <b>más allá de esos límites de edad</b>, y ambos progenitores pueden repartirse la reducción hasta el <b>100 %</b>.'],
-        ['g) Permiso parental', '<b>No retribuido</b>, hasta <b>8 semanas</b>, hasta que el menor cumpla 8 años. Preaviso de 15 días.']
+        ['e) Hijo con cáncer o enfermedad grave', 'Si trabajan ambos progenitores, o en monoparentalidad: reducción de <b>al menos la mitad</b> con retribución íntegra, hasta los <b>23 años</b> (26 con discapacidad de al menos el 65 % acreditada antes de los 23).<br>Con <b>gran discapacidad o grado III de dependencia</b>, excepcionalmente, puede prorrogarse <b>más allá de esos límites de edad</b>, y los dos titulares pueden repartirse la reducción hasta el <b>100 %</b> (Ley 4/2026, retocada por el RDL 42/2026).']
       ]},
       {tipo: 'lista', items: [
-        {t: 'Discapacidad del hijo: <b>+2 semanas</b> para ambos progenitores. Parto o adopción múltiple: +1 semana por hijo a partir del segundo, para cada uno.', a: '49.a-c'},
+        {t: 'Reglas comunes de nacimiento y adopción: discapacidad del hijo, <b>+2 semanas</b>, una para cada progenitor (las dos si solo hay uno); lo mismo por cada hijo a partir del segundo en el parto o la adopción múltiple. Disfrute interrumpido: preaviso de 15 días y por semanas completas. Si fallece un progenitor, el otro puede usar la totalidad o lo que reste.', a: '49.2'},
+        {t: 'La semana añadida por el RDL 42/2026 (dos en monoparentalidad) vale para hechos causantes desde el 26-nov-2026 y se puede pedir desde el 1-mar-2027. El RDL estaba pendiente de convalidación a 1-dic-2026.', a: 'RDL 42/2026, DT única'},
         {t: 'Jornada general y especiales: la fija cada Administración, a tiempo completo o parcial. Flexibilidad horaria para quien tenga hijos <b>menores de 12 años</b> o necesidades de cuidado de hijos mayores, cónyuge o pareja, familiares hasta el segundo grado o convivientes que no puedan valerse.', a: '47'},
         {t: 'Teletrabajo: autorizado expresamente, compatible con la modalidad presencial, <b>voluntario y reversible</b> salvo excepción justificada. La Administración da los medios.', a: '47 bis'}
       ]},
@@ -239,7 +243,7 @@
     {x: 'Haber sido eventual puntúa como mérito para acceder', ok: 'Nunca es mérito para el acceso ni para la promoción interna.', a: '12.4'},
     {x: 'Todo empleado público tiene derecho a la inamovilidad', ok: 'Es la inamovilidad en la condición de funcionario de carrera.', a: '14.a'},
     {x: 'Las retribuciones básicas incluyen complementos', ok: 'Solo sueldo y trienios.', a: '23'},
-    {x: 'Fallecimiento de un familiar de segundo grado en la misma localidad: 3 días', ok: '2 días hábiles (4 en otra localidad). Los 3 y 5 días son para cónyuge, pareja o primer grado.', a: '48.a'},
+    {x: 'Fallecimiento del cónyuge o de un hijo: 3 días hábiles, 5 si es en otra localidad', ok: '10 días hábiles, sin distinguir localidad. Los 3 y 5 días son para el primer grado de afinidad y el segundo grado.', a: '48.a bis'},
     {x: 'Enfermedad muy grave de familiar de primer grado: reducción sin sueldo durante 3 meses', ok: 'Hasta el 50 %, retribuida, máximo 1 mes.', a: '48.i'},
     {x: 'Las vacaciones son 22 días naturales', ok: '22 días hábiles; el sábado no cuenta como hábil.', a: '50.1'},
     {x: 'Descontar la jornada no trabajada es una sanción', ok: 'Es una deducción proporcional sin carácter sancionador.', a: '30.1'},
```

Detalle por línea (antes → después):

- **3-4 (cabecera):** «Redacción en vigor desde el 23-oct-2026 … La anterior, RDL 9/2025, en vigor el 31-jul-2025.» → «Redacción en vigor desde el 26-nov-2026: última actualización publicada el 25/11/2026 (RDL 42/2026, art. 2: arts. 48 y 49; pendiente de convalidación a 1-dic-2026). La anterior, Ley 4/2026 (DF 11.ª, art. 49.e), en vigor el 23-oct-2026.»
- **17 (esencial):** «Nacimiento: <b>19 semanas</b>.» → «Nacimiento: <b>20 semanas</b> por progenitor.»
- **48 (cifras):** `{v: '19 semanas', d: 'Permiso por nacimiento de la madre biológica (32 en monoparentalidad)', a: 'art. 49.a'}` → `{v: '20 semanas', d: 'Permiso por nacimiento de cada progenitor (34 en monoparentalidad)', a: 'art. 49.1.a'}`
- **168-169 (tabla del art. 48):** filas de fallecimiento 3/5 y 2/4 → «Fallecimiento de cónyuge, pareja de hecho o familiar de primer grado de consanguinidad: <b>10 días hábiles</b>» y «Fallecimiento de familiar de primer grado de afinidad o de segundo grado: <b>3 días hábiles</b> en la misma localidad; <b>5</b> en otra».
- **172 (lactancia):** se añade «, una vez acabados el descanso obligatorio y el acumulado o interrumpido del permiso por nacimiento o adopción».
- **178-181 (lista del art. 48):** se añaden tres textos: plazo de 4 semanas y disfrute discontinuo del permiso por fallecimiento (48.a bis); 48.h párrafo segundo (cónyuge o pareja, consanguíneo de la pareja, cuidados paliativos); 48.n (ayuda para morir).
- **185-191 (tabla del art. 49):** cabecera «Permiso (art. 49.1)»; a) «Nacimiento: madre biológica y otro progenitor», 20 semanas (34), 6 + 11 (22) + 3 (6); b) 20 (34); desaparece la fila «c) Progenitor distinto…»; «g) Permiso parental» pasa a «c)»; e) incluye la monoparentalidad, «grado III de dependencia» y «los dos titulares».
- **193-194 (lista del art. 49):** «Discapacidad del hijo: +2 semanas para ambos progenitores…» (a: '49.a-c') → reglas comunes del art. 49.2 (+2 semanas, una para cada progenitor; las dos si solo hay uno; preaviso de 15 días; fallecimiento de un progenitor) y un texto nuevo con la disposición transitoria (hechos causantes desde el 26-nov-2026; solicitud desde el 1-mar-2027; RDL pendiente de convalidación a 1-dic-2026).
- **242 (trampa):** `{x: 'Fallecimiento de un familiar de segundo grado en la misma localidad: 3 días', …}` ya no es falsa (ahora son 3). Se sustituye por `{x: 'Fallecimiento del cónyuge o de un hijo: 3 días hábiles, 5 si es en otra localidad', ok: '10 días hábiles, sin distinguir localidad. Los 3 y 5 días son para el primer grado de afinidad y el segundo grado.', a: '48.a bis'}`.

## Cómo se ha buscado

- Banco cargado como lo carga la app: `cargarOposicion("aux-admin-zaragoza")`.
- Primero, todas las preguntas que citan los arts. 48 o 49 TREBEP (37, todas del tema 17; coinciden con las del informe `vigilar-dic`), y las que citan los arts. 201, 211, 212 o las DA 59.ª-60.ª LCSP (ninguna).
- Después, búsqueda en enunciado, opciones, explicación y fuente de todo el banco: «fallecimiento», «duelo», «lactancia», «semanas», «monoparental», «progenitor», «madre biológica», «adopción», «acogimiento», «guarda», «cáncer», «enfermedad grave», «paliativ», «eutanasia», «ayuda para morir», «permiso parental», «terroris», «asuntos particulares», «reducción de jornada», «cuidado directo», «conciliación»; y «resolución del contrato», «causas de resolución», «igualdad retributiva», «transparencia retributiva», «medios propios», «encargos», «coedición», «investigación», «disposición adicional», «penalidades», «salarios», «convenio colectivo», «53/1984».
- Cada coincidencia se ha revisado a mano contra el texto del BOE. Las citas de las explicaciones nuevas se han comprobado por programa contra las versiones descargadas.
- Archivos de trabajo (textos del BOE, sumarios, generador y comprobador): `/tmp/claude-0/-home-user-opotest/b89be96f-03bf-5e1f-ba88-44c94e136a9e/scratchpad/ley-dic/`.
