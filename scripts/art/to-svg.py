"""Turn the exported project-card scenes into static SVG files in public/art/.

Input: <dir>/light.json, glass.json, bold.json, written by scripts/art/export-scenes.js
(one per theme: A Editorial light, C Glass dark desktop, D Bold dark phone).
Each scene's <text> is replaced by glyph outlines, so the files hold no readable text:
crawlers and AI agents see an image, not stray labels like "99.80%" or "Plan my day".

Usage (needs fonttools and brotli):  python scripts/art/to-svg.py <dir-with-json>
"""
import json
import re
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
GEIST = ROOT / "node_modules/@fontsource-variable/geist/files"
MONO = Path("C:/Windows/Fonts/consola.ttf")  # what ui-monospace resolves to on Windows
OUT = ROOT / "public/art"


def num(x):
    s = f"{x:.1f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


_sans = {}


def sans(weight):
    if weight not in _sans:
        fonts = []
        for sub in ("latin", "latin-ext"):
            f = TTFont(GEIST / f"geist-{sub}-wght-normal.woff2")
            fonts.append(instantiateVariableFont(f, {"wght": weight}))
        _sans[weight] = fonts
    return _sans[weight]


_fallback = []


def fallback():
    """Characters Geist lacks (such as the arrow); the browser drew them with Segoe UI."""
    if not _fallback:
        _fallback.append(TTFont("C:/Windows/Fonts/segoeui.ttf"))
        _fallback.append(TTFont("C:/Windows/Fonts/seguisym.ttf"))
    return _fallback


_mono = []


def mono():
    if not _mono:
        _mono.append(TTFont(MONO))
    return _mono


def outline(run):
    """SVG path data for one character at its laid-out position."""
    if run["ch"].isspace() or run["x"] is None:
        return ""
    for font in (mono() if run["mono"] else sans(run["weight"])) + fallback():
        cmap = font.getBestCmap()
        name = cmap.get(ord(run["ch"]))
        if not name:
            continue
        gs = font.getGlyphSet()
        s = run["size"] / font["head"].unitsPerEm
        pen = SVGPathPen(gs, ntos=num)
        gs[name].draw(TransformPen(pen, (s, 0, 0, -s, run["x"], run["y"])))
        return pen.getCommands()
    raise SystemExit(f"no glyph for {run['ch']!r}")


def text_paths(runs):
    """One <path> per stretch of characters that share a colour."""
    out, cur, key = [], [], None
    for r in runs:
        k = (r["fill"], r["fa"])
        if k != key and cur:
            out.append((key, cur))
            cur = []
        key = k
        cur.append(outline(r))
    if cur:
        out.append((key, cur))
    html = []
    for (fill, fa), parts in out:
        d = "".join(parts)
        if not d or fill == "none":
            continue
        op = f' fill-opacity="{fa}"' if fa < 1 else ""
        html.append(f'<path fill="{fill}"{op} d="{d}"/>')
    return "".join(html)


def main(src):
    OUT.mkdir(parents=True, exist_ok=True)
    for theme in ("light", "glass", "bold"):
        scenes = json.loads((Path(src) / f"{theme}.json").read_text(encoding="utf-8"))
        for name, sc in scenes.items():
            def fill(m):
                tr = m.group(2)
                inner = text_paths(sc["texts"][int(m.group(1))])
                return f'<g transform="{tr}">{inner}</g>' if tr else inner

            svg = re.sub(r'<g data-ph="(\d+)"(?: transform="([^"]*)")?/>', fill, sc["svg"])
            (OUT / f"{name}-{theme}.svg").write_text(svg + "\n", encoding="utf-8")
            print(f"{name}-{theme}.svg  {len(svg) // 1024} KB")


if __name__ == "__main__":
    main(sys.argv[1])
