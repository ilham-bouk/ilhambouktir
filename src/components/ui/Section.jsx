export default function Section({ id, title, intro, alt = false, children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={alt ? "bg-surface" : "bg-bg"}
    >
      <div className="container-x py-20 md:py-28">
        <div className="mb-14 text-center md:mb-20">
          <h2
            id={headingId}
            className="text-3xl font-bold uppercase tracking-[0.15em] sm:text-4xl after:mx-auto after:mt-6 after:block after:h-1.5 after:w-14 after:rounded-full after:bg-brand dark:after:bg-brand-light"
          >
            {title}
          </h2>
          {intro && (
            <p className="mx-auto mt-8 max-w-2xl text-muted [&_a]:font-semibold [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4">
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}