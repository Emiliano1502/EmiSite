/* ==========================================================
   EMI'S WORLD :: entradas.js
   Aqui viven todas las entradas del diario.

   COMO PUBLICAR UNA ENTRADA NUEVA
   1. Abre escribir.html, llena el formulario y pulsa
      "Generar codigo".
   2. Copia el bloque que aparece y pegalo JUSTO DEBAJO de la
      linea que dice  ===== PEGA AQUI =====  (la mas nueva va
      siempre hasta arriba).
   3. Guarda el archivo y, desde la carpeta EmiSite, corre
        python3 herramientas/rss.py
      para actualizar el feed RSS.
   4. Haz commit y push.

   Campos opcionales: jugando, leyendo, escuchando (salen en
   "Ahora mismo") y categorias: ["Escuela", "Pokemon"].

   Puedes usar HTML dentro de "texto": <b>, <i>, <a href>,
   <img src="img/...">. Las comillas dobles dentro del texto
   se escriben asi:  \"
   ========================================================== */

var ENTRADAS = [];
function entrada(datos) { ENTRADAS[ENTRADAS.length] = datos; }

/* ===== PEGA AQUI ===== */

entrada({
  id: "2026-12-18",
  fecha: "2026-12-18",
  titulo: "Finalizaci&oacute;n de la p&aacute;gina",
  jugando: "Final Fantasy VII Remake",
  leyendo: "Cuando Hitler rob&oacute; el conejo rosa, de Judith Kerr",
  escuchando: "Aztl&aacute;n, de Zo&eacute;",
  categorias: ["Este sitio"],
  texto: "<p>Finalmente acab&eacute; de programar esta p&aacute;gina. Fue muy divertido y creo que seguir&eacute; con ella. S&eacute; que no es nada profesional, pero aun as&iacute; me ha gustado expresarme mejor aqu&iacute;.</p>"
});

entrada({
  id: "2026-12-10",
  fecha: "2026-12-10",
  titulo: "Mejora de la p&aacute;gina",
  escuchando: "",
  categorias: ["Este sitio"],
  texto: "<p>He cambiado muchos elementos gr&aacute;ficos y el dise&ntilde;o. Creo que as&iacute; se ve m&aacute;s bonita y aut&eacute;ntica la p&aacute;gina, y es diferente a tu t&iacute;pica p&aacute;gina hosteada en Vercel con IA.</p>"
});

entrada({
  id: "2026-11-12",
  fecha: "2026-11-12",
  titulo: "&iexcl;Hola!",
  escuchando: "",
  categorias: ["Este sitio"],
  texto: "<p>Esta p&aacute;gina web es un blog personal y un lugar donde puedo comentar, escribir y colocar cosas m&aacute;s personales. No s&eacute; si la estar&eacute; actualizando constantemente, pero siempre tratar&eacute; de mantener este lugar al corriente de m&iacute;.</p>"
});
