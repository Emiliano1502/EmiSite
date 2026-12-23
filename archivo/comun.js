/* ==========================================================
   EMI'S WORLD :: comun.js
   Partes que se repiten en todas las paginas.
   JavaScript 1.3 / ECMAScript 3 (Netscape 4.7, IE 5).
   ========================================================== */

var CORREO = 'emii.programaton@gmail.com';

var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
             'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function fechaBonita(iso) {
  var p = iso.split('-');
  return parseInt(p[2], 10) + ' de ' + MESES[parseInt(p[1], 10) - 1] + ' de ' + p[0];
}

/* ---------- Cookies (contador de visitas) ---------- */
function leerCookie(nombre) {
  var partes = document.cookie.split('; ');
  for (var i = 0; i < partes.length; i++) {
    if (partes[i].indexOf(nombre + '=') == 0) {
      return unescape(partes[i].substring(nombre.length + 1));
    }
  }
  return '';
}
function guardarCookie(nombre, valor) {
  var vence = new Date();
  vence.setTime(vence.getTime() + 365 * 24 * 60 * 60 * 1000);
  document.cookie = nombre + '=' + escape(valor) + '; expires=' + vence.toGMTString() + '; path=/';
}

document.write('<link rel="alternate" type="application/rss+xml" title="EMI\'S WORLD" href="rss.xml">');

/* Contador de todas las visitas: un Worker de Cloudflare (ver
   herramientas/contador/LEEME.md). Mientras CONTADOR este vacio, o si el
   Worker no responde, se usa el contador de cookies de esta compu. */
var CONTADOR = '';

var visitas = parseInt(leerCookie('emiVisitas'), 10);
if (isNaN(visitas)) visitas = 0;
var esVisitaNueva = location.pathname.indexOf('inicio.html') != -1 && leerCookie('emiSesion') != 'si';
if (esVisitaNueva) {
  visitas = visitas + 1;
  guardarCookie('emiVisitas', String(visitas));
  document.cookie = 'emiSesion=si; path=/'; /* cookie de sesion: una visita por ventana */
}
var esEntrada = /\/archivo\/(index\.html)?$/.test(location.pathname);
if (CONTADOR && !esEntrada) {
  document.write('<script language="JavaScript" type="text/javascript" src="' + CONTADOR + (esVisitaNueva ? '/contar' : '/ver') + '"><\/script>');
}

/* ---------- Menu de la izquierda ---------- */
var PAGINAS = [
  ['inicio.html',   'Inicio'],
  ['bitacora.html', 'Diario'],
  ['sobre-mi.html', 'Sobre m&iacute;'],
  ['marill.html',   'Mi Pok&eacute;mon favorito'],
  ['visitas.html',  'Libro de visitas'],
  ['enlaces.html',  'Mi bot&oacute;n']
];

function escribirMenu(actual) {
  var h = '';
  h += '<table width="100%" cellpadding="6" cellspacing="0" border="0">';
  h += '<tr><td align="center"><font face="Times New Roman" size="5" color="#FFFFFF"><b>P&aacute;ginas:</b></font></td></tr>';
  for (var i = 0; i < PAGINAS.length; i++) {
    h += '<tr><td align="center"><font face="Times New Roman" size="4"><b>';
    if (PAGINAS[i][0] == actual) {
      h += '<font color="#99FF66">&gt; ' + PAGINAS[i][1] + ' &lt;</font>';
    } else {
      h += '<a href="' + PAGINAS[i][0] + '">' + PAGINAS[i][1] + '</a>';
    }
    h += '</b></font></td></tr>';
  }
  h += '<tr><td align="center"><br><img src="img/burbujas.gif" width="32" height="96" alt=""><img src="img/burbujas.gif" width="32" height="96" alt="" hspace="14"><img src="img/burbujas.gif" width="32" height="96" alt=""></td></tr>';
  h += '<tr><td align="center"><hr size="2" noshade color="#000033"></td></tr>';
  h += '<tr><td align="center"><font face="Times New Roman" size="3" color="#FFFF66"><b>Eres el visitante</b></font><br><br>';
  if (typeof VISITAS_TOTAL == 'number') {
    h += numeroEnGifs(VISITAS_TOTAL, 6) + '</td></tr>';
  } else {
    h += numeroEnGifs(visitas, 6);
    h += '<br><br><font face="Verdana, Arial" size="1" color="#CCDDFF">(contado en esta compu)</font></td></tr>';
  }
  h += '</table>';
  document.write(h);
}

function numeroEnGifs(n, cifras) {
  var s = String(n);
  while (s.length < cifras) s = '0' + s;
  var h = '<table cellpadding="2" cellspacing="0" border="0" bgcolor="#C0C0C0"><tr><td>';
  for (var i = 0; i < s.length; i++) {
    h += '<img src="img/d' + s.charAt(i) + '.gif" width="13" height="20" alt="' + s.charAt(i) + '">';
  }
  return h + '</td></tr></table>';
}

