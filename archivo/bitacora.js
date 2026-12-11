/* ==========================================================
   EMI'S WORLD :: bitacora.js
   Dibuja las entradas de entradas.js con document.write.
   ========================================================== */

var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
             'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
var POR_PAGINA = 5;

function fechaBonita(iso) {
  var p = iso.split('-');
  return parseInt(p[2], 10) + ' de ' + MESES[parseInt(p[1], 10) - 1] + ' de ' + p[0];
}

function parametro(nombre) {
  var q = location.search.substring(1).split('&');
  for (var i = 0; i < q.length; i++) {
    var kv = q[i].split('=');
    if (kv[0] == nombre) return unescape(kv[1]);
  }
  return '';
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
  h += '<table cellpadding="4" cellspacing="0" border="1" bordercolor="#6699FF" bgcolor="#000066"><tr><td>';
  h += '<font face="Verdana, Arial" size="1" color="#CCDDFF">';
  h += '<b>&Aacute;nimo:</b> ' + e.animo;
  if (e.escuchando) h += ' &nbsp;|&nbsp; <b>Escuchando:</b> ' + e.escuchando;
  h += '</font></td></tr></table>';
  h += '</td></tr></table>';
  h += '<center><img src="img/separador.gif" width="370" height="12" alt=""></center>';
  return h;
}

/* Bitacora completa, con paginas de 5 en 5, o una sola entrada con ?e=id */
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

  var pag = parseInt(parametro('p'), 10);
  if (isNaN(pag) || pag < 1) pag = 1;
  var desde = (pag - 1) * POR_PAGINA;
  var hasta = Math.min(desde + POR_PAGINA, ENTRADAS.length);
  for (var j = desde; j < hasta; j++) document.write(htmlEntrada(ENTRADAS[j], j == 0));

  var nav = '';
  if (pag > 1) nav += '<a href="bitacora.html?p=' + (pag - 1) + '">&lt;&lt; Entradas m&aacute;s nuevas</a>';
  if (pag > 1 && hasta < ENTRADAS.length) nav += ' &nbsp;|&nbsp; ';
  if (hasta < ENTRADAS.length) nav += '<a href="bitacora.html?p=' + (pag + 1) + '">Entradas anteriores &gt;&gt;</a>';
  if (nav) document.write('<p align="center"><font face="Verdana, Arial" size="2"><b>' + nav + '</b></font></p>');
}

/* Las ultimas n entradas, para la pagina de inicio */
function escribirUltimas(n) {
  for (var i = 0; i < n && i < ENTRADAS.length; i++) document.write(htmlEntrada(ENTRADAS[i], i == 0));
}

/* Lista de titulos para el archivo */
function escribirArchivo() {
  var h = '<font face="Verdana, Arial" size="1" color="#FFFFFF">';
  for (var i = 0; i < ENTRADAS.length; i++) {
    h += '<img src="img/destello.gif" width="11" height="11" alt="*"> ';
    h += '<a href="bitacora.html?e=' + ENTRADAS[i].id + '">' + ENTRADAS[i].titulo + '</a><br>';
    h += '&nbsp;&nbsp;&nbsp;&nbsp;' + fechaBonita(ENTRADAS[i].fecha) + '<br><br>';
  }
  document.write(h + '</font>');
}
