/* ==========================================================
   EMI'S WORLD :: bitacora.js
   Dibuja las entradas de entradas.js con document.write.
   ========================================================== */

var POR_PAGINA = 5;

function parametro(nombre) {
  var q = location.search.substring(1).split('&');
  for (var i = 0; i < q.length; i++) {
    var kv = q[i].split('=');
    if (kv[0] == nombre) return unescape(kv[1]);
  }
  return '';
}

/* Enlace al diario filtrado por una categoria o un mes */
function enlaceCategoria(c) {
  return '<a href="bitacora.html?c=' + escape(c) + '">' + c + '</a>';
}

function nombreMes(am) {
  var p = am.split('-');
  return MESES[parseInt(p[1], 10) - 1] + ' ' + p[0];
}

/* El titulo trae entidades (&oacute;); el navegador las convierte en
   letras y luego se codifican en UTF-8 para que el acento llegue bien
   al correo (escape() las mandaria en Latin-1 y saldrian mal). */
function enlaceComentar(e) {
  var d = document.createElement('div');
  d.innerHTML = e.titulo;
  var titulo = d.innerText || d.textContent || '';
  return 'mailto:' + CORREO + '?subject=' + encodeURIComponent('Comentario: ' + titulo);
}

function htmlEntrada(e, esNueva) {
  var h = '';
  h += '<table width="100%" cellpadding="10" cellspacing="0" border="0"><tr><td>';
  h += '<a name="' + e.id + '"></a>';
  h += '<font face="Verdana, Arial" size="2" color="#FFFF66"><b>' + fechaBonita(e.fecha) + '</b></font>';
  if (esNueva) h += ' <img src="img/nuevo.gif" width="46" height="14" alt="Nuevo">';
  h += '<br><font face="Times New Roman" size="5" color="#99FF66"><b>';
  h += '<a href="bitacora.html?e=' + e.id + '" class="titulo">' + e.titulo + '</a></b></font><br>';
  h += '<font face="Verdana, Arial" size="2" color="#FFFFFF">' + e.texto + '</font>';
  var datos = [];
  if (e.jugando) datos[datos.length] = '<b>Jugando:</b> ' + e.jugando;
  if (e.leyendo) datos[datos.length] = '<b>Leyendo:</b> ' + e.leyendo;
  if (e.escuchando) datos[datos.length] = '<b>Escuchando:</b> ' + e.escuchando;
  if (e.categorias && e.categorias.length) {
    var c = '<b>Categor&iacute;as:</b> ';
    for (var i = 0; i < e.categorias.length; i++) c += (i > 0 ? ', ' : '') + enlaceCategoria(e.categorias[i]);
    datos[datos.length] = c;
  }
  if (datos.length) {
    h += '<table cellpadding="4" cellspacing="0" border="1" bordercolor="#6699FF" bgcolor="#000066"><tr><td>';
    h += '<font face="Verdana, Arial" size="1" color="#CCDDFF">' + datos.join('<br>') + '</font></td></tr></table>';
  }
  h += '<p align="right"><font face="Verdana, Arial" size="1"><a href="' + enlaceComentar(e) + '">Comentar esta entrada</a></font></p>';
  h += '</td></tr></table>';
  h += '<center><img src="img/separador.gif" width="370" height="12" alt=""></center>';
  return h;
}

function tieneCategoria(e, c) {
  if (!e.categorias) return false;
  for (var i = 0; i < e.categorias.length; i++) if (e.categorias[i] == c) return true;
  return false;
}

/* Diario completo, con paginas de 5 en 5, o una sola entrada con ?e=id.
   ?c=Categoria y ?m=AAAA-MM filtran la lista. */
