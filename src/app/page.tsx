"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/Icons";
import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import ProjectSketch from "@/components/ProjectSketch";
import RoughBox from "@/components/RoughBox";

const EMAIL = "gutalomkar01@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/omkar-gutal-a25935249/";

const skills = [
  ["Languages", "Python, SQL, R"],
  ["Machine learning", "Scikit-learn, XGBoost, Random Forests, ARIMA, Clustering, Feature Engineering"],
  ["Deep learning", "TensorFlow, PyTorch, LSTM, GRU, Transformers"],
  ["Big data and pipelines", "PySpark, Databricks, Genie, Azure Data Factory, Pandas, NumPy"],
  ["GenAI and NLP", "Hugging Face, LangChain, RAG, FAISS, Qdrant, ChromaDB"],
  ["MLOps and deployment", "MLflow, Docker, GitHub Actions, FastAPI, Streamlit"],
  ["Cloud and databases", "AWS (S3, EC2), Azure, PostgreSQL"],
  ["Visualisation", "Matplotlib, Seaborn, Power BI"],
];

const contacts = [
  { label: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: "+91-9373831167", href: "tel:+919373831167", Icon: Phone },
  { label: "LinkedIn", href: LINKEDIN, Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/omkargutal", Icon: Github },
];

// Opens the visitor's mail app with the message filled in
function sendMessage(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  const body = `${form.get("message")}\n\n${form.get("name")}`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(form.get("subject")))}&body=${encodeURIComponent(body)}`;
}

// Projects that have a written case study on this site
const caseStudies: Record<string, string> = {
  "https://github.com/omkargutal/Apple-Stock-Forecasting-System": "/projects/stock-forecasting",
};

const heading = "text-3xl md:text-4xl font-bold mb-10";
const section = "mx-auto max-w-6xl px-6 py-20";
const link = "inline-flex items-center gap-2 whitespace-nowrap font-bold text-accent hover:underline";

interface ProjectData {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  repoUrl: string;
  liveUrl: string;
  impact: string[];
  icon: string;
}

interface JourneyData {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

interface EducationData {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

interface InsightData {
  id: number;
  title: string;
  date: string;
  tag: string;
  url: string;
}

export default function Home() {
  const [data, setData] = useState({
    projects: [] as ProjectData[],
    journey: [] as JourneyData[],
    education: [] as EducationData[],
    insights: [] as InsightData[]
  });
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch('/api/portfolio')
      .then(res => {
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);
        return res.json();
      })
      .then(resData => {
        setData(resData);
        setStatus("ready");
      })
      .catch(err => {
        console.error(err);
        setStatus("error");
      });
  }, []);

  const categories = ["All", "Machine Learning", "Deep Learning", "NLP & GenAI"];
  const projects = activeCategory === "All"
    ? data.projects
    : data.projects.filter(p => p.category === activeCategory);

  const notice = status !== "ready" && (
    <p className="text-muted">
      {status === "loading" ? "Loading..." : "This section could not be loaded. Please refresh the page."}
    </p>
  );

  return (
    <>
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <a href="#top" className="font-display text-xl font-bold">Omkar Gutal</a>
        <nav className="flex gap-6 text-sm">
          <a href="#projects" className="hover:text-accent">Projects</a>
          <a href="#experience" className="hover:text-accent">Experience</a>
          <a href="#skills" className="hover:text-accent">Skills</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Data Scientist and
              <RoughBox shape="underline" stroke="var(--color-accent)" className="mt-1 w-fit pb-2">AI/ML Engineer</RoughBox>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              I am a Data Scientist at SCIKIQ, building GenAI and NLP solutions with Databricks, PySpark and Azure Data Factory. Before that I built forecasting and anomaly detection models at Ai Variant. I am open to Data Scientist and AI/ML Engineer roles.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#projects">
                <RoughBox fill="var(--color-ink)" className="inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 font-bold text-paper">
                  View projects <ArrowRight className="h-4 w-4" />
                </RoughBox>
              </a>
              <a href="/Resume_Omkar_Gutal.pdf" target="_blank" className={link}>
                Download résumé <Download className="h-4 w-4" />
              </a>
            </div>
          </div>
          <HeroArt className="w-full" />
        </section>

        <section id="projects" className={section}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`whitespace-nowrap border-b-2 pb-1 text-sm ${activeCategory === cat ? "border-accent font-bold" : "border-transparent text-muted hover:text-ink"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {notice || (
            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project, i) => {
                // Full row for the first project, and for a last one that would sit alone
                const wide = i === 0 || (i === projects.length - 1 && i % 2 === 1);
                return (
                <RoughBox key={project.id} fill="var(--color-surface)" className={`flex p-7 ${wide ? "md:col-span-2 md:flex-row md:items-center md:gap-10" : ""} flex-col`}>
                  <ProjectSketch name={project.icon} className={wide ? "mb-6 w-full md:mb-0 md:w-1/2" : "mb-4 h-32 w-full"} />
                  <div className="flex flex-1 flex-col">
                    <h3 className={`font-bold ${wide ? "text-3xl" : "text-2xl"}`}>{project.title}</h3>
                    <p className="mt-1 text-sm text-muted">{project.tags.join(", ")}</p>
                    <p className="mt-4">{project.description}</p>
                    {project.impact.length > 0 && (
                      <ul className="mt-4 list-disc pl-5 text-muted">
                        {project.impact.map(item => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                    <div className="mt-auto flex flex-wrap gap-6 pt-6">
                      {caseStudies[project.repoUrl] && (
                        <Link href={caseStudies[project.repoUrl]} className={link}>Read case study <ArrowRight className="h-4 w-4" /></Link>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" className={link}>Live demo <ExternalLink className="h-4 w-4" /></a>
                      )}
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" className={link}><Github className="h-4 w-4" /> View code</a>
                      )}
                    </div>
                  </div>
                </RoughBox>
                );
              })}
            </div>
          )}
        </section>

        <section id="experience" className={section}>
          <h2 className={heading}>Experience</h2>
          {notice || data.journey.map(item => (
            <article key={item.id} className="grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_2fr] md:gap-10">
              <div>
                <p className="font-bold">{item.duration}</p>
                {item.location && <p className="text-muted">{item.location}</p>}
              </div>
              <div>
                <h3 className="text-2xl font-bold">{item.role}, {item.company}</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                  {item.description.map(line => <li key={line}>{line}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section id="skills" className={`${section} grid gap-12 md:grid-cols-[3fr_2fr]`}>
          <div>
            <h2 className={heading}>Skills</h2>
            <dl>
              {skills.map(([group, list]) => (
                <div key={group} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-bold">{group}</dt>
                  <dd className="text-muted">{list}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>Education</h2>
            {notice || data.education.map(edu => (
              <div key={edu.id} className="border-t border-line py-4">
                <h3 className="text-lg font-bold">{edu.degree}</h3>
                <p>{[edu.institution, edu.duration].filter(Boolean).join(", ")}</p>
                <p className="text-sm text-muted">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>

        {data.insights.length > 0 && (
          <section className={section}>
            <h2 className={heading}>Writing</h2>
            {data.insights.map(post => (
              <a href={post.url} target="_blank" key={post.id} className="flex flex-wrap justify-between gap-2 border-t border-line py-5 hover:text-accent">
                <span className="font-display text-xl font-bold">{post.title}</span>
                <span className="text-muted">{post.tag}, {post.date}</span>
              </a>
            ))}
          </section>
        )}

        <section id="contact" className={`${section} grid gap-12 md:grid-cols-2`}>
          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="space-y-4">
              {contacts.map(({ label, href, Icon }) => (
                <li key={href}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} className="inline-flex items-center gap-3 hover:text-accent">
                    <Icon className="h-5 w-5" /> {label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 text-muted"><MapPin className="h-5 w-5" /> Pune, Maharashtra, India</li>
            </ul>
          </div>
          <form onSubmit={sendMessage} className="space-y-4">
            <label className="block">Name<input name="name" required className="field mt-1" /></label>
            <label className="block">Subject<input name="subject" required className="field mt-1" /></label>
            <label className="block">Message<textarea name="message" required rows={4} className="field mt-1 resize-none" /></label>
            <button type="submit">
              <RoughBox fill="var(--color-ink)" className="inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 font-bold text-paper">
                Write email <ArrowRight className="h-4 w-4" />
              </RoughBox>
            </button>
          </form>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
        <span>&copy; {new Date().getFullYear()} Omkar Gutal</span>
        <a href="/admin" className="hover:text-accent">Admin</a>
      </footer>
    </>
  );
}
