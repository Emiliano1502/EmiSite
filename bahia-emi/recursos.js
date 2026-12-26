/* ==========================================================
   BAHIA EMI :: recursos.js
   Aqui viven los apuntes, examenes, musica y repos.

   COMO AGREGAR UN RECURSO
   1. Sube el PDF a Google Drive y copia el enlace para
      compartir (que diga "Cualquier persona con el enlace").
   2. Abre agregar.html, llena el formulario y pulsa
      "Generar codigo" (o copia el ejemplo de abajo a mano).
   3. Pega el bloque JUSTO DEBAJO de la linea
      ===== PEGA AQUI =====  (el mas nuevo va hasta arriba).
   4. Guarda, haz commit y push.

   Ejemplo:

     recurso({
       tipo: "apuntes",
       materia: "Calculo I",
       titulo: "Limites y continuidad",
       autor: "Nombre de quien los hizo",
       semestre: "2026-1",
       enlace: "https://drive.google.com/...",
       fecha: "2026-12-26",
       nota: "Incluye ejercicios resueltos de clase."
     });

   tipo puede ser: "apuntes", "apuntes del profesor",
   "extraordinario pasado", "musica" o "repo".
   Los tres primeros salen en apuntes.html; "musica" en
   musica.html y "repo" en repos.html.
   fecha es el dia en que lo agregas: durante 14 dias sale
   con el letrero NUEVO.
   Solo apuntes y examenes pasados para estudiar, nunca tareas
   resueltas. Pide permiso a quien hizo el material.
   Acentos: escribelos tal cual, el archivo esta en UTF-8.
   ========================================================== */

var RECURSOS = [];
function recurso(datos) { RECURSOS[RECURSOS.length] = datos; }

/* ===== PEGA AQUI ===== */

