/* ==========================================================
   BAHIA EMI :: comun.js
   Cabecera, menu y pie que se repiten en todas las paginas.
   JavaScript 1.3 / ECMAScript 3.
   ========================================================== */

var CORREO = 'emii.programaton@gmail.com';

var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
             'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function fechaBonita(iso) {
  var p = iso.split('-');
  return parseInt(p[2], 10) + ' de ' + MESES[parseInt(p[1], 10) - 1] + ' de ' + p[0];
}

/* Cookies con prefijo "bahia" para no chocar con nada mas */
function leerCookie(nombre) {
  var partes = document.cookie.split('; ');
  for (var i = 0; i < partes.length; i++) {
    if (partes[i].indexOf('bahia' + nombre + '=') == 0) {
      return unescape(partes[i].substring(nombre.length + 6));
    }
  }
  return '';
}
function guardarCookie(nombre, valor) {
  var vence = new Date();
  vence.setTime(vence.getTime() + 365 * 24 * 60 * 60 * 1000);
  document.cookie = 'bahia' + nombre + '=' + escape(valor) + '; expires=' + vence.toGMTString() + '; path=/';
}

var PAGINAS = [
  ['index.html',   'Inicio'],
  ['apuntes.html', 'Apuntes'],
  ['musica.html',  'M&uacute;sica'],
  ['repos.html',   'Repos'],
  ['marea.html',   'Lectura de marea']
];

function escribirCabecera(actual) {
  var h = '';
  h += '<table width="620" cellpadding="3" cellspacing="0" border="0" bgcolor="#003333"><tr><td>';
  h += '<table width="100%" cellpadding="10" cellspacing="0" border="0" bgcolor="#008080"><tr>';
  h += '<td align="center"><font face="Georgia, Times New Roman" size="7" color="#99FFFF"><b>Bah&iacute;a Emi</b></font><br>';
  h += '<font face="Verdana, Arial" size="2" color="#FFFFFF">Apuntes, m&uacute;sica y repos para la carrera</font></td>';
  h += '</tr></table></td></tr></table>';
  h += '<table width="620" cellpadding="6" cellspacing="0" border="0" bgcolor="#003333"><tr><td align="center">';
  h += '<font face="Verdana, Arial" size="2"><b>';
  for (var i = 0; i < PAGINAS.length; i++) {
    if (i > 0) h += ' <font color="#33CCCC">|</font> ';
    if (PAGINAS[i][0] == actual) {
      h += '<font color="#99FFFF">' + PAGINAS[i][1] + '</font>';
    } else {
      h += '<a href="' + PAGINAS[i][0] + '">' + PAGINAS[i][1] + '</a>';
    }
  }
  h += '</b></font></td></tr></table><br>';
  document.write(h);
}

function escribirPie() {
  var h = '<br><font face="Verdana, Arial" size="1" color="#CCFFFF">';
  h += 'Bah&iacute;a Emi &middot; Hecho a mano en HTML &middot; <a href="../index.html">Volver a la p&aacute;gina de Emiliano</a>';
  h += '</font>';
  document.write(h);
}
