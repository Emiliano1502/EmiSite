/* ==========================================================
   BAHIA EMI :: marea.js
   Juego "Lectura de marea con Vaporeon".
   JavaScript 1.3 / ECMAScript 3: tablas, innerHTML y setTimeout.

   Todo lo que dice el juego esta en TEXTOS, justo abajo.
   {n} se cambia por un numero al mostrarlo.

   COMO VERIFICAR UN PUNTAJE DEL SALON DE LA FAMA
   El correo trae nombre, puntaje, semilla y codigo. Abre
   marea.html, abre la consola del navegador (F12) y escribe:
       codigoVerificacion("Ana", 27, 123456789)
   con el nombre exactamente como llego, el puntaje y la semilla.
   Si sale el mismo codigo que en el correo, el puntaje no se
   cambio a mano. Es una verificacion sencilla: alguien que lea
   este archivo podria fabricar un codigo, asi que sirve para
   evitar errores y trampas faciles, no ataques serios.
   Si el puntaje es bueno, agregalo en salon.js.
   ========================================================== */

var TEXTOS = {
  inicio: 'Hola, soy Vaporeon. Desde aquí veo pasar las olas y siempre sé cuál viene después. Cada ola trae un número. Adivina el siguiente y te digo si acertaste. Son 4 niveles de 10 olas, y pasas cada nivel con 7 aciertos.',
  botonEmpezar: '¡A leer las olas!',
  botonNivel: 'Empezar',
  botonSiguiente: 'Siguiente ola',
  botonSiguienteNivel: 'Siguiente nivel',
  botonReintentar: 'Intentar otra vez',
  botonOtraPartida: 'Jugar otra vez',
  botonPista: 'Ver pista',
  botonSinPista: 'Ocultar pista',
  botonSalon: 'Mandar mi puntaje',
  niveles: [
    {
      nombre: 'Olas chicas',
      intro: 'Empecemos fácil. Estas olas siguen una regla: la siguiente es (5 × la actual + 3) mod 16. Mod 16 quiere decir quedarte con el residuo de dividir entre 16, así que siempre sale un número del 0 al 15. Mira la última ola y toca la burbuja que sigue.',
      final: 'Las olas chicas solo pueden valer de 0 a 15 y cada una depende solo de la anterior. Por eso se repiten cada 16 olas: ese es el periodo del generador. Si anotas la secuencia una vez, ya la conoces para siempre.'
    },
    {
      nombre: 'Olas medianas',
      intro: 'Ahora las olas van del 0 al 63 y no te digo la regla. Es del mismo tipo: (a × ola + c) mod 64, con otros a y c. Fíjate en cómo cambia cada ola. Si te atoras, pide una pista.',
      final: 'Aunque no conocías a ni c, la regla nunca cambia, y con unas cuantas olas se puede deducir. Una computadora lo hace en un instante. Por eso estos generadores sirven para simular, pero no para guardar secretos.'
    },
    {
      nombre: 'Mapa de las olas',
      intro: 'Otra regla nueva, del 0 al 63. Esta vez dibujo cada par de olas seguidas como un punto: la ola actual hacia la derecha y la siguiente hacia arriba. Mira el mapa mientras juegas.',
      final: '¿Viste cómo los puntos caen sobre unas cuantas rectas? Uno por uno parecen al azar, pero juntos dejan ver la regla. Es lo mismo que muestra la figura de la página de Emiliano.'
    },
    {
      nombre: 'Mar abierto',
      intro: 'Último nivel: mar abierto. Estas olas salen de Math.random(), el generador del navegador, y van del 0 al 15. A ver si puedes con ellas.',
      final: 'Lo admito: no puedo leer el mar abierto. Math.random() también es determinista, pero guarda un estado interno enorme y no deja ver su regla, así que es casi imposible adivinarlo. Aun así no sirve para contraseñas: para eso se usa un generador criptográfico.'
    }
  ],
  regla: 'Regla: ola siguiente = (5 × ola + 3) mod 16',
  cualSigue: '¿Cuál ola sigue?',
  olas: 'Olas hasta ahora:',
  diferencias: 'Diferencias entre olas seguidas (mod 64):',
  mapa: 'Mapa: ola actual hacia la derecha, siguiente hacia arriba. El punto rojo es el más nuevo.',
  aciertos: [
    '¡Acertaste! Era el {n}.',
    '¡Eso! El {n}, justo lo que yo veía.',
    'Muy bien, era el {n}. Ya le agarraste la onda.'
  ],
  fallos: [
    'Casi. Era el {n}.',
    'No, era el {n}. ¡La siguiente sí!',
    'Era el {n}. Fíjate en las olas otra vez.'
  ],
  falloMarAbierto: 'Era el {n}. Ni yo lo vi venir.',
  noPaso: 'Acertaste {n} de 10 y necesitas 7. Las olas van a cambiar un poco. ¡Inténtalo otra vez!',
  fin: '¡Terminaste! Hiciste {n} aciertos en total. Si quieres salir en el Salón de la Fama, escribe tu nombre y mándame tu puntaje.',
  infoNivel: 'Nivel {n}',
  infoOla: 'Ola {n} de 10',
  infoAciertos: 'Aciertos: {n}',
  infoRacha: 'Racha: {n}',
  resumenTotal: 'Aciertos totales: {n}',
  resumenRacha: 'Racha máxima: {n}',
  resumenMejor: 'Tu mejor puntaje en esta compu: {n}',
  tuNombre: 'Tu nombre:',
  faltaNombre: 'Escribe tu nombre primero.',
  asuntoSalon: 'Salón de la Fama: Lectura de marea',
  correoNombre: 'Nombre',
  correoPuntaje: 'Puntaje',
  correoRacha: 'Racha máxima',
  correoSemilla: 'Semilla',
  correoCodigo: 'Código'
};

