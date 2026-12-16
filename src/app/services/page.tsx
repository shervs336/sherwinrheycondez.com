
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

const pageUrl = `${site.url}/services`;

export const metadata: Metadata = {
  title: "Web Development Services",
  description:
    "Custom web application development, API engineering, application maintenance, and AI workflow automation by Sherwin Rhey Condez, a senior full stack developer with 10+ years of experience.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    title: `Web Development Services · ${site.name}`,
    description:
      "Explore custom web applications, API development, application modernization, and AI automation services.",
  },
};

const services = [
  {
    number: "01",
    title: "Custom Web Application Development",
    description:
      "Build business applications around the way your organization works. From internal tools and dashboards to customer-facing platforms, I handle the application from architecture through deployment.",
    deliverables: [
      "Business applications, portals, and dashboards",
      "Frontend and backend implementation",
      "Database design and integrations",
      "Testing, deployment, and documentation",
    ],
    technologies: ["Next.js", "React", "Laravel", "PHP", "TypeScript"],
    projects: [
      { name: "Pinfold", href: "/work/pinfold" },
      { name: "Sumwell", href: "/work/sumwell" },
    ],
  },
  {
    number: "02",
    title: "API Development & Integration",
    description:
      "Design reliable APIs and connect the services your business depends on. I focus on clear contracts, secure authentication, predictable error handling, and integrations that remain dependable under real-world conditions.",
    deliverables: [
      "REST API design and implementation",
      "Third-party and payment gateway integrations",
      "Webhooks, background jobs, and queues",
      "API documentation and automated tests",
    ],
    technologies: ["PHP", "Laravel", "Node.js", "Hono", "Go", "Python"],
    projects: [
      { name: "Tillread API", href: "/work/tillread-api" },
      { name: "Ferrypost", href: "/work/ferrypost" },
    ],
  },
  {
    number: "03",
    title: "Application Maintenance & Modernization",
    description:
      "Improve, maintain, and extend existing software without losing sight of the business it supports. I can work with established codebases, investigate difficult issues, and make changes in a controlled, testable way.",
    deliverables: [
      "Bug investigation and resolution",
      "Legacy application improvements",
      "Performance and reliability improvements",
      "Database, server, and deployment support",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "PostgreSQL", "Linux", "AWS"],
    projects: [
      { name: "Subic Bay e-Registration", href: "https://e-subicbay.com/" },
    ],
  },
  {
    number: "04",
    title: "AI Applications & Workflow Automation",
    description:
      "Build practical AI-powered features and workflows that solve specific business problems. This includes research assistants, document-based question answering, tool-using agents, and integrations with existing applications.",
    deliverables: [
      "AI features and application integrations",
      "Research and retrieval-augmented generation workflows",
      "Agent and tool-use implementations",
      "Evaluation, guardrails, and usage controls",
    ],
    technologies: ["AI SDK", "Gemini", "Python", "Next.js", "Transformers.js"],
    projects: [
      { name: "Lanternly", href: "/work/lanternly" },
      { name: "Groundnote", href: "/work/groundnote" },
    ],
  },
] as const;

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `Web Development Services | ${site.name}`,
      description: metadata.description,
      isPartOf: {
        "@id": `${site.url}/#website`,
      },
      about: {
        "@id": `${site.url}/#person`,
      },
      mainEntity: {
        "@id": `${pageUrl}#services`,
      },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#services`,
      name: "Web Development Services",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          "@id": `${pageUrl}#service-${index + 1}`,
          name: service.title,
          description: service.description,
          serviceType: service.title,
          provider: {
            "@id": `${site.url}/#person`,
          },
          areaServed: {
            "@type": "Place",
            name: "Worldwide",
          },
          url: pageUrl,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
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
          name: "Services",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          Services
        </p>

        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          Software development that solves real business problems.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I help businesses design, build, improve, and maintain software.
          With {site.years} years of development experience, I can work across
          the full application lifecycle, from technical planning to production
          deployment.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/#contact"
            className="rounded-full bg-fg px-5 py-3 font-medium text-bg transition-opacity hover:opacity-85"
          >
            Discuss a project
          </Link>
          <Link
            href="/#work"
            className="rounded-full border border-line bg-surface px-5 py-3 font-medium transition-colors hover:border-fg/40"
          >
            View my work
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12">
            {services.map((service) => (
              <article
                key={service.number}
                className="grid gap-6 border-b border-line pb-12 last:border-0 last:pb-0 md:grid-cols-[0.8fr_1.2fr]"
              >
                <div>
                  <p className="font-mono text-xs text-accent">
                    {service.number} / SERVICE
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold">What I can deliver</h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden className="text-accent">↗</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">Relevant technologies</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-7 text-sm font-semibold">Related projects</h3>
                    <ul className="mt-3 space-y-2 text-sm">
                      {service.projects.map((project) => (
                        <li key={project.name}>
                          <Link
                            href={project.href}
                            className="text-accent underline-offset-4 hover:underline"
                          >
                            {project.name} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl border border-line bg-surface p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Have a project in mind?
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Let's discuss what you need to build.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Share your goals, current challenges, or existing application.
            I'll help you identify a practical way forward.
          </p>
          <Link
            href="/#contact"
            className="mt-7 inline-flex rounded-full bg-fg px-5 py-3 font-medium text-bg transition-opacity hover:opacity-85"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
