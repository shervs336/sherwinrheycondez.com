import Image from "next/image";
import Link from "next/link";
import { capabilities, clientWork, principles, projects, site, stats, workHistory, type Project } from "@/lib/site";

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-0.5" fill="none">
      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionHeading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </div>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ p, priority }: { p: Project; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-[0_12px_40px_-16px_rgb(0_0_0/0.25)]">
      <div className="relative aspect-[40/21] overflow-hidden border-b border-line">
        <Image
          src={`/work/${p.slug}.png`}
          alt={`${p.name} screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{p.kind}</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
              {p.name}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{p.summary}</p>
        </div>
        <ul className="space-y-1.5 text-sm">
          {p.proof.map((x) => (
            <li key={x} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-4 pt-2">
          <Tags items={p.stack} />
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent">
            Case study <Arrow />
          </span>
        </div>
      </div>
    </article>
  );
}

function CompactCard({ p }: { p: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-[40/21] overflow-hidden border-b border-line">
        <Image
          src={`/work/${p.slug}.png`}
          alt={`${p.name} screenshot`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.kind}</p>
        <h3 className="font-semibold tracking-tight">
          <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
            {p.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">{p.summary}</p>
      </div>
    </article>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Available for senior and lead roles, and select contracts
        </p>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-accent">{site.specialty}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          {site.role}.{" "}
          <span className="text-muted">{site.headline}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{site.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 font-medium text-bg transition-opacity hover:opacity-85"
          >
            See selected work <Arrow />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center rounded-full border border-line bg-surface px-5 py-3 font-medium transition-colors hover:border-fg/40"
          >
            Get in touch
          </Link>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-6">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="order-first mt-1 text-2xl font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Work */}
      <section aria-labelledby="work" className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading id="work" eyebrow="Selected work" title="Production-grade, end to end.">
          Each project is live, tested and written up: the problem, the decisions and the numbers.
        </SectionHeading>
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} p={p} priority={i < 2} />
          ))}
        </div>

        <h3 className="mb-6 mt-20 text-lg font-semibold tracking-tight">More projects</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((p) => (
            <CompactCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      {/* Client work */}
      <section aria-labelledby="experience" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading id="experience" eyebrow="Client work" title={`${site.years} years of shipping for real businesses.`}>
            A decade of client work alongside the projects above: Laravel and PHP systems, API and payment-gateway
            integrations, maintenance, server and cloud deployments, and websites that bring small businesses orders.
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-2">
            {clientWork.map((c) => {
              const image = "image" in c ? c.image : undefined;
              return (
                <article
                  key={c.name}
                  className={`flex overflow-hidden rounded-2xl border border-line bg-bg ${image ? "flex-col md:col-span-2 md:flex-row" : "flex-col"}`}
                >
                  {image && (
                    <div className="relative aspect-[40/21] shrink-0 border-b border-line md:w-[55%] md:border-b-0 md:border-r">
                      <Image src={image} alt={"href" in c ? `${c.name} website` : `${c.name} screenshot`} fill sizes="(min-width: 768px) 620px, 100vw" className="object-cover object-left-top" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <h3 className="text-lg font-semibold tracking-tight">{c.name}</h3>
                    <p className="text-muted">{c.summary}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                      <Tags items={c.stack} />
                      {"href" in c ? (
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener"
                          className="group inline-flex items-center gap-1 text-sm font-medium text-accent"
                        >
                          {c.linkLabel} <Arrow />
                        </a>
                      ) : (
                        <span className="text-sm text-muted">{c.note}</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="mb-6 mt-20 text-lg font-semibold tracking-tight">Work history</h3>
          <ol className="border-b border-line">
            {workHistory.map((w) => (
              <li key={w.company} className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <p className="font-semibold tracking-tight">{w.company}</p>
                  <p className="text-sm text-muted">
                    {w.role} · {w.type}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-muted">{w.period}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="approach" className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading id="approach" eyebrow="How I work" title="The senior part is what you don't see." />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="bg-surface p-7">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section aria-labelledby="stack" className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeading id="stack" eyebrow="Stack" title="Tools I reach for." />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-line pt-5">
              <h3 className="font-semibold">{c.title}</h3>
              <ul className="mt-3 space-y-1.5 text-muted">
                {c.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact" className="mx-auto max-w-6xl px-6 pb-28">
        <div className="rounded-3xl bg-fg px-8 py-14 text-bg sm:px-14">
          <h2 id="contact" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Have a product to build or a team that needs a senior engineer?
          </h2>
          <p className="mt-4 max-w-xl text-lg opacity-70">
            I take on full-time senior roles and fixed-scope contracts. Tell me what you&rsquo;re building and I&rsquo;ll reply
            within one business day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-bg px-5 py-3 font-medium text-fg transition-opacity hover:opacity-85"
              >
                {site.email}
              </a>
            )}
            {["LinkedIn", "Upwork", "GitHub"]
              .map((label) => site.socials.find((s) => s.label === label)!)
              .map((s, i) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="me noopener"
                  className={
                    !site.email && i === 0
                      ? "rounded-full bg-bg px-5 py-3 font-medium text-fg transition-opacity hover:opacity-85"
                      : "rounded-full border border-bg/25 px-5 py-3 font-medium transition-colors hover:border-bg/60"
                  }
                >
                  {s.label}
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