/* ---------- Generador interno del juego ----------
   Elige el punto de partida y las reglas a partir de la semilla
   de la partida (la hora), para que cada partida sea distinta. */
var estadoAzar = 1;
function azar(n) {
  estadoAzar = (estadoAzar * 69069 + 1) % 4294967296;
  return Math.floor(estadoAzar / 4294967296 * n);
}

function con(texto, n) { return texto.replace('{n}', n); }

/* ---------- Estado de la partida ---------- */
var j = {};
var MULTIPLICADORES = [5, 9, 13, 17, 21, 25, 29, 37, 41, 45, 53, 57, 61];

function nuevaPartida() {
  j.semilla = new Date().getTime() % 2147483647 + 1;
  estadoAzar = j.semilla;
  j.total = 0;
  j.racha = 0;
  j.rachaMax = 0;
  j.nivel = 0;
  decir(TEXTOS.inicio, 1);
  dibujar('<center>' + boton(TEXTOS.botonEmpezar, 'presentarNivel()') + '</center>');
}

function presentarNivel() {
  var n = TEXTOS.niveles[j.nivel];
  decir(n.intro, 1);
  dibujar('<center><font face="Georgia, Times New Roman" size="5" color="#99FFFF"><b>' +
          con(TEXTOS.infoNivel, j.nivel + 1) + ': ' + n.nombre + '</b></font><br><br>' +
          boton(TEXTOS.botonNivel, 'empezarNivel()') + '</center>');
}

function empezarNivel() {
  if (j.nivel == 0) { j.m = 16; j.a = 5; j.c = 3; }
  else if (j.nivel == 3) { j.m = 16; }
  else {
    j.m = 64;
    j.a = MULTIPLICADORES[azar(MULTIPLICADORES.length)];
    j.c = 2 * azar(32) + 1; /* c impar y a = 1 mod 4: periodo completo */
  }
  j.olas = [j.nivel == 3 ? Math.floor(Math.random() * 16) : azar(j.m)];
  for (var i = 0; i < 3; i++) j.olas[j.olas.length] = siguiente(j.olas[j.olas.length - 1]);
  j.ronda = 1;
  j.aciertosNivel = 0;
  j.pista = false;
  j.elegida = -1;
  decir(TEXTOS.niveles[j.nivel].intro, 1, true);
  dibujarRonda();
}

function siguiente(x) {
  if (j.nivel == 3) return Math.floor(Math.random() * 16);
  return (j.a * x + j.c) % j.m;
}

/* ---------- Una ola ---------- */
function elegir(n) {
  if (j.elegida >= 0) return;
  var correcta = siguiente(j.olas[j.olas.length - 1]);
  j.elegida = n;
  j.olas[j.olas.length] = correcta;
  if (n == correcta) {
    j.aciertosNivel++;
    j.racha++;
    if (j.racha > j.rachaMax) j.rachaMax = j.racha;
    decir(con(TEXTOS.aciertos[azar(TEXTOS.aciertos.length)], correcta), 2);
  } else {
    j.racha = 0;
    var t = j.nivel == 3 ? TEXTOS.falloMarAbierto : TEXTOS.fallos[azar(TEXTOS.fallos.length)];
    decir(con(t, correcta), 3);
  }
  dibujarRonda();
}