/* ---------- Columna derecha ---------- */
function escribirLateral() {
  var h = '';
  h += '<table width="100%" cellpadding="5" cellspacing="0" border="0">';
  h += '<tr><td align="center"><font face="Times New Roman" size="4" color="#99FF66"><b>Owner</b></font></td></tr>';
  h += '<tr><td align="center"><img src="img/marill-owner.gif" width="90" height="90" alt="Marill"></td></tr>';
  h += '<tr><td><font face="Verdana, Arial" size="2" color="#FFFFFF">';
  h += '<b><font color="#FFFF66">Nombre:</font></b> Emi<br>';
  h += '<b><font color="#FFFF66">Desde:</font></b> M&eacute;xico<br>';
  h += '<b><font color="#FFFF66">Tipo favorito:</font></b> Agua<br>';
  h += '</font></td></tr>';
  h += htmlAhoraMismo();
  h += '<tr><td align="center"><hr size="2" noshade color="#000033"><font face="Times New Roman" size="4" color="#99FF66"><b>Mi equipo</b></font></td></tr>';
  h += '<tr><td align="center"><font face="Verdana, Arial" size="2" color="#FFFFFF">Vaporeon<br>Azumarill<br>Marill</font></td></tr>';
  h += '<tr><td align="center"><hr size="2" noshade color="#000033"><font face="Times New Roman" size="4" color="#99FF66"><b>M&uacute;sica</b></font><br>';
  h += '<font face="Verdana, Arial" size="1" color="#FFFFFF">Parque Nacional<br>(Pok&eacute;mon Oro y Plata)</font><br>';
  h += '<audio id="musica" src="musica/parque-nacional.mp3" loop preload="none"></audio>';
  h += '<font face="Verdana, Arial" size="2"><b><a href="javascript:alternarMusica()" id="boton-musica">[ Tocar ]</a></b></font></td></tr>';
  h += '<tr><td align="center"><hr size="2" noshade color="#000033"><font face="Verdana, Arial" size="1" color="#CCDDFF">Ponme en tu p&aacute;gina:</font><br>';
  h += '<img src="img/boton-emi.gif" width="88" height="31" alt="EMI\'S WORLD"><br><br>';
  h += '<img src="img/boton-html.gif" width="88" height="31" alt="HTML 4.01 hecho a mano"><br>';
  h += '<img src="img/boton-blocdenotas.gif" width="88" height="31" alt="Hecho en Bloc de notas"><br>';
  h += '<img src="img/boton-800.gif" width="88" height="31" alt="Mejor visto a 800x600"><br><br>';
  h += '<a href="rss.xml"><img src="img/boton-xml.gif" width="36" height="14" border="0" alt="XML"></a></td></tr>';
  h += '</table>';
  document.write(h);
  seguirMusica();
}

/* ---------- Musica ----------
   Los navegadores de hoy no dejan sonar nada sin un clic. Si ya estaba
   sonando, al cambiar de pagina sigue desde el mismo segundo. */
function ponerTextoMusica(sonando) {
  document.getElementById('boton-musica').innerHTML = sonando ? '[ Pausa ]' : '[ Tocar ]';
}

function tocarMusica() {
  var a = document.getElementById('musica');
  var p = a.play();
  ponerTextoMusica(true);
  if (p && p.then) p.then(null, function () { ponerTextoMusica(false); });
}

function alternarMusica() {
  var a = document.getElementById('musica');
  if (a.paused) {
    tocarMusica();
    document.cookie = 'emiMusica=si; path=/';
  } else {
    a.pause();
    ponerTextoMusica(false);
    document.cookie = 'emiMusica=no; path=/';
  }
}

function seguirMusica() {
  var a = document.getElementById('musica');
  if (!a || !a.play || leerCookie('emiMusica') != 'si') return;
  var seg = parseFloat(leerCookie('emiMusicaSeg'));
  a.preload = 'auto';
  if (!isNaN(seg)) {
    a.onloadedmetadata = function () { a.currentTime = seg; };
  }
  tocarMusica();
}

window.onbeforeunload = function () {
  var a = document.getElementById('musica');
  if (a && !a.paused) document.cookie = 'emiMusicaSeg=' + Math.floor(a.currentTime) + '; path=/';
};

/* ---------- Ahora mismo ----------
   Para cada campo toma la entrada mas nueva que lo tenga lleno. */
function ultimoValor(campo) {
  if (typeof ENTRADAS == 'undefined') return '';
  for (var i = 0; i < ENTRADAS.length; i++) {
    if (ENTRADAS[i][campo]) return ENTRADAS[i][campo];
  }
  return '';
}

function htmlAhoraMismo() {
  var campos = [['jugando', 'Jugando'], ['leyendo', 'Leyendo'], ['escuchando', 'Escuchando']];
  var filas = '';
  for (var i = 0; i < campos.length; i++) {
    var v = ultimoValor(campos[i][0]);
    if (v) filas += '<b><font color="#FFFF66">' + campos[i][1] + ':</font></b><br>' + v + '<br>';
  }
  if (!filas) return '';
  return '<tr><td align="center"><hr size="2" noshade color="#000033"><font face="Times New Roman" size="4" color="#99FF66"><b>Ahora mismo</b></font></td></tr>' +
         '<tr><td><font face="Verdana, Arial" size="2" color="#FFFFFF">' + filas + '</font></td></tr>';
}

/* ---------- Pie ---------- */
function escribirPie() {
  var h = '';
  h += '<font face="Verdana, Arial" size="1" color="#FFFFFF">';
  h += 'Mejor visto en 800x600 con Internet Explorer 5 o Netscape Navigator 4<br>';
  if (typeof ENTRADAS != 'undefined' && ENTRADAS.length) {
    h += '&Uacute;ltima actualizaci&oacute;n: ' + fechaBonita(ENTRADAS[0].fecha) + '<br>';
  }
  h += '&copy; Emi &middot; Hecho a mano, sin programas raros &middot; <a href="../index.html">Volver a la portada</a>';
  h += '</font>';
  document.write(h);
}
