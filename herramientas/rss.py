"""Genera archivo/rss.xml (RSS 0.91) a partir de archivo/entradas.js.

Correlo desde la carpeta EmiSite cada vez que agregues una entrada:

    python3 herramientas/rss.py
"""
import html
import json
import re
from pathlib import Path
from xml.sax.saxutils import escape

RAIZ = Path(__file__).resolve().parent.parent
SITIO = "https://emiliano1502.github.io/EmiSite/archivo/"
MAXIMO = 15  # RSS 0.91 admite hasta 15 items


def leer_entradas():
    texto = (RAIZ / "archivo" / "entradas.js").read_text(encoding="utf-8")
    entradas = []
    for bloque in re.findall(r"^entrada\(\{(.*?)^\}\);", texto, re.S | re.M):
        datos = {}
        for clave, valor in re.findall(r'^\s*(\w+):\s*("(?:[^"\\]|\\.)*"|\[.*?\])\s*,?\s*$', bloque, re.M):
            datos[clave] = json.loads(valor)
        entradas.append(datos)
    return entradas


def texto_plano(h, largo=500):
    t = html.unescape(re.sub(r"<[^>]+>", " ", h))
    t = re.sub(r"\s+", " ", t).strip()
    return t if len(t) <= largo else t[: largo - 3].rsplit(" ", 1)[0] + "..."


def generar():
    items = []
    for e in leer_entradas()[:MAXIMO]:
        items.append(
            "  <item>\n"
            f"    <title>{escape(html.unescape(e['titulo']))}</title>\n"
            f"    <link>{SITIO}bitacora.html?e={escape(e['id'])}</link>\n"
            f"    <description>{escape(texto_plano(e['texto']))}</description>\n"
            "  </item>"
        )
    xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<rss version="0.91">\n'
        "<channel>\n"
        "  <title>EMI'S WORLD</title>\n"
        f"  <link>{SITIO}bitacora.html</link>\n"
        "  <description>El diario de Emi: matemáticas, tareas y otras cosas :)</description>\n"
        "  <language>es-mx</language>\n"
        + "\n".join(items)
        + "\n</channel>\n</rss>\n"
    )
    salida = RAIZ / "archivo" / "rss.xml"
    salida.write_text(xml, encoding="utf-8")
    print(f"{salida.relative_to(RAIZ)}: {len(items)} entradas")


if __name__ == "__main__":
    generar()
