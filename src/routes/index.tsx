import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";

import { Nav } from "@/components/portfolio/Nav";
import { GitHubActivity } from "@/components/portfolio/GitHubActivity";
import { Card, Chip, Section } from "@/components/portfolio/ui";
import { MobilePdfViewer } from "@/components/portfolio/MobilePdfViewer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohd Samar — Full-Stack Developer & Data Engineering" },
      {
        name: "description",
        content:
          "Mohd Samar — B.Tech CS at IIIT Pune. Full-stack developer (React, Node, Express, FastAPI) with published HCI research. Projects, résumé and contact.",
      },
      { property: "og:title", content: "Mohd Samar — Full-Stack Developer & Data Engineering" },
      {
        property: "og:description",
        content:
          "Full-stack developer building scalable web applications, with published HCI research from IIIT Pune.",
      },
    ],
  }),
  component: Index,
});

const HERO_STACK = ["React.js", "Node.js", "Express.js", "MongoDB", "FastAPI", "Python"];

const SKILL_GROUPS = [
  { label: "Languages", items: ["C", "C++", "Python", "JavaScript", "HTML", "CSS"] },
  { label: "Frameworks", items: ["React.js", "Node.js", "Express.js", "FastAPI"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { label: "Developer Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Linux"] },
  {
    label: "Concepts",
    items: [
      "REST APIs",
      "JWT Authentication",
      "RBAC",
      "Microservices Architecture",
      "System Design Basics",
    ],
  },
];

const PROJECTS = [
  {
    title: "Smart Hospital AI Platform",
    period: "2026",
    points: [
      "Built a full-stack healthcare platform using React.js, Node.js, Express.js, and MongoDB, with role-based dashboards for patients, doctors, and administrators.",
      "Designed secure REST APIs with JWT authentication and RBAC, covering appointment scheduling, medical report management, and duplicate-booking prevention.",
      "Integrated 3 FastAPI-based ML microservices for diabetes, heart disease, and liver disease prediction, communicating with the backend via REST.",
      "Tuned classification threshold and class weights to prioritize recall for clinical screening, outperforming three published diabetes-prediction models by 10%+ recall on the same dataset.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "FastAPI"],
    links: [
      {
        label: "backend repo",
        href: "https://github.com/Samar0786/Smart-Hospital-AI-Platform-backend",
      },
    ],
  },
  {
    title: "SPMS@IIITP — Student Project Management System",
    period: "2025–2026",
    points: [
      "Co-built a full-stack system on React.js, Node.js, and MongoDB replacing IIIT Pune's manual Excel-based project tracking, now serving 1,500+ students and 500+ projects annually.",
      "Designed semester-specific workflows after requirement analysis with college administration, capturing distinct rules and dependencies across each stage of a student's project lifecycle.",
      "Built admin and faculty controls for project allocation, mentorship, and evaluation across the complete project lifecycle; mentored the incoming team through handover.",
    ],
    tags: ["React.js", "Node.js", "MongoDB"],
    links: [
      {
        label: "repo",
        href: "https://github.com/Student-Project-Management-System-IIITP/Student-Project-Management-System-IIITP",
      },
    ],
  },
];

const RESUME_PATH = "/Mohd_Samar_Resume.pdf";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="top" className="mx-auto max-w-3xl px-5 pb-24 md:ml-56 md:mr-auto md:px-12 lg:mx-auto lg:ml-[calc(14rem+((100%-14rem-48rem)/2))]">
        {/* Hero */}
        <section className="relative py-16 md:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 left-0 size-72 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--color-primary)" }}
          />
          <div className="relative">
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ backgroundColor: "var(--color-success)" }}
              />
              available for full-stack &amp; data engineering roles
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Mohd Samar
            </h1>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl">
              Building systems that hold up under real users.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              B.Tech Computer Science, IIIT Pune (2022–2026). Full-stack developer with experience
              building scalable web applications — React.js, Node.js, Express.js, FastAPI — and
              published HCI research on making those systems usable, not just functional.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {HERO_STACK.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" eyebrow="about" title="About">
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" /> Hinjewadi, Pune, Maharashtra
          </p>
          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              I&apos;m a B.Tech Computer Science student at IIIT Pune (2022–2026, CGPA 7.86/10) and
              a full-stack developer experienced with React.js, Node.js, Express.js, MongoDB, MySQL,
              and PostgreSQL.
            </p>
            <p>
              I work across REST API design, JWT authentication, and RBAC, and I&apos;ve integrated
              FastAPI-based ML services with frontend interfaces. Alongside project work I&apos;ve
              solved 300+ problems across LeetCode, GeeksforGeeks, and CodeChef, and scored 97.43
              percentile in JEE Mains 2022.
            </p>
            <p>
              I&apos;m currently interviewing for full-stack, data engineering, and junior software
              engineering roles.
            </p>
          </div>
        </Section>

        {/* Research */}
        <Section id="research" eyebrow="research" title="Research">
          <Card>
            <h3 className="font-display text-lg font-bold">SPMS@IIITP Usability Evaluation</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Published in the INTERACT 2025 proceedings (<em>Blending Experiences in Interaction
              Design</em>, LNCS Vol. 16478, Springer Cham, pp. 39–51); presented at the IFIP WG13.1
              HCI Education Workshop, Belo Horizonte, Brazil (Sept 2025).
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Evaluated SPMS@IIITP with 24 participants across student, faculty, and administrative
              groups using the System Usability Scale (SUS), achieving an average score of
              84.79/100. Demonstrated measurable improvements in transparency, automation, and
              collaboration in academic project management workflows.
            </p>
            <a
              href="https://link.springer.com/chapter/10.1007/978-3-032-22934-2_4f"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
            >
              read the paper <ExternalLink className="size-3.5" />
            </a>
          </Card>
        </Section>

        {/* Projects */}
        <Section id="projects" eyebrow="projects" title="Projects">
          <div className="space-y-6">
            {PROJECTS.map((p) => (
              <Card key={p.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {p.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t} tone="teal">
                      {t}
                    </Chip>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
                    >
                      <Github className="size-3.5" /> {l.label}
                    </a>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Résumé */}
        <Section id="resume" eyebrow="resume" title="Résumé">
          <Card>
            <a
              href={RESUME_PATH}
              download
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" /> Download PDF
            </a>
                        <div className="mt-6 overflow-hidden rounded-lg border border-border">
              {/* Desktop: native PDF object tag */}
              <div className="hidden md:block w-full">
                <object
                  data={RESUME_PATH}
                  type="application/pdf"
                  className="h-[70vh] w-full"
                >
                  <p className="p-4 text-sm text-muted-foreground">
                    PDF preview not available.{" "}
                    <a href={RESUME_PATH} target="_blank" rel="noreferrer" className="text-primary underline">
                      Open PDF
                    </a>
                  </p>
                </object>
              </div>
              {/* Mobile: open in new tab — most reliable on all mobile browsers */}
              <div className="flex flex-col items-center gap-4 p-8 md:hidden">
                <p className="text-center text-sm text-muted-foreground">
                  PDF preview is not supported on mobile browsers.
                </p>
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-opacity hover:opacity-80"
                >
                  View Resume in Browser
                </a>
              </div>
            </div>
          </Card>
        </Section>

        {/* GitHub */}
        <Section id="github" eyebrow="github" title="GitHub activity">
          <GitHubActivity />
        </Section>

        {/* Skills */}
        <Section id="skills" eyebrow="skills" title="Skills">
          <div className="space-y-6">
            {SKILL_GROUPS.map((g) => (
              <div key={g.label}>
                <p className="font-mono text-xs text-muted-foreground">{g.label}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </div>
            ))}
            <div className="border-t border-border pt-6">
              <p className="font-mono text-xs text-muted-foreground">Certifications</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The Complete Full-Stack Web Development Bootcamp (Udemy) — HTML, CSS, JavaScript,
                React.js, Node.js, Express.js, PostgreSQL, REST APIs, Authentication, Git, Web
                Deployment.
              </p>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" eyebrow="contact" title="Contact">
          <div className="flex flex-col gap-3">
            <a
              href="mailto:mohdsamarbinmehtab0786@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
            >
              <Mail className="size-4" /> mohdsamarbinmehtab0786@gmail.com
            </a>
            <a
              href="https://github.com/Samar0786"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
            >
              <Github className="size-4" /> github.com/Samar0786
            </a>
            <a
              href="https://www.linkedin.com/in/mohd-samar-996aa0262/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
            >
              <Linkedin className="size-4" /> linkedin.com/in/mohd-samar-996aa0262
            </a>
          </div>
        </Section>
      </main>
    </div>
  );
}
