# Convalidación del RDL 42/2026: actualización del aviso (tema 17)

Fecha: 2026-12-28 · Lote: `lotes/normativa/convalidacion-rdl42.json` (17 entradas, todas `accion: "explicacion"`)

## Fuente comprobada

`curl -sL "https://www.boe.es/diario_boe/xml.php?id=BOE-A-2026-27039"` (consultado el 28-12-2026):

- **BOE-A-2026-27039**: Resolución de 22 de diciembre de 2026, del Congreso de los Diputados, por la que se
  ordena la publicación del Acuerdo de convalidación del Real Decreto-ley 42/2026, de 24 de noviembre
  (modificación del ET y del TREBEP en materia de adaptación y reducción de jornada, permisos por duelo,
  ayuda para morir y nacimiento y cuidado del menor).
- Publicada en el BOE núm. 318, de **24-12-2026**, pág. 176109. Referencia anterior: BOE-A-2026-24700
  («PUBLICA Acuerdo de convalidación del Real Decreto-ley 42/2026»).
- Texto: «De conformidad con lo dispuesto en el artículo 86.2 de la Constitución, la Diputación Permanente
  del Congreso de los Diputados, en su sesión del día de hoy, acordó convalidar el Real Decreto-ley 42/2026,
  de 24 de noviembre […]».

Nota: convalidó la **Diputación Permanente** del Congreso. La redacción propuesta dice «convalidado por el
Congreso de los Diputados», que es correcto (la resolución es «del Congreso de los Diputados»).

## Preguntas afectadas

Búsqueda en el banco completo (`cargarOposicion("aux-admin-zaragoza")`) de cualquier pregunta que mencione
«convalidación» o «42/2026»: solo aparecen las **17** del lote `revision-2026-12.revisado.json` (todas en el
tema 17, en `data/aux-admin-zaragoza.ampliacion.js`). Las demás coincidencias son de la convalidación de
actos (LPAC) o de decretos-leyes autonómicos, sin relación. Ninguna está en el tema 21.

Las 17 llevan el mismo aviso, una sola vez, y nada más en la explicación habla de la convalidación.

## Cambio (idéntico en las 17)

Solo se sustituye el paréntesis del aviso dentro de `exp`:

- **Antes:** `(en vigor desde el 26 de noviembre de 2026 y pendiente de convalidación por el Congreso a 1 de diciembre de 2026)`
- **Ahora:** `(en vigor desde el 26 de noviembre de 2026 y convalidado por el Congreso de los Diputados: Resolución de 22 de diciembre de 2026, BOE de 24 de diciembre de 2026)`

No cambian el enunciado, las opciones, la respuesta, la `fuente` ni el resto de la explicación. `nuevo` solo
trae `exp`. El JSON se generó con un reemplazo literal sobre la `exp` actual de cada pregunta y se comprobó
que el aviso aparecía exactamente una vez y que no queda «pendiente de convalidación».

