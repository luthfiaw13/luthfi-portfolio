import { useCallback, useEffect, useState } from "react";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import {
  ExternalIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
} from "./components/Icons";
import Navbar from "./components/Navbar";
import ProjectCarousel from "./components/ProjectCarousel";
import CertificationCarousel from "./components/CertificationCarousel";
import ProjectModal from "./components/ProjectModal";
import Reveal from "./components/Reveal";
import SectionHeading from "./components/SectionHeading";
import {
  certifications,
  experiences,
  projects,
  skillGroups,
} from "./data/portfolio";

const highlights = [
  ["5", "Featured Projects"],
  ["2", "Bootcamp Programs"],
  ["1", "Data Analytics Internship"],
  ["2022 - Present", "Informatics Student"],
];

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <div id="top" className="min-h-screen bg-white text-navy-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects onOpenProject={setActiveProject} />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={closeProject} />
      <BackToTop />
    </div>
  );
}

function Hero() {
  const name = "Luthfi Awaludin";
  const [displayName, setDisplayName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentLength = displayName.length;

    if (!isDeleting && currentLength < name.length) {
      // Mengetik dengan kecepatan bervariasi
      timer = setTimeout(
        () => {
          setDisplayName(name.slice(0, currentLength + 1));
        },
        150 - Math.random() * 50,
      );
    } else if (isDeleting && currentLength > 0) {
      // Menghapus karakter
      timer = setTimeout(() => {
        setDisplayName(name.slice(0, currentLength - 1));
      }, 50);
    } else if (!isDeleting && currentLength === name.length) {
      // Jeda setelah nama lengkap
      timer = setTimeout(() => setIsDeleting(true), 3000);
    } else if (isDeleting && currentLength === 0) {
      // Jeda sebelum mulai mengetik ulang
      timer = setTimeout(() => setIsDeleting(false), 800);
    }

    return () => clearTimeout(timer);
  }, [displayName, isDeleting]);

  return (
    <section
      className="relative overflow-hidden border-b border-slate-100"
      aria-labelledby="hero-title"
    >
      {/* ambient background accents */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-100 opacity-60 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-50 opacity-80 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 pt-1 pb-12 sm:px-6 sm:pt-1 sm:pb-16 lg:grid-cols-[.95fr_1.05fr] lg:px-8 lg:pt-1 lg:pb-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to Internship &amp; Entry-Level Roles
          </div>

          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Hello, I'm
          </p>
          <h1
            className="
            mt-4
            text-4xl
            whitespace-nowrap
            font-bold
            normal-case
            tracking-[-0.03em]
            text-navy-950
            sm:text-5xl
            lg:text-6xl
            "
          >
            <span>{displayName}</span>
            <span className="animate-pulse font-light text-brand-500 ml-[2px]">
              |
            </span>
          </h1>
          <div className="mt-6 space-y-1 text-lg font-medium text-slate-700 sm:text-xl">
            <p>Final-Year Informatics Student</p>
            <p className="text-brand-600">
              Aspiring Data Analyst | Business Intelligence
            </p>
          </div>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Final-year Informatics student with hands-on experience in data
            processing, data validation, business analysis, and dashboard
            development through an internship at BPS Kota Tasikmalaya and
            project-based learning. I enjoy transforming raw data into reliable
            analysis, clear visualizations, and meaningful insights.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-navy-800 focus-visible:outline-brand-500"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:border-brand-500/60 hover:bg-brand-50"
            >
              Contact Me
            </a>
          </div>
        </div>
        <div className="lg:pl-6">
          <HeroProfilePhoto />
        </div>
      </div>
    </section>
  );
}

