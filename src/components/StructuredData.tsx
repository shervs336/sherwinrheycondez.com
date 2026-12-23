
const siteUrl = "https://sherwinrheycondez.com";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Sherwin Rhey Condez",
  url: siteUrl,
  jobTitle: "Senior Full Stack Developer",
  description:
    "Senior Full Stack Developer specializing in PHP and Laravel, with experience in custom web applications, API integrations, and AI-powered solutions.",
  email: "mailto:sherwinrheycondez@gmail.com",
  knowsAbout: [
    "PHP",
    "Laravel",
    "Next.js",
    "React",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Python",
    "REST API Development",
    "Database Design",
    "AI Automation",
    "Web Application Development",
  ],
  sameAs: [
    "https://www.linkedin.com/in/sherwinrheycondez/",
    "https://github.com/shervs336",
    "https://www.upwork.com/freelancers/~0194d23b04e1345379",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Sherwin Rhey Condez",
  url: siteUrl,
  description:
    "Professional portfolio of Sherwin Rhey Condez, Senior Full Stack Developer.",
  publisher: {
    "@id": `${siteUrl}/#person`,
  },
  inLanguage: "en",
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: "Sherwin Rhey Condez | Senior Full Stack Developer",
  mainEntity: {
    "@id": `${siteUrl}/#person`,
  },
  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },
};

export default function StructuredData() {
  const schemas = [
    personSchema,
    websiteSchema,
    profilePageSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
