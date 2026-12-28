import { site } from "../../data/site.js";
import { projects } from "../../lib/projects.js";
import Section from "../ui/Section.jsx";
import ProjectCard from "../projects/ProjectCard.jsx";

const github = site.socials.find((s) => s.id === "github")?.url;

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro={
        <>
          Real builds, from a coffee shop to a full furniture store. You can
          find all my code on{" "}
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </>
      }
    >
      <ul className="grid gap-20 lg:gap-28">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <ProjectCard project={project} reverse={i % 2 === 1} />
          </li>
        ))}
      </ul>
    </Section>
  );
}