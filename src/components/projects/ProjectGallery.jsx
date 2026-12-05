import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BrowserFrame from '../ui/BrowserFrame.jsx'

const arrowClass =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-bg/85 text-text backdrop-blur transition hover:bg-bg hover:text-link";

export default function ProjectGallery({ project, className = "" }) {
  // First slide is the cover, the rest are optional screenshots
  const slides = [
    { src: project.image, alt: project.imageAlt },
    ...(project.screenshots ?? []),
  ];
  const total = slides.length;
  const multiple = total > 1;

  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  if (!multiple) {
    return (
      <BrowserFrame
        src={project.image}
        alt={project.imageAlt}
        priority
        className={className}
      />
    );
  }

  // Wrap-around navigation
  const go = (i) => setIndex((i + total) % total);

  const onKeyDown = (e) => {
    if (!multiple) return;
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    // Ignore tiny movements so taps and scrolls are not treated as swipes
    if (Math.abs(delta) > 50) go(delta < 0 ? index + 1 : index - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${project.title} screenshots`}
      onKeyDown={onKeyDown}
      className={className}
    >
      <div className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/10">
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-3"
        >
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-yellow-400" />
          <span className="size-2.5 rounded-full bg-green-400" />
        </div>

        <div
          onTouchStart={multiple ? onTouchStart : undefined}
          onTouchEnd={multiple ? onTouchEnd : undefined}
          className="overflow-hidden"
        >
          <p aria-live="polite" className="sr-only">
            {multiple && `Screenshot ${index + 1} of ${total}`}
          </p>
          <div
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                inert={i !== index}
                className="w-full shrink-0"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1920}
                  height={1080}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className={`aspect-video w-full bg-surface-2 ${
                    i === 0 ? "object-cover object-top" : "object-contain"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {multiple && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous screenshot"
              className={`${arrowClass} left-3`}
            >
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next screenshot"
              className={`${arrowClass} right-3`}
            >
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </>
        )}
      </div>

      {multiple && (
        <div className="mt-4 flex justify-center gap-1">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              aria-current={i === index}
              className="grid size-8 cursor-pointer place-items-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`size-2.5 rounded-full transition-colors ${
                  i === index
                    ? "bg-brand dark:bg-brand-light"
                    : "bg-border"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}