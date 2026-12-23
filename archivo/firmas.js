/* ==========================================================
   EMI'S WORLD :: firmas.js
   Firmas del libro de visitas que se ven en visitas.html.

   COMO AGREGAR UNA FIRMA
   Las firmas llegan a tu correo con el asunto
   "Firma para EMI'S WORLD". Cuando quieras publicar una:
   1. Copia este bloque y pegalo JUSTO DEBAJO de la linea
      ===== PEGA AQUI ===== (la mas nueva va hasta arriba):

        firma({
          nombre: "Nombre de quien firma",
          fecha: "2026-12-23",
          mensaje: "Lo que escribio."
        });

   2. fecha es el dia en que llego el correo (año-mes-dia).
   3. Si el mensaje trae comillas dobles, escribelas asi: \"
      Para separar parrafos usa <br><br>.
      Acentos: &aacute; &eacute; &iacute; &oacute; &uacute; &ntilde;
      (o escribelos tal cual, el archivo esta en UTF-8).
   4. Guarda, haz commit y push.
   No publiques correos ni datos que la persona no quiera mostrar.
   ========================================================== */

var FIRMAS = [];
function firma(datos) { FIRMAS[FIRMAS.length] = datos; }

/* ===== PEGA AQUI ===== */


function escribirFirmas() {
  if (!FIRMAS.length) {
    document.write('<p><font face="Verdana, Arial" size="2" color="#CCDDFF">Todav&iacute;a no hay firmas. &iexcl;S&eacute; la primera persona en firmar!</font></p>');
    return;
  }
  var h = '';
  for (var i = 0; i < FIRMAS.length; i++) {
    var f = FIRMAS[i];
    h += '<table width="100%" cellpadding="6" cellspacing="0" border="1" bordercolor="#6699FF" bgcolor="#000066"><tr><td>';
    h += '<font face="Verdana, Arial" size="2" color="#FFFF66"><b>' + f.nombre + '</b></font>';
    h += ' <font face="Verdana, Arial" size="1" color="#CCDDFF">' + fechaBonita(f.fecha) + '</font><br>';
    h += '<font face="Verdana, Arial" size="2" color="#FFFFFF">' + f.mensaje + '</font>';
    h += '</td></tr></table><br>';
  }
  document.write(h);
}
