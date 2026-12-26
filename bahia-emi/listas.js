/* ==========================================================
   BAHIA EMI :: listas.js
   Dibuja los recursos de recursos.js.
   ========================================================== */

var TIPOS_APUNTES = ['apuntes', 'apuntes del profesor', 'extraordinario pasado'];

function parametro(nombre) {
  var q = location.search.substring(1).split('&');
  for (var i = 0; i < q.length; i++) {
    var kv = q[i].split('=');
    if (kv[0] == nombre && kv.length > 1) return decodeURIComponent(kv[1].replace(/\+/g, ' '));
  }
  return '';
}

function contiene(lista, valor) {
  for (var i = 0; i < lista.length; i++) if (lista[i] == valor) return true;
  return false;
}

/* NUEVO durante 14 dias desde la fecha del recurso */
function esNuevo(iso) {
  var p = iso.split('-');
  var f = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  var dias = (new Date().getTime() - f.getTime()) / (24 * 60 * 60 * 1000);
  return dias >= 0 && dias < 14;
}

function htmlRecurso(r) {
  var h = '<table width="100%" cellpadding="6" cellspacing="0" border="1" bordercolor="#33CCCC" bgcolor="#004C4C"><tr><td>';
  h += '<font face="Verdana, Arial" size="2"><b><a href="' + r.enlace + '">' + r.titulo + '</a></b></font>';
  if (r.fecha && esNuevo(r.fecha)) h += ' <img src="img/nuevo.gif" width="46" height="14" alt="Nuevo">';
  h += '<br><font face="Verdana, Arial" size="1" color="#CCFFFF">';
  var datos = [];
  if (contiene(TIPOS_APUNTES, r.tipo)) datos[datos.length] = r.tipo.charAt(0).toUpperCase() + r.tipo.substring(1);
  if (r.autor) datos[datos.length] = 'de ' + r.autor;
  if (r.semestre) datos[datos.length] = 'semestre ' + r.semestre;
  if (r.fecha) datos[datos.length] = 'agregado el ' + fechaBonita(r.fecha);
  var linea = datos.join(', ');
  h += linea.charAt(0).toUpperCase() + linea.substring(1) + '</font>';
  if (r.nota) h += '<br><font face="Verdana, Arial" size="2" color="#FFFFFF">' + r.nota + '</font>';
  h += '</td></tr></table><br>';
  return h;
}

function pronto(que) {
  return '<p><font face="Verdana, Arial" size="2" color="#CCFFFF">Todav&iacute;a no hay ' + que + '. &iexcl;Pronto!</font></p>';
}

function enlaceFiltro(clave, valor) {
  return '<a href="apuntes.html?' + clave + '=' + encodeURIComponent(valor) + '">' + valor + '</a>';
}

/* Apuntes agrupados por materia, con filtros ?m=Materia y ?t=tipo */
function escribirApuntes() {
  var todos = [], materias = [], tipos = [];
  for (var i = 0; i < RECURSOS.length; i++) {
    var r = RECURSOS[i];
    if (!contiene(TIPOS_APUNTES, r.tipo)) continue;
    todos[todos.length] = r;
    if (!contiene(materias, r.materia)) materias[materias.length] = r.materia;
    if (!contiene(tipos, r.tipo)) tipos[tipos.length] = r.tipo;
  }
  if (!todos.length) { document.write(pronto('apuntes')); return; }
  materias.sort();

  var h = '<table cellpadding="6" cellspacing="0" border="0" bgcolor="#004C4C" width="100%"><tr><td>';
  h += '<font face="Verdana, Arial" size="1" color="#CCFFFF"><b>Materias:</b> ';
  for (var a = 0; a < materias.length; a++) h += (a > 0 ? ', ' : '') + enlaceFiltro('m', materias[a]);
  h += '<br><b>Tipo:</b> ';
  for (var b = 0; b < tipos.length; b++) h += (b > 0 ? ', ' : '') + enlaceFiltro('t', tipos[b]);
  h += '</font></td></tr></table><br>';

  var m = parametro('m'), t = parametro('t');
  if (m || t) {
    h += '<p><font face="Verdana, Arial" size="2" color="#FFFFFF">Mostrando ' + (m ? '<b>' + m + '</b>' : '<b>' + t + '</b>');
    h += '. <a href="apuntes.html">Ver todo</a>.</font></p>';
  }
  var hubo = false;
  for (var j = 0; j < materias.length; j++) {
    if (m && materias[j] != m) continue;
    var bloque = '';
    for (var k = 0; k < todos.length; k++) {
      if (todos[k].materia != materias[j]) continue;
      if (t && todos[k].tipo != t) continue;
      bloque += htmlRecurso(todos[k]);
    }
    if (bloque) {
      hubo = true;
      h += '<font face="Georgia, Times New Roman" size="5" color="#99FFFF"><b>' + materias[j] + '</b></font><br><br>' + bloque;
    }
  }
  if (!hubo) h += '<p><font face="Verdana, Arial" size="2" color="#CCFFFF">No hay nada con ese filtro.</font></p>';
  document.write(h);
}

/* Musica o repos: una lista simple del tipo pedido */
function escribirPorTipo(tipo, que) {
  var h = '';
  for (var i = 0; i < RECURSOS.length; i++) {
    if (RECURSOS[i].tipo == tipo) h += htmlRecurso(RECURSOS[i]);
  }
  document.write(h || pronto(que));
}
