# Revisión independiente · cambios normativos de diciembre de 2026

Revisor distinto del redactor. Comprobación hecha el **1-dic-2026** sobre `lotes/normativa/revision-2026-12.json` (17 entradas, todas del tema 17) y su informe `revision-2026-12.md`.

Entregable: `lotes/normativa/revision-2026-12.revisado.json`, con **17 entradas aprobadas, 3 de ellas con cambios** (17.347, 17.361 y 17.395). No añado entradas nuevas: las demás preguntas que he revisado siguen siendo exactas. No he tocado `data/` ni he hecho commit.

Comprobaciones hechas:

- `node tools/aplicar-cambios.js lotes/normativa/revision-2026-12.revisado.json --tipo ley --titulo prueba --simular` localiza las 17 y termina sin errores.
- Lo he aplicado de verdad sobre una copia del repositorio, junto con el cambio del esquema de abajo:
  - `tools/validar.js` da «Todo correcto»;
  - `tools/validar-esquemas.js` da «20 esquema(s) revisados · 0 error(es) · 0 aviso(s) · Todo correcto».

## Fuentes que he descargado

Todo está en `/tmp/claude-0/-home-user-opotest/b89be96f-03bf-5e1f-ba88-44c94e136a9e/scratchpad/rev-ley-dic/boe/`.

- **RDL 42/2026, de 24 de noviembre** (BOE-A-2026-24700), XML del diario. Metadatos:
  - BOE núm. 293, de 25-11-2026, págs. 159883-159904;
  - `fecha_vigencia` 20261126;
  - `estatus_derogacion` N;
  - `<posteriores/>` vacío.
- **Contenido del RDL 42/2026** que afecta al temario:
  - Art. 2.Uno da nueva redacción al art. 48 TREBEP, y art. 2.Dos, al art. 49.
  - Disposición adicional única: «Las referencias normativas y convencionales al permiso por fallecimiento se entenderán referidas al permiso por duelo en caso de fallecimiento, sin alterar el contenido del derecho».
  - Disposición transitoria única: la semana adicional (dos en monoparentalidad) del art. 49.1.a) y b) y 2 «será de aplicación a los hechos causantes producidos a partir de la entrada en vigor de esta norma»; su disfrute «podrá solicitarse a partir del 1 de marzo de 2027».
  - Disposición final 5.ª: «entrará en vigor el día siguiente al de su publicación».
  - El art. 1 (Estatuto de los Trabajadores) y las disposiciones finales 1.ª (Ley 55/2003) y 2.ª (art. 177 LGSS) no tocan normas del temario. Ninguna pregunta del banco las trata.
- **TREBEP consolidado** (BOE-A-2015-11719), bloques `a48` (7 versiones) y `a49` (13 versiones):
  - la última versión de ambos es BOE-A-2026-24700, `fecha_vigencia` 20261126;
  - las anteriores son BOE-A-2024-26693 (a48, en vigor desde el 03-03-2025) y BOE-A-2026-20528 (a49, en vigor desde el 23-10-2026);
  - **he cotejado línea a línea el texto consolidado vigente con el del diario y coinciden**, salvo espacios y comillas.
- **Art. 7 TREBEP** (bloque `a7`): última versión RDL 9/2025. No cambia.
- **Sumarios del BOE del 18-11 al 01-12-2026**: los días 22 y 29 (domingos) la API devuelve 404.
- **RDL 39/2026** (BOE-A-2026-24121) y **RDL 40/2026** (BOE-A-2026-24437): XML del diario, más las resoluciones de convalidación BOE-A-2026-25022 y BOE-A-2026-25023.
- **LCSP consolidada**, bloques `a2-13` (art. 201), `a2-23` (art. 211) y `a2-24` (art. 212).

### Estado de convalidación (a 1-dic-2026)

