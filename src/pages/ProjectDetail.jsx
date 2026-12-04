import { useEffect, useRef } from "react";
import { Link, useNavigationType, useParams } from "react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { site } from "../data/site.js";
import { socialIcons } from "../lib/icons.js";
import { getBadge, projects } from "../lib/projects.js";
import Seo from "../components/Seo.jsx";
import Button from "../components/ui/Button.jsx";
import ProjectGallery from "../components/projects/ProjectGallery.jsx";
import TechList from "../components/projects/TechList.jsx";
import ProjectActions from "../components/projects/ProjectActions.jsx";
import NotFound from "./NotFound.jsx";

const github = site.socials.find((s) => s.id === "github")?.url;
const GitHubIcon = socialIcons.github;

const truncate = (text, max = 160) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

// Card linking to the previous or next project
function ProjectNavLink({ project, direction }) {
  const isNext = direction === "next";

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex h-full items-center gap-5 rounded-xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg motion-reduce:hover:translate-y-0"
    >
      {!isNext && (
        <ArrowLeft
          aria-hidden="true"
          size={28}
          className="shrink-0 text-link"
        />
      )}
      <span className={`min-w-0 flex-1 ${isNext ? "text-right" : "text-left"}`}>
        <span className="block text-sm font-bold uppercase tracking-widest text-muted">
          {isNext ? "Next project" : "Previous project"}
        </span>
        <span className="mt-1 block text-xl font-bold group-hover:text-link sm:text-2xl">
          {project.title}
        </span>
        <span className="mt-1 block text-muted">{project.tagline}</span>
      </span>
      {isNext && (
        <ArrowRight
          aria-hidden="true"
          size={28}
          className="shrink-0 text-link"
        />
      )}
    </Link>
  );
}

// Shown in place of "Next" on the last project
function MoreOnGithub() {
  return (
    <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-border bg-surface p-6 text-right">
      <p className="text-sm font-bold uppercase tracking-widest text-muted">
        More projects
      </p>
      <p className="mt-2 text-lg">
        That&rsquo;s the last project here. The rest of my work lives on{" "}
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-link underline underline-offset-4"
        >
          <GitHubIcon aria-hidden="true" size={18} />
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const navType = useNavigationType();
  const headingRef = useRef(null);

  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    if (navType !== "POP") headingRef.current?.focus({ preventScroll: true });
  }, [slug, navType]);

  if (!project) return <NotFound />;

  // No wrap-around: the first project has no previous, the last has no next
  const prev = projects[index - 1] ?? null;
  const next = projects[index + 1] ?? null;

  const badge = getBadge(project);
  const highlights = project.highlights ?? [];
  const metaText = [project.tagline, project.description]
    .filter(Boolean)
    .join(" ");

  const story = [
    { title: "The challenge", text: project.challenge },
    { title: "What I did", text: project.solution },
    { title: "The result", text: project.result },
  ].filter((s) => s.text);

  return (
    <article className="container-x py-12 md:py-16">
      <Seo
        title={`${project.title}: ${project.category}`}
        description={truncate(metaText)}
        image={project.image}
      />

      <Link
        to={{ pathname: "/", hash: "#projects" }}
        className="inline-flex items-center gap-1.5 font-semibold text-link underline-offset-4 hover:underline"
      >
        <ArrowLeft aria-hidden="true" size={18} />
        All projects
      </Link>

      <header className="mx-auto mt-8 max-w-3xl text-center">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
          <p className="text-sm font-bold uppercase tracking-widest text-link">
            {project.category}
          </p>
          {badge && (
            <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-link">
              {badge}
            </span>
          )}
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-4xl font-extrabold tracking-tight focus:outline-none sm:text-5xl"
        >
          {project.title}
        </h1>
        <p className="mt-5 text-xl text-muted">{project.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ProjectActions project={project} />
        </div>
      </header>

      {/* key resets the slider to the cover when moving between projects */}
      <ProjectGallery
        key={project.slug}
        project={project}
        className="mx-auto mt-12 max-w-5xl"
      />

      {/* Single column: Built with, About, story, Highlights */}
      <div className="mx-auto mt-16 max-w-3xl space-y-10">
        <div>
          <h2 className="mb-4 text-2xl font-bold">Built with</h2>
          <TechList tech={project.tech} />
        </div>

        {project.description && (
          <div>
            <h2 className="mb-4 text-2xl font-bold">About this project</h2>
            <p className="text-lg">{project.description}</p>
          </div>
        )}

        {story.map(({ title, text }) => (
          <div key={title}>
            <h2 className="mb-4 text-2xl font-bold">{title}</h2>
            <p className="text-lg">{text}</p>
          </div>
        ))}

        {highlights.length > 0 && (
          <div>
            <h2 className="mb-4 text-2xl font-bold">Highlights</h2>
            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    size={22}
                    className="mt-0.5 shrink-0 text-link"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-3 border-t border-border pt-10">
        <ProjectActions project={project} />
      </div>

      <nav aria-label="Project navigation" className="mx-auto mt-16 max-w-5xl">
        <div className="grid gap-4 md:grid-cols-2">
          {prev && <ProjectNavLink project={prev} direction="prev" />}
          <div className="md:col-start-2">
            {next ? (
              <ProjectNavLink project={next} direction="next" />
            ) : (
              <MoreOnGithub />
            )}
          </div>
        </div>
      </nav>

      <section
        aria-labelledby="cta-title"
        className="mx-auto mt-16 max-w-3xl rounded-2xl bg-brand px-6 py-12 text-center text-white"
      >
        <h2 id="cta-title" className="text-3xl font-bold">
          Want something similar?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">
          Tell me about your idea and I&rsquo;ll get back to you soon.
        </p>
        <Button
          to={{ pathname: "/", hash: "#contact" }}
          variant="inverse"
          className="mt-8"
        >
          Let&rsquo;s talk
        </Button>
      </section>
    </article>
  );
}