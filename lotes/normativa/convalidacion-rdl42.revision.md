# Revisión independiente · convalidación del RDL 42/2026 (aviso del tema 17)

Revisor distinto del redactor. Comprobación hecha el **28-dic-2026** sobre `lotes/normativa/convalidacion-rdl42.json` (17 entradas, todas `accion: "explicacion"`) y `convalidacion-rdl42.md`.

## Veredicto

**Aprobado con un cambio de redacción en las 17 entradas y en el esquema.** El fondo de la propuesta es correcto: el RDL 42/2026 está convalidado y hay que quitar «pendiente de convalidación». Pero el texto oficial dice que convalidó la **Diputación Permanente** del Congreso. Por eso el aviso lo dice así y da la fecha del acuerdo, 22-12-2026. Antes decía «convalidado por el Congreso de los Diputados: Resolución de 22 de diciembre de 2026».

Lo propuesto no era falso, porque la Diputación Permanente es un órgano del Congreso. Pero en esta oposición el art. 86.2 CE y la Diputación Permanente (art. 78 CE) son materia de examen. La redacción exacta evita que la opositora piense que lo convalidó el Pleno. Además, la propuesta presentaba la «Resolución» como si fuera el acto de convalidación. En realidad, la Resolución solo ordena publicar el acuerdo. También quito los dos puntos del paréntesis.

Entregable: `lotes/normativa/convalidacion-rdl42.revisado.json`, con 17 entradas, todas «aprobada con cambios» por el mismo motivo. No he tocado `data/` ni he hecho commit.

## 1. Fuente (BOE)

`curl -sL "https://www.boe.es/diario_boe/xml.php?id=BOE-A-2026-27039"`: el BOE cortó la conexión TLS dos veces y respondió al tercer intento.

- **Título:** «Resolución de 22 de diciembre de 2026, del Congreso de los Diputados, por la que se ordena la publicación del Acuerdo de convalidación del Real Decreto-ley 42/2026, de 24 de noviembre, […]».
- Departamento: Cortes Generales.
- `fecha_disposicion` 20261222.
- Publicada en el BOE núm. 318, de **24-12-2026**, pág. 176109.
- Referencia anterior: BOE-A-2026-24700 («PUBLICA Acuerdo de convalidación del Real Decreto-ley 42/2026, de 24 de noviembre»).
- **Texto:** «De conformidad con lo dispuesto en el artículo 86.2 de la Constitución, **la Diputación Permanente del Congreso de los Diputados, en su sesión del día de hoy, acordó convalidar** el Real Decreto-ley 42/2026, de 24 de noviembre, […] publicado en el «Boletín Oficial del Estado» número 293, de 25 de noviembre de 2026». Firmada en el «Palacio del Congreso de los Diputados, 22 de diciembre de 2026».

Conclusiones:

- El acuerdo es del **22-12-2026**: «del día de hoy» en una resolución fechada ese día.
- Está dentro del plazo de treinta días del art. 86.2 CE, que vencía el 24-12-2026.
- La `cita`, la `ref`, la `norma` y el `motivo` del lote coinciden con la fuente. El `motivo` ya hablaba de la Diputación Permanente.

## 2. Las 17 entradas

Lo he comparado con el banco actual (`cargarOposicion("aux-admin-zaragoza").data.questions`):

- Cada `q` existe una sola vez, en el tema 17 (índices 341, 344, 345, 347, 359-361, 382, 383, 386-391, 394 y 395).
- El aviso antiguo aparece **exactamente una vez** en cada `exp`.
- La `exp` propuesta es igual a la actual, carácter por carácter, salvo el paréntesis del aviso. Lo he comprobado con un reemplazo literal y una comparación estricta: 17/17.
- `nuevo` solo trae `exp`.
- `antes_respuesta` = `ahora_respuesta` = la opción correcta actual.
- Fuera del aviso, ninguna explicación vuelve a hablar de la convalidación.
- En el contexto de cada pregunta, «convalidado» concuerda con «Real Decreto-ley 42/2026».

He comprobado que no quedan más avisos en el banco:

- `grep -n "pendiente de convalidación" data/*.js data/esquemas/aux-admin-zaragoza/*.js` da 17 líneas en `data/aux-admin-zaragoza.ampliacion.js`, que son las 17 del lote.
- También da 2 líneas en `t17.js` (las del esquema, abajo) y las de `data/actualizaciones.js` (ver «Fuera del alcance»).
- En todo el banco, las únicas preguntas que mencionan «42/2026» o «pendiente de convalidación» son estas 17.

**Aviso final aprobado** (igual en las 17):

