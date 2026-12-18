// Acceso directo al archivo personal; la ruta sale de la semilla para que sirva también en en/
if (location.hash === "#archivo-04") {
  location.replace(document.getElementById("semilla").getAttribute("href"));
}

// Botón "Guardar como PDF": abre el diálogo de impresión con la hoja de estilo de impresión
const printButton = document.getElementById("imprimir");
if (printButton) printButton.addEventListener("click", () => window.print());

// Figura del hero: pares consecutivos de un generador congruencial lineal
(function () {
  const group = document.getElementById("points");
  const toggle = document.getElementById("toggle");
  if (!group || !toggle) return;

  const M = 256, A = 9, C = 1, N = 256;
  const SIZE = 300, PAD = 8;
  const scale = (u) => PAD + u * (SIZE - 2 * PAD);

  // Período completo: (a - 1) divisible entre 4 y c impar con m = 2^8
  const lcg = [];
  let x = 0;
  for (let i = 0; i <= N; i++) { lcg.push(x / M); x = (A * x + C) % M; }
  const lcgPairs = Array.from({ length: N }, (_, i) => [lcg[i], lcg[i + 1]]);

  const randomPairs = () => {
    const r = Array.from({ length: N + 1 }, Math.random);
    return Array.from({ length: N }, (_, i) => [r[i], r[i + 1]]);
  };

  const ns = "http://www.w3.org/2000/svg";
  // El primer punto (la semilla, esquina inferior izquierda) es la entrada al archivo personal
  const circles = lcgPairs.map(([u, v]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("r", "2.1");
    c.setAttribute("cx", scale(u).toFixed(2));
    c.setAttribute("cy", scale(1 - v).toFixed(2));
    group.appendChild(c);
    return c;
  });

  const draw = (pairs) => pairs.forEach(([u, v], i) => {
    circles[i].style.cx = scale(u).toFixed(2) + "px";
    circles[i].style.cy = scale(1 - v).toFixed(2) + "px";
  });
  draw(lcgPairs);

  const capLcg = document.getElementById("caption-lcg");
  const capRand = document.getElementById("caption-rand");
  let showingLcg = true;

  // El texto alterno del botón vive en data-otro para no repetir cada idioma aquí
  toggle.addEventListener("click", () => {
    showingLcg = !showingLcg;
    draw(showingLcg ? lcgPairs : randomPairs());
    capLcg.hidden = !showingLcg;
    capRand.hidden = showingLcg;
    toggle.closest("figure").classList.toggle("random", !showingLcg);
    [toggle.textContent, toggle.dataset.otro] = [toggle.dataset.otro, toggle.textContent];
  });
})();
