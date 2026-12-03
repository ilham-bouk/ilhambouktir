import { ArrowUpRight } from "lucide-react";

export default function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-bg transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
      <img
        src={post.image}
        alt=""
        width={1000}
        height={420}
        loading="lazy"
        decoding="async"
        className="aspect-1000/420 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
        <p className="mt-3 flex-1 text-muted">{post.description}</p>
        <p
          aria-hidden="true"
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-link"
        >
          Read on DEV
          <ArrowUpRight size={16} />
        </p>
      </div>
    </article>
  );
}