- Antes: `(en vigor desde el 26 de noviembre de 2026 y pendiente de convalidación por el Congreso a 1 de diciembre de 2026)`
- Propuesto: `(en vigor desde el 26 de noviembre de 2026 y convalidado por el Congreso de los Diputados: Resolución de 22 de diciembre de 2026, BOE de 24 de diciembre de 2026)`
- **Aprobado:** `(en vigor desde el 26 de noviembre de 2026 y convalidado por la Diputación Permanente del Congreso de los Diputados el 22 de diciembre de 2026, BOE de 24 de diciembre de 2026)`

También cambio el `resumen`, que se ve en Actualizaciones como `nota` de cada pregunta. Ahora dice: «Sin cambio en la respuesta: el Real Decreto-ley 42/2026 (en vigor desde el 26 de noviembre de 2026) fue convalidado por la Diputación Permanente del Congreso de los Diputados el 22 de diciembre de 2026 (BOE de 24 de diciembre de 2026). Se actualiza el aviso de la explicación.»

## 3. Esquema `data/esquemas/aux-admin-zaragoza/t17.js`

El «Antes» del redactor coincide **letra por letra** con el archivo:

- líneas 3-5: comparación estricta de cadenas, `true`;
- línea 198: `true`.

El «Después» es correcto en el fondo. Lo ajusto igual que el aviso.

### Antes/después final aprobado

**Líneas 3-5 (comentario de cabecera)**

Antes:
```
   Redacción en vigor desde el 26-nov-2026: última actualización publicada el 25/11/2026 (RDL 42/2026,
   art. 2: arts. 48 y 49; pendiente de convalidación a 1-dic-2026). La anterior, Ley 4/2026 (DF 11.ª,
   art. 49.e), en vigor el 23-oct-2026.
```
Después:
```
   Redacción en vigor desde el 26-nov-2026: última actualización publicada el 25/11/2026 (RDL 42/2026,
   art. 2: arts. 48 y 49; convalidado por la Diputación Permanente del Congreso el 22-dic-2026, BOE de
   24-dic-2026). La anterior, Ley 4/2026 (DF 11.ª, art. 49.e), en vigor el 23-oct-2026.
```

**Línea 198 (visible en la app)**

Antes:
```
        {t: 'La semana añadida por el RDL 42/2026 (dos en monoparentalidad) vale para hechos causantes desde el 26-nov-2026 y se puede pedir desde el 1-mar-2027. El RDL estaba pendiente de convalidación a 1-dic-2026.', a: 'RDL 42/2026, DT única'},
```
Después:
```
        {t: 'La semana añadida por el RDL 42/2026 (dos en monoparentalidad) vale para hechos causantes desde el 26-nov-2026 y se puede pedir desde el 1-mar-2027. El RDL fue convalidado por la Diputación Permanente del Congreso el 22-dic-2026 (BOE de 24-dic-2026).', a: 'RDL 42/2026, DT única'},
```

## Comprobaciones

- `node tools/aplicar-cambios.js lotes/normativa/convalidacion-rdl42.revisado.json --tipo ley --titulo prueba --simular` da 17 × «✓ explicacion (tema 17)» y «--simular: no se ha escrito nada.», con código de salida 0.
- Lo he aplicado de verdad sobre una copia del repositorio (`git ls-files`, en el scratchpad), junto con el antes/después del esquema:
  - el diff de `ampliacion.js` toca solo 17 líneas `exp`;
  - el de `t17.js` toca solo las 3 líneas de arriba;
  - ya no queda ningún «pendiente de convalidación» en `ampliacion.js` ni en `t17.js`;
  - `tools/validar.js` da «Todo correcto», con la misma salida que el repositorio actual;
  - `tools/validar-esquemas.js` da «20 esquema(s) revisados · 0 error(es) · 0 aviso(s) · Todo correcto».

## Fuera del alcance (para decidir)

- Estoy de acuerdo con el redactor en dejar sin tocar `data/actualizaciones.js` (`2026-12-01-ley-11`, su `texto` y sus 16 `nota` con «pendiente de convalidación»). Es un registro fechado y era exacto en su fecha. La entrada nueva informará de la convalidación.
- Para esa entrada, propongo corregir el `--texto` del redactor así: `--titulo "Convalidado el Real Decreto-ley 42/2026 (permisos del TREBEP)"` `--texto "La Diputación Permanente del Congreso de los Diputados convalidó el 22 de diciembre de 2026 el Real Decreto-ley 42/2026, de 24 de noviembre (BOE de 24-12-2026). Los cambios en los permisos de los arts. 48 y 49 TREBEP, en vigor desde el 26-11-2026, se mantienen. Solo se actualiza el aviso de las explicaciones; ninguna respuesta cambia."`
