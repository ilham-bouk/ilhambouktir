import { Link } from "react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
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
          <Link
            to="#contact"
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-bg/80 px-4 py-1.5 text-sm font-semibold transition hover:border-brand hover:text-link"
          >
            <span aria-hidden="true" className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green-500" />
            </span>
            {site.availableText}
            <span className="sr-only">, get in touch</span>
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        )}

        <h1 id="hero-title" className="flex max-w-5xl flex-col items-center">
          <span className="text-4xl font-extrabold uppercase leading-tight tracking-wide sm:text-6xl lg:text-7xl">
            Hi, I&rsquo;m{" "}
            <span className="text-aurora animate-aurora">{site.name}</span>
            <span className="sr-only">.</span>
          </span>
          <span className="mt-6 max-w-3xl text-balance text-xl font-medium leading-snug sm:text-2xl lg:text-3xl">
            {site.hero.title}
          </span>
        </h1>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="#projects">
            View my work
            <ArrowDown aria-hidden="true" size={18} />
          </Button>
          <Button to="#contact" variant="secondary">
            Let&rsquo;s talk
          </Button>
        </div>
      </div>

      <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 md:block">
        <SocialLinks
          className="flex-col"
          linkClassName="text-muted hover:text-link"
        />
      </div>
    </section>
  );
}