function siguienteOla() {
  if (j.ronda == 10) { terminarNivel(); return; }
  j.ronda++;
  j.elegida = -1;
  decir(TEXTOS.cualSigue, 1, true);
  dibujarRonda();
}

function terminarNivel() {
  if (j.nivel < 3 && j.aciertosNivel < 7) {
    decir(con(TEXTOS.noPaso, j.aciertosNivel), 3);
    dibujar('<center>' + boton(TEXTOS.botonReintentar, 'empezarNivel()') + '</center>');
    return;
  }
  j.total += j.aciertosNivel;
  if (j.nivel < 3) {
    decir(TEXTOS.niveles[j.nivel].final, 2);
    j.nivel++;
    dibujar('<center>' + boton(TEXTOS.botonSiguienteNivel, 'presentarNivel()') + '</center>');
  } else {
    terminarPartida();
  }
}

function terminarPartida() {
  var mejor = parseInt(leerCookie('Mejor'), 10);
  if (isNaN(mejor) || j.total > mejor) { mejor = j.total; guardarCookie('Mejor', String(mejor)); }
  decir(TEXTOS.niveles[3].final + ' ' + con(TEXTOS.fin, j.total), 1);
  var h = '<center><table cellpadding="8" cellspacing="0" border="1" bordercolor="#33CCCC" bgcolor="#004C4C"><tr><td>';
  h += letra(2, '#FFFFFF', con(TEXTOS.resumenTotal, j.total) + '<br>' + con(TEXTOS.resumenRacha, j.rachaMax) +
             '<br>' + con(TEXTOS.resumenMejor, mejor));
  h += '</td></tr></table><br>';
  h += '<form name="salon" action="#" onsubmit="mandarPuntaje(); return false;">';
  h += letra(2, '#FFFF99', '<b>' + TEXTOS.tuNombre + '</b>') + ' <input type="text" name="nombre" size="20" maxlength="30"> ';
  h += '<input type="submit" value="' + TEXTOS.botonSalon + '"></form><br>';
  h += boton(TEXTOS.botonOtraPartida, 'nuevaPartida()') + '</center>';
  dibujar(h);
}

/* ---------- Salon de la Fama ---------- */
function codigoVerificacion(nombre, puntaje, semilla) {
  var h = semilla % 4294967296;
  var s = nombre + '|' + puntaje;
  for (var i = 0; i < s.length; i++) h = (h * 69069 + s.charCodeAt(i) + 1) % 4294967296;
  var t = h.toString(36).toUpperCase();
  while (t.length < 7) t = '0' + t;
  return t;
}

function mandarPuntaje() {
  var nombre = document.salon.nombre.value.replace(/^\s+|\s+$/g, '');
  if (!nombre) { alert(TEXTOS.faltaNombre); return; }
  var cuerpo = TEXTOS.correoNombre + ': ' + nombre + '\n' + TEXTOS.correoPuntaje + ': ' + j.total + '\n' +
               TEXTOS.correoRacha + ': ' + j.rachaMax + '\n' + TEXTOS.correoSemilla + ': ' + j.semilla + '\n' +
               TEXTOS.correoCodigo + ': ' + codigoVerificacion(nombre, j.total, j.semilla);
  location.href = 'mailto:' + CORREO + '?subject=' + encodeURIComponent(TEXTOS.asuntoSalon) +
                  '&body=' + encodeURIComponent(cuerpo);
}

/* ---------- Dibujo ---------- */
function letra(tam, color, texto) {
  return '<font face="Verdana, Arial" size="' + tam + '" color="' + color + '">' + texto + '</font>';
}

function boton(texto, accion) {
  return '<input type="button" value="' + texto + '" onclick="' + accion + '" style="font-size: 16px; padding: 6px 14px;">';
}

function dibujar(h) { document.getElementById('juego').innerHTML = h; }

