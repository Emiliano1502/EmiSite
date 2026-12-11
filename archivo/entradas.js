/* ==========================================================
   EMI'S WORLD :: entradas.js
   Aqui viven todas las entradas de la bitacora.

   COMO PUBLICAR UNA ENTRADA NUEVA
   1. Abre escribir.html, llena el formulario y pulsa
      "Generar codigo".
   2. Copia el bloque que aparece y pegalo JUSTO DEBAJO de la
      linea que dice  ===== PEGA AQUI =====  (la mas nueva va
      siempre hasta arriba).
   3. Guarda el archivo, haz commit y push. Listo.

   Puedes usar HTML dentro de "texto": <b>, <i>, <a href>,
   <img src="img/...">. Las comillas dobles dentro del texto
   se escriben asi:  \"
   ========================================================== */

var ENTRADAS = [];
function entrada(datos) { ENTRADAS[ENTRADAS.length] = datos; }

/* ===== PEGA AQUI ===== */

entrada({
  id: "2026-12-10",
  fecha: "2026-12-10",
  titulo: "Remodelaci&oacute;n total",
  animo: "Contento",
  escuchando: "",
  texto: "<p>EMI'S WORLD estren&oacute; dise&ntilde;o: fondo de olas, men&uacute; a cuadros, contador de visitas y botones para intercambiar con otras p&aacute;ginas.</p><p>Ahora la bit&aacute;cora tiene su propia p&aacute;gina para escribir entradas, as&iacute; que espero actualizar m&aacute;s seguido.</p>"
});

entrada({
  id: "2026-11-12",
  fecha: "2026-11-12",
  titulo: "&iexcl;Hola, internet!",
  animo: "Curioso",
  escuchando: "",
  texto: "<p>Hoy este espacio empieza a tomar forma. Quer&iacute;a una p&aacute;gina que tambi&eacute;n pudiera sentirse personal: con colores intensos, estrellas y ese esp&iacute;ritu de descubrir sitios por pura curiosidad.</p><p>Por ahora, esta es la primera entrada. La siguiente ir&aacute; llegando cuando haya algo nuevo que contar.</p>"
});
