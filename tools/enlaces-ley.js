#!/usr/bin/env node
/* =======================================================
   Genera data/enlaces-ley.js: el mapa que usa el botón «Consultar la ley»
   de los tests para abrir el punto exacto de la norma que cita cada
   pregunta en su campo «fuente».

   Uso: node tools/enlaces-ley.js                  (descarga las anclas del BOE)
        node tools/enlaces-ley.js --sin-descargar  (reutiliza las anclas ya
          guardadas en data/enlaces-ley.js; sirve para cambiar alias, URL o
          fragmentos sin volver a descargar)

   - Normas: tools/normas-vigiladas.json + tools/enlaces-extra.json.
   - Para las que tienen texto consolidado en el BOE descarga el índice
     de bloques y anota el ancla de cada artículo y disposición
     (p. ej. «Artículo 152.» -> #a1-64 en la LCSP: las anclas del BOE no
     siguen la numeración, por eso hay que leerlas de la página).
   - Hay que volver a ejecutarlo si se añade una norma o si el BOE cambia
     la estructura de una ley (lo comprueba la revisión mensual).
   ======================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');

const vigiladas = require('./normas-vigiladas.json').normas;
const extra = require('./enlaces-extra.json');

/* Índice de bloques del texto consolidado (API de datos abiertos del BOE):
   cada bloque trae su id, que es el ancla de act.php, y su título
   («Artículo 152. Decisión de no adjudicar…»). curl en vez de fetch: respeta
   el proxy del entorno. El BOE corta a veces la conexión, así que se
   reintenta, y lo descargado se guarda en una caché temporal para no
   repetirlo si hay que volver a lanzar el script. */
const os = require('os');
const CACHE = path.join(os.tmpdir(), 'almitest-indices-boe');
const INTENTOS = parseInt(process.env.INTENTOS || '40', 10);

function curl(url, json){
  const args = ['-sS', '-L', '-m', '90'];
  if(json) args.push('-H', 'Accept: application/json');
  return execFileSync('curl', args.concat(url), {encoding: 'utf8', maxBuffer: 128*1024*1024, stdio: ['ignore', 'pipe', 'ignore']});
}

/* Bloques {id, titulo} de una norma consolidada. Prueba primero el índice
   de la API (ligero) y, si falla, la página act.php completa, alternando. */
function indice(id){
  fs.mkdirSync(CACHE, {recursive: true});
  const f = path.join(CACHE, id + '.json');
  if(fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  for(let i = 0; i < INTENTOS; i++){
    try{
      let bloques;
      if(i % 2 === 0){
        const txt = curl(`https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/${id}/texto/indice`, true);
        bloques = JSON.parse(txt).data.bloque.map(b=>({id: b.id, titulo: b.titulo}));
      } else {
        const html = curl(`https://www.boe.es/buscar/act.php?id=${id}`, false);
        if(!html.includes('class="bloque"')) throw new Error('página incompleta');
        bloques = [];
        for(const trozo of html.split('<div class="bloque" id="').slice(1)){
          const h = trozo.match(/<h5 class="articulo">([^<]+)<\/h5>/);
          if(h) bloques.push({id: trozo.slice(0, trozo.indexOf('"')), titulo: h[1].replace(/&nbsp;/g, ' ')});
        }
        if(!html.includes('</html>')) throw new Error('página cortada');
      }
      if(!bloques.length) throw new Error('sin bloques');
      fs.writeFileSync(f, JSON.stringify(bloques));
      return bloques;
    }catch(e){ execFileSync('sleep', ['4']); }
  }
  throw new Error(`sin respuesta del BOE tras ${INTENTOS} intentos`);
}

const ORDINALES = ['única','primera','segunda','tercera','cuarta','quinta','sexta','séptima','octava','novena','décima',
  'undécima','duodécima','decimotercera','decimocuarta','decimoquinta','decimosexta','decimoséptima','decimoctava','decimonovena','vigésima'];

/* «Artículo 48 bis.» -> "48 bis"; «Disposición adicional segunda.» -> "da segunda". */
function clave(titulo){
  const t = titulo.replace(/\s+/g, ' ').trim();
  // El BOE titula «Artículo 48.» en unas normas y «Art. 48.» en otras.
  let m = t.match(/^Art(?:[ií]culo|\.)\s*(\d+)(?:\s*(bis|ter|quater|quinquies|sexies|septies))?\b/i);
  if(m) return m[2] ? `${m[1]} ${m[2].toLowerCase()}` : m[1];
  if(/^Pre[áa]mbulo/i.test(t)) return 'preámbulo';
  m = t.match(/^Disposici[oó]n (adicional|transitoria|derogatoria|final)\s*([a-záéíóúñ]+)?/i);
  if(m){
    const tipo = {adicional:'da', transitoria:'dt', derogatoria:'dd', final:'df'}[m[1].toLowerCase()];
    // «Disposición derogatoria.» sin ordinal es la única que hay.
    const ord = m[2] && ORDINALES.includes(m[2].toLowerCase()) ? m[2].toLowerCase() : 'única';
    return `${tipo} ${ord}`;
  }
  return null;
}

function anclas(bloques){
  const out = {};
  for(const b of bloques){
    const k = clave(String(b.titulo || ''));
    if(k && !(k in out)) out[k] = b.id;
  }
  return out;
}

const SIN_DESCARGAR = process.argv.includes('--sin-descargar');
const salida = path.join(ROOT, 'data', 'enlaces-ley.js');
const previas = {};
if(SIN_DESCARGAR && fs.existsSync(salida)){
  const w = {};
  new Function('window', fs.readFileSync(salida, 'utf8'))(w);
  for(const n of (w.ENLACES_LEY || {}).normas || []) if(n.anclas) previas[n.id] = n.anclas;
}

const normas = [];
const todas = vigiladas.map(n=>({...n, consolidada: true})).concat(extra.normas);
for(const n of todas){
  const base = n.consolidada ? `https://www.boe.es/buscar/act.php?id=${n.id}` : n.url;
  const reg = {id: n.id, nombre: n.nombre, alias: n.alias, url: base};
  if(n.fragmento) reg.fragmento = n.fragmento;
  if(n.consolidada && SIN_DESCARGAR && previas[n.id]){
    reg.anclas = previas[n.id];
  } else if(n.consolidada){
    process.stdout.write(`${n.id} ${n.nombre}… `);
    try{
      reg.anclas = anclas(indice(n.id));
      console.log(`${Object.keys(reg.anclas).length} anclas`);
    }catch(e){
      console.log('SIN ANCLAS (' + String(e.message).split('\n')[0] + ')');
      process.exitCode = 1;
    }
  }
  normas.push(reg);
}

const cabecera = '/* Generado por tools/enlaces-ley.js. No editar a mano. */\n';
fs.writeFileSync(salida, cabecera + 'window.ENLACES_LEY = ' + JSON.stringify({
  generado: new Date().toISOString().slice(0, 10),
  ordinales: ORDINALES,
  normas,
  documentos: extra.documentos
}) + ';\n');
console.log(`→ ${path.relative(ROOT, salida)}`);