| # | Pregunta (`q` actual, inicio) | Respuesta (sin cambios) |
|---|---|---|
| 1 | Según el art. 48 a bis) del TREBEP, en caso de fallecimiento del cónyuge… | Diez días hábiles, cualquiera que sea la localidad del suceso |
| 2 | Según el art. 48.f) del TREBEP, la sustitución del tiempo de lactancia… | (igual) |
| 3 | Según el art. 48.i) del TREBEP, para atender el cuidado de un familiar… | (igual) |
| 4 | Según el art. 49.1.a) del TREBEP, en el supuesto de monoparentalidad… | (igual) |
| 5 | Según el art. 49.1.a) del TREBEP, del permiso por nacimiento de cada progenitor… | (igual) |
| 6 | Según el art. 49.1.a) del TREBEP, el permiso por nacimiento del progenitor… | (igual) |
| 7 | Según el art. 49.a) del TREBEP, en los casos de parto prematuro… | (igual) |
| 8 | Según el art. 49.2 del TREBEP, en el supuesto de discapacidad del hijo… | (igual) |
| 9 | Según el art. 49.2 del TREBEP, en el caso del disfrute interrumpido… | (igual) |
| 10 | Según el art. 49.2 del TREBEP, en caso de fallecimiento de la madre biológica… | (igual) |
| 11 | Según el art. 49.2 del TREBEP, durante el disfrute del permiso por nacimiento… | (igual) |
| 12 | Según el art. 49.1.b) del TREBEP, cuando en la adopción o el acogimiento… | (igual) |
| 13 | Según el art. 49.1.c) del TREBEP, el permiso parental para el cuidado… | (igual) |
| 14 | Según el art. 49.1.c) del TREBEP, cuando concurran en ambas personas… | (igual) |
| 15 | Según el art. 49.1.e) del TREBEP, cuando el hijo a cargo afectado… | (igual) |
| 16 | Según el art. 49.1.e) del TREBEP, en los supuestos de especial intensidad… | (igual) |
| 17 | Según el art. 49.e), párrafo primero, del TREBEP, la reducción de jornada… | (igual) |

En cada entrada del JSON, `antes_respuesta` = `ahora_respuesta` (la respuesta correcta actual).

## Simulación

```
node tools/aplicar-cambios.js lotes/normativa/convalidacion-rdl42.json --tipo ley --titulo prueba --simular
```

Resultado: 17 × «✓ explicacion (tema 17)», «--simular: no se ha escrito nada.», código de salida 0.

## Esquema `data/esquemas/aux-admin-zaragoza/t17.js` (no editado)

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
   art. 2: arts. 48 y 49; convalidado por el Congreso: Resolución de 22-dic-2026, BOE de 24-dic-2026).
   La anterior, Ley 4/2026 (DF 11.ª, art. 49.e), en vigor el 23-oct-2026.
```

**Línea 198 (visible en la app)**

Antes:
```
        {t: 'La semana añadida por el RDL 42/2026 (dos en monoparentalidad) vale para hechos causantes desde el 26-nov-2026 y se puede pedir desde el 1-mar-2027. El RDL estaba pendiente de convalidación a 1-dic-2026.', a: 'RDL 42/2026, DT única'},
```
Después:
```
        {t: 'La semana añadida por el RDL 42/2026 (dos en monoparentalidad) vale para hechos causantes desde el 26-nov-2026 y se puede pedir desde el 1-mar-2027. El RDL fue convalidado por el Congreso (Resolución de 22-dic-2026, BOE de 24-dic-2026).', a: 'RDL 42/2026, DT única'},
```

Después de editar: `node tools/validar-esquemas.js`.

## Fuera del alcance (para decidir)

- `data/actualizaciones.js`, entrada `2026-12-01-ley-11`: su `texto` dice «Está pendiente de convalidación
  por el Congreso (plazo hasta el 24-12-2026): si no se convalida, estas preguntas volverán a la redacción
  anterior», y 16 de sus `nota` dicen «(RDL 42/2026, pendiente de convalidación)». Es un registro histórico
  fechado el 1-12-2026 y `aplicar-cambios.js` no lo toca: solo añade una entrada nueva al principio. Al
  aplicar este lote de verdad, la nueva entrada (con `--titulo`/`--texto`) informará de la convalidación.
  Propuesta: `--titulo "Convalidado el Real Decreto-ley 42/2026 (permisos del TREBEP)"`
  `--texto "El Congreso de los Diputados convalidó el Real Decreto-ley 42/2026, de 24 de noviembre (Resolución de 22 de diciembre de 2026, BOE de 24-12-2026). Los cambios en los permisos de los arts. 48 y 49 TREBEP, en vigor desde el 26-11-2026, se mantienen. Solo se actualiza el aviso de las explicaciones; ninguna respuesta cambia."`
- Ese registro guardará las 17 preguntas con `antes` = `ahora` (sin cambio de respuesta).
