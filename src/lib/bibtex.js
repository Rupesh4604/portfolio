// Build BibTeX entries from publicationsData entries.

const clean = (s = "") => s.replace(/\s*\(co-author\)\s*/gi, "").trim();

// Shown as written in the data, including the "(co-author)" marker.
export function displayAuthors(authors = "") {
  return authors.trim();
}

// A co-authored entry whose list ends in "et al." has an unknown author order,
// so no BibTeX is generated for it until the full list is in the data.
export function hasCitableAuthors(p) {
  return !(/\(co-author\)/i.test(p.authors || "") && /et al\.?/i.test(p.authors || ""));
}

function bibAuthors(authors = "") {
  return clean(authors)
    .replace(/\s+et al\.?$/i, ", others")
    .split(/\s*,\s*/)
    .filter(Boolean)
    .join(" and ");
}

function kind(status = "") {
  if (/journal/i.test(status)) return { type: "article", venueField: "journal" };
  if (/chapter/i.test(status)) return { type: "incollection", venueField: "booktitle" };
  return { type: "inproceedings", venueField: "booktitle" };
}

export function bibKey(p) {
  const first =
    clean(p.authors)
      .replace(/\s+et al\.?$/i, "")
      .split(",")[0]
      .trim()
      .split(/\s+/)
      .pop() || "paper";
  const word = (p.title.match(/[A-Za-z]{4,}/) || ["paper"])[0];
  return `${first}${p.bib?.year || p.year}${word}`.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Fields in BibTeX order. `p.bib` (publicationsData) gives the clean venue name and the
// volume/number/pages/series/publisher; without it the display `venue` is used.
export function toBibtex(p) {
  const { type, venueField } = kind(p.status);
  const b = p.bib || {};
  const fields = [
    ["title", `{${p.title}}`],
    ["author", bibAuthors(p.authors)],
    [venueField, b[venueField] || p.venue],
    ["series", b.series],
    ["volume", b.volume],
    ["number", b.number],
    ["pages", b.pages],
    ["year", b.year || p.year],
    ["publisher", b.publisher],
    ["doi", (p.doi || "").replace(/^https?:\/\/(dx\.)?doi\.org\//, "")],
    ["url", p.link || p.doi],
  ].filter(([, v]) => v);
  const w = Math.max(...fields.map(([k]) => k.length));
  return `@${type}{${bibKey(p)},\n${fields.map(([k, v]) => `  ${k.padEnd(w)} = {${v}}`).join(",\n")}\n}`;
}
