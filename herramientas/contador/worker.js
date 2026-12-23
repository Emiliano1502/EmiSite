// Contador de visitas de EMI'S WORLD (Cloudflare Worker + D1).
//
//   /contar  suma una visita y devuelve el total
//   /ver     solo devuelve el total
//
// Responde JavaScript (`var VISITAS_TOTAL = 123;`) para que el blog lo
// cargue con un <script> normal, como los contadores de antes.

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== "/contar" && pathname !== "/ver") {
      return new Response("No encontrado", { status: 404 });
    }

    // Solo cuentan las visitas que vienen del blog publicado.
    const origen = request.headers.get("Referer") || "";
    const contar = pathname === "/contar" && origen.startsWith(env.SITIO);

    const fila = contar
      ? await env.DB.prepare(
          "UPDATE visitas SET total = total + 1 WHERE id = 'archivo' RETURNING total"
        ).first()
      : await env.DB.prepare("SELECT total FROM visitas WHERE id = 'archivo'").first();

    const total = fila ? fila.total : 0;
    return new Response(`var VISITAS_TOTAL = ${total};\n`, {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};
