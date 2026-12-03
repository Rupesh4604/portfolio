import survey from "./posts/survey-geospatial-foundation-models.js";
import dinov3 from "./posts/dinov3-for-remote-sensing.js";
import vlms from "./posts/understanding-vlms.js";

// Blog posts, published on this site at /blog/<slug> (same in every mode).
//
// title    post title (also gives the slug)
// slug     URL part: /blog/<slug>
// date     ISO date; for a draft it is only used for ordering
// summary  one or two sentences for lists and the page's description
// tags     first tag is the topic chip on /blog
// draft    true until the post is written: the page shows "Coming soon", is marked
//          noindex and is left out of the sitemap
// body     the post itself as HTML (sanitised when shown); empty for drafts
//
// To publish a post: write `body` (one module per post in src/data/posts/, a plain JS string,
// because the Node build scripts import this file), set the real `date`, remove `draft`.
// Posts are listed in this order, newest first; the first is Home's "Latest post".
const raw = [
  {
    title: "A Survey of Geospatial Foundation Models",
    slug: "a-survey-of-geospatial-foundation-models",
    date: "2026-09-14",
    summary:
      "What geospatial foundation models are, how they are pre-trained on satellite imagery, how they are benchmarked, and when one beats a plain supervised model.",
    tags: ["geospatial-ai", "foundation-models"],
    body: survey,
  },
  {
    title: "DINOv3 for Remote Sensing: A Review",
    slug: "dinov3-for-remote-sensing-a-review",
    date: "2026-06-08",
    summary:
      "How Meta's self-supervised DINOv3 transfers to satellite imagery, what its satellite-trained model adds, and what still needs a remote-sensing-specific model.",
    tags: ["remote-sensing", "self-supervised"],
    body: dinov3,
  },
  {
    title: "Understanding VLMs",
    slug: "understanding-vlms",
    date: "2026-02-23",
    summary:
      "How vision-language models connect images and text: contrastive encoders like CLIP, generative models like LLaVA, how an image becomes tokens, and where they fail.",
    tags: ["vision-language", "multimodal"],
    body: vlms,
  },
];

export const posts = raw.map((p) => ({ ...p, url: `/blog/${p.slug}` }));
