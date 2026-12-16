import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { projects, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} case study`,
    description: p.summary,
    openGraph: { images: [`/work/${p.slug}.png`] },
  };
}

/** Turns a project's case-study.md (synced from its repo) into HTML for this page. */
async function loadCaseStudy(slug: string) {
  const raw = await readFile(join(process.cwd(), "content", `${slug}.md`), "utf8");
  // Drop the title + header block (shown from site data instead) and the short card blurb.
  let body = raw.slice(raw.indexOf("\n---") + 4);
  body = body.replace(/## Short version[\s\S]*?(?=\n## )/, "");
  // The thumbnail is shown at the top; other images point at the copies in /public/work/<slug>/.
  body = body.replace(/!\[[^\]]*\]\(thumbnail@2x\.png\)\n?/g, "");
  body = body.replace(/(!\[[^\]]*\]\()(?!https?:)([^)]+)\)/g, `$1/work/${slug}/$2)`);
  return marked.parse(body, { async: false });
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${site.url}/work/${p.slug}#creativework`,
    name: p.name,
    description: p.summary,
    url: `${site.url}/work/${p.slug}`,
    image: `${site.url}/work/${p.slug}.png`,
    genre: p.kind,
    keywords: [...p.stack, p.kind],
    creator: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
    },
    author: {
      "@id": `${site.url}/#person`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/work/${p.slug}`,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
    },
    inLanguage: "en",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${site.url}/work/${p.slug}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "All Work",
        item: `${site.url}/#work`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: p.name,
        item: `${site.url}/work/${p.slug}`,
      },
    ],
  };
  const next = projects[(index + 1) % projects.length];
  const html = await loadCaseStudy(slug);

  return (
    <article className="mx-auto max-w-3xl px-6 pb-24 pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/#work" className="text-sm text-muted transition-colors hover:text-fg">
        ← All work
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-accent">{p.kind}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{p.name}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{p.summary}</p>

      <dl className="mt-8 grid gap-6 border-y border-line py-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted">Role</dt>
          <dd className="mt-1 font-medium">Design, build and deploy (solo)</dd>
        </div>
        <div>
          <dt className="text-muted">Stack</dt>
          <dd className="mt-1 font-medium">{p.stack.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-muted">Links</dt>
          <dd className="mt-1 flex gap-4 font-medium">
            <a href={p.live} target="_blank" rel="noopener" className="text-accent underline underline-offset-4">
              Live
            </a>
            <a href={p.code} target="_blank" rel="noopener" className="text-accent underline underline-offset-4">
              Code
            </a>
          </dd>
          {p.sleeps && (
            <dd className="mt-1 text-xs text-muted">Free hosting: the first visit can take about a minute to wake.</dd>
          )}
        </div>
      </dl>

      <div className="relative mt-10 aspect-[40/21] overflow-hidden rounded-2xl border border-line">
        <Image src={`/work/${p.slug}.png`} alt={`${p.name} screenshot`} fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
      </div>

      <div className="prose-case mt-6" dangerouslySetInnerHTML={{ __html: html }} />

      <Link
        href={`/work/${next.slug}`}
        className="group mt-16 flex items-center justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-fg/30"
      >
        <span>
          <span className="block text-sm text-muted">Next project</span>
          <span className="mt-1 block text-lg font-semibold">{next.name}</span>
        </span>
        <span aria-hidden className="text-accent transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