function HeroProfilePhoto() {
  return (
    <div className="mx-auto w-full max-w-[440px] pb-6">
      <div className="relative rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="overflow-hidden rounded-[1.5rem]">
          <img
            src="/image/luthfi-profile.jpeg"
            alt="Portrait of Luthfi Awaludin"
            className="h-[480px] w-full object-cover"
          />
        </div>

        {/* <div className="absolute -bottom-6 left-1/2 flex w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
              Focus
            </p>
            <p className="mt-1 text-sm font-semibold text-navy-950">
              Data Analytics &amp; BI
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Tasikmalaya, ID
          </span>
        </div> */}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-0 bg-slate-50/70 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <SectionHeading eyebrow="Profile" title="About Me" />
          <div>
            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                I am a final-year Informatics student at Universitas Siliwangi
                with a growing focus on data analytics and business
                intelligence. I am particularly interested in data cleaning,
                data quality, analytical problem-solving, and developing clear
                reports and dashboards that help make data easier to understand.
              </p>

              <p>
                My practical experience includes a work-practice internship at
                BPS Kota Tasikmalaya, where I contributed to statistical data
                processing, validation, analysis, reporting, and publication
                activities. I also worked on the Desa Cantik Kahuripan program,
                which strengthened my understanding of survey data quality and
                structured analytical workflows.
              </p>

              <p>
                Alongside my internship experience, I continue to develop my
                technical skills through project-based learning using Microsoft
                Excel, SQL, Google BigQuery, Python, and Looker Studio. I am
                currently preparing for entry-level opportunities in data
                analytics and business intelligence where I can continue
                learning while contributing through careful analysis and
                reliable reporting.
              </p>
            </div>
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-600">
                Education
              </p>

              <div className="mt-3 sm:flex sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-navy-950">
                    Universitas Siliwangi
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    Informatics · Faculty of Engineering
                  </p>
                </div>

                <div className="mt-3 text-sm text-slate-500 sm:mt-0 sm:text-right">
                  <p>2022 – Present</p>
                  <p className="mt-1 font-medium text-navy-900">
                    Final-Year Student
                  </p>
                </div>
              </div>
            </div>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map(([value, label]) => (
                <div key={label} className="bg-white p-5">
                  <dt className="text-sm leading-5 text-slate-500">{label}</dt>
                  <dd className="mt-2 text-xl font-semibold tracking-tight text-navy-950">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Projects({ onOpenProject }) {
  return (
    <section id="projects" className="scroll-mt-0 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Selected projects demonstrating business intelligence, data quality, survey analytics, sales analysis, dashboard development, and applied data workflows across real-world and project-based datasets."
        />

        <div className="mt-10">
          <ProjectCarousel projects={projects} onOpen={onOpenProject} />
        </div>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-0 border-y border-slate-100 bg-slate-50/70 py-20 sm:py-24"
    >
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional & Organizational"
          title="Experience"
        />

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {experiences.map((item) => (
            <article
              key={item.role}
              className="grid gap-4 py-7 md:grid-cols-[.8fr_1.2fr] md:gap-10 sm:py-8"
            >
              <div>
                <p className="text-sm font-semibold text-brand-600">
                  {item.period}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy-950">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  {item.organization}
                </p>
              </div>
              <div>
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  {item.description}
                </p>

                {item.bullets?.length ? (
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-6 text-slate-600 sm:text-base"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-0 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="Technical and analytical capabilities developed through internship experience, bootcamps, academic work, and hands-on data projects."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <section
              key={group.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-soft sm:p-6"
            >
              <h3 className="text-base font-semibold text-navy-950">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-sm text-slate-600"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                      aria-hidden="true"
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-0 border-y border-slate-100 bg-slate-50/70 py-20 sm:py-24"
    >
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning & Credentials"
          title="Certifications"
          description="Selected certificates from bootcamps, project-based learning, and practical data-analysis training."
        />

        <div className="mt-10">
          <CertificationCarousel certifications={certifications} />
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-0 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            description="I am open to internship, entry-level, project, and collaboration opportunities related to data analytics, business intelligence, and technology. Feel free to reach out through email or LinkedIn."
          />

          <address className="not-italic">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <ContactRow icon={<MailIcon />} label="Email">
                <a
                  href="mailto:luthfiawaludin003@gmail.com"
                  className="break-all font-medium text-navy-950 transition hover:text-brand-600"
                >
                  luthfiawaludin003@gmail.com
                </a>
              </ContactRow>
              <ContactRow icon={<LinkIcon />} label="LinkedIn">
                <a
                  href="https://www.linkedin.com/in/luthfiawaludin"
                  target="_blank"
                  rel="noreferrer"
                  className="break-all font-medium text-navy-950 transition hover:text-brand-600"
                >
                  www.linkedin.com/in/luthfiawaludin
                </a>
              </ContactRow>
              <ContactRow icon={<LinkIcon />} label="GitHub">
                <a
                  href="https://github.com/luthfiaw13"
                  target="_blank"
                  rel="noreferrer"
                  className="break-all font-medium text-navy-950 transition hover:text-brand-600"
                >
                  github.com/luthfiaw13
                </a>
              </ContactRow>
              <ContactRow icon={<MapPinIcon />} label="Location">
                <span className="font-medium text-navy-950">
                  Tasikmalaya, West Java, Indonesia
                </span>
              </ContactRow>
            </div>
          </address>
          <a
            href="/documents/Luthfi_Awaludin_CV_ATS.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            View / Download CV
            <ExternalIcon className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:items-center">
      <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
        <span className="text-brand-600">{icon}</span>
        {label}
      </div>
      <div className="pl-8 text-sm sm:pl-0">{children}</div>
    </div>
  );
}
