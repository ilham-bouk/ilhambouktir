export default function BrowserFrame({
  src,
  alt,
  width = 1920,
  height = 1080,
  priority = false,
  className = "",
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/10 ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-3"
      >
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-yellow-400" />
        <span className="size-2.5 rounded-full bg-green-400" />
      </div>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="aspect-video w-full object-cover object-top"
      />
    </div>
  );
}