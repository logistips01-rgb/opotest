#!/usr/bin/env node
/* Comprueba el botón «Consultar la ley» contra todo el banco: cuántas
   preguntas abren el punto exacto de la norma, cuántas solo la norma y
   cuáles no tienen enlace, con ejemplos de cada caso.
   Uso: node tools/probar-enlaces.js [slug] */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, cargarOposicion } = require('./lib/cargar.js');

const window = {};
for(const f of ['data/enlaces-ley.js', 'assets/js/ley.js']){
  new Function('window', fs.readFileSync(path.join(ROOT, f), 'utf8'))(window);
}
const slug = process.argv[2] || 'aux-admin-zaragoza';
const { data } = cargarOposicion(slug);

let total = 0, exactas = 0, norma = 0;
const sin = {}, aproximadas = {};
for(const [tema, qs] of Object.entries(data.questions)){
  for(const q of qs){
    total++;
    const e = window.Ley.enlace(q.fuente);
    if(!e){ const k = String(q.fuente || '(sin fuente)').replace(/\d+/g, 'N').slice(0, 60); sin[k] = (sin[k] || 0) + 1; continue; }
    if(e.exacto) exactas++;
    else { norma++; const k = `${tema}: ${String(q.fuente).slice(0, 90)}`; aproximadas[k] = e.url; }
  }
}
console.log(`${total} preguntas · ${exactas} al punto exacto · ${norma} a la norma entera · ${total - exactas - norma} sin enlace`);
const top = o=>Object.entries(o).sort((a, b)=>b[1] - a[1]).slice(0, 25);
console.log('\nSin enlace (patrón de «fuente»):'); top(sin).forEach(([k, n])=>console.log(`  ${n} · ${k}`));
console.log('\nA la norma entera (muestra):'); Object.keys(aproximadas).slice(0, 25).forEach(k=>console.log('  ' + k));
