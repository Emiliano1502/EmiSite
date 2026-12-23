/* ==========================================================
   EMI'S WORLD :: datos.js
   Lista del cuadro "¿Sabias que...?" de inicio.html.
   Cada vez que se abre la pagina sale uno al azar.

   Para agregar un dato, copia una linea y cambia el texto.
   Cada linea va entre comillas dobles y termina en coma,
   menos la ultima.
   ========================================================== */

var DATOS = [
  /* EJEMPLOS: reemplazalos por tus propios datos */
  "Marill es el Pok&eacute;mon n&uacute;mero 183 de la Pok&eacute;dex Nacional y apareci&oacute; por primera vez en Pok&eacute;mon Oro y Plata.",
  "En Pok&eacute;mon Oro y Plata la probabilidad de que un Pok&eacute;mon salvaje sea shiny es de 1 entre 8192.",
  "El n&uacute;mero 0.999... (con nueves infinitos) es exactamente igual a 1."
];

function escribirDato() {
  var i = Math.floor(Math.random() * DATOS.length);
  document.write('<font face="Verdana, Arial" size="2" color="#FFFFFF">' + DATOS[i] + '</font>');
}