| RDL | En vigor | Estado |
|---|---|---|
| **42/2026** | 26-11-2026 (DF 5.ª; publicado el 25-11) | **Pendiente.** No hay resolución de convalidación ni de derogación en los sumarios del 25-11 al 01-12; `posteriores` está vacío y `estatus_derogacion` es N. Plazo del art. 86.2 CE («treinta días siguientes a su promulgación»): hasta el **24-12-2026**. |
| **39/2026** | 19-11-2026 (DF 7.ª: «el día siguiente al de su publicación»; BOE núm. 287, de 18-11) | **Convalidado.** Resolución de 26-11-2026 de la Diputación Permanente del Congreso (BOE-A-2026-25022, BOE núm. 296, de 28-11-2026); en `posteriores`: «SE PUBLICA Acuerdo de convalidación, por Resolución de 26 de noviembre de 2026». |
| **40/2026** | 21-11-2026 (DF 3.ª: «el mismo día de su publicación»; BOE núm. 290) | **Convalidado.** Resolución de 26-11-2026 (BOE-A-2026-25023, BOE núm. 296, de 28-11-2026); también consta en `posteriores`. |

Lo que afirma el redactor sobre las fechas y la convalidación es **exacto**.

- **Las 17 entradas dicen en su explicación** «en vigor desde el 26 de noviembre de 2026 y pendiente de convalidación por el Congreso a 1 de diciembre de 2026». Lo mismo vale para las tres que corrijo.
- **Si el RDL 42/2026 no se convalida antes del 24-12-2026, o si se deroga, hay que deshacer las 17 entradas y el cambio del esquema.**
- **Recomiendo programar una comprobación hacia el 28-12-2026**, porque la resolución se publica en el BOE uno o dos días después del acuerdo. Hay que mirar los sumarios y `posteriores` de BOE-A-2026-24700.
- **Si se convalida**, conviene quitar «pendiente de convalidación…» de las 17 explicaciones y del esquema, con una revisión de forma.

### LCSP (RDL 39/2026 y 40/2026)

He comprobado en el consolidado:

- art. 211.1 tiene la nueva letra j) (versión BOE-A-2026-24121, vigencia 19-11-2026), y la letra f) no cambia;
- art. 201 tiene los tres párrafos nuevos sobre igualdad retributiva;
- art. 212.1 tiene el párrafo nuevo.

**Ninguna pregunta queda afectada.** La única que cita el art. 211 LCSP es la **9.107**, que el redactor no listó: la cita hace el art. 76.2 («obligaciones esenciales a los efectos previstos en el artículo 211»). El art. 76.2 no cambia y esa remisión sigue valiendo. No hay ninguna pregunta sobre las DA 59.ª-60.ª.

---

## Veredictos

| # | Pregunta | Acción | Veredicto |
|---|---|---|---|
| 0 | 17.382 · fallecimiento, cónyuge/pareja/1.º consanguinidad | respuesta + enunciado | **Aprobada** |
| 1 | 17.383 · lactancia acumulada | respuesta + enunciado | **Aprobada** |
| 2 | 17.341 · 48.i), enfermedad muy grave | explicación | **Aprobada** |
| 3 | 17.344 · monoparentalidad, 34 semanas | respuesta + enunciado | **Aprobada** |
| 4 | 17.345 · seis semanas obligatorias | enunciado | **Aprobada** |
| 5 | 17.386 · progenitor diferente, 20 semanas | respuesta + enunciado | **Aprobada** |
| 6 | 17.387 · prematuros, 13 semanas | explicación | **Aprobada** |
| 7 | 17.388 · discapacidad, +2 semanas (una cada uno) | respuesta + enunciado | **Aprobada** |
| 8 | 17.389 · preaviso de 15 días | enunciado | **Aprobada** |
| 9 | 17.390 · fallecimiento de la madre | enunciado | **Aprobada** |
| 10 | 17.391 · cursos de formación | enunciado | **Aprobada** |
| 11 | 17.359 · adopción internacional, 2 meses | enunciado | **Aprobada** (cambio de forma, pero correcto: la ley ya no dice «progenitores») |
| 12 | 17.347 · permiso parental, 8 semanas | enunciado | **Aprobada con cambios** (dos distractores) |
| 13 | 17.395 · aplazamiento del permiso parental | enunciado | **Aprobada con cambios** (explicación) |
| 14 | 17.360 · prórroga más allá de la edad | enunciado | **Aprobada** |
| 15 | 17.361 · reparto hasta el 100 % | enunciado | **Aprobada con cambios** (un distractor) |
| 16 | 17.394 · límite de 23 años | explicación | **Aprobada** |

