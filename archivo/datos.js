/* ==========================================================
   EMI'S WORLD :: datos.js
   Lista del cuadro "¿Sabias que...?" de inicio.html.
   Cada vez que se abre la pagina sale uno al azar.

   Para agregar un dato, copia una linea y cambia el texto.
   Cada linea va entre comillas dobles y termina en coma,
   menos la ultima.
   ========================================================== */

var DATOS = [
  "Un Pok&eacute;mon es shiny cuando el XOR del ID de entrenador, el ID secreto y las dos mitades de su PID es menor que 8. Por eso la probabilidad es de 1 entre 8192.",
  "El Mersenne Twister, el generador de n&uacute;meros aleatorios de Python, tarda 2<sup>19937</sup> &minus; 1 n&uacute;meros en repetirse. Aun as&iacute;, si conoces la semilla puedes predecir todos.",
  "La figura de la portada sale de x<sub>n+1</sub> = (9x<sub>n</sub> + 1) mod 256: un generador que parece azar, pero si dibujas sus pares consecutivos caen sobre unas cuantas rectas.",
  "En la simulaci&oacute;n del autocobro, quitar 3 cajas y una persona de apoyo solo sube el tiempo promedio de cada cliente poco m&aacute;s de un segundo.",
  "IBOSS elige los datos con los valores m&aacute;s extremos de cada variable, porque son los que m&aacute;s informaci&oacute;n dan para estimar una regresi&oacute;n lineal.",
  "Azumarill puede tener la habilidad Potencia, que duplica su Ataque. Por eso pega tan fuerte aunque se vea tierno."
];

function escribirDato() {
  var i = Math.floor(Math.random() * DATOS.length);
  document.write('<font face="Verdana, Arial" size="2" color="#FFFFFF">' + DATOS[i] + '</font>');
}
