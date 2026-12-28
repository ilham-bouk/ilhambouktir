import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { getBadge } from "../../lib/projects.js";
import BrowserFrame from "../ui/BrowserFrame.jsx";
import Button from "../ui/Button.jsx";
import TechList from "./TechList.jsx";
import ProjectActions from "./ProjectActions.jsx";

export default function ProjectCard({ project, reverse = false }) {
  const badge = getBadge(project);
  const titleId = `project-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={-1}
        className={`group/img block ${reverse ? "lg:order-last" : ""}`}
      >
        <BrowserFrame
          src={project.image}
          alt={project.imageAlt}
          className="transition duration-300 group-hover/img:-translate-y-1 group-hover/img:shadow-2xl motion-reduce:group-hover/img:translate-y-0"
        />
      </Link>

      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <p className="text-sm font-bold uppercase tracking-widest text-link">
            {project.category}
          </p>
          {badge && (
            <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-link">
              {badge}
            </span>
          )}
        </div>

        <h3 id={titleId} className="text-3xl font-bold sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 text-lg text-muted">{project.tagline}</p>

        <TechList tech={project.tech} className="mt-6" />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button to={`/projects/${project.slug}`} size="sm">
            View case study
            <span className="sr-only"> of {project.title}</span>
            <ArrowRight aria-hidden="true" size={18} />
          </Button>
          <ProjectActions project={project} size="sm" hasPrimary={false} />
        </div>
      </div>
    </article>
  );
}