function dibujarRonda() {
  var h = '', i;
  h += '<table width="100%" cellpadding="4" cellspacing="0" border="0" bgcolor="#003333"><tr><td align="center">';
  h += letra(2, '#99FFFF', '<b>' + con(TEXTOS.infoNivel, j.nivel + 1) + ': ' + TEXTOS.niveles[j.nivel].nombre + '</b>') + ' &nbsp; ';
  h += letra(2, '#FFFFFF', con(TEXTOS.infoOla, j.ronda) + ' &nbsp; ' + con(TEXTOS.infoAciertos, j.aciertosNivel) +
                           ' &nbsp; ' + con(TEXTOS.infoRacha, j.racha));
  h += '</td></tr></table><br>';
  if (j.nivel == 0) h += '<center>' + letra(2, '#FFFF99', '<b>' + TEXTOS.regla + '</b>') + '</center><br>';

  /* olas a la vista; la ultima se acaba de revelar si ya contesto */
  var vistas = j.elegida >= 0 ? j.olas.length - 1 : j.olas.length;
  h += letra(2, '#CCFFFF', TEXTOS.olas) + '<br>';
  h += '<table cellpadding="5" cellspacing="2" border="0"><tr>';
  for (i = 0; i < j.olas.length; i++) {
    var color = i == vistas ? (j.elegida == j.olas[i] ? '#336633' : '#663333') : '#004C4C';
    h += '<td bgcolor="' + color + '" align="center" width="26">' + letra(2, '#FFFFFF', '<b>' + j.olas[i] + '</b>') + '</td>';
  }
  if (j.elegida < 0) h += '<td bgcolor="#008080" align="center" width="26">' + letra(2, '#FFFF99', '<b>?</b>') + '</td>';
  h += '</tr></table>';

  if (j.nivel == 1 || j.nivel == 2) {
    h += '<br>' + boton(j.pista ? TEXTOS.botonSinPista : TEXTOS.botonPista, 'alternarPista()');
    if (j.pista) {
      var d = [];
      for (i = 1; i < j.olas.length; i++) d[d.length] = (j.olas[i] - j.olas[i - 1] + j.m) % j.m;
      h += '<br>' + letra(2, '#CCFFFF', TEXTOS.diferencias + ' <b>' + d.join(', ') + '</b>');
    }
  }
  if (j.nivel == 2) h += '<br><br>' + htmlMapa();

  h += '<br><br><center>';
  if (j.elegida >= 0) {
    h += boton(j.ronda == 10 ? TEXTOS.botonSiguienteNivel : TEXTOS.botonSiguiente, 'siguienteOla()');
  } else {
    h += htmlBurbujas();
  }
  h += '</center>';
  dibujar(h);
}

function htmlBurbujas() {
  var h = '<table cellpadding="0" cellspacing="4" border="0">';
  for (var n = 0; n < j.m; n++) {
    if (n % 8 == 0) h += '<tr>';
    h += '<td width="44" height="44" align="center" background="img/burbuja.gif" onclick="elegir(' + n + ')" style="cursor: pointer;">';
    h += letra(2, '#FFFFFF', '<b>' + n + '</b>') + '</td>';
    if (n % 8 == 7) h += '</tr>';
  }
  return h + '</table>';
}

/* Pares (ola, siguiente) como puntos sobre una rejilla de 64 x 64,
   4 pixeles por unidad. El punto mas nuevo va en rojo. */
function htmlMapa() {
  var h = letra(1, '#CCFFFF', TEXTOS.mapa) + '<br>';
  h += '<div style="position: relative; width: 256px; height: 256px; background: url(img/rejilla.gif);">';
  var ultimo = j.olas.length - 2;
  for (var i = 0; i + 1 < j.olas.length; i++) {
    var img = i == ultimo ? 'punto-nuevo.gif' : 'punto.gif';
    h += '<img src="img/' + img + '" width="4" height="4" alt="" style="position: absolute; left: ' +
         (j.olas[i] * 4) + 'px; top: ' + ((63 - j.olas[i + 1]) * 4) + 'px;">';
  }
  return h + '</div>';
}

function alternarPista() { j.pista = !j.pista; dibujarRonda(); }

/* ---------- Cuadro de dialogo: letra por letra ----------
   Un toque en el cuadro muestra todo el texto de una vez.
   Con rapido = true el texto aparece completo sin animacion. */
var dialogo = { texto: '', i: 0, reloj: null };

function decir(texto, cara, rapido) {
  document.getElementById('vaporeon').src = 'img/vaporeon-' + cara + '.gif';
  if (dialogo.reloj) clearTimeout(dialogo.reloj);
  dialogo.texto = texto;
  dialogo.i = rapido ? texto.length : 0;
  escribirLetra();
}

function escribirLetra() {
  document.getElementById('texto').innerHTML = dialogo.texto.substring(0, dialogo.i);
  if (dialogo.i < dialogo.texto.length) {
    dialogo.i++;
    dialogo.reloj = setTimeout('escribirLetra()', 22);
  } else {
    dialogo.reloj = null;
  }
}

function completarTexto() {
  if (dialogo.reloj) clearTimeout(dialogo.reloj);
  dialogo.i = dialogo.texto.length;
  escribirLetra();
}