Comprobaciones por programa sobre las 17 (el script está en `…/rev-ley-dic/scripts/comprobar.js`):

- todas se localizan en el banco;
- `antes_respuesta` coincide con la opción marcada hoy, y `ahora_respuesta` con la nueva;
- se conserva el índice de la correcta;
- no hay opciones repetidas;
- ningún enunciado nuevo choca con otro del banco;
- ninguna explicación nombra opciones por su letra (las «letras» que aparecen son del artículo);
- **cada cita entre «» es literal**: o del texto vigente, o de la redacción anterior presentada como tal («Hasta el 25 de noviembre de 2026…», «Antes decía…»).

### Comprobación de fondo de cada entrada

**0 · 17.382.** Art. 48 a bis): «Por fallecimiento del cónyuge, pareja de hecho o familiar dentro del primer grado de consanguinidad, diez días hábiles».

- El enunciado nuevo quita la afinidad. Es imprescindible: el primer grado de afinidad sigue en 3/5.
- La correcta, «Diez días hábiles, cualquiera que sea la localidad», es la única cierta.
- El 3/5, que antes era la correcta, ahora es falso para este grupo.
- 5/10 y 15 días no existen.
- La explicación (inicio en 4 semanas y disfrute discontinuo) es exacta.

**1 · 17.383.** Art. 48 f), párrafo 3.º: «únicamente una vez finalizados los periodos previstos en los ordinales 1.º y 2.º de las letras a) y b) del apartado 1 del artículo 49, incluidas, en su caso, sus ampliaciones».

- La correcta es una paráfrasis fiel.
- Los distractores son falsos:
  - solo durante el descanso obligatorio: no;
  - en cualquier momento antes de los 12 meses: no, porque «únicamente una vez finalizados…»;
  - tras agotar también el ordinal 3.º: no.
- Longitudes 98/101/81/97: la correcta no se delata.

**2 · 17.341.** Es verdad que en la letra i) solo se añade una coma («enfermedad muy grave, y por el plazo»). La cita es literal. La remisión al 49.1.e) es correcta.

**3 · 17.344.** 49.1.a), párrafo 2.º: «treinta y cuatro semanas».

- Los distractores son falsos: 20 es la duración general; 32 es la regla anterior; 38 no existe.
- La explicación de la disposición transitoria es exacta: hechos causantes desde el 26-11-2026; solicitud desde el 1-3-2027.

**4 · 17.345.** El ordinal 1.º se cita literalmente. Es cierto que el tercer tramo pasa de 2 (4) a 3 (6) semanas. «De cada progenitor» es correcto: «El permiso de cada uno de los progenitores por nacimiento se distribuye de la siguiente manera».

**5 · 17.386.** «la madre biológica y el progenitor diferente de la madre biológica tendrán derecho cada uno a un permiso de una duración de veinte semanas». Diecinueve queda como distractor y ahora es falso. La letra c) es ahora el permiso parental.

**6 · 17.387.** El párrafo 3.º del 49.1.a) es idéntico al anterior. La explicación corrige la remisión a la letra c) y avisa del RDL.

- El enunciado sigue diciendo «art. 49.a)» y «para la madre biológica». No lo cambio:
  - la letra sigue siendo a);
  - la ampliación sigue alcanzando al permiso de la madre biológica, así que el enunciado es verdadero;
  - y los fallos que la usuaria tenga guardados van ligados al texto del enunciado.
- Es el mismo criterio que el redactor aplicó a 17.346, 17.392 y 17.393.

**7 · 17.388.** Regla 1.ª del 49.2: «tendrá una duración adicional de dos semanas, una para cada una de las personas progenitoras, adoptantes, acogedores o guardadores».

- La correcta, «Dos semanas en total, una para cada una», es la única cierta.
- La lectura «dos para cada una, cuatro en total» queda como distractor y es falsa.
- El enunciado precisa «cuando hay dos personas progenitoras». Es necesario: con una sola persona progenitora, esta «podrá disfrutar de las ampliaciones completas».
- La explicación dice que la nueva redacción «precisa» el reparto, sin afirmar que antes fuera distinto. Es exacto: el texto anterior ya terminaba con «una para cada uno de los progenitores».

