import { site } from "../../data/site.js";
import { serviceIcons } from "../../lib/icons.js";
import Section from "../ui/Section.jsx";
import Button from "../ui/Button.jsx";

export default function Services() {
  return (
    <Section
      id="services"
      title="What I can build for you"
      intro="Clear scope, clean code and documentation the next developer can actually use."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {site.services.map(({ icon, title, text }) => {
          const Icon = serviceIcons[icon];
          return (
            <li
              key={title}
              className="rounded-xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg motion-reduce:hover:translate-y-0"
            >
              <span className="mb-4 grid size-12 place-items-center rounded-lg bg-brand/10 text-link">
                <Icon aria-hidden="true" size={24} />
              </span>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 text-center">
        <p className="mb-4 text-lg text-muted">
          Not sure what you need? Tell me about your idea.
        </p>
        <Button to="#contact">Let&rsquo;s talk</Button>
      </div>
    </Section>
  );
}