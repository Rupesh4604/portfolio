/*
  Exports the project-card scenes (the inline SVGs commented out in src/components/site/ProjectArt.jsx)
  as JSON, for scripts/art/to-svg.py to turn into the static files in public/art/.

  How to regenerate the art:
  1. In ProjectArt.jsx, uncomment the original scenes and point PROJECT_ART back at the scene
     components, with ArtCarousel rendering <Scene /> (as in git history before the switch to files).
  2. `npm run dev`, open http://localhost:5173/projects, and start a server that saves POSTed files,
     e.g. a few lines of Node listening on 127.0.0.1:5199 that writes the body to <dir>/<path>.
  3. Paste this file into the browser console, then run, one mode at a time:
       light:  await exportArt("light")                     (no .dark class)
       glass:  document.documentElement.classList.add("dark"); await exportArt("glass")
       bold:   phone emulation (375 px wide, touch), reload, add .dark, paste again, await exportArt("bold")
  4. python scripts/art/to-svg.py <dir>   (pip install fonttools brotli)
  5. Restore ProjectArt.jsx to render the files.

  Colours are read from the computed styles, so each file carries that mode's palette.
  Text is exported as per-character positions and drawn as glyph outlines by to-svg.py.
*/
/* eslint-disable */
async function exportArt(theme, sink = "http://127.0.0.1:5199/") {
  const names = ["agent-triage", "agent-retrieval", "agent-guardrail", "hub-dashboard", "hub-tasks", "hub-planner", "hub-extension", "hsi-cube", "hsi-model", "hsi-map", "arch-prompt", "arch-bench", "arch-tasks"];
  const cv = document.createElement("canvas"); cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const col = (v) => {
    if (!v || v === "none") return null;
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = v; cx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = cx.getImageData(0, 0, 1, 1).data;
    if (a === 0) return { c: "none", a: 0 };
    return { c: "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join(""), a: +(a / 255).toFixed(3) };
  };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const SHAPES = new Set(["path", "rect", "circle", "line", "ellipse", "polygon", "polyline"]);
  const out = {};
  const svgs = [...document.querySelectorAll('svg[viewBox="0 0 400 240"]')];
  if (svgs.length !== names.length) throw new Error(`expected ${names.length} scenes, got ${svgs.length}`);
  svgs.forEach((svg, k) => {
    const texts = [];
    const conv = (el) => {
      const tag = el.tagName.toLowerCase();
      if (tag === "text") {
        const runs = [];
        let idx = 0;
        const walk = (node) => {
          for (const n of node.childNodes) {
            if (n.nodeType === 3) {
              const cs = getComputedStyle(n.parentElement);
              const f = col(cs.fill);
              for (const ch of n.data) {
                let p = null; try { p = el.getStartPositionOfChar(idx); } catch (e) {}
                runs.push({ ch, x: p ? +p.x.toFixed(3) : null, y: p ? +p.y.toFixed(3) : null, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, mono: /mono|consolas|menlo/i.test(cs.fontFamily), fill: f.c, fa: f.a });
                idx += ch.length;
              }
            } else if (n.nodeType === 1) walk(n);
          }
        };
        walk(el);
        texts.push(runs);
        const tr = el.getAttribute("transform");
        return `<g data-ph="${texts.length - 1}"${tr ? ` transform="${esc(tr)}"` : ""}/>`;
      }
      const cs = getComputedStyle(el);
      const attrs = [];
      for (const a of el.attributes) {
        if (["class", "style", "role", "aria-label", "aria-hidden", "preserveAspectRatio", "fill", "stroke"].includes(a.name)) continue;
        attrs.push(`${a.name}="${esc(a.value)}"`);
      }
      if (SHAPES.has(tag)) {
        if (el.getAttribute("fill") === "none") attrs.push('fill="none"');
        else { const f = col(cs.fill); if (!f || f.c === "none") attrs.push('fill="none"'); else { attrs.push(`fill="${f.c}"`); if (f.a < 1) attrs.push(`fill-opacity="${f.a}"`); } }
        const s = col(cs.stroke);
        if (s && s.c !== "none") { attrs.push(`stroke="${s.c}"`); if (s.a < 1) attrs.push(`stroke-opacity="${s.a}"`); if (!el.hasAttribute("stroke-width")) attrs.push(`stroke-width="${parseFloat(cs.strokeWidth)}"`); }
      }
      if (tag !== "svg" && cs.opacity !== "1") attrs.push(`opacity="${cs.opacity}"`);
      const kids = [...el.children].map(conv).join("");
      if (tag === "svg") return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="400" height="240">${kids}</svg>`;
      return `<${tag}${attrs.length ? " " + attrs.join(" ") : ""}${kids ? `>${kids}</${tag}>` : "/>"}`;
    };
    out[names[k]] = { label: svg.getAttribute("aria-label"), svg: conv(svg), texts };
  });
  const r = await fetch(`${sink}${theme}.json`, { method: "POST", body: JSON.stringify(out) });
  return r.text();
}
