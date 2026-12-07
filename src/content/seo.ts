// Search and answer-engine metadata, built from the same facts the page shows (data.ts).

import { certs, education, morphism, papers, person, projects, stack } from "./data";

export const site = "https://www.tejosridhar.dev";
export const title = "Tejo Sridhar M V S | AI/ML Engineer";
// What link previews and search snippets show, in the same voice as the site.
export const description =
  "I'm Tejo, an AI/ML engineer in Chennai and a CSE (AI & ML) student at SRMIST. I made Morphism Engine, a Python CLI on PyPI, and I research LLM quantization and interpretability.";

// The same facts in the third person, for structured data and llms.txt.
export const bio =
  "Tejo Sridhar M V S is an AI/ML engineer in Chennai and a B.Tech CSE (AI & ML) student at SRMIST. Author of Morphism Engine, a Python CLI on PyPI. Research on LLM quantization and interpretability.";

export const keywords = [
  "Tejo Sridhar",
  "Tejo Sridhar M V S",
  "AI/ML engineer",
  "machine learning engineer Chennai",
  "LLM engineer",
  "Morphism Engine",
  "formal verification",
  "Z3",
  "RAG",
  "multi-agent systems",
  "LLM quantization",
  "interpretability",
  "SRMIST",
];

const id = (k: string) => `${site}/#${k}`;
const author = { "@id": id("person") };

export function jsonLd() {
  const personNode = {
    "@type": "Person",
    "@id": id("person"),
    name: person.name,
    alternateName: ["Tejo Sridhar", "Tejo Sridhar MVS", "Tejo Sridhar M.V.S.", "Tejo", "Sridhar"],
    mainEntityOfPage: { "@id": id("profile") },
    jobTitle: person.role,
    description: bio,
    url: site,
    image: `${site}/about/tejo.webp`,
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].org, sameAs: "https://www.srmist.edu.in" },
    knowsLanguage: ["en", "te", "ta", "hi"],
    knowsAbout: [
      "Large language models",
      "LLM quantization",
      "Retrieval-augmented generation",
      "Multi-agent systems",
      "Formal verification",
      "Federated learning",
      "Interpretability",
      ...stack.flatMap((g) => g.items),
    ],
    hasCredential: certs.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: c.by },
    })),
    sameAs: [person.links.linkedin, person.links.github, person.links.leetcode, person.links.instagram],
  };

  const code = [
    {
      "@type": "SoftwareSourceCode",
      "@id": id("morphism"),
      name: morphism.name,
      description: morphism.pitch,
      codeRepository: morphism.links[0].href,
      url: morphism.links[1].href,
      programmingLanguage: "Python",
      license: "https://opensource.org/licenses/MIT",
      author,
    },
    ...projects.map((p) => ({
      "@type": "SoftwareSourceCode",
      "@id": id(p.id),
      name: p.name,
      description: `${p.line} ${p.details.join(" ")}`,
      codeRepository: p.links.find((l) => l.label === "GitHub")?.href,
      url: p.links.find((l) => l.label === "Live")?.href ?? p.links[0].href,
      keywords: p.tags.join(", "),
      author,
    })),
  ];

  const research = papers.map((p) => ({
    "@type": "CreativeWork",
    "@id": id(`research-${p.id}`),
    name: p.title,
    genre: "Research study",
    creativeWorkStatus: p.status === "completed" ? "Completed" : "In progress",
    abstract: `${p.question} ${p.result.join(" ")}`,
    ...(p.href ? { url: p.href } : {}),
    author,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site,
        name: "Tejo Sridhar",
        alternateName: ["Tejo Sridhar M V S", "tejosridhar.dev"],
        description: bio,
        inLanguage: "en",
        publisher: author,
      },
      {
        "@type": "ProfilePage",
        "@id": id("profile"),
        url: site,
        name: title,
        isPartOf: { "@id": id("website") },
        mainEntity: author,
        dateModified: new Date().toISOString(),
        hasPart: [...code, ...research].map((n) => ({ "@id": n["@id"] })),
      },
      personNode,
      ...code,
      ...research,
    ],
  };
}

/** Plain-text summary for answer engines and LLM crawlers, served at /llms.txt. */
export function llmsTxt() {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${bio}`,
    "",
    `- Website: ${site}`,
    `- GitHub: ${person.links.github}`,
    `- LinkedIn: ${person.links.linkedin}`,
    `- Résumé (PDF): ${site}${person.resume}`,
    `- Location: ${person.city}`,
    "",
    "## Education",
    ...education.map((e) => `- ${e.title}, ${e.org} (${e.when})${e.note ? `. ${e.note}` : ""}`),
    "",
    "## Featured work",
    `- [${morphism.name}](${morphism.links[0].href}): ${morphism.pitch} ${morphism.facts.map((f) => `${f.k} ${f.v}`).join("; ")}.`,
    ...projects.map((p) => `- [${p.name}](${p.links[0].href}) (${p.kind}): ${p.line}`),
    "",
    "## Research",
    ...papers.map((p) => `- ${p.title} (${p.venue}, ${p.status}). ${p.result.join(" ")}`),
    "",
    "## Skills",
    ...stack.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## Certifications",
    ...certs.map((c) => `- ${c.name}, ${c.by} (${c.when})`),
    "",
  ];
  return lines.join("\n");
}
