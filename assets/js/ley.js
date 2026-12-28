/* =======================================================
   Almitest · enlace a la ley de cada pregunta
   -------------------------------------------------------
   A partir del campo «fuente» de una pregunta («Art. 48 a bis) TREBEP
   (RDLeg 5/2015)», «LBRL 122.5», «Disposición adicional segunda LCSP»,
   «Manual de Atención…, pág. 12»…) construye el enlace al punto exacto
   del texto oficial: el ancla del artículo en el BOE consolidado, un
   fragmento de texto en el BOA o en zaragoza.es, o la página del PDF.
   Los datos salen de data/enlaces-ley.js (tools/enlaces-ley.js).
   ======================================================= */
(function(){
  'use strict';

  const SUFIJOS = '(bis|ter|quater|quinquies|sexies|septies)';
  const TIPOS = {adicional:'da', transitoria:'dt', derogatoria:'dd', final:'df'};

  function datos(){ return window.ENLACES_LEY || null; }

  /* La norma citada primero en la fuente (la que va con el artículo). */
  function buscarNorma(f, E){
    let mejor = null;
    for(const n of E.normas.concat(E.documentos)){
      for(const a of n.alias){
        let m;
        try{ m = new RegExp(a, 'i').exec(f); }catch(e){ continue; }
        if(m && (!mejor || m.index < mejor.pos)) mejor = {n, pos: m.index, fin: m.index + m[0].length};
      }
    }
    return mejor;
  }

  /* «segunda», «2», «2.ª» -> «segunda»; sin ordinal válido -> «única». */
  function ordinal(txt, E){
    const t = String(txt || '').toLowerCase();
    const n = parseInt(t, 10);
    if(!isNaN(n)) return E.ordinales[n] || null;
    return E.ordinales.includes(t) ? t : 'única';
  }

  /* Artículo o disposición del tramo de la fuente que va con la norma. */
  function referencia(f, hallada, E){
    const ini = Math.max(f.lastIndexOf(';', hallada.pos), 0);
    const antes = f.slice(ini, hallada.pos);
    const despues = f.slice(hallada.fin, hallada.fin + 40);

    const reDisp = /(?:disposici[oó]n|disp\.)\s+(adicional|transitoria|derogatoria|final)(?:\s+([a-záéíóúñ]+|\d+))?/i;
    let m = antes.match(reDisp) || despues.match(new RegExp('^\\W*' + reDisp.source, 'i'));
    if(m){
      const ord = ordinal(m[2], E);
      return ord ? {clave: `${TIPOS[m[1].toLowerCase()]} ${ord}`, texto: `la disposición ${m[1].toLowerCase()} ${ord}`} : null;
    }
    m = antes.match(/\b(DA|DT|DF)\s*(\d+)\s*\.?\s*[ªa]/i);
    if(m){
      const tipo = m[1].toLowerCase(), ord = ordinal(m[2], E);
      const nombre = {da:'adicional', dt:'transitoria', df:'final'}[tipo];
      return ord ? {clave: `${tipo} ${ord}`, texto: `la disposición ${nombre} ${ord}`} : null;
    }
    if(/pre[áa]mbulo/i.test(antes) && !/art/i.test(antes)) return {clave: 'preámbulo', texto: 'el preámbulo'};
    const reArt = new RegExp(`art(?:[ií]culos?|s?\\.)\\s*(\\d+)(?:[.\\s]*${SUFIJOS}\\b)?`, 'gi');
    let ultimo = null, r;
    while((r = reArt.exec(antes))) ultimo = r;
    if(!ultimo){
      const d = despues.match(new RegExp(`^[\\s,(]*(?:art(?:[ií]culos?|s?\\.)\\s*)?(\\d+)(?:[.\\s]*${SUFIJOS}\\b)?`, 'i'));
      if(d) ultimo = d;
    }
    if(ultimo){
      const num = ultimo[1] + (ultimo[2] ? ' ' + ultimo[2].toLowerCase() : '');
      return {clave: num, texto: `el art. ${num}`, numero: ultimo[1]};
    }
    m = f.match(/\b(?:regla)\s+(\d+)/i);
    if(m) return {clave: null, texto: `la regla ${m[1]}`, regla: m[1]};
    return null;
  }

  function dominio(url){
    if(/boe\.es/.test(url)) return 'el BOE';
    if(/boa\.aragon\.es/.test(url)) return 'el BOA';
    if(/zaragoza\.es/.test(url)) return 'zaragoza.es';
    return 'el documento oficial';
  }

  /* {url, texto} o null si la fuente no cita una norma conocida. */
  function enlace(fuente){
    const E = datos();
    const f = String(fuente || '');
    if(!E || !f) return null;
    const h = buscarNorma(f, E);
    if(!h) return null;
    const n = h.n;
    const ref = referencia(f, h, E);
    let url = n.url, exacto = false;

    // «Disposición derogatoria 2 CE»: la derogatoria suele ser una sola, con
    // apartados; si no hay una «segunda», se abre la única.
    const claveOk = ref && ref.clave && n.anclas
      ? (n.anclas[ref.clave] ? ref.clave : (/^dd /.test(ref.clave) && n.anclas['dd única'] ? 'dd única' : null))
      : null;
    if(claveOk){
      url += '#' + n.anclas[claveOk]; exacto = true;
    } else if(n.fragmento && ref){
      const num = ref.regla || ref.numero;
      // En la directiva de texto el guion, la coma y el «&» tienen significado
      // propio: hay que codificarlos además de lo que codifica encodeURIComponent.
      if(num){
        const t = n.fragmento.replace('{n}', num);
        url += '#:~:text=' + encodeURIComponent(t).replace(/-/g, '%2D');
        exacto = true;
      }
    } else if(n.paginas){
      const p = f.match(/p[áa]g(?:ina|s?\.)?\s*(\d+)/i);
      if(p){ url += '#page=' + (parseInt(p[1], 10) + (n.desfase_pagina || 0)); exacto = true; }
    }
    const donde = dominio(n.url);
    const texto = exacto && ref ? `Abre ${ref.texto} en ${donde}`
                : exacto ? `Abre la página citada en ${donde}`
                : `Abre la norma en ${donde}`;
    return {url, texto, exacto};
  }

  window.Ley = { enlace };
})();
