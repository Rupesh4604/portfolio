// Facts computed from src/data so nothing numeric is hand-written in the UI.
import { publications } from "../data/publicationsData.js";
import { work } from "../data/internshipData.js";
import { education } from "../data/educationData.js";
import { beyondLinks } from "../data/beyondData.js";
import { posts } from "../data/postsData.js";

const numWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const countWord = (n) => numWords[n] ?? String(n);

const years = publications.map((p) => Number(p.year)).filter(Boolean);
export const paperCount = publications.length;
export const paperYears =
  years.length === 0
    ? ""
    : Math.min(...years) === Math.max(...years)
      ? String(years[0])
      : `${Math.min(...years)} to ${Math.max(...years)}`;

const journals = publications.filter((p) => /journal/i.test(p.status)).length;
const conferences = publications.filter((p) => /conference/i.test(p.status)).length;
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
export const paperSplit = [
  journals && plural(journals, "journal article"),
  conferences && plural(conferences, "conference paper"),
]
  .filter(Boolean)
  .join(", ");

// Short venue name: text before the first comma, without a trailing "(Publisher)".
export const venueShort = (v = "") => v.split(",")[0].replace(/\s*\([^)]*\)\s*$/, "").trim();
// A paper's venue in lists: its own `venueLabel` if set, else the short venue name.
export const venueName = (p) => p.venueLabel || venueShort(p.venue);

// "Esri R&D Center - GeoAI" -> "Esri R&D"
export const currentRole = work[0]
  ? {
      role: work[0].role,
      org: work[0].organization.replace(/\s+Center\b.*$/, "").replace(/\s+-\s+.*$/, ""),
      orgFull: work[0].organization,
      since: work[0].duration.split(/\s+-\s+/)[0],
    }
  : null;

export const latestDegree = education[0];

export const credentials = [
  currentRole?.org,
  latestDegree && `${latestDegree.degreeShort}, ${latestDegree.short}`,
  // Conference papers are left out: their venue is a proceedings series, not a credential.
  ...new Set(publications.filter((p) => p.status !== "Conference paper").map(venueName)),
].filter(Boolean);

// Posts worth surfacing: everything except housekeeping ("meta") posts. Newest first.
export const articles = posts.filter((p) => !p.tags.includes("meta"));

// "2026-09-14" -> "Sept 2026". Written out by hand: the first toLocaleDateString call blocks a phone
// for about 200 ms while the browser loads its locale data.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];
export const fmtDate = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

// What a post list shows in place of the date: "Coming soon" for drafts.
export const postWhen = (p) => (p.draft ? "Coming soon" : fmtDate(p.date));

// "machine-learning" -> "Machine learning"
export const tagLabel = (t = "") =>
  (t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " ")).replace(/\b(ai|ml|nlp)\b/gi, (m) => m.toUpperCase());
export const paperCollections = beyondLinks.filter((l) => l.category === "Research");
