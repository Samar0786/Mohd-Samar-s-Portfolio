import { createFileRoute } from "@tanstack/react-router";
import { Award, Download, ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";

import { Nav } from "@/components/portfolio/Nav";
import { GitHubActivity } from "@/components/portfolio/GitHubActivity";
import { Card, Chip, Section, TimelineItem } from "@/components/portfolio/ui";
import { MobilePdfViewer } from "@/components/portfolio/MobilePdfViewer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohd Samar — Full-Stack Developer & Software Engineer" },
      {
        name: "description",
        content:
          "Mohd Samar — B.Tech CS at IIIT Pune. Full-stack developer and Software Engineering Intern (React, Next.js, Node, Spring Boot, AWS) with published HCI research. Experience, projects, résumé and contact.",
      },
      { property: "og:title", content: "Mohd Samar — Full-Stack Developer & Software Engineer" },
      {
        property: "og:description",
        content:
          "Full-stack developer and software engineering intern, with published HCI research from IIIT Pune.",
      },
    ],
  }),
  component: Index,
});

const HERO_STACK = ["React.js", "Next.js", "Node.js", "Spring Boot", "TypeScript", "AWS"];

const SKILL_GROUPS = [
  { label: "Languages", items: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { label: "Frameworks", items: ["React.js", "Next.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"] },
  { label: "Frontend", items: ["Tailwind CSS", "shadcn/ui", "Responsive UI"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  {
    label: "Cloud & Tools",
    items: ["Docker", "AWS (EC2, IAM, CloudWatch)", "Git", "GitHub", "Postman", "Jira", "Linux"],
  },
  {
    label: "Concepts",
    items: ["REST APIs", "JWT", "RBAC", "Agile", "Database Migrations", "Microservices", "Data Structures & Algorithms"],
  },
];

const EXPERIENCE = [
  {
    period: "Sep 2026 – Present",
    title: "Software Engineering Intern",
    org: "Bqarlson Software Technologies Pvt. Ltd.",
    meta: "Remote · Pune, India",
    points: [
      "Deployed the Learnly app on AWS EC2 and configured IAM-scoped CloudWatch logging and monitoring.",
      "Built 14 REST APIs in Java and Spring Boot for the company's production application, working from assigned Jira tickets in an Agile workflow.",
      "Implementing Razorpay payment gateway for student course payments in the Learnly app.",
      "Mentored a team of 4 fellow interns as their manager-appointed first-line technical contact, guiding them on Git/GitHub workflow, backend and frontend implementation, and application architecture.",
      "Built Learnly's Next.js, TypeScript, Tailwind CSS, and shadcn/ui frontend components and Node.js/Express APIs with MySQL; implemented JWT authentication, password hashing, request validation, centralized error handling, and Docker-based database migrations; tested with Postman.",
    ],
    tags: ["Java", "Spring Boot", "Next.js", "TypeScript", "Node.js", "MySQL", "Docker", "AWS"],
  },
];

const EDUCATION = [
  {
    period: "2022 – 2026",
    title: "B.Tech. in Computer Science",
    org: "Indian Institute of Information Technology, Pune",
    meta: "CGPA: 7.86 / 10",
  },
  {
    period: "2018 – 2020",
    title: "CBSE Class XII",
    org: "Deoria Senior Secondary School, Deoria",
    meta: "81.3%",
  },
];

const AWARD_CERT_PATH = "/Team_Player_Award.pdf";

const PROJECTS = [
  {
    title: "Smart Hospital AI Platform",
    period: "2026",
    points: [
      "Built a React, Node.js, and MongoDB healthcare platform with role-based dashboards and secure APIs for appointments and medical reports.",
      "Integrated three FastAPI ML services for diabetes, heart disease, and liver disease prediction, deployed on Render; tuned the diabetes classifier to prioritize recall, achieving 10%+ higher recall than three published models on the same dataset.",
      "Implemented JWT authentication, RBAC, and duplicate-booking prevention for secure appointment workflows.",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "FastAPI", "JWT", "RBAC"],
    links: [
      { label: "frontend repo", href: "https://github.com/Samar0786/Smart-Hospital-AI-Platform-frontend" },
      { label: "backend repo", href: "https://github.com/Samar0786/Smart-Hospital-AI-Platform-backend" },
    ],
  },
  {
    title: "SPMS@IIITP — Student Project Management System",
    period: "2025–2026",
    points: [
      "Co-built a React, Node.js, and MongoDB platform to replace Excel-based project tracking at IIIT Pune, supporting 1,500+ students and 500+ projects annually.",
      "Developed semester-specific workflows and faculty/admin controls for project allocation, mentorship, and evaluation.",
      "Integrated WebSocket-based chat and GitHub link functionality to improve student–faculty collaboration.",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "WebSocket"],
    links: [
      { label: "live site", href: "https://student-project-management-system-i.vercel.app/", live: true },
      { label: "repo", href: "https://github.com/Amrut00/Student-Project-Management" },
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
              open to full-stack &amp; backend roles
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Mohd Samar
            </h1>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl">
              Building systems that hold up under real users.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Software Engineering Intern at Bqarlson Software Technologies and B.Tech Computer
              Science graduate (IIIT Pune, 2026). I build responsive web apps and REST APIs with
              React, Next.js, Node.js and Spring Boot, and I have published HCI research on making
              those systems usable, not just functional.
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
              I&apos;m a full-stack developer and Software Engineering Intern building responsive web
              applications and REST APIs with React.js, Next.js, Node.js, Express.js, TypeScript,
              Java, and SQL/NoSQL databases. I graduated with a B.Tech in Computer Science from IIIT
              Pune (2022–2026, CGPA 7.86/10).
            </p>
            <p>
              I&apos;m familiar with JWT authentication, RBAC, Docker, AWS (EC2, IAM, CloudWatch), and
              ML service integration. Alongside project work I&apos;ve solved 300+ problems across
              LeetCode, GeeksforGeeks, and CodeChef, and scored 97.43 percentile in JEE Mains 2022.
            </p>
            <p>
              I&apos;m currently looking for full-stack and backend software engineering roles.
            </p>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" eyebrow="experience" title="Experience">
          <div className="space-y-8">
            {EXPERIENCE.map((e) => (
              <TimelineItem key={e.title + e.period} {...e}>
                <ul className="mt-4 space-y-2.5">
                  {e.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <Chip key={t} tone="teal">{t}</Chip>
                  ))}
                </div>
              </TimelineItem>
            ))}
          </div>
        </Section>

        {/* Education */}
        <Section id="education" eyebrow="education" title="Education">
          <div className="space-y-8">
            {EDUCATION.map((e) => (
              <TimelineItem key={e.title} {...e} />
            ))}
          </div>
        </Section>

        {/* Awards */}
        <Section id="awards" eyebrow="awards" title="Honors & awards">
          <Card>
            <div className="flex items-start gap-4">
              <span className="rounded-lg border border-border p-2.5 text-primary">
                <Award className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">Team Player Award</h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  Bqarlson Software Technologies Pvt. Ltd. · Nov 2026
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Recognized for fostering collaboration, supporting teammates, and contributing to
                  shared team success.
                </p>
                {AWARD_CERT_PATH && (
                  <a
                    href={AWARD_CERT_PATH}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline"
                  >
                    view certificate <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Card>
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
              href="https://link.springer.com/chapter/10.1007/978-3-032-22934-2_4"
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
                      {"live" in l && l.live ? <ExternalLink className="size-3.5" /> : <Github className="size-3.5" />} {l.label}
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
                The Complete Full-Stack Web Development Bootcamp (Udemy) —{" "}
                <a
                  href="https://www.udemy.com/certificate/UC-4e8b51bb-62ac-4b4b-98d4-fc6a7f6dd2a5/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline"
                >
                  view certificate
                </a>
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
