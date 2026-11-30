/**
 * Worst-case content for stress-testing the public pages (development only).
 *
 *   npm run dev:worst    → http://localhost:3001 with realistic worst-case content
 *   npm run dev:empty    → http://localhost:3002 with every list empty and optional fields missing
 *
 * Both write to their own database file (data/worst.db, data/empty.db) and never touch
 * data/site.db. Every value is something a real person could type into the admin: long
 * compound names, unbreakable addresses, missing optional fields, one-item and sixty-item
 * lists. Example domains only, so nothing points at a real inbox or site.
 */
import { db, runMigrations, databaseUrl } from "../src/db";
import * as schema from "../src/db/schema";
import { seedDatabase } from "../src/db/seed-data";

const mode = process.argv[2] === "empty" ? "empty" : "worst";
if (!/(worst|empty)\.db$/.test(databaseUrl)) {
  console.error(`Refusing to write worst-case content into ${databaseUrl}. Set DATABASE_URL=file:./data/${mode}.db`);
  process.exit(1);
}

const LONG_URL = "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved";
const LONG_EMAIL = "bartholomew.fitzgerald@northwind-industries-holdings.example.com";
const PARA = "Longitudinal clinical profiles are irregularly sampled, heavily confounded by training load, altitude exposure and hydration status, and almost never labelled, which is why a detector that looks excellent on a benchmark can be useless at a laboratory bench. ";
const lists = [schema.socialLinks, schema.education, schema.experience, schema.researchAreas, schema.reviewing, schema.projects,
  schema.publications, schema.news, schema.blogPosts, schema.press, schema.teaching];

async function empty() {
  for (const t of lists) await db.delete(t);
  await db.delete(schema.profile);
  // Only the two required profile fields: everything optional is missing.
  await db.insert(schema.profile).values({ id: 1, fullName: "Jo", jobTitle: "Researcher" });
}

