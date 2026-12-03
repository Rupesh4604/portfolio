import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { posts } from "../data/postsData";
import { site } from "../data/siteData";
import { fmtDate, tagLabel } from "../lib/derived";
import { clean } from "../lib/sanitize";
import { routeMeta } from "../lib/seo";
import Page from "../components/site/Page.jsx";
import NotFound from "./NotFound.jsx";

const ORIGIN = "https://rupeshmediboyina.dev";

// One blog post at /blog/<slug>. Drafts (no body yet) show the summary and "Full post coming soon",
// and are marked noindex here and in the prerendered HTML (scripts/routes.mjs, scripts/prerender.mjs).
export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  const META = routeMeta(post.url);
  const url = `${ORIGIN}${post.url}`;
  const draft = post.draft || !post.body;
  // About 220 words a minute, counted on the text without tags.
  const minutes = draft ? 0 : Math.max(1, Math.round(post.body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));

  return (
    <Page className="page-enter">
      <Helmet>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
        <link rel="canonical" href={url} />
        {draft && <meta name="robots" content="noindex, follow" />}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={META.title} />
        <meta property="og:description" content={META.description} />
        <meta property="og:url" content={url} />
        <meta name="twitter:title" content={META.title} />
        <meta name="twitter:description" content={META.description} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            url,
            ...(draft ? {} : { datePublished: post.date }),
            author: { "@type": "Person", name: site.name, url: `${ORIGIN}/` },
            keywords: post.tags.map(tagLabel).join(", "),
          })}
        </script>
      </Helmet>

      <article className="mx-auto max-w-[720px] pt-[clamp(28px,4vw,64px)]">
        <Link to="/blog" className="inline-flex min-h-11 items-center gap-1.5 text-sm text-mu hover:text-ac">
          <span aria-hidden="true">←</span> All posts
        </Link>
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            {post.tags.slice(0, 2).map((t, i) => (
              <span key={t} className={i === 0 ? "tag" : "tag-line"}>{tagLabel(t)}</span>
            ))}
            <span className="text-sm text-mu">{draft ? "Coming soon" : `${fmtDate(post.date)} · ${minutes} min read`}</span>
          </div>
          <h1 className="h1-page mt-5">{post.title}</h1>
          <p className="m-0 mt-[22px] text-[clamp(17px,1.6vw,20px)] leading-[1.6] text-i2">{post.summary}</p>
        </header>

        {draft ? (
          <div className="cd mt-12 p-7">
            <p className="m-0 text-base font-medium text-ink">Full post coming soon.</p>
            <p className="m-0 mt-2 text-[15px] leading-[1.6] text-i2">
              This post is being written. <Link to="/blog" className="lk">See all posts</Link>.
            </p>
          </div>
        ) : (
          <div
            className="rich post-body mt-12 text-[17px] leading-[1.75] text-i2"
            dangerouslySetInnerHTML={{ __html: clean(post.body) }}
          />
        )}
      </article>
    </Page>
  );
}