function escribirBitacora() {
  var id = parametro('e');
  if (id) {
    for (var i = 0; i < ENTRADAS.length; i++) {
      if (ENTRADAS[i].id == id) {
        document.write(htmlEntrada(ENTRADAS[i], i == 0));
        document.write('<p align="center"><font face="Verdana, Arial" size="2"><a href="bitacora.html">&lt;&lt; Ver todas las entradas</a></font></p>');
        return;
      }
    }
    document.write('<p><font face="Verdana, Arial" size="2" color="#FFFFFF">No encontr&eacute; esa entrada. <a href="bitacora.html">Ver todas las entradas</a>.</font></p>');
    return;
  }

  var cat = parametro('c'), mes = parametro('m');
  var lista = [], filtro = '';
  for (var k = 0; k < ENTRADAS.length; k++) {
    var e = ENTRADAS[k];
    if (cat && !tieneCategoria(e, cat)) continue;
    if (mes && e.fecha.substring(0, 7) != mes) continue;
    lista[lista.length] = e;
  }
  if (cat) filtro = 'c=' + escape(cat) + '&';
  if (mes) filtro = 'm=' + mes + '&';

  if (cat || mes) {
    var que = cat ? 'en la categor&iacute;a <b>' + cat + '</b>' : 'de <b>' + nombreMes(mes) + '</b>';
    document.write('<p><font face="Verdana, Arial" size="2" color="#FFFFFF">Entradas ' + que + ' (' + lista.length + '). <a href="bitacora.html">Ver todas</a>.</font></p>');
  }

  var pag = parseInt(parametro('p'), 10);
  if (isNaN(pag) || pag < 1) pag = 1;
  var desde = (pag - 1) * POR_PAGINA;
  var hasta = Math.min(desde + POR_PAGINA, lista.length);
  for (var j = desde; j < hasta; j++) document.write(htmlEntrada(lista[j], lista[j] == ENTRADAS[0]));

  var nav = '';
  if (pag > 1) nav += '<a href="bitacora.html?' + filtro + 'p=' + (pag - 1) + '">&lt;&lt; Entradas m&aacute;s nuevas</a>';
  if (pag > 1 && hasta < lista.length) nav += ' &nbsp;|&nbsp; ';
  if (hasta < lista.length) nav += '<a href="bitacora.html?' + filtro + 'p=' + (pag + 1) + '">Entradas anteriores &gt;&gt;</a>';
  if (nav) document.write('<p align="center"><font face="Verdana, Arial" size="2"><b>' + nav + '</b></font></p>');
}

/* Las ultimas n entradas, para la pagina de inicio */
function escribirUltimas(n) {
  for (var i = 0; i < n && i < ENTRADAS.length; i++) document.write(htmlEntrada(ENTRADAS[i], i == 0));
}

/* Archivo por mes, estilo Blogger: "diciembre 2026 (2)" */
function escribirArchivo() {
  var meses = [], cuenta = {};
  for (var i = 0; i < ENTRADAS.length; i++) {
    var m = ENTRADAS[i].fecha.substring(0, 7);
    if (!cuenta[m]) { cuenta[m] = 0; meses[meses.length] = m; }
    cuenta[m]++;
  }
  var h = '<font face="Verdana, Arial" size="2" color="#FFFFFF">';
  for (var j = 0; j < meses.length; j++) {
    h += '<img src="img/destello.gif" width="11" height="11" alt="*"> ';
    h += '<a href="bitacora.html?m=' + meses[j] + '">' + nombreMes(meses[j]) + '</a> (' + cuenta[meses[j]] + ')<br>';
  }
  document.write(h + '</font>');
}

/* Todas las categorias con cuantas entradas tiene cada una */
function escribirCategorias() {
  var cats = [], cuenta = {};
  for (var i = 0; i < ENTRADAS.length; i++) {
    var c = ENTRADAS[i].categorias || [];
    for (var k = 0; k < c.length; k++) {
      if (!cuenta['_' + c[k]]) { cuenta['_' + c[k]] = 0; cats[cats.length] = c[k]; }
      cuenta['_' + c[k]]++;
    }
  }
  cats.sort();
  var h = '<font face="Verdana, Arial" size="2" color="#FFFFFF">';
  for (var j = 0; j < cats.length; j++) {
    h += '<img src="img/destello.gif" width="11" height="11" alt="*"> ' + enlaceCategoria(cats[j]) + ' (' + cuenta['_' + cats[j]] + ')<br>';
  }
  if (!cats.length) h += 'Todav&iacute;a no hay categor&iacute;as.';
  document.write(h + '</font>');
}