async function worst() {
  await seedDatabase(db); // start from the real content, then replace it table by table
  for (const t of lists) await db.delete(t);
  const now = new Date().toISOString();

  await db.update(schema.profile).set({
    fullName: "Aleksandra Wiśniewska-Kowalczyk",
    jobTitle: "Senior Research Scientist (Artificial Intelligence) and Deputy Head of Group | DFKI",
    logo: null, // no logo: the header falls back to the name
    avatar: "/images/site/this-file-was-deleted.jpg", // 404
    heroVideo: null,
    heroSubtitle: "Senior Research Scientist (Artificial Intelligence) and Deputy Head of the Smart Service Engineering Group | DFKI\n(Deutsches Forschungszentrum für Künstliche Intelligenz GmbH, Standort Saarbrücken)",
    heroTagline: "Experimentalphysikerin turned into Computer Scientist, Hochschuldozentin and Wissenschaftskommunikatorin",
    heroText: `${PARA}${PARA}`.trim(),
    aboutMarkdown: [
      `${PARA}**${"structural-temporal analysis, multivariate sequential learning".repeat(2)}**. ${PARA}`,
      `Write to ${LONG_EMAIL} or see ${LONG_URL} for the full list.`,
      "| Venue | Year | Role |\n|---|---|---|\n| International Conference on Machine Learning | 2026 | Area chair, reviewer, workshop organiser |\n| Neural Information Processing Systems | 2025 | Reviewer |",
      "```\npip install git+https://example.com/a-very-long-organisation-name/a-very-long-repository-name.git@feature/structural-temporal-tokenizer\n```",
      "- One-word item\n- " + PARA,
      "<script>alert(1)</script> &amp; **bold** in running text",
    ].join("\n\n"),
    aboutPageMarkdown: `${PARA.repeat(6)}\n\n> ${PARA}\n\n${PARA.repeat(3)}`,
    aboutPageImage: "/images/site/pub-sacnn.jpg", // a wide strip where a 4:3 photo is expected
    email: LONG_EMAIL,
    phone: "+49 (0) 681 85775-5269, extension 4410",
    affiliation: "Deutsches Forschungszentrum für Künstliche Intelligenz GmbH (German Research Center for Artificial Intelligence), Forschungsbereich Smart Service Engineering",
    affiliationUrl: LONG_URL,
    addressLine1: "Campus D 3.2, Stuhlsatzenhausweg 3, Raum 1.23 (Eingang über den Innenhof)",
    addressLine2: "66123 Saarbrücken-Dudweiler, Saarland, Bundesrepublik Deutschland",
    mapEmbedUrl: null,
    footerText: `©2026 Aleksandra Wiśniewska-Kowalczyk. All rights reserved. Imprint and privacy notice: ${LONG_URL}`,
    researchIntro: PARA.repeat(4),
    teachingIntro: PARA.repeat(5),
    mediaIntro: PARA.repeat(3),
    blogIntro: PARA.repeat(3),
  });

  await db.insert(schema.socialLinks).values([
    "linkedin", "github", "scholar", "huggingface", "orcid", "researchgate", "dblp", "arxiv", "medium", "youtube", "instagram", "mastodon-unknown-platform",
  ].map((platform, i) => ({ platform, label: platform === "scholar" ? "Google Scholar profile of Aleksandra Wiśniewska-Kowalczyk" : platform, url: `https://example.com/${platform}`, sortOrder: i })));

  await db.insert(schema.education).values([
    { degree: "Doktorin der Ingenieurwissenschaften (Dr.-Ing.) in Computer Science, summa cum laude", institution: "Universität des Saarlandes, Fakultät für Mathematik und Informatik, Saarbrücken Graduate School of Computer Science", location: "Saarbrücken, Germany", startYear: "2019", endYear: null, thesis: `${PARA.trim()} A Thesis on Benachrichtigungseinstellungen`, thesisUrl: LONG_URL, codeUrl: LONG_URL, description: PARA.repeat(2), sortOrder: 0 },
    { degree: "MSc", institution: "X", sortOrder: 1 }, // every optional field missing, no years
    { degree: "Bachelor of Science in Physics", institution: "Uniwersytet Jagielloński w Krakowie", location: "Kraków", startYear: null, endYear: "2015", sortOrder: 2 }, // end year only
  ]);
  await db.insert(schema.experience).values([
    { role: "Senior Research Scientist (Artificial Intelligence) and Deputy Head of the Smart Service Engineering Group", organization: "Deutsches Forschungszentrum für Künstliche Intelligenz GmbH", organizationUrl: LONG_URL, location: "Saarbrücken-Dudweiler, Saarland, Germany", startDate: "September 2019", endDate: null, description: PARA.repeat(3), sortOrder: 0 },
    { role: "Intern", organization: "Jo", sortOrder: 1 }, // no dates
    { role: "Research Assistant", organization: "Institute", startDate: null, endDate: "2018", sortOrder: 2 },
  ]);

  // twelve venues over nine years, one with a very long name and one reviewed only once
  const venues = ["ICML", "NeurIPS", "ICLR", "AAAI", "IJCAI", "Data & Knowledge Engineering Journal", "IEEE International Conference on Digital Health (ICDH), Special Track on Anti-Doping Analytics", "KDD", "ACL", "Nature Scientific Reports", "X", "Wirtschaftsinformatik"];
  await db.insert(schema.reviewing).values(venues.flatMap((venue, v) => Array.from({ length: 9 }, (_, y) => ({ venue, year: 2026 - y, role: v === 2 ? "Senior area chair and emergency reviewer" : "Reviewer", sortOrder: v }))
    .filter((_, y) => (v + y) % 3 !== 0 || v === 0)).concat([{ venue: "A venue reviewed once", year: 2011, role: "Reviewer", sortOrder: 99 }]));
  await db.insert(schema.researchAreas).values([
    { title: "Benachrichtigungseinstellungen and Datenschutzfolgenabschätzung", description: PARA.repeat(2), icon: "analytics", sortOrder: 1 },
    { title: "X", description: "Short.", icon: "not-an-icon", sortOrder: 2 },
    { title: "Large Language Models", description: PARA, icon: "chat", sortOrder: 3 },
  ]);

  await db.insert(schema.projects).values([
    { slug: "sportdatenschutzfolgenabschaetzung", partners: "World Anti-Doping Agency (WADA), Bundesministerium für Bildung und Forschung (BMBF), Deutsche Sporthochschule Köln, Institut für Biochemie", startYear: "2019", endYear: null, codeUrl: LONG_URL, title: "Sportmedizinischedatenschutzfolgenabschätzungsverordnungskonformitätsprüfung für Anti-Doping-Laboratorien", summary: PARA.repeat(3), contentMarkdown: `${PARA.repeat(4)}\n\n${LONG_URL}`, image: "/images/site/portrait.jpg", url: LONG_URL, sortOrder: 0 },
    { slug: "x", title: "X", summary: "", contentMarkdown: "", image: null, url: null, sortOrder: 1 }, // one letter, nothing else
    { slug: "deleted-image", title: "A project whose image was deleted", summary: "Short.", image: "/images/site/gone.jpg", sortOrder: 2 },
    ...Array.from({ length: 11 }, (_, i) => ({ slug: `project-${i}`, title: `Structural-temporal analysis of longitudinal athlete biological passport profiles, part ${i + 1}`, summary: PARA, image: i % 2 ? "/images/site/pub-llmrs.jpg" : null, sortOrder: 3 + i })),
  ]);

  const authorsLong = Array.from({ length: 28 }, (_, i) => i === 3 ? "**Wiśniewska-Kowalczyk, A.**" : ["Montgomery III, C.A.", "Ólafsson, Ó.D.", "Đặng, T.N.H.", "王秀英", "نور الهدى عبد الرحمن", "O'Brien-Ó Súilleabháin, S.", "de la Cruz y Fernández, M.J."][i % 7]).join(", ");
  const types = ["Conference", "Journal", "Workshop", "Preprint", "Book Chapter", "Thesis", "Technical Report and White Paper", "Patent", "Dataset"];
  await db.insert(schema.publications).values([
    { year: 2026, title: `${"Structural-Temporal Tokenization for Adapting Large Language Models to Irregularly Sampled Longitudinal Clinical Profiles ".repeat(2)}: A Benchmark, a Method and a Negative Result`, authors: authorsLong, venue: "In Proceedings of the 43rd International Conference on Machine Learning (ICML 2026), Proceedings of Machine Learning Research, Volume 267, Seoul, Republic of Korea", venueTag: "ICML 2026 · Oral (top 1.2% of 12,107 submissions)", type: types[0], award: "Outstanding Paper Award, Best Student Paper Runner-Up and Reproducibility Distinction", status: "Under Review", projectSlug: "sportdatenschutzfolgenabschaetzung", bibtex: "@inproceedings{wisniewska2026stt,\n  title={Structural-Temporal Tokenization},\n  author={Wiśniewska-Kowalczyk, Aleksandra},\n  booktitle={ICML},\n  year={2026}\n}", paperUrl: LONG_URL, pdfUrl: LONG_URL, codeUrl: LONG_URL, posterUrl: LONG_URL, slidesUrl: LONG_URL, videoUrl: LONG_URL, doi: "10.48550/arXiv.2606.012345678901234567890", abstract: PARA.repeat(10), image: "/images/site/portrait.jpg", highlight: true, sortOrder: 0 },
    { year: 2026, title: "X", authors: "**Jo**", venue: "arXiv", type: types[3], highlight: true, sortOrder: 1 }, // shortest possible, nothing optional
    { year: 2026, title: "<script>alert(1)</script> &amp; **bold**: escaping in titles", authors: "<b>Not bold</b>, **Wiśniewska-Kowalczyk, A.**", venue: "Workshop on <em>Markup</em> & Entities", venueTag: "customer-feedback-from-enterprise-onboarding", type: types[2], image: "/images/site/gone.jpg", highlight: true, sortOrder: 2 },
    { year: 2026, title: "https://example.com/an-unbreakable-title/that-is-really-a-url/pasted-into-the-title-field/9f8e7d6c5b4a", authors: "王秀英, **Wiśniewska-Kowalczyk, A.**", venue: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC", type: types[6], sortOrder: 3 },
    ...Array.from({ length: 56 }, (_, i) => ({ year: 2025 - Math.floor(i / 5), title: `Anomaly detection in longitudinal profiles, study ${i + 1}`, authors: "**Wiśniewska-Kowalczyk, A.**, Maass, W.", venue: "In Proceedings of the International Joint Conference on Artificial Intelligence", venueTag: i % 3 ? `IJCAI ${2025 - Math.floor(i / 5)}` : null, type: types[i % types.length], abstract: i % 2 ? PARA.repeat(3) : null, image: i % 4 === 0 ? "/images/site/pub-digan.jpg" : null, paperUrl: i % 2 ? LONG_URL : null, sortOrder: 10 + i })),
    { year: 1998, title: "A single publication in its year", authors: "**Wiśniewska-Kowalczyk, A.**", venue: "Acta Physica Polonica", type: types[1], sortOrder: 99 },
  ]);

  await db.insert(schema.news).values([
    { date: "2031-01-01", title: `${PARA}${PARA}`.trim(), category: "Invited Keynote and Panel Discussion", url: LONG_URL, bodyMarkdown: `${PARA.repeat(3)}\n\n${LONG_URL}`, createdAt: now }, // future date, very long
    { date: "June 2026", title: "A date typed as words", category: "News", createdAt: now },
    { date: "1970-01-01", title: "X", category: "", createdAt: now },
    ...Array.from({ length: 37 }, (_, i) => ({ date: `2025-${String((i % 12) + 1).padStart(2, "0")}-${String((i % 27) + 1).padStart(2, "0")}`, title: `Paper ${i + 1} accepted`, category: ["Publication", "Award", "Talk", "Media"][i % 4], createdAt: now })),
  ]);

  await db.insert(schema.blogPosts).values([
    { slug: "long-post", title: "Benachrichtigungseinstellungen, Datenschutzfolgenabschätzung and other words that do not break: notes from two years of shipping anomaly detectors to laboratories", excerpt: PARA.repeat(4), contentMarkdown: [`# A heading inside the post\n\n${PARA.repeat(4)}`, `## ${PARA.trim()}`, "```python\nmodel = StructuralTemporalTokenizer(vocabulary_size=32_000, maximum_sequence_length=4_096, temporal_resolution='irregular', imputation_strategy='forward_fill_then_mask')\n```", "| Metric | Baseline | Ours | Difference |\n|---|---|---|---|\n| Area under the precision-recall curve | 0.612 | 0.781 | +0.169 |", `![A wide figure](/images/site/pub-sacnn.jpg)\n\n${LONG_URL}`, `1. ${PARA}\n2. Short`].join("\n\n"), coverImage: "/images/site/pub-sacnn.jpg", source: null, readingMinutes: 1284, publishedAt: "2026-02-29", createdAt: now },
    { slug: "external", title: "X", excerpt: "", externalUrl: LONG_URL, source: "The Journal of Irreproducible Results and Other Stories (Substack)", coverImage: null, publishedAt: "2025-01-01", createdAt: now },
    { slug: "deleted-cover", title: "A post whose cover was deleted", excerpt: "Short.", coverImage: "/images/site/gone.jpg", publishedAt: "2024-01-01", createdAt: now },
  ]);

  await db.insert(schema.press).values([
    { date: "2026-03-01", outlet: "Saarländischer Rundfunk, SR Fernsehen, „Wir im Saarland – Das Magazin“", title: PARA.trim(), description: PARA.repeat(6), videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", url: LONG_URL, sortOrder: 0 },
    { date: "2025-01-01", outlet: "X", title: "No video, no image, no link, no description", description: "", sortOrder: 1 },
    { date: "2024-01-01", outlet: "Outlet", title: "A broken video address", description: "Short.", videoUrl: "not a url", image: "/images/site/portrait.jpg", sortOrder: 2 },
  ]);

  await db.insert(schema.teaching).values([
    { term: "Winter 2024/25", course: "Seminar: Advanced Topics in Business Informatics, Data-Driven Decision Support and Wirtschaftsinformatikforschungsmethoden", description: PARA.repeat(4), url: LONG_URL, image: "/images/site/teach-ds.jpg", terms: Array.from({ length: 14 }, (_, i) => `${2025 - Math.floor(i / 2)} ${i % 2 ? "Fall" : "Spring"}`).join(", "), sortOrder: 0 },
    { term: "2021", course: "X", description: null, image: null, terms: null, sortOrder: 1 },
    { term: "Wintersemester 2023/2024 (Blockveranstaltung, hybrid)", course: "A course whose image was deleted", description: "Short.", image: "/images/site/gone.jpg", terms: "Wintersemester 2023/2024 (Blockveranstaltung, hybrid)", sortOrder: 2 },
    { term: "2022 Fall", course: "KIU: AI in Companies", description: PARA, image: "/images/site/pub-sacnn.jpg", terms: "2022 Fall", sortOrder: 3 },
  ]);
}

async function main() {
  await runMigrations();
  if (mode === "empty") await empty(); else await worst();
  console.log(`✔ ${mode} content written to ${databaseUrl}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
