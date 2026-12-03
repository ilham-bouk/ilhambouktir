import { ArrowDown } from "lucide-react";
import { site } from "../../data/site.js";
import Button from "../ui/Button.jsx";
import SocialLinks from "../ui/SocialLinks.jsx";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url('/backgr.svg')] opacity-70 dark:opacity-30 dark:invert"
      />

      <div className="container-x flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center py-20 text-center">
        {site.available && (
          <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-bg/80 px-4 py-1.5 text-sm font-semibold">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green-500" />
            </span>
            {site.availableText}
          </p>
        )}

        <h1 id="hero-title" className="flex max-w-4xl flex-col items-center">
          <span className="mb-3 text-lg font-bold uppercase tracking-[0.2em] sm:text-xl">
            Hi, I&rsquo;m{" "}
            <span className="text-aurora animate-aurora">{site.name}</span>
            <span className="sr-only">.</span>
          </span>
          <span className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {site.hero.title}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          {site.hero.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="#projects">
            View my work
            <ArrowDown aria-hidden="true" size={18} />
          </Button>
          <Button to="#contact" variant="secondary">
            Let&rsquo;s talk
          </Button>
        </div>

        <ul
          aria-label="Core skills"
          className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-semibold uppercase tracking-wider text-muted"
        >
          {site.hero.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 xl:block">
        <SocialLinks
          className="flex-col"
          linkClassName="text-muted hover:text-link"
        />
      </div>
    </section>
  );
}