**8 · 17.389.** La regla 3.ª se cita literalmente. Es cierto que antes la regla se repetía en a), b) y c).

**9 · 17.390.** La regla 6.ª se cita literalmente. El fragmento «constituye un derecho individual de cada progenitor sin que pueda transferirse su ejercicio» también es literal del 49.1.a). La nota histórica (a) para la madre, c) para el otro progenitor) es exacta.

**10 · 17.391.** La regla 5.ª se cita literalmente. Es cierto que antes estaba en a), b) y c).

**11 · 17.359.** El 49.1.b) dice ahora «desplazamiento previo de los adoptantes, guardadores o acogedores». Los dos meses con solo retribuciones básicas y el posible inicio 4 semanas antes no cambian. La cita es literal.

**12 · 17.347 → con cambios.** El 49.1.c) reproduce la antigua g) (solo desaparece una coma en el 2.º párrafo).

- El enunciado y la explicación son correctos.
- La correcta tenía 98 caracteres frente a 85, 77 y 57: era claramente la más larga. Como la entrada ya toca la pregunta, alargo dos distractores, que siguen siendo falsos:
  - 0: «Es retribuido y su duración no puede superar ocho semanas, continuas o discontinuas» (falso: no es retribuido);
  - 2: «No tiene carácter retribuido y su duración no puede superar dieciséis semanas, continuas o discontinuas» (falso: el máximo es 8).
- Longitudes ahora: 83/98/103/85. La correcta y su índice (1) no cambian. La explicación ya cubre ambos distractores.

**13 · 17.395 → con cambios.** El fondo es correcto: el 4.º párrafo de la c) es idéntico al de la antigua g).

- La explicación propuesta anidaba paréntesis: «(antes, art. 49.g); el Real Decreto-ley … (en vigor …) cambió la letra sin tocar el texto)». La reescribo con el mismo contenido y la misma cita:
  > El art. 49.1.c), párrafo cuarto, TREBEP dispone que en ese caso la unidad de la administración «podrá aplazar la concesión del permiso por un período razonable, justificándolo por escrito y después de haber ofrecido una alternativa de disfrute más flexible». No permite denegarlo ni reducir su duración, y el aplazamiento exige justificación escrita. Hasta el 25 de noviembre de 2026 el permiso parental era la letra g) del art. 49; el Real Decreto-ley 42/2026, de 24 de noviembre (en vigor desde el 26 de noviembre de 2026 y pendiente de convalidación por el Congreso a 1 de diciembre de 2026), lo ha pasado a la letra c) del apartado 1 sin cambiar el texto de este párrafo.

**14 · 17.360.** El 49.1.e), párrafo 5.º, dice ahora «gran discapacidad o tenga reconocido el grado III de dependencia».

- El enunciado nuevo es fiel.
- La correcta no cambia.
- Los distractores son falsos: extinción a los 26 «en todo caso», 100 % obligatorio para uno solo, excedencia retribuida.

**15 · 17.361 → con cambios.** El enunciado y la explicación son correctos: «entre las dos personas titulares del permiso» es literal.

- La correcta tenía 91 caracteres frente a 82, 78 y 76. Alargo el distractor 0, que sigue siendo falso porque el reparto es simultáneo y el tope es el 100 %: «Hasta el 50 % entre los dos, de forma alterna y por periodos de igual duración para cada uno».
- Longitudes ahora: 92/91/78/76. La correcta y su índice (1) no cambian.

**16 · 17.394.** El límite de 23 años y su cita literal no cambian. Es correcta la actualización «grado III de dependencia», presentada como procedente del RDL 42/2026.

---

## Preguntas sin cambios que he comprobado

He buscado en todo el banco, cargado con `cargarOposicion("aux-admin-zaragoza")`:

