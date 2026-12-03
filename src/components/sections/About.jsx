import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { site } from "../../data/site.js";
import { projects } from "../../lib/projects.js";
import blogs from "../../data/blogs.json";
import Section from "../ui/Section.jsx";
import Skills from "./Skills.jsx";

const stats = [
  { value: projects.length, label: "Projects built" },
  { value: projects.filter((p) => p.liveUrl).length, label: "Live demos" },
  { value: blogs.length, label: "Articles on DEV" },
];

export default function About() {
  const { paragraphs, featured } = site.about;

  return (
    <Section id="about" title="About me" alt>
      <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="space-y-5 text-lg lg:col-span-3">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <aside className="rounded-xl border border-border border-l-4 border-l-brand bg-bg p-6 lg:col-span-2 dark:border-l-brand-light">
          <h3 className="text-xl font-bold">{featured.title}</h3>
          <p className="mt-3 text-muted">{featured.text}</p>
          <Link
            to={`/projects/${featured.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 font-semibold text-link underline-offset-4 hover:underline"
          >
            Read the case study
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </aside>
      </div>

      <dl className="mt-16 grid grid-cols-3 gap-4 text-center">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse rounded-xl border border-border bg-bg px-2 py-6"
          >
            <dt className="mt-1 text-sm font-semibold text-muted">{label}</dt>
            <dd className="text-4xl font-extrabold text-link">{value}</dd>
          </div>
        ))}
      </dl>

      <Skills />
    </Section>
  );
}