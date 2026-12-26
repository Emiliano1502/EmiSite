/* ==========================================================
   BAHIA EMI :: salon.js
   Salon de la Fama de "Lectura de marea".

   COMO AGREGAR A ALGUIEN
   Los puntajes llegan por correo con el asunto
   "Salon de la Fama: Lectura de marea". Primero verificalo
   (ver el comentario al inicio de marea.js). Luego copia este
   bloque y pegalo debajo de ===== PEGA AQUI ===== (el orden no
   importa: la tabla se ordena sola por puntaje):

     lugar({
       nombre: "Nombre",
       puntaje: 27,
       fecha: "2026-12-26"
     });
   ========================================================== */

var SALON = [];
function lugar(datos) { SALON[SALON.length] = datos; }

/* ===== PEGA AQUI ===== */


function escribirSalon() {
  if (!SALON.length) {
    document.write('<p><font face="Verdana, Arial" size="2" color="#CCFFFF">Todav&iacute;a no hay nadie. &iexcl;S&eacute; la primera persona!</font></p>');
    return;
  }
  var lista = SALON.slice(0);
  lista.sort(function (a, b) { return b.puntaje - a.puntaje; });
  var h = '<table cellpadding="5" cellspacing="0" border="1" bordercolor="#33CCCC" bgcolor="#004C4C">';
  h += '<tr><th><font face="Verdana, Arial" size="2" color="#99FFFF">Lugar</font></th>' +
       '<th><font face="Verdana, Arial" size="2" color="#99FFFF">Nombre</font></th>' +
       '<th><font face="Verdana, Arial" size="2" color="#99FFFF">Aciertos</font></th>' +
       '<th><font face="Verdana, Arial" size="2" color="#99FFFF">Fecha</font></th></tr>';
  for (var i = 0; i < lista.length && i < 10; i++) {
    h += '<tr><td align="center"><font face="Verdana, Arial" size="2" color="#FFFF99"><b>' + (i + 1) + '</b></font></td>';
    h += '<td><font face="Verdana, Arial" size="2" color="#FFFFFF">' + lista[i].nombre + '</font></td>';
    h += '<td align="center"><font face="Verdana, Arial" size="2" color="#FFFFFF">' + lista[i].puntaje + '</font></td>';
    h += '<td><font face="Verdana, Arial" size="1" color="#CCFFFF">' + fechaBonita(lista[i].fecha) + '</font></td></tr>';
  }
  document.write(h + '</table>');
}