- las citas de los arts. 48 y 49;
- el contenido: fallecim-, duelo, lactan-, nacimiento, semanas, monoparental, progenitor, madre biológica, adopci-, acogim-, guarda, cáncer, enfermedad (muy) grave, primer/segundo grado, consanguin-, afinidad, paliativ-, eutanasia, ayuda para morir, permiso parental, cuidado de hijo/menor/familiar, reducción de jornada, cuidado directo, conciliaci-, prematur-, neonato, parto, embaraz-, intransferib-, derecho individual, trans gestante, permiso, licencia, días hábiles;
- las referencias al Estatuto de los Trabajadores, la Ley 55/2003 y la LGSS;
- en la LCSP: 201/211/212, resolución del contrato, medios propios, coedición, igualdad o transparencia retributiva.

También he buscado en los otros bancos, en `data/pendientes/` y en el resto de la app, sin encontrar nada afectado.

**Siguen exactas** (las he comprobado contra el texto vigente del 26-11-2026):

- **Art. 48:**
  - 17.45 y 17.60 (5 y 4 días por accidente o enfermedad graves). Sus distractores siguen siendo falsos, también «Diez días hábiles», y es cierto que la distinción por localidad «sólo opera en el permiso por fallecimiento».
  - 17.46, 17.47, 17.48, 17.49 y 17.50 (los párrafos 1.º y 2.º de f) no cambian), 17.51, 17.52, 17.53, 17.59, 17.61.
  - 17.342 (g).
  - 17.343 (h), párrafo 1.º, sin cambios: la cita es literal.
  - 17.384 (i), párrafo 2.º.
  - 17.385 (m), mismo texto.
- **Art. 49:**
  - 17.54: la rúbrica dice ahora «víctimas del terrorismo»; la paráfrasis vale.
  - 17.346 y 17.392 (d), idénticas.
  - 17.393 (e), párrafo 1.º: la cita «a una reducción de la jornada de trabajo de al menos la mitad… prestando sus servicios» sigue siendo literal, y el «párrafo cuarto» al que remite sigue siendo el de las retribuciones íntegras. El enunciado («siempre que ambas… trabajen») sigue siendo cierto, aunque ahora el permiso también se da en monoparentalidad.
  - Las citas «49.d)» y «49.e)» de 17.346, 17.392, 17.393 y 17.394 (en su enunciado) siguen siendo comprensibles; la letra y el texto no cambian. No las toco.
- **Por contenido:**
  - 17.381 (art. 7: versión del RDL 9/2025, sin cambios; sigue enumerando «del progenitor diferente de la madre biológica»);
  - 17.357 (art. 47.2), 17.348 (art. 50.2), 17.58 (art. 51), 17.62, 17.143, 17.373, 17.398 (DA 16.ª), 17.326, 17.238;
  - tema 18: 18.8, 18.43-18.48, 18.51, 18.221-18.224 y 18.305 (art. 89.4-5 y RD 365/1995);
  - 19.65 (art. 94 LBRL);
  - tema 2: 2.50, 2.212, 2.213, 2.233, 2.234, 2.236, 2.237, 2.301 y 2.307 (Plan de Igualdad);
  - 9.107 (art. 76.2 LCSP, que remite al 211).
- **Tema 21:** ninguna pregunta trata los arts. 48-49 TREBEP ni los preceptos modificados de la LCSP (21.91 es el art. 8 de la LO 3/2007). No hay nada que cambiar.

**No añado entradas.** Ninguna pregunta del banco trata la letra 48 h), párrafo 2.º (cuidados paliativos), la nueva 48 n) (ayuda para morir), los párrafos nuevos del 49.1.e) (varias personas a cargo; nulidad, separación o divorcio), ni la regla suprimida de la «semana dieciséis».

---

## Esquema `data/esquemas/aux-admin-zaragoza/t17.js`: texto final aprobado

**Apruebo sin cambios el diff del redactor.** He comprobado cada línea contra el texto vigente:

- cabecera;
- esencial «20 semanas por progenitor»;
- cifra 20 (34) semanas, art. 49.1.a;
- tabla del art. 48:
  - 10 días para cónyuge, pareja y 1.º de consanguinidad;
  - 3/5 para 1.º de afinidad y 2.º grado;
  - lactancia acumulada tras los ordinales 1.º y 2.º;
- lista del art. 48: 4 semanas y disfrute discontinuo; 48.h párrafo 2.º con cuidados paliativos; 48.n;
- tabla del art. 49.1:
  - a) 20 (34) = 6 + 11 (22) + 3 (6), más hasta 13 semanas por prematuro u hospitalización;
  - b) 20 (34) y 2 meses solo con básicas;
  - c) permiso parental;
  - e) con la monoparentalidad, «grado III de dependencia» y «los dos titulares»;
- reglas del 49.2 (1.ª, 3.ª y 6.ª) y disposición transitoria única;
- trampa nueva. La antigua («segundo grado en la misma localidad: 3 días») ahora sería verdadera y había que sustituirla; la nueva («cónyuge o hijo: 3/5») es falsa y su corrección (10 días; 3/5 para 1.º de afinidad y 2.º grado) es exacta.

El diff se aplica tal cual con `patch -p1` sobre el archivo actual. `validar-esquemas.js` da 0 errores y 0 avisos.

Texto exacto (antes `-`, después `+`; contexto sin signo):

```diff
--- a/data/esquemas/aux-admin-zaragoza/t17.js
+++ b/data/esquemas/aux-admin-zaragoza/t17.js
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

Resumen por línea del archivo actual:

| Línea(s) | Antes | Después |
|---|---|---|
| 3-4 | «Redacción en vigor desde el 23-oct-2026: … La anterior, RDL 9/2025, en vigor el 31-jul-2025.» | «Redacción en vigor desde el 26-nov-2026: última actualización publicada el 25/11/2026 (RDL 42/2026, art. 2: arts. 48 y 49; pendiente de convalidación a 1-dic-2026). La anterior, Ley 4/2026 (DF 11.ª, art. 49.e), en vigor el 23-oct-2026.» |
| 17 | «Nacimiento: `<b>19 semanas</b>`.» | «Nacimiento: `<b>20 semanas</b>` por progenitor.» |
| 48 | `{v: '19 semanas', d: 'Permiso por nacimiento de la madre biológica (32 en monoparentalidad)', a: 'art. 49.a'}` | `{v: '20 semanas', d: 'Permiso por nacimiento de cada progenitor (34 en monoparentalidad)', a: 'art. 49.1.a'}` |
| 168-169 | fallecimiento 3/5 (cónyuge, pareja, 1.º) y 2/4 (2.º) | 10 días hábiles (cónyuge, pareja, 1.º de consanguinidad) y 3/5 (1.º de afinidad o 2.º grado) |
| 172 | «Se puede acumular en jornadas completas.» | «Se puede acumular en jornadas completas, una vez acabados el descanso obligatorio y el acumulado o interrumpido del permiso por nacimiento o adopción.» |
| 178-181 | 2 elementos | 5 elementos: + 48.a bis (4 semanas, discontinuo), + 48.h párrafo 2.º, + 48.n |
| 185-191 | cabecera «Permiso (art. 49)»; filas a), b), c) progenitor distinto, d), e), g) | cabecera «Permiso (art. 49.1)»; filas a) (ambos progenitores, 20/34, 6+11+3), b) 20/34, c) permiso parental, d), e) actualizada |
| 193-194 | «Discapacidad del hijo: +2 semanas para ambos progenitores…» (a: '49.a-c') | reglas comunes del 49.2 (a: '49.2') y nota de la disposición transitoria (a: 'RDL 42/2026, DT única') |
| 242 | trampa «segundo grado … 3 días» | trampa «cónyuge o hijo: 3 días hábiles, 5 en otra localidad» → «10 días hábiles…» (a: '48.a bis') |

`t09.js`, `t18.js` y `t19.js`: sin cambios, igual que propuso el redactor.

## Para quien aplique

1. `node tools/aplicar-cambios.js lotes/normativa/revision-2026-12.revisado.json --tipo ley --titulo "…" --texto "…"`. El `q` de primer nivel es el enunciado actual; si `nuevo` trae `q`, se sustituye.
2. Aplicar el diff del esquema y ejecutar `node tools/validar.js` y `node tools/validar-esquemas.js`.
3. El título y el texto de la entrada de Actualizaciones deben decir que el RDL 42/2026 está **pendiente de convalidación** (plazo: 24-12-2026).
4. Programar la comprobación de la convalidación hacia el 28-12-